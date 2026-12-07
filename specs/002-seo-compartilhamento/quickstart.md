# Roteiro de validação: SEO e compartilhamento

Feature: `002-seo-compartilhamento`. Contratos em [contracts/interface.md](contracts/interface.md);
regras dos campos em [data-model.md](data-model.md).

## Pré-requisitos

- Node 18+ (gerador e verificação) e Python 3 (servidor local).
- Navegador com ferramentas de desenvolvedor, console aberto durante todo o roteiro.

## 1. Geração e verificação automática

```bash
node scripts/gerar-paginas.js
git status --short    # rodar de novo não pode mudar nada (saída determinística)
node scripts/verificar.js
```

Esperado: 1.189 páginas em `ler/`, `sitemap.xml` com 1.190 endereços, `robots.txt`; todas as
regras com `ok` em menos de 10 s (SC-006). Rodar o gerador uma segunda vez não deixa diferenças.

Teste da regra `paginas`: mudar uma letra em `ler/joao/3/index.html` → `verificar.js` acusa
`FALHA [paginas]`; rodar o gerador → volta a `ok`.

## 2. Conferência local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

Conferir em largura de computador e em 360 px, nos temas claro e escuro. O servidor local não
aplica `trailingSlash` nem a CSP; isso fica para a prévia (seção 3).

| # | Tela e ação | Resultado esperado |
|---|---|---|
| 1 | Capa | Aba: "Bíblia Aberta para Todos · A Bíblia inteira em linguagem de hoje" (FR-002) |
| 2 | `#genesis`, `#joao-3`, `#1-samuel-3`, `#judas-1` | Abas "Gênesis · …", "João 3 · …", "1 Samuel 3 · …", "Judas 1 · …" (FR-001) |
| 3 | `#mapas`, `#mapa-roma`, `#atlas-persia` | "Mapas bíblicos · …", título da rota, título do atlas |
| 4 | Voltar e avançar do navegador entre 3 telas | O título acompanha cada tela (FR-003) |
| 5 | `#joao-99` e `#xyz` | Capa, com o título da capa |
| 6 | Capítulo, "Compartilhar" no computador | "Link copiado" anunciado; a área de transferência tem `http://localhost:8000/ler/joao/3/` (FR-014d) |
| 7 | Capítulo, "Compartilhar" no modo celular com menu de compartilhar (ou no celular real, na prévia) | Abre o menu do aparelho; cancelar não mostra erro |
| 8 | Capítulo, "Compartilhar" com a área de transferência bloqueada | Aparece "Copie o link:" com o campo selecionado |
| 9 | `/ler/joao/3/` | Texto completo igual ao de `#joao-3` (títulos, poesia, "Senhor" em versaletes, notas); cabeçalho e rodapé do site; sem redirecionar (FR-014a) |
| 10 | `/ler/joao/3/` com JavaScript desligado | Igual ao item 9 (SC-008) |
| 11 | `/ler/joao/3/`, tocar no número de uma nota | Vai para a nota no fim do capítulo |
| 12 | `/ler/joao/3/`, ações | "Ler no leitor do site" → `/#joao-3`; "← João 2" e "João 4 →"; "Mapas bíblicos" → `/#mapas` (FR-014b) |
| 13 | `/ler/malaquias/4/` e `/ler/genesis/1/`, `/ler/apocalipse/22/` | "Mateus 1 →" em Malaquias 4; sem "anterior" em Gênesis 1; sem "seguinte" em Apocalipse 22 |
| 14 | `/ler/joao/3/`, buscar "Sl 23" no cabeçalho | Leitor abre com o resultado de Salmos 23 no painel; o endereço fica sem `?q=` (FR-014e) |
| 15 | `/?q=%3Cscript%3Ealert(1)%3C%2Fscript%3E` e `/?q=%20` | Primeiro: "Não encontrei o livro…" com o texto literal, nada executa; segundo: capa sem painel |
| 16 | `/ler/joao/3/` com Tab | Pesquisa, links e "Créditos completos" alcançáveis com foco visível |
| 17 | Código-fonte de `/ler/joao/3/` | Título, descrição, `canonical` e tags Open Graph com o endereço de produção (C3, C4) |

## 3. Prévia na Vercel

Na URL da prévia da branch:

```bash
P=https://<prévia>.vercel.app
curl -sI $P/ | grep -iE "content-security|x-robots-tag"            # CSP e noindex (FR-012)
curl -sI $P/ler/joao/3/ | grep -iE "^HTTP|content-security"        # 200 e CSP
curl -sI $P/ler/joao/3 | grep -iE "^HTTP|location"                 # 308 para /ler/joao/3/
curl -sI $P/ler/joao/99/ | grep -iE "^HTTP"                        # 404
curl -s  $P/robots.txt; curl -s $P/sitemap.xml | grep -c "<loc>"   # 1190
curl -sI $P/compartilhar-v1.png | grep -iE "content-type|cache-control"
```

No navegador, na prévia: itens 1, 6, 9, 14 e 15, com o console sem erros nem bloqueios da CSP
(SC-005), e "Compartilhar" num celular de verdade (item 7).

## 4. Depois do merge (produção)

- Conferir `/robots.txt`, `/sitemap.xml` e uma amostra de 20 endereços do sitemap com resposta 200
  (SC-003).
- Colar `https://biblia-aberta-para-todos.vercel.app/` e `…/ler/joao/3/` em ao menos 3 validadores
  ou aplicativos (por exemplo WhatsApp, o depurador de compartilhamento do Facebook e o X): título,
  descrição e imagem aparecem, sem avisos (SC-002).
- Opcional, pelo responsável: enviar o sitemap no Google Search Console (fora do escopo).
