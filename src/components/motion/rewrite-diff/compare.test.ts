import { describe, expect, it } from "vitest";

import { compareRewrite, type RewriteDiffPart } from "./compare";

const acceptAll = (parts: RewriteDiffPart[]) =>
  parts.map((part) => (part.id >= 0 ? part.after : part.before)).join("");

const rejectAll = (parts: RewriteDiffPart[]) =>
  parts.map((part) => (part.id >= 0 ? part.before : part.after)).join("");

describe("compareRewrite", () => {
  it("returns a single unchanged part and count 0 for identical text", () => {
    const original = "The report is ready.";
    const result = compareRewrite(original, original);

    expect(result.count).toBe(0);
    expect(result.parts).toEqual([
      { before: original, after: original, id: -1 },
    ]);
    expect(acceptAll(result.parts)).toBe(original);
    expect(rejectAll(result.parts)).toBe(original);
  });

  it("reconstructs the suggestion when every edit is accepted and the original when rejected", () => {
    const original = "We can meet on Friday to review the design.";
    const suggestion =
      "We can meet on Thursday to finalize the design.";
    const result = compareRewrite(original, suggestion);

    expect(result.count).toBe(2);
    expect(acceptAll(result.parts)).toBe(suggestion);
    expect(rejectAll(result.parts)).toBe(original);
    expect(result.parts.filter((part) => part.id >= 0).map((part) => part.id)).toEqual([
      0, 1,
    ]);
  });

  it("tokenizes words, punctuation and contractions separately from the tokens around them", () => {
    const punctuation = compareRewrite("Hello, world!", "Hello, world?");
    expect(punctuation.count).toBe(1);
    expect(punctuation.parts).toEqual([
      { before: "Hello, world", after: "Hello, world", id: -1 },
      { before: "!", after: "?", id: 0 },
    ]);

    const contraction = compareRewrite("don't stop", "don't go");
    expect(contraction.count).toBe(1);
    expect(contraction.parts).toEqual([
      { before: "don't ", after: "don't ", id: -1 },
      { before: "stop", after: "go", id: 0 },
    ]);

    const expanded = compareRewrite("I don't agree.", "I do not agree.");
    expect(expanded.count).toBe(1);
    expect(expanded.parts).toEqual([
      { before: "I ", after: "I ", id: -1 },
      { before: "don't", after: "do not", id: 0 },
      { before: " agree.", after: " agree.", id: -1 },
    ]);

    const curly = compareRewrite("I don’t know.", "I don't know.");
    expect(curly.count).toBe(1);
    expect(curly.parts).toEqual([
      { before: "I ", after: "I ", id: -1 },
      { before: "don’t", after: "don't", id: 0 },
      { before: " know.", after: " know.", id: -1 },
    ]);
  });

  it("handles insert-only, delete-only and replacement edits", () => {
    const inserted = compareRewrite(
      "We can meet Friday.",
      "We can meet on Friday.",
    );
    expect(inserted.count).toBe(1);
    expect(inserted.parts).toEqual([
      { before: "We can meet ", after: "We can meet ", id: -1 },
      { before: "", after: "on ", id: 0 },
      { before: "Friday.", after: "Friday.", id: -1 },
    ]);

    const deleted = compareRewrite(
      "We can meet on Friday.",
      "We can meet Friday.",
    );
    expect(deleted.count).toBe(1);
    expect(deleted.parts).toEqual([
      { before: "We can meet ", after: "We can meet ", id: -1 },
      { before: "on ", after: "", id: 0 },
      { before: "Friday.", after: "Friday.", id: -1 },
    ]);

    const replaced = compareRewrite(
      "The report is ready.",
      "The summary is ready.",
    );
    expect(replaced.count).toBe(1);
    expect(replaced.parts).toEqual([
      { before: "The ", after: "The ", id: -1 },
      { before: "report", after: "summary", id: 0 },
      { before: " is ready.", after: " is ready.", id: -1 },
    ]);
  });

  it("coalesces whitespace changes and absorbs whitespace around edits", () => {
    const spacing = compareRewrite("one two", "one  two");
    expect(spacing.count).toBe(1);
    expect(spacing.parts).toEqual([
      { before: "one", after: "one", id: -1 },
      { before: " ", after: "  ", id: 0 },
      { before: "two", after: "two", id: -1 },
    ]);

    const merged = compareRewrite("a b", "x y");
    expect(merged.count).toBe(1);
    expect(merged.parts).toEqual([{ before: "a b", after: "x y", id: 0 }]);

    const trimmed = compareRewrite("one  two", "one two");
    expect(trimmed.count).toBe(1);
    expect(trimmed.parts).toEqual([
      { before: "one", after: "one", id: -1 },
      { before: "  ", after: " ", id: 0 },
      { before: "two", after: "two", id: -1 },
    ]);
  });

  it("handles empty strings", () => {
    expect(compareRewrite("", "")).toEqual({ parts: [], count: 0 });

    const insertion = compareRewrite("", "Hello");
    expect(insertion).toEqual({
      parts: [{ before: "", after: "Hello", id: 0 }],
      count: 1,
    });

    const deletion = compareRewrite("Hello", "");
    expect(deletion).toEqual({
      parts: [{ before: "Hello", after: "", id: 0 }],
      count: 1,
    });
  });

  it("counts multiple edits and numbers them in order", () => {
    const result = compareRewrite("a b c d", "a x c y");

    expect(result.count).toBe(2);
    expect(result.parts).toEqual([
      { before: "a ", after: "a ", id: -1 },
      { before: "b", after: "x", id: 0 },
      { before: " c ", after: " c ", id: -1 },
      { before: "d", after: "y", id: 1 },
    ]);
  });

  it("falls back to a single replaced span above 1,000,000 LCS cells", () => {
    const original = Array.from({ length: 1050 }, (_, i) => `alpha${i}`).join(" ");
    const suggestion = Array.from({ length: 1050 }, (_, i) => `beta${i}`).join(" ");
    const result = compareRewrite(original, suggestion);

    expect(result.count).toBe(1);
    expect(result.parts).toEqual([{ before: original, after: suggestion, id: 0 }]);
    expect(acceptAll(result.parts)).toBe(suggestion);
    expect(rejectAll(result.parts)).toBe(original);
  });

  it("reconstructs suggestion and original across deterministic multi-change pairs", () => {
    const pairs: Array<[string, string]> = [
      ["", "Added line."],
      ["Removed line.", ""],
      ["The report is ready.", "The summary is ready."],
      ["We can meet on Friday.", "We can meet on Thursday."],
      ["one two", "one  two"],
      ["a b c d", "a x c y"],
      ["Hello, world!", "Hello, world?"],
      ["I don’t know.", "I don't know."],
      [
        "SQL, Excel and Python for reporting.",
        "SQL, Excel, Python and business analysis for reporting.",
      ],
    ];

    for (const [original, suggestion] of pairs) {
      const result = compareRewrite(original, suggestion);
      expect(acceptAll(result.parts)).toBe(suggestion);
      expect(rejectAll(result.parts)).toBe(original);
      const ids = result.parts.filter((part) => part.id >= 0).map((part) => part.id);
      expect(ids).toEqual(Array.from({ length: result.count }, (_, i) => i));
    }
  });
});
