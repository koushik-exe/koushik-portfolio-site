#!/usr/bin/env node
/**
 * Stitch MCP bridge: stdio (OpenCode) <-> Streamable HTTP (stitch.googleapis.com).
 *
 * Why this exists
 * ---------------
 * OpenCode has no built-in way to rotate MCP headers across several API keys, and
 * Stitch reports auth/quota failures as HTTP 200 JSON-RPC "isError" results rather
 * than 401/429 responses. This bridge sits between OpenCode and Stitch so it can:
 *
 *   1. read every key from the project .env (never from the committed config),
 *   2. keep using one key until it stops working,
 *   3. rotate to the next key automatically on auth/quota errors,
 *   4. put a failed key on a cooldown so it is not retried on every call.
 *
 * Secrets never leave .env and are never printed. Logs show only the last four
 * characters of a key. Nothing is written to disk.
 *
 * Usage
 * -----
 *   Configured as a local MCP server in opencode.json (started by OpenCode):
 *     node scripts/stitch-mcp-bridge.mjs
 *
 *   Verify the keys in .env without involving OpenCode:
 *     npm run stitch:check
 *
 * Environment
 * -----------
 *   STITCH_API_KEY_1, STITCH_API_KEY_2, ...  keys, in order of preference
 *   STITCH_API_KEY                           optional alias for key 1
 *   STITCH_API_KEYS                          optional comma/space separated pool
 *   STITCH_KEY_COOLDOWN_MS                   cooldown after a failure (default 10 min)
 *   STITCH_REQUEST_TIMEOUT_MS                inactivity timeout (default 15 min)
 *   STITCH_ENV_FILE                          optional path to a different .env
 *   STITCH_MCP_URL                           optional upstream override
 */

import { existsSync, readFileSync } from "node:fs";
import https from "node:https";
import path from "node:path";
import { createInterface } from "node:readline";

const UPSTREAM = process.env.STITCH_MCP_URL || "https://stitch.googleapis.com/mcp";
const ENV_FILE = process.env.STITCH_ENV_FILE || path.join(process.cwd(), ".env");
const COOLDOWN_MS = positiveInt(process.env.STITCH_KEY_COOLDOWN_MS, 10 * 60 * 1000);
const REQUEST_TIMEOUT_MS = positiveInt(process.env.STITCH_REQUEST_TIMEOUT_MS, 15 * 60 * 1000);

/** Failures a different key can plausibly fix. Keep this conservative: a timeout or
 *  a 5xx is never retried, so a generation is not started twice. */
const ROTATE_PATTERN =
  /(api key (?:is )?not valid|invalid api key|api keys? (?:are|is) not supported|api key (?:expired|invalid|disabled|deleted)|unauthenticated|missing required authentication|permission[_ ]denied|resource[_ ]exhausted|quota|rate[ _-]?limit|too many requests|exceeded[^.]{0,60}(limit|quota)|billing)/i;

/** Methods that work without authentication on the Stitch endpoint. */
const AUTH_FREE_METHODS = new Set([
  "initialize",
  "notifications/initialized",
  "ping",
  "tools/list",
  "server/discover",
  "notifications/cancelled",
]);

let activeKeyIndex = 0;
const cooldowns = new Map();
let upstreamSessionId = null;
let negotiatedProtocol = null;

// ---------------------------------------------------------------------------
// Keys
// ---------------------------------------------------------------------------

