import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ContentCard } from "./content-card";
import type { ContentPage } from "@/lib/types";

/**
 * `ContentCard` is the single card design used for every content page,
 * whether shown in a grid or a stacked list -- see `SectionContent`, which
 * only changes the surrounding container.
 */
const meta = {
  title: "ui/ContentCard",
  component: ContentCard,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ContentCard>;

export default meta;
type Story = StoryObj<typeof meta>;

function makePage(overrides: Partial<ContentPage>): ContentPage {
  return {
    id: "direcao-tese-valor",
    slug: "direcao-tese-valor",
    title: "Tese de Valor",
    section: "direcao",
    order: 4,
    status: "draft",
    updatedAt: "2026-07-11",
    aiContext: true,
    relatedAgents: [],
    tags: [],
    body: "## Tese central\n\nO negócio cria valor ao resolver **o problema X** para o cliente Y, cobrando de forma recorrente por isso.",
    ...overrides,
  };
}

export const Draft: Story = {
  args: {
    page: makePage({ status: "draft" }),
    sectionId: "direcao",
  },
};

export const InProgress: Story = {
  args: {
    page: makePage({
      title: "Mapa de Problemas",
      slug: "direcao-mapa-problemas",
      status: "in-progress",
      body: "Lista de problemas reais observados em conversas com clientes potenciais, ordenados por frequência e intensidade da dor.",
    }),
    sectionId: "direcao",
  },
};

export const Validated: Story = {
  args: {
    page: makePage({
      title: "Oferta",
      slug: "oferta",
      status: "validated",
      body: "Pacote mensal com escopo fixo e suporte via chat, validado com os primeiros 5 clientes pagantes.",
    }),
    sectionId: "validacao",
  },
};

export const Done: Story = {
  args: {
    page: makePage({
      title: "Fluxo de Caixa",
      slug: "caixa-fluxo-caixa",
      section: "caixa",
      status: "done",
      body: "Entradas, saídas e saldo consolidados mensalmente, com alerta automático quando o caixa cair abaixo de dois meses de reserva.",
    }),
    sectionId: "caixa",
  },
};

export const EmptyBody: Story = {
  args: {
    page: makePage({
      title: "Estilo de Vida",
      slug: "founder-estilo-de-vida",
      section: "founder",
      body: "",
    }),
    sectionId: "founder",
  },
};
