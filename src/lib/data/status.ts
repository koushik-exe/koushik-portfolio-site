import { prisma } from "@/lib/db";
import { normalizeStatus, type SiteStatusValue } from "@/lib/status";

/**
 * Public read for the home identity card. Missing rows (or an unknown tone)
 * fall back to the default line, so the cover never renders empty.
 */
export async function getSiteStatus(): Promise<SiteStatusValue> {
  const row = await prisma.siteStatus.findUnique({ where: { id: 1 } });
  return normalizeStatus(row);
}
