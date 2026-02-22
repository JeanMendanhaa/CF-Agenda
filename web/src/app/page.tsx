\"use client\";

type EventType = \"crossfit\" | \"corrida\" | \"aulão\" | \"funcional\" | \"outros\";

type Event = {
  id: number;
  name: string;
  type: EventType;
  city: string;
  state: string;
  date: string;
  box?: string | null;
  level: string;
  link?: string | null;
  tags?: string[];
};

const EVENTS: Event[] = [
  {
    id: 1,
    name: \"Throwdown Amador CF\",
    type: \"crossfit\",
    city: \"São Paulo\",
    state: \"SP\",
    date: \"2026-03-14\",
    box: \"CrossFit Vila Madalena\",
    level: \"Scaled / Amador\",
    link: \"#\",
    tags: [\"duplas\", \"indoors\", \"wod surpresa\"],
  },
  {
    id: 2,
    name: \"Night Run 10K\",
    type: \"corrida\",
    city: \"Curitiba\",
    state: \"PR\",
    date: \"2026-04-05\",
    box: null,
    level: \"Aberto\",
    link: \"#\",
    tags: [\"rua\", \"10k\", \"noturna\"],
  },
  {
    id: 3,
    name: \"Aulão Open Prep\",
    type: \"aulão\",
    city: \"Rio de Janeiro\",
    state: \"RJ\",
    date: \"2026-02-28\",
    box: \"CF Barra\",
    level: \"Todos os níveis\",
    link: \"#\",
    tags: [\"open\", \"técnica\", \"gymnastic\"],
  },
  {
    id: 4,
    name: \"Corrida de Rua 5K\",
    type: \"corrida\",
    city: \"Belo Horizonte\",
    state: \"MG\",
    date: \"2026-03-02\",
    box: null,
    level: \"Iniciante\",
    link: \"#\",
    tags: [\"5k\", \"asfalto\"],
  },
  {
    id: 5,
    name: \"Throwdown Trio Mistos\",
    type: \"crossfit\",
    city: \"Florianópolis\",
    state: \"SC\",
    date: \"2026-05-18\",
    box: \"CF Floripa\",
    level: \"Scaled / RX\",
    link: \"#\",
    tags: [\"trios\", \"praia\", \"ao ar livre\"],
  },
  {
    id: 6,
    name: \"Funcional na Praça\",
    type: \"funcional\",
    city: \"Campinas\",
    state: \"SP\",
    date: \"2026-03-30\",
    box: null,
    level: \"Aberto\",
    link: \"#\",
    tags: [\"gratuito\", \"ao ar livre\"],
  },
];

function formatShortDate(dateStr: string) {
  const date = new Date(dateStr + \"T00:00:00\");
  return date.toLocaleDateString(\"pt-BR\", {
    day: \"2-digit\",
    month: \"short\",
  });
}

function formatFullDate(dateStr: string) {
  const date = new Date(dateStr + \"T00:00:00\");
  return date.toLocaleDateString(\"pt-BR\", {
    weekday: \"short\",
    day: \"2-digit\",
    month: \"short\",
  });
}

function isFuture(dateStr: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(dateStr + \"T00:00:00\");
  return date >= today;
}

export default function Home() {
  const [search, setSearch] = React.useState(\"\");
  const [category, setCategory] = React.useState<EventType | \"all\">(\"all\");
  const [city, setCity] = React.useState(\"\");
  const [futureOnly, setFutureOnly] = React.useState(true);

  const filtered = React.useMemo(() => {
    return EVENTS.filter((event) => {
      if (futureOnly && !isFuture(event.date)) return false;
      if (category !== \"all\" && event.type !== category) return false;

      if (search.trim()) {
        const term = search.toLowerCase();
        const composite = [
          event.name,
          event.city,
          event.state,
          event.box,
          event.level,
          ...(event.tags ?? []),
        ]
          .filter(Boolean)
          .join(\" \")
          .toLowerCase();

        if (!composite.includes(term)) return false;
      }

      if (city.trim()) {
        const cityTerm = city.toLowerCase();
        const location = `${event.city} ${event.state}`.toLowerCase();
        if (!location.includes(cityTerm)) return false;
      }

      return true;
    }).sort((a, b) => a.date.localeCompare(b.date));
  }, [search, category, city, futureOnly]);

  const summary =
    filtered.length === 0
      ? \"\"
      : filtered.length === 1
        ? \"1 evento encontrado\"
        : `${filtered.length} eventos encontrados`;

  return (
    <div className=\"min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black text-slate-50\">
      <div className=\"mx-auto flex max-w-5xl flex-col px-4 pb-10 pt-6 sm:px-6 sm:pt-8 lg:px-8\">
        <header className=\"mb-6 flex items-center justify-between gap-4\">
          <div className=\"flex items-center gap-3\">
            <div className=\"flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 via-emerald-300 to-sky-500 text-sm font-semibold tracking-[0.16em] text-slate-900 shadow-[0_18px_45px_rgba(0,0,0,0.7)]\">
              CF
            </div>
            <div>
              <h1 className=\"text-xs font-semibold uppercase tracking-[0.2em] text-slate-200\">
                CF Agenda
              </h1>
              <p className=\"mt-1 text-xs text-slate-400\">
                Eventos para atletas amadores
              </p>
            </div>
          </div>
        </header>

        <main className=\"rounded-3xl border border-white/5 bg-slate-950/80 p-4 shadow-[0_18px_45px_rgba(0,0,0,0.8)] ring-1 ring-emerald-500/10 backdrop-blur-xl sm:p-5 lg:p-6\">
          <section
            aria-label=\"Filtros de eventos\"
            className=\"mb-4 space-y-3 rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 via-slate-950/90 to-slate-950/95 p-3 sm:p-4\"
          >
            <div className=\"grid grid-cols-1 gap-3 md:grid-cols-3\">
              <div className=\"space-y-1\">
                <label
                  htmlFor=\"search\"
                  className=\"text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-400\"
                >
                  Buscar
                </label>
                <input
                  id=\"search\"
                  type=\"search\"
                  placeholder=\"Nome do evento, cidade, box...\"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className=\"h-8 rounded-full border border-slate-700/60 bg-slate-900/70 px-3 text-xs text-slate-100 outline-none ring-emerald-400/40 transition focus:border-emerald-400 focus:ring-1\"
                />
              </div>

              <div className=\"space-y-1\">
                <label
                  htmlFor=\"category\"
                  className=\"text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-400\"
                >
                  Modalidade
                </label>
                <select
                  id=\"category\"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as EventType | \"all\")}
                  className=\"h-8 rounded-full border border-slate-700/60 bg-slate-900/70 px-3 text-xs text-slate-100 outline-none ring-emerald-400/40 transition focus:border-emerald-400 focus:ring-1\"
                >
                  <option value=\"all\">Todas</option>
                  <option value=\"crossfit\">CrossFit</option>
                  <option value=\"corrida\">Corrida</option>
                  <option value=\"aulão\">Aulão</option>
                  <option value=\"funcional\">Funcional</option>
                  <option value=\"outros\">Outros</option>
                </select>
              </div>

              <div className=\"space-y-1\">
                <label
                  htmlFor=\"city\"
                  className=\"text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-slate-400\"
                >
                  Cidade
                </label>
                <input
                  id=\"city\"
                  type=\"text\"
                  placeholder=\"Ex: São Paulo\"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className=\"h-8 rounded-full border border-slate-700/60 bg-slate-900/70 px-3 text-xs text-slate-100 outline-none ring-emerald-400/40 transition focus:border-emerald-400 focus:ring-1\"
                />
              </div>
            </div>

            <div className=\"flex items-center justify-between gap-3 text-xs text-slate-400\">
              <label className=\"inline-flex items-center gap-2\">
                <input
                  type=\"checkbox\"
                  checked={futureOnly}
                  onChange={(e) => setFutureOnly(e.target.checked)}
                  className=\"h-3.5 w-3.5 rounded border border-slate-600 bg-slate-900 text-emerald-400 accent-emerald-400\"
                />
                <span>Somente próximos eventos</span>
              </label>

              {summary && (
                <p className=\"hidden text-[0.7rem] text-slate-400 sm:block\">
                  {summary}
                </p>
              )}
            </div>
          </section>

          <section className=\"space-y-3\">
            <header className=\"flex items-baseline justify-between gap-3\">
              <h2 className=\"text-xs font-semibold uppercase tracking-[0.2em] text-slate-300\">
                Próximos eventos
              </h2>
              {summary && (
                <p className=\"text-[0.7rem] text-slate-400 sm:hidden\">{summary}</p>
              )}
            </header>

            {filtered.length === 0 ? (
              <p className=\"rounded-2xl border border-dashed border-slate-700/70 bg-slate-900/40 px-4 py-6 text-center text-xs text-slate-400\">
                Nenhum evento encontrado com os filtros atuais.
                <span className=\"mt-1 block text-[0.7rem] text-slate-500\">
                  Experimente limpar os filtros ou buscar por outro termo.
                </span>
              </p>
            ) : (
              <div className=\"grid gap-3 sm:grid-cols-2 lg:grid-cols-3\">
                {filtered.map((event) => (
                  <article
                    key={event.id}
                    className=\"group flex flex-col gap-2 rounded-2xl border border-slate-800/80 bg-gradient-to-br from-emerald-500/10 via-slate-950 to-slate-950/95 p-3 shadow-[0_16px_40px_rgba(0,0,0,0.85)] transition hover:-translate-y-1 hover:border-emerald-400/50 hover:shadow-[0_24px_60px_rgba(0,0,0,0.95)]\"
                  >
                    <header className=\"flex items-start justify-between gap-2\">
                      <h3 className=\"text-sm font-semibold text-slate-50\">
                        {event.name}
                      </h3>
                      <div className=\"flex flex-col items-end gap-1\">
                        <span className=\"inline-flex items-center rounded-full border border-emerald-400/70 bg-emerald-500/15 px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-emerald-300\">
                          {event.type}
                        </span>
                        <span className=\"inline-flex items-center rounded-full border border-slate-700/80 bg-slate-950/70 px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.16em] text-slate-300\">
                          {formatShortDate(event.date)}
                        </span>
                      </div>
                    </header>

                    <div className=\"mt-1 space-y-1.5 text-[0.7rem] text-slate-300\">
                      <div className=\"flex items-center justify-between gap-2\">
                        <span className=\"truncate text-slate-400\">
                          {event.city} • {event.state}
                        </span>
                        {event.box && (
                          <span className=\"truncate text-right text-slate-200\">
                            {event.box}
                          </span>
                        )}
                      </div>
                      <div className=\"flex items-center justify-between gap-2\">
                        <span className=\"text-slate-500\">Nível</span>
                        <span className=\"text-slate-100\">{event.level}</span>
                      </div>
                    </div>

                    {event.tags && event.tags.length > 0 && (
                      <div className=\"mt-1 flex flex-wrap gap-1.5\">
                        {event.tags.map((tag) => (
                          <span
                            key={tag}
                            className=\"rounded-full border border-slate-700/80 bg-slate-950/70 px-2 py-0.5 text-[0.6rem] text-slate-300\"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <footer className=\"mt-2 flex items-center justify-between gap-2 text-[0.7rem] text-slate-400\">
                      <a
                        href={event.link ?? \"#\"}
                        target=\"_blank\"
                        rel=\"noreferrer\"
                        className=\"inline-flex items-center gap-1 rounded-full border border-transparent bg-emerald-400/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-950 transition group-hover:bg-emerald-300 group-hover:text-slate-950\"
                      >
                        Ver detalhes
                      </a>
                      <span className=\"text-right text-[0.65rem] text-emerald-200/90\">
                        {formatFullDate(event.date)}
                      </span>
                    </footer>
                  </article>
                ))}
              </div>
            )}
          </section>

          <footer className=\"mt-6 border-t border-slate-800/70 pt-3 text-center text-[0.7rem] text-slate-500\">
            CF Agenda — feito para atletas amadores organizarem sua próxima prova,
            competição ou aulão.
          </footer>
        </main>
      </div>
    </div>
  );
}

