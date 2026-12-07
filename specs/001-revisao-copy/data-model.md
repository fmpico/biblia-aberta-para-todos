# Modelo de dados: Revisão de copy do site

Feature: `001-revisao-copy` · Data: 2026-12-07

A feature não cria armazenamento novo. Ela altera dados existentes em `js/mapas-dados.js` e
acrescenta uma constante. O texto bíblico em `data/` não muda.

## Rota passo a passo (`ROUTES[id]`, existente)

| Campo | Muda? | Regra |
|---|---|---|
| `t` | não | Título da rota. |
| `intro` | sim, em 5 rotas | Começa pela história, com verbo de ação; sem avisos (FR-016). |
| `legend` | sim, em 4 rotas | Guarda os avisos de incerteza e de fronteiras (FR-017). Exibida junto da chave padrão de marcadores (research D6). |
| `S[i][1]` (título do passo) | sim, 51 passos | Conta o acontecimento; fora de `mapa-jerusalem`, MUST NOT ser igual ao nome do lugar `P[S[i][0]][0]` (comparação sem acentos e sem maiúsculas) (FR-018, FR-019). |
| `S[i][3]` (referência) | não | `[livro, capítulo, vIni, vFim]` MUST existir em `data/<livro>.json`. |

## Grupo de mapas (`GRUPOS`, novo, em `js/mapas-dados.js`)

```
GRUPOS = [ [nomeDoGrupo, [idDaRota, ...]], ... ]
```

- Ordem fixa: Patriarcas → Êxodo e conquista → Reino → Jesus → Igreja (FR-015).
- Cada id de `ROUTES` MUST aparecer em exatamente um grupo; nenhum id inexistente.
- O Atlas histórico não entra em `GRUPOS`: é sempre o último bloco, com todos os itens de `ATLAS`.
- `MAPS` (lista de cartões) segue a ordem de `GRUPOS` e depois `ATLAS`.

## Progresso de leitura (`localStorage`, existente)

| Chave | Formato | Uso |
|---|---|---|
| `biblia-lidos` | JSON, lista de `"<livro>-<cap>"` | Capítulos marcados como lidos. |
| `biblia-ultimo` | `"<livro>-<cap>"` | Último capítulo aberto. |

**Validação ao ler:** um item só vale se o livro existe em `BY` e o capítulo está entre 1 e o total
do livro. Itens inválidos são ignorados (spec, Edge Cases). Valores nunca são inseridos como HTML
sem escape (FR-024).

**Estados da capa:**

| Lidos | Último aberto válido | Capa mostra |
|---|---|---|
| 0 | não | Números do site (FR-003) + "Começar a ler" (principal) + "Primeira vez?…" + "Explorar os mapas" |
| 0 | sim | Números do site + "Continuar: X" (principal) + "Explorar os mapas" |
| ≥ 1 | — | "Você já leu N capítulo(s) (P% da Bíblia)" + "Continuar: X" (principal) + "Explorar os mapas" |
| todos | — | "Você leu a Bíblia inteira! Que tal começar de novo?" com link para Gênesis 1 + "Explorar os mapas" |

Com 1 ou mais lidos sempre existe destino para "Continuar": se o último aberto for inválido ou não
existir, o destino é o primeiro capítulo não lido da Bíblia.

**Destino de "Continuar":** último aberto; se ele estiver lido, o próximo em ordem canônica; se for
Apocalipse 22 e estiver lido, o primeiro não lido da Bíblia.

**Porcentagem:** `floor(N / 1.189 × 100)`; se N ≥ 1 e o resultado for 0, "menos de 1%".

## Botão de capítulo lido (existente)

`não lido` —toque→ `lido` ("✓ Lido") —toque→ `não lido` ("Li este capítulo"). O estado é
exposto também por `aria-pressed`.
