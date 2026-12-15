import type { Metadata } from "next";

import { ProjectForm } from "@/components/admin/project-form";

export const metadata: Metadata = {
  title: "New project | Admin",
  robots: { index: false, follow: false },
};

export default function NewProjectPage() {
  return (
    <div className="mx-auto w-full max-w-content">
      <ProjectForm />
    </div>
  );
}