function positiveInt(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function parseEnvFile(contents) {
  const values = {};
  for (const rawLine of contents.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const match = line.match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!match) continue;
    let value = match[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    values[match[1]] = value;
  }
  return values;
}

function readEnv() {
  let fromFile = {};
  try {
    if (existsSync(ENV_FILE)) fromFile = parseEnvFile(readFileSync(ENV_FILE, "utf8"));
  } catch (error) {
    log(`could not read ${ENV_FILE}: ${error.message}`);
  }
  // The real process environment wins over the file, so a shell export can
  // override a stale value without editing .env.
  return { ...fromFile, ...process.env };
}

function loadKeys() {
  const env = readEnv();
  const keys = [];
  const add = (value) => {
    const key = String(value ?? "").trim();
    if (key && !keys.includes(key)) keys.push(key);
  };

  add(env.STITCH_API_KEY);
  Object.keys(env)
    .filter((name) => /^STITCH_API_KEY_\d+$/.test(name))
    .sort((a, b) => Number(a.slice("STITCH_API_KEY_".length)) - Number(b.slice("STITCH_API_KEY_".length)))
    .forEach((name) => add(env[name]));
  if (env.STITCH_API_KEYS) env.STITCH_API_KEYS.split(/[,\s]+/).forEach(add);

  return keys;
}

function maskKey(key) {
  return key.length <= 8 ? `…${key.slice(-2)}` : `…${key.slice(-4)}`;
}

function keyLabel(index, key) {
  return `key #${index + 1}${maskKey(key)}`;
}

// ---------------------------------------------------------------------------
// Upstream transport
// ---------------------------------------------------------------------------

function transportHeaders() {
  const headers = {};
  if (upstreamSessionId) headers["Mcp-Session-Id"] = upstreamSessionId;
  if (negotiatedProtocol) headers["MCP-Protocol-Version"] = negotiatedProtocol;
  return headers;
}

function postUpstream(payload, key) {
  return new Promise((resolve, reject) => {
    const url = new URL(UPSTREAM);
    const body = Buffer.from(payload, "utf8");
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "Content-Length": body.length,
      ...transportHeaders(),
    };
    if (key) headers["X-Goog-Api-Key"] = key;

    const request = https.request(
      {
        hostname: url.hostname,
        port: url.port || 443,
        path: `${url.pathname}${url.search}`,
        method: "POST",
        headers,
      },
      (response) => {
        const chunks = [];
        response.on("data", (chunk) => chunks.push(chunk));
        response.on("end", () =>
          resolve({
            status: response.statusCode ?? 0,
            headers: response.headers,
            body: Buffer.concat(chunks),
          }),
        );
      },
    );

    request.setTimeout(REQUEST_TIMEOUT_MS, () => {
      request.destroy(new Error(`Stitch did not respond within ${REQUEST_TIMEOUT_MS}ms`));
    });
    request.on("error", reject);
    request.write(body);
    request.end();
  });
}

/** Turn a JSON or SSE response body into JSON-RPC messages. */
function extractMessages(response) {
  const contentType = String(response.headers["content-type"] || "");
  const text = response.body.toString("utf8");
  if (!text.trim()) return [];

  if (contentType.includes("text/event-stream")) {
    const payloads = [];
    let dataLines = [];
    for (const line of text.split(/\r?\n/)) {
      if (line === "") {
        if (dataLines.length) payloads.push(dataLines.join("\n"));
        dataLines = [];
      } else if (line.startsWith("data:")) {
        dataLines.push(line.slice(5).replace(/^ /, ""));
      }
    }
    if (dataLines.length) payloads.push(dataLines.join("\n"));

    return payloads
      .filter((payload) => payload.trim())
      .map((payload) => {
        try {
          return JSON.parse(payload);
        } catch {
          return {
            jsonrpc: "2.0",
            id: null,
            error: { code: -32700, message: "Stitch returned invalid JSON over SSE." },
          };
        }
      });
  }

  try {
    return [JSON.parse(text)];
  } catch {
    return [
      {
        jsonrpc: "2.0",
        id: null,
        error: {
          code: -32603,
          message: `Stitch returned a non-JSON response (HTTP ${response.status}).`,
        },
      },
    ];
  }
}

function rememberTransportState(response, messages) {
  const sessionId = response.headers["mcp-session-id"];
  if (typeof sessionId === "string" && sessionId) upstreamSessionId = sessionId;

  for (const message of messages) {
    const result = message?.result;
    if (!result) continue;
    if (typeof result.protocolVersion === "string") negotiatedProtocol = result.protocolVersion;
    if (Array.isArray(result.supportedVersions) && typeof result.supportedVersions[0] === "string") {
      negotiatedProtocol = result.supportedVersions[0];
    }
  }
}

