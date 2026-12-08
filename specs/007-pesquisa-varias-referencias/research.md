# Research: Pesquisa por várias referências, em tela própria

## R1. Onde fica a leitura das referências

- **Decision**: arquivo novo `js/referencias.js`, carregado depois de `texto.js` e antes de `biblia.js`.
  Ele recebe, sem mudar o comportamento, o índice de nomes que hoje está no topo de `biblia.js`
  (`EXACT`, `LOOSE`, `findBook`, `distancia`, `sugerirLivro`) e ganha as funções puras novas:
  `lerPesquisa`, `hashDeVer`, `lerHashDeVer` e `textoDaPesquisa`.
- **Rationale**: `biblia.js` mexe no DOM logo no começo (`view`, `hero`) e não pode ser carregado pelo
  `verificar.js` no Node. Um arquivo só com funções puras é testado como `busca.js` já é (`new Function`
  com `texto.js` + o arquivo). Segue o princípio I (scripts clássicos, sem módulos).
- **Alternatives considered**: deixar em `biblia.js` e testar só no navegador (perde a verificação
  automática pedida no FR-018); colocar em `texto.js` (o gerador das páginas não precisa disso).

## R2. Gramática da pesquisa

- **Decision**:
  1. Dividir o texto em partes por `;` e pela palavra `e` entre espaços (`/\s*;\s*|\s+e\s+/i`); depois,
     retirar um "e " solto no começo de cada parte (`Jo 3:16; e Rm 8:28`); partes vazias são descartadas.
  2. Cada parte é lida com a expressão de hoje, ampliada: `livro? cap? ([:.,] v (- w)?)?`, ou só
     `n(-m)?` sem livro.
  3. **Com livro**: igual a hoje (`Jo 3`, `Jo 3:16`, `Jo 3,16-18`, só `Atos`). Em livro de um só
     capítulo, `Jd 3` e `Fm 4-6` são versículos; `Jd 1:3` continua valendo.
  4. **Sem livro, com `c:v`**: livro da parte anterior, capítulo `c`, versículos `v(-w)`.
  5. **Sem livro, só `n(-m)`**: se a parte anterior tinha versículo, são versículos do mesmo capítulo
     (`Jo 3:16; 18` → 3:18); se era capítulo inteiro ou um livro sozinho, são capítulos (`Sl 23; 91`,
     `Salmos; 23`); em livro de um só capítulo, são versículos.
  6. **Sem livro e sem parte anterior válida** (`3:16; Rm 8:28`): erro "Comece pelo nome do livro, como
     Jo 3:16."
  7. **Texto que não é referência** (livro não encontrado): erro com a parte original, sugestão
     (`sugerirLivro`) e o botão "Buscar “<parte>” no texto".
  8. Faixa entre capítulos (`3:16-4:2`): erro "Use um trecho por capítulo, como Jo 3:16-36; 4:1-2."
  9. No máximo 20 partes; o resultado traz também quantas passaram do limite.
- **Rationale**: atende FR-001 a FR-003, FR-007 e FR-013 com uma só leitura, igual para o campo e para o
  endereço. A vírgula fica só entre capítulo e versículo, como hoje (`Jo 2,6`).
- **Alternatives considered**: vírgula também como separador de trechos (ambígua com `Jo 2,6`); pedir o
  livro em toda parte (contraria a decisão do clarify).

## R3. Quando vira busca por palavra

- **Decision**: se nenhuma parte é uma referência nem um livro sozinho, a pesquisa inteira vai para
  `#busca-…`, como hoje (FR-012). Basta uma parte válida para ir à tela `#ver-…`; as outras viram erros
  dentro dela (FR-013).
- **Rationale**: preserva o caminho da busca por palavra (`amor`, `pão da vida`) e não manda para a busca
  uma lista com um erro de digitação.

## R4. Endereço da tela

- **Decision**: `#ver-<parte>;<parte>;…`, com cada parte na forma canônica:
  - livro sozinho: `atos`;
  - capítulo inteiro: `salmos-23`;
  - versículos: `joao-3.16` ou `joao-2.6-10`;
  - parte com erro: `!` + o texto original codificado (`!Xyz%204%3A1`), para a mensagem reaparecer.

  O endereço guarda só os 20 primeiros trechos. `lerHashDeVer` lê o `location.hash` cru (o roteador
  decodifica o hash inteiro, o que quebraria o texto codificado das partes com erro).
