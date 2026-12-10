import { Table2 } from "lucide-react";

import { n8nSheetNote, n8nSheetRows } from "@/lib/n8n-platform";
import { cn } from "@/lib/utils";

/**
 * The Sheets side of the mock's scoring section. It shows the shape of the
 * destination table, not real rows: the caption marks the preview as
 * synthetic.
 */
export function SheetsPreview() {
  return (
    <article className="flex min-w-0 flex-col justify-between gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:col-span-5">
      <div className="flex flex-col gap-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-link uppercase">
          <Table2 aria-hidden="true" className="size-3.5" />
          Stage 05 · Google Sheets
        </span>
        <h2 className="font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-3xl">
          Logged sheet rows
        </h2>
        <p className="max-w-[48ch] text-base leading-relaxed text-pretty text-muted-foreground">
          Scored listings append as rows that can be sorted and reviewed.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="overflow-x-auto rounded-lg border border-border bg-background">
          <table className="w-full border-collapse text-left font-mono text-[0.6875rem] sm:text-xs">
            <thead>
              <tr className="border-b border-border text-[0.625rem] tracking-[0.14em] text-muted-foreground uppercase">
                <th scope="col" className="px-2 py-2.5 font-medium sm:px-3">
                  Role
                </th>
                <th scope="col" className="px-2 py-2.5 font-medium sm:px-3">
                  Fit score
                </th>
                <th scope="col" className="px-2 py-2.5 font-medium sm:px-3">
                  Skills
                </th>
              </tr>
            </thead>
            <tbody>
              {n8nSheetRows.map((row) => (
                <tr
                  key={row.role}
                  className="border-t border-border first:border-t-0"
                >
                  <td className="px-2 py-2.5 text-foreground sm:px-3">
                    {row.role}
                  </td>
                  <td
                    className={cn(
                      "px-2 py-2.5 whitespace-nowrap tabular-nums sm:px-3",
                      row.tone === "success" ? "text-success" : "text-warning",
                    )}
                  >
                    {row.score}
                  </td>
                  <td className="px-2 py-2.5 whitespace-nowrap text-muted-foreground sm:px-3">
                    {row.matched}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          {n8nSheetNote}
        </p>
      </div>
    </article>
  );
}