function messageText(message) {
  const parts = [];
  if (typeof message?.error?.message === "string") parts.push(message.error.message);
  const content = message?.result?.content;
  if (Array.isArray(content)) {
    for (const item of content) {
      if (typeof item?.text === "string") parts.push(item.text);
    }
  }
  return parts.join(" | ").replace(/\s+/g, " ").trim();
}

/** Returns a short reason when another key may succeed, otherwise null. */
function rotationReason(response, messages) {
  if (response.status === 401 || response.status === 403 || response.status === 429) {
    return `HTTP ${response.status}`;
  }
  for (const message of messages) {
    if (message?.result?.isError !== true && !message?.error) continue;
    const text = messageText(message);
    if (text && ROTATE_PATTERN.test(text)) return text.slice(0, 220);
  }
  return null;
}

function retryAfterMs(response) {
  const header = response.headers["retry-after"];
  if (typeof header === "string") {
    const seconds = Number(header);
    if (Number.isFinite(seconds) && seconds > 0) return seconds * 1000;
    const date = Date.parse(header);
    if (Number.isFinite(date)) return Math.max(0, date - Date.now());
  }
  return COOLDOWN_MS;
}

// ---------------------------------------------------------------------------
// Rotation
// ---------------------------------------------------------------------------

function describeAttempts(keys, attempts) {
  return attempts
    .map((attempt) => `${keyLabel(attempt.index, keys[attempt.index])}: ${attempt.reason}`)
    .join(" | ");
}

function unavailableResult(message, keys, attempts) {
  const detail = describeAttempts(keys, attempts);
  return {
    jsonrpc: "2.0",
    id: message?.id ?? null,
    result: {
      content: [
        {
          type: "text",
          text:
            `Stitch API: all ${keys.length} configured key(s) are unavailable right now. ${detail}. ` +
            "Replace or add keys in .env (STITCH_API_KEY_1, STITCH_API_KEY_2, …), then retry.",
        },
      ],
      isError: true,
    },
  };
}

function missingKeysResult(message) {
  return {
    jsonrpc: "2.0",
    id: message?.id ?? null,
    result: {
      content: [
        {
          type: "text",
          text:
            "Stitch API: no API keys found. Add STITCH_API_KEY_1=AQ… to the project .env " +
            "(see docs/MCP-STITCH.md) and retry.",
        },
      ],
      isError: true,
    },
  };
}

/**
 * Send one JSON-RPC message upstream, rotating keys on auth/quota failures.
 * Returns { messages, usedKey } where messages is what should go back to the client.
 */
