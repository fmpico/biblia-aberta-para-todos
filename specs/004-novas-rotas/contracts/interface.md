# Contrato de interface: Novas rotas de mapa

## Endereços

| Hash | Tela | Título da aba |
|---|---|---|
| `#mapa-elias` | Elias e Eliseu | Elias e Eliseu · Bíblia Aberta para Todos |
| `#mapa-reinos` | Os reinos de Israel e Judá | Os reinos de Israel e Judá · Bíblia Aberta para Todos |
| `#mapa-exilio` | O exílio e o retorno | O exílio e o retorno · Bíblia Aberta para Todos |
| `#mapa-igrejas` | As sete igrejas do Apocalipse | As sete igrejas do Apocalipse · Bíblia Aberta para Todos |

Nenhum endereço atual muda. A capa mostra "15 mapas interativos" para o visitante novo.

## Livros relacionados (`books`)

| Rota | Livros |
|---|---|
| mapa-elias | 1-reis, 2-reis |
| mapa-reinos | 1-reis, 2-reis, 2-cronicas, isaias, amos, oseias |
| mapa-exilio | 2-reis, 2-cronicas, jeremias, daniel, esdras, neemias, ester |
| mapa-igrejas | apocalipse |

## Visualizador (`js/mapas.js`)

- Rota sem `extra`: desenho idêntico ao atual (mesmas camadas, classes e atributos).
- Rota com `extra`: para cada percurso extra, uma `<polyline class="rt extra">` com todos os pontos,
  desenhada antes das linhas do percurso principal; espessura em escala com o zoom, como as demais.
- Legenda: com `extra`, um item por percurso extra (`<i class="lg ex"></i>` + `nome`) depois do item
  "Percurso na ordem do relato".
- Andamento: um passo cujo lugar não está em `path` mantém o ponto do passo anterior (no primeiro
  passo, o início do percurso).
- Sem estilo inline: cor e traço em `css/estilo.css`; só atributos SVG numéricos calculados.

## Verificação (`scripts/verificar.js`)

| Regra | Confere | Abrangência |
|---|---|---|
| `narracao` (nova) | 1 a 2 frases e até 30 palavras por passo ("a.C." e "d.C." não contam como fim de frase; `!”.` e `?”.` contam como um fim só) | Todas as rotas |
| `limites` (nova) | Todo lugar de `P` dentro de `0..w` × `0..h` do mapa de base | Todas as rotas |
| `percursos` (nova) | Ids de `path` e `extra` existem em `P`; `extra` com 2 ou mais ids; passos apontam para `P`; as quatro rotas novas têm de 8 a 15 passos | Todas as rotas |
| `titulos`, `versiculos`, `grupos` (existentes) | Título sem o nome do lugar; versículo existe; rota num grupo | Já cobrem as rotas novas |

Uma falha lista rota, passo e motivo, como as regras atuais.
