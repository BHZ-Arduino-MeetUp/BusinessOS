# PRD — BusinessOS

Documento de requisitos de produto. Complementa `BRIEFING.md` (visão e
racional) e antecede `SPEC.md` (arquitetura técnica). Ver `BRIEFING.md`
para o porquê das duas decisões de escopo (correção "Mapa de Problemas" e
página "Oferta" compartilhada) — este documento assume essas decisões como
dadas.

## 1. Objetivos

- Dar ao fundador um único lugar para registrar e ajustar o contexto vivo
  do negócio: objetivo pessoal, direção estratégica, validação de mercado
  e saúde financeira.
- Fazer desse contexto uma fonte de verdade legível e editável tanto pela
  interface web quanto por agentes de IA, sem duplicação de dados.
- Apresentar o conteúdo como um espaço de trabalho ativo — cards
  navegáveis, não uma planilha ou tabela passiva.
- Deixar a base pronta (estrutura de conteúdo, convenções de design,
  arquitetura de agentes) para que agentes e integrações futuras se
  encaixem sem exigir retrabalho da camada de dados.

## 2. Não-objetivos (por agora)

- Não é multi-usuário: não há modelo de permissões, convites ou papéis.
  Autenticação só entra em cena se e quando o produto deixar de ser
  single-user.
- Não persiste em banco de dados nesta fase. Supabase é o destino
  planejado (ver `SPEC.md`), mas não é implementado no MVP.
- Não inclui edição colaborativa em tempo real (humano + múltiplos
  agentes escrevendo simultaneamente) — isso é fase posterior.
- Não reimplementa um ERP completo; a página ERP é um registro/resumo
  operacional, não um sistema de gestão de estoque e pedidos.

## 3. Escopo fixo: páginas por seção

A IA (informação/arquitetura) abaixo é requisito fixo, não sugestão — vem
de um levantamento direto com o fundador. Os `id`s abaixo são os mesmos
usados no código (`src/lib/sections.ts`) e devem permanecer estáveis.

### Founder

| id | Página | Propósito em uma linha |
|---|---|---|
| `founder-objetivo` | Objetivo | Registrar aonde o fundador quer chegar com este negócio. |
| `founder-estilo-de-vida` | Estilo de Vida | Registrar o tipo de rotina, renda e liberdade que o negócio deve viabilizar. |

### Direção

| id | Página | Propósito em uma linha |
|---|---|---|
| `direcao-mapa-mercado` | Mapa do Mercado | Mapear o mercado em que o negócio atua (tamanho, players, dinâmica). |
| `direcao-mapa-problemas` | Mapa de Problemas | Mapear os problemas reais do mercado que valem a pena resolver. |
| `direcao-perfil-ideal-cliente` | Perfil Ideal de Cliente | Definir quem é o cliente ideal que sofre esses problemas. |
| `direcao-tese-valor` | Tese de Valor | Articular a tese de como o negócio gera valor para esse cliente. |
| `oferta` | Oferta | Definir a oferta concreta que materializa a tese de valor. *(também aparece em Validação — mesma página, mesmo `id`.)* |

### Validação

| id | Página | Propósito em uma linha |
|---|---|---|
| `oferta` | Oferta | *(compartilhada com Direção — ver acima e `BRIEFING.md`.)* |
| `validacao-primeiros-clientes` | Primeiros Clientes | Registrar evidência real de mercado: quem comprou, o que confirmou ou contradisse a tese. |

### Caixa

| id | Página | Propósito em uma linha |
|---|---|---|
| `caixa-fluxo-caixa` | Fluxo de Caixa | Acompanhar entradas, saídas, saldo e alertas financeiros do negócio. |
| `caixa-erp` | ERP | Registro operacional do dia a dia (pedidos, estoque, processos) que sustenta o caixa. |

Nenhuma página deve ser adicionada, removida ou renomeada nesta fase sem
atualizar este documento, `SPEC.md` e `src/lib/sections.ts` em conjunto.

## 4. Requisitos funcionais

1. **Campos editáveis e persistentes.** Cada página tem campos de conteúdo
   editáveis pela interface; ao salvar, a alteração é gravada no arquivo
   Markdown correspondente e sobrevive a um reload da página.
