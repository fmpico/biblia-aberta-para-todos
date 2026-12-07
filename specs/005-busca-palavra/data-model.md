# Data Model: Busca por palavra

Nada é gravado no aparelho além do cache HTTP de sempre. Tudo abaixo vive na memória da página.

## Texto preparado (`PREP`)

Montado uma vez, na primeira busca, a partir dos 66 livros de `data/`.

| Campo | Tipo | Regras |
|---|---|---|
| `livros` | lista na ordem de `BOOKS` | Um item por livro: `{id, at}` (`at` = Antigo Testamento) |
| `vs` | lista de versículos | Um item por versículo, na ordem da Bíblia: `{b, c, n, t, s}` |
| `vs[i].b`, `.c`, `.n` | id do livro, capítulo, número | Como em `data/` |
| `vs[i].t` | texto original | Exatamente o texto de `data/` (com `⟨⟩`, `⟦n⟧`, `¶`) |
| `vs[i].s` | texto comparável | Mesmo comprimento de `t`; minúsculas sem acento; marcas, hífen e apóstrofo como espaço |

Estados: `vazio` → `carregando` (progresso de 0 a 66 livros) → `pronto`; ou `falhou` (botão "Tentar
de novo" volta a `carregando`, reaproveitando os livros já recebidos).

## Termo (`Consulta`)

| Campo | Tipo | Regras |
|---|---|---|
| `bruto` | texto | O que o leitor digitou, sem espaços nas pontas |
| `palavras` | lista | Palavras soltas normalizadas, sem as palavras comuns; a comparação com a lista usa a forma digitada em minúsculas, com acento (research R4) |
| `prefixos` | conjunto | Palavras soltas que terminavam em `*` |
| `expressoes` | lista de listas | Cada expressão entre aspas, normalizada, com as palavras comuns mantidas |
| `valida` | sim/não | Não quando não sobra palavra útil nem expressão, ou só palavras de 1 letra (o mínimo é 2, para aceitar “fé”, “pó” e “Jó”) |

## Resultado

| Campo | Tipo | Regras |
|---|---|---|
| `itens` | lista de índices em `PREP.vs` | Na ordem da Bíblia; versículos que atendem a todas as palavras e expressões |
| `porLivro` | mapa id → total | Contagem por livro, para os botões do filtro |
| `totalAT`, `totalNT` | números | Totais por Testamento |
| `faixas` (por item, sob demanda) | lista `[início, fim]` | Posições a destacar em `t` (as mesmas em `s`) |

## Filtro

`toda` (padrão) | `at` | `nt` | id de livro. Um livro implica o Testamento dele na tela. Mudar o filtro
não refaz a busca, só filtra `itens`.

## Endereço

`#busca-<termo>[~<filtro>]` (research R5). Ler e escrever o endereço são operações inversas: abrir
o endereço gerado restaura o mesmo termo e o mesmo filtro.

## Página da lista

50 versículos por vez; "Mostrar mais" acrescenta mais 50. Mudar o filtro volta aos primeiros 50.
