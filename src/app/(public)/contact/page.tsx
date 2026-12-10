import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarCheck,
  Clock3,
  Compass,
  Mail,
  MapPin,
} from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { LocalTime } from "@/components/contact/local-time";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact Koushik C through the validated form. Based in Karur, Tamil Nadu and open to relocating to Chennai, Bengaluru or Coimbatore.",
  path: "/contact",
});

const socials = [
  {
    label: "GitHub",
    href: siteConfig.social.github,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-4"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: siteConfig.social.linkedin,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-4"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section
      aria-labelledby="contact-heading"
      id="contact"
      className="border-t border-border"
    >
      <div className="mx-auto w-full max-w-content px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: who, where, and how to reach a person. */}
          <div className="contact-enter flex flex-col gap-7 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <p className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm font-medium text-success">
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full bg-success"
                />
                Available for analyst roles
              </p>

              <h1
                id="contact-heading"
                className="font-heading text-4xl leading-[1.06] font-semibold tracking-[-0.02em] text-balance text-foreground sm:text-5xl"
              >
                Start a conversation
              </h1>

              <p className="max-w-[46ch] text-lg leading-relaxed text-pretty text-muted-foreground">
                Based in Karur, Tamil Nadu, and open to relocating to{" "}
                <mark className="rounded-sm bg-highlight/35 px-1 py-0.5 text-foreground [box-decoration-break:clone]">
                  Chennai, Bengaluru or Coimbatore
                </mark>
                . Share a role, ask about a project, or send a note.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-success/25 bg-success/12 text-success"
                >
                  <CalendarCheck className="size-4" />
                </span>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">
                    Open for roles
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Data, Business &amp; MIS Analyst
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-warning/25 bg-warning/12 text-warning"
                >
                  <BriefcaseBusiness className="size-4" />
                </span>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">
                    Currently
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Junior Analyst at ObjectWays
                  </span>
                </div>
              </div>
            </div>

            <a
              href="#contact-form"
              className="group flex min-h-16 items-center justify-between gap-3 rounded-xl border border-link/30 bg-accent/60 p-3 shadow-sm transition-colors duration-200 outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-4"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <Mail aria-hidden="true" className="size-4 shrink-0 text-link" />
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">
                    Replies by email
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    Use the form; I reply to the address you share.
                  </span>
                </span>
              </span>
              <ArrowDown
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-link"
              />
            </a>

            <dl className="flex flex-col gap-3 border-t border-border pt-5">
              <div className="flex flex-col gap-1 py-1 sm:flex-row sm:items-center sm:justify-between">
                <dt className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin aria-hidden="true" className="size-4 text-primary" />
                  Current base
                </dt>
                <dd className="text-base text-foreground">Karur, Tamil Nadu</dd>
              </div>
              <div className="flex flex-col gap-1 py-1 sm:flex-row sm:items-center sm:justify-between">
                <dt className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <Compass aria-hidden="true" className="size-4 text-primary" />
                  Open to relocate
                </dt>
                <dd className="text-base text-foreground">
                  Chennai · Bengaluru · Coimbatore
                </dd>
              </div>
              <div className="flex flex-col gap-1 py-1 sm:flex-row sm:items-center sm:justify-between">
                <dt className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock3 aria-hidden="true" className="size-4 text-primary" />
                  Local time
                </dt>
                <dd className="inline-flex items-center gap-2 text-base text-foreground">
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 rounded-full bg-success"
                  />
                  <LocalTime />
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-4 border-t border-border pt-6">
              <h2 className="font-mono text-[0.6875rem] tracking-[0.16em] text-muted-foreground uppercase">
                Find me on
              </h2>
              <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                {socials.map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-11 items-center justify-between gap-2 rounded-sm border-b border-border px-1 py-2 text-sm font-medium text-foreground transition-colors duration-200 outline-none hover:border-link hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <span className="text-muted-foreground transition-colors duration-200 group-hover:text-link">
                        {icon}
                      </span>
                      {label}
                      <span className="sr-only">(opens in a new tab)</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-link"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: the validated form. */}
          <div className="contact-enter lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
