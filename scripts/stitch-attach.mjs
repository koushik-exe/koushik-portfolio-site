#!/usr/bin/env node
/**
 * Attach a generated Stitch screen to its project canvas, then verify it.
 *
 * Why this exists
 * ---------------
 * `generate_screen_from_text` can return a screen resource while the project
 * canvas stays empty: `list_screens` and `get_project.screenInstances` only see
 * screens that have been placed on the project. A screen resource and a screen
 * instance are different objects, and generation does not always create the
 * second one.
 *
 * This script closes that gap in one safe, repeatable step. It is idempotent:
 * if the screen is already on the canvas it prints the existing instance and
 * changes nothing, so it can be run after every generation without creating
 * duplicates.
 *
 * Usage
 * -----
 *   npm run stitch:attach -- --project 9757286514949987213 --screen a208bced…
 *   npm run stitch:attach -- --project projects/… --screen projects/…/screens/… \
 *     --label "The Analyst Stack" --width 1280 --dry-run
 *
 * Steps
 * -----
 *   1. get_screen      the generated screen must exist before anything else
 *   2. get_project     read the current instances and their sourceScreen values
 *   3. update_project  only when absent; sends the merged list, never a lone one
 *   4. list_screens    confirm the project now lists the screen
 *   5. get_project     confirm the instance is on the canvas
 *
 * Secrets never leave .env and are never printed. The key is read from
 * STITCH_API_KEY_1 (or STITCH_API_KEY) exactly like the MCP bridge does.
 */

import { existsSync, readFileSync } from "node:fs";
import https from "node:https";

const UPSTREAM =
  process.env.STITCH_MCP_URL || "https://stitch.googleapis.com/mcp";
const ENV_FILE = process.env.STITCH_ENV_FILE || `${process.cwd()}/.env`;
const REQUEST_TIMEOUT_MS = 120_000;
const DEFAULT_CANVAS_WIDTH = 1280;

// ---------------------------------------------------------------------------
// Arguments
// ---------------------------------------------------------------------------

function parseArgs(argv) {
  const options = { dryRun: false };
  for (let i = 0; i < argv.length; i += 1) {
    const flag = argv[i];
    const next = argv[i + 1];
    switch (flag) {
      case "--project":
        options.project = next;
        i += 1;
        break;
      case "--screen":
        options.screen = next;
        i += 1;
        break;
      case "--label":
        options.label = next;
        i += 1;
        break;
      case "--width":
        options.width = Number(next);
        i += 1;
        break;
      case "--height":
        options.height = Number(next);
        i += 1;
        break;
      case "--x":
        options.x = Number(next);
        i += 1;
        break;
      case "--y":
        options.y = Number(next);
        i += 1;
        break;
      case "--dry-run":
        options.dryRun = true;
        break;
      case "--help":
      case "-h":
        options.help = true;
        break;
      default:
        if (flag.startsWith("--")) throw new Error(`Unknown option: ${flag}`);
    }
  }
  return options;
}

function usage() {
  return [
    "Attach a generated Stitch screen to its project and verify it.",
    "",
    "  npm run stitch:attach -- --project <id|projects/id> --screen <id|projects/id/screens/id>",
    "",
    "Options",
    "  --label <text>    canvas label, defaults to the screen title",
    "  --width <px>      canvas width, defaults to 1280",
    "  --height <px>     canvas height, defaults to the screen aspect ratio",
    "  --x <px> --y <px> canvas position, default 0 0",
    "  --dry-run         report what would change without writing",
  ].join("\n");
}

// ---------------------------------------------------------------------------
// Resource names
// ---------------------------------------------------------------------------

function projectName(value) {
  if (!value) throw new Error("--project is required");
  const trimmed = String(value).trim().replace(/\/+$/, "");
  return trimmed.startsWith("projects/") ? trimmed : `projects/${trimmed}`;
}

function screenName(value, project) {
  if (!value) throw new Error("--screen is required");
  const trimmed = String(value).trim().replace(/\/+$/, "");
  if (trimmed.includes("/")) {
    if (!trimmed.startsWith("projects/"))
      throw new Error(`Not a screen resource name: ${value}`);
    if (!trimmed.includes("/screens/"))
      throw new Error(`Not a screen resource name: ${value}`);
    return trimmed;
  }
  return `${project}/screens/${trimmed}`;
}

