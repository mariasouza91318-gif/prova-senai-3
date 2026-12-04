/**
 * SmartFix — Gestão de Ordens de Serviço (Assistência Técnica)
 * Camada de dados local com localStorage e estrutura pronta para integração futura com API / BaaS.
 */

const STORAGE_KEYS = {
  SESSION: "smartfix_session_v1",
  DB: "smartfix_db_v1",
};

const STATUS_LIST = [
  "Em diagnóstico",
  "Aguardando aprovação",
  "Em manutenção",
  "Pronto para retirada",
  "Entregue",
];

const SEED_DATA = {
  clientes: [
    {
      id: "cli-1",
      nome: "João Pereira",
      telefone: "(32) 99911-2233",
      email: "joao.pereira@email.com",
      endereco: "Rua Coronel Domiciano, 140 - Centro",
    },
    {
      id: "cli-2",
      nome: "Ana Silva",
      telefone: "(32) 98844-5566",
      email: "ana.silva@email.com",
      endereco: "Av. JK, 820 - Barra",
    },
    {
      id: "cli-3",
      nome: "Carlos Martins",
      telefone: "(32) 99722-8899",
      email: "carlos.martins@email.com",
      endereco: "Rua Dr. Alves Pequeno, 55 - Rosário",
    },
    {
      id: "cli-4",
      nome: "Maria L. Costa",
      telefone: "(32) 99100-4411",
      email: "maria.costa@email.com",
      endereco: "Praça João Pinheiro, 90 - Centro",
    },
  ],
  tecnicos: [
    {
      id: "tec-1",
      nome: "Rafael Souza",
      especialidade: "Notebooks e Placas-Mãe",
      telefone: "(32) 98801-1001",
      status: "Ativo",
    },
    {
      id: "tec-2",
      nome: "Fernanda Lima",
      especialidade: "Smartphones e Tablets",
      telefone: "(32) 98802-2002",
      status: "Ativo",
    },
    {
      id: "tec-3",
      nome: "Bruno Almeida",
      especialidade: "Desktops, Redes e Sistemas",
      telefone: "(32) 98803-3003",
      status: "Em atendimento",
    },
  ],
  equipamentos: [
    {
      id: "eq-1",
      tipo: "Notebook",
      marca: "Dell",
      modelo: "Inspiron 15 3520",
      clienteId: "cli-1",
    },
    {
      id: "eq-2",
      tipo: "Smartphone",
      marca: "Samsung",
      modelo: "Galaxy A54",
      clienteId: "cli-2",
    },
    {
      id: "eq-3",
      tipo: "PC Desktop",
      marca: "Montado / Intel",
      modelo: "Core i5 12ª Gen",
      clienteId: "cli-3",
    },
    {
      id: "eq-4",
      tipo: "Notebook",
      marca: "Lenovo",
      modelo: "IdeaPad 3",
      clienteId: "cli-4",
    },
  ],
  ordens: [
    {
      id: "os-1",
      numero: "OS-1024",
      clienteId: "cli-1",
      equipamentoId: "eq-1",
      tecnicoId: "tec-1",
      dataEntrada: "2026-12-01",
      descricaoProblema: "Bateria descarrega rápido e notebook desliga na tomada.",
      servicoRealizado: "Análise de circuito de carga e bateria.",
      valorServico: 280.0,
      previsaoEntrega: "2026-12-06",
      status: "Em diagnóstico",
    },
    {
      id: "os-2",
      numero: "OS-1023",
      clienteId: "cli-2",
      equipamentoId: "eq-2",
      tecnicoId: "tec-2",
      dataEntrada: "2026-11-29",
      descricaoProblema: "Tela trincada após queda com falha no toque.",
      servicoRealizado: "Orçamento de troca de módulo frontal original.",
      valorServico: 520.0,
      previsaoEntrega: "2026-12-05",
      status: "Aguardando aprovação",
    },
    {
      id: "os-3",
      numero: "OS-1022",
      clienteId: "cli-3",
      equipamentoId: "eq-3",
      tecnicoId: "tec-3",
      dataEntrada: "2026-11-27",
      descricaoProblema: "Sistema lento e travamentos na inicialização.",
      servicoRealizado: "Formatação limpa, backup e instalação de SSD.",
      valorServico: 220.0,
      previsaoEntrega: "2026-12-04",
      status: "Em manutenção",
    },
    {
      id: "os-4",
      numero: "OS-1021",
      clienteId: "cli-4",
      equipamentoId: "eq-4",
      tecnicoId: "tec-1",
      dataEntrada: "2026-11-22",
      descricaoProblema: "Teclas 'E', 'R' e 'Enter' não respondem.",
      servicoRealizado: "Substituição do teclado top-case e testes completos.",
      valorServico: 310.0,
      previsaoEntrega: "2026-12-02",
      status: "Pronto para retirada",
    },
  ],
};

