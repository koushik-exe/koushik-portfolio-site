"use client";

import { Menu } from "lucide-react";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import type { NavItem } from "@/lib/site";

const loadSheet = () => import("@/components/mobile-nav-sheet");

const MobileNavSheet = dynamic(
  () => loadSheet().then((mod) => mod.MobileNavSheet),
  { ssr: false }
);

export function MobileNav({ nav }: { nav: NavItem[] }) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  const preload = () => {
    void loadSheet();
  };

  const openSheet = () => {
    setMounted(true);
    setOpen(true);
  };

  return (
    <>
      <Button
        ref={triggerRef}
        type="button"
        variant="ghost"
        size="icon"
        data-mobile-nav-trigger="true"
        className="size-11 lg:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={openSheet}
        onPointerEnter={preload}
        onFocus={preload}
        onTouchStart={preload}
      >
        <Menu aria-hidden="true" />
      </Button>
      {mounted ? (
        <MobileNavSheet
          nav={nav}
          open={open}
          onOpenChange={setOpen}
          triggerRef={triggerRef}
        />
      ) : null}
    </>
  );
}
