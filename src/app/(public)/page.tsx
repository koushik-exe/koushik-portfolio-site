import { ClosingCta } from "@/components/closing-cta";
import { HomeBoard } from "@/components/home/home-board";
import { RecordSection } from "@/components/home/record-section";
import { SelectedWork } from "@/components/home/selected-work";
import { ToolkitSection } from "@/components/home/toolkit-section";
import { relocationLine } from "@/lib/home";
import { createPageMetadata, createPersonJsonLd } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-url";

export const metadata = createPageMetadata({
  // The layout title template does not apply to the page in the same segment,
  // so the home title includes the brand suffix explicitly.
  title: "Data Analyst | SQL, Excel & Python | Koushik C",
  description:
    "Junior Analyst at ObjectWays with an MBA in Business Analytics. I use SQL, Python and Excel to turn raw data into clear business insight.",
  path: "/",
});

const personJsonLd = JSON.stringify(
  createPersonJsonLd(getSiteUrl()),
).replace(/</g, "\\u003c");

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: personJsonLd }}
      />
      <HomeBoard />
      <SelectedWork />
      <ToolkitSection />
      <RecordSection />
      <ClosingCta
        headingId="contact-heading"
        eyebrow={
          <>
            <span className="text-primary-foreground">04</span>
            <span aria-hidden="true"> / </span>
            Contact
          </>
        }
        heading="Hiring for an analyst role?"
        body={relocationLine}
      />
    </>
  );
}
