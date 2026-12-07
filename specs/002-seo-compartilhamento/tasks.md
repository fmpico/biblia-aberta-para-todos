---

description: "Lista de tarefas da feature 002-seo-compartilhamento"
---

# Tasks: SEO e compartilhamento

**Input**: Design documents from `specs/002-seo-compartilhamento/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/interface.md, quickstart.md

**Tests**: a spec pede verificação automática (FR-019). Cada história acrescenta a sua regra em
`scripts/verificar.js` antes de implementar, e a regra deve falhar até a implementação terminar.
A conferência no navegador segue o [quickstart.md](quickstart.md).

**Organization**: tarefas agrupadas por história de usuário. Commit ao fim de cada fase
(constituição, Fluxo de desenvolvimento), com mensagem em português.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência pendente)
- **[Story]**: história de usuário (US1 a US4)
- Caminhos relativos à raiz do repositório (estrutura em plan.md)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: finais de linha estáveis para os arquivos gerados

- [X] T001 Criar `.gitattributes` com `eol=lf` para `ler/**`, `sitemap.xml`, `robots.txt`, `index.html` e `404.html` (research.md D2, "Finais de linha") e rodar `git add --renormalize .`, conferindo com `git status` que só esses arquivos mudariam

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: funções de texto compartilhadas e esqueleto do gerador, usados pelas Histórias 2 a 4

**⚠️ CRITICAL**: as histórias 2 a 4 dependem desta fase

- [X] T002 Criar `js/texto.js` (script clássico) movendo de `js/biblia.js` sem mudar comportamento: `RAW`, `strip`, `key`, `esc`, `BOOKS`, `BY`, `TOTAL`, `ORDEM`, `vtext` e `verses`; trocar o parâmetro `withNotes` por um modo de nota `'botao'` | `'link'` | `false`, em que `'link'` gera `<a class="fn" href="#n<i>">` (research.md D1, data-model.md `Página de capítulo.texto`)
- [X] T003 Atualizar `js/biblia.js` para usar as funções de `js/texto.js` (chamadas `verses(...,'botao')` na leitura e `verses(...,false)` na pesquisa) e carregar `<script src="js/texto.js">` antes de `js/biblia.js` em `index.html`
- [X] T004 Atualizar `scripts/verificar.js` para extrair `RAW` de `js/texto.js` (não mais de `js/biblia.js`) e acrescentar `js/texto.js` à varredura de `estilos-inline`; rodar `node scripts/verificar.js` (todas as regras `ok`)
- [X] T005 Conferir no navegador que nada mudou: capa, `#joao-3` (notas clicáveis, versaletes), `#salmos-23` (poesia e título), pesquisa "Jo 3:16" e uma rota; console sem erros
- [X] T006 Criar `scripts/gerar-paginas.js` (Node 18+, sem dependências) com a constante `DOMINIO` (data-model.md `Domínio de produção.DOMINIO`), carregamento de `js/texto.js` num escopo isolado via `new Function`, leitura de `data/*.json`, escrita determinística com LF e resumo no formato de contracts/interface.md C5; nesta fase ele ainda não gera nada
- [X] T007 Marcar em `index.html` o cabeçalho (`<!-- cabecalho:inicio/fim -->`) e o rodapé (`<!-- rodape:inicio/fim -->`); trocar os links do cabeçalho por endereços absolutos (`/#sumario`, `/#mapas`) e dar ao formulário `action="/" method="get"` e ao campo `name="q"` (research.md D12, contracts/interface.md C4); conferir no navegador que logo, "Livros", "Mapas" e a pesquisa continuam sem recarregar a página
- [X] T008 Expor em `scripts/gerar-paginas.js` funções reutilizáveis pela verificação (`module.exports` com a geração em memória de cada arquivo), e executar a gravação só quando rodado direto (`require.main === module`)

**Checkpoint**: leitor igual ao de antes; gerador e verificação compartilham o mesmo código de texto

---

## Phase 3: User Story 1 - Título da aba diz onde o leitor está (Priority: P1) 🎯 MVP

**Goal**: cada tela tem o seu título de aba (FR-001 a FR-004)

**Independent Test**: quickstart.md, seção 2, itens 1 a 5

### Implementation for User Story 1

- [X] T009 [US1] Criar `tituloTela(h)` em `js/biblia.js` com os textos de contracts/interface.md C2 e as regras de data-model.md `Tela.tituloAba` (capa, livro, capítulo, `mapas`, `ROUTES[h].t`, `ATLAS[h].t`, hash inválido → capa) e chamá-la em `route()` antes de carregar o texto
- [X] T010 [US1] Conferir no navegador os itens 1 a 5 do quickstart.md (inclusive voltar e avançar e `1 Samuel 3`, `Judas 1`), em 1280 px e 360 px; depois percorrer no navegador headless todas as telas (capa, 66 livros, 1.189 capítulos, `mapas`, 11 rotas, 7 atlas) e comparar cada `document.title` com o esperado (SC-001); commit da fase

**Checkpoint**: História 1 funcionando e conferida

---

## Phase 4: User Story 2 - Link compartilhado mostra uma prévia atraente (Priority: P1)

**Goal**: página inicial com metadados de prévia e imagem própria (FR-005 a FR-008, FR-013)

**Independent Test**: código-fonte da página inicial com as tags de C3; imagem 1200×630; depois do
merge, quickstart.md seção 4

### Tests for User Story 2

- [X] T011 [US2] Acrescentar a regra `metadados` em `scripts/verificar.js` (research.md D10): título, descrição ≤ 160 caracteres, `canonical`, tags Open Graph e do X em `index.html` com os valores de data-model.md `Metadados de compartilhamento`; `compartilhar-v1.png` existe, é PNG 1200×630 (lido do cabeçalho IHDR) e tem menos de 300 KB; confirmar que falha

### Implementation for User Story 2

- [X] T012 [P] [US2] Desenhar `scripts/compartilhar.svg` (1200×630) conforme research.md D8 e FR-007: fundo azul-escuro da capa, ilustração da Bíblia aberta com a fita dourada (reaproveitando o desenho de `index.html`), nome do site e a frase "A Bíblia inteira, em linguagem de hoje", com o essencial dentro do quadrado central de 630×630
- [X] T013 [US2] Gerar `compartilhar-v1.png` a partir de `scripts/compartilhar.svg` no navegador headless (fontes do site carregadas), conferir tamanho < 300 KB e ver a imagem inteira e o recorte quadrado
- [X] T014 [US2] Gerar no `scripts/gerar-paginas.js` o bloco de metadados da página inicial (contracts/interface.md C3, textos de C2) e substituí-lo em `index.html` entre `<!-- metadados:inicio -->` e `<!-- metadados:fim -->` (criar os marcadores no lugar de `<title>` e da `description` atuais)
- [X] T015 [US2] Acrescentar em `vercel.json` cache longo e `immutable` para `/compartilhar-v1.png`, como em `/mapas/(.*)`
- [X] T016 [US2] Rodar o gerador e `node scripts/verificar.js` (`metadados` ok); conferir no navegador que a capa continua igual e sem erros; commit da fase

**Checkpoint**: Histórias 1 e 2 funcionando

---

## Phase 5: User Story 3 - Buscadores encontram e entendem o site (Priority: P2)

**Goal**: `robots.txt`, `sitemap.xml`, endereço com barra final e página 404 (FR-009 a FR-012)

**Independent Test**: quickstart.md seção 1 e, na prévia, seção 3 (`robots.txt`, `sitemap.xml`,
`X-Robots-Tag`, 404)

### Tests for User Story 3

- [X] T017 [US3] Acrescentar a regra `sitemap` em `scripts/verificar.js` (research.md D10, data-model.md `Mapa do site e robots`): endereços começam pelo `DOMINIO`, sem `#`, cada um corresponde a um arquivo existente; `robots.txt` aponta para `<DOMINIO>/sitemap.xml`; `404.html` existe; confirmar que falha

### Implementation for User Story 3

- [X] T018 [US3] Gerar `robots.txt` e `sitemap.xml` em `scripts/gerar-paginas.js` (por ora só com `<DOMINIO>/`), conforme research.md D9
- [X] T019 [US3] Gerar `404.html` em `scripts/gerar-paginas.js`, sem JavaScript, com o cabeçalho e o rodapé copiados de `index.html` (T007) e os textos de contracts/interface.md C2, usando caminhos absolutos para CSS, fontes e favicon; incluí-la na comparação da regra `paginas` quando ela existir (T023)
- [X] T020 [P] [US3] Acrescentar `"trailingSlash": true` em `vercel.json` e confirmar que a regra `vercel` de `scripts/verificar.js` continua aceitando o arquivo
- [X] T021 [US3] Incluir `404.html` na varredura de `estilos-inline` em `scripts/verificar.js`; rodar o gerador e a verificação (todas `ok`); abrir `404.html` no navegador em 360 px; commit da fase

**Checkpoint**: Histórias 1 a 3 funcionando

---

## Phase 6: User Story 4 - Cada capítulo pode ser encontrado diretamente (Priority: P3)

**Goal**: 1.189 páginas `/ler/<livro>/<cap>/`, botão "Compartilhar" e pesquisa vinda de fora
(FR-014 a FR-016, FR-014a a FR-014e)

**Independent Test**: quickstart.md seção 2, itens 6 a 17

### Governança

- [X] T022 [US4] Emendar `.specify/memory/constitution.md` para a versão 1.1.0 (research.md D11): o Princípio II passa a permitir páginas estáticas geradas por script local a partir de `data/`, commitadas e publicadas sem build, mantendo o hash como navegação do leitor; atualizar a data de emenda e registrar o relatório de impacto na mensagem do commit; commit isolado

### Tests for User Story 4

- [X] T023 [US4] Acrescentar a regra `paginas` em `scripts/verificar.js` (research.md D10): gera em memória as 1.189 páginas, o `sitemap.xml`, o `robots.txt` e o bloco de metadados, e compara com o disco ignorando CRLF/LF; acusa arquivos faltando, sobrando ou diferentes; estender `estilos-inline` a `ler/` acusando também qualquer `<script>`; confirmar que falha

### Implementation for User Story 4

- [X] T024 [US4] Gerar em `scripts/gerar-paginas.js` a página de capítulo conforme contracts/interface.md C4 e data-model.md (`Página de capítulo.caminho`, `.titulo`, `.descricao`, `.texto`, `.anterior`, `.seguinte`, `.leitor`; `Metadados de compartilhamento` da coluna "Página de capítulo"), com cabeçalho e rodapé copiados dos marcadores de `index.html` (T007, research.md D12), apagando e recriando `ler/` a cada execução (FR-015)
- [X] T025 [US4] Acrescentar ao `sitemap.xml` os 1.189 endereços de capítulo na ordem da Bíblia (total 1.190)
- [X] T026 [P] [US4] Acrescentar em `css/estilo.css` o que a página gerada precisar além das classes atuais (ações da página `/ler/`), sem estilos inline
- [X] T027 [US4] Rodar `node scripts/gerar-paginas.js` duas vezes e confirmar que a segunda não muda nada (`git status`); rodar `node scripts/verificar.js` (`paginas` ok)
- [X] T028 [P] [US4] Ler `?q=` em `js/iniciar.js` ao carregar (research.md D5, data-model.md `Pesquisa vinda de fora.q`): termo não vazio preenche `#q` e chama `search()`; depois remove `?q=` com `history.replaceState`, mantendo o hash
- [X] T029 [US4] Acrescentar o botão "Compartilhar" na tela de capítulo em `js/biblia.js` e seus eventos (research.md D6, estados em data-model.md `Compartilhamento a partir do leitor`, textos de contracts/interface.md C2), com região `aria-live` para "Link copiado" e o campo de cópia manual; estilos em `css/estilo.css` (44 px, contraste AA nos dois temas)
- [X] T030 [US4] Conferir no navegador os itens 6 a 17 do quickstart.md, em 1280 px e 360 px, temas claro e escuro, com JavaScript ligado e desligado em `/ler/joao/3/`; medir o contraste do botão novo; commit da fase (incluindo `ler/`, `sitemap.xml` e `robots.txt` gerados)

**Checkpoint**: todas as histórias funcionando e conferidas localmente

---

## Phase 7: Polish & Cross-Cutting Concerns

- [ ] T031 Atualizar `CLAUDE.md`: estrutura de arquivos (`js/texto.js`, `ler/`, `404.html`, `robots.txt`, `sitemap.xml`, `compartilhar-v1.png`, `scripts/gerar-paginas.js`, `scripts/compartilhar.svg`, `.gitattributes`), ordem dos scripts, rota `/ler/<livro>/<cap>/` e `/?q=` na seção 3.3, quando rodar o gerador (contracts/interface.md C5) na seção 3.6, onde trocar o domínio, e o item 2 da seção 6 como concluído
- [ ] T032 Rodar `node scripts/gerar-paginas.js` e `node scripts/verificar.js` (todas as regras `ok`, < 10 s) e repassar a seção 2 inteira do quickstart.md; revisar os textos novos pelo guia de voz; commit
- [ ] T033 Enviar a branch `002-seo-compartilhamento` ao GitHub e abrir o pull request para a `main`
- [ ] T034 Conferir a prévia da Vercel pela seção 3 do quickstart.md (cabeçalhos, `X-Robots-Tag: noindex`, redirecionamento com barra, 404, `robots.txt`, 1.190 endereços no sitemap, imagem com cache longo); testar com `curl` todos os 1.190 endereços do sitemap trocando o domínio pelo da prévia, todos com resposta 200 (SC-008) e no navegador com console limpo; marcar no PR
- [ ] T035 Com aprovação do responsável, fazer o merge na `main` e conferir a produção pela seção 4 do quickstart.md (sitemap com amostra de 20 endereços com resposta 200; prévias em 3 validadores ou aplicativos)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Fase 1)**: sem dependências
- **Foundational (Fase 2)**: depende da Fase 1; bloqueia as Histórias 2 a 4
- **US1 (Fase 3)**: depende só de T002–T005 (o título usa `BY` e `ROUTES`); pode vir antes do gerador
- **US2 (Fase 4)**: depende da Fase 2 (gerador)
- **US3 (Fase 5)**: depende da Fase 2; usa o `DOMINIO`
- **US4 (Fase 6)**: depende das Fases 2, 4 (metadados e imagem) e 5 (sitemap); T022 antes de tudo na fase
- **Polish (Fase 7)**: depende de todas as histórias

### Within Each User Story

- Regra de verificação antes da implementação, falhando até ela terminar
- Gerador antes de rodar a verificação
- Conferência no navegador e commit fecham cada fase

### Parallel Opportunities

- T012 (SVG) em paralelo com T011 e T014
- T020 (`vercel.json`) em paralelo com T018 e T019
- T026 (CSS), T028 (`iniciar.js`) em paralelo com T024 (gerador)

---

## Parallel Example: User Story 4

```text
Depois de T023:
  T024 gerador das páginas (scripts/gerar-paginas.js)
  T026 estilos da página gerada (css/estilo.css)
  T028 pesquisa vinda de ?q= (js/iniciar.js)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Fases 1 e 2 (texto compartilhado, sem mudança visível)
2. Fase 3: título da aba
3. Parar e conferir: já é útil para todo leitor

### Incremental Delivery

1. US1 → título da aba
2. US2 → prévia da página inicial (todo link compartilhado já mostra o cartão geral)
3. US3 → buscadores
4. US4 → páginas de capítulo, botão "Compartilhar" e pesquisa vinda de fora
5. Polish → documentação, prévia na Vercel, merge

---

## Notes

- Nunca editar `ler/`, `sitemap.xml`, `robots.txt` nem o bloco de metadados de `index.html` à mão:
  rodar o gerador
- `data/` não muda em nenhuma tarefa (Princípio III)
- Commit ao fim de cada fase; push só em T033
