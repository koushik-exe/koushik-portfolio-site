"use client";

import { useEffect } from "react";

/**
 * DESIGN 17.6: counts one view per browser session per post per day.
 *
 * A Server Component render cannot do this: a prefetch, a refresh and a
 * build-time prerender would all count as readers. The beacon runs after the
 * page is visible, sends no body and stores nothing on the device beyond a
 * session-scoped flag so a client-side navigation back does not double count.
 */
export function ViewBeacon({ slug }: { slug: string }) {
  useEffect(() => {
    const day = new Date().toISOString().slice(0, 10);
    const key = `koushik:view:${slug}:${day}`;

    try {
      if (window.sessionStorage.getItem(key)) return;
      window.sessionStorage.setItem(key, "1");
    } catch {
      // Storage can be blocked; counting once anyway is better than not at all.
    }

    void fetch(`/api/views/${encodeURIComponent(slug)}`, {
      method: "POST",
      keepalive: true,
      cache: "no-store",
    }).catch(() => {
      // Counting is best effort; the page stays usable when it fails.
    });
  }, [slug]);

  return null;
}
