import Link from "next/link";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { sections } from "@/lib/sections";
import type { SectionId } from "@/lib/types";

const SECTION_BLURB: Record<SectionId, string> = {
  founder: "Objetivo pessoal e estilo de vida que o negócio deve viabilizar.",
  direcao:
    "Mercado, problemas, cliente ideal, tese de valor e oferta do negócio.",
  validacao: "Evidência real de mercado: a oferta e os primeiros clientes.",
  caixa: "Fluxo de caixa e o registro operacional do dia a dia.",
};

export default function Home() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">BusinessOS</h1>
        <p className="max-w-prose text-muted-foreground">
          O contexto vivo do seu negócio — objetivo, direção, validação e
          caixa — num só lugar, editável e legível também por agentes de IA.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {sections.map((section) => (
          <Link key={section.id} href={`/${section.id}`} className="block rounded-xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
            <Card className="h-full transition-colors hover:bg-muted/50">
              <CardHeader>
                <CardTitle className="text-lg">{section.label}</CardTitle>
                <CardDescription>{SECTION_BLURB[section.id]}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
