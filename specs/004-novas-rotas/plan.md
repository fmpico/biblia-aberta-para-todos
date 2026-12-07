# Implementation Plan: Novas rotas de mapa

**Branch**: `004-novas-rotas` | **Date**: 2026-12-07 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/004-novas-rotas/spec.md`

## Summary

Quatro rotas interativas novas, entregues uma por vez: "Elias e Eliseu" e "Os reinos de Israel e
Judá" no mapa desenhado `reino`, "O exílio e o retorno" no mapa `mundo` e "As sete igrejas do
Apocalipse" no mapa `mediterraneo`. O site passa de 11 para 15 mapas interativos. Todo o conteúdo
entra como dados em `js/mapas-dados.js`, no formato das rotas atuais (lugares em longitude e
latitude, percurso, passos com versículo de `data/`, áreas coloridas nos reinos), e as rotas novas
entram no laço de conversão do fim do arquivo e em `GRUPOS`, com o grupo novo "Exílio e retorno".
A única mudança no visualizador (`js/mapas.js`) é aceitar percursos extras numa rota (campo opcional
`extra`), para as duas linhas do exílio, e não perder o andamento quando um passo fica fora do
percurso principal; as rotas atuais são desenhadas exatamente como hoje. A verificação ganha duas
regras para todas as rotas (narração de até 30 palavras e lugares dentro do mapa) e confere os
percursos extras; o único texto atual fora da regra, o passo de Siló em "As 12 tribos", é encurtado.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES2020 em scripts clássicos; Node 18+ só para os
scripts locais.

**Primary Dependencies**: nenhuma.

**Storage**: nenhum armazenamento novo; os versículos dos passos vêm de `data/<livro>.json`, já
carregados sob demanda.

**Testing**: `node scripts/verificar.js` (regras novas `narracao`, `limites` e `percursos`; as
regras `titulos`, `versiculos` e `grupos` cobrem as rotas novas sem mudança) + roteiro em
[quickstart.md](quickstart.md) + prévia na Vercel.

**Target Platform**: site estático na Vercel; celular a partir de 360 px e computador; temas claro e
escuro.

**Project Type**: site estático (web), sem backend.

**Performance Goals**: cada rota nova desenha e troca de passo tão rápido quanto as atuais (o
desenho é o mesmo; até 15 passos e cerca de 20 lugares por rota); nenhum arquivo novo a baixar além
dos livros dos versículos.

**Constraints**: sem build, sem dependências, sem módulos; CSP sem `'unsafe-inline'` (estilos novos
em `css/estilo.css`, atributos SVG calculados como nas rotas atuais); texto da ONBV nunca alterado;
mapa `reino` sem mudança de extensão (a rota de Davi não muda).

**Scale/Scope**: 4 rotas, cerca de 48 passos novos, 1 grupo novo, 1 campo opcional novo no formato
das rotas, 3 regras novas na verificação, 1 narração atual encurtada.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como o plano cumpre | Situação |
|---|---|---|
| I. Simplicidade sem build | Só dados novos em `mapas-dados.js`, um campo opcional (`extra`) e poucas linhas em `mapas.js`; nenhum arquivo JS novo, nenhuma dependência. A alternativa mais simples (uma linha só) foi rejeitada pelo responsável no clarify; o campo opcional é o menor acréscimo que a atende. | ✅ |
| II. Site estático | Rotas com endereço próprio `#mapa-<id>`; nenhum serviço externo; nada no `localStorage`. | ✅ |
| III. Fidelidade ao texto (INEGOCIÁVEL) | Versículos lidos de `data/` na hora do passo (regra `versiculos`); `data/` intocado; nomes na grafia da NBV conferida no texto (research R3). Mapas desenhados, com o crédito atual dos mapas próprios. | ✅ |
| IV. Voz | Introduções começando pela história, títulos que contam o acontecimento, narração no presente com até 30 palavras (regras `titulos` e `narracao`), "localização incerta" e "a.C." conforme 5.4. | ✅ |
| V. Celular e acessibilidade | O visualizador atual (arrastar, pinça, botões de zoom, lista de passos em texto, `aria-live` no cartão do passo) serve às rotas novas. As duas linhas do exílio diferem por cor **e** traço, com legenda escrita; reinos com rótulo escrito além da cor; contraste AA conferido nos dois temas. | ✅ |
| VI. Verificação no navegador | Quickstart com as quatro rotas em 360 px e 1280 px, claro e escuro, console sem erros, localmente e na prévia. | ✅ |
| Restrição: rotas em `mapas-dados.js` e na conversão | Os quatro ids entram no segundo laço de conversão (o de `mapa-davi` e `mapa-mundo-at`), porque os mapas `reino` e `mundo` são declarados depois do laço geral. | ✅ |

Nenhuma violação; a tabela de complexidade fica vazia.

## Project Structure

### Documentation (this feature)

```text
specs/004-novas-rotas/
├── plan.md              # Este arquivo
├── research.md          # Fase 0
├── data-model.md        # Fase 1
├── quickstart.md        # Fase 1
├── contracts/
│   └── interface.md     # Fase 1: endereços, formato da rota, regras da verificação
├── checklists/
│   └── requirements.md
└── tasks.md             # Fase 2 (/speckit-tasks)
```

### Source Code (repository root)

```text
js/
├── mapas-dados.js   # 4 rotas novas em ROUTES; ids no 2º laço de conversão; GRUPOS com
│                    # "Exílio e retorno"; narração de Siló encurtada
└── mapas.js         # percursos extras (campo `extra`) e andamento de passos fora do percurso
css/
└── estilo.css       # classe da linha extra (cor e traço próprios, temas claro e escuro)
scripts/
└── verificar.js     # regras novas: narracao, limites, percursos
CLAUDE.md            # seção 2 (15 rotas), 3.5 (campo `extra`), 6 (item 4 concluído)
```

**Structure Decision**: o mesmo site estático de sempre. As rotas são dados; a única lógica nova é
desenhar percursos extras. `index.html`, `ler/` e o gerador não mudam (a contagem de mapas da capa é
calculada por `Object.keys(ROUTES).length`).

## Complexity Tracking

Nenhuma violação a justificar.

## Post-design Constitution Check

Refeita depois de research, data-model e contrato: o formato `extra` é opcional e ignorado pelas
rotas atuais; as regras novas reforçam os princípios III e IV; a legenda escrita das linhas atende o
V. Situação: ✅ em todos os princípios.
