---
id: caixa-fluxo-caixa
title: "Fluxo de Caixa"
section: caixa
alsoShowIn: []
order: 1
status: in-progress
updatedAt: "2026-07-11"
aiContext: true
relatedAgents: []
tags: [financeiro, processos]
---
# Processos Financeiros — E-commerce/Varejo

## 1. Fluxo de Caixa Diário
1. Conciliar todas as entradas do dia (gateways de pagamento, PIX, cartão, boleto, marketplace).
2. Registrar saídas do dia (fornecedores, frete, taxas de plataforma, folha).
3. Atualizar planilha/sistema de caixa com saldo do dia.
4. Sinalizar divergências entre valor esperado (pedidos) e valor recebido (gateway) no mesmo dia.
5. Responsável: financeiro operacional. Frequência: diária, até 10h do dia seguinte.

## 2. Contas a Receber
1. Emitir cobrança no fechamento do pedido (cartão/PIX automático; boleto gerado na confirmação).
2. Monitorar pedidos com pagamento pendente > 24h e dar baixa automática/cancelamento se expirar.
3. Conciliar recebíveis de marketplaces (descontar comissão, frete, antecipação) contra o extrato do gateway.
4. Tratar chargebacks e reembolsos: abrir caso, registrar motivo, dar baixa no caixa quando resolvido.
5. Responsável: financeiro. Frequência: diária.

## 3. Contas a Pagar
1. Centralizar todas as notas/boletos de fornecedores em um único lugar (pasta ou sistema) assim que chegam.
2. Classificar por categoria (mercadoria, frete, marketing, operacional, impostos, folha).
3. Agendar pagamento respeitando prazo de vencimento e prioridade (fornecedores críticos primeiro).
4. Aprovar pagamentos acima de um valor-limite com um segundo responsável antes de executar.
5. Arquivar comprovante de pagamento vinculado à nota original.
6. Responsável: financeiro. Frequência: semanal (agendamento), diária (checagem de vencimentos).

## 4. Gestão de Custo de Mercadoria e Estoque
1. Registrar custo de compra por SKU (incluindo frete de entrada e impostos) no momento da entrada em estoque.
2. Atualizar custo médio ponderado a cada nova compra.
3. Conferir margem por produto (preço de venda − custo − taxas de venda − frete) mensalmente.
4. Sinalizar SKUs com margem abaixo do mínimo definido para revisão de preço ou descontinuação.
5. Responsável: financeiro + compras. Frequência: mensal.

## 5. Impostos e Obrigações
1. Levantar mensalmente o total de vendas por regime tributário/estado (se houver substituição tributária).
2. Calcular e separar a provisão de impostos (guardar em conta apartada, não misturar com caixa operacional).
3. Emitir guias e pagar dentro do prazo (checklist por competência: DAS/ICMS/ISS conforme regime).
4. Arquivar guias pagas e comprovantes por 5 anos (exigência fiscal).
5. Responsável: financeiro/contabilidade externa. Frequência: mensal, conforme calendário fiscal.

## 6. Fechamento Mensal
1. Conciliar banco: saldo do sistema deve bater com extrato bancário.
2. Conciliar caixa das plataformas de venda (marketplace, gateway) com o registrado internamente.
3. Consolidar DRE simplificado: receita − custo de mercadoria − taxas de venda − despesas operacionais − impostos = resultado.
4. Revisar contas a pagar/receber em aberto e justificar pendências antigas (> 30 dias).
5. Enviar fechamento para o responsável do negócio com resumo de 1 página (receita, margem, caixa, alertas).
6. Responsável: financeiro. Frequência: mensal, até o 5º dia útil do mês seguinte.

## 7. Alertas e Controles
- Saldo de caixa abaixo do mínimo de segurança → alerta imediato.
- Margem de produto abaixo do piso definido → alerta na revisão mensal.
- Pagamento a fornecedor não realizado até o vencimento → alerta diário.
- Divergência entre vendas registradas e valor recebido no gateway → alerta no dia.

## Definições pendentes (preencher com o dono do negócio)
- [ ] Valor mínimo de caixa de segurança.
- [ ] Margem mínima aceitável por produto/categoria.
- [ ] Regime tributário e calendário fiscal específico.
- [ ] Alçada de aprovação (valor a partir do qual precisa de segundo aprovador).
- [ ] Ferramentas usadas hoje (planilha, ERP, conta bancária, gateway de pagamento).
