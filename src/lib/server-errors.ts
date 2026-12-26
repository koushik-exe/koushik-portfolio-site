/**
 * Server-side error boundaries for data reads and Server Actions.
 *
 * Only a small, non-sensitive signature (error type plus a machine code/status
 * when present) is written to logs, never raw messages or values that could
 * contain connection strings or visitor data. Callers receive a generic
 * `ServerDataError` so boundary UI and API responses cannot leak internals.
 */

export class ServerDataError extends Error {
  constructor() {
    super("Data is temporarily unavailable.");
    this.name = "ServerDataError";
  }
}

export function errorSignature(error: unknown): string {
  const kind = error instanceof Error ? error.name : typeof error;
  if (typeof error !== "object" || error === null) return kind;
  if ("code" in error && typeof (error as { code?: unknown }).code === "string") {
    const code = (error as { code: string }).code;
    if (/^[A-Z0-9_-]{1,32}$/i.test(code)) return `${kind} (${code})`;
  }
  if ("status" in error && typeof (error as { status?: unknown }).status === "number") {
    return `${kind} (${(error as { status: number }).status})`;
  }
  return kind;
}

export function logServerError(scope: string, error: unknown): void {
  console.error(`[${scope}] ${errorSignature(error)}`);
}

export async function readServerData<T>(
  scope: string,
  read: () => Promise<T>,
): Promise<T> {
  try {
    return await read();
  } catch (error) {
    logServerError(scope, error);
    throw new ServerDataError();
  }
}

export async function readServerDataOr<T>(
  scope: string,
  read: () => Promise<T>,
  fallback: T,
): Promise<T> {
  try {
    return await read();
  } catch (error) {
    logServerError(scope, error);
    return fallback;
  }
}