function cloneSeed() {
  return JSON.parse(JSON.stringify(SEED_DATA));
}

const DataStore = {
  load() {
    const raw = localStorage.getItem(STORAGE_KEYS.DB);
    if (!raw) {
      const fresh = cloneSeed();
      this.save(fresh);
      return fresh;
    }
    try {
      return JSON.parse(raw);
    } catch {
      const fresh = cloneSeed();
      this.save(fresh);
      return fresh;
    }
  },
  save(data) {
    localStorage.setItem(STORAGE_KEYS.DB, JSON.stringify(data));
  },
  reset() {
    const fresh = cloneSeed();
    this.save(fresh);
    return fresh;
  },
};

let db = DataStore.load();

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function formatBRL(value) {
  const num = Number(value) || 0;
  return num.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatDateBR(isoDate) {
  if (!isoDate) return "-";
  const [y, m, d] = isoDate.split("-");
  if (!y || !m || !d) return isoDate;
  return `${d}/${m}/${y}`;
}

function statusBadgeClass(status) {
  switch (status) {
    case "Em diagnóstico":
      return "badge badge-diagnostico";
    case "Aguardando aprovação":
      return "badge badge-aprovacao";
    case "Em manutenção":
      return "badge badge-manutencao";
    case "Pronto para retirada":
      return "badge badge-pronto";
    case "Entregue":
      return "badge badge-entregue";
    default:
      return "badge";
  }
}

function getClienteNome(id) {
  return db.clientes.find((c) => c.id === id)?.nome || "Cliente não encontrado";
}

function getTecnicoNome(id) {
  return db.tecnicos.find((t) => t.id === id)?.nome || "Não atribuído";
}

function getEquipamentoLabel(id) {
  const eq = db.equipamentos.find((e) => e.id === id);
  if (!eq) return "Equipamento não informado";
  return `${eq.tipo} ${eq.marca} ${eq.modelo}`.trim();
}

function generateNextOsNumber() {
  const numbers = db.ordens
    .map((o) => parseInt(String(o.numero).replace(/\D/g, ""), 10))
    .filter((n) => !Number.isNaN(n));
  const next = numbers.length ? Math.max(...numbers) + 1 : 1025;
  return `OS-${next}`;
}

function showToast(message) {
  const toast = document.getElementById("toast-banner");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}

const modalBackdrop = document.getElementById("modal-backdrop");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");

function openModal(title, renderFn) {
  modalTitle.textContent = title;
  modalBody.innerHTML = "";
  renderFn(modalBody);
  modalBackdrop.hidden = false;
}

function closeModal() {
  modalBackdrop.hidden = true;
  modalBody.innerHTML = "";
}

document.getElementById("btn-close-modal").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

const loginView = document.getElementById("login-view");
const appShell = document.getElementById("app-shell");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");

function applySession() {
  const sessionRaw = localStorage.getItem(STORAGE_KEYS.SESSION);
  if (sessionRaw) {
    try {
      const session = JSON.parse(sessionRaw);
      document.getElementById("current-user-name").textContent = session.nome || "Administrador";
      loginView.hidden = true;
      appShell.hidden = false;
      renderAll();
      return;
    } catch {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
  }
  loginView.hidden = false;
  appShell.hidden = true;
}

function completeLogin(nome, email) {
  localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify({ nome, email, loggedAt: Date.now() }));
  loginError.hidden = true;
  applySession();
  showToast(`Bem-vindo(a), ${nome}!`);
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value.trim();
  if (!email || !password) {
    loginError.textContent = "Preencha o e-mail/usuário e a senha para entrar.";
    loginError.hidden = false;
    return;
  }
  completeLogin("Administrador", email);
});

document.getElementById("btn-demo-login").addEventListener("click", () => {
  completeLogin("Administrador", "admin@smartfix.com.br");
});

document.getElementById("btn-logout").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  applySession();
});

const PAGE_TITLES = {
  dashboard: "Dashboard",
  clientes: "Clientes",
  tecnicos: "Técnicos",
  equipamentos: "Equipamentos",
  os: "Ordens de Serviço",
  financeiro: "Financeiro",
  relatorios: "Relatórios",
  configuracoes: "Configurações",
};

const sidebar = document.getElementById("sidebar");
const sidebarBackdrop = document.getElementById("sidebar-backdrop");

function setMobileMenu(open) {
  sidebar.classList.toggle("open", open);
  sidebarBackdrop.hidden = !open;
}

document.getElementById("btn-menu-toggle").addEventListener("click", () => setMobileMenu(true));
sidebarBackdrop.addEventListener("click", () => setMobileMenu(false));

function navigateTo(route) {
  if (!PAGE_TITLES[route]) return;
  document.getElementById("page-title").textContent = PAGE_TITLES[route];

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.route === route);
  });

  document.querySelectorAll(".route-view").forEach((view) => {
    const isTarget = view.id === `view-${route}`;
    view.hidden = !isTarget;
    view.classList.toggle("active", isTarget);
  });

  setMobileMenu(false);
  renderAll();
}

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => navigateTo(btn.dataset.route));
});

const btnNotif = document.getElementById("btn-notifications");
const notifPopover = document.getElementById("notif-popover");

btnNotif.addEventListener("click", (e) => {
  e.stopPropagation();
  notifPopover.hidden = !notifPopover.hidden;
});

document.addEventListener("click", () => {
  notifPopover.hidden = true;
});

function renderNotifications() {
  const pendentes = db.ordens.filter((o) => o.status !== "Entregue");
  const badge = document.getElementById("notif-badge");
  const list = document.getElementById("notif-list");
  badge.hidden = pendentes.length === 0;

  if (!pendentes.length) {
    list.innerHTML = "<li>Nenhuma ordem pendente no momento.</li>";
    return;
  }

  list.innerHTML = pendentes
    .slice(0, 6)
    .map(
      (o) =>
        `<li><strong>${o.numero}</strong> — ${getClienteNome(o.clienteId)} (${o.status})</li>`
    )
    .join("");
}

function renderDashboard() {
  const concluidos = db.ordens.filter(
    (o) => o.status === "Pronto para retirada" || o.status === "Entregue"
  ).length;
  const emManutencao = db.ordens.filter((o) => o.status === "Em manutenção").length;

  document.getElementById("kpi-clientes").textContent = db.clientes.length;
  document.getElementById("kpi-os").textContent = db.ordens.length;
  document.getElementById("kpi-manutencao").textContent = emManutencao;
  document.getElementById("kpi-concluidos").textContent = concluidos;

  const tbody = document.getElementById("dashboard-os-tbody");
  const recentes = [...db.ordens].slice(0, 6);

  if (!recentes.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="empty-state">Nenhuma ordem de serviço cadastrada.</td></tr>`;
    return;
  }

  tbody.innerHTML = recentes
    .map(
      (o) => `
      <tr>
        <td><strong>${o.numero}</strong></td>
        <td>${getClienteNome(o.clienteId)}</td>
        <td>${getEquipamentoLabel(o.equipamentoId)}</td>
        <td>${o.servicoRealizado || o.descricaoProblema}</td>
        <td><span class="${statusBadgeClass(o.status)}">${o.status}</span></td>
        <td>${formatDateBR(o.previsaoEntrega)}</td>
        <td>
          <button type="button" class="btn btn-secondary btn-sm" onclick="openOsModal('${o.id}')">
            Abrir
          </button>
        </td>
      </tr>
    `
    )
    .join("");
}

function renderClientes() {
  const q = document.getElementById("search-clientes").value.trim().toLowerCase();
  const filtered = db.clientes.filter(
    (c) =>
      c.nome.toLowerCase().includes(q) ||
      c.telefone.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.endereco.toLowerCase().includes(q)
  );

  const tbody = document.getElementById("clientes-tbody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-state">Nenhum cliente encontrado.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      (c) => `
      <tr>
        <td><strong>${c.nome}</strong></td>
        <td>${c.telefone}</td>
        <td>${c.email}</td>
        <td>${c.endereco}</td>
        <td>
          <div class="action-group">
            <button type="button" class="btn btn-secondary btn-sm" onclick="openClienteModal('${c.id}')">Editar</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deleteCliente('${c.id}')">Excluir</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function openClienteModal(id = null) {
  const item = id ? db.clientes.find((c) => c.id === id) : null;
  openModal(item ? "Editar Cliente" : "Novo Cliente", (container) => {
    container.innerHTML = `
      <form id="form-cliente" class="form-stack" novalidate>
        <div class="form-group">
          <label for="cli-nome">Nome *</label>
          <input type="text" id="cli-nome" value="${item?.nome || ""}" required />
        </div>
        <div class="form-group">
          <label for="cli-telefone">Telefone *</label>
          <input type="text" id="cli-telefone" value="${item?.telefone || ""}" required />
        </div>
        <div class="form-group">
          <label for="cli-email">E-mail *</label>
          <input type="email" id="cli-email" value="${item?.email || ""}" required />
        </div>
        <div class="form-group">
          <label for="cli-endereco">Endereço *</label>
          <input type="text" id="cli-endereco" value="${item?.endereco || ""}" required />
        </div>
        <p id="cli-error" class="form-error" hidden></p>
        <div class="modal-footer">
          <button type="button" class="btn btn-ghost" onclick="closeModal()">Cancelar</button>
          <button type="submit" class="btn btn-primary">Salvar</button>
        </div>
      </form>
    `;

    container.querySelector("#form-cliente").addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = container.querySelector("#cli-nome").value.trim();
      const telefone = container.querySelector("#cli-telefone").value.trim();
      const email = container.querySelector("#cli-email").value.trim();
      const endereco = container.querySelector("#cli-endereco").value.trim();
      const errEl = container.querySelector("#cli-error");

      if (!nome || !telefone || !email || !endereco) {
        errEl.textContent = "Preencha todos os campos obrigatórios.";
        errEl.hidden = false;
        return;
      }

      if (item) {
        Object.assign(item, { nome, telefone, email, endereco });
        showToast("Cliente atualizado com sucesso.");
      } else {
        db.clientes.unshift({ id: uid("cli"), nome, telefone, email, endereco });
        showToast("Cliente cadastrado com sucesso.");
      }

      DataStore.save(db);
      closeModal();
      renderAll();
    });
  });
}