/** Compare resource names by project id + screen id, ignoring surrounding text. */
function screenKey(resource) {
  const match = String(resource ?? "").match(
    /projects\/([^/]+)\/screens\/([^/]+)$/,
  );
  return match ? `${match[1]}/${match[2]}` : null;
}

function projectKey(resource) {
  const match = String(resource ?? "").match(/projects\/([^/]+)$/);
  return match ? match[1] : null;
}

// ---------------------------------------------------------------------------
// Upstream
// ---------------------------------------------------------------------------

function readKey() {
  let fromFile = {};
  if (existsSync(ENV_FILE)) {
    for (const rawLine of readFileSync(ENV_FILE, "utf8").split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const match = line.match(
        /^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/,
      );
      if (!match) continue;
      fromFile[match[1]] = match[2].trim().replace(/^["']|["']$/g, "");
    }
  }
  const key = String(
    process.env.STITCH_API_KEY_1 ??
      fromFile.STITCH_API_KEY_1 ??
      process.env.STITCH_API_KEY ??
      fromFile.STITCH_API_KEY ??
      "",
  ).trim();
  if (!key) {
    throw new Error(
      `No Stitch key found. Add STITCH_API_KEY_1 to ${ENV_FILE} (see docs/MCP-STITCH.md).`,
    );
  }
  return key;
}

function post(key, body) {
  return new Promise((resolve, reject) => {
    const payload = Buffer.from(JSON.stringify(body), "utf8");
    const url = new URL(UPSTREAM);
    const request = https.request(
      {
        hostname: url.hostname,
        port: url.port || 443,
        path: `${url.pathname}${url.search}`,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json, text/event-stream",
          "Content-Length": payload.length,
          "X-Goog-Api-Key": key,
        },
      },
      (response) => {
        const chunks = [];
        response.on("data", (chunk) => chunks.push(chunk));
        response.on("end", () => {
          const body = Buffer.concat(chunks).toString("utf8");
          resolve({ status: response.statusCode ?? 0, body });
        });
      },
    );
    request.setTimeout(REQUEST_TIMEOUT_MS, () => {
      request.destroy(
        new Error(`Stitch did not respond within ${REQUEST_TIMEOUT_MS}ms`),
      );
    });
    request.on("error", reject);
    request.write(payload);
    request.end();
  });
}

/** Pull the tool result out of a JSON or SSE envelope. */
function toolResult(response) {
  const text = response.body.trim();
  if (!text)
    throw new Error(`Stitch returned an empty body (HTTP ${response.status}).`);

  let envelope = null;

  // Plain JSON first; fall back to the SSE frames Stitch uses for streams.
  try {
    envelope = JSON.parse(text);
  } catch {
    const payloads = text
      .split(/\r?\n\r?\n/)
      .map((block) =>
        block
          .split(/\r?\n/)
          .filter((line) => line.startsWith("data:"))
          .map((line) => line.slice(5).replace(/^ /, ""))
          .join("\n"),
      )
      .filter((payload) => payload.trim());
    for (const payload of payloads) {
      try {
        const parsed = JSON.parse(payload);
        if (parsed.result || parsed.error) envelope = parsed;
      } catch {
        // keep looking
      }
    }
  }

  if (!envelope)
    throw new Error(
      `Stitch returned no JSON-RPC result (HTTP ${response.status}).`,
    );
  if (envelope.error)
    throw new Error(envelope.error.message ?? "Stitch JSON-RPC error.");

  const result = envelope.result;
  if (result?.isError) {
    const message = (result.content ?? [])
      .map((part) => part?.text ?? "")
      .join(" ")
      .trim();
    throw new Error(message || "Stitch tool returned isError.");
  }

  if (result?.structuredContent) return result.structuredContent;
  const raw = (result?.content ?? []).find(
    (part) => typeof part?.text === "string",
  )?.text;
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

async function callTool(key, name, args) {
  const response = await post(key, {
    jsonrpc: "2.0",
    id: Date.now(),
    method: "tools/call",
    params: { name, arguments: args },
  });
  return toolResult(response);
}

// ---------------------------------------------------------------------------
// Steps
// ---------------------------------------------------------------------------

function log(message) {
  console.log(message);
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    log(usage());
    return;
  }

  const project = projectName(options.project);
  const screen = screenName(options.screen, project);
  const projectId = projectKey(project);
  const screenId = screenKey(screen);

  if (!projectId) throw new Error(`Not a project resource name: ${project}`);
  if (!screenId) throw new Error(`Not a screen resource name: ${screen}`);
  if (!screenId.startsWith(`${projectId}/`)) {
    throw new Error(`Screen ${screenId} does not belong to ${projectId}.`);
  }

  const key = readKey();

  // 1. The screen resource must exist. Never assume generation saved it.
  const found = await callTool(key, "get_screen", { name: screen });
  if (!found?.name)
    throw new Error(`get_screen returned no screen for ${screen}.`);
  log(`screen      ${found.name}`);
  log(`title       ${found.title ?? "(untitled)"}`);
  log(
    `render      ${found.width ?? "?"}x${found.height ?? "?"} ${found.deviceType ?? ""}`.trimEnd(),
  );

  // 2. Read current instances. Compare by resource key, not by string equality.
  const before = await callTool(key, "get_project", { name: project });
  const existing = Array.isArray(before?.screenInstances)
    ? before.screenInstances
    : [];
  const match = existing.find(
    (instance) => screenKey(instance?.sourceScreen) === screenId,
  );

  if (match) {
    log("");
    log(
      `attached    already on the canvas as "${match.label ?? match.title ?? "(unlabelled)"}"`,
    );
    log(`instances   ${existing.length}`);
    log("no change written.");
    return;
  }

  if (options.dryRun) {
    log("");
    log(
      `attached    no — would add one instance (project has ${existing.length})`,
    );
    log("dry run; nothing written.");
    return;
  }

  // 3. Build one instance. The canvas box is a display size, not the render
  //    resolution: a 2560x2048 render is shown at 1280 wide by default.
  const renderWidth = Number(found.width);
  const renderHeight = Number(found.height);
  const width =
    Number.isFinite(options.width) && options.width > 0
      ? Math.round(options.width)
      : DEFAULT_CANVAS_WIDTH;
  const height =
    Number.isFinite(options.height) && options.height > 0
      ? Math.round(options.height)
      : Number.isFinite(renderWidth) &&
          renderWidth > 0 &&
          Number.isFinite(renderHeight) &&
          renderHeight > 0
        ? Math.round((width * renderHeight) / renderWidth)
        : Math.round((width * 4) / 3);

  const instance = {
    sourceScreen: screen,
    type: "SCREEN_INSTANCE",
    width,
    height,
    x: Number.isFinite(options.x) ? Math.round(options.x) : 0,
    y: Number.isFinite(options.y) ? Math.round(options.y) : 0,
    label: options.label ?? found.title ?? screenId,
    needsLayout: false,
  };

  // 4. Send the merged list, never a lone instance: replacing the array would
  //    drop any screen already on the canvas.
  const updated = await callTool(key, "update_project", {
    name: project,
    screenInstances: [...existing, instance],
    updateMask: ["screenInstances"],
  });

  const written = Array.isArray(updated?.screenInstances)
    ? updated.screenInstances
    : [];
  const wrote = written.some(
    (item) => screenKey(item?.sourceScreen) === screenId,
  );
  if (!wrote)
    throw new Error(
      "update_project succeeded but the new instance is not in the response.",
    );

  // 5. Verify at project level, not just in the update response.
  const listed = await callTool(key, "list_screens", { projectId });
  const listedScreens = Array.isArray(listed?.screens) ? listed.screens : [];
  const listedMatch = listedScreens.some(
    (item) => screenKey(item?.name) === screenId,
  );

  const after = await callTool(key, "get_project", { name: project });
  const afterInstances = Array.isArray(after?.screenInstances)
    ? after.screenInstances
    : [];
  const canvasMatch = afterInstances.some(
    (item) => screenKey(item?.sourceScreen) === screenId,
  );

  log("");
  log(
    `attached    "${instance.label}" at ${width}x${height} (${instance.x}, ${instance.y})`,
  );
  log(
    `instances   ${before.screenInstances?.length ?? 0} -> ${afterInstances.length}`,
  );
  log(
    `verified    list_screens ${listedMatch ? "lists it" : "does not list it"} (${listedScreens.length} screen(s)); get_project ${canvasMatch ? "has it" : "does not have it"}`,
  );

  if (!listedMatch || !canvasMatch) {
    throw new Error(
      "Attach wrote an instance but project-level verification failed. Inspect the project before retrying.",
    );
  }

  log("");
  log("ok.");
}

try {
  await main();
} catch (error) {
  console.error(`stitch:attach failed: ${error.message}`);
  process.exit(1);
}
