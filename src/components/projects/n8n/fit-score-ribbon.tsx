import { Activity } from "lucide-react";

import { n8nRibbonNote, n8nSampleListings } from "@/lib/n8n-platform";

import {
  ActivityRibbon,
  type ActivityPoint,
} from "./activity-ribbon/activity-ribbon";

const fitScorePoints: readonly ActivityPoint[] = n8nSampleListings.map(
  (item) => ({
    label: item.title,
    value: item.score,
  }),
);

/**
 * Illustrative fit-score ribbon for the n8n case study. It plots the same
 * three synthetic sample listings the scorer uses, so the values are never
 * measured results; the kicker, caption and hidden table all say so.
 */
export function FitScoreRibbon() {
  return (
    <section
      aria-labelledby="fit-score-heading"
      className="grid gap-6 lg:grid-cols-12 lg:items-center"
    >
      <div className="flex min-w-0 flex-col gap-3 lg:col-span-6">
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] tracking-[0.14em] text-link uppercase">
          <Activity aria-hidden="true" className="size-3.5" />
          Illustration · synthetic sample data
        </span>
        <h2
          id="fit-score-heading"
          className="font-heading text-2xl leading-tight font-semibold tracking-[-0.015em] text-balance text-foreground sm:text-3xl"
        >
          Two of three sample roles score above 85
        </h2>
        <p
          id="fit-score-summary"
          className="max-w-[58ch] text-base leading-relaxed text-pretty text-muted-foreground"
        >
          Data Analyst and MIS Analyst score 92 and 88 out of 100, while
          Reporting Analyst scores 41 in this synthetic sample.
        </p>
      </div>

      <figure className="flex min-w-0 flex-col gap-3 lg:col-span-6 lg:items-end">
        <div className="w-full max-w-[388px]">
          <ActivityRibbon
            data={fitScorePoints}
            label="Sample fit score"
            unit="/ 100"
            defaultIndex={2}
            showDelta={false}
            describedBy="fit-score-summary fit-score-caption"
          />
        </div>

        <div className="sr-only">
          <table>
            <caption>Sample fit scores (illustrative synthetic data)</caption>
            <thead>
              <tr>
                <th scope="col">Role</th>
                <th scope="col">Fit score (/ 100)</th>
              </tr>
            </thead>
            <tbody>
              {n8nSampleListings.map((item) => (
                <tr key={item.id}>
                  <th scope="row">{item.title}</th>
                  <td>{item.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <figcaption
          id="fit-score-caption"
          className="w-full max-w-[388px] text-xs leading-relaxed text-muted-foreground"
        >
          {n8nRibbonNote}
        </figcaption>
      </figure>
    </section>
  );
}
