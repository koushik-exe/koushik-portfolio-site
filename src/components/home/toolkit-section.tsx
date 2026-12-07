import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { CoreToolCard } from "@/components/home/core-tool-card";
import { InventoryPanel } from "@/components/home/inventory-panel";
import { SectionOpener } from "@/components/home/section-opener";
import { WorkflowPanel } from "@/components/home/workflow-panel";
import { Reveal } from "@/components/motion/reveal";
import { coreTools } from "@/lib/toolkit";

/** The analyst stack as a small instrument dashboard, not a chip wall. */
export function ToolkitSection() {
  return (
    <section
      aria-labelledby="toolkit-heading"
      className="py-14 sm:py-16 lg:py-20"
    >
      <Reveal>
        <div className="mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12">
          <SectionOpener
            id="toolkit-heading"
            index="02"
            label="Toolkit"
            title="The analyst stack"
            intro="Tools I use for querying, cleaning, automating and explaining data."
          />

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-12 lg:grid-cols-12 lg:gap-6">
            {coreTools.map((tool, index) => (
              <div key={tool.name} className="col-span-1 lg:col-span-3">
                <CoreToolCard
                  index={String(index + 1).padStart(2, "0")}
                  name={tool.name}
                  detail={tool.detail}
                  visual={{
                    category: tool.category,
                    glyph: tool.glyph,
                    accent: tool.accent,
                  }}
                />
              </div>
            ))}

            <div className="col-span-2 lg:col-span-5">
              <WorkflowPanel />
            </div>

            <div className="col-span-2 lg:col-span-7">
              <InventoryPanel />
            </div>
          </div>

          <div className="mt-8 border-t border-border">
            <Link
              href="/about#about-skills-heading"
              className="group inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-medium text-foreground transition-colors duration-150 ease-out outline-none hover:text-link focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Full skills inventory
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
