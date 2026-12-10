import { cn } from "@/lib/utils";
import { toolKeyFor } from "@/lib/project-tools";

type ToolIconProps = {
  tool: string;
  className?: string;
};

/**
 * Decorative tool marks for the six published tools. All colour comes from
 * the `--tool-a/b/c` custom properties set by `.project-tool-*` in
 * globals.css, so the marks follow both themes without a second palette.
 */
export function ToolIcon({ tool, className }: ToolIconProps) {
  const key = toolKeyFor(tool);

  if (!key) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
        className={cn("project-tool-mark size-5", className)}
      >
        <circle
          cx="12"
          cy="12"
          r="7"
          fill="none"
          stroke="var(--tool-c)"
          strokeWidth="1.6"
        />
        <circle cx="12" cy="12" r="2.2" fill="var(--tool-a)" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cn("project-tool-mark size-5", `project-tool-${key}`, className)}
    >
      {key === "python" ? (
        <>
          <path
            d="M11.9 2C7.4 2 7.8 3.9 7.8 3.9V6H12.1V6.7H5.9C5.9 6.7 3 6.4 3 10.9C3 15.4 5.5 15.2 5.5 15.2H7V13.1C7 13.1 6.9 10.6 9.5 10.6H14C14 10.6 16.3 10.6 16.3 8.4V4.4C16.3 4.4 16.7 2 11.9 2Z"
            fill="var(--tool-a)"
          />
          <path
            d="M12.1 22C16.6 22 16.2 20.1 16.2 20.1V18H11.9V17.3H18.1C18.1 17.3 21 17.6 21 13.1C21 8.6 18.5 8.8 18.5 8.8H17V10.9C17 10.9 17.1 13.4 14.5 13.4H10C10 13.4 7.7 13.4 7.7 15.6V19.6C7.7 19.6 7.3 22 12.1 22Z"
            fill="var(--tool-b)"
          />
        </>
      ) : null}

      {key === "n8n" ? (
        <>
          <circle
            cx="5"
            cy="12"
            r="2.3"
            fill="none"
            stroke="var(--tool-a)"
            strokeWidth="1.8"
          />
          <circle
            cx="12"
            cy="7"
            r="2.3"
            fill="none"
            stroke="var(--tool-a)"
            strokeWidth="1.8"
          />
          <circle
            cx="12"
            cy="17"
            r="2.3"
            fill="none"
            stroke="var(--tool-b)"
            strokeWidth="1.8"
          />
          <circle
            cx="19"
            cy="12"
            r="2.3"
            fill="none"
            stroke="var(--tool-b)"
            strokeWidth="1.8"
          />
          <path
            d="M7.2 10.7L9.8 8.3M7.2 13.3L9.8 15.7M14.2 8.3L16.8 10.7M14.2 15.7L16.8 13.3"
            fill="none"
            stroke="var(--tool-c)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      ) : null}

      {key === "ollama" ? (
        <>
          <rect
            x="6"
            y="7"
            width="12"
            height="13"
            rx="6"
            fill="none"
            stroke="var(--tool-a)"
            strokeWidth="1.7"
          />
          <path
            d="M8.5 7.5L7.5 3.5L10.5 6M15.5 7.5L16.5 3.5L13.5 6"
            fill="none"
            stroke="var(--tool-a)"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9.8" cy="12" r="1.1" fill="var(--tool-b)" />
          <circle cx="14.2" cy="12" r="1.1" fill="var(--tool-b)" />
        </>
      ) : null}

      {key === "sheets" ? (
        <>
          <rect
            x="5"
            y="3"
            width="14"
            height="18"
            rx="2"
            fill="none"
            stroke="var(--tool-a)"
            strokeWidth="1.7"
          />
          <path
            d="M8 9H16M8 13H16M8 17H16M12 9V17"
            fill="none"
            stroke="var(--tool-a)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </>
      ) : null}

      {key === "html" ? (
        <>
          <path
            d="M4 3L5.5 19.5L12 21.5L18.5 19.5L20 3H4Z"
            fill="none"
            stroke="var(--tool-a)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8 8H16L15.6 11.5H9L9.3 15L12 16L14.7 15L15 13"
            fill="none"
            stroke="var(--tool-a)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : null}

      {key === "tailwind" ? (
        <path
          d="M12 6C9.3 6 7.7 7.3 7 10C8 8.7 9.2 8.2 10.5 8.5C11.3 8.7 11.8 9.2 12.4 9.8C13.4 10.8 14.5 12 17 12C19.7 12 21.3 10.7 22 8C21 9.3 19.8 9.8 18.5 9.5C17.7 9.3 17.2 8.8 16.6 8.2C15.6 7.2 14.5 6 12 6ZM7 12C4.3 12 2.7 13.3 2 16C3 14.7 4.2 14.2 5.5 14.5C6.3 14.7 6.8 15.2 7.4 15.8C8.4 16.8 9.5 18 12 18C14.7 18 16.3 16.7 17 14C16 15.3 14.8 15.8 13.5 15.5C12.7 15.3 12.2 14.8 11.6 14.2C10.6 13.2 9.5 12 7 12Z"
          fill="var(--tool-a)"
        />
      ) : null}
    </svg>
  );
}
