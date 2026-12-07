# Implementando Todas as Etapas para a Criação de um Protótipo Profissional. 

Protótipo web interativo desenvolvido para o desafio **Implementando Todas as Etapas para a Criação de um Protótipo Profissional** para a **Formação UX Designer**, aplicando uma abordagem **Code-First** (HTML, CSS e JavaScript puros) para entregar documentação de produto, Design System e interface navegável em um único repositório.

# NexusDesk — Protótipo Navegável de Service Desk

Protótipo web interativo desenvolvido para o desafio **Implementando Todas as Etapas para a Criação de um Protótipo Profissional** (DIO). O projeto adota uma abordagem **Code-First** (HTML, CSS e JavaScript puros) para reunir documentação de produto, Design System e protótipo funcional no mesmo repositório, sem depender de ferramentas visuais externas para a implementação.

## Demonstração Online
* **Protótipo ativo:** `https://higorcamposgit.github.io/nexusdesk-prototipo-ux/`

## Decisão de Abordagem (Code-First)
Em vez de manter um protótipo estático isolado do código, todas as etapas do fluxo de produto foram estruturadas diretamente no repositório:
* **Briefing e regras:** [`docs/01-briefing.md`](docs/01-briefing.md)
* **Arquitetura e wireframes:** [`docs/02-wireframe-fluxos.md`](docs/02-wireframe-fluxos.md)
* **Design System e tokens:** [`docs/03-design-system.md`](docs/03-design-system.md) e [`src/styles/tokens.css`](src/styles/tokens.css)

## Funcionalidades do Protótipo
* **Indicadores em tempo real (KPIs):** Contagem dinâmica de chamados abertos, em andamento, críticos e resolvidos.
* **Filtros e busca:** Filtragem por status (`Todos`, `Aberto`, `Em Andamento`, `Resolvido`) e busca por código, título ou categoria.
* **Gestão de status:** Avanço de estado dos chamados direto na tabela com atualização automática dos contadores.
* **Abertura de novo chamado:** Modal com validação básica que adiciona novos tickets à fila em memória.

## Estrutura de Pastas
```text
├── docs/
│   ├── 01-briefing.md
│   ├── 02-wireframe-fluxos.md
│   └── 03-design-system.md
├── src/
│   ├── data/mockData.js
│   ├── js/app.js
│   └── styles/
│       ├── global.css
│       └── tokens.css
├── index.html
└── README.md

---

## 🤝 Conecte-se Comigo

<p align="center">
  <img src="https://github.com/HigorCamposGit.png" width="100px" style="border-radius: 50%;" alt="Foto de Higor de Campos" /><br />
  <b>Projeto atualizado por:</b> <a href="https://github.com/HigorCamposGit">Higor de Campos</a>
</p>

---