# Research: Busca por palavra

## R1. De onde vem o texto da busca

- **Decision**: na primeira busca, baixar os 66 `data/<livro>.json` com a função `loadBook` da leitura
  (pedidos em paralelo, até 6 ao mesmo tempo), reaproveitando os livros já em `CACHE`.
- **Rationale**: a constituição (II) pede o texto sob demanda, um JSON por livro; o servidor já envia
  JSON compactado (5 MB viram cerca de 1,6 MB) e com cache de 1 dia; os livros já lidos não são baixados
  de novo; o progresso é natural (livros prontos / 66).
- **Alternatives considered**: um índice único gerado pelo `gerar-paginas.js` (menos pedidos, mas um
  segundo formato do texto a manter e verificar, e um arquivo grande que invalida o cache inteiro a
  cada mudança); índice invertido pré-calculado (rápido, mas maior que o próprio texto e sem ganho
  perceptível para 31 mil versículos).

## R2. Onde a busca roda

- **Decision**: na própria página, sem Web Worker. A preparação (versão sem acentos de cada
  versículo) roda em blocos de alguns livros, cedendo a vez à tela entre eles; a busca é uma varredura
  linear com comparação de texto.
- **Rationale**: 31.105 versículos e cerca de 4 MB de texto: a varredura leva dezenas de milissegundos
  num celular comum; um worker exigiria outro arquivo, troca de mensagens e cópia do texto.
- **Alternatives considered**: Web Worker (complexidade sem ganho medível nesse volume).

## R3. Normalização e destaque sem alterar o texto

- **Decision**: para cada versículo, gerar uma cópia comparável do mesmo comprimento do original:
  cada caractere vira sua letra base minúscula sem acento (`ç`→`c`, `É`→`e`); as marcas do texto
  (`⟨`, `⟩`, `¶`, `⟦n⟧`) viram espaços; hífen e apóstrofo viram espaço. Como a cópia tem o mesmo
  comprimento, a posição de cada achado vale também no original. O destaque insere dois caracteres de
  uso privado (U+E000 e U+E001) no original nessas posições, passa pelo `vtext` de sempre (que trata
  versaletes, notas e parágrafos) e troca os dois caracteres por `<mark>` e `</mark>`.
- **Rationale**: nenhum caractere do texto é trocado (princípio III); o destaque convive com
  versaletes e notas; uma só função de normalização serve à busca, ao termo digitado e à verificação.
- **Alternatives considered**: `String.normalize('NFD')` no versículo inteiro (muda o comprimento e
  quebra a correspondência de posições); destacar no HTML já montado (risco de cortar tags).

## R4. Regras de correspondência

- Termo: aspas retas ou curvas (`"…"`, `“…”`) marcam expressões; o resto são palavras soltas; `*` no
  fim de uma palavra solta busca o início da palavra.
- Palavra inteira: limite de palavra = início/fim do texto ou caractere que não é letra nem número
  na cópia normalizada.
- Palavras soltas: o versículo precisa ter todas (E lógico), em qualquer ordem.
- Expressão: as palavras na ordem, separadas por um ou mais espaços ou sinais na cópia normalizada.
- Palavras comuns (lista fixa, cerca de 40): ignoradas só entre as palavras soltas; a lista:
  a, o, as, os, um, uma, uns, umas, de, da, do, das, dos, em, na, no, nas, nos, por, pela, pelo,
  pelas, pelos, para, com, sem, e, ou, que, se, ao, aos, à, às, num, numa, mas, nem, como, me, te, lhe.
  A comparação com a lista é feita na palavra digitada **antes** de tirar os acentos (só em
  minúsculas): assim "pôr", "dá", "dê" e "é" continuam valendo como palavras e não se confundem com
  "por", "da", "de" e "e".
- Busca recusada (mensagem pedindo termo mais específico): sem nenhuma palavra solta útil nem
  expressão, ou só com palavras de 1 letra (o mínimo é 2 letras, para aceitar “fé”, “pó” e “Jó”).

## R5. Endereço da busca

- **Decision**: `#busca-<termo>` com o termo em `encodeURIComponent`, espaços como `+` e `~` como
  `%7E` (o `encodeURIComponent` não codifica o `~`, que separa o filtro); filtro opcional
  depois de `~`: `~at`, `~nt` ou `~<idDoLivro>` (por exemplo `#busca-amor~nt`, `#busca-amor~joao`).
- **Rationale**: segue o padrão de hash do site; o roteador testa `busca-` antes do padrão
  `<livro>-<cap>`; ids de livro não contêm `~`.
- **Alternatives considered**: `?q=` na URL (já é a entrada das páginas `/ler/`, que redireciona para o
  hash; manter os dois papéis separados evita recarregar a página).

## R6. Versículo em evidência no capítulo

- **Decision**: endereço `#<livro>-<cap>.<v>` (por exemplo `#joao-3.16`). O roteador o reconhece antes
  do padrão do capítulo, abre o capítulo, rola até `#v<n>` (âncora que o leitor já gera) e aplica uma
  classe de destaque por alguns segundos; o capítulo continua contando como "último aberto".
- **Rationale**: endereço compartilhável e curto; não colide com `#<livro>-<cap>` (que termina em
  `-<número>`).

## R7. Pesquisa por referência e palavra no mesmo campo

- Referência válida (livro reconhecido + capítulo): como hoje.
- Só o nome de um livro: como hoje (catálogo) + botão "Buscar “<termo>” no texto".
- Livro não reconhecido: busca por palavra. Se ela não achar nada e houver livro parecido, a tela
  vazia mostra também "Você quis dizer <livro>?" (a sugestão atual não se perde).
- Vindo das páginas `/ler/` (`/?q=`): o mesmo caminho, sem mudança em `iniciar.js`.

## R8. Texto do campo de pesquisa

- **Decision**: placeholder "Busque Jo 3:16, Sl 23 ou uma palavra…" e rótulo acessível "Busque um
  versículo, como Jo 3:16 ou Sl 23, ou uma palavra do texto". O cabeçalho é copiado para `ler/` e
  `404.html` pelo gerador, que precisa ser rodado (regra `paginas`).

## R9. Verificação automática

- **Decision**: regra `busca` em `verificar.js`, que carrega `js/texto.js` e `js/busca.js` no Node e
  confere: (1) para 10 termos de referência, o total do motor é igual a uma contagem independente
  feita com expressão regular sobre o texto sem acentos; (2) a busca sem acento, com maiúsculas e com
  asterisco; (3) uma expressão entre aspas; (4) que o destaque, depois de retirar as marcas, devolve o
  texto original; (5) que palavras comuns e termos curtos são recusados; (6) que o endereço
  `#busca-…` ida e volta preserva termo e filtro, inclusive com `~`, `+` e aspas no termo; (7) que
  "pôr", "dá" e "é" não são tratados como palavras comuns.
