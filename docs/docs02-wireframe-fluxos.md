# Wireframe e Fluxo de Navegação — NexusDesk

## 1. Fluxo de Navegação (Mermaid)

```mermaid
flowchart TD
    A[Acesso ao NexusDesk] --> B[Dashboard Principal]
    B --> C[Lista de Chamados]
    B --> D[Modal: Novo Chamado]
    C --> D
    C --> E[Drawer / Painel: Detalhes do Chamado]
    D -->|Envia formulário| C
    E -->|Atualiza status / nota| C