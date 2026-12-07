# Research: Novas rotas de mapa

## R1. Mapa de base de cada rota

- **Decision**: Elias e Eliseu e os reinos no mapa `reino` (lon 34,1–36,9; lat 29,35–33,6); o exílio
  no `mundo` (lon 25,5–52; lat 26–42,6); as sete igrejas no `mediterraneo` (lon 11,5–38,6;
  lat 30,5–42,6).
- **Rationale**: todos os lugares das rotas cabem nesses limites (ver R4), e os três mapas já existem,
  com litorais e crédito. O Horebe, fora do `reino`, não vira ponto (clarify): o passo fica em Berseba.
- **Alternatives considered**: ampliar o `reino` para o sul (mudaria a rota de Davi, contra a SC-006);
  um mapa novo da Ásia Menor para as igrejas (mais trabalho; o `mediterraneo` com ampliação 4 a 6
  separa bem as cidades, a cerca de 0,4° umas das outras, o que dá 20 a 30 px antes do zoom).

## R2. Conversão de longitude e latitude

- **Decision**: incluir `mapa-elias`, `mapa-reinos`, `mapa-exilio` e `mapa-igrejas` no segundo laço de
  conversão (hoje `['mapa-davi','mapa-mundo-at']`), e declarar as rotas antes desse laço.
- **Rationale**: o laço geral roda antes de `reino` e `mundo` serem declarados em `DRAWN`; o segundo
  laço é o caminho documentado no CLAUDE.md (3.5). O conjunto `seen` evita converter duas vezes um
  lugar compartilhado.
- **Alternatives considered**: mover o laço geral para o fim (mexe na ordem de tudo, risco sem
  ganho).

## R3. Grafia dos nomes na Nova Bíblia Viva

Conferido em `data/`:

| Lugar ou pessoa | Grafia na NBV | Observação |
|---|---|---|
| Profeta "tisbita" | **Tesbi** (cidade, 1Rs 17.1) | Usar "Tesbi"; a spec citava "Tisbe" |
| Sarepta, Querite, Suném, Dotã, Abel-Meolá, Berseba, Jezreel, Gilgal | iguais | — |
| Senaqueribe, Salmaneser, Tirza, Ribla | iguais | — |
| Láquis | **Láquis** (18 ocorrências; "Laquis" aparece 4 vezes) | Usar "Láquis" nas rotas novas |
| Hala, rio Habor, Gozã, "cidades dos medos" | **Hala** (sem acento) | 2Rs 17.6 |
| Susã, Zorobabel, Ciro, Nabucodonosor | iguais | — |
| Patmos, Éfeso, Esmirna, Pérgamo, Tiatira, Sardes, Filadélfia, Laodiceia | iguais | — |

- **Decision**: os rótulos e títulos seguem essa tabela; a forma mais conhecida aparece uma vez entre
  parênteses só quando for diferente e mais conhecida (por exemplo, "Tesbi (Tisbe)").

## R4. Posições dos lugares (aproximadas)

Coordenadas usuais dos atlas bíblicos e dos sítios arqueológicos identificados; certeza 0 marca
local discutido.

- **Elias e Eliseu (`reino`)**: Tesbi 35,70/32,40 (0); riacho de Querite 35,60/32,30 (0); Sarepta
  35,31/33,46; monte Carmelo (Muhraqa) 35,08/32,67; Jezreel 35,33/32,56; Berseba 34,79/31,24;
  Abel-Meolá 35,55/32,35 (0); Gilgal 35,49/31,87 (0); Betel 35,22/31,93; Jericó 35,44/31,87;
  Jordão, ponto da travessia 35,55/31,83 (0); Suném 35,33/32,60; monte Carmelo de novo; Dotã
  35,23/32,42; Samaria 35,19/32,28; Damasco 36,30/33,51.
