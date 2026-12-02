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
    <nav aria-label="Admin" className="border-b border-border">
      <ul className="mx-auto flex min-h-12 max-w-content flex-wrap items-center gap-x-4 gap-y-1 px-5 py-2 sm:gap-x-6 sm:px-8 lg:px-12">
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap font-mono text-[0.6875rem] uppercase tracking-[0.14em] ${active ? "text-foreground" : "text-muted-foreground"}`}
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
