# Implementation Plan: SEO e compartilhamento

**Branch**: `002-seo-compartilhamento` | **Date**: 2026-12-07 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/002-seo-compartilhamento/spec.md`

## Summary

Fazer o site ser encontrado e bem apresentado fora dele: título da aba por tela, metadados de
prévia (Open Graph e cartão do X) com uma imagem própria, `robots.txt`, `sitemap.xml` e 1.189
páginas estáticas de capítulo em `/ler/<livro>/<cap>/`, legíveis sem JavaScript. No leitor, um
botão "Compartilhar" envia o endereço próprio do capítulo, e a pesquisa passa a aceitar `?q=` vindo
das páginas geradas. A arquitetura continua sem build: um script local em Node, sem dependências,
gera `ler/`, o sitemap, o robots e os metadados da página inicial, e o resultado é commitado. As
funções que montam o texto saem de `biblia.js` para `js/texto.js`, usadas pelo leitor e pelo
gerador, para as duas saídas não divergirem.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES2020 em scripts clássicos; Node 18+ só para os
scripts locais (`gerar-paginas.js`, `verificar.js`).

**Primary Dependencies**: nenhuma. Google Fonts como recurso externo opcional (já usado).

**Storage**: arquivos estáticos: `ler/` (gerado, commitado), `sitemap.xml`, `robots.txt`,
`compartilhar-v1.png`, `404.html`. `localStorage` sem mudança.

**Testing**: `node scripts/verificar.js` (regras novas `paginas`, `metadados`, `sitemap`) + roteiro
em [quickstart.md](quickstart.md) + conferência na prévia da Vercel com `curl` e navegador.

**Target Platform**: site estático na Vercel; navegadores de celular (a partir de 360 px) e
computador, temas claro e escuro; robôs de buscadores e de aplicativos de mensagem.

**Project Type**: site estático (web), sem backend.

**Performance Goals**: página de capítulo legível sem JavaScript e sem pedidos além de CSS, fontes
e favicon; geração das 1.189 páginas em poucos segundos; verificação em menos de 10 s.

**Constraints**: sem build na Vercel, sem dependências, sem módulos; CSP sem `'unsafe-inline'`
(nenhum `<script>`, `<style>`, `style=` ou `on*=` nas páginas geradas); texto da ONBV inalterado;
links `#hash` preservados; saída do gerador determinística.

**Scale/Scope**: 1.189 páginas geradas (cerca de 8 a 10 MB no total), 1 script novo de página
(`js/texto.js`), 1 gerador, mudanças em `biblia.js`, `iniciar.js`, `index.html`, `estilo.css`,
`vercel.json`, `verificar.js`, `CLAUDE.md` e na constituição.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como o plano cumpre | Situação |
|---|---|---|
| I. Simplicidade sem build | Só HTML, CSS e JS clássicos. O gerador é ferramenta local em `scripts/`, sem dependências, fora da publicação; o resultado é commitado, sem build na Vercel. `js/texto.js` é script clássico carregado em ordem. | Passa |
| II. Site estático, serviços externos opcionais | O leitor continua navegando por hash, carregando `data/` sob demanda e guardando o progresso em `localStorage`. As páginas `/ler/` são uma entrada a mais, sem servidor. **Exige emenda** ao princípio (v1.1.0, D11), feita antes da História 4. | Passa com emenda |
| III. Fidelidade ao texto e às licenças | O texto das páginas vem de `data/` pela mesma função do leitor; crédito integral em todas as páginas `/ler/`; `data/` intocado; regra `paginas` confere que nada diverge. | Passa |
| IV. Voz clara e acolhedora | Textos novos (C2) seguem o guia 5.4: "você" implícito, verbos nos botões ("Compartilhar", "Ler no leitor do site"), frases curtas. | Passa |
| V. Celular e acessibilidade primeiro | Botão com 44 px e rótulo; "Link copiado" em `aria-live`; páginas `/ler/` com `lang`, cabeçalho, foco visível e o CSS do site em 360 px; título da aba ajuda leitores de tela. | Passa |
| VI. Verificação no navegador | Roteiro cobre título, compartilhar, páginas `/ler/` (com e sem JavaScript), pesquisa vinda de fora e a prévia na Vercel com console limpo. | Passa |
| Fluxo: branch por feature, commit por etapa | Branch `002-seo-compartilhamento`; commit por fase; prévia antes do merge na `main`. | Passa |

