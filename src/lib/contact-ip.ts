import { isIP } from "node:net";

/**
 * Resolve a rate-limit key from request headers without trusting a
 * client-supplied chain.
 *
 * The site deploys on Vercel, which sets `x-vercel-forwarded-for` and
 * `x-real-ip` at the edge and overwrites `x-forwarded-for`. Prefer the
 * platform headers first. For `x-forwarded-for`, read the right-most valid
 * address (appended closest to the edge), not the left-most value a client
 * can prepend. Never return an unvalidated header value.
 */
const MAX_HEADER_LENGTH = 2048;
const MAX_IP_LENGTH = 45;

function lastValidIp(value: string | null): string | null {
  if (!value || value.length > MAX_HEADER_LENGTH) return null;
  const parts = value.split(",");
  for (let index = parts.length - 1; index >= 0; index -= 1) {
    const candidate = parts[index]?.trim();
    if (
      candidate &&
      candidate.length <= MAX_IP_LENGTH &&
      isIP(candidate) !== 0
    ) {
      return candidate;
    }
  }
  return null;
}

export function clientIpFromHeaders(headers: Pick<Headers, "get">): string {
  for (const name of [
    "x-vercel-forwarded-for",
    "x-real-ip",
    "x-forwarded-for",
  ] as const) {
    const ip = lastValidIp(headers.get(name));
    if (ip) return ip;
  }
  return "unknown";
}
