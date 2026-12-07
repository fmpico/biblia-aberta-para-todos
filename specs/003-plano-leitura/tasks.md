---

description: "Lista de tarefas da feature 003-plano-leitura"
---

# Tasks: Plano de leitura

**Input**: Design documents from `specs/003-plano-leitura/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/interface.md, quickstart.md

**Tests**: a spec pede conferência automática dos planos (SC-003, SC-008): a regra `planos` do
`scripts/verificar.js` é escrita antes do código e deve falhar primeiro. O resto é validado pelo
roteiro do [quickstart.md](quickstart.md) no navegador.

**Organization**: tarefas agrupadas por história; commit ao fim de cada fase.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência pendente)
- **[Story]**: história da spec (US1 a US4)

## Path Conventions

Site estático na raiz: `index.html`, `js/`, `css/`, `scripts/`, `ler/` (gerado).

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: arquivo novo carregado na ordem certa, sem mudança visível.

- [X] T001 Criar `js/planos.js` vazio com o cabeçalho de comentário do projeto e carregá-lo em `index.html` depois de `js/biblia.js` e antes de `js/mapas-dados.js` (plan.md, Structure Decision); conferir no navegador que capa, leitura e mapas continuam iguais e o console está limpo

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: dados dos planos, cálculo dos dias, andamento guardado e cabeçalho. Bloqueia todas as histórias.

- [X] T002 Acrescentar a regra `planos` em `scripts/verificar.js` (research.md D9): avaliar `js/texto.js` + `js/planos.js` num escopo isolado e conferir, para cada plano, cobertura exata e ordenada das trilhas sem repetição, número de dias, nenhum dia vazio, diferença ≤ 2 entre o maior e o menor dia, Malaquias 4 e Apocalipse 22 no dia 365 de "A Bíblia em um ano", `Plano.id` sem dígito no fim (data-model.md `Plano.id`) e o link `/#planos` no cabeçalho de `index.html`; rodar e confirmar que falha
- [X] T003 Em `js/planos.js`, definir `PLANOS` com os três planos (data-model.md `Plano.id`, `Plano.t`, `Plano.frase`, `Plano.dias`, `Plano.trilhas`; textos de contracts/interface.md C2) e `diasDoPlano(plano)` com a repartição por arredondamento (research.md D2), com cache por plano; sem tocar no DOM ao carregar
- [X] T004 Em `js/planos.js`, implementar o andamento: ler `localStorage['biblia-plano']` com validação de `PlanoEmAndamento.v`, `PlanoEmAndamento.id`, `PlanoEmAndamento.inicio` e `PlanoEmAndamento.lidos` (data-model.md; inválido descarta tudo, item fora do plano é ignorado, data futura vira hoje), gravar com `try/catch` como `save()`, e as funções derivadas dia atual, dia do calendário (datas locais via `Date.UTC`, research.md D4), porcentagem e leitura de hoje (data-model.md, Derivados exibidos)
- [X] T005 Trocar a `nav` de `index.html` para `Livros · Planos · Mapas` (contracts/interface.md C4); em `js/biblia.js`, marcar `aria-current` em "Planos" para `#planos` e `#plano-…`
- [X] T006 Rodar `node scripts/gerar-paginas.js` e `node scripts/verificar.js`: regras `paginas` e `planos` ok; conferir em 360 px que o cabeçalho cabe sem rolagem lateral no leitor e numa página `/ler/`

**Checkpoint**: planos calculados e conferidos; cabeçalho novo em todo o site.

---

## Phase 3: User Story 1 - Escolher um plano e ler a leitura do dia (Priority: P1) 🎯 MVP

**Goal**: página de planos, começar um plano, leitura de hoje e marcação pelo leitor.

**Independent Test**: sem dados, abrir `#planos`, começar "A Bíblia em um ano", abrir Gênesis 1 pela leitura de hoje, marcar "Li este capítulo" e voltar: o capítulo aparece lido no plano (quickstart itens 3 a 7).

