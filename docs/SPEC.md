# SPEC — BusinessOS

Especificação técnica/arquitetural. Escrita para quem for implementar ou
dar continuidade ao código a partir daqui — assume-se familiaridade com
Next.js/TypeScript, mas nenhum contexto prévio desta conversa. Para o
"porquê" do produto, ver `BRIEFING.md`; para o escopo funcional completo,
ver `PRD.md`. Os três documentos usam os mesmos nomes de página, seção e
campo — esta é a referência técnica desses mesmos termos.

## 1. Stack

| Camada | Escolha |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Estilo | Tailwind CSS v4 |
| Componentes | shadcn/ui (sobre Radix/Base UI) |
| Documentação de componentes | Storybook |
| Parsing de conteúdo | `gray-matter` (Markdown + frontmatter YAML) |
| Persistência (MVP) | Sistema de arquivos local, sob `content/` |
| Persistência (planejada) | Supabase (ver seção 5) |
| Testes | Vitest (+ Storybook addon-vitest / Playwright para testes de browser) |

Este stack já está inicializado no repositório (`package.json`,
`.storybook/`, `vitest.config.ts`); esta seção documenta a escolha, não
propõe uma nova.

## 2. Modelo de conteúdo

Todo conteúdo de negócio é um arquivo Markdown com frontmatter YAML,
armazenado em `content/<id>.md`. Tipos em `src/lib/types.ts`.

### 2.1 Schema de frontmatter (`ContentPageFrontmatter`)

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | `string` | Identificador estável da página; deve bater com o nome do arquivo (sem `.md`) e com o `id` usado em `src/lib/sections.ts`. |
| `title` | `string` | Título de exibição da página. |
| `section` | `SectionId` (`"founder" \| "direcao" \| "validacao" \| "caixa"`) | Seção primária à qual a página pertence. |
| `alsoShowIn` | `SectionId[]` (opcional) | Seções adicionais em cuja navegação esta página também deve aparecer. Hoje só `oferta` usa este campo (`section: "direcao"`, `alsoShowIn: ["validacao"]`). |
| `order` | `number` | Posição de ordenação dentro da seção primária. |
| `status` | `ContentStatus` (`"draft" \| "in-progress" \| "validated" \| "done"`) | Estágio de maturidade do conteúdo daquela página — não é status de projeto de software, é status do pensamento de negócio registrado ali. |
| `updatedAt` | `string` (ISO `YYYY-MM-DD`) | Atualizado automaticamente pela rotina de salvar sempre que o corpo ou frontmatter muda. |
| `aiContext` | `boolean` | Sinaliza se agentes de IA devem tratar esta página como contexto ativo (incluir por padrão ao montar contexto para um agente). |
| `relatedAgents` | `string[]` | Ids de definições de agente/skill (ver seção 6) associadas a esta página. |
| `tags` | `string[]` | Tags livres para categorização/busca. |

### 2.2 Corpo Markdown

O corpo (conteúdo após o frontmatter) é o texto de negócio propriamente
dito — o que o fundador escreve e o que os agentes leem como contexto e
podem editar. Não há um schema rígido de seções dentro do corpo; cada
página é livre para estruturar seu próprio conteúdo em Markdown (títulos,
listas, tabelas leves), desde que a apresentação na UI continue tratando
isso como um bloco de conteúdo dentro de um card, não como uma tabela de
dados estruturados.

### 2.3 `ContentPage` e `SavePageInput`

`ContentPage` = `ContentPageFrontmatter` + `body` (corpo Markdown parseado,
sem o bloco de frontmatter) + `slug` (idêntico a `id`, mantido separado
para facilitar uso em rotas/listas de UI). `SavePageInput` aceita updates
parciais (`frontmatter?: Partial<ContentPageFrontmatter>`, `body?:
string`) para permitir salvar apenas o campo alterado.

## 3. Layout de arquivos

