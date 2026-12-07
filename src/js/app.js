let tickets = [...INITIAL_TICKETS];
let currentFilter = "Todos";
let searchTerm = "";

const kpiAbertos = document.getElementById("kpi-abertos");
const kpiAndamento = document.getElementById("kpi-andamento");
const kpiCriticos = document.getElementById("kpi-criticos");
const kpiResolvidos = document.getElementById("kpi-resolvidos");
const ticketsBody = document.getElementById("tickets-body");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter-btn");

const modalBackdrop = document.getElementById("modal-backdrop");
const btnOpenModal = document.getElementById("btn-open-modal");
const btnCloseModal = document.getElementById("btn-close-modal");
const ticketForm = document.getElementById("ticket-form");

function getBadgeClass(status) {
  if (status === "Aberto") return "badge-aberto";
  if (status === "Em Andamento") return "badge-andamento";
  return "badge-resolvido";
}

function renderKPIs() {
  kpiAbertos.textContent = tickets.filter((t) => t.status === "Aberto").length;
  kpiAndamento.textContent = tickets.filter((t) => t.status === "Em Andamento").length;
  kpiCriticos.textContent = tickets.filter((t) => t.prioridade === "Crítica").length;
  kpiResolvidos.textContent = tickets.filter((t) => t.status === "Resolvido").length;
}

function renderTable() {
  const filtered = tickets.filter((ticket) => {
    const matchesStatus = currentFilter === "Todos" || ticket.status === currentFilter;
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      ticket.titulo.toLowerCase().includes(term) ||
      ticket.id.toLowerCase().includes(term) ||
      ticket.categoria.toLowerCase().includes(term);
    return matchesStatus && matchesSearch;
  });

  if (filtered.length === 0) {
    ticketsBody.innerHTML = `
      <tr>
        <td colspan="6">Nenhum chamado encontrado para o filtro atual.</td>
      </tr>
    `;
    return;
  }

  ticketsBody.innerHTML = filtered
    .map(
      (ticket) => `
      <tr>
        <td><strong>${ticket.id}</strong></td>
        <td>${ticket.titulo}</td>
        <td>${ticket.categoria}</td>
        <td>${ticket.prioridade}</td>
        <td><span class="badge ${getBadgeClass(ticket.status)}">${ticket.status}</span></td>
        <td>
          <button class="btn-secondary" onclick="cycleStatus('${ticket.id}')">
            Avançar status
          </button>
        </td>
      </tr>
    `
    )
    .join("");
}

function cycleStatus(id) {
  const order = ["Aberto", "Em Andamento", "Resolvido"];
  const ticket = tickets.find((t) => t.id === id);
  if (!ticket) return;

  const nextIndex = (order.indexOf(ticket.status) + 1) % order.length;
  ticket.status = order[nextIndex];
  renderAll();
}

function renderAll() {
  renderKPIs();
  renderTable();
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.status;
    renderTable();
  });
});

searchInput.addEventListener("input", (event) => {
  searchTerm = event.target.value;
  renderTable();
});

btnOpenModal.addEventListener("click", () => {
  modalBackdrop.classList.add("open");
});

btnCloseModal.addEventListener("click", () => {
  modalBackdrop.classList.remove("open");
});

ticketForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const titulo = document.getElementById("field-titulo").value.trim();
  const categoria = document.getElementById("field-categoria").value;
  const prioridade = document.getElementById("field-prioridade").value;
  const descricao = document.getElementById("field-descricao").value.trim();

  if (!titulo || !descricao) return;

  const nextNumber = 101 + tickets.length;
  tickets.unshift({
    id: `TK-${nextNumber}`,
    titulo,
    categoria,
    prioridade,
    status: "Aberto",
    solicitante: "Usuário Atual",
    descricao
  });

  ticketForm.reset();
  modalBackdrop.classList.remove("open");
  renderAll();
});

renderAll();