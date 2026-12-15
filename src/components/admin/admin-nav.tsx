"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { label: "Projects", href: "/admin/projects" },
  { label: "Posts", href: "/admin/posts" },
  { label: "Testimonials", href: "/admin/testimonials" },
  { label: "Messages", href: "/admin/messages" },
  { label: "Status", href: "/admin/status" },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Admin"
      className="sticky top-16 z-30 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80"
    >
      <ul className="mx-auto flex max-w-content flex-wrap items-stretch gap-x-5 px-5 sm:px-8 lg:px-12">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-12 items-center border-b-2 pt-0.5 font-mono text-[0.6875rem] tracking-[0.14em] uppercase transition-colors ${
                  active
                    ? "border-link text-link"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
