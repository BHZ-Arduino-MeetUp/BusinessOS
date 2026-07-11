# Skills

## Agentes vs. skills

Um **agente** (em `definitions/*.md`) é um colaborador persistente, dono
de uma ou mais seções do BusinessOS: ele tem contexto de longo prazo sobre
aquela parte do negócio, faz perguntas, e é o responsável por ler/escrever
um conjunto fixo de páginas de conteúdo. Você "conversa" com um agente.

Uma **skill** é menor e sem estado: uma capacidade específica e reutilizável
que um ou mais agentes podem invocar no meio de uma conversa para fazer uma
coisa concreta e bem definida — pesquisar algo, checar um número, aplicar
um framework de crítica — e devolver um resultado. Uma skill não tem
memória, não "pertence" a uma seção, e pode ser usada por mais de um
agente. Se um agente é "quem", uma skill é "o que fazer quando".

Na prática (e mantendo a mesma analogia com Claude Code usada em
`README.md`): um agente tende a virar um subagente completo em
`.claude/agents/`; uma skill tende a virar algo mais parecido com uma
ferramenta, um prompt reutilizável, ou uma sub-rotina que o subagente
chama — não um subagente à parte. Isso também é trabalho de fase futura;
aqui as skills abaixo são apenas placeholders conceituais, não há nenhuma
implementação.

## Skills de exemplo

| Skill | Descrição | Usada por |
|---|---|---|
| `market-map-researcher` | Pesquisa concorrentes, tamanho de mercado e tendências para alimentar/atualizar o Mapa do Mercado | `direcao-agent` |
| `offer-critique` | Aplica um checklist de crítica (clareza, preço, escopo, diferenciação) sobre a oferta atual e aponta pontos fracos | `direcao-agent`, `validacao-agent` |
| `experiment-designer` | Transforma uma hipótese solta em um experimento pequeno e mensurável (o que medir, por quanto tempo, o que conta como sinal) | `validacao-agent` |
| `cash-flow-alert-check` | Varre a projeção de fluxo de caixa em busca de saldo negativo futuro, descasamento de prazos ou concentração de risco | `caixa-agent` |
| `lifestyle-fit-check` | Compara um número-alvo (faturamento, horas trabalhadas) contra o estilo de vida desejado declarado pelo founder e sinaliza divergência | `founder-agent`, `caixa-agent` |

## Convenções (para quando isso for implementado)

- Nome de skill em kebab-case, verbo ou substantivo de ação claro (ex.:
  `offer-critique`, não `oferta-utils`).
- Uma skill deve ser descrita por uma única responsabilidade — se está
  fazendo duas coisas, provavelmente são duas skills.
- Uma skill não deve exigir memória de conversas anteriores; toda a
  informação de que ela precisa deve vir do que o agente passa a ela no
  momento da chamada (incluindo, se necessário, o conteúdo de páginas
  específicas).
- Mais de um agente pode compartilhar a mesma skill — isso é desejável,
  não um cheiro de código.
