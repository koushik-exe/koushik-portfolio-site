const topics = [
  { label: "SQL", color: "var(--record-1)" },
  { label: "Excel", color: "var(--record-1)" },
  {
    label: "Python",
    color: "color-mix(in oklab, var(--record-2) 70%, var(--foreground))",
  },
  { label: "data analysis", color: "var(--foreground)" },
] as const;

/**
 * The four published subjects as a broadsheet index. The numerals are design
 * labels, not counts; only the total subjects figure is a real length.
 */
export function BlogTopics() {
  const subjectCount = String(topics.length).padStart(2, "0");

  return (
    <section aria-labelledby="blog-topics-heading">
      <div className="flex items-baseline justify-between gap-6 border-b border-border pb-2.5">
        <h2
          id="blog-topics-heading"
          className="font-mono text-[0.6875rem] tracking-[0.16em] text-foreground uppercase"
        >
          Topics
        </h2>
        <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase tabular-nums">
          {subjectCount} subjects
        </p>
      </div>

      <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
        {topics.map((topic, index) => (
          <li
            key={topic.label}
            className="flex items-baseline gap-3 border-b border-border py-3.5 sm:py-4"
          >
            <span
              aria-hidden="true"
              className="font-mono text-[0.6875rem] leading-none tabular-nums"
              style={{ color: topic.color }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-[0.9375rem] leading-snug text-foreground">
              {topic.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
