# Implementation Plan: Pesquisa por várias referências, em tela própria

**Branch**: `007-pesquisa-varias-referencias` | **Date**: 2026-12-08 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/007-pesquisa-varias-referencias/spec.md`

## Summary

A pesquisa por referência passa a aceitar vários trechos (`João 2,6-10; Marcos 5,2-8`) e mostra o
resultado numa tela própria, `#ver-…`, no lugar do painel lateral, que é removido.

- **Leitura das referências:** funções puras num arquivo novo, `js/referencias.js`, que também recebe o
  índice de nomes de livros hoje em `biblia.js`. A leitura divide por `;` e "e", continua o livro
  anterior e trata números sozinhos conforme a parte anterior (research R2).
- **Tela `#ver-…`:** um trecho depois do outro, com título, versículos, notas e "Ler no capítulo"
  (versículo em evidência). Erros aparecem no lugar do trecho. Os livros são carregados ao mesmo tempo.
- **Endereço:** forma canônica legível (`#ver-joao-2.6-10;marcos-5.2-8`), com ida e volta testada.
- **Campo de pesquisa:** mostra a pesquisa da tela `#ver-…`.
- **Acessibilidade:** foco no `h1`, anúncio do número de trechos, `h2` por trecho (padrão da 006).
- **Verificação:** regra nova `referencias`.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES2020 em scripts clássicos; Node 18+ só para scripts
locais.

**Primary Dependencies**: nenhuma.

**Storage**: nada novo.

**Testing**: `node scripts/verificar.js` (regra nova `referencias`) + roteiro do
[quickstart.md](quickstart.md) no navegador (local e prévia da Vercel).

**Target Platform**: o mesmo site estático na Vercel.

**Project Type**: site estático (web), sem backend.

**Performance Goals**: livros distintos carregados em paralelo; livros já em cache aparecem na hora
(SC-005).

**Constraints**:

- Sem build, sem dependências, CSP sem inline.
- O texto de `data/` não muda; as páginas geradas não mudam (o painel não fazia parte do cabeçalho nem
  do rodapé copiados).
- A busca por palavra (`#busca-…`) não muda, a não ser o tratamento do botão de sugestão, que passa a
  ser comum às duas telas.

**Scale/Scope**:

- **JavaScript:** `js/referencias.js` (novo); `biblia.js` (perde o índice de nomes; `search()`
  reescrita; `telaVer()`; roteador e título da aba); `iniciar.js` (sem o painel; ouvinte único da
  sugestão); `busca.js` (sem o ouvinte próprio da sugestão).
- **Página e estilo:** `index.html` sem o `#drawer` e com o script novo; CSS sem `.drawer` e com o
  bloco dos trechos.
- **Verificação:** 1 regra nova e 1 item a mais na regra `acessibilidade`.
- **Documentação:** `CLAUDE.md` (seções 2, 3.2, 3.3, 3.6 e 7).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como o plano cumpre | Situação |
|---|---|---|
| I. Simplicidade sem build | Um arquivo JS clássico a mais, carregado em ordem; sem bibliotecas. | ✅ |
| II. Site estático | Tela nova pelo `#hash`, endereço compartilhável, sem servidor; `?q=` continua. | ✅ |
| III. Fidelidade ao texto | `data/` intocado; crédito mantido no rodapé de todas as telas. | ✅ |
| IV. Voz | Mensagens com o que aconteceu e como resolver, com exemplo; botões com verbo ("Ler no capítulo", "Buscar no texto"). | ✅ |
| V. Celular e acessibilidade | Tela inteira no celular em vez de painel; foco, anúncio e títulos no padrão da 006; 44 px. | ✅ |
| VI. Verificação no navegador | Quickstart local e na prévia, com pesquisa, endereço, "Voltar" e `/ler/`. | ✅ |

Nenhuma violação. Depois do desenho (Phase 1): continua sem violação.

## Project Structure

### Documentation (this feature)

```text
specs/007-pesquisa-varias-referencias/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── interface.md
├── checklists/
│   └── requirements.md
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
index.html             # sem o #drawer; <script src="js/referencias.js"> entre texto.js e biblia.js
js/
├── referencias.js     # NOVO: índice de nomes (vindo de biblia.js), lerPesquisa, hashDeVer,
│                      # lerHashDeVer, textoDaPesquisa
├── biblia.js          # search() → #ver-… ou #busca-…; telaVer(); roteador, título da aba e campo
├── busca.js           # sem o ouvinte próprio do botão de sugestão
└── iniciar.js         # sem o painel; ouvinte único de .sug na área de conteúdo
css/estilo.css         # sem .drawer; bloco .trechos
scripts/verificar.js   # regra referencias; acessibilidade acusa #drawer
CLAUDE.md
```

**Structure Decision**: mantém a estrutura atual; o arquivo novo segue a ordem de carga documentada no
CLAUDE.md (3.2), que passa a ter 8 scripts.

## Complexity Tracking

Nenhuma violação a justificar.
