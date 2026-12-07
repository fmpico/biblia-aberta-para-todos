# Implementation Plan: Plano de leitura

**Branch**: `003-plano-leitura` | **Date**: 2026-12-07 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/003-plano-leitura/spec.md`

## Summary

Dar ao leitor um caminho diário pela Bíblia: três planos fixos ("A Bíblia em um ano", com Antigo e
Novo Testamento lado a lado; "O Novo Testamento em 90 dias"; "Os Evangelhos em 30 dias"), uma
página de planos, a página do plano com o dia atual no ritmo do leitor, a leitura de hoje na capa
ao lado de "Continuar" e o item "Planos" no cabeçalho de todo o site. Os dias são calculados no
navegador a partir da lista de livros, sem listas de terceiros. O andamento fica no `localStorage`,
com marcas próprias do plano; "Li este capítulo" marca no plano e no site, e deixar, trocar ou
recomeçar nunca apaga os capítulos lidos. A arquitetura continua sem build: um script clássico novo
(`js/planos.js`), ganchos pequenos em `biblia.js`, o cabeçalho novo copiado para as páginas `/ler/`
pelo gerador existente e uma regra nova no `verificar.js`.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES2020 em scripts clássicos; Node 18+ só para os
scripts locais.

**Primary Dependencies**: nenhuma.

**Storage**: `localStorage`: chave nova `biblia-plano` (data-model.md); `biblia-lidos` e
`biblia-ultimo` sem mudança de formato.

**Testing**: `node scripts/verificar.js` (regra nova `planos`; `paginas` cobre o cabeçalho) + roteiro
em [quickstart.md](quickstart.md) + prévia na Vercel.

**Target Platform**: site estático na Vercel; celular a partir de 360 px e computador; temas claro e
escuro.

**Project Type**: site estático (web), sem backend.

**Performance Goals**: montar os dias de qualquer plano e desenhar a tela em menos de 50 ms num
celular comum (1.189 capítulos, cálculo linear); nenhum arquivo de dados novo a baixar.

**Constraints**: sem build, sem dependências, sem módulos; CSP sem `'unsafe-inline'` (nada de
`style=`, `<style>`, `on*=` ou `<script>` inline; confirmações sem `confirm()`); texto bíblico
inalterado; hashes existentes preservados; quem nunca usa um plano não vê mudança além do item
"Planos" e do convite na capa.

**Scale/Scope**: 3 planos (365, 90 e 30 dias), 3 telas novas por hash, 1 script novo, mudanças em
`biblia.js`, `index.html`, `estilo.css`, `verificar.js`, `CLAUDE.md` e 1.189 páginas `/ler/`
regeradas (só o cabeçalho).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como o plano cumpre | Situação |
|---|---|---|
| I. Simplicidade sem build | `js/planos.js` é script clássico carregado em ordem; nenhum pacote, nenhuma etapa de build; o gerador local já existente só é rodado de novo. | Passa |
| II. Site estático, serviços externos opcionais | Navegação do leitor por hash (`#planos`, `#plano-…`); andamento no `localStorage`; nada de servidor nem conta. As páginas `/ler/` continuam geradas e sem JavaScript, só com o cabeçalho novo. | Passa |
| III. Fidelidade ao texto e às licenças | Os planos só referenciam capítulos; nenhum texto bíblico é alterado ou copiado; créditos intactos. As divisões são calculadas pelo site. | Passa |
| IV. Voz clara e acolhedora | Textos de C2 com "você", botões com verbo, frases curtas; linha do calendário sem cobrança ("Siga no seu ritmo"). | Passa |
| V. Celular e acessibilidade primeiro | 360 px, alvos de 44 px, foco visível, confirmação acessível por teclado, estado "lido" em texto e não só cor, contraste AA, título da aba por tela. | Passa |
| VI. Verificação no navegador | Roteiro do quickstart (17 itens) local e na prévia, com console limpo. | Passa |
| Fluxo: branch por feature, commit por etapa | Branch `003-plano-leitura`; commit por fase; prévia antes do merge. | Passa |

**Reavaliação pós-design (Fase 1):** sem violações. A avaliação de `js/planos.js` em Node pelo
`verificar.js` segue o mesmo padrão de `texto.js` e só ocorre no computador do desenvolvedor.

## Project Structure

### Documentation (this feature)

```text
specs/003-plano-leitura/
├── plan.md              # Este arquivo
├── research.md          # Decisões D1 a D10
├── data-model.md        # Plano, dia, plano em andamento, derivados
├── quickstart.md        # Roteiro de validação
├── contracts/
│   └── interface.md     # Endereços, textos, armazenamento, cabeçalho, comandos
├── checklists/
│   └── requirements.md
└── tasks.md             # Gerado por /speckit-tasks
```

### Source Code (repository root)

```text
index.html             # nav com "Planos"; carrega js/planos.js depois de biblia.js
js/planos.js           # novo; PLANOS, diasDoPlano(), andamento (ler/gravar/validar), telas e bloco da capa
js/biblia.js           # route()/tituloTela() com os hashes de plano; read() com botão do plano e "Próximo da leitura de hoje"; capa() com a leitura de hoje
css/estilo.css         # cartões de plano, lista de dias, capítulos do dia, painel de confirmação, bloco da capa
scripts/verificar.js   # regra planos
ler/**, 404.html       # regerados (cabeçalho)
CLAUDE.md              # rotas #planos, script novo, chave biblia-plano, item 5 da seção 6 concluído
```

**Structure Decision**: estrutura atual com um script novo. Ordem dos scripts: `texto.js` →
`biblia.js` → `planos.js` → `mapas-dados.js` → `mapas.js` → `iniciar.js`.

## Ordem de implementação sugerida

1. **Base:** `js/planos.js` com `PLANOS` e `diasDoPlano()`, regra `planos` no `verificar.js` (falha
   primeiro), andamento com validação; item "Planos" no cabeçalho e regeneração das páginas.
2. **P1 – Escolher e ler** (História 1): `#planos`, começar, página do plano com a leitura de hoje,
   botão do leitor seguindo o plano, "Próximo da leitura de hoje".
3. **P1 – Capa** (História 2): bloco "Leitura de hoje" e os dois botões; convite sem plano; plano
   concluído.
4. **P2 – Andamento** (História 3): porcentagem, dias restantes, lista de dias, dia avulso, linha do
   calendário.
5. **P3 – Trocar, recomeçar, deixar** (História 4): painel de confirmação.
6. **Documentação**, verificação, roteiro local, prévia na Vercel, merge.

## Complexity Tracking

Nenhuma violação da constituição.
