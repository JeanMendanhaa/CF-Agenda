# CF-Agenda

Site minimalista, em **dark theme** e **layout baseado em cards**, para consulta de eventos esportivos voltados a atletas amadores (CrossFit, corrida, aulões, funcional, etc.).

O projeto foi pensado para ser **leve**, **responsivo** e fácil de manter, servindo como uma espécie de “hub”/agenda de eventos.

---

## Visão geral

- **Objetivo**: oferecer uma visualização rápida de próximos eventos esportivos para atletas amadores.
- **Público-alvo**: atletas de CrossFit, corrida de rua, treinos funcionais e aulões em geral.
- **Estilo visual**:
  - **Design minimalista**, com foco nas informações essenciais do evento.
  - **Dark theme** por padrão, com opção de alternar para tema claro.
  - **Cards** como elemento central da UI.
- **Responsividade**: otimizado para:
  - Celulares (1 coluna de cards),
  - Tablets (2 colunas),
  - Desktop (3 colunas ou mais, conforme largura).

---

## Estrutura do projeto

Atualmente o repositório possui:

- **Protótipo estático** na raiz (versão inicial em HTML/CSS/JS puro):
  - `index.html` — primeira versão estática do layout.
  - `styles.css` — estilos globais da versão estática.
  - `script.js` — lógica de filtros e eventos (versão estática).
- **Aplicação principal em Next.js** dentro da pasta `web/`:
  - Criada com `create-next-app` (App Router, TypeScript, Tailwind).
  - Utilize essa versão para desenvolvimento e deploy.

Estrutura resumida:

```text
CF-Agenda/
├── index.html           # Protótipo estático (legado)
├── styles.css           # Estilos do protótipo estático
├── script.js            # Lógica do protótipo estático
└── web/                 # App Next.js (principal)
    ├── package.json
    ├── next.config.mjs
    ├── postcss.config.mjs
    ├── tailwind.config.ts (se existir)
    └── src/
        └── app/
            ├── layout.tsx
            ├── page.tsx
            └── globals.css
```

---

## Detalhes de implementação

### Versão Next.js (`web/`)

A versão oficial do site roda em Next.js + Tailwind CSS, na pasta `web/`.

#### `src/app/layout.tsx`

- Layout raiz da aplicação App Router.
- Usa as fontes `Geist` (padrão do template Next.js) e importa `globals.css`.

#### `src/app/globals.css`

- Configura o Tailwind CSS (via `@import "tailwindcss";`).
- Define variáveis de cor para **background** e **foreground**, com foco em dark theme.
- Ajusta `body` para:
  - **Gradiente radial** escuro de fundo,
  - Fonte padrão baseada em `Geist` + system fonts.

#### `src/app/page.tsx`

- Página principal da CF Agenda:
  - Implementada como **Client Component** (`"use client"`).
  - Usa **React + TypeScript** para controlar filtros e renderizar os cards.
- Estrutura:
  - **Header**:
    - Marca “CF” dentro de um quadrado com gradiente (identidade visual),
    - Título “CF Agenda” e subtítulo “Eventos para atletas amadores”.
  - **Bloco de filtros**:
    - Campo de busca (`search`) para nome, cidade, box, nível, tags,
    - Select de modalidade (`category`),
    - Campo de cidade (`city`),
    - Checkbox `futureOnly` para mostrar apenas eventos com data ≥ hoje.
  - **Grid de eventos**:
    - Responsivo com Tailwind:
      - 1 coluna no mobile,
      - 2 colunas em `sm`/`md`,
      - 3 colunas em `lg`.
    - Cards com:
      - Nome do evento,
      - Modalidade e data em “pills”,
      - Cidade/estado e box,
      - Nível (Scaled, RX, iniciante, etc.),
      - Tags (trios, noturna, praia, etc.),
      - Botão “Ver detalhes” (link externo) e data formatada completa.
    - Estado vazio com mensagem amigável quando os filtros não retornam resultados.
- Lógica:
  - `EVENTS`: array tipado com os eventos de exemplo.
  - Funções auxiliares:
    - `formatShortDate` e `formatFullDate` para exibir datas em pt-BR,
    - `isFuture` para validar se a data do evento é ≥ hoje.
  - `useMemo` para:
    - Filtrar a lista com base nos campos,
    - Ordenar por data crescente.

### Protótipo estático (legado)

A primeira versão (antes do Next.js) continua disponível na raiz:

- `index.html`, `styles.css`, `script.js`
- Mantém a mesma ideia de layout em cards e dark theme, porém em HTML/CSS/JS puro.

---

## Como rodar o projeto

Por ser um projeto estático, não há necessidade de servidor backend ou build.

- **Opção 1 (mais simples)**:
  - Clique duas vezes em `index.html` e abra no navegador.
- **Opção 2 (recomendada para desenvolvimento)**:
  - Servir o diretório com um servidor HTTP simples, por exemplo:
    - Extensão “Live Server” no VSCode/Cursor,
    - Ou via `npx serve` (Node) apontando para a pasta do projeto.

---

## Como evoluir o site

Algumas ideias de evolução (mantendo o `README.md` sempre atualizado):

- **Dados dinâmicos**:
  - Consumir uma API ou arquivo JSON externo com a lista de eventos,
  - Adicionar suporte a paginação ou agrupamento por mês.
- **Mais filtros**:
  - Faixa de datas,
  - Nível de dificuldade,
  - Tipo de inscrição (gratuito, pago, beneficente).
- **Experiência do usuário**:
  - Animações sutis ao aplicar filtros,
  - Estado de “carregando” quando os dados vierem de uma API.
- **Múltiplas páginas / seções**:
  - Página com detalhes completos do evento,
  - Seção para boxes/organizadores cadastrarem novos eventos (mesmo que inicialmente só simulado).

Sempre que novas funcionalidades forem implementadas, a recomendação é:

1. Atualizar a seção **“Estrutura do projeto”** com novos arquivos/pastas.
2. Documentar brevemente o que mudou em **“Detalhes de implementação”**.
3. Se relevante, adicionar um item em **“Como evoluir o site”** ou marcar o que já foi entregue.

