const events = [
  {
    id: 1,
    name: "Throwdown Amador CF",
    type: "crossfit",
    city: "São Paulo",
    state: "SP",
    date: "2026-03-14",
    box: "CrossFit Vila Madalena",
    level: "Scaled / Amador",
    link: "#",
    tags: ["duplas", "indoors", "wod surpresa"],
  },
  {
    id: 2,
    name: "Night Run 10K",
    type: "corrida",
    city: "Curitiba",
    state: "PR",
    date: "2026-04-05",
    box: null,
    level: "Aberto",
    link: "#",
    tags: ["rua", "10k", "noturna"],
  },
  {
    id: 3,
    name: "Aulão Open Prep",
    type: "aulão",
    city: "Rio de Janeiro",
    state: "RJ",
    date: "2026-02-28",
    box: "CF Barra",
    level: "Todos os níveis",
    link: "#",
    tags: ["open", "técnica", "gymnastic"],
  },
  {
    id: 4,
    name: "Corrida de Rua 5K",
    type: "corrida",
    city: "Belo Horizonte",
    state: "MG",
    date: "2026-03-02",
    box: null,
    level: "Iniciante",
    link: "#",
    tags: ["5k", "asfalto"],
  },
  {
    id: 5,
    name: "Throwdown Trio Mistos",
    type: "crossfit",
    city: "Florianópolis",
    state: "SC",
    date: "2026-05-18",
    box: "CF Floripa",
    level: "Scaled / RX",
    link: "#",
    tags: ["trios", "praia", "ao ar livre"],
  },
  {
    id: 6,
    name: "Funcional na Praça",
    type: "funcional",
    city: "Campinas",
    state: "SP",
    date: "2026-03-30",
    box: null,
    level: "Aberto",
    link: "#",
    tags: ["gratuito", "ao ar livre"],
  },
];

const dom = {
  grid: document.getElementById("eventsGrid"),
  emptyState: document.getElementById("emptyState"),
  summary: document.getElementById("eventsSummary"),
  search: document.getElementById("search"),
  category: document.getElementById("category"),
  city: document.getElementById("city"),
  futureOnly: document.getElementById("futureOnly"),
  themeToggle: document.getElementById("themeToggle"),
};

function formatDate(dateStr) {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
  });
}

function isFuture(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(dateStr + "T00:00:00");
  return date >= today;
}

function applyFilters() {
  const term = dom.search.value.trim().toLowerCase();
  const category = dom.category.value;
  const cityTerm = dom.city.value.trim().toLowerCase();
  const futureOnly = dom.futureOnly.checked;

  const filtered = events.filter((event) => {
    if (futureOnly && !isFuture(event.date)) return false;

    if (category !== "all" && event.type !== category) return false;

    if (term) {
      const composite = [
        event.name,
        event.city,
        event.state,
        event.box,
        event.level,
        ...(event.tags || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      if (!composite.includes(term)) return false;
    }

    if (cityTerm) {
      const location = `${event.city} ${event.state}`.toLowerCase();
      if (!location.includes(cityTerm)) return false;
    }

    return true;
  });

  renderEvents(filtered);
}

function renderEvents(list) {
  if (!dom.grid) return;

  dom.grid.innerHTML = "";

  if (!list.length) {
    dom.emptyState.hidden = false;
    dom.summary.textContent = "";
    return;
  }

  dom.emptyState.hidden = true;
  dom.summary.textContent =
    list.length === 1 ? "1 evento encontrado" : `${list.length} eventos encontrados`;

  const frag = document.createDocumentFragment();

  list
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date))
    .forEach((event) => {
      const card = document.createElement("article");
      card.className = "event-card";

      const header = document.createElement("header");
      header.className = "event-card-header";

      const title = document.createElement("h3");
      title.className = "event-title";
      title.textContent = event.name;

      const pills = document.createElement("div");
      pills.className = "event-meta";

      const typePill = document.createElement("span");
      typePill.className = "pill pill--accent";
      typePill.textContent = event.type;

      const datePill = document.createElement("span");
      datePill.className = "pill";
      datePill.textContent = formatDate(event.date);

      pills.append(typePill, datePill);

      header.append(title, pills);

      const info = document.createElement("div");
      info.className = "event-info";

      const locationRow = document.createElement("div");
      locationRow.className = "event-info-row";
      locationRow.innerHTML = `<span>${event.city} • ${event.state}</span><strong>${
        event.box || ""
      }</strong>`;

      const levelRow = document.createElement("div");
      levelRow.className = "event-info-row";
      levelRow.innerHTML = `<span>Nível</span><strong>${event.level}</strong>`;

      info.append(locationRow, levelRow);

      const tags = document.createElement("div");
      tags.className = "event-tags";
      (event.tags || []).forEach((tag) => {
        const el = document.createElement("span");
        el.className = "tag";
        el.textContent = tag;
        tags.appendChild(el);
      });

      const footer = document.createElement("footer");
      footer.className = "event-card-footer";

      const link = document.createElement("a");
      link.className = "event-link";
      link.href = event.link || "#";
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = "Ver detalhes";

      const dateLabel = document.createElement("span");
      dateLabel.textContent = new Date(event.date).toLocaleDateString("pt-BR", {
        weekday: "short",
        day: "2-digit",
        month: "short",
      });

      footer.append(link, dateLabel);

      card.append(header, info, tags, footer);
      frag.appendChild(card);
    });

  dom.grid.appendChild(frag);
}

function restoreTheme() {
  const stored = window.localStorage.getItem("cf-agenda-theme");
  if (stored === "light") {
    document.body.classList.add("light");
    if (dom.themeToggle) dom.themeToggle.innerHTML = '<span class="icon">☀️</span>';
  }
}

function toggleTheme() {
  const isLight = document.body.classList.toggle("light");
  window.localStorage.setItem("cf-agenda-theme", isLight ? "light" : "dark");
  if (dom.themeToggle) {
    dom.themeToggle.innerHTML = isLight
      ? '<span class="icon">☀️</span>'
      : '<span class="icon">🌙</span>';
  }
}

function init() {
  if (!dom.grid) return;

  restoreTheme();

  dom.search?.addEventListener("input", applyFilters);
  dom.category?.addEventListener("change", applyFilters);
  dom.city?.addEventListener("input", applyFilters);
  dom.futureOnly?.addEventListener("change", applyFilters);
  dom.themeToggle?.addEventListener("click", toggleTheme);

  applyFilters();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