- **Reinos (`reino`)**: Siquém 35,28/32,21; Tirza 35,35/32,29 (Tell el-Farah); Samaria 35,19/32,28;
  Betel; Dã 35,65/33,25; Jerusalém 35,23/31,78; Laquis 34,85/31,57; áreas: Israel (do Dã a Betel,
  com Gileade a leste do Jordão) e Judá (de Benjamim ao Neguebe), contornos aproximados a partir do
  polígono `davi` existente.
- **Exílio e retorno (`mundo`)**: Samaria; Nínive 43,15/36,36; Gozã (Tell Halaf) 40,04/36,83; Hala
  41,0/36,6 (0); cidades dos medos, Ecbatana 48,52/34,80 (0); Jerusalém; Ribla 36,55/34,45;
  Carquêmis 38,0/36,83; Babilônia 44,42/32,54; Susã 48,25/32,19. Caminho de Judá pelo Crescente
  Fértil (Jerusalém → Ribla → Carquêmis → Babilônia), não pelo deserto. A volta passa por pontos de
  passagem sem nome, um pouco deslocados da ida (pela margem oposta do Eufrates e por Tadmor), para
  que ida e volta fiquem visíveis lado a lado. Neemias parte de Susã (Ne 1.1; 2.1), não da
  Babilônia.
- **Sete igrejas (`mediterraneo`)**: Patmos 26,55/37,32; Éfeso 27,34/37,94; Esmirna 27,14/38,42;
  Pérgamo 27,18/39,12; Tiatira 27,84/38,92; Sardes 28,04/38,48; Filadélfia 28,52/38,35; Laodiceia
  29,11/37,84.

## R5. Mais de um percurso por rota

- **Decision**: campo opcional `extra: [{ids:[...], nome:'...'}]`. Cada percurso extra é desenhado
  inteiro, sempre, como `<polyline class="rt extra">` com cor própria e traço pontilhado, abaixo do
  percurso principal; a legenda ganha um item com a amostra da linha e o `nome`. O percurso principal
  (`path`) continua com a parte feita (cheia) e a parte por fazer (tracejada), como hoje.
- **Rationale**: as rotas atuais não têm `extra` e ficam idênticas; a linha extra não tem andamento
  próprio, então não precisa de lógica de passos; cor **e** traço diferentes distinguem as linhas sem
  depender só da cor.
- **Alternatives considered**: transformar `path` numa lista de listas (mudaria todas as rotas e o
  cálculo do andamento); andamento nas duas linhas (mais lógica para uma única rota).

## R6. Passos fora do percurso principal

- **Decision**: o cálculo do índice de cada passo no percurso (`at`) passa a manter o índice anterior
  quando o lugar do passo não está em `path`, em vez de correr até o fim.
- **Rationale**: no exílio, os passos de Israel (Samaria, Assíria) vêm antes e não estão no percurso
  de Judá; sem a correção, todos os passos seguintes mostrariam o percurso inteiro como feito. Nas
  rotas atuais todos os passos estão no percurso (ou o percurso é vazio), então o resultado não muda.

## R7. Regras novas da verificação

- **Decision**: `narracao` (todas as rotas: 1 a 2 frases e até 30 palavras por passo); `limites`
  (todos os lugares de todas as rotas, depois da conversão, dentro de 0..w e 0..h do mapa de base;
  nos mapas de imagem, as dimensões da imagem); `percursos` (todo id de `path` e de `extra` existe em
  `P`; todo passo aponta para um lugar de `P`; rotas novas com 8 a 15 passos).
- **Rationale**: SC-002, SC-003 e SC-007; hoje só o passo de Siló passa de 30 palavras (33) e nenhum
  lugar está fora.
- **Alternatives considered**: contar frases por ponto final simples (frágil com "a.C."); a contagem
  de frases ignora abreviações conhecidas ("a.C.", "d.C.") e conta `!”.` ou `?”.` como um fim só
  (caso de "Hosana!”." em `mapa-jesus`).
