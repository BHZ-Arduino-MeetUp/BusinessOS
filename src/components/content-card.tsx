import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { excerpt } from "@/lib/excerpt";
import { formatDate } from "@/lib/format";
import type { ContentPage, ContentStatus, SectionId } from "@/lib/types";

const STATUS_LABEL: Record<ContentStatus, string> = {
  draft: "Rascunho",
  "in-progress": "Em andamento",
  validated: "Validado",
  done: "Concluído",
};

// Grayscale-only badge treatment: weight/fill distinguishes status, never
// hue. `done` reads as the most "finished" (filled dark), `draft` as the
// lightest (outline).
const STATUS_VARIANT: Record<
  ContentStatus,
  "outline" | "secondary" | "default"
> = {
  draft: "outline",
  "in-progress": "outline",
  validated: "secondary",
  done: "default",
};

interface ContentCardProps {
  page: ContentPage;
  /** Section this card is being rendered under -- determines the link
   * target, since `oferta` lives under both `direcao` and `validacao`. */
  sectionId: SectionId;
  className?: string;
}

/** One content page, presented as a card. Same component/design for both
 * grid and list layouts -- only the surrounding container changes. */
export function ContentCard({ page, sectionId, className }: ContentCardProps) {
  return (
    <Link
      href={`/${sectionId}/${page.slug}`}
      className="block rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Card
        className={
          "h-full transition-colors hover:bg-muted/50" +
          (className ? ` ${className}` : "")
        }
      >
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <CardTitle>{page.title}</CardTitle>
            <Badge variant={STATUS_VARIANT[page.status]}>
              {STATUS_LABEL[page.status]}
            </Badge>
          </div>
          <CardDescription>{excerpt(page.body)}</CardDescription>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground">
          Atualizado em {formatDate(page.updatedAt)}
        </CardContent>
      </Card>
    </Link>
  );
}
