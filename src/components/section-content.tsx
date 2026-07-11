"use client";

import { ContentCard } from "@/components/content-card";
import { ViewToggle } from "@/components/view-toggle";
import { useViewMode } from "@/hooks/use-view-mode";
import type { ContentPage, SectionId } from "@/lib/types";

interface SectionContentProps {
  pages: ContentPage[];
  sectionId: SectionId;
}

/** Card collection for a section landing page, with a grid/list toggle.
 * Both layouts reuse the same `ContentCard` -- only the container changes. */
export function SectionContent({ pages, sectionId }: SectionContentProps) {
  const [view, setView] = useViewMode("grid");

  if (pages.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Nenhuma página encontrada nesta seção ainda.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">
        <ViewToggle value={view} onChange={setView} />
      </div>
      {view === "grid" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {pages.map((page) => (
            <ContentCard key={page.slug} page={page} sectionId={sectionId} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {pages.map((page) => (
            <ContentCard key={page.slug} page={page} sectionId={sectionId} />
          ))}
        </div>
      )}
    </div>
  );
}
