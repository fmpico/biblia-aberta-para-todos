# Contrato de interface: Busca por palavra

## Endereços

| Hash | Tela | Título da aba |
|---|---|---|
| `#busca-<termo>` | Resultados em toda a Bíblia | "<termo>" · Busca · Bíblia Aberta para Todos |
| `#busca-<termo>~at` / `~nt` | Só Antigo / Novo Testamento | igual |
| `#busca-<termo>~<livro>` | Só um livro | igual |
| `#<livro>-<cap>.<v>` | Capítulo com o versículo em evidência | o mesmo do capítulo |

`/?q=<termo>` (páginas `/ler/`) segue levando ao leitor; se o termo não for referência, termina em
`#busca-<termo>`. Nenhum endereço atual muda.

## Campo de pesquisa (cabeçalho, também nas páginas `/ler/`)

- Placeholder: "Busque Jo 3:16, Sl 23 ou uma palavra…"
- Rótulo acessível: "Busque um versículo, como Jo 3:16 ou Sl 23, ou uma palavra do texto"

## Decisão da pesquisa

| Entrada | Resultado |
|---|---|
| Referência com capítulo (`Jo 3:16`, `Sl 23`, `Gn 1`) | Painel atual, sem mudança |
| Só nome de livro (`Rute`, `Atos`) | Painel atual + botão "Buscar “<termo>” no texto" |
| Qualquer outra | Tela `#busca-<termo>` |

## Tela de resultados

1. `← Todos os livros` (como nas outras telas).
2. Título: `Busca: “<termo>”` (recebe o foco ao abrir).
3. Linha de estado (`role="status"`): "Preparando o texto da Bíblia…" com barra de progresso e
   "23 de 66 livros" fora da região anunciada; depois "<N> versículos encontrados" (ou "1 versículo
   encontrado"), seguido de "no Novo Testamento", "no Antigo Testamento" ou "em <livro>" quando filtrado.
4. Filtro: botões "Toda a Bíblia N", "Antigo Testamento N", "Novo Testamento N" com `aria-pressed`;
   abaixo, o bloco recolhível "Ver por livro (<quantos livros>)" com a contagem por livro do Testamento
   escolhido (todos os livros com resultado quando é "Toda a Bíblia"), também como botões. O bloco abre
   quando há um livro escolhido; tocar de novo no livro escolhido volta ao Testamento dele.
5. Lista: cada item com a referência (link para `#<livro>-<cap>.<v>`) e o versículo inteiro, termo em
   `<mark>`.
6. "Mostrar mais (restam N)" enquanto houver mais itens.
7. Dica curta no fim: aspas para expressão exata, asterisco para o começo da palavra.

Mensagens:

| Caso | Texto |
|---|---|
| Nenhum resultado | Nenhum versículo tem “<termo>”. Confira a grafia, use menos palavras ou tente outra forma da palavra (por exemplo, “amou” em vez de “amar”). + "Você quis dizer <livro>?" quando houver |
| Termo comum ou curto | Use uma palavra mais específica. Palavras como “de” e “que” são ignoradas, a não ser entre aspas. |
| Falha ao baixar | Não foi possível carregar o texto da Bíblia. Verifique a conexão e tente de novo. + botão "Tentar de novo" |

## Funções de `js/busca.js` usadas pela verificação

| Função | Entrada → saída |
|---|---|
| `normalizarBusca(texto)` | texto → texto comparável do mesmo comprimento |
| `lerConsulta(bruto)` | texto → `Consulta` (data-model.md) |
| `versiculoAtende(s, consulta)` | texto comparável + consulta → sim/não |
| `faixasDe(s, consulta)` | texto comparável + consulta → lista de faixas |
| `destacar(t, faixas)` | texto original + faixas → texto com U+E000/U+E001 |
| `hashDaBusca(termo, filtro)` / `lerHashDaBusca(h)` | ida e volta do endereço |

## Verificação (`scripts/verificar.js`)

| Regra | Confere |
|---|---|
| `busca` (nova) | Os itens de research R9 |
| `paginas` (existente) | Cabeçalho novo copiado para `ler/` e `404.html` |