- **Rationale**: endereço legível e compartilhável (FR-010), no mesmo padrão de `#joao-3.16` e
  `#busca-…`. Ida e volta (`lerHashDeVer(hashDeVer(x))`) testável no `verificar.js`. Os ids dos livros
  têm hífen (`1-samuel`), então o número do capítulo é lido da direita.
- **Alternatives considered**: guardar no endereço o texto digitado (`#ver-Jo+3%3A16…`), que é mais feio
  e depende de ler a pesquisa de novo; um parâmetro `?q=` (recarrega a página e não funciona com o
  "Voltar" do leitor).

## R5. Montagem da tela

- **Decision**: `telaVer()` em `js/biblia.js`, chamada pelo roteador antes dos outros casos de
  `<livro>-<cap>`:
  - livros carregados ao mesmo tempo (`Promise.all` sobre os livros distintos; `loadBook` já guarda em
    cache);
  - o esqueleto (título e "Carregando o texto…" por trecho) aparece na hora;
  - cada trecho é preenchido quando o livro chega, protegido pelo `ticket` (como as outras telas);
  - um livro que falha mostra a falha só nos trechos dele, com "Tentar de novo".
- **Títulos**: com 1 trecho, o `h1` é a referência ("João 3:16"); com 2 ou mais, o `h1` é "3 trechos",
  seguido da lista das referências, e cada trecho tem um `h2` (FR-016). A aba usa o mesmo texto.
- **Notas**: como no painel de hoje: versículos sem os números de nota clicáveis e, abaixo de cada
  trecho, a lista das notas daqueles versículos, sem `id`. Assim, vários trechos na mesma tela não
  repetem `id` (`n0`, `fr0`).
- **Link**: "Ler no capítulo" → `#<livro>-<cap>.<v>` (versículo em evidência, já existente) ou
  `#<livro>-<cap>` para capítulo inteiro.
- **Rationale**: reaproveita `verses()`, `loadBook`, `lerVersiculo` e o padrão de foco/anúncio da 006.

## R6. Fim do painel lateral

- **Decision**: remover o `#drawer` do `index.html`, a seção `.drawer` do CSS e `abrirPainel`,
  `fecharPainel`, `origemPainel`, `fundoDoPainel` e os ouvintes do painel em `iniciar.js`; a chamada
  `fecharPainel()` sai do roteador. O botão de sugestão (`.sug`) passa a ser tratado por um ouvinte único
  na área de conteúdo (`view`), servindo à busca e à tela nova; o ouvinte próprio da busca (`busca.js`)
  sai.
- **Rationale**: FR-009; menos código. O roteiro da 006 sobre o painel deixa de valer.
- **Alternatives considered**: manter o painel para um trecho e a tela para vários (dois caminhos para a
  mesma coisa; contraria o pedido).

## R7. Campo de pesquisa

- **Decision**: o roteador escreve no campo `textoDaPesquisa(partes)` (por exemplo
  "João 2:6-10; Marcos 5:2-8") na tela `#ver-…`, o termo buscado na tela `#busca-…` (de `lerHashDaBusca`)
  e o esvazia nas outras telas. Hoje o campo nunca é esvaziado; passa a refletir a tela aberta.
- **Rationale**: FR-008a; vale também para o endereço aberto de fora. A forma normalizada é a mesma do
  título, o que ajuda a conferir o que foi entendido.

## R8. Pesquisa vinda das páginas `/ler/` (`/?q=`)

- **Decision**: nada muda em `iniciar.js` além do que `search()` já faz: com referência, `search` agora
  troca o hash para `#ver-…`.
- **Rationale**: FR-014 sai de graça.

## R9. Verificação

- **Decision**: regra nova `referencias` no `verificar.js`, carregando `texto.js` + `referencias.js`:
  - os exemplos da spec, com o resultado esperado de cada parte;
  - continuação do livro, número sozinho depois de versículo e de capítulo, livro de um capítulo;
  - Jó e Jo; parte inválida no meio; começo sem livro; faixa entre capítulos;
  - limite de 20; ida e volta do endereço (inclusive parte com erro e livro com hífen);
  - `amor` e `pão da vida` sem nenhuma referência.

  A regra `acessibilidade` passa a acusar se o `#drawer` voltar ao `index.html`.
- **Rationale**: FR-018 e SC-002.
