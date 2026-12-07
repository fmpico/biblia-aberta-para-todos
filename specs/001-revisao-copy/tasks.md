---

description: "Lista de tarefas da feature 001-revisao-copy"
---

# Tasks: Revisão de copy do site

**Input**: Design documents from `specs/001-revisao-copy/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/interface.md, quickstart.md

**Tests**: a spec pede verificação automática (FR-025) e roteiro manual (FR-026). Cada história
acrescenta a sua regra em `scripts/verificar.js` antes de implementar, e a regra deve falhar até a
implementação terminar.

**Organization**: tarefas agrupadas por história de usuário. Commit ao fim de cada fase
(constituição, Fluxo de desenvolvimento), com mensagem em português.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência pendente)
- **[Story]**: história de usuário (US1 a US5)
- Caminhos relativos à raiz do repositório (estrutura em plan.md)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: ferramenta de verificação que todas as histórias usam

- [X] T001 Criar `scripts/verificar.js` (Node 18+, sem dependências) com: carregamento de `js/mapas-dados.js` num escopo isolado via `new Function` retornando `ROUTES`, `ATLAS`, `MAPS` e `GRUPOS` (se existir); extração da lista de livros da constante `RAW` de `js/biblia.js`; leitura de `data/<livro>.json` sob demanda; registro de regras e relatório no formato de contracts/interface.md C4 (`ok` por regra, `FALHA [regra] detalhe`, código de saída 0/1)
- [X] T002 Rodar `node scripts/verificar.js` sem regras e confirmar saída 0 e tempo < 10 s (SC-010)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: segurança da publicação e remoção de estilos inline, pré-requisito para conferir
qualquer tela com a CSP ativa

**⚠️ CRITICAL**: nenhuma história começa antes desta fase

- [X] T003 Acrescentar a regra `estilos-inline` em `scripts/verificar.js`: falha se `index.html` ou `js/*.js` contiver `style=` que não seja `font-style=` (FR-022a, C4 regra 5); confirmar que falha hoje
- [X] T004 Acrescentar a regra `vercel` em `scripts/verificar.js`: `vercel.json` é JSON válido, a regra `/(.*)` tem os cinco cabeçalhos de segurança e as regras de `/data/(.*)` e `/mapas/(.*)` mantêm o `Cache-Control` (C3); confirmar que falha hoje
- [X] T005 [P] Atualizar `vercel.json` com a regra `source: "/(.*)"` e os cabeçalhos de research.md D2, mantendo as regras de cache existentes (FR-022, FR-023)
- [X] T006 [P] Criar em `css/estilo.css` as classes que substituem os estilos inline (título grande da lista de livros, subtítulos de seção com margem, `.small` com margem do capítulo e da pesquisa, grupo de botões de navegação do capítulo, parágrafo do botão "Ler o capítulo inteiro", parágrafos do rodapé, títulos de seção da página de mapas) (research.md D1)
- [X] T007 Trocar os 9 atributos `style=` de `js/biblia.js` pelas classes de T006; na barra de progresso (`meter`), emitir `data-p="<porcentagem>"` e, depois de cada `innerHTML` que contém barras, aplicar `el.style.width` via uma função `aplicarBarras(raiz)` (research.md D1)
- [X] T008 Trocar os 2 atributos `style=` de `js/mapas.js` e os 2 de `index.html` pelas classes de T006
- [X] T009 Rodar `node scripts/verificar.js` (regras `estilos-inline` e `vercel` com `ok`) e abrir capa, um livro, um capítulo e a página de mapas em `python3 -m http.server 8000` para conferir que o visual não mudou; commit da fase

**Checkpoint**: publicação segura e sem estilos inline; histórias podem começar

---

## Phase 3: User Story 1 - Primeira visita entende o site e escolhe por onde começar (Priority: P1) 🎯 MVP

**Goal**: capa com título, subtítulo, três caminhos e os números do site para quem nunca leu

**Independent Test**: janela anônima, capa: conferir textos de FR-001 a FR-003 e os três destinos (quickstart.md itens 1 e 2)

### Implementation for User Story 1

- [X] T010 [US1] Reescrever a capa em `index.html`: `h1` e parágrafo com os textos de FR-001; contêiner `#heroCta` para os botões e o link; contêiner `#heroStats` no lugar do bloco `.stat` atual (sem números fixos)
- [X] T011 [P] [US1] Estilizar em `css/estilo.css` o botão principal, o botão secundário "Explorar os mapas", o link menor "Primeira vez?…" e a linha de números, nos temas claro e escuro, com área de toque ≥ 44 px e sem rolagem horizontal em 360 px
- [X] T012 [US1] Em `js/biblia.js`, criar `capa()` chamada por `route()` quando o hash é `sumario`, substituindo o bloco atual de `stDone`/`stPct`/`contBox`: no estado sem capítulos lidos e sem último aberto válido (data-model.md, estados da capa), renderizar "Começar a ler" (`#genesis-1`), "Primeira vez? Comece pelo Evangelho de João" (`#joao-1`), "Explorar os mapas" (`#mapas`) e "66 livros · 1.189 capítulos · 11 mapas interativos" calculados de `BOOKS.length`, `TOTAL` e `Object.keys(ROUTES).length` com separador de milhar pt-BR (FR-002, FR-003)
- [X] T013 [US1] Conferir quickstart.md itens 1 e 2 em computador e 360 px, console sem erros; commit da fase

**Checkpoint**: capa do novo visitante pronta e testável sozinha

---

## Phase 4: User Story 2 - Leitor que volta retoma de onde parou (Priority: P1)

**Goal**: resumo do progresso, botão "Continuar" com a regra decidida e botão "Li este capítulo"

**Independent Test**: quickstart.md itens 3, 4 e 5

### Implementation for User Story 2

- [X] T014 [US2] Em `js/biblia.js`, validar o progresso ao carregar: descartar de `done` os itens que não correspondem a livro e capítulo existentes e ignorar `last` inválido (data-model.md, Progresso de leitura `biblia-lidos` e `biblia-ultimo`, regra "Validação ao ler")
- [X] T015 [US2] Em `js/biblia.js`, criar `destinoContinuar()` que aplica a regra de data-model.md (Progresso de leitura, "Destino de Continuar"): último aberto; se lido, o seguinte na ordem de `BOOKS`; Apocalipse 22 lido → primeiro não lido; tudo lido → `null`
- [X] T016 [US2] Estender `capa()` em `js/biblia.js` com os demais estados de data-model.md (tabela "Estados da capa", incluindo quais botões aparecem em cada estado): "Você já leu N capítulo(s) (P% da Bíblia)" com singular/plural e "menos de 1%" (regra "Porcentagem"), botão principal "Continuar: <Livro> <cap>" escapado com `esc`, "Explorar os mapas" como secundário, e "Você leu a Bíblia inteira! Que tal começar de novo?" com link para Gênesis 1 quando tudo foi lido (FR-004, FR-024)
- [X] T017 [US2] Em `read()` de `js/biblia.js`, trocar o botão por "Li este capítulo" / "✓ Lido" com `aria-pressed` refletindo o estado (data-model.md, Botão de capítulo lido) (FR-007)
- [X] T018 [US2] Em `js/biblia.js`, trocar "concluído(s)" por "lido(s)" na página do livro (contador e `aria-label` dos capítulos: "Capítulo N, lido") e manter "N lidos" na lista de livros (FR-008, contracts/interface.md C2)
- [X] T019 [US2] Conferir quickstart.md itens 3, 4 e 5, mais os casos de borda: só capítulos abertos sem marcar; `localStorage` com `biblia-ultimo` adulterado para `<img src=x onerror=alert(1)>` (deve ser ignorado e nada executado); commit da fase

**Checkpoint**: capa completa para novos e antigos leitores

---

## Phase 5: User Story 3 - Navegação e pesquisa com nomes claros e consistentes (Priority: P2)

**Goal**: "Livros", "← Todos os livros", pesquisa com sugestão e rodapé de uma linha

**Independent Test**: quickstart.md itens 6 a 11

### Tests for User Story 3

- [X] T020 [US3] Acrescentar a regra `textos-antigos` em `scripts/verificar.js` com a lista de textos substituídos que não podem aparecer em `index.html` e `js/*.js`: "Sumário geral", ">Sumário<", "Marcar capítulo como concluído", "Capítulo concluído", "Pesquisar: João 3:16", "Não reconheci o livro", "Começar por Gênesis 1", "Continuar a leitura", "A Palavra em linguagem de hoje", "capítulos concluídos", "Rota interativa", "Rotas interativas", "Siga as rotas passo a passo" (C4 regra 4); confirmar que falha hoje

### Implementation for User Story 3

- [X] T021 [P] [US3] Em `index.html`: menu "Livros" (mantendo `href="#sumario"`), placeholder "Busque um versículo: Jo 3:16, Sl 23…" e `aria-label` equivalente no campo de pesquisa (FR-005, FR-009)
- [X] T022 [P] [US3] Em `index.html`, trocar o rodapé por uma linha com "Texto: Nova Bíblia Viva (Biblica, CC BY-SA 4.0) · Mapas: Shepherd (1923) e mapas próprios ·" seguida de `<details><summary>Créditos completos</summary>…</details>` contendo o crédito integral atual da ONBV (copyright, licença com link, marca registrada, "Usado com permissão", fonte eBible.org, conversão sem alteração), o crédito de Shepherd e da Perry-Castañeda Library e a frase sobre o progresso salvo no navegador (FR-012, FR-013, research.md D7)
- [X] T023 [P] [US3] Estilizar em `css/estilo.css` o rodapé de uma linha, o `<details>` aberto e fechado (foco visível) e a sugestão de pesquisa, nos dois temas e em 360 px
- [X] T024 [US3] Em `js/biblia.js`: título da lista de livros "Todos os livros" e todos os links de volta "← Todos os livros" (página do livro e capítulo) (FR-006, C2)
- [X] T025 [P] [US3] Em `js/mapas.js`: links de volta "← Todos os livros" na página de mapas, nas rotas e no atlas (FR-006)
- [X] T026 [US3] Em `search()` de `js/biblia.js`: mensagem "Não encontrei o livro "<texto>"." com exemplos; função `sugerirLivro(texto)` por distância de edição conforme research.md D4 (≤ 2, ≤ 1 até 4 letras, empate sem sugestão); quando houver, link "Você quis dizer <Livro>?" para `#<livro>-<cap>` (capítulo válido) ou `#<livro>`, com `data-close`; todo texto do leitor passa por `esc` (FR-010, FR-011, FR-024)
- [X] T027 [US3] Em `search()` de `js/biblia.js`, reescrever o erro de capítulo para "<Livro> tem N capítulos. Tente um número de 1 a N." (C2)
- [X] T028 [US3] Rodar `node scripts/verificar.js` (regra `textos-antigos` ainda pode falhar só pelos textos de mapas, tratados na US4) e conferir quickstart.md itens 6 a 11, incluindo SC-009; commit da fase

**Checkpoint**: nomes consistentes e pesquisa que ajuda a corrigir

---

## Phase 6: User Story 4 - Mapas na ordem da história, com introduções que contam a história (Priority: P2)

**Goal**: página de mapas em grupos históricos, etiquetas novas, cinco introduções e legendas com os avisos

**Independent Test**: quickstart.md itens 12, 13, 14 e 15

### Tests for User Story 4

- [X] T029 [US4] Acrescentar a regra `grupos` em `scripts/verificar.js`: `GRUPOS` existe, segue a ordem e os nomes de FR-015 e cobre cada id de `ROUTES` exatamente uma vez; `MAPS` segue essa ordem e termina com os itens de `ATLAS` (data-model.md, Grupo de mapas `GRUPOS`) (C4 regra 2); confirmar que falha hoje

### Implementation for User Story 4

- [X] T030 [US4] Em `js/mapas-dados.js`, criar `GRUPOS` conforme research.md D5 antes de `MAPS` e reordenar `MAPS` por `GRUPOS` seguido de `ATLAS` (data-model.md, Grupo de mapas `GRUPOS`)
- [X] T031 [US4] Em `js/mapas-dados.js`, substituir `intro` de `mapa-exodo`, `mapa-abraao`, `mapa-davi`, `mapa-tribos` e `mapa-jerusalem` pelos textos de FR-016 (data-model.md, Rota `intro`)
- [X] T032 [US4] Em `js/mapas-dados.js`, ajustar `legend` (data-model.md, Rota `legend`): criar em `mapa-exodo` ("A maioria dos acampamentos não tem localização confirmada; a linha mostra uma rota possível, não estradas exatas.") e em `mapa-abraao` ("A linha segue o caminho mais provável pelos vales dos rios, não estradas exatas."); acrescentar "Fronteiras aproximadas." em `mapa-tribos` e `mapa-davi`; conferir que `mapa-jerusalem` mantém o aviso de Bezeta (FR-017)
- [X] T033 [US4] Em `maps()` de `js/mapas.js`: subtítulo de FR-014, um bloco com título por grupo de `GRUPOS` e o bloco final "Atlas histórico"; em `mapCard()`, etiquetas "Passo a passo" / "Atlas histórico" (FR-014, FR-015)
- [X] T034 [US4] Em `routeView()` de `js/mapas.js`, mostrar sempre a chave padrão de marcadores nas rotas com percurso e, quando houver `legend`, o texto ao lado (research.md D6)
- [X] T035 [P] [US4] Estilizar em `css/estilo.css` os títulos de grupo da página de mapas e a legenda com chave + texto, em 360 px
- [X] T036 [US4] Conferir que a página de cada livro (`book()` em `js/biblia.js`) lista os mapas na ordem de `MAPS` (Atos: Paulo 1, 2, 3, Roma); rodar `node scripts/verificar.js` (`grupos` e `textos-antigos` com `ok`) e quickstart.md itens 12 a 15; commit da fase

**Checkpoint**: mapas organizados pela história; avisos preservados

---

## Phase 7: User Story 5 - Títulos dos passos contam o que aconteceu (Priority: P3)

**Goal**: 51 títulos de passo novos

**Independent Test**: percorrer as rotas afetadas comparando com FR-018 e FR-019; regra `titulos` com `ok`

### Tests for User Story 5

- [X] T037 [US5] Acrescentar a regra `titulos` em `scripts/verificar.js`: fora de `mapa-jerusalem`, nenhum `S[i][1]` igual ao nome do lugar `P[S[i][0]][0]`, comparando sem acentos, sem maiúsculas e sem artigo inicial ("O", "A", "Os", "As") (data-model.md, Rota `S[i][1]`) (C4 regra 1); e a regra `titulos-esperados` com a tabela (rota, lugar, título novo) de FR-018 e FR-019, conferindo cada um dos 51 títulos (C4 regra 7); confirmar que as duas falham hoje
- [X] T038 [P] [US5] Acrescentar a regra `versiculos` em `scripts/verificar.js`: para cada passo, livro, capítulo e versículos de `S[i][3]` existem em `data/` (data-model.md, Rota `S[i][3]`) (C4 regra 3); deve passar já hoje

### Implementation for User Story 5

- [X] T039 [US5] Em `js/mapas-dados.js`, trocar os títulos de `mapa-paulo`, `mapa-paulo-2`, `mapa-paulo-3` e `mapa-roma` conforme FR-018 e, em `mapa-roma`, "Bons Portos" e "A tempestade" conforme FR-019 (data-model.md, Rota `S[i][1]`)
- [X] T040 [US5] Em `js/mapas-dados.js`, trocar os títulos de `mapa-mundo-at` e `mapa-davi` conforme FR-018 e FR-019 (data-model.md, Rota `S[i][1]`)
- [X] T041 [US5] Em `js/mapas-dados.js`, trocar os títulos de `mapa-jesus` (Zaqueu, Lázaro) e de `mapa-exodo` ("O mar se abre") conforme FR-018 e FR-019 (data-model.md, Rota `S[i][1]`)
- [X] T042 [US5] Em `js/mapas-dados.js`, trocar os 14 títulos de `mapa-tribos` conforme FR-018 (data-model.md, Rota `S[i][1]`)
- [X] T043 [US5] Rodar `node scripts/verificar.js` (`titulos` e `versiculos` com `ok`) e percorrer no navegador os passos de Paulo 1, Roma e Tribos; commit da fase

**Checkpoint**: todas as histórias funcionando

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: documentação, validação final e publicação

- [X] T044 [P] Atualizar `CLAUDE.md`: seção 3.5 com `GRUPOS` (como incluir uma rota nova num grupo) e o novo comportamento de `legend`; seção 3.6 com `node scripts/verificar.js`; seção 3.7 com os cabeçalhos de segurança; seção 6 marcando o item 1 como feito
- [X] T045 Rodar `node scripts/verificar.js` com todas as regras `ok` em < 10 s (SC-010) e percorrer quickstart.md seção 2 inteira (itens 1 a 18, incluindo teclado, contraste e links diretos) em computador e 360 px, temas claro e escuro, console sem erros (SC-001 a SC-009, constituição Princípio V); revisar os textos sem tabela na spec (erro de capítulo, parabéns, rótulos) contra o guia de voz (FR-020); commit
- [X] T046 Publicar no GitHub (exige login do responsável): criar o repositório, enviar a `master` local como `main` e enviar a branch `001-revisao-copy`
- [X] T047 Importar o repositório na Vercel (exige login do responsável; Framework "Other", sem build, saída na raiz) e obter a URL da prévia da branch `001-revisao-copy`
- [ ] T048 Conferir a prévia conforme quickstart.md seção 3: cabeçalhos com `curl -sI` na página inicial, em `data/joao.json` e em `mapas/palestina-mini.jpg` (SC-011) e itens 1, 3, 12 e 13 no navegador sem bloqueios da CSP (FR-027)
- [ ] T049 Juntar `001-revisao-copy` na `main` (pull request ou merge, com aprovação do responsável)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Fase 1)**: sem dependências
- **Foundational (Fase 2)**: depende da Fase 1; bloqueia todas as histórias
- **US1 (Fase 3)** e **US2 (Fase 4)**: US2 estende `capa()` criada na US1, então vem depois dela
- **US3 (Fase 5)**, **US4 (Fase 6)**, **US5 (Fase 7)**: dependem só da Fase 2; podem seguir em qualquer ordem, mas a regra `textos-antigos` (T020) só fica toda `ok` depois da US4
- **Polish (Fase 8)**: depende das histórias desejadas; T046 → T047 → T048 → T049 em sequência

### Within Each User Story

- Regra de verificação primeiro (deve falhar), depois a implementação, depois a conferência e o commit
- Tarefas no mesmo arquivo são sequenciais (`js/biblia.js`, `js/mapas-dados.js`)

### Parallel Opportunities

- Fase 2: T005 e T006 (arquivos diferentes); T007 e T008 depois de T006
- US1: T011 (CSS) em paralelo com T010/T012
- US3: T021, T022, T023 e T025 em paralelo; T024, T026 e T027 em sequência (`js/biblia.js`)
- US4: T035 (CSS) em paralelo com T030 a T034
- US5: T038 em paralelo com T037 depois de T001
- Entre histórias: US3, US4 e US5 mexem em arquivos em boa parte diferentes e podem andar em paralelo depois da Fase 2

---

## Parallel Example: User Story 3

```bash
Task: "T021 Menu e campo de pesquisa em index.html"
Task: "T022 Rodapé de uma linha com <details> em index.html"   # mesmo arquivo de T021: fazer em sequência se for uma só pessoa
Task: "T023 Estilos do rodapé e da sugestão em css/estilo.css"
Task: "T025 Links de volta em js/mapas.js"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Fase 1 e Fase 2 (verificação, segurança, estilos inline)
2. Fase 3 (US1): capa do novo visitante
3. **Parar e validar** com quickstart.md itens 1 e 2

### Incremental Delivery

1. Setup + Foundational → publicação segura
2. US1 + US2 → capa completa (P1)
3. US3 → navegação e pesquisa (P2)
4. US4 → mapas em grupos (P2)
5. US5 → títulos dos passos (P3)
6. Polish → documentação, validação final, prévia na Vercel, merge na `main`

---

## Notes

- [P] = arquivos diferentes, sem dependência pendente
- Commit ao fim de cada fase, em português, com a linha de coautoria
- O texto de `data/` nunca é alterado (constituição, Princípio III)
- T046 a T049 exigem login e aprovação do responsável
