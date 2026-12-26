"use client";

import Link from "next/link";
import { useEffect } from "react";

const styles = `
  :root {
    color-scheme: light dark;
    --error-bg: #f4f0e6;
    --error-fg: #17191e;
    --error-muted: #565a63;
    --error-border: #e2e0d8;
    --error-card: #ffffff;
    --error-primary: #13213c;
    --error-primary-fg: #fafaf7;
    --error-ring: #1d4ed8;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --error-bg: #070a12;
      --error-fg: #ecedef;
      --error-muted: #a3a9b5;
      --error-border: #242a35;
      --error-card: #12161e;
      --error-primary: #ecedef;
      --error-primary-fg: #0d1016;
      --error-ring: #9dbbff;
    }
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100dvh;
    display: grid;
    place-items: center;
    padding: 1.5rem;
    background: var(--error-bg);
    color: var(--error-fg);
    font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
    line-height: 1.6;
  }
  main { width: 100%; max-width: 38rem; text-align: center; }
  .eyebrow {
    margin: 0 0 1rem;
    font-size: 0.6875rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--error-muted);
  }
  h1 {
    margin: 0;
    font-family: ui-serif, Georgia, Cambria, "Times New Roman", serif;
    font-size: clamp(2rem, 6vw, 3rem);
    line-height: 1.1;
    letter-spacing: -0.02em;
  }
  p { margin: 1rem auto 0; max-width: 52ch; color: var(--error-muted); }
  .actions {
    margin-top: 2rem;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.75rem;
  }
  button, a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 2.75rem;
    padding: 0 1.25rem;
    border-radius: 0.5rem;
    border: 1px solid transparent;
    font: inherit;
    font-size: 0.875rem;
    font-weight: 500;
    text-decoration: none;
    cursor: pointer;
  }
  button { background: var(--error-primary); color: var(--error-primary-fg); }
  a { background: var(--error-card); color: var(--error-fg); border-color: var(--error-border); }
  button:focus-visible, a:focus-visible {
    outline: 2px solid var(--error-ring);
    outline-offset: 2px;
  }
`;

/**
 * Last-resort boundary for failures in a root layout (public or admin). It
 * replaces the document, so it carries its own html/body, OS-theme styling and
 * title. Server error details are not rendered.
 */
export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Root layout error", error);
  }, [error]);

  return (
    <html lang="en">
      <head>
        <title>Something went wrong | Koushik C</title>
        <style>{styles}</style>
      </head>
      <body>
        <main>
          <p className="eyebrow">Koushik C</p>
          <h1>Something went wrong</h1>
          <p>
            The page could not be loaded. Try again, or return to the home page.
          </p>
          <div className="actions">
            <button type="button" onClick={() => retry()}>
              Try again
            </button>
            <Link href="/">Back to home</Link>
          </div>
        </main>
      </body>
    </html>
  );
}
