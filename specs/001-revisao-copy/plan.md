# Implementation Plan: Revisão de copy do site

**Branch**: `001-revisao-copy` | **Date**: 2026-12-07 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-revisao-copy/spec.md`

## Summary

Aplicar a revisão de copy da seção 5.3 do CLAUDE.md: capa com três caminhos e contadores que não
desanimam, nomes consistentes ("Livros", "← Todos os livros", "Li este capítulo"), pesquisa com
sugestão de livro, rodapé de uma linha com créditos expansíveis, página de mapas em grupos
históricos, cinco introduções de rota e 51 títulos de passo novos. Junto, endurecer a publicação
na Vercel com cabeçalhos de segurança (CSP sem estilos inline) e criar um script de verificação
sem dependências. A abordagem mantém o site sem build: muda HTML, CSS, os scripts clássicos e os
dados dos mapas, e acrescenta `scripts/verificar.js`, que não é publicado.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES2020 em scripts clássicos (navegadores atuais);
Node 18+ só para o script de verificação local.

**Primary Dependencies**: nenhuma. Google Fonts (CSS e fontes) como recurso externo opcional.

**Storage**: `localStorage` (`biblia-lidos`, `biblia-ultimo`), sem mudança de formato; texto
bíblico em `data/*.json`, sem mudança.

**Testing**: `node scripts/verificar.js` (regras de dados e configuração) + roteiro manual em
[quickstart.md](quickstart.md) + conferência numa prévia da Vercel.

**Target Platform**: site estático na Vercel; navegadores de celular (a partir de 360 px) e
computador, temas claro e escuro.

**Project Type**: site estático (web), sem backend.

**Performance Goals**: nenhuma mudança de carregamento; verificação automática em menos de 10 s.

**Constraints**: sem build, sem dependências, sem módulos; CSP sem `'unsafe-inline'`; texto da
ONBV inalterado; links `#hash` existentes preservados.

**Scale/Scope**: 4 arquivos de código (`index.html`, `css/estilo.css`, `js/biblia.js`,
`js/mapas.js`), 1 de dados (`js/mapas-dados.js`), 1 de configuração (`vercel.json`), 1 script
novo; cerca de 80 textos alterados.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como o plano cumpre | Situação |
|---|---|---|
| I. Simplicidade sem build | Só HTML, CSS e JS clássicos. `scripts/verificar.js` é ferramenta local em `scripts/`, fora da publicação, sem dependências. | Passa |
| II. Site estático, serviços externos opcionais | Nenhum serviço novo; hash, JSON por livro e `localStorage` mantidos. | Passa |
| III. Fidelidade ao texto e às licenças | `data/` intocado; crédito integral a 1 toque em todas as páginas (`<details>`); créditos de Shepherd mantidos. Versículos dos passos continuam vindo de `data/`. | Passa |
| IV. Voz clara e acolhedora | Todos os textos novos vêm da seção 5.3 ou seguem 5.4 (presente, "você", verbo nos botões). | Passa |
| V. Celular e acessibilidade primeiro | `<details>` nativo; `aria-pressed` no botão de lido; rótulos atualizados; roteiro confere 360 px. | Passa |
| VI. Verificação no navegador | quickstart.md cobre capa, leitura, pesquisa com erro e dois mapas, local e na prévia. | Passa |
| Fluxo: branch por feature, commit por etapa | Branch `001-revisao-copy`; commits por grupo de tarefas; merge na `main` após a prévia. | Passa |

**Reavaliação pós-design (Fase 1):** sem violações. O `new Function` usado pelo script de
verificação roda só no computador do desenvolvedor e não é publicado, então não conflita com a
CSP do site.

## Project Structure

### Documentation (this feature)

```text
specs/001-revisao-copy/
├── plan.md              # Este arquivo
├── research.md          # Decisões D1 a D9
├── data-model.md        # Rotas, GRUPOS, progresso, estados da capa
├── quickstart.md        # Roteiro de validação (FR-026)
├── contracts/
│   └── interface.md     # Hashes, textos canônicos, cabeçalhos, script de verificação
├── checklists/
│   └── requirements.md
└── tasks.md             # Gerado por /speckit-tasks
```

### Source Code (repository root)

```text
index.html            # capa (título, subtítulo, 3 caminhos, contadores), menu "Livros",
                      # placeholder da pesquisa, rodapé de uma linha + <details>; sem style=
css/estilo.css        # classes novas para os antigos estilos inline, capa, grupos de mapas,
                      # rodapé, sugestão de pesquisa
js/biblia.js          # capa (estados e "Continuar"), textos de navegação, botão "Li este
                      # capítulo", "lidos", pesquisa com sugestão, barra de progresso via CSSOM
js/mapas-dados.js     # intros, legends, títulos dos passos, nova constante GRUPOS, MAPS ordenado
js/mapas.js           # página de mapas em grupos, etiquetas, legenda + chave padrão, textos
vercel.json           # cabeçalhos de segurança + cache existente
scripts/verificar.js  # novo; verificação local (não publicado)
CLAUDE.md             # documenta GRUPOS (3.5) e o comando de verificação (3.6)
```

**Structure Decision**: estrutura atual do repositório, sem pastas novas além do arquivo em
`scripts/`. Ordem de carregamento dos scripts mantida (`biblia.js` → `mapas-dados.js` →
`mapas.js` → `iniciar.js`); `GRUPOS` fica em `mapas-dados.js`, antes de `MAPS`, que depende dele.

## Ordem de implementação sugerida

1. **Base de segurança e verificação:** `scripts/verificar.js` (regras que já podem falhar) e
   `vercel.json`. Remover estilos inline (D1) antes de qualquer conferência com CSP.
2. **P1 – Capa e "Continuar"** (Histórias 1 e 2).
3. **P2 – Navegação, pesquisa e rodapé** (História 3).
4. **P2 – Página de mapas, introduções e legendas** (História 4).
5. **P3 – Títulos dos passos** (História 5).
6. **Documentação** (CLAUDE.md), verificação automática, roteiro local, prévia na Vercel, merge.

## Complexity Tracking

Sem violações da constituição a justificar.
