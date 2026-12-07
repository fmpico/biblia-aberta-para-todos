---

description: "Lista de tarefas da feature 004-novas-rotas"
---

# Tasks: Novas rotas de mapa

**Input**: Design documents from `specs/004-novas-rotas/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/interface.md, quickstart.md

**Tests**: a spec pede conferência automática (SC-002, SC-003, SC-007): as regras `narracao`,
`limites` e `percursos` do `scripts/verificar.js` são escritas antes das rotas; `narracao` deve
falhar primeiro no passo de Siló. O resto é validado pelo roteiro do [quickstart.md](quickstart.md)
no navegador.

**Organization**: uma fase por rota, na ordem das histórias (clarify: cada rota concluída,
conferida e comitada antes da seguinte); commit ao fim de cada fase.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência pendente)
- **[Story]**: história da spec (US1 a US4)

## Path Conventions

Site estático na raiz: `js/`, `css/`, `scripts/`. Nenhuma mudança em `index.html`, `ler/` ou no
gerador.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: ponto de partida conferido.

- [X] T001 Rodar `node scripts/verificar.js` na branch `004-novas-rotas` e confirmar "Tudo certo" com 11 regras antes de qualquer mudança; guardar capturas de `#mapa-davi`, `#mapa-tribos`, `#mapa-paulo` e `#mapa-mundo-at` em 1280 px para comparar depois (SC-006)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: regras da verificação, percursos extras no visualizador e o texto atual fora da regra. Bloqueia todas as histórias.

- [X] T002 Escrever a regra `narracao` em `scripts/verificar.js` (contracts/interface.md, Verificação; data-model.md `Passo.narração`: 1 a 2 frases, até 30 palavras, "a.C."/"d.C." não encerram frase; `!”.` e `?”.` contam como um fim só, por causa de "Hosana!”." em `mapa-jesus`) para todas as rotas e confirmar que ela falha apontando `mapa-tribos` passo 1 (Siló, 33 palavras)
- [X] T003 Escrever as regras `limites` (data-model.md `Lugar.lon`/`Lugar.lat`: depois da conversão, dentro de `0..w` × `0..h` do mapa de base) e `percursos` (data-model.md `Rota.path`, `Rota.extra`, `Percurso extra.ids` com 2 ou mais ids existentes em `P`, `Passo.idDoLugar` em `P`, `Rota.S` com 8 a 15 passos nas rotas `mapa-elias`, `mapa-reinos`, `mapa-exilio`, `mapa-igrejas` quando existirem) em `scripts/verificar.js`; confirmar que passam nas 11 rotas atuais
- [X] T004 Encurtar a narração do passo de Siló em `mapa-tribos` em `js/mapas-dados.js` para até 30 palavras, sem mudar o sentido (manter a menção aos levitas); confirmar que `narracao` passa
- [X] T005 Em `js/mapas.js`, corrigir o cálculo do andamento (`at`) para que um passo cujo lugar não está em `path` mantenha o ponto do passo anterior (research R6) e desenhar cada item de `Rota.extra` (data-model.md `Rota.extra`, `Percurso extra.nome`) como `<polyline class="rt extra">` inteira, antes das linhas do percurso principal, com espessura em escala com o zoom; acrescentar na legenda um item `<i class="lg ex"></i>` + nome por percurso extra (contracts/interface.md, Visualizador)
- [X] T006 [P] Em `css/estilo.css`, criar `.rt.extra` (cor própria, distinta do vermelho do percurso principal, e traço pontilhado) e `.lg.ex` (amostra da linha na legenda), com contraste conferido nos temas claro e escuro; sem estilo inline
- [X] T007 Conferir que `#mapa-davi`, `#mapa-tribos`, `#mapa-paulo` e `#mapa-mundo-at` ficaram iguais às capturas do T001 (exceto a narração de Siló), console limpo, e `node scripts/verificar.js` com "Tudo certo" (14 regras); commit da fase

**Checkpoint**: verificação ampliada, visualizador pronto para percursos extras e rotas atuais intactas.

---

## Phase 3: User Story 1 - Seguir Elias e Eliseu pelo mapa (Priority: P1) 🎯 MVP

**Goal**: rota `#mapa-elias` no mapa `reino`, de Tesbi a Damasco, com a fuga para o deserto em Berseba.

**Independent Test**: abrir `#mapa-elias`, avançar todos os passos e conferir lugar, título, narração e versículo; cartão no grupo "Reino" e nas páginas de 1 Reis e 2 Reis.

- [X] T008 [US1] Declarar `ROUTES['mapa-elias']` em `js/mapas-dados.js`, antes do segundo laço de conversão: `t`, `intro` que começa pela história, `legend` com o aviso de locais incertos, `base:'reino'`, `books:['1-reis','2-reis']`, `zoom`, `P` com as posições e certezas de research.md R4 (grafia de R3: Tesbi, Querite, Sarepta, Abel-Meolá…), `path` na ordem do relato e 12 a 15 passos `S` (data-model.md `Passo`), incluindo Berseba com a narração que cita os 40 dias até o Horebe (spec, Clarifications) e versículos de 1Rs 17–19 e 2Rs 2–8
- [X] T009 [US1] Incluir `mapa-elias` no segundo laço de conversão e em `GRUPOS`, grupo "Reino", depois de `mapa-davi` (data-model.md, Grupo; a posição final em relação a `mapa-reinos` fica para o T013) em `js/mapas-dados.js`
- [X] T010 [US1] Rodar `node scripts/verificar.js` ("Tudo certo") e conferir `#mapa-elias` pelo quickstart.md, seção 3 (360 px e 1280 px, claro e escuro, todos os passos, zoom, console), e o cartão em `#1-reis` e `#2-reis` e reler as narrações contra o guia de voz 5.4 (presente, "você", "a.C."); ajustar `zoom`, lados de rótulo (`'l'`) e textos; commit da fase

**Checkpoint**: Elias e Eliseu completa e comitada.

---

## Phase 4: User Story 2 - Ver o reino dividido em Israel e Judá (Priority: P1)

**Goal**: rota `#mapa-reinos` com as áreas dos dois reinos e os passos da divisão até o cerco de Senaqueribe.

**Independent Test**: abrir `#mapa-reinos`, ver as duas áreas com cor e rótulo escrito; um passo de reino destaca a área.

- [X] T011 [US2] Declarar `ROUTES['mapa-reinos']` em `js/mapas-dados.js`: `t`, `intro`, `legend` (cores, fronteiras aproximadas e que mudaram ao longo de dois séculos), `base:'reino'`, `books` de contracts/interface.md, `path:[]`, `A` e `AP` com `isr` e `jud` (data-model.md, Área; contorno a partir do polígono `davi`, research R4), `P` com os rótulos das áreas ("Reino de Israel", "Reino de Judá") e as cidades (Siquém, Tirza, Samaria, Betel, Dã, Jerusalém, Laquis), e 10 a 13 passos `S` com versículos de 1Rs 12–16 e 2Rs 17–19
- [X] T012 [US2] Incluir `mapa-reinos` no segundo laço de conversão em `js/mapas-dados.js`
- [X] T013 [US2] Em `GRUPOS`, deixar o grupo "Reino" como `mapa-davi`, `mapa-reinos`, `mapa-elias` (data-model.md, Grupo) em `js/mapas-dados.js`
- [X] T014 [US2] Rodar a verificação e conferir `#mapa-reinos` pelo quickstart.md (seção 3 e pontos dos reinos: duas áreas, destaque no passo, legenda), o contraste dos rótulos das áreas nos dois temas e o cartão em `#2-cronicas` e reler as narrações contra o guia de voz 5.4 (presente, "você", "a.C."); commit da fase

**Checkpoint**: os dois P1 completos.

---

## Phase 5: User Story 3 - Acompanhar o exílio e o retorno (Priority: P2)

**Goal**: rota `#mapa-exilio` no mapa `mundo`, com a linha de Judá (ida e volta) e a linha extra de Israel.

**Independent Test**: abrir `#mapa-exilio`; duas linhas distintas por cor e traço, explicadas na legenda; nos passos de Israel o percurso de Judá não aparece feito.

- [X] T015 [US3] Declarar `ROUTES['mapa-exilio']` em `js/mapas-dados.js`: `t`, `intro`, `legend` (as duas linhas e os locais incertos), `base:'mundo'`, `books` de contracts/interface.md, `P` (research R4: Samaria, Nínive, Gozã, Hala, cidades dos medos, Jerusalém, Ribla, Carquêmis, Babilônia, Susã), `path` de Judá (ida Jerusalém → Ribla → Carquêmis → Babilônia; volta por pontos de passagem sem nome, deslocados da ida, até Jerusalém, para a volta ficar visível; research R4), `extra:[{ids:[Samaria → Gozã/Hala → cidades dos medos], nome:'Deportação de Israel (722 a.C.)'}]` (data-model.md `Rota.extra`, `Percurso extra.nome`) e cerca de 13 passos `S` (2Rs 17 e 24–25, Daniel, Esdras 1, Ageu ou Esdras 3, Neemias 2 e 6, Ester 2; a narração de Neemias cita a partida de Susã)
- [X] T016 [US3] Incluir `mapa-exilio` no segundo laço de conversão e em `GRUPOS`, no grupo novo "Exílio e retorno", entre "Reino" e "Jesus", em `js/mapas-dados.js`
- [X] T017 [US3] Rodar a verificação e conferir `#mapa-exilio` pelo quickstart.md (seção 3 e pontos do exílio: duas linhas, legenda, andamento nos passos de Israel, ida e volta de Judá), a página `#mapas` com o grupo novo e os cartões em `#daniel` e `#esdras` e reler as narrações contra o guia de voz 5.4 (presente, "você", "a.C."); commit da fase

**Checkpoint**: exílio completo; linha extra validada.

---

## Phase 6: User Story 4 - Visitar as sete igrejas do Apocalipse (Priority: P2)

**Goal**: rota `#mapa-igrejas` no mapa `mediterraneo`, de Patmos às sete cidades na ordem das cartas.

**Independent Test**: abrir `#mapa-igrejas`; oito passos na ordem de Apocalipse 1–3; cartão em `#apocalipse`.

- [X] T018 [US4] Declarar `ROUTES['mapa-igrejas']` em `js/mapas-dados.js`: `t`, `intro`, `legend`, `base:'mediterraneo'`, `books:['apocalipse']`, `zoom` alto o bastante para separar as cidades (research R1), `P` (research R4), `path` Patmos → Éfeso → Esmirna → Pérgamo → Tiatira → Sardes → Filadélfia → Laodiceia e 8 passos `S` (Ap 1.9–11 e uma mensagem de cada carta em Ap 2–3)
- [X] T019 [US4] Incluir `mapa-igrejas` no segundo laço de conversão e em `GRUPOS`, grupo "Igreja", depois de `mapa-roma`, em `js/mapas-dados.js`
- [X] T020 [US4] Rodar a verificação e conferir `#mapa-igrejas` pelo quickstart.md (seção 3, rótulos sem sobreposição no passo atual em 360 px) e o cartão em `#apocalipse` e reler as narrações contra o guia de voz 5.4 (presente, "você", "a.C."); commit da fase

**Checkpoint**: as quatro rotas completas.

---

## Phase 7: Polish & Cross-Cutting Concerns

- [ ] T021 Conferir o quickstart.md seções 2, 5 e 6: capa com "15 mapas interativos" para o visitante novo, ordem dos grupos em `#mapas`, rotas atuais iguais às capturas do T001 e contraste AA das rotas novas nos dois temas
- [ ] T022 [P] Atualizar `CLAUDE.md`: seção 2 (15 rotas, com as quatro novas), 3.5 (campo `extra` e a regra do andamento de passos fora do percurso), 3.6 (regras `narracao`, `limites` e `percursos`) e seção 6 (item 4 concluído)
- [ ] T023 Rodar `node scripts/verificar.js` ("Tudo certo", 14 regras), commit, push da branch e PR para a `main`
- [ ] T024 Conferir a prévia da Vercel pelo quickstart.md seção 7 (CSP real, console limpo) e marcar no PR
- [ ] T025 Depois da aprovação do responsável: merge na `main`, conferir a produção em `https://www.bibliaparatodos.casa/#mapas` e apagar a branch

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Fase 1) → Foundational (Fase 2) → histórias (Fases 3 a 6, em ordem) → Polish (Fase 7).
- A Fase 2 bloqueia tudo: sem as regras e sem `extra`, as rotas não podem ser validadas.

### User Story Dependencies

- US1 e US2 usam o mapa `reino` e só dependem da Fase 2; o T013 ajusta a ordem do grupo "Reino" depois do T009.
- US3 depende do `extra` e da correção do andamento (T005, T006).
- US4 só depende da Fase 2.
- Pelo clarify, as histórias são feitas em sequência, uma rota comitada antes da seguinte.

### Within Each User Story

- Dados da rota → conversão e grupo → verificação e conferência no navegador → commit.

### Parallel Opportunities

- T006 (CSS) em paralelo com T005 (JS).
- T022 (CLAUDE.md) em paralelo com T021.
- Os textos de uma rota podem ser rascunhados enquanto a anterior é conferida, mas o commit segue a ordem.

---

## Parallel Example: Phase 2

```text
T005 js/mapas.js: andamento e percursos extras
T006 css/estilo.css: .rt.extra e .lg.ex
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Fases 1 e 2.
2. Fase 3 (Elias e Eliseu).
3. Parar e validar: a rota completa já tem valor sozinha.

### Incremental Delivery

1. Fundação → Elias → reinos → exílio → igrejas, cada uma comitada e conferida.
2. Se o tempo apertar, dá para parar depois de qualquer rota e abrir o PR com as concluídas.

---

## Notes

- Nenhum texto bíblico é digitado: toda citação vem de `data/` pela referência do passo.
- Narração no presente, até 30 palavras; título que conta o acontecimento, sem o nome do lugar.
- Commit ao fim de cada fase (sem push até o T023).
