---
agents:
  - id: founder-agent
    name: "Agente do Founder"
    description: "Ajuda o founder a clarificar objetivo pessoal e estilo de vida desejado, e a checar se o negócio está a serviço disso"
    sections: [founder]
    relatedPages: [founder-objetivo, founder-estilo-de-vida]
    status: draft
    file: definitions/founder-agent.md
  - id: direcao-agent
    name: "Agente de Direção"
    description: "Ajuda a mapear mercado, problemas, perfil ideal de cliente, tese de valor e oferta"
    sections: [direcao]
    relatedPages:
      - direcao-mapa-mercado
      - direcao-mapa-problemas
      - direcao-perfil-ideal-cliente
      - direcao-tese-valor
      - oferta
    status: draft
    file: definitions/direcao-agent.md
  - id: validacao-agent
    name: "Agente de Validação"
    description: "Ajuda a desenhar experimentos com a oferta e a interpretar resultados dos primeiros clientes"
    sections: [validacao]
    relatedPages: [oferta, validacao-primeiros-clientes]
    status: draft
    file: definitions/validacao-agent.md
  - id: caixa-agent
    name: "Agente de Caixa"
    description: "Ajuda com fluxo de caixa e operações financeiras de um negócio de e-commerce/varejo"
    sections: [caixa]
    relatedPages: [caixa-fluxo-caixa, caixa-erp]
    status: draft
    file: definitions/caixa-agent.md
---

# Registro de Agentes

Referência rápida de todos os agentes definidos em `agents/definitions/`.
Cada linha aqui deve ter um espelho no frontmatter acima e um arquivo
correspondente em `definitions/`. Se você adicionar, remover ou renomear
um agente, atualize as duas representações juntas — o frontmatter é o que
uma ferramenta leria automaticamente no futuro; a tabela abaixo é para
leitura humana.

| id | nome | descrição | seções | páginas relacionadas | status |
|---|---|---|---|---|---|
| `founder-agent` | Agente do Founder | Ajuda o founder a clarificar objetivo pessoal e estilo de vida desejado, e a checar se o negócio está a serviço disso | `founder` | `founder-objetivo`, `founder-estilo-de-vida` | draft |
| `direcao-agent` | Agente de Direção | Ajuda a mapear mercado, problemas, perfil ideal de cliente, tese de valor e oferta | `direcao` | `direcao-mapa-mercado`, `direcao-mapa-problemas`, `direcao-perfil-ideal-cliente`, `direcao-tese-valor`, `oferta` | draft |
| `validacao-agent` | Agente de Validação | Ajuda a desenhar experimentos com a oferta e a interpretar resultados dos primeiros clientes | `validacao` | `oferta`, `validacao-primeiros-clientes` | draft |
| `caixa-agent` | Agente de Caixa | Ajuda com fluxo de caixa e operações financeiras de um negócio de e-commerce/varejo | `caixa` | `caixa-fluxo-caixa`, `caixa-erp` | draft |

## Convenções

- **`id`**: kebab-case, sempre terminando em `-agent`, igual ao nome do
  arquivo em `definitions/` (sem a extensão `.md`).
- **`sections`**: lista de ids de seção do BusinessOS (`founder`,
  `direcao`, `validacao`, `caixa`) que o agente tem permissão de tratar
  como contexto ativo.
- **`relatedPages`**: lista de ids de página de conteúdo (os mesmos ids
  usados em `content/<id>.md` e em `src/lib/sections.ts` no app) que o
  agente lê e potencialmente atualiza. Um agente pode ter páginas de fora
  de sua seção primária se fizer sentido (ex.: `oferta` aparece tanto em
  `direcao-agent` quanto em `validacao-agent`, pois a página é
  compartilhada entre as duas seções na IA do produto).
- **`status`**: `draft` enquanto a definição ainda está sendo desenhada ou
  revisada; `active` quando considerada estável o suficiente para servir
  de base a um subagente real.

Para o schema completo de frontmatter usado em cada arquivo de definição,
e para uma explicação de por que isso existe, veja `README.md`.
