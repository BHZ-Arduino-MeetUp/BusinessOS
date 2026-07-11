# Briefing — BusinessOS

## O que é

BusinessOS é o sistema operacional de inteligência e decisão do negócio do
fundador. Não é um dashboard de métricas nem uma ferramenta de gestão de
tarefas — é o lugar onde o contexto vivo do negócio (objetivos, mercado,
cliente, oferta, caixa) é registrado, mantido atualizado e usado tanto pelo
fundador quanto por agentes de IA que colaboram ativamente no
desenvolvimento do negócio.

## O que não é

BusinessOS não é um produto multi-usuário, não é um CRM, não é um ERP
completo (a página "ERP" dentro de Caixa é uma janela de leitura/registro,
não uma reimplementação de um sistema de gestão), e não depende de banco de
dados para existir — o conteúdo vive em arquivos versionáveis desde o
primeiro dia.

## Para quem é

Para um fundador solo que toca o próprio negócio (hoje, um e-commerce/varejo)
e quer um único lugar onde a "cabeça" do negócio mora fora da sua própria
cabeça, de planilhas soltas e de documentos dispersos — um lugar que ele e
seus agentes de IA leem e escrevem em conjunto.

## O insight central

O contexto operacional de um negócio — quem é o cliente, qual é a oferta,
como está o caixa, qual é o objetivo do fundador — hoje mora na cabeça do
fundador ou espalhado em documentos e planilhas que ninguém mais (nem uma
IA) consegue consultar de forma confiável. BusinessOS parte do princípio de
que esse contexto deve viver em arquivos estruturados (Markdown +
frontmatter) que são, ao mesmo tempo, editáveis por humanos numa interface
bonita e legíveis/escreveis diretamente por agentes de IA. A interface e os
agentes compartilham a mesma fonte de verdade — não há uma cópia "para
humano" e outra "para IA".

## Os quatro pilares

**Founder.** Responde à pergunta "quem é o fundador e o que ele quer da
vida e do negócio?". Reúne o Objetivo (aonde este negócio deve levar o
fundador) e o Estilo de Vida (que tipo de rotina, renda e liberdade o
fundador está de fato buscando) — o ponto de partida que dá sentido a todas
as decisões de direção.

**Direção.** Responde à pergunta "para quem e com o quê este negócio vai
gerar valor?". Percorre a sequência lógica Mapa do Mercado → Mapa de
Problemas → Perfil Ideal de Cliente → Tese de Valor → Oferta: primeiro
entender o mercado, depois os problemas reais nele, depois quem é o cliente
ideal, depois a tese de valor que resolve o problema desse cliente, e só
então a oferta concreta que materializa essa tese.

**Validação.** Responde à pergunta "o que construímos de fato funciona no
mundo real?". Usa a mesma página de Oferta definida em Direção (é a oferta
que está sendo testada, não uma nova) e acompanha os Primeiros Clientes —
evidência real de mercado que confirma ou derruba a tese de Direção.

**Caixa.** Responde à pergunta "o negócio está de pé financeiramente?".
Cobre o Fluxo de Caixa (entradas, saídas, saldo, alertas) e o ERP (registro
operacional do dia a dia) — a camada que garante que a direção estratégica
tenha lastro financeiro real.

## Decisões de escopo e por quê

**Correção "Ima de Problemas" → "Mapa de Problemas".** O print de
referência da IA trazia "Ima de Problemas" sob Direção, o que é um artefato
de OCR/erro de digitação, não uma página real. Foi corrigido para
"Mapa de Problemas" por dois motivos: (1) o nome espelha o padrão dos
demais itens da seção, todos "Mapa/Perfil/Tese de X"; e (2) encaixa na
sequência lógica de Direção — só faz sentido mapear problemas depois de
mapear o mercado onde eles aparecem, e antes de definir o perfil do cliente
que sofre esses problemas.

**Oferta compartilhada entre Direção e Validação.** "Oferta" é uma única
página de conteúdo (mesmo arquivo, mesma fonte de verdade), mas aparece na
navegação de duas seções: Direção (onde a oferta é definida) e Validação
(onde essa mesma oferta é testada no mercado). Isso evita duplicar
conteúdo e mantém definição e validação sempre olhando para a mesma versão
da oferta — testar uma oferta desatualizada em relação à que foi definida
seria pior do que não ter a página em nenhuma das duas seções.