- [X] T007 [US1] Em `js/biblia.js`, fazer `route()` e `tituloTela()` reconhecerem `#planos`, `#plano-<id>` e `#plano-<id>-dia-<n>` antes da regra `<livro>-<cap>`, com os títulos e os desvios de contracts/interface.md C1 (dia fora do intervalo → página do plano; plano inexistente → lista)
- [X] T008 [US1] Em `js/planos.js`, tela `#planos`: título, subtítulo e um cartão por plano com nome, frase, dias, média por dia e "Começar este plano" (contracts/interface.md C2); começar grava `PlanoEmAndamento` (data-model.md `PlanoEmAndamento.inicio` = hoje, `lidos` vazio) e abre `#plano-<id>`
- [X] T009 [US1] Em `js/planos.js`, tela `#plano-<id>` (parte mínima): nome, "Dia N de T", a leitura de hoje com cada capítulo lido ou não (✓ e texto oculto "lido") e link para o leitor, e "Ler a leitura de hoje"; dia concluído mostra "Leitura do dia concluída!" e "Ler o dia <n+1>" (contracts/interface.md C2); plano concluído mostra a mensagem de C2
- [X] T010 [US1] Em `read()` de `js/biblia.js`, quando o capítulo pertence ao plano em andamento, o botão mostra e alterna o estado do plano: marcar acrescenta em `PlanoEmAndamento.lidos` e em `done`, desmarcar tira dos dois (research.md D6; spec FR-006); fora do plano, comportamento atual
- [X] T011 [US1] Em `read()` de `js/biblia.js`, quando o capítulo é do plano em andamento, mostrar nas ações "Próximo do dia <n>: <livro cap>" ou "Voltar ao plano", calculado pelo dia do capítulo e não pelo dia atual (FR-010; data-model.md, Próximo do dia), atualizado depois de marcar
- [X] T012 [P] [US1] Em `css/estilo.css`, estilos de cartões de plano, lista de capítulos do dia e mensagens, claro e escuro, alvos de 44 px, sem estilos inline
- [X] T013 [US1] Conferir no navegador os itens 3 a 7 do quickstart em 1280 e 360 px, temas claro e escuro, console limpo; commit da fase

**Checkpoint**: um plano pode ser escolhido e lido de ponta a ponta.

---

## Phase 4: User Story 2 - Ver a leitura de hoje logo na capa (Priority: P1)

**Goal**: a capa leva à leitura de hoje em 1 toque.

**Independent Test**: com um plano começado, abrir a capa: bloco "Leitura de hoje" e os botões corretos (quickstart itens 1 e 8).

- [X] T014 [US2] Em `capa()` de `js/biblia.js` (com a montagem do bloco em `js/planos.js`), com plano em andamento: bloco "Leitura de hoje · <nome>", "Dia N de T", capítulos do dia e, no `.cta`, "Ler a leitura de hoje" e "Continuar: <livro cap>" com a mesma classe; só o primeiro quando apontam para o mesmo capítulo (research.md D7; FR-008)
- [X] T015 [US2] Sem plano, acrescentar à capa o link "Conheça os planos de leitura" (FR-009); com plano concluído, parabéns e convite para outro plano
- [X] T016 [P] [US2] Em `css/estilo.css`, estilos do bloco "Leitura de hoje" sobre o fundo azul da capa, com contraste AA e quebra correta em 360 px
- [X] T017 [US2] Conferir os itens 1 e 8 do quickstart (1280 e 360 px, dois temas); commit da fase

**Checkpoint**: a capa mostra o plano.

---

## Phase 5: User Story 3 - Acompanhar o andamento do plano (Priority: P2)

**Goal**: porcentagem, dias, dia avulso e linha do calendário.

**Independent Test**: com alguns dias concluídos, a página do plano mostra números corretos; um dia futuro abre e pode ser lido (quickstart itens 9 e 10).

- [ ] T018 [US3] Completar a página `#plano-<id>` em `js/planos.js`: "<p>% concluído", "Faltam <k> dias" e a linha "Pelo calendário, você estaria no dia <c>. Siga no seu ritmo." só quando dia do calendário > dia atual e o plano não está concluído (research.md D4; FR-004, FR-011)
- [ ] T019 [US3] Em `js/planos.js`, "Ver todos os dias": lista de todos os dias com concluídos destacados (marca e texto, não só cor) e a tela `#plano-<id>-dia-<n>` com os capítulos do dia e links para o leitor
- [ ] T020 [P] [US3] Em `css/estilo.css`, estilos da lista de dias (grade que quebra em 360 px) e da linha do calendário
- [ ] T021 [US3] Conferir os itens 9, 10 e 15 do quickstart; commit da fase

