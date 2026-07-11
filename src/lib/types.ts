/**
 * Frontmatter schema for BusinessOS content pages.
 *
 * Every piece of business content is a Markdown file with YAML frontmatter,
 * stored on disk under `content/<id>.md`. This is the single source of
 * truth consumed by both the web UI and any future AI agents that read/write
 * the files directly.
 */

/** The four top-level sections of the information architecture. */
export type SectionId = "founder" | "direcao" | "validacao" | "caixa";

/** Lifecycle status of a content page. */
export type ContentStatus = "draft" | "in-progress" | "validated" | "done";

/** Parsed YAML frontmatter for a content page. */
export interface ContentPageFrontmatter {
  id: string;
  title: string;
  /** Primary section this page belongs to. */
  section: SectionId;
  /** Additional section ids this page's nav link should also appear under. */
  alsoShowIn?: SectionId[];
  /** Sort order within its primary section. */
  order: number;
  status: ContentStatus;
  /** ISO date string (YYYY-MM-DD), updated whenever the content body changes. */
  updatedAt: string;
  /** Whether AI agents should treat this page as active context. */
  aiContext: boolean;
  /** Ids of agent/skill definitions associated with this page. */
  relatedAgents: string[];
  tags: string[];
}

/** A fully-loaded content page: frontmatter + parsed body + slug. */
export interface ContentPage extends ContentPageFrontmatter {
  /** The markdown body (content after the frontmatter block). */
  body: string;
  /** The page's id, identical to `id` above and to the filename stem. Kept
   * as a separate field to make it easy to key UI lists / routes off of. */
  slug: string;
}

/** Shape accepted by `savePage` for partial updates. */
export interface SavePageInput {
  frontmatter?: Partial<ContentPageFrontmatter>;
  body?: string;
}
