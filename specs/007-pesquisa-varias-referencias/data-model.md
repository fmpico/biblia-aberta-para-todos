# Data Model: Pesquisa por várias referências

Nada é gravado: tudo vem do texto digitado ou do endereço.

## Parte (resultado de `lerPesquisa`)

| Campo | Tipo | Regras |
|---|---|---|
| `tipo` | `'livro'`, `'cap'`, `'vers'` ou `'erro'` | |
| `livro` | id do livro (`BY`) | presente em `livro`, `cap`, `vers` |
| `c` | número | `cap` e `vers`; de 1 a `BY[livro].n` (fora disso: `erro`) |
| `v`, `w` | números | só `vers`; `w ≥ v` (faixa invertida vira `w = v`); o limite pelo número de versículos do capítulo é aplicado na tela, quando o texto chega |
| `texto` | texto | só `erro`: a parte como foi digitada |
| `msg` | texto | só `erro`: a mensagem (livro não encontrado, capítulo inexistente, começo sem livro, faixa entre capítulos) |
| `sugestao` | id do livro ou nada | só `erro` de livro não encontrado (`sugerirLivro`) |

`lerPesquisa(q)` devolve `{partes, cortadas, temReferencia}`:
- `partes`: no máximo 20, na ordem escrita;
- `cortadas`: quantas passaram do limite;
- `temReferencia`: falso quando nenhuma parte é `livro`, `cap` ou `vers` (vai para a busca por palavra).

## Endereço (`#ver-…`)

| Parte | Forma |
|---|---|
| `livro` | `<id>` (ex.: `atos`) |
| `cap` | `<id>-<c>` (ex.: `salmos-23`) |
| `vers` | `<id>-<c>.<v>` ou `<id>-<c>.<v>-<w>` (ex.: `joao-2.6-10`) |
| `erro` | `!` + `encodeURIComponent(texto)` |

Partes separadas por `;`. `lerHashDeVer(hashDeVer(p))` devolve as mesmas partes (a mensagem do erro é
recalculada a partir do texto).

## Trecho na tela

Título (referência normalizada: "João 2:6-10", "Salmos 23", "Atos"), versículos de `v` a
`min(w, último)`, notas desses versículos, link "Ler no capítulo"; ou a mensagem de erro com sugestão e
"Buscar “<texto>” no texto"; ou, para `livro`, o número de capítulos, "Abrir catálogo de capítulos" e
"Buscar “<nome>” no texto".

## Texto da pesquisa (`textoDaPesquisa`)

As referências normalizadas, separadas por `; ` (as partes com erro entram com o texto original). É o que
o campo mostra na tela `#ver-…` e o que o título usa.
