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
    <div className="mx-auto w-full max-w-2xl">
      <h1 className="font-heading text-2xl font-semibold tracking-tight">
        Status
      </h1>
      <p className="mt-1 max-w-prose text-sm leading-relaxed text-muted-foreground">
        The availability line in the home page identity card. Save it here and
        the public page updates immediately.
      </p>
      <div className="mt-8">
        <StatusForm initial={status} />
      </div>
    </div>
  );
}
