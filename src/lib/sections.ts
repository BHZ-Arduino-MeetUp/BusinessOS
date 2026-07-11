import type { SectionId } from "./types";

/** Minimal descriptor of a page as it appears in navigation, before any
 * markdown file is read from disk. */
export interface SectionPageRef {
  id: string;
  label: string;
}

/** A top-level section of the information architecture. */
export interface Section {
  id: SectionId;
  label: string;
  /** Ordered list of page ids/labels that belong (primarily or via
   * `alsoShowIn`) to this section's nav. */
  pages: SectionPageRef[];
}

/**
 * Static config for the BusinessOS information architecture.
 *
 * This is the single source of truth for navigation structure: the sidebar
 * nav and each section's page grid are rendered from this, not re-derived
 * from the filesystem. Fixed by design — see project spec.
 */
export const sections: Section[] = [
  {
    id: "founder",
    label: "Founder",
    pages: [
      { id: "founder-objetivo", label: "Objetivo" },
      { id: "founder-estilo-de-vida", label: "Estilo de Vida" },
    ],
  },
  {
    id: "direcao",
    label: "Direção",
    pages: [
      { id: "direcao-mapa-mercado", label: "Mapa do Mercado" },
      { id: "direcao-mapa-problemas", label: "Mapa de Problemas" },
      { id: "direcao-perfil-ideal-cliente", label: "Perfil Ideal de Cliente" },
      { id: "direcao-tese-valor", label: "Tese de Valor" },
      { id: "oferta", label: "Oferta" },
    ],
  },
  {
    id: "validacao",
    label: "Validação",
    pages: [
      { id: "oferta", label: "Oferta" },
      { id: "validacao-primeiros-clientes", label: "Primeiros Clientes" },
    ],
  },
  {
    id: "caixa",
    label: "Caixa",
    pages: [
      { id: "caixa-fluxo-caixa", label: "Fluxo de Caixa" },
      { id: "caixa-erp", label: "ERP" },
    ],
  },
];

/** All known page ids across every section, de-duplicated (`oferta`
 * appears once even though it's listed under two sections). Used to
 * validate ids coming from the outside (e.g. API route params) before
 * touching the filesystem. */
export const allPageIds: string[] = Array.from(
  new Set(sections.flatMap((section) => section.pages.map((page) => page.id)))
);

export function isKnownPageId(id: string): boolean {
  return allPageIds.includes(id);
}

export function getSection(id: SectionId): Section | undefined {
  return sections.find((section) => section.id === id);
}
