# Data Model: Novas rotas de mapa

Todas as entidades vivem em `js/mapas-dados.js`. O formato é o das rotas atuais (CLAUDE.md, 3.5); o
único campo novo é `Rota.extra`.

## Rota (`ROUTES['mapa-<id>']`)

| Campo | Tipo | Regras |
|---|---|---|
| `id` (chave) | texto | `mapa-` + nome curto, sem dígito no fim: `mapa-elias`, `mapa-reinos`, `mapa-exilio`, `mapa-igrejas` |
| `t` | texto | Título da rota; vira o título da aba "<t> · Bíblia Aberta para Todos" |
| `intro` | texto | Começa pela história, numa frase com verbo de ação; sem avisos de incerteza |
| `legend` | texto | Avisos de incerteza e, quando houver, explicação das cores e das linhas |
| `base` | id de `BASES` | `reino` (elias, reinos), `mundo` (exilio), `mediterraneo` (igrejas) |
| `books` | lista de ids de livro | Pelo menos um; a rota aparece em "Mapas deste livro" de cada um |
| `zoom` | número | Ampliação de cada passo, em múltiplos do mapa inteiro |
| `P` | objeto `id → Lugar` | Todo lugar usado em `path`, `extra` ou `S` |
| `path` | lista de ids de `P` | Percurso principal na ordem do relato; vazio na rota dos reinos |
| `extra` | lista de `Percurso` (opcional, **novo**) | Só no exílio; ausente nas demais |
| `S` | lista de `Passo` | 8 a 15 passos (FR-006) |
| `A`, `AP` | cores e polígonos (opcionais) | Só nos reinos: `isr` e `jud` |
| `C` | cidades de apoio (opcional) | `[nome, lon, lat, 'm' se monte]` |

## Lugar (`P[id]`)

`[nome, lon, lat, certeza, lado]`

- `nome`: grafia da NBV (research R3); vazio = ponto de passagem da linha, sem rótulo.
- `lon`, `lat`: graus decimais; convertidos em pixels pelo segundo laço de conversão. Depois da
  conversão, MUST ficar dentro de `0..w` e `0..h` do mapa de base (regra `limites`).
- `certeza`: 1 = provável (marcador cheio), 0 = incerto (marcador vazado).
- `lado`: `'l'` põe o rótulo à esquerda (opcional).

## Percurso extra (`extra[i]`) — novo

`{ids: [id de P, ...], nome: 'texto da legenda'}`

- `ids`: pelo menos 2 lugares, todos existentes em `P` (regra `percursos`).
- `nome`: texto curto da legenda, por exemplo "Deportação de Israel (722 a.C.)".
- Desenhado inteiro, sempre, com cor e traço próprios; não tem andamento.

## Passo (`S[i]`)

`[idDoLugar, título, narração, [livro, capítulo, versículoInicial, versículoFinal]]`

- `idDoLugar`: existe em `P`; pode estar fora de `path` (o andamento mantém o ponto anterior).
- `título`: conta o acontecimento; não repete o nome do lugar (regra `titulos`).
- `narração`: presente, 1 a 2 frases, até 30 palavras (regra `narracao`).
- referência: existe em `data/` (regra `versiculos`).

## Área (`A[id]`, `AP[id]`)

- `A[id]`: cor de preenchimento; `AP[id]`: polígono `[[lon, lat], ...]`.
- Um passo cujo `idDoLugar` é a chave da área destaca o polígono; o `P[id]` correspondente é o
  rótulo escrito da área ("Reino de Israel", "Reino de Judá").

## Grupo (`GRUPOS`)

`[nome, [ids de rota]]`, na ordem da história:

| Grupo | Rotas |
|---|---|
| Patriarcas | mapa-mundo-at, mapa-abraao |
| Êxodo e conquista | mapa-exodo, mapa-tribos |
| Reino | mapa-davi, **mapa-reinos**, **mapa-elias** |
| **Exílio e retorno** (novo) | **mapa-exilio** |
| Jesus | mapa-jesus, mapa-jerusalem |
| Igreja | mapa-paulo, mapa-paulo-2, mapa-paulo-3, mapa-roma, **mapa-igrejas** |

Os reinos vêm antes de Elias: a divisão do reino (c. 930 a.C.) é anterior ao ministério de Elias
(c. 870 a.C.). A spec (FR-009) pede as duas depois de Davi, sem ordem entre elas.
