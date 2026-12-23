import type { GenerationPreferences } from "./Generation";

// Counts 4, 5, 7 and 8 also occur on agents configured before length presets.
export const lengths = [
  { label: "Short", words: 500, count: 3 },
  { label: "Regular", words: 1000, count: 6 },
  { label: "Long", words: 2000, count: 12 },
  { label: "Extra long", words: 3000, count: 18 },
] as const;

// Every level is one independently written passage. A parent also gets its own text.
export function articlePlan(count: number) {
  const groups = count <= 4 ? count : count <= 6 ? 3 : count <= 12 ? 4 : 6;
  const levels = Array.from({ length: count }, (_, i) =>
    i === 0 || Math.floor((i * groups) / count) !== Math.floor(((i - 1) * groups) / count) ? 2 : 3,
  );
  const words = lengths.find((l) => l.count === count)?.words ?? (count === 5 ? 1000 : count * 180);
  return { levels, words, passageWords: Math.min(185, Math.round((words - 100) / count)) };
}

// Slot zero is the cover. Body slots are one-based. Missing placement preserves
// the spacing of existing agents that chose an exact image count.
export function inlineSlots(p: Pick<GenerationPreferences, "headings" | "inline" | "placement">) {
  const { headings, placement } = p;
  if (!placement && !p.inline) return [];
  if (placement && placement !== "spread")
    return articlePlan(headings)
      .levels.map((level, i) => (level === 2 || placement.endsWith("All") ? i + 1 : 0))
      .filter(Boolean);
  const count = placement ? (headings <= 6 ? 2 : 3) : p.inline;
  return Array.from(
    { length: count },
    (_, i) => 1 + Math.floor(((i + (placement ? 0.5 : 0)) * headings) / count),
  );
}
