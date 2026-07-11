/**
 * Small hand-rolled Markdown-stripping helpers for card excerpts.
 *
 * Deliberately not a dependency: BusinessOS content bodies use a narrow
 * subset of Markdown (headings, lists, emphasis, links, code, tables), so a
 * couple of regex passes are enough to get readable plain-text previews
 * without pulling in a full Markdown AST parser.
 */

/** Strip common Markdown syntax from `markdown`, collapsing whitespace. */
export function stripMarkdown(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ") // fenced code blocks
    .replace(/`([^`]+)`/g, "$1") // inline code
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1") // images
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // links
    .replace(/^#{1,6}\s+/gm, "") // headings
    .replace(/^>\s?/gm, "") // blockquotes
    .replace(/^\s*[-*+]\s+/gm, "") // unordered list bullets
    .replace(/^\s*\d+\.\s+/gm, "") // ordered list bullets
    .replace(/(\*\*|__)(.*?)\1/g, "$2") // bold
    .replace(/(\*|_)(.*?)\1/g, "$2") // italics
    .replace(/~~(.*?)~~/g, "$1") // strikethrough
    .replace(/^\s*-{3,}\s*$/gm, " ") // horizontal rules
    .replace(/\|/g, " ") // table pipes
    .replace(/\s+/g, " ")
    .trim();
}

/** Strip Markdown from `markdown` and truncate to `maxLength` characters. */
export function excerpt(markdown: string, maxLength = 120): string {
  const stripped = stripMarkdown(markdown);
  if (!stripped) return "Sem conteúdo ainda.";
  if (stripped.length <= maxLength) return stripped;
  return `${stripped.slice(0, maxLength).trimEnd()}…`;
}