**Reavaliação pós-design (Fase 1):** sem violações além da emenda prevista. O `new Function` dos
scripts locais roda só no computador do desenvolvedor, como no `verificar.js`. A pesquisa vinda de
`?q=` reutiliza `search()`, que já escapa tudo o que exibe.

## Project Structure

### Documentation (this feature)

```text
specs/002-seo-compartilhamento/
├── plan.md              # Este arquivo
├── research.md          # Decisões D1 a D11
├── data-model.md        # Tela, página de capítulo, metadados, domínio, sitemap
├── quickstart.md        # Roteiro de validação
├── contracts/
│   └── interface.md     # Endereços, textos canônicos, formato das páginas, comandos
├── checklists/
│   └── requirements.md
└── tasks.md             # Gerado por /speckit-tasks
```

### Source Code (repository root)

```text
index.html             # carrega js/texto.js antes de biblia.js; bloco de metadados gerado
404.html               # novo; página "não encontrada" sem JavaScript
robots.txt             # gerado
sitemap.xml            # gerado
compartilhar-v1.png    # imagem de compartilhamento (1200×630)
ler/<livro>/<cap>/index.html   # gerado, 1.189 páginas
css/estilo.css         # botão Compartilhar, aviso "Link copiado", ações da página /ler/
js/texto.js            # novo; RAW, BOOKS, BY, TOTAL, ORDEM, key, esc, vtext, verses (modo de nota)
js/biblia.js           # sem as funções movidas; tituloTela() em route(); botão Compartilhar
js/iniciar.js          # pesquisa vinda de ?q=
vercel.json            # trailingSlash; cache longo para compartilhar-v1.png
.gitattributes         # novo; eol=lf nos arquivos gerados
scripts/gerar-paginas.js   # novo; gerador (DOMINIO)
scripts/compartilhar.svg   # novo; fonte da imagem
scripts/verificar.js   # regras paginas, metadados, sitemap; estilos-inline cobre ler/ e 404.html
.specify/memory/constitution.md   # emenda v1.1.0 ao Princípio II
CLAUDE.md              # estrutura, gerador, quando rodá-lo, item 2 da seção 6 concluído
```

**Structure Decision**: estrutura atual, mais a pasta gerada `ler/` e arquivos na raiz que os
buscadores esperam ali (`robots.txt`, `sitemap.xml`, `404.html`). Ordem dos scripts:
`texto.js` → `biblia.js` → `mapas-dados.js` → `mapas.js` → `iniciar.js`.

## Ordem de implementação sugerida

1. **Base:** `js/texto.js` (refatoração sem mudança visível, conferida no navegador) e o esqueleto
   do gerador com o `DOMINIO`.
2. **P1 – Título da aba** (História 1).
3. **P1 – Prévia de compartilhamento** (História 2): imagem, bloco de metadados, cache da imagem.
4. **P2 – Buscadores** (História 3): `robots.txt`, `sitemap.xml` (só com `/` por enquanto),
   `trailingSlash`, `404.html`, regras `metadados` e `sitemap`.
5. **P3 – Páginas de capítulo** (História 4): emenda da constituição, geração de `ler/`, sitemap
   completo, regra `paginas`, pesquisa por `?q=`, botão "Compartilhar".
6. **Documentação** (CLAUDE.md), verificação, roteiro local, prévia na Vercel, merge.

## Complexity Tracking

| Violação | Por que é necessária | Alternativa mais simples descartada porque |
|---|---|---|
| Páginas estáticas fora da navegação por hash (Princípio II) | Buscadores e aplicativos de mensagem ignoram o hash; sem endereços próprios, nenhum capítulo aparece em buscas nem tem prévia própria (Clarifications) | Só a página inicial indexada (opção A da clarificação): não alcança quem busca "Salmo 23" ou "João 3" |
| 1.189 arquivos gerados commitados | Publicar sem build na Vercel (Princípio I) | Gerar na Vercel a cada deploy: cria etapa de build (opção C da clarificação) |
