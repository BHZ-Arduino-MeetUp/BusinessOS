import fs from "fs";
import path from "path";
import matter from "gray-matter";

import type {
  ContentPage,
  ContentPageFrontmatter,
  SavePageInput,
} from "./types";
import { allPageIds } from "./sections";

// Server-only module: reads/writes markdown files under `content/`.
// Do not import this from client components.

const CONTENT_DIR = path.join(process.cwd(), "content");

function filePathFor(id: string): string {
  return path.join(CONTENT_DIR, `${id}.md`);
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function parseFile(id: string, raw: string): ContentPage {
  const { data, content } = matter(raw);
  const frontmatter = data as ContentPageFrontmatter;
  return {
    ...frontmatter,
    id: frontmatter.id ?? id,
    body: content.replace(/^\n+/, "").replace(/\s+$/, "\n"),
    slug: id,
  };
}

/** Load a single content page by id. Returns null if the file doesn't exist. */
export function getPage(id: string): ContentPage | null {
  const filePath = filePathFor(id);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const raw = fs.readFileSync(filePath, "utf-8");
  return parseFile(id, raw);
}

/** Load every known content page from disk. */
export function getAllPages(): ContentPage[] {
  return allPageIds
    .map((id) => getPage(id))
    .filter((page): page is ContentPage => page !== null);
}

/**
 * Load every page belonging to a section, whether as its primary `section`
 * or via `alsoShowIn`.
 */
export function getPagesForSection(section: string): ContentPage[] {
  return getAllPages().filter(
    (page) =>
      page.section === section ||
      (page.alsoShowIn ?? []).includes(section as ContentPage["section"])
  );
}

/**
 * Merge `data` into the existing frontmatter/body of page `id`, bump
 * `updatedAt` to today, and write the result back to `content/<id>.md`.
 */
export function savePage(id: string, data: SavePageInput): ContentPage {
  const existing = getPage(id);
  if (!existing) {
    throw new Error(`Cannot save unknown content page: ${id}`);
  }

  const { body: existingBody, slug: _slug, ...existingFrontmatter } = existing;
  void _slug;

  const mergedFrontmatter: ContentPageFrontmatter = {
    ...existingFrontmatter,
    ...data.frontmatter,
    id,
    updatedAt: todayIso(),
  };

  const mergedBody = data.body ?? existingBody;

  const fileContents = matter.stringify(mergedBody, mergedFrontmatter);
  fs.writeFileSync(filePathFor(id), fileContents, "utf-8");

  return {
    ...mergedFrontmatter,
    body: mergedBody.replace(/^\n+/, "").replace(/\s+$/, "\n"),
    slug: id,
  };
}
