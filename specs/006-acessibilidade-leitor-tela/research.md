# Research: Acessibilidade com leitor de tela

## R1. Estado atual (levantamento em 2026-12-07)

Já existe:

- **Página:** `<header>`, `<nav>`, `<main>` e `<footer>`; pesquisa com `role="search"` e campo com
  nome.
- **Painel de pesquisa:** `role="dialog"` com `aria-modal` e nome. Ao abrir, o foco vai para o botão
  Fechar, e o Esc fecha.
- **Leitura:** notas com nome ("Nota 3"), "Li este capítulo" com `aria-pressed` e "Senhor" com
  `font-variant: small-caps` sobre o texto "Senhor". O leitor de tela lê a palavra, então o FR-008 já
  está atendido e só precisa de conferência.
- **Mapas:** botões de zoom com nome e altura de 44 px.
- **Movimento reduzido:** respeitado no CSS e no voo do mapa.
- **Busca (005):** foco no título, região de estado e botões com `aria-pressed`.

Falta:

- **Navegação geral:**
  - "Pular para o conteúdo";
  - nome na navegação principal;
  - foco no título a cada troca de tela, exceto na busca e no plano, que já levam o foco ao título.
- **Painel e diálogos:**
  - o foco não fica preso no painel;
  - ao fechar o painel, o foco não volta a quem o abriu.
- **Notas:**
  - no leitor, abrir a nota só a destaca, sem levar o foco até ela;
  - não há volta ao versículo, nem no leitor nem nas páginas `/ler/`.
- **Mapas:**
  - o cartão do passo é `aria-live`, então lê tudo, inclusive "Carregando o versículo…" e o
    versículo, duas vezes;
  - os marcadores do desenho têm `role="button"` mas não recebem foco, e os rótulos do desenho são
    lidos soltos;
  - as miniaturas dos cartões são lidas como desenho;
  - não há rota em texto.
- **Atlas:** só tem a frase curta do campo `d`.

## R2. Foco ao trocar de tela

- **Decision**: o roteador marca "foco pendente" em toda troca de tela, menos na primeira carga, quando
  o leitor de tela começa do topo como em qualquer página.
  - Um observador de mudanças no conteúdo leva o foco ao primeiro `h1` assim que ele aparece; um
    `h1` com "Carregando…" não conta, porque as telas de carregamento não têm `h1`.
  - O `h1` recebe `tabindex="-1"` e o foco é dado sem rolar a página.
  - Na capa, o `h1` está fora da área de conteúdo, e o foco vai direto para ele.
  - As telas que já levam o foco ao título (busca, plano) continuam iguais; o observador desiste se
    o foco já estiver dentro do conteúdo.
- **Rationale**: uma regra só cobre telas síncronas (mapas, sumário) e assíncronas (capítulo, dia do
  plano) sem mexer em cada função de tela.
- **Alternatives considered**: chamar o foco no fim de cada tela, o que exige 12 pontos de mudança e
  é fácil de esquecer em telas novas; anunciar só o título pela região de anúncios, o que não move o
  ponto de leitura.

## R2b. Título principal da leitura

- **Decision**: o título do capítulo (hoje `<h2>`) passa a `<h1>`, com a mesma aparência; as outras
  telas do leitor já têm `<h1>` (livro, planos, plano, dia, mapas, rota, atlas, busca), e a capa usa o
  `<h1>` do topo.

## R3. "Pular para o conteúdo" com roteamento por `#hash`

- **Decision**: o link `<a class="pular" href="#conteudo">Pular para o conteúdo</a>` é o primeiro
  item do bloco do cabeçalho, copiado também para as páginas `/ler/` e `404.html`. O `<main>` passa a
  ter `id="conteudo"` e `tabindex="-1"`.
  - No leitor, um ouvinte de clique em `iniciar.js` cancela a navegação e leva o foco ao `<main>`;
    sem isso, o `#conteudo` abriria a capa.
  - Nas páginas estáticas, o link funciona sem JavaScript.
  - O link fica visível só quando recebe o foco.

## R4. Região de anúncios

- **Decision**: um único `<div id="anuncio" class="oculto" role="status" aria-live="polite">` fixo
  em `index.html` e a função `anunciar(texto)`, que esvazia a região e escreve o texto no quadro
  seguinte, para que a repetição da mesma frase também seja lida.
  - Usada para: capítulo marcado ou desmarcado, dia do plano concluído e passo do mapa.
  - As mensagens de erro de carregamento ganham `role="alert"`.
- **Rationale**: regiões espalhadas e regiões grandes, como o cartão do passo, leem demais ou de
  menos; uma região só, com frases escritas para ser ouvidas, é previsível.

## R5. Diálogos (painel de pesquisa e confirmações dos planos)

- **Decision (painel de pesquisa)**: ao abrir, guardar o elemento que tinha o foco e marcar `inert` no cabeçalho, no
  conteúdo e no rodapé. O `inert` prende o foco e o leitor de tela no diálogo, sem código de ciclo
  do Tab. Ao fechar, retirar o `inert` e devolver o foco ao elemento guardado, se ele ainda existir.
  Se a navegação fechou o painel (um link que leva a outra tela), o foco segue a regra R2.
- **Decision (confirmações dos planos)**: continuam dentro da página, sem `inert` (que travaria a
  própria confirmação, por estar dentro do conteúdo) e sem prender o foco. Já levam o foco ao botão,
  fecham com Esc e devolvem o foco à origem; só se confere isso e se anuncia o resultado.