```
business-os/
├── content/                      # dado — um .md por página
│   ├── founder-objetivo.md
│   ├── founder-estilo-de-vida.md
│   ├── direcao-mapa-mercado.md
│   ├── direcao-mapa-problemas.md
│   ├── direcao-perfil-ideal-cliente.md
│   ├── direcao-tese-valor.md
│   ├── oferta.md
│   ├── validacao-primeiros-clientes.md
│   ├── caixa-fluxo-caixa.md
│   └── caixa-erp.md
├── src/
│   ├── lib/
│   │   ├── types.ts              # ContentPageFrontmatter, ContentPage, SavePageInput, SectionId, ContentStatus
│   │   ├── sections.ts           # árvore de IA/navegação: Section[], allPageIds, isKnownPageId, getSection
│   │   └── content.ts            # getPage, getAllPages, getPagesForSection, savePage (fs + gray-matter)
│   └── app/
│       ├── layout.tsx / page.tsx
│       └── api/
│           └── content/
│               └── [id]/
│                   └── route.ts  # API de leitura/gravação por id (planejada/em construção)
└── docs/                         # este conjunto de documentos
```

Pontos importantes:

- **`sections.ts` é a fonte de verdade da IA**, não o filesystem. A
  navegação (seções, páginas, ordem, o fato de `oferta` aparecer em duas
  seções) é derivada desse arquivo estático, não descoberta lendo
  `content/*.md` em tempo de execução. Isso mantém a IA fixa e intencional
  (ver `PRD.md` §3) mesmo que arquivos de conteúdo venham a ser adicionados
  por engano.
- **`content.ts` é a única porta de entrada para ler/escrever arquivos de
  conteúdo.** `getPage`, `getAllPages`, `getPagesForSection` leem;
  `savePage` faz merge parcial de frontmatter + corpo, atualiza
  `updatedAt` para a data corrente e regrava o arquivo via
  `matter.stringify`. Qualquer novo código que precise tocar `content/*.md`
  deve passar por este módulo — é server-only (usa `fs`), não importar em
  client components.
- **A rota de API (`src/app/api/content/[id]/route.ts`)** é a camada HTTP
  fina sobre `content.ts` que o formulário de edição na UI chama para
  persistir mudanças — valida o `id` contra `isKnownPageId` antes de
  tocar o filesystem, chama `savePage`, e retorna o `ContentPage`
  atualizado. Ainda não implementada neste ponto do projeto; este
  documento descreve a forma esperada para quem for implementá-la.

## 4. Design system — tokens já implementados

Implementado em `src/app/globals.css` e `components.json`
(shadcn). Resumo do que já existe:

- **Paleta estritamente grayscale.** Todas as variáveis de cor (`--background`,
  `--foreground`, `--primary`, `--accent`, `--destructive`, `--sidebar*`,
  `--chart-*` etc.) usam `oklch` com chroma zero (`oklch(L 0 0)`). Isso
  vale também para tokens que no shadcn padrão trazem cor (`--destructive`
  vem com vermelho por padrão, `--sidebar-primary` com azul) — foram
  neutralizados de propósito. Estados como "destrutivo" devem ser
  comunicados por rótulo/ícone/peso tipográfico/confirmação, nunca por
  cor.
- **Cantos generosamente arredondados.** `--radius: 0.875rem` como base,
  com `--radius-sm` a `--radius-4xl` derivados dele
  (`calc(var(--radius) * fator)`). Manter qualquer ajuste futuro de
  `--radius` na faixa de ~0.75rem–1rem para preservar a estética
  arredondada.
- **Tipografia.** `--font-sans` resolve para `var(--font-inter, ...)` —
  Inter é a fonte de interface; `--font-heading` reusa a mesma família
  (sem uma segunda fonte de destaque).
- **Convenção `.sidebar-item`.** Utility Tailwind (`@utility sidebar-item`
  em `globals.css`) que padroniza qualquer linha clicável de navegação:
  `flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors
  hover:bg-muted hover:text-foreground`. Todo item de navegação lateral
  deve usar esta classe (ou o par `hover:bg-accent
  hover:text-accent-foreground` para itens dentro de menus/dropdowns, para
  casar com os primitivos de menu do shadcn) em vez de recriar o hover à
  mão.
