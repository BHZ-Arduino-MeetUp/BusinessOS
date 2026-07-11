import Link from "next/link";
import { notFound } from "next/navigation";

import { ContentPageEditor } from "@/components/content-page-editor";
import { getPage } from "@/lib/content";
import { getSection, isKnownPageId } from "@/lib/sections";
import type { SectionId } from "@/lib/types";

interface ContentPageRouteProps {
  params: Promise<{ section: string; pageId: string }>;
}

export default async function ContentPageRoute({
  params,
}: ContentPageRouteProps) {
  const { section: sectionParam, pageId } = await params;

  const section = getSection(sectionParam as SectionId);
  if (!section) notFound();

  if (!isKnownPageId(pageId)) notFound();

  const page = getPage(pageId);
  if (!page) notFound();

  const belongsToSection =
    page.section === section.id ||
    (page.alsoShowIn ?? []).includes(section.id);
  if (!belongsToSection) notFound();

  return (
    <div className="flex flex-col gap-6">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-sm text-muted-foreground"
      >
        <Link
          href={`/${section.id}`}
          className="rounded-md transition-colors hover:text-foreground"
        >
          {section.label}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-foreground">{page.title}</span>
      </nav>

      <ContentPageEditor page={page} />
    </div>
  );
}
