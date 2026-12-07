import { Languages, MapPin, Route } from "lucide-react";

import { homeMeta } from "@/lib/home";

/**
 * The practical facts a recruiter checks after the pitch: where Koushik is,
 * where he will move, and what he speaks. One flat band of three cells under
 * the hero grid, divided by hairlines rather than boxed into another card.
 *
 * Source: PROFILE.md lines 11 and 33, via `homeMeta`.
 */
const META_ICONS = [MapPin, Route, Languages] as const;

export function HeroMeta() {
  return (
    <dl className="mt-8 grid border-y border-border sm:mt-10 sm:grid-cols-3">
      {homeMeta.map((item, index) => {
        const Icon = META_ICONS[index] ?? MapPin;

        return (
          <div
            key={item.label}
            className={`flex items-start gap-3 py-4 ${
              index > 0
                ? "border-t border-border sm:border-t-0 sm:border-l sm:pl-6"
                : ""
            } ${index < homeMeta.length - 1 ? "sm:pr-6" : ""}`}
          >
            <Icon
              aria-hidden="true"
              className="mt-0.5 size-3.5 shrink-0 text-link"
              strokeWidth={1.75}
            />
            <div className="min-w-0">
              <dt className="font-mono text-[0.625rem] leading-none tracking-[0.14em] text-muted-foreground uppercase">
                {item.label}
              </dt>
              <dd className="mt-1.5 text-[0.9375rem] leading-snug text-pretty text-foreground">
                {item.value}
              </dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}
