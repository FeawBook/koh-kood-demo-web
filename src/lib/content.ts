import historyJson from "../../content/history.json";
import type {
  Highlight,
  HistoryContent,
  TimelineEntry,
} from "@/types/history";

// The JSON shape is validated by the HistoryContent interface. We cast once at
// the import boundary so consumers get a typed object everywhere else.
export const history = historyJson as unknown as HistoryContent;

/**
 * The most recent `accessedDate` across all sources, used as the visible
 * "last updated" stamp on the page. Falls back to today's date if the sources
 * list is empty.
 */
export function getLastUpdated(): string {
  if (history.sources.length === 0) {
    return new Date().toISOString().slice(0, 10);
  }
  return history.sources
    .map((s) => s.accessedDate)
    .sort()
    .at(-1) as string;
}

/**
 * Flatten editorial uncertainties from highlights and timeline entries into a
 * single ordered list, prefixed with the section/timeline label they belong to.
 */
export function collectUncertainties(): string[] {
  const out: string[] = [];

  for (const section of history.sections) {
    for (const h of section.highlights ?? []) {
      const flagged = isFlaggedHighlight(h);
      if (flagged) {
        out.push(`${section.title}: ${flagged.text}`);
      }
    }
  }

  for (const entry of history.timeline) {
    if (entry.uncertain) {
      out.push(`Timeline · ${entry.year} — ${entry.label}: dating or detail not firmly attested.`);
    }
  }

  return out;
}

export function isFlaggedHighlight(
  h: Highlight,
): { text: string; uncertain: boolean } | null {
  if (typeof h === "string") return null;
  if (!h.uncertain) return null;
  return { text: h.text, uncertain: true };
}

export function highlightText(h: Highlight): string {
  return typeof h === "string" ? h : h.text;
}

export function highlightIsUncertain(h: Highlight): boolean {
  return typeof h !== "string" && Boolean(h.uncertain);
}

/**
 * Sort timeline entries by `sortKey` (numeric) when available, falling back to
 * source order. Returns a new array.
 */
export function sortedTimeline(): TimelineEntry[] {
  return [...history.timeline].sort((a, b) => {
    const ak = a.sortKey ?? Number.MAX_SAFE_INTEGER;
    const bk = b.sortKey ?? Number.MAX_SAFE_INTEGER;
    return ak - bk;
  });
}
