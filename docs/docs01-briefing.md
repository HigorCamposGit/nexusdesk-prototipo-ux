# Briefing do Projeto — NexusDesk

## 1. Visão Geral
O **NexusDesk** é um protótipo web navegável de central de chamados e suporte técnico de TI (Service Desk), projetado para centralizar a abertura, triagem, acompanhamento de SLA e resolução de incidentes internos.

## 2. Problema
Equipes de suporte técnico frequentemente lidam com solicitações espalhadas por mensagens informais, planilhas ou e-mails sem prioridade clara. Isso gera atrasos no atendimento de incidentes críticos, perda de contexto sobre o problema e dificuldade para acompanhar o volume de chamados abertos versus resolvidos.

## 3. Público-Alvo (Personas)
* **Colaborador Solicitante:** Precisa abrir um chamado de forma rápida (ex.: falha de acesso, problema em estação de trabalho ou software) e acompanhar o status sem burocracia.
* **Analista de Suporte / TI:** Precisa visualizar chamados por urgência, filtrar por status, assumir atendimentos e atualizar o andamento com clareza.

## 4. Proposta de Valor
Oferecer uma interface limpa, responsiva e orientada a ação que reduza o tempo de abertura de chamados e dê visibilidade imediata aos gargalos de atendimento.

## 5. Escopo do Protótipo (Fluxos Críticos)
1. **Dashboard de Visão Geral:** Exibir indicadores principais (chamados abertos, em andamento, críticos/SLA próximo do limite, resolvidos) e acesso rápido aos chamados recentes.
2. **Lista e Filtros de Chamados:** Permitir filtrar chamados por status (`Todos`, `Aberto`, `Em Andamento`, `Resolvido`) e prioridade (`Crítica`, `Alta`, `Média`, `Baixa`), além de buscar por título ou código.
3. **Abertura de Novo Chamado:** Permitir preencher título, categoria, prioridade e descrição via modal/formulário e inserir o novo chamado dinamicamente na lista e nos contadores.
4. **Detalhamento e Atualização de Chamado:** Visualizar detalhes do ticket selecionado, alterar status ou registrar uma atualização de atendimento.

## 6. Premissas e Critérios de Sucesso
* **Premissa:** O protótipo opera com dados simulados no navegador (`mockData.js` e estado em memória / `localStorage`), sem necessidade de back-end real nesta etapa.
* **Critério de Sucesso:** Um usuário consegue navegar entre as visões, filtrar a fila de chamados, abrir um novo ticket e alterar o status de um chamado existente com feedback visual imediato em desktop e mobile.