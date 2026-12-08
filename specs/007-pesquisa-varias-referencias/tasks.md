# Tasks: Pesquisa por várias referências, em tela própria

**Input**: Design documents from `specs/007-pesquisa-varias-referencias/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/interface.md, quickstart.md

**Tests**: a spec pede a verificação automática da leitura das referências e do endereço (FR-018), então a
regra `referencias` vem primeiro e deve falhar antes do código. As telas são conferidas no navegador pelo
quickstart.md.

**Organization**: por história de usuário (US1 e US2 são P1; US3 é P2).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência pendente)
- **[Story]**: história de usuário da tarefa (US1, US2, US3)

---

## Phase 1: Setup

**Purpose**: a verificação que guia a implementação.

- [X] T001 Em `scripts/verificar.js`, criar a regra `referencias` (research.md R9), que carrega `js/texto.js` + `js/referencias.js` com `new Function` (como a regra `busca`) e confere, contra contracts/interface.md "Entrada": os exemplos da spec; continuação do livro; número sozinho depois de versículo e de capítulo; livro de um capítulo (`Judas 3`, `Fm 4-6`, `Jd 1:3`); Jó e Jo; parte inválida no meio (com `sugestao`); começo sem livro; "e" solto depois de `;` (`Jo 3:16; e Rm 8:28`); número depois de livro sozinho (`Salmos; 23`); faixa entre capítulos; limite de 20 (`cortadas`); `amor` e `pão da vida` com `temReferencia` falso; ida e volta de `hashDeVer`/`lerHashDeVer` (com parte de erro e livro com hífen, `1-samuel`); `textoDaPesquisa`. Rodar e confirmar que falha (o arquivo ainda não existe)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: a leitura das referências, usada pelas três histórias.

**⚠️ CRITICAL**: nenhuma história começa antes desta fase.

- [X] T002 Criar `js/referencias.js` e mover para ele, sem mudar o comportamento, o índice de nomes do topo de `js/biblia.js` (`EXACT`, `LOOSE`, `findBook`, `distancia`, `sugerirLivro`); em `index.html`, carregar `js/referencias.js` entre `texto.js` e `biblia.js`; conferir no navegador que a pesquisa atual (`Jo 3:16`, `Jó 1`, `Atos`, `Jao 3`) continua igual
- [X] T003 Em `js/referencias.js`, escrever `lerPesquisa(q)` pela gramática de research.md R2, devolvendo `{partes, cortadas, temReferencia}` com as partes de data-model.md `Parte` (`Parte.tipo`, `Parte.livro`, `Parte.c`, `Parte.v`, `Parte.w`, `Parte.texto`, `Parte.msg`, `Parte.sugestao`); as mensagens com o texto de contracts/interface.md
- [X] T004 Em `js/referencias.js`, escrever `hashDeVer(partes)`, `lerHashDeVer(hashCru)` e `textoDaPesquisa(partes)` (data-model.md `Endereço` e `Texto da pesquisa`; research.md R4); `node scripts/verificar.js` com a regra `referencias` passando; commit da fase

**Checkpoint**: a leitura das referências está pronta e verificada.

---

## Phase 3: User Story 1 - Ver vários trechos de uma vez (Priority: P1) 🎯 MVP

**Goal**: pesquisar `João 2,6-10; Marcos 5,2-8` e ler os dois trechos na mesma tela, na ordem escrita.

**Independent Test**: quickstart.md seção 2, itens 1 a 7 e 10.

- [X] T005 [US1] Em `js/biblia.js`, reescrever `search(q)`: `lerPesquisa`; sem referência → `#busca-…` (como hoje); com referência → `location.hash=hashDeVer(partes)` (ou `route()` se o hash já for esse); guardar `cortadas` numa variável da tela para o aviso de "Mostrei os 20 primeiros trechos"
- [X] T006 [US1] Em `js/biblia.js`, escrever `telaVer()` (research.md R5): lê o hash cru com `lerHashDeVer`; desenha o esqueleto (trilha, título, "Carregando o texto…" por trecho); carrega os livros distintos com `Promise.all` sobre `loadBook`; preenche cada trecho (data-model.md `Trecho na tela`: título, `verses(ch,v,w,false)`, notas desses versículos sem `id`, "Ler no capítulo" → `#<livro>-<c>.<v>` ou `#<livro>-<c>`); versículo inexistente e falha de livro (com "Tentar de novo") só no trecho; mensagens de erro com sugestão (`.sug`) e "Buscar “<texto>” no texto"; tudo protegido pelo `ticket`
- [X] T007 [US1] Em `js/biblia.js`, no roteador: tratar `ver-…` antes dos casos `<livro>-<cap>`; em `tituloTela`, o título da tela (contracts/interface.md "Aba do navegador"), montado com `lerHashDeVer(location.hash)` (o hash cru, research.md R4), não com o hash decodificado
- [X] T008 [P] [US1] Em `css/estilo.css`, o bloco `.trechos` (espaço entre trechos, título de cada um, notas e link), legível em 360 px, nos dois temas
- [X] T009 [US1] Conferir quickstart.md seção 2 (itens 1 a 7 e 10) em 1280 px; medir no navegador o tempo de uma pesquisa de 3 trechos com livros já carregados (SC-005: menos de 1 s) e anotar (medido: 14 ms); `node scripts/verificar.js`; commit da fase

**Checkpoint**: vários trechos na tela própria (o painel ainda existe, mas não é mais aberto pela pesquisa).

---

## Phase 4: User Story 2 - Resultado em tela própria, com endereço para compartilhar (Priority: P1)

**Goal**: o painel lateral some; a tela própria cobre também o livro sozinho, o endereço compartilhado, o "Voltar" e a pesquisa vinda de `/ler/`.

**Independent Test**: quickstart.md seção 2, itens 8 e 9, e seção 3 inteira.

- [X] T010 [US2] Em `js/biblia.js` (`telaVer`), a parte `livro` (contracts/interface.md): número de capítulos, "Abrir catálogo de capítulos" e "Buscar “<nome>” no texto"
- [X] T011 [US2] Remover o painel (research.md R6): o `#drawer` de `index.html`; a seção `.drawer` de `css/estilo.css`; `abrirPainel`, `fecharPainel`, `origemPainel`, `fundoDoPainel` e os ouvintes do painel e do Esc em `js/iniciar.js`; a chamada `fecharPainel()` do roteador em `js/biblia.js`
- [X] T012 [US2] Botão de sugestão: um ouvinte único de `.sug` na área de conteúdo em `js/iniciar.js` (preenche o campo e chama `search`), e remover o ouvinte próprio de `js/busca.js`; conferir a sugestão na busca (`#busca-romanus`) e na tela nova (`Romanus 8:28; Jo 3:16`)
- [X] T013 [US2] Campo de pesquisa (research.md R7, FR-008a): no roteador de `js/biblia.js`, escrever `textoDaPesquisa(partes)` no campo na tela `#ver-…`, o termo buscado na tela `#busca-…` e esvaziá-lo nas outras telas
- [X] T014 [US2] Em `scripts/verificar.js`, a regra `acessibilidade` passa a acusar `id="drawer"` no `index.html`
- [X] T015 [US2] Conferir quickstart.md seção 2 (itens 8 e 9) e seção 3 (endereço em aba nova, "Voltar", `/ler/joao/3/`, `#ver-xyz`) em 1280 e 360 px; `node scripts/verificar.js` e `node scripts/gerar-paginas.js` (as páginas não devem mudar); commit da fase

**Checkpoint**: nenhum resultado abre à direita; o endereço reconstrói a tela.

---

## Phase 5: User Story 3 - Usar a tela de resultado com leitor de tela e teclado (Priority: P2)

**Goal**: foco no título, número de trechos anunciado e um título por trecho.

**Independent Test**: quickstart.md seção 4.

- [X] T016 [US3] Em `js/biblia.js` (`telaVer`): `h1` conforme contracts/interface.md ("Título (`h1`)") e `h2` por trecho quando há 2 ou mais; `anunciar("1 trecho"/"N trechos")` quando o esqueleto aparece; confirmar que o foco pendente da 006 vai ao `h1` (também ao abrir pelo endereço, exceto na primeira carga)
- [X] T017 [US3] Conferir por script no navegador (como na 006): um só `h1`, sem saltos de nível, nomes em links e botões, alvos de 44 px e contraste AA dos itens novos nos dois temas, foco no `h1` e anúncio; Esc sem efeito e nada inerte; commit da fase

---

## Phase 6: Polish & Cross-Cutting Concerns

- [X] T018 [P] Atualizar `CLAUDE.md`: seção 2 (pesquisa com vários trechos, tela própria), 3.2 (`js/referencias.js` como 2º script, renumerando), 3.3 (rota `#ver-…`), 3.6 (regra `referencias`) e 7 (trechos entre capítulos não são aceitos; limite de 20)
- [ ] T019 Rodar `node scripts/verificar.js`, commit, push e PR. Se o PR #8 (006) já estiver na `main`, abrir o PR para a `main`; senão, para a branch `006-acessibilidade-leitor-tela`, e avisar o responsável. No PR, avisar que os itens do painel de pesquisa no roteiro com leitor de tela da 006 deixam de valer
- [ ] T020 Conferir a prévia da Vercel pelo quickstart.md seção 5 (CSP real, console limpo) e marcar no PR
- [ ] T021 Depois da aprovação do responsável: merge, conferir a produção e apagar a branch

---

## Dependencies & Execution Order

- **Setup (T001)** → **Foundational (T002–T004)** → US1 → US2 → US3 → Polish.
- **US1** precisa de T002–T004. **US2** usa `telaVer` e `search` de US1 (mesmo arquivo `js/biblia.js`). **US3**
  ajusta `telaVer`, então vem depois.
- Tarefas no mesmo arquivo (`js/biblia.js`: T005–T007, T010, T013, T016) são sequenciais.

### Parallel Opportunities

- T008 (CSS) em paralelo com T005–T007 (JS).
- T018 (CLAUDE.md) em paralelo com a conferência final (T017).

```text
US1: T005 → T006 → T007 (js/biblia.js)   ‖   T008 (css/estilo.css)
```

## Implementation Strategy

1. **MVP**: Setup + Foundational + US1. A pesquisa já mostra vários trechos na tela própria.
2. **Incremento 2**: US2 remove o painel e fecha os casos restantes (livro sozinho, campo, sugestão).
3. **Incremento 3**: US3 confere a acessibilidade.
4. Commit ao fim de cada fase (sem push até o T019).