async function callUpstream(payload, message) {
  const keys = loadKeys();
  const isRequest = message?.id !== undefined && message?.id !== null;

  if (keys.length === 0) {
    // Handshake and tool listing work anonymously, so keep the server usable
    // and return a clear error only when a real tool call needs credentials.
    if (!isRequest || AUTH_FREE_METHODS.has(message?.method)) {
      const response = await postUpstream(payload, null);
      const messages = extractMessages(response);
      rememberTransportState(response, messages);
      return { messages, usedKey: null };
    }
    return { messages: [missingKeysResult(message)], usedKey: null };
  }

  const now = Date.now();
  const start = activeKeyIndex % keys.length;
  const order = keys.map((_, offset) => (start + offset) % keys.length);
  const attempts = [];

  for (const index of order) {
    const key = keys[index];
    const coolingUntil = cooldowns.get(key) ?? 0;
    if (coolingUntil > now) {
      attempts.push({
        index,
        reason: `cooling down for ${Math.ceil((coolingUntil - now) / 1000)}s`,
      });
      continue;
    }

    let response;
    try {
      response = await postUpstream(payload, key);
    } catch (error) {
      // Network and timeout errors are not key problems: fail without rotating.
      log(`${keyLabel(index, key)} request failed: ${error.message}`);
      if (!isRequest) return { messages: [], usedKey: key };
      return {
        messages: [
          {
            jsonrpc: "2.0",
            id: message.id,
            error: {
              code: -32603,
              message: `Stitch MCP request failed: ${error.message}`,
            },
          },
        ],
        usedKey: key,
      };
    }

    const messages = extractMessages(response);
    rememberTransportState(response, messages);
    const reason = rotationReason(response, messages);

    if (!reason) {
      activeKeyIndex = index;
      cooldowns.delete(key);
      if (index !== start) {
        log(`using ${keyLabel(index, key)} (failover from ${keys[start] ? keyLabel(start, keys[start]) : "previous key"})`);
      }
      return { messages, usedKey: key };
    }

    const cooldown = retryAfterMs(response);
    cooldowns.set(key, Date.now() + cooldown);
    log(`${keyLabel(index, key)} unavailable: ${reason} (cooldown ${Math.round(cooldown / 1000)}s)`);
    attempts.push({ index, reason });
  }

  if (!isRequest) return { messages: [], usedKey: null };
  return { messages: [unavailableResult(message, keys, attempts)], usedKey: null };
}

// ---------------------------------------------------------------------------
// stdio loop
// ---------------------------------------------------------------------------

function log(message) {
  process.stderr.write(`[stitch-bridge] ${message}\n`);
}

function writeMessage(message) {
  process.stdout.write(`${JSON.stringify(message)}\n`);
}

async function handleLine(line) {
  let message;
  try {
    message = JSON.parse(line);
  } catch {
    writeMessage({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: "Parse error: expected one JSON-RPC message per line." },
    });
    return;
  }

  try {
    const { messages } = await callUpstream(line, message);
    for (const outgoing of messages) writeMessage(outgoing);
  } catch (error) {
    log(`unhandled error: ${error.message}`);
    if (message?.id !== undefined && message?.id !== null) {
      writeMessage({
        jsonrpc: "2.0",
        id: message.id,
        error: { code: -32603, message: `Stitch bridge error: ${error.message}` },
      });
    }
  }
}

function runBridge() {
  log(`starting; env file: ${ENV_FILE}; keys loaded: ${loadKeys().length}`);
  const input = createInterface({ input: process.stdin, crlfDelay: Infinity });
  input.on("line", (line) => {
    if (line.trim()) void handleLine(line);
  });
  input.on("close", () => process.exit(0));
  process.on("SIGINT", () => process.exit(0));
  process.on("SIGTERM", () => process.exit(0));
}

// ---------------------------------------------------------------------------
// Key check (npm run stitch:check)
// ---------------------------------------------------------------------------

async function checkKeys() {
  const keys = loadKeys();
  if (keys.length === 0) {
    console.error(`No Stitch keys found. Add STITCH_API_KEY_1=AQ… to ${ENV_FILE}`);
    process.exit(1);
  }

  console.log(`Checking ${keys.length} Stitch key(s) from ${ENV_FILE}`);
  let working = 0;

  for (let index = 0; index < keys.length; index += 1) {
    const payload = JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "list_projects", arguments: {} },
    });

    try {
      const response = await postUpstream(payload, keys[index]);
      const messages = extractMessages(response);
      const reason = rotationReason(response, messages);
      if (reason) {
        console.log(`FAIL ${keyLabel(index, keys[index])}: ${reason}`);
      } else {
        working += 1;
        console.log(`OK   ${keyLabel(index, keys[index])}`);
      }
    } catch (error) {
      console.log(`FAIL ${keyLabel(index, keys[index])}: ${error.message}`);
    }
  }

  console.log(`${working}/${keys.length} key(s) can list Stitch projects.`);
  process.exit(working > 0 ? 0 : 1);
}

if (process.argv.includes("--check")) {
  await checkKeys();
} else {
  runBridge();
}