function deleteCliente(id) {
  if (!confirm("Deseja realmente excluir este cliente?")) return;
  db.clientes = db.clientes.filter((c) => c.id !== id);
  DataStore.save(db);
  renderAll();
  showToast("Cliente removido.");
}

function renderTecnicos() {
  const q = document.getElementById("search-tecnicos").value.trim().toLowerCase();
  const filtered = db.tecnicos.filter(
    (t) =>
      t.nome.toLowerCase().includes(q) ||
      t.especialidade.toLowerCase().includes(q) ||
      t.status.toLowerCase().includes(q)
  );

  const tbody = document.getElementById("tecnicos-tbody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-state">Nenhum técnico encontrado.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      (t) => `
      <tr>
        <td><strong>${t.nome}</strong></td>
        <td>${t.especialidade}</td>
        <td>${t.telefone}</td>
        <td><span class="badge badge-diagnostico">${t.status}</span></td>
        <td>
          <div class="action-group">
            <button type="button" class="btn btn-secondary btn-sm" onclick="openTecnicoModal('${t.id}')">Editar</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deleteTecnico('${t.id}')">Excluir</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function openTecnicoModal(id = null) {
  const item = id ? db.tecnicos.find((t) => t.id === id) : null;
  openModal(item ? "Editar Técnico" : "Novo Técnico", (container) => {
    container.innerHTML = `
      <form id="form-tecnico" class="form-stack" novalidate>
        <div class="form-group">
          <label for="tec-nome">Nome *</label>
          <input type="text" id="tec-nome" value="${item?.nome || ""}" required />
        </div>
        <div class="form-group">
          <label for="tec-especialidade">Especialidade *</label>
          <input type="text" id="tec-especialidade" value="${item?.especialidade || ""}" required />
        </div>
        <div class="form-group">
          <label for="tec-telefone">Telefone *</label>
          <input type="text" id="tec-telefone" value="${item?.telefone || ""}" required />
        </div>
        <div class="form-group">
          <label for="tec-status">Status *</label>
          <select id="tec-status">
            ${["Ativo", "Em atendimento", "Inativo"]
              .map((st) => `<option value="${st}" ${item?.status === st ? "selected" : ""}>${st}</option>`)
              .join("")}
          </select>
        </div>
        <p id="tec-error" class="form-error" hidden></p>
        <div class="modal-footer">
          <button type="button" class="btn btn-ghost" onclick="closeModal()">Cancelar</button>
          <button type="submit" class="btn btn-primary">Salvar</button>
        </div>
      </form>
    `;

    container.querySelector("#form-tecnico").addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = container.querySelector("#tec-nome").value.trim();
      const especialidade = container.querySelector("#tec-especialidade").value.trim();
      const telefone = container.querySelector("#tec-telefone").value.trim();
      const status = container.querySelector("#tec-status").value;
      const errEl = container.querySelector("#tec-error");

      if (!nome || !especialidade || !telefone) {
        errEl.textContent = "Preencha nome, especialidade e telefone.";
        errEl.hidden = false;
        return;
      }

      if (item) {
        Object.assign(item, { nome, especialidade, telefone, status });
        showToast("Técnico atualizado.");
      } else {
        db.tecnicos.unshift({ id: uid("tec"), nome, especialidade, telefone, status });
        showToast("Técnico cadastrado.");
      }

      DataStore.save(db);
      closeModal();
      renderAll();
    });
  });
}

function deleteTecnico(id) {
  if (!confirm("Deseja realmente excluir este técnico?")) return;
  db.tecnicos = db.tecnicos.filter((t) => t.id !== id);
  DataStore.save(db);
  renderAll();
  showToast("Técnico removido.");
}

function renderEquipamentos() {
  const q = document.getElementById("search-equipamentos").value.trim().toLowerCase();
  const filtered = db.equipamentos.filter((eq) => {
    const clienteNome = getClienteNome(eq.clienteId).toLowerCase();
    return (
      eq.tipo.toLowerCase().includes(q) ||
      eq.marca.toLowerCase().includes(q) ||
      eq.modelo.toLowerCase().includes(q) ||
      clienteNome.includes(q)
    );
  });

  const tbody = document.getElementById("equipamentos-tbody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-state">Nenhum equipamento encontrado.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      (eq) => `
      <tr>
        <td><strong>${eq.tipo}</strong></td>
        <td>${eq.marca}</td>
        <td>${eq.modelo}</td>
        <td>${getClienteNome(eq.clienteId)}</td>
        <td>
          <div class="action-group">
            <button type="button" class="btn btn-secondary btn-sm" onclick="openEquipamentoModal('${eq.id}')">Editar</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deleteEquipamento('${eq.id}')">Excluir</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function openEquipamentoModal(id = null) {
  const item = id ? db.equipamentos.find((e) => e.id === id) : null;
  if (!db.clientes.length) {
    showToast("Cadastre um cliente antes de registrar equipamentos.");
    return;
  }

  openModal(item ? "Editar Equipamento" : "Novo Equipamento", (container) => {
    const clienteOptions = db.clientes
      .map(
        (c) =>
          `<option value="${c.id}" ${item?.clienteId === c.id ? "selected" : ""}>${c.nome}</option>`
      )
      .join("");

    container.innerHTML = `
      <form id="form-equipamento" class="form-stack" novalidate>
        <div class="form-group">
          <label for="eq-tipo">Tipo de equipamento *</label>
          <input type="text" id="eq-tipo" placeholder="Ex.: Notebook, Smartphone, PC Desktop" value="${item?.tipo || ""}" required />
        </div>
        <div class="form-group">
          <label for="eq-marca">Marca *</label>
          <input type="text" id="eq-marca" value="${item?.marca || ""}" required />
        </div>
        <div class="form-group">
          <label for="eq-modelo">Modelo *</label>
          <input type="text" id="eq-modelo" value="${item?.modelo || ""}" required />
        </div>
        <div class="form-group">
          <label for="eq-cliente">Cliente responsável *</label>
          <select id="eq-cliente">${clienteOptions}</select>
        </div>
        <p id="eq-error" class="form-error" hidden></p>
        <div class="modal-footer">
          <button type="button" class="btn btn-ghost" onclick="closeModal()">Cancelar</button>
          <button type="submit" class="btn btn-primary">Salvar</button>
        </div>
      </form>
    `;

    container.querySelector("#form-equipamento").addEventListener("submit", (e) => {
      e.preventDefault();
      const tipo = container.querySelector("#eq-tipo").value.trim();
      const marca = container.querySelector("#eq-marca").value.trim();
      const modelo = container.querySelector("#eq-modelo").value.trim();
      const clienteId = container.querySelector("#eq-cliente").value;
      const errEl = container.querySelector("#eq-error");

      if (!tipo || !marca || !modelo || !clienteId) {
        errEl.textContent = "Preencha todos os campos do equipamento.";
        errEl.hidden = false;
        return;
      }

      if (item) {
        Object.assign(item, { tipo, marca, modelo, clienteId });
        showToast("Equipamento atualizado.");
      } else {
        db.equipamentos.unshift({ id: uid("eq"), tipo, marca, modelo, clienteId });
        showToast("Equipamento registrado.");
      }

      DataStore.save(db);
      closeModal();
      renderAll();
    });
  });
}

function deleteEquipamento(id) {
  if (!confirm("Deseja realmente excluir este equipamento?")) return;
  db.equipamentos = db.equipamentos.filter((e) => e.id !== id);
  DataStore.save(db);
  renderAll();
  showToast("Equipamento removido.");
}

function renderOrdens() {
  const statusFilter = document.getElementById("filter-os-status").value;
  const q = document.getElementById("search-os").value.trim().toLowerCase();

  const filtered = db.ordens.filter((o) => {
    const matchStatus = statusFilter === "TODOS" || o.status === statusFilter;
    const clienteNome = getClienteNome(o.clienteId).toLowerCase();
    const eqLabel = getEquipamentoLabel(o.equipamentoId).toLowerCase();
    const matchText =
      o.numero.toLowerCase().includes(q) ||
      clienteNome.includes(q) ||
      eqLabel.includes(q) ||
      o.descricaoProblema.toLowerCase().includes(q) ||
      o.servicoRealizado.toLowerCase().includes(q);
    return matchStatus && matchText;
  });

  const tbody = document.getElementById("os-tbody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="9" class="empty-state">Nenhuma ordem de serviço encontrada.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      (o) => `
      <tr>
        <td><strong>${o.numero}</strong></td>
        <td>
          <div><strong>${getClienteNome(o.clienteId)}</strong></div>
          <small class="panel-subtitle">${getEquipamentoLabel(o.equipamentoId)}</small>
        </td>
        <td>${getTecnicoNome(o.tecnicoId)}</td>
        <td>${formatDateBR(o.dataEntrada)}</td>
        <td>${o.servicoRealizado || o.descricaoProblema}</td>
        <td><strong>${formatBRL(o.valorServico)}</strong></td>
        <td>${formatDateBR(o.previsaoEntrega)}</td>
        <td><span class="${statusBadgeClass(o.status)}">${o.status}</span></td>
        <td>
          <div class="action-group">
            <button type="button" class="btn btn-secondary btn-sm" onclick="openOsModal('${o.id}')">Editar</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deleteOs('${o.id}')">Excluir</button>
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function openOsModal(id = null) {
  const item = id ? db.ordens.find((o) => o.id === id) : null;
  if (!db.clientes.length || !db.equipamentos.length) {
    showToast("Cadastre ao menos um cliente e um equipamento antes de abrir uma OS.");
    return;
  }

  const hoje = new Date().toISOString().slice(0, 10);

  openModal(item ? `Ordem de Serviço — ${item.numero}` : "Nova Ordem de Serviço", (container) => {
    container.innerHTML = `
      <form id="form-os" class="form-stack" novalidate>
        <div class="form-group">
          <label for="os-numero">Número de identificação</label>
          <input type="text" id="os-numero" value="${item ? item.numero : generateNextOsNumber()}" readonly />
        </div>

        <div class="form-group">
          <label for="os-cliente">Cliente *</label>
          <select id="os-cliente">
            ${db.clientes
              .map(
                (c) =>
                  `<option value="${c.id}" ${(item?.clienteId || db.equipamentos[0]?.clienteId) === c.id ? "selected" : ""}>${c.nome}</option>`
              )
              .join("")}
          </select>
        </div>

        <div class="form-group">
          <label for="os-equipamento">Equipamento *</label>
          <select id="os-equipamento"></select>
        </div>

        <div class="form-group">
          <label for="os-tecnico">Técnico responsável *</label>
          <select id="os-tecnico">
            ${db.tecnicos
              .map(
                (t) =>
                  `<option value="${t.id}" ${item?.tecnicoId === t.id ? "selected" : ""}>${t.nome} (${t.especialidade})</option>`
              )
              .join("")}
          </select>
        </div>

        <div class="form-group">
          <label for="os-entrada">Data de entrada *</label>
          <input type="date" id="os-entrada" value="${item?.dataEntrada || hoje}" required />
        </div>

        <div class="form-group">
          <label for="os-problema">Descrição do problema *</label>
          <textarea id="os-problema" rows="2" required>${item?.descricaoProblema || ""}</textarea>
        </div>

        <div class="form-group">
          <label for="os-servico">Serviço realizado</label>
          <textarea id="os-servico" rows="2">${item?.servicoRealizado || ""}</textarea>
        </div>

        <div class="form-group">
          <label for="os-valor">Valor do serviço (R$)</label>
          <input type="number" step="0.01" min="0" id="os-valor" value="${item?.valorServico ?? 0}" />
        </div>

        <div class="form-group">
          <label for="os-previsao">Previsão de entrega *</label>
          <input type="date" id="os-previsao" value="${item?.previsaoEntrega || hoje}" required />
        </div>

        <div class="form-group">
          <label for="os-status">Status do atendimento *</label>
          <select id="os-status">
            ${STATUS_LIST.map(
              (st) => `<option value="${st}" ${item?.status === st ? "selected" : ""}>${st}</option>`
            ).join("")}
          </select>
        </div>

        <p id="os-error" class="form-error" hidden></p>
        <div class="modal-footer">
          <button type="button" class="btn btn-ghost" onclick="closeModal()">Cancelar</button>
          <button type="submit" class="btn btn-primary">Salvar OS</button>
        </div>
      </form>
    `;

    const selCliente = container.querySelector("#os-cliente");
    const selEquip = container.querySelector("#os-equipamento");

    function populateEquipamentos(selectedEquipId) {
      const cliId = selCliente.value;
      const doCliente = db.equipamentos.filter((e) => e.clienteId === cliId);
      const lista = doCliente.length ? doCliente : db.equipamentos;
      selEquip.innerHTML = lista
        .map(
          (e) =>
            `<option value="${e.id}" ${e.id === selectedEquipId ? "selected" : ""}>${e.tipo} — ${e.marca} ${e.modelo}</option>`
        )
        .join("");
    }

    populateEquipamentos(item?.equipamentoId);
    selCliente.addEventListener("change", () => populateEquipamentos(null));

    container.querySelector("#form-os").addEventListener("submit", (e) => {
      e.preventDefault();
      const numero = container.querySelector("#os-numero").value.trim();
      const clienteId = selCliente.value;
      const equipamentoId = selEquip.value;
      const tecnicoId = container.querySelector("#os-tecnico").value;
      const dataEntrada = container.querySelector("#os-entrada").value;
      const descricaoProblema = container.querySelector("#os-problema").value.trim();
      const servicoRealizado = container.querySelector("#os-servico").value.trim();
      const valorServico = parseFloat(container.querySelector("#os-valor").value) || 0;
      const previsaoEntrega = container.querySelector("#os-previsao").value;
      const status = container.querySelector("#os-status").value;
      const errEl = container.querySelector("#os-error");

      if (!clienteId || !equipamentoId || !dataEntrada || !descricaoProblema || !previsaoEntrega) {
        errEl.textContent = "Preencha os campos obrigatórios da ordem de serviço.";
        errEl.hidden = false;
        return;
      }

      const payload = {
        numero,
        clienteId,
        equipamentoId,
        tecnicoId,
        dataEntrada,
        descricaoProblema,
        servicoRealizado,
        valorServico,
        previsaoEntrega,
        status,
      };

      if (item) {
        Object.assign(item, payload);
        showToast(`Ordem ${numero} atualizada.`);
      } else {
        db.ordens.unshift({ id: uid("os"), ...payload });
        showToast(`Ordem ${numero} aberta com sucesso.`);
      }

      DataStore.save(db);
      closeModal();
      renderAll();
    });
  });
}

function deleteOs(id) {
  if (!confirm("Deseja realmente excluir esta ordem de serviço?")) return;
  db.ordens = db.ordens.filter((o) => o.id !== id);
  DataStore.save(db);
  renderAll();
  showToast("Ordem de serviço excluída.");
}

function renderFinanceiro() {
  const statusFilter = document.getElementById("filter-fin-status").value;
  const inicio = document.getElementById("filter-fin-inicio").value;
  const fim = document.getElementById("filter-fin-fim").value;

  const filtered = db.ordens.filter((o) => {
    const matchStatus = statusFilter === "TODOS" || o.status === statusFilter;
    const matchInicio = !inicio || o.dataEntrada >= inicio;
    const matchFim = !fim || o.dataEntrada <= fim;
    return matchStatus && matchInicio && matchFim;
  });

  const totalGeral = filtered.reduce((acc, o) => acc + (Number(o.valorServico) || 0), 0);
  const totalConcluido = filtered
    .filter((o) => o.status === "Pronto para retirada" || o.status === "Entregue")
    .reduce((acc, o) => acc + (Number(o.valorServico) || 0), 0);
  const totalAberto = totalGeral - totalConcluido;

  document.getElementById("fin-total-geral").textContent = formatBRL(totalGeral);
  document.getElementById("fin-total-concluido").textContent = formatBRL(totalConcluido);
  document.getElementById("fin-total-aberto").textContent = formatBRL(totalAberto);

  const tbody = document.getElementById("financeiro-tbody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-state">Nenhum lançamento encontrado para o filtro.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      (o) => `
      <tr>
        <td><strong>${o.numero}</strong></td>
        <td>${formatDateBR(o.dataEntrada)}</td>
        <td>${getClienteNome(o.clienteId)}</td>
        <td>${o.servicoRealizado || o.descricaoProblema}</td>
        <td><span class="${statusBadgeClass(o.status)}">${o.status}</span></td>
        <td><strong>${formatBRL(o.valorServico)}</strong></td>
      </tr>
    `
    )
    .join("");
}

function renderRelatorios() {
  const inicio = document.getElementById("rel-data-inicio").value;
  const fim = document.getElementById("rel-data-fim").value;
  const status = document.getElementById("rel-status").value;

  const filtered = db.ordens.filter((o) => {
    const matchInicio = !inicio || o.dataEntrada >= inicio;
    const matchFim = !fim || o.dataEntrada <= fim;
    const matchStatus = status === "TODOS" || o.status === status;
    return matchInicio && matchFim && matchStatus;
  });

  const soma = filtered.reduce((acc, o) => acc + (Number(o.valorServico) || 0), 0);
  document.getElementById("rel-count").textContent = filtered.length;
  document.getElementById("rel-soma").textContent = formatBRL(soma);

  const tbody = document.getElementById("relatorios-tbody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="empty-state">Nenhuma ordem encontrada no período/status selecionado.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      (o) => `
      <tr>
        <td><strong>${o.numero}</strong></td>
        <td>${formatDateBR(o.dataEntrada)}</td>
        <td>${getClienteNome(o.clienteId)}</td>
        <td>${getEquipamentoLabel(o.equipamentoId)}</td>
        <td>${getTecnicoNome(o.tecnicoId)}</td>
        <td><span class="${statusBadgeClass(o.status)}">${o.status}</span></td>
        <td><strong>${formatBRL(o.valorServico)}</strong></td>
      </tr>
    `
    )
    .join("");
}

document.getElementById("btn-dashboard-nova-os").addEventListener("click", () => openOsModal(null));
document.getElementById("btn-nova-os").addEventListener("click", () => openOsModal(null));
document.getElementById("btn-novo-cliente").addEventListener("click", () => openClienteModal(null));
document.getElementById("btn-novo-tecnico").addEventListener("click", () => openTecnicoModal(null));
document.getElementById("btn-novo-equipamento").addEventListener("click", () => openEquipamentoModal(null));

document.getElementById("search-clientes").addEventListener("input", renderClientes);
document.getElementById("search-tecnicos").addEventListener("input", renderTecnicos);
document.getElementById("search-equipamentos").addEventListener("input", renderEquipamentos);
document.getElementById("search-os").addEventListener("input", renderOrdens);
document.getElementById("filter-os-status").addEventListener("change", renderOrdens);

document.getElementById("filter-fin-status").addEventListener("change", renderFinanceiro);
document.getElementById("filter-fin-inicio").addEventListener("change", renderFinanceiro);
document.getElementById("filter-fin-fim").addEventListener("change", renderFinanceiro);

document.getElementById("relatorio-filter-form").addEventListener("submit", (e) => {
  e.preventDefault();
  renderRelatorios();
});

document.getElementById("btn-limpar-relatorio").addEventListener("click", () => {
  document.getElementById("rel-data-inicio").value = "";
  document.getElementById("rel-data-fim").value = "";
  document.getElementById("rel-status").value = "TODOS";
  renderRelatorios();
});

document.getElementById("btn-imprimir-relatorio").addEventListener("click", () => {
  window.print();
});

document.getElementById("btn-reset-dados").addEventListener("click", () => {
  if (!confirm("Restaurar os dados iniciais de demonstração e apagar alterações locais?")) return;
  db = DataStore.reset();
  renderAll();
  showToast("Dados de demonstração restaurados.");
});

function renderAll() {
  renderNotifications();
  renderDashboard();
  renderClientes();
  renderTecnicos();
  renderEquipamentos();
  renderOrdens();
  renderFinanceiro();
  renderRelatorios();
}

closeModal();
applySession();