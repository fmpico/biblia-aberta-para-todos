---

description: "Lista de tarefas da feature 006-acessibilidade-leitor-tela"
---

# Tasks: Acessibilidade com leitor de tela

**Input**: Design documents from `specs/006-acessibilidade-leitor-tela/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/interface.md, quickstart.md

**Tests**: a spec pede verificação automática (FR-017, SC-003, SC-004). A regra `acessibilidade` do
`scripts/verificar.js` é escrita antes das mudanças e deve falhar primeiro; o resto é validado pelo
roteiro do [quickstart.md](quickstart.md).

**Organization**: tarefas agrupadas por história; commit ao fim de cada fase.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência pendente)
- **[Story]**: história da spec (US1 a US4)

## Path Conventions

Site estático na raiz: `index.html`, `js/`, `css/`, `scripts/`, `ler/` (gerado).

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: regra de verificação escrita primeiro.

- [X] T001 Escrever a regra `acessibilidade` em `scripts/verificar.js` com os itens de research.md R9 (páginas estáticas, modelos de HTML em `js/*.js`, dados do `ATLAS` e das rotas); rodar e confirmar que falha (sem "Pular", sem `main id="conteudo"`, sem volta das notas, atlas sem `desc`/`itens`)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: estrutura comum a todas as telas. Bloqueia as histórias.

- [X] T002 No bloco do cabeçalho de `index.html`: link "Pular para o conteúdo" (`.pular`, `href="#conteudo"`) como primeiro item; `nav` com `aria-label="Principal"`; o `main` passa a `id="conteudo" tabindex="-1"`; região `#anuncio` (`.oculto`, `role="status"`, `aria-live="polite"`) fora do `main` (contracts/interface.md, "Em todas as páginas"; research R3, R4)
- [X] T003 [P] Em `css/estilo.css`, seção "Acessibilidade (feature 006)": `.pular` escondido até receber foco (visível no topo, contraste AA, 44 px), `main:focus` sem contorno, foco visível nos itens novos
- [X] T004 Em `js/iniciar.js`: clique em `.pular` cancela a navegação e leva o foco ao `main` (research R3); em `js/biblia.js`: `anunciar(texto)` (research R4), `aria-current="page"` na navegação (trocar o atributo booleano atual) e foco pendente no roteador com observador que leva o foco ao primeiro `h1` da tela nova, ou ao `h1` da capa, exceto na primeira carga (data-model.md `Estado de foco.focoPendente`; research R2)
- [X] T005 Em `scripts/gerar-paginas.js`, o `main` das páginas `/ler/` e `404.html` com `id="conteudo" tabindex="-1"`; rodar o gerador; conferir no navegador capa, leitura, pesquisa e dois mapas sem mudança visual além do "Pular" com foco; commit da fase

**Checkpoint**: navegação com foco no título e "Pular" funcionando em todas as páginas.

---

## Phase 3: User Story 1 - Ler um capítulo e marcá-lo sem enxergar a tela (Priority: P1) 🎯 MVP

**Goal**: leitura, notas com ida e volta e marcação anunciada.

**Independent Test**: só com teclado (e depois com NVDA), da capa até João 3:16, abrir e voltar de uma nota e marcar o capítulo.

- [X] T006 [US1] Em `js/biblia.js`, o título do capítulo passa de `<h2>` a `<h1>` com a mesma aparência (ajustar o seletor em `css/estilo.css`), para a tela de leitura ter título principal e receber o foco (research R2b)
- [X] T007 [US1] Notas no leitor: em `js/texto.js`, o botão da nota (modo 'botao') ganha `id="fr<i>"` e o link (modo 'link') `id="fr<i>"`; na lista de notas, cada item recebe `tabindex="-1"` e termina com a volta: no leitor, botão "Voltar ao versículo <n>" (`data-volta`); nas páginas geradas, link `href="#fr<i>"` com o mesmo texto (research R6)
- [X] T008 [US1] Em `js/iniciar.js`, ativar a nota leva o foco à nota (rolagem imediata com movimento reduzido) e "Voltar ao versículo" devolve o foco ao número da nota (research R6)
- [X] T009 [US1] Em `js/biblia.js`, "Li este capítulo" chama `anunciar("Capítulo marcado como lido")` / `anunciar("Capítulo desmarcado")`; mensagens de falha de carregamento (`failed`) com `role="alert"`
- [X] T010 [P] [US1] Em `css/estilo.css`, o botão/link "Voltar ao versículo" (44 px de altura, discreto) e o foco visível na nota
- [X] T011 [US1] Rodar `node scripts/gerar-paginas.js` e `node scripts/verificar.js`; conferir quickstart.md seção 3.1–3.3 no leitor e em `/ler/joao/3/` (360 e 1280 px, claro e escuro); commit da fase

**Checkpoint**: MVP de leitura acessível.

---

## Phase 4: User Story 2 - Pesquisar e buscar com leitor de tela e teclado (Priority: P1)

**Goal**: painel de pesquisa e diálogos dos planos com foco preso e retorno; busca conferida.

**Independent Test**: pesquisar `Sl 23`, percorrer o painel com Tab, fechar com Esc e voltar ao campo; buscar e filtrar.

- [X] T012 [US2] Em `js/iniciar.js`, `abrirPainel()` guarda a origem do foco (data-model.md `Estado de foco.origemDialogo`) e marca `inert` no cabeçalho, no `main` e no rodapé; `fecharPainel()` retira o `inert` e devolve o foco à origem se ainda existir (research R5)
- [X] T013 [US2] Em `js/planos.js`, conferir que as confirmações (dentro da página, sem `inert`) levam o foco ao abrir, fecham com Esc e devolvem o foco ao botão de origem (research R5); o dia concluído chama `anunciar("Dia <n> concluído")`
- [X] T014 [US2] Em `js/busca.js`, conferir e ajustar: o total é anunciado uma vez (região de estado só com a frase final, a contagem de livros fora dela), a falha com `role="alert"` (já existe), e o foco do roteador não briga com o foco que a busca já dá (research R2)
- [X] T015 [US2] Conferir quickstart.md seção 3.4, 3.5 e 3.8 só com teclado; commit da fase

**Checkpoint**: os dois P1 de leitura e pesquisa completos.

---

## Phase 5: User Story 3 - Acompanhar uma rota do mapa sem ver o desenho (Priority: P1)

**Goal**: resumo do desenho, anúncio do passo, rota em texto com "Ver no mapa".

**Independent Test**: abrir "Viagem a Roma" e "As 12 tribos"; percorrer os passos ouvindo o anúncio; abrir a rota em texto e usar "Ver no mapa".

- [X] T016 [US3] Em `js/mapas.js`, desenho: caixa do mapa com `role="group"`, nome "Mapa: <resumo>" (data-model.md `Resumo do desenho`) e descrição "Use as setas para mudar de passo, ou a rota em texto abaixo do mapa."; SVG desenhado, imagem de base e camada de marcadores com `aria-hidden="true"`; marcadores sem `role="button"` (research R7)
- [X] T017 [US3] Em `js/mapas.js`, passo: o cartão deixa de ser `aria-live`; `show(i)` chama `anunciar` com o texto de data-model.md `Anúncio do passo`; o botão atual da lista com `aria-current="step"`; anúncio só quando o passo muda por ação do leitor (não ao abrir a rota, quando o foco vai ao título)
- [X] T018 [US3] Em `js/mapas.js`, bloco `details.rota-texto` "Ver a rota em texto" abaixo da legenda: legenda em palavras e lista de passos (data-model.md `Versão em texto da rota`), cada um com "Ver no mapa" que chama `show(i)`, leva o foco ao cartão do passo (`tabindex="-1"`) e anuncia (contracts/interface.md, "Mapas")
- [X] T019 [US3] Em `js/mapas.js`, miniaturas dos cartões da página de mapas com `aria-hidden="true"` (desenho e imagem)
- [X] T020 [P] [US3] Em `css/estilo.css`, o bloco da rota em texto (lista legível em 360 px, "Ver no mapa" com 44 px, contraste AA nos dois temas)
- [X] T021 [US3] Conferir quickstart.md seção 3.6 em uma rota com percurso, uma com áreas (tribos) e Jerusalém, em 360 e 1280 px, claro e escuro; confirmar que o desenho para quem enxerga não mudou (comparar com capturas de antes); commit da fase

**Checkpoint**: as três histórias P1 completas.

---

## Phase 6: User Story 4 - Navegar pelo site inteiro com estrutura clara (Priority: P2)

**Goal**: atlas descrito, títulos e regiões coerentes em todas as telas.

**Independent Test**: listar títulos e regiões em cada tela; abrir um atlas e ouvir a descrição.

- [X] T022 [US4] Ler as 7 imagens de `mapas/` e escrever, em `js/mapas-dados.js`, `desc` e `itens` de cada mapa do `ATLAS` (data-model.md `Mapa do atlas.desc`, `Mapa do atlas.itens`; research R8)
- [X] T023 [US4] Em `js/mapas.js`, `atlasView`: imagem escondida do leitor de tela, caixa com `role="img"` e nome "<título>: <desc>", e o bloco visível "O que aparece neste mapa" com `desc` e a lista; estilo do bloco em `css/estilo.css`
- [X] T024 [US4] Conferir por script no navegador, em todas as telas do quickstart.md seção 2: um só `h1` visível, níveis sem salto, regiões, nomes, foco no `h1` ao navegar, `aria-current` na navegação; corrigir o que aparecer (em `js/biblia.js`, `js/planos.js`, `js/mapas.js`)
- [X] T025 [US4] Conferir quickstart.md seção 5 (movimento reduzido, zoom de 200%) e o contraste dos itens novos nos dois temas; medir a altura de todos os elementos clicáveis fora do texto corrido (trilha "← Todos os livros", lista de passos, livros do filtro da busca, referência dos resultados e outros) e levar a 44 px em `css/estilo.css` os que ficarem abaixo (FR-015); `node scripts/verificar.js` com "Tudo certo"; commit da fase

**Checkpoint**: todas as histórias completas.

---

## Phase 7: Polish & Cross-Cutting Concerns

- [ ] T026 [P] Atualizar `CLAUDE.md`: seção 2 (acessibilidade), 3.5 (campos `desc` e `itens` do atlas; rota em texto e resumo derivados), 3.6 (regra `acessibilidade`), 6 (item 8 concluído, com a conferência manual pendente se for o caso) e 7 (limitações que restarem)
- [ ] T027 Rodar `node scripts/verificar.js`, commit, push e PR para a `main` com o roteiro manual (quickstart.md seção 4) como lista para o responsável
- [ ] T028 Conferir a prévia da Vercel pelo quickstart.md seção 6 (CSP real, console limpo) e marcar no PR
- [ ] T029 Responsável faz o roteiro com NVDA e com o leitor do celular (quickstart.md seção 4), contando as ações da capa até João 3:16 (SC-001); corrigir o que for apontado
- [ ] T030 Depois da aprovação do responsável: merge na `main`, conferir a produção e apagar a branch

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Fase 1) → Foundational (Fase 2) → US1 (3) → US2 (4) → US3 (5) → US4 (6) → Polish (7).

### User Story Dependencies

- Todas dependem da Fase 2 (`anunciar`, foco pendente, `main id="conteudo"`).
- US1–US4 tocam telas diferentes e podem ser feitas em qualquer ordem depois da Fase 2; a ordem acima segue a prioridade.

### Within Each User Story

- Marcação e comportamento em JS → estilo → conferência → commit.

### Parallel Opportunities

- T003 em paralelo com T002/T004; T010, T020 (CSS) em paralelo com o JS da mesma fase; T026 em paralelo com a conferência final.

---

## Parallel Example: User Story 3

```text
T016–T019 js/mapas.js: desenho, anúncio, rota em texto, miniaturas
T020      css/estilo.css: bloco da rota em texto
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Fases 1 e 2 (estrutura e foco).
2. Fase 3: leitura acessível.
3. Parar e validar com teclado.

### Incremental Delivery

1. Leitura → pesquisa → mapas → atlas e estrutura, cada etapa conferida e comitada.

---

## Notes

- Nenhuma mudança em `data/`; a aparência só muda no "Pular" (com foco), na rota em texto e no atlas.
- O link "Pular" nunca troca o `#hash` no leitor.
- Commit ao fim de cada fase (sem push até o T027).
