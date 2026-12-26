import { OG_CONTENT_TYPE } from "@/lib/og";
import { logServerError } from "@/lib/server-errors";

/**
 * Shared response for the two social-card route handlers. A render failure
 * returns a small plain-text 500 with no internals instead of an HTML error
 * page, and the log keeps only the safe error signature.
 */
export async function socialImageResponse(
  render: () => Promise<Response>,
): Promise<Response> {
  try {
    const image = await render();
    return new Response(image.body, {
      headers: {
        "Content-Type": OG_CONTENT_TYPE,
        "Cache-Control":
          "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
      },
    });
  } catch (error) {
    logServerError("social image", error);
    return new Response("Image temporarily unavailable.", {
      status: 500,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }
}