- **Cards, não tabelas.** Componente base `src/components/ui/card.tsx`
  (shadcn) é a unidade de apresentação de conteúdo em toda a aplicação —
  não há um componente de tabela de dados no design system para listagem
  de páginas/seções.

## 5. Caminho de migração para Supabase (planejado, não implementado)

Por decisão explícita do fundador, nenhuma conexão de banco de dados é
implementada nesta fase — mas Supabase é o destino assumido, então o
código deve evitar decisões que dificultem essa migração depois.
Direção esperada, em alto nível:

| Hoje (arquivo) | Depois (Supabase) |
|---|---|
| `content/<id>.md` (frontmatter + corpo) | Tabela `pages` (ou similar): colunas espelhando cada campo do frontmatter (`id`, `title`, `section`, `also_show_in`, `order`, `status`, `updated_at`, `ai_context`, `related_agents`, `tags`) + coluna `body` (texto/markdown) |
| `sections.ts` (árvore estática) | Pode continuar estático em código (a IA é fixa por design, ver `PRD.md`) ou virar uma tabela `sections`/`section_pages` se a navegação precisar ser editável em runtime — a decidir quando a migração for planejada em detalhe |
| `getPage`/`getAllPages`/`getPagesForSection`/`savePage` em `content.ts` | Mesma assinatura de função, troca de implementação interna (fs → cliente Supabase); o restante da aplicação (UI, API route, agentes) não deveria precisar mudar |
| Nenhuma autenticação | Autenticação Supabase, só se/quando o produto deixar de ser single-user |
| Escrita de agentes via edição direta do arquivo `.md` | Escrita de agentes via API/SDK do Supabase (mesma superfície de dados, transporte diferente) |

Esta seção é intencionalmente de alto nível ("aqui está a forma"), não um
plano de migração detalhado — deve ser refinada quando a migração for
efetivamente priorizada.

## 6. Arquitetura de agentes e skills (direção, sendo montada em paralelo)

Um diretório `agents/` no nível raiz do projeto (irmão de `src/`,
`content/`, `docs/`) vai reunir as definições de agentes e skills que
operam sobre o conteúdo do BusinessOS, também como Markdown + frontmatter
— mesma filosofia de "arquivo é a fonte de verdade" usada em `content/`.
Este diretório está sendo estruturado por outra frente de trabalho em
paralelo a este documento; a forma esperada, em alto nível:

- Cada agente/skill é um arquivo (`agents/<nome>.md` ou
  `agents/<nome>/SKILL.md`, a definir pela frente que está montando a
  pasta) com frontmatter descrevendo, no mínimo: um id/nome estável, uma
  descrição do papel do agente, e **quais seções ou páginas do BusinessOS
  esse agente opera** — o campo `relatedAgents` em `content/*.md` é o elo
  inverso dessa relação (uma página aponta para os agentes associados a
  ela).
- Um agente escopado a "Direção", por exemplo, declara operar sobre
  `direcao-mapa-mercado`, `direcao-mapa-problemas`,
  `direcao-perfil-ideal-cliente`, `direcao-tese-valor` e `oferta` — e não
  deveria, por design, escrever em páginas de Caixa.
- O corpo do arquivo de cada agente carrega instruções/contexto no mesmo
  espírito de um `SKILL.md`/prompt de sistema: o que o agente deve fazer,
  como deve se comportar ao editar conteúdo do fundador, que tom manter.
- Esta especificação deliberadamente não fixa o formato exato de arquivo
  nem o schema de frontmatter de `agents/` — isso é responsabilidade da
  frente que está implementando aquele diretório. O que este documento
  fixa é a garantia de compatibilidade que o lado de conteúdo já oferece:
  qualquer agente pode ler/escrever `content/<id>.md` via texto plano
  (Markdown + YAML), sem precisar de uma API dedicada, e `aiContext` +
  `relatedAgents` em cada página já existem no schema para declarar essa
  relação hoje.