- **Rationale**: o `inert` tem suporte nos navegadores atuais (Safari 15.5+, Chrome 102+) e resolve o
  foco preso e a leitura do fundo de uma vez.

## R6. Notas de rodapé com ida e volta

- **No leitor:** o número da nota ganha `id="fr<i>"`. Ativar o número destaca a nota, rola até ela e
  leva o foco a ela (`tabindex="-1"`). Cada nota termina com o botão "Voltar ao versículo <n>", que
  devolve o foco ao número da nota.
- **Nas páginas `/ler/`:** o link da nota ganha `id="fr<i>"`, e cada nota termina com
  `<a href="#fr<i>">Voltar ao versículo <n></a>`, sem JavaScript.
- A rolagem suave é trocada por rolagem imediata quando há pedido de movimento reduzido.

## R7. Mapas: desenho, passo e rota em texto

- **Desenho:**
  - A caixa do mapa recebe `role="group"`, o nome `Mapa: <resumo>` e uma descrição de uso: "Use as
    setas para mudar de passo, ou a rota em texto abaixo".
  - O SVG desenhado, a imagem de base e a camada de marcadores ganham `aria-hidden="true"`, e os
    marcadores perdem `role="button"`.
  - A lista de passos, que já tem um botão por passo e o mesmo efeito do toque no marcador, é o
    equivalente pelo teclado. O spec (FR-012) é ajustado para dizer isso.
- **Resumo:** gerado dos dados, com a frase "Mapa da rota “<t>”, com <n> passos e <m> lugares
  marcados", mais " e <k> áreas coloridas" quando a rota tem áreas. Não há texto novo por rota.
- **Passo:**
  - O cartão do passo deixa de ser `aria-live`.
  - Cada `show(i)` chama `anunciar("Passo 3 de 9: Malta, localização incerta. Náufragos bem
    recebidos. <narração>")`. A parte "localização incerta" só entra quando vale.
  - O passo atual na lista mantém `aria-current="step"`.
- **Rota em texto:**
  - Fica abaixo do mapa e da legenda, num `<details class="rota-texto">` com o `<summary>` "Ver a
    rota em texto"; o `<details>` informa sozinho se está aberto.
  - Dentro, vêm a legenda em palavras e um `<ol>` com um item por passo, nesta ordem:
    - um `h3` "Passo <n>: <lugar>", com "(localização incerta)" quando vale;
    - o título e a narração em parágrafos;
    - "Versículo: <referência>", com link para o capítulo;
    - o botão "Ver no mapa".
  - O botão "Ver no mapa" chama `show(i)`, leva o foco ao cartão do passo e anuncia.
  - Os versículos não são carregados aqui, só a referência, para não baixar livros a mais.
- **Legenda em palavras:** marcador cheio é "local provável", marcador vazado é "local incerto",
  linha contínua é "percurso feito", linha tracejada é "percurso a seguir" e linha azul pontilhada é
  o nome do percurso extra. Rotas com áreas acrescentam "cada área colorida é <tipo>", conforme o
  campo `legend` da rota, que já é lido.

## R8. Atlas de Shepherd

- **Decision**: o `ATLAS` ganha dois campos por mapa:
  - `desc`: uma ou duas frases sobre a época e a região;
  - `itens`: a lista dos principais reinos, povos e cidades que aparecem no mapa, com os nomes em
    português (grafia da NBV quando o nome aparece na Bíblia).
- **Na tela do atlas:**
  - a imagem fica escondida do leitor de tela;
  - a caixa recebe `role="img"` com o nome "<título>: <desc>";
  - abaixo do mapa, um bloco visível "O que aparece neste mapa", com `desc` e a lista.
- **Preparação:** os itens são levantados lendo cada imagem de `mapas/` na implementação.
- **Cartões da página de mapas:** a miniatura é decorativa (`aria-hidden`), porque o nome já está no
  cartão.

## R9. Verificação automática (regra `acessibilidade`)

Confere, sem navegador:

1. Em `index.html`, `404.html` e nas 1.189 páginas `/ler/`:
   - o primeiro link do `<body>` é "Pular para o conteúdo", apontando para `#conteudo`;
   - há exatamente um `<main id="conteudo">`, um `<header>`, um `<footer>`, um `<nav>` com
     `aria-label` e um `role="search"`;
   - em `/ler/` e `404.html`, há exatamente um `<h1>`;
   - toda `<img>` tem `alt`;
   - todo `<a>` e todo `<button>` têm texto ou `aria-label`;
   - nenhum `tabindex` é maior que 0;
   - os atributos `aria-*` e os valores de `role` estão numa lista permitida;
   - em `/ler/`, cada nota tem link de volta para o número correspondente (`#fr<i>`).
2. Nos modelos de HTML dentro de `js/*.js`:
   - toda `<img` tem `alt`;
   - nenhum `<button…></button>` fica vazio sem `aria-label`;
   - nenhum `tabindex` positivo.
3. Nos dados:
   - cada mapa do `ATLAS` tem `desc` com até 2 frases e `itens` com pelo menos 5 nomes;
   - cada rota tem `t`, `intro` e, em todo passo, lugar com nome, título, narração e referência.

As telas montadas pelo leitor, como títulos e foco por tela, são conferidas pelo roteiro
automatizado no navegador do quickstart, porque a verificação não usa navegador nem dependências.

## R10. Conferência manual

O roteiro do quickstart é feito pelo responsável com NVDA (Windows, Chrome) e com o leitor do celular
dele. Quem implementa faz antes o mesmo roteiro só com teclado, mais a conferência automatizada de
títulos, regiões, nomes e foco no navegador, local e na prévia.
