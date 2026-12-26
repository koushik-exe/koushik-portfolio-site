import { prisma } from "@/lib/db";
import { DEFAULT_SITE_STATUS, normalizeStatus, type SiteStatusValue } from "@/lib/status";
import { readServerDataOr } from "@/lib/server-errors";

/**
 * Public read for the home identity card. Missing rows (or an unknown tone)
 * fall back to the default line, so the cover never renders empty. A database
 * outage uses the same safe fallback instead of failing the whole cover.
 */
export async function getSiteStatus(): Promise<SiteStatusValue> {
  return readServerDataOr(
    "site status",
    async () => {
      const row = await prisma.siteStatus.findUnique({ where: { id: 1 } });
      return normalizeStatus(row);
    },
    DEFAULT_SITE_STATUS,
  );
}
