---

description: "Lista de tarefas da feature 005-busca-palavra"
---

# Tasks: Busca por palavra

**Input**: Design documents from `specs/005-busca-palavra/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/interface.md, quickstart.md

**Tests**: a spec pede conferência automática da correspondência (SC-003) e da fidelidade ao texto
(FR-006): a regra `busca` do `scripts/verificar.js` é escrita antes do motor e deve falhar primeiro.
O resto é validado pelo roteiro do [quickstart.md](quickstart.md) no navegador.

**Organization**: tarefas agrupadas por história; commit ao fim de cada fase.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência pendente)
- **[Story]**: história da spec (US1 a US3)

## Path Conventions

Site estático na raiz: `index.html`, `js/`, `css/`, `scripts/`, `ler/` (gerado).

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: arquivo novo carregado na ordem certa, sem mudança visível.

- [X] T001 Criar `js/busca.js` com o cabeçalho de comentário do projeto e carregá-lo em `index.html` depois de `js/planos.js` e antes de `js/mapas-dados.js` (plan.md, Structure Decision); rodar `node scripts/verificar.js` e conferir no navegador que capa, leitura, pesquisa por referência e mapas continuam iguais, com o console limpo

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: motor da busca (funções puras) e sua verificação. Bloqueia todas as histórias.

- [X] T002 Escrever a regra `busca` em `scripts/verificar.js`, carregando `js/texto.js` e `js/busca.js` no Node, com os itens de research.md R9 (10 termos contra contagem independente; acento, maiúsculas e asterisco; expressão entre aspas; destaque que devolve o texto original; palavras comuns e termos curtos recusados, sem descartar "pôr", "dá" e "é"; ida e volta do endereço, inclusive com `~` no termo); confirmar que ela falha porque as funções ainda não existem
- [X] T003 Implementar em `js/busca.js` as funções puras do contrato (contracts/interface.md, "Funções de js/busca.js"): `normalizarBusca` (data-model.md `Texto preparado.vs[i].s`: mesmo comprimento do original, research R3), `lerConsulta` (data-model.md `Termo.palavras`, `Termo.prefixos`, `Termo.expressoes`, `Termo.valida`; lista de palavras comuns de research R4), `versiculoAtende`, `faixasDe` (data-model.md `Resultado.faixas`) e `destacar` (U+E000/U+E001)
- [X] T004 Implementar em `js/busca.js` `hashDaBusca(termo, filtro)` e `lerHashDaBusca(h)` (data-model.md `Endereço`, `Filtro`; research R5, com `~` do termo codificado como `%7E`) e confirmar `node scripts/verificar.js` com "Tudo certo" (15 regras); commit da fase

**Checkpoint**: motor conferido contra o texto, sem nenhuma tela nova ainda.

---

## Phase 3: User Story 1 - Encontrar os versículos que têm uma palavra (Priority: P1) 🎯 MVP

**Goal**: a tela `#busca-<termo>` com progresso, total e lista destacada; resultado abre o capítulo no versículo.

**Independent Test**: digitar "misericórdia"; ver total, versículos com destaque e abrir um resultado no versículo certo.

- [X] T005 [US1] Em `js/busca.js`, preparar o texto (data-model.md `Texto preparado.livros`, `Texto preparado.vs`, estados `vazio`/`carregando`/`pronto`/`falhou`): baixar os 66 livros com `loadBook` (até 6 em paralelo, research R1), montar `vs` em blocos cedendo a vez à tela (research R2) e informar o progresso; falha com "Tentar de novo" que reaproveita os livros recebidos
- [X] T006 [US1] Em `js/busca.js`, criar a tela `telaBusca(h)`: título com foco, linha de estado `aria-live`, lista com referência (link `#<livro>-<cap>.<v>`) e versículo inteiro via `vtext` com o destaque trocado por `<mark>`, 50 por vez com "Mostrar mais (restam N)", dica de aspas e asterisco, e as mensagens de nenhum resultado, termo comum/curto e falha (contracts/interface.md, Tela de resultados e Mensagens; data-model.md `Resultado.itens`, `Página da lista`)
- [X] T007 [US1] Em `js/biblia.js`, no `route()`, tratar `busca-…` antes do padrão de capítulo chamando `telaBusca`, e `#<livro>-<cap>.<v>` abrindo o capítulo, rolando até `#v<n>` e aplicando a classe de destaque (research R6); em `tituloTela`, o título "“<termo>” · Busca · Bíblia Aberta para Todos"
- [X] T008 [P] [US1] Em `css/estilo.css`, seção "Busca por palavra (feature 005)": lista de resultados, `<mark>` com contraste AA nos dois temas, linha de estado, "Mostrar mais" e o versículo em evidência no leitor (sem estilo inline)
- [X] T009 [US1] Conferir quickstart.md seção 2 (360 e 1280 px, claro e escuro, cache limpo, tempos da primeira e da segunda busca), seção 5 (casos de borda) e que, depois de recarregar a página, uma nova busca usa os livros do cache do navegador (FR-008); reler mensagens e botões contra o guia de voz 5.4; commit da fase (local: tudo conferido; o cache entre visitas e o tempo em 4G dependem da compressão e do cache da Vercel e são medidos na prévia, T020)

**Checkpoint**: a busca funciona por endereço; MVP entregue mesmo antes da integração com o campo.

---

## Phase 4: User Story 2 - Continuar pesquisando referências como antes (Priority: P1)

**Goal**: o mesmo campo decide entre referência e palavra.

**Independent Test**: os cinco formatos atuais dão o mesmo painel; "Atos" oferece "Buscar no texto"; "amor" abre a busca.

- [X] T010 [US2] Em `js/biblia.js`, `search(q)`: livro não reconhecido vai para `location.hash = hashDaBusca(q)` em vez da mensagem "Não encontrei o livro"; só nome de livro mostra o painel atual com o botão "Buscar “<termo>” no texto" (contracts/interface.md, Decisão da pesquisa; research R7)
- [X] T011 [US2] Em `js/busca.js`, na tela vazia, mostrar "Você quis dizer <livro>?" quando `sugerirLivro` encontrar um livro parecido (research R7), reaproveitando o botão `.sug` tratado em `js/iniciar.js`
- [X] T012 [US2] Em `index.html`, trocar o placeholder e o rótulo acessível do campo de pesquisa (research R8; contracts/interface.md, Campo de pesquisa); rodar `node scripts/gerar-paginas.js` para levar o cabeçalho a `ler/` e `404.html`
- [X] T013 [US2] Conferir quickstart.md seção 3 (formatos de referência, "Atos", "joa", pesquisa a partir de `/ler/joao/3/`) e `node scripts/verificar.js` ("Tudo certo"); reler o botão "Buscar no texto" e a sugestão contra o guia de voz 5.4; commit da fase

**Checkpoint**: os dois P1 completos.

---

## Phase 5: User Story 3 - Refinar e compartilhar a busca (Priority: P2)

**Goal**: filtro por Testamento, contagem por livro e endereço com o filtro.

**Independent Test**: "amor" → Novo Testamento → 1 João; o endereço aberto em outra aba repete a tela.

- [X] T014 [US3] Em `js/busca.js`, calcular `porLivro`, `totalAT` e `totalNT` (data-model.md `Resultado.porLivro`, `Resultado.totalAT`, `Resultado.totalNT`) e desenhar os botões "Toda a Bíblia / Antigo Testamento / Novo Testamento" com totais e `aria-pressed`, e abaixo a contagem por livro do Testamento escolhido, com "Todos os livros" para voltar (contracts/interface.md, item 4; data-model.md `Filtro`)
- [X] T015 [US3] Ao escolher um filtro, atualizar o endereço para `#busca-<termo>~<filtro>` sem refazer a busca nem baixar nada, voltar aos primeiros 50 itens e manter o foco no botão escolhido, em `js/busca.js`
- [X] T016 [P] [US3] Em `css/estilo.css`, os botões do filtro e da contagem por livro (quebra de linha em 360 px, estado pressionado visível, contraste AA)
- [X] T017 [US3] Conferir quickstart.md seção 4 (filtro, endereço em aba nova, "Mostrar mais" até o fim) e seção 6 (teclado, `aria-live`, contraste); commit da fase

**Checkpoint**: as três histórias completas.

---

## Phase 6: Polish & Cross-Cutting Concerns

- [X] T018 [P] Atualizar `CLAUDE.md`: seção 2 (busca por palavra), 3.2 (`js/busca.js` na árvore e na ordem dos scripts), 3.3 (rotas `#busca-…` e `#<livro>-<cap>.<v>`), 3.6 (regra `busca`), 6 (item 6 concluído) e 7 (limitações: sem notas, títulos, sinônimos nem raiz das palavras; primeira busca baixa o texto completo)
- [ ] T019 Rodar `node scripts/verificar.js` ("Tudo certo"), commit, push da branch e PR para a `main`
- [ ] T020 Conferir a prévia da Vercel pelo quickstart.md seção 7 (CSP real, console limpo) e marcar no PR
- [ ] T021 Depois da aprovação do responsável: merge na `main`, conferir a produção em `https://www.bibliaparatodos.casa/#busca-amor` e apagar a branch

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Fase 1) → Foundational (Fase 2) → US1 (Fase 3) → US2 (Fase 4) → US3 (Fase 5) → Polish (Fase 6).

### User Story Dependencies

- US1 depende só da Fase 2 (a tela funciona pelo endereço).
- US2 usa `hashDaBusca` (T004) e a tela da US1 (T006).
- US3 estende a tela da US1.

### Within Each User Story

- Lógica em `js/busca.js` → ligação em `js/biblia.js` → estilo → conferência no navegador → commit.

### Parallel Opportunities

- T008 (CSS) em paralelo com T005–T007 (JS).
- T016 (CSS) em paralelo com T014–T015.
- T018 (CLAUDE.md) em paralelo com a conferência final.

---

## Parallel Example: User Story 1

```text
T005–T007 js/busca.js e js/biblia.js: preparação, tela e rotas
T008      css/estilo.css: lista, destaque e versículo em evidência
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Fases 1 e 2 (motor verificado).
2. Fase 3: a busca abre por `#busca-<termo>`.
3. Parar e validar.

### Incremental Delivery

1. Motor → tela → campo de pesquisa → filtros, cada etapa conferida e comitada.

---

## Notes

- O texto exibido é sempre o de `data/`; o destaque só insere `<mark>`.
- Quem não busca por palavra não baixa nada a mais (SC-005): nenhum download antes da primeira busca.
- Commit ao fim de cada fase (sem push até o T019).
