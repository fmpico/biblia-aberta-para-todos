# Roteiro de validação: Revisão de copy do site

Feature: `001-revisao-copy`. Este é o roteiro escrito exigido por FR-026.

## Pré-requisitos

- Python 3 (servidor local) e Node 18+ (verificação).
- Navegador com ferramentas de desenvolvedor (console aberto durante todo o roteiro).

## 1. Verificação automática

```bash
node scripts/verificar.js
```

Esperado: todas as regras com `ok`, código de saída 0, em menos de 10 segundos (SC-010).

## 2. Conferência local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

Conferir em largura de computador e em 360 px (modo celular do navegador). O console deve ficar
sem erros.

| # | Tela e ação | Resultado esperado |
|---|---|---|
| 1 | Janela anônima, capa | Título, subtítulo, "Começar a ler", "Primeira vez? Comece pelo Evangelho de João", "Explorar os mapas", "66 livros · 1.189 capítulos · 11 mapas interativos"; nenhum "0%" (FR-001 a FR-003, SC-004) |
| 2 | Tocar em cada um dos três caminhos | Gênesis 1, João 1, página de mapas |
| 3 | Abrir João 3, tocar em "Li este capítulo" | Botão vira "✓ Lido"; tocar de novo desmarca (FR-007) |
| 4 | Marcar João 3, voltar à capa | "Você já leu 1 capítulo (menos de 1% da Bíblia)" e "Continuar: João 4" |
| 5 | Abrir João 5 sem marcar, voltar à capa | "Continuar: João 5" |
| 6 | Menu e links de volta em livro, capítulo e mapas | "Livros" no menu; "← Todos os livros" em todas as telas (SC-005) |
| 7 | Pesquisar `Jo 3:16`, `Jó 1`, `Sl 23`, `1 Coríntios 13:4-7` | Resultados corretos; Jó e João não se confundem |
| 8 | Pesquisar `Genesus 1` | "Não encontrei o livro…" + "Você quis dizer Gênesis?" que abre Gênesis 1 |
| 9 | Pesquisar `xyz` | Mensagem de erro com exemplos, sem sugestão |
| 10 | Pesquisar `<img src=x onerror=alert(1)>` | O texto aparece literalmente; nada é executado (SC-009) |
| 11 | Rodapé | Uma linha; "Créditos completos" abre o crédito integral (FR-012, FR-013) |
| 12 | Página de mapas | Subtítulo novo; grupos Patriarcas → Êxodo e conquista → Reino → Jesus → Igreja → Atlas histórico; etiquetas "Passo a passo"/"Atlas histórico" |
| 13 | Rota Êxodo | Introdução nova; legenda com o aviso dos acampamentos e a chave de marcadores; passo 4 "O mar se abre" |
| 14 | Rota 12 tribos | Introdução nova; passo de Judá "A maior porção"; legenda com "Fronteiras aproximadas." |
| 15 | Página do livro Atos | Mapas deste livro na ordem histórica (Paulo 1, 2, 3, Roma) |
| 16 | Só teclado (Tab, Enter, Espaço, Esc): capa, pesquisa com sugestão, botão "Li este capítulo", "Créditos completos" | Todos alcançáveis, com foco visível; `<details>` abre e fecha pelo teclado; leitor de tela anuncia "Li este capítulo" como botão com estado (constituição, Princípio V) |
| 17 | Contraste dos elementos novos (botões da capa, link "Primeira vez?", sugestão, rodapé) nos temas claro e escuro, com o inspetor de acessibilidade do navegador | Razão ≥ 4,5:1 para texto normal (WCAG 2.1 AA) |
| 18 | Abrir direto pela URL `#joao-3`, `#mapa-exodo`, `#atlas-persia`, `#1-samuel` | Cada link abre a tela certa (FR-021) |

## 3. Prévia na Vercel (antes do merge na `main`)

Com a URL da prévia da branch `001-revisao-copy`:

```bash
curl -sI https://<previa>.vercel.app/ | grep -iE "content-security|nosniff|referrer|permissions|frame"
curl -sI https://<previa>.vercel.app/data/joao.json | grep -iE "cache-control|content-security"
curl -sI https://<previa>.vercel.app/mapas/palestina-mini.jpg | grep -iE "cache-control|content-security"
```

Esperado: todos os cabeçalhos de contracts/interface.md, C3 (SC-011). No navegador: repetir os
itens 1, 3, 12 e 13 com o console aberto, sem mensagens de bloqueio da política de segurança.
