# Contratos de interface: Revisão de copy do site

Feature: `001-revisao-copy`

O site não tem API. Os contratos aqui são o que outras partes (leitores, links compartilhados, a
Vercel e o script de verificação) podem esperar.

## C1. Rotas da página (`location.hash`), sem mudança

Todos os links existentes continuam válidos (FR-021): vazio ou `#sumario`, `#<livro>`,
`#<livro>-<cap>`, `#mapas`, `#mapa-<id>`, `#atlas-<id>`. O texto dos links muda; os destinos não.

## C2. Textos canônicos da interface

| Elemento | Texto |
|---|---|
| Menu | `Livros` · `Mapas` |
| Link de volta à lista de livros (todas as telas) | `← Todos os livros` |
| Título da lista de livros | `Todos os livros` |
| Botão do capítulo | `Li este capítulo` / `✓ Lido` |
| Rótulo de progresso | `N lido(s)`; aria `Capítulo N, lido` |
| Campo de pesquisa | placeholder `Busque um versículo: Jo 3:16, Sl 23…` |
| Erro de livro | `Não encontrei o livro "<texto>".` + `Você quis dizer <Livro>?` (opcional) + exemplos |
| Erro de capítulo | `<Livro> tem N capítulos. Tente um número de 1 a N.` |
| Etiquetas dos cartões | `Passo a passo` / `Atlas histórico` |
| Rodapé | `Texto: Nova Bíblia Viva (Biblica, CC BY-SA 4.0) · Mapas: Shepherd (1923) e mapas próprios · Créditos completos` |

Textos da capa, das introduções e dos títulos dos passos: ver spec, FR-001 a FR-004 e FR-016 a
FR-019.

## C3. Cabeçalhos HTTP na Vercel (`vercel.json`)

| Caminho | Cabeçalhos |
|---|---|
| `/(.*)` | `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` (valores em research D2) |
| `/data/(.*)` | os de `/(.*)` + `Cache-Control: public, max-age=86400, stale-while-revalidate=604800` |
| `/mapas/(.*)` | os de `/(.*)` + `Cache-Control: public, max-age=604800, immutable` |

## C4. Script de verificação

- **Comando:** `node scripts/verificar.js` (Node 18+, sem `npm install`).
- **Saída de sucesso:** uma linha por grupo de regras com `ok` e código de saída 0.
- **Saída de falha:** uma linha por problema, no formato `FALHA [regra] detalhe`, e código de
  saída 1.
- **Regras:**
  1. `titulos`: nenhum título de passo igual ao nome do lugar (exceto `mapa-jerusalem`).
  2. `grupos`: `GRUPOS` na ordem de FR-015, cobrindo todas as rotas exatamente uma vez.
  3. `versiculos`: toda referência de passo existe em `data/`.
  4. `textos-antigos`: nenhum dos textos substituídos (lista na própria ferramenta) aparece em
     `index.html` ou `js/`.
  5. `estilos-inline`: nenhum atributo `style=` em `index.html` ou `js/` (ignora `font-style=`).
  6. `vercel`: `vercel.json` é JSON válido e tem os cabeçalhos de C3.
  7. `titulos-esperados`: cada par (rota, lugar) das tabelas de FR-018 e FR-019 tem exatamente o
     título novo da spec.
