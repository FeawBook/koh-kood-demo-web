export interface SeoContent {
  title: string;
  description: string;
  keywords: string[];
  ogTitle: string;
  ogDescription: string;
}

export interface HeroContent {
  nameEn: string;
  nameTh: string;
  tagline: string;
  altSpellings: string[];
}

/** A highlight bullet is either a plain string or a flagged object. */
export type Highlight = string | { text: string; uncertain?: boolean };

export interface HistorySection {
  /** kebab-case slug used as the in-page anchor (`#${id}`). */
  id: string;
  title: string;
  titleTh?: string;
  summary?: string;
  body: string[];
  highlights?: Highlight[];
}

export interface TimelineEntry {
  year: string;
  sortKey?: number;
  label: string;
  description: string;
  sourceIds?: string[];
  uncertain?: boolean;
}

export interface SourceEntry {
  id: string;
  title: string;
  publisher: string;
  url: string;
  accessedDate: string;
}

export interface ImageNote {
  section: string;
  need: string;
  status: string;
}

export interface HistoryContent {
  seo: SeoContent;
  hero: HeroContent;
  sections: HistorySection[];
  timeline: TimelineEntry[];
  sources: SourceEntry[];
  imageNotes: ImageNote[];
}

/** The id of the section that should be rendered with the centerpiece treatment. */
export const FEATURE_SECTION_ID = "franco-siamese";
