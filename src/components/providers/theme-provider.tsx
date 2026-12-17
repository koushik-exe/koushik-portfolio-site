"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

// next-themes renders its pre-paint theme bootstrap as a <script> inside the
// provider. On the server that script must stay executable so the theme is
// applied before the first paint. When React creates the provider on the
// client (client-side navigation, Fast Refresh), React 19 never executes a
// script element and warns "Encountered a script tag while rendering React
// component". On the client we hand it an inert data block instead; the
// server-rendered copy still runs, and next-themes sets
// suppressHydrationWarning on the tag so the type difference does not warn.
const scriptProps =
  typeof window === "undefined" ? undefined : { type: "application/json" };

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      enableColorScheme
      disableTransitionOnChange
      scriptProps={scriptProps}
    >
      {children}
    </NextThemesProvider>
  );
}