2. **Alternância grade/lista.** Onde o conteúdo de uma seção é mostrado
   como coleção de itens, o fundador pode alternar entre visualização em
   grade (cards lado a lado) e em lista (cards empilhados), com a
   preferência aplicada de forma consistente.
3. **Navegação lateral com hover.** A barra lateral lista as quatro
   seções e, dentro de cada uma, suas páginas; cada item de navegação
   reage ao hover com uma mudança de fundo (ver convenção `.sidebar-item`
   em `SPEC.md`), sem depender de cor para indicar estado.
4. **Conteúdo em cards, nunca em tabela.** Toda apresentação de conteúdo
   (páginas de uma seção, itens dentro de uma página) usa cards — nunca
   uma tabela densa de dados. Tabelas podem existir dentro do corpo de
   texto de uma página (ex.: uma tabela de indicadores no Fluxo de Caixa),
   mas a navegação e a organização do conteúdo em si são sempre por card.
5. **Consistência de fonte única.** O que a interface mostra e o que um
   agente de IA lê ao abrir o arquivo correspondente em `content/` devem
   ser exatamente a mesma informação, sem sincronização em segundo plano.

## 5. Experiência de agentes e skills (visão do fundador)

Do ponto de vista de quem usa o produto, ter agentes conectados ao
BusinessOS deve parecer ter colegas que já leram todo o contexto do
negócio antes de qualquer conversa começar — não uma IA genérica que
precisa ser reapresentada à empresa a cada sessão. Concretamente, a
expectativa é:

- Um agente de "Direção" já sabe o que está em Mapa do Mercado, Mapa de
  Problemas etc. porque lê esses arquivos diretamente, e pode sugerir
  atualizações a eles.
- O fundador pode pedir a um agente para revisar ou preencher uma página
  (ex.: "ajuda a refinar minha Tese de Valor") e ver o resultado refletido
  na mesma página que ele edita manualmente — não em um chat separado
  que depois precisa ser copiado a mão para o produto.
- Cada agente/skill tem um escopo declarado de quais seções ou páginas
  ele opera (ver arquitetura de `agents/` em `SPEC.md`), então o fundador
  sabe, por exemplo, que o agente financeiro só mexe em Caixa.
- Isso é uma direção de produto para fases futuras: a leitura/escrita de
  agentes sobre os arquivos de conteúdo é viável desde o MVP (os arquivos
  já existem em disco), mas a orquestração de múltiplos agentes agindo de
  forma proativa é trabalho de uma fase posterior, sendo desenhada em
  paralelo (ver `agents/` em `SPEC.md`).

## 6. Escopo do MVP vs. fases posteriores

| | MVP (este build) | Fases posteriores |
|---|---|---|
| Armazenamento | Arquivos Markdown locais em `content/` | Migração para Supabase (Postgres) |
| Edição | Formulários na UI salvam direto no arquivo via API local | Mesma UI, backend trocado por Supabase |
| Agentes | Arquivos são estruturados para serem lidos/escritos por agentes rodando localmente (ex.: Claude Code) | Agentes/skills orquestrados, rodando de forma contínua, possivelmente com gatilhos automáticos |
| Visualização | Grade/lista de cards, navegação lateral, páginas fixas da IA | — (já é escopo final de IA, só a robustez evolui) |
| Autenticação | Nenhuma (single-user, uso local) | Só se o produto deixar de ser single-user |
| Componentização | shadcn/ui + Storybook documentando os componentes usados | Biblioteca de componentes mais ampla conforme necessidade |

## 7. Critérios de sucesso

- O fundador consegue abrir qualquer uma das 10 páginas fixas, editar um
  campo, salvar, recarregar a página e ver o valor persistido.
- O fundador consegue alternar entre grade e lista em qualquer seção que
  liste múltiplas páginas/itens, sem perda de contexto.
- Um agente de IA (ex.: Claude Code) consegue abrir `content/oferta.md`,
  ler seu frontmatter e corpo, editar o corpo e salvar — sem passar pela
  interface web — e a próxima vez que o fundador abrir a página na UI, a
  mudança está lá.
- A navegação lateral reflete exatamente a IA fixa deste documento (as
  mesmas 4 seções, as mesmas páginas, `Oferta` aparecendo em Direção e em
  Validação).
- Nenhuma parte da UI usa cor para comunicar estado ou hierarquia (o
  produto é estritamente preto/branco/cinza — ver `SPEC.md`).
