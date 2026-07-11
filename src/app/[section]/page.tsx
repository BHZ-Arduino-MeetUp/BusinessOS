import { notFound } from "next/navigation";

import { SectionContent } from "@/components/section-content";
import { getPagesForSection } from "@/lib/content";
import { getSection } from "@/lib/sections";
import type { SectionId } from "@/lib/types";

interface SectionPageProps {
  params: Promise<{ section: string }>;
}

export default async function SectionLandingPage({
  params,
}: SectionPageProps) {
  const { section: sectionParam } = await params;

  const section = getSection(sectionParam as SectionId);
  if (!section) notFound();

  // sections.ts is the source of truth for ordering (not incidental
  // filesystem/array order), so pages are sorted to match its declared
  // page list -- this is also what keeps `oferta` in the right spot when
  // viewed under Validação vs. Direção.
  const order = section.pages.map((page) => page.id);
  const pages = getPagesForSection(section.id).sort(
    (a, b) => order.indexOf(a.slug) - order.indexOf(b.slug)
  );

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold tracking-tight">
        {section.label}
      </h1>
      <SectionContent pages={pages} sectionId={section.id} />
    </div>
  );
}
