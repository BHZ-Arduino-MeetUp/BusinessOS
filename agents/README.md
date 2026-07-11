# Agents & Skills — arquitetura

Este diretório é a camada de "agentes e skills" do BusinessOS. Ele é
puramente conceitual/documental por enquanto: define *o que* cada agente é,
*com que conteúdo* ele trabalha e *como* alguém adicionaria um agente novo.
Nenhum código roda a partir daqui e nada aqui está conectado ao Claude Code
ainda — isso é trabalho de uma fase posterior.

## A ideia central

O BusinessOS guarda o negócio inteiro como arquivos Markdown com frontmatter
YAML em `content/*.md` (ver `src/lib/types.ts` e `src/lib/sections.ts` no
projeto Next.js para o schema exato de página e a IA fixa de seções). Esse
conjunto de arquivos é o "substrato" compartilhado: tanto o founder quanto
os agentes de IA leem e escrevem nesses mesmos arquivos. Não existe um
banco de dados paralelo de "estado do agente" — o conteúdo do negócio *é*
o estado.

Os agentes seguem a mesma filosofia: em vez de serem configuração escondida
em algum backend, cada agente é **ele próprio** um arquivo Markdown com
frontmatter, guardado em `agents/definitions/*.md`. Um agente é, na
prática, uma especificação legível por humanos e por IA:

- quem ele é e com que ele ajuda (frontmatter: `id`, `name`, `description`);
- quais seções e páginas do BusinessOS ele enxerga (`sections`,
  `relatedPages`);
- o que ele deve ler antes de agir, o que pode escrever, e como conversa
  com o founder (corpo do arquivo, em prosa).

É "turtles all the way down": o negócio é markdown, os agentes que operam
sobre o negócio também são markdown. Isso significa que qualquer pessoa
(ou qualquer outra IA) pode abrir um agente, entender exatamente o que ele
faz e editá-lo com um editor de texto — sem precisar entender código.

## Como isso mapeia para Claude Code subagents

Este projeto é desenvolvido com Claude Code, que já tem um mecanismo nativo
para isso: subagentes de projeto configurados como arquivos `.md` com
frontmatter YAML em `.claude/agents/*.md` (campos como `name`,
`description`, `tools`). O design deste diretório foi escolhido de
propósito para ser **estruturalmente compatível** com esse formato:

| Aqui (`agents/definitions/*.md`) | Futuro subagente (`.claude/agents/*.md`) |
|---|---|
| `id` | nome do arquivo / `name` |
| `name` | `name` (ou descrição amigável) |
| `description` | `description` (quando o subagente deve ser acionado) |
| `sections` / `relatedPages` | escopo do prompt de sistema + quais `content/*.md` o subagente deve abrir |
| corpo (perguntas, o que ler, o que escrever, exemplos) | prompt de sistema do subagente |
| — (não definido ainda) | `tools` (quais ferramentas o subagente pode usar — Read/Write/etc.) |

Ou seja: os arquivos aqui **não são** subagentes de Claude Code — são o
rascunho/spec de produto de que eles precisam para existir. Uma fase
posterior vai pegar cada arquivo em `agents/definitions/`, adicionar os
campos que faltam (principalmente `tools`, e possivelmente ajustar o
formato exato do frontmatter para o que o Claude Code espera) e publicá-lo
em `.claude/agents/`. Até lá, este diretório é a fonte de verdade sobre
*intenção* — o que cada agente deveria fazer — não sobre *implementação*.

## Como os agentes se relacionam com as seções do BusinessOS

A IA de informação do BusinessOS é fixa (definida em `src/lib/sections.ts`
do app Next.js) e tem quatro pilares:

- **founder** — Objetivo, Estilo de Vida
- **direcao** — Mapa do Mercado, Mapa de Problemas, Perfil Ideal de
  Cliente, Tese de Valor, Oferta
- **validacao** — Oferta (compartilhada com direção), Primeiros Clientes
- **caixa** — Fluxo de Caixa, ERP

Cada agente definido aqui é escopado a um ou mais desses pilares via
`sections` no frontmatter, e a páginas específicas via `relatedPages`
(usando os mesmos `id`s de página que existem em `content/*.md`, ex.:
`caixa-fluxo-caixa`, `direcao-tese-valor`). Isso mantém o agente "de olho"
apenas no que é relevante para ele — o Agente de Caixa não precisa (nem
deveria) opinar sobre o Mapa do Mercado.

Hoje há um agente por pilar (founder, direção, validação, caixa). Nada
impede que no futuro existam agentes mais estreitos (ex.: um agente
focado só em "Primeiros Clientes" dentro de validação) ou um agente que
cruze pilares (ex.: um agente que olha founder + caixa para checar se o
estilo de vida desejado é sustentável com o caixa atual) — o mecanismo de
`sections`/`relatedPages` suporta ambos.

## Como adicionar um agente novo

1. Escolha um `id` único, em kebab-case, terminando em `-agent`
   (ex.: `validacao-agent`).
2. Crie `agents/definitions/<id>.md` seguindo o schema de frontmatter
   descrito em `registry.md` (mesmos campos: `id`, `name`, `description`,
   `sections`, `relatedPages`, `status`).
3. Escreva o corpo cobrindo, no mínimo: (a) para que serve o agente,
   (b) que perguntas ele faz ao founder, (c) o que ele deve ler antes de
   agir, (d) o que ele tem permissão de escrever/atualizar, (e) 2-3
   exemplos de interação em português.
4. Adicione uma linha nova na tabela de `registry.md` apontando para o
   arquivo criado.
5. Deixe `status: draft` até o agente ter sido revisado por um humano;
   só promova para `status: active` depois disso.
6. (Fase futura, não faça isso ainda) Quando o mecanismo de subagentes for
   ligado, alguém vai converter este arquivo em
   `.claude/agents/<id>.md`, preenchendo `tools` e adaptando o corpo para
   um prompt de sistema.

## O que este diretório NÃO faz (ainda)

- Não define ferramentas (`tools`) reais que um agente pode chamar.
- Não executa nada — não há runtime, orquestrador, nem chamadas de API.
- Não altera `.claude/agents/`, `content/`, `src/lib/` ou `src/app/`.
- Não garante que o Claude Code vá automaticamente descobrir esses
  arquivos — a ponte para subagentes reais é trabalho futuro explícito.

## Ver também

- `registry.md` — lista rápida de todos os agentes definidos.
- `definitions/*.md` — a especificação completa de cada agente.
- `skills.md` — o conceito complementar de "skills" (capacidades menores
  e reutilizáveis que os agentes podem invocar).