**Checkpoint**: andamento completo.

---

## Phase 6: User Story 4 - Trocar, deixar ou recomeçar o plano (Priority: P3)

**Goal**: deixar, recomeçar e trocar com confirmação, sem perder capítulos lidos.

**Independent Test**: com um plano em andamento, deixar e começar outro; capítulos lidos do site intactos (quickstart itens 11 a 13).

- [ ] T022 [US4] Em `js/planos.js`, painel de confirmação na página (research.md D10): texto, "Sim, …" e "Cancelar", foco movido para o painel e devolvido ao fechar, `Esc` cancela; textos de contracts/interface.md C2
- [ ] T023 [US4] Botões "Recomeçar" (zera `PlanoEmAndamento.lidos` e põe `PlanoEmAndamento.inicio` = hoje, data-model.md) e "Deixar este plano" (apaga `biblia-plano`) na página do plano; "Começar este plano" com outro em andamento pede confirmação (FR-012, FR-013); nenhum caminho altera `biblia-lidos`
- [ ] T024 [P] [US4] Em `css/estilo.css`, estilos do painel de confirmação nos dois temas
- [ ] T025 [US4] Conferir os itens 11 a 14 do quickstart (inclui dados inválidos); commit da fase

**Checkpoint**: todas as histórias funcionando.

---

## Phase 7: Polish & Cross-Cutting Concerns

- [ ] T026 [P] Atualizar `CLAUDE.md`: `js/planos.js` na estrutura e na ordem dos scripts, rotas `#planos`/`#plano-…` em 3.3, chave `biblia-plano` em 3.1/7, regra `planos` em 3.6, item 5 da seção 6 concluído
- [ ] T027 Rodar `node scripts/gerar-paginas.js` e `node scripts/verificar.js` (todas as regras, < 10 s) e o roteiro completo do quickstart seção 2 (itens 1 a 17), incluindo acessibilidade (item 16) e revisão dos textos pelo guia de voz 5.4; commit
- [ ] T028 Enviar a branch e abrir o PR para a `main`
- [ ] T029 Conferir a prévia da Vercel (quickstart seção 3) com o console aberto; marcar no PR
- [ ] T030 Com aprovação do responsável, fazer o merge na `main` e conferir a produção

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (1)** → **Foundational (2)** → histórias → **Polish (7)**.
- T002 antes de T003 (a regra falha primeiro); T005 antes de T006.

### User Story Dependencies

- **US1 (P1)**: depende só da fase 2.
- **US2 (P1)**: depende da fase 2; usa as funções de leitura de hoje de T004 e é testável sem US1 começando o plano pelo `localStorage`, mas na prática vem depois de US1.
- **US3 (P2)**: depende da página do plano de T009.
- **US4 (P3)**: depende da página do plano de T009.

### Within Each User Story

- `js/biblia.js` e `js/planos.js` são editados em sequência; só as tarefas de CSS são [P].

### Parallel Opportunities

- T012, T016, T020 e T024 (CSS) podem ser feitas junto com a lógica da mesma fase.
- T026 (CLAUDE.md) pode correr junto com T027.

---

## Parallel Example: User Story 1

```bash
Task: "T010 botão do leitor seguindo o plano em js/biblia.js"
Task: "T012 estilos dos cartões e da lista do dia em css/estilo.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Fases 1 e 2 (planos conferidos, cabeçalho novo).
2. Fase 3: escolher e ler um plano.
3. **Parar e validar** com o quickstart (itens 3 a 7).

### Incremental Delivery

1. US1 → US2 (capa) → US3 (andamento) → US4 (trocar e recomeçar), com commit e conferência no navegador ao fim de cada fase.
2. Prévia na Vercel e merge só com aprovação.

---

## Notes

- Nenhum `style=`, `<style>`, `on*=` ou `<script>` inline; confirmação sem `confirm()`.
- Nunca editar `ler/` à mão: só pelo gerador.
- Deixar, trocar ou recomeçar nunca altera `biblia-lidos`.
