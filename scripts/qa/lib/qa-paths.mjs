import { existsSync, mkdirSync, realpathSync } from "node:fs";
import { tmpdir } from "node:os";
import {
  basename,
  dirname,
  isAbsolute,
  join,
  relative,
  resolve,
  sep,
} from "node:path";
import { fileURLToPath } from "node:url";

import dotenv from "dotenv";

const HELPER_DIR = dirname(fileURLToPath(import.meta.url));

/** Repository root resolved from this file, independent of process.cwd(). */
export const REPO_ROOT = resolve(HELPER_DIR, "../../..");

const DEFAULT_BASE_URL = "http://localhost:3000";
const DEFAULT_OUTPUT_DIR_NAME = "koushik-portfolio-qa";
const SUITE_NAME_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function parseBaseUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("QA_BASE_URL must be a valid http(s) origin.");
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("QA_BASE_URL must use http or https.");
  }
  if (url.username || url.password) {
    throw new Error("QA_BASE_URL must not contain credentials.");
  }
  if (url.pathname !== "/" || url.search || url.hash) {
    throw new Error("QA_BASE_URL must be an origin without a path, query or hash.");
  }
  return url;
}

/** Load only the repository-root .env file, preserving shell overrides. */
export function loadRepoEnv() {
  return dotenv.config({
    path: join(REPO_ROOT, ".env"),
    override: false,
    quiet: true,
  });
}

/** Resolve and normalize the local QA server origin. */
export function resolveBaseUrl() {
  const raw = process.env.QA_BASE_URL?.trim() || DEFAULT_BASE_URL;
  return parseBaseUrl(raw).origin;
}

/**
 * Derive the Auth.js admin session cookie from the configured base URL.
 * Auth.js uses the cookie name as the JWT salt and adds the __Secure- prefix
 * for HTTPS cookies.
 */
export function adminSessionCookieSettings(baseUrl = resolveBaseUrl()) {
  const url = parseBaseUrl(baseUrl);
  const configuredAuthUrl = process.env.AUTH_URL ?? process.env.NEXTAUTH_URL;
  if (configuredAuthUrl) {
    const authUrl = parseBaseUrl(configuredAuthUrl);
    if (authUrl.origin !== url.origin) {
      throw new Error(
        "AUTH_URL/NEXTAUTH_URL must match QA_BASE_URL for local admin QA.",
      );
    }
  }
  const secure = url.protocol === "https:";
  const name = secure
    ? "__Secure-authjs.session-token"
    : "authjs.session-token";

  return {
    name,
    salt: name,
    url: new URL("/", url.origin).toString(),
    httpOnly: true,
    sameSite: "Lax",
    secure,
  };
}

function isInside(parent, candidate) {
  const from = process.platform === "win32" ? parent.toLowerCase() : parent;
  const to = process.platform === "win32" ? candidate.toLowerCase() : candidate;
  const rel = relative(from, to);
  return (
    rel === "" ||
    (rel !== ".." && !rel.startsWith(`..${sep}`) && !isAbsolute(rel))
  );
}

/**
 * Resolve existing symlinks in the target path before the directory is
 * created, so a symlinked ancestor cannot redirect output into the repo.
 */
function realPathWithExistingAncestor(target) {
  let current = resolve(target);
  const suffix = [];

  while (!existsSync(current)) {
    const parent = dirname(current);
    if (parent === current) break;
    suffix.unshift(basename(current));
    current = parent;
  }

  return resolve(realpathSync.native(current), ...suffix);
}

/**
 * Return a validated, absolute screenshot directory under OS temp (or
 * QA_OUT_DIR), create it, and print the resolved path. Paths inside the
 * repository — including docs/stitch-review — are rejected before mkdir.
 */
export function resolveOutDir(suite) {
  if (typeof suite !== "string" || !SUITE_NAME_PATTERN.test(suite)) {
    throw new Error(
      "QA output suite must be a lowercase kebab-case directory name.",
    );
  }

  const configuredBase = process.env.QA_OUT_DIR?.trim();
  if (configuredBase && !isAbsolute(configuredBase)) {
    throw new Error("QA_OUT_DIR must be an absolute directory path.");
  }
  const baseDir = configuredBase
    ? resolve(configuredBase)
    : resolve(tmpdir(), DEFAULT_OUTPUT_DIR_NAME);
  const outDir = resolve(baseDir, suite);

  const repoRoot = resolve(REPO_ROOT);
  const realRepoRoot = realpathSync.native(repoRoot);
  const realOutDir = realPathWithExistingAncestor(outDir);

  if (isInside(repoRoot, outDir) || isInside(realRepoRoot, realOutDir)) {
    throw new Error(
      `Refusing to write QA screenshots inside the repository: ${outDir}. ` +
        "Set QA_OUT_DIR to a directory outside the project.",
    );
  }

  mkdirSync(outDir, { recursive: true });
  console.log(`QA screenshots: ${outDir}`);
  return outDir;
}
