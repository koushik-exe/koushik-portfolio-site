import type { Metadata } from "next";

import { StatusForm } from "@/components/admin/status-form";
import { getAdminStatus } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: "Status | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminStatusPage() {
  const status = await getAdminStatus();

  return (
    <div className="mx-auto w-full max-w-content">
      <StatusForm initial={status} />
    </div>
  );
}
