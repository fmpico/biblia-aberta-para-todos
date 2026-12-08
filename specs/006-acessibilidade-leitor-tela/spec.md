# Feature Specification: Acessibilidade com leitor de tela

**Feature Branch**: `006-acessibilidade-leitor-tela`

**Created**: 2026-12-07

**Status**: Draft

**Input**: User description: "Acessibilidade com leitor de tela em todo o site, com atenção especial aos mapas interativos (CLAUDE.md seção 6, item 8). Quem usa leitor de tela (NVDA, VoiceOver, TalkBack) e quem navega só pelo teclado consegue ler a Bíblia, pesquisar, buscar palavras, marcar capítulos, seguir planos e acompanhar as rotas dos mapas passo a passo, com as mesmas informações de quem vê. Estrutura de títulos e regiões, link para pular ao conteúdo, foco ao trocar de tela, anúncios de mudança, painel de pesquisa como diálogo, notas acessíveis, nomes claros, estados, contraste e foco visível, alvos de 44 px, movimento reduzido. Mapas: alternativa em texto para cada rota, controles por teclado, passo atual anunciado, desenho decorativo escondido ou resumido, legenda e marcadores explicados; atlas com descrição. Verificação automática ampliada e roteiro manual com leitor de tela. Sem build, CSP sem inline, texto da NBV intacto, guia de voz 5.4."

## Clarifications

### Session 2026-12-07

- Q: Como aparece a versão em texto de cada rota? → A: Num botão "Ver a rota em texto", abaixo do
  mapa, que abre e fecha; útil também para quem enxerga.
- Q: Quão detalhada é a descrição dos 7 mapas de Shepherd? → A: Uma ou duas frases sobre época e
  região, mais a lista dos principais reinos, povos e cidades do mapa, com os nomes em português.
- Q: Com quais leitores de tela o roteiro manual é feito? → A: NVDA no Windows e o leitor de tela do
  celular do responsável (VoiceOver no iPhone ou TalkBack no Android).

### Session 2026-12-07 (clarify)

- Q: Ao avançar um passo no mapa, quanto o leitor de tela lê sozinho? → A: Número do passo, total,
  lugar, título e a narração; o versículo fica logo abaixo, para ler com um comando.
- Q: Na "rota em texto", cada passo leva até ele no mapa? → A: Sim, cada passo tem o botão "Ver no
  mapa", que leva o mapa àquele passo e anuncia o passo.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ler um capítulo e marcá-lo como lido sem enxergar a tela (Priority: P1)

Uma leitora cega abre o site no celular com o leitor de tela. Ela pula direto para o conteúdo, escolhe
um livro e um capítulo, ouve o texto na ordem certa (títulos, versículos com o número, "Senhor" lido
como palavra), abre uma nota de rodapé e volta ao ponto onde estava, e marca o capítulo como lido,
ouvindo a confirmação.

**Why this priority**: ler é o que o site existe para oferecer; sem isso, nada mais importa.

**Independent Test**: com o leitor de tela ligado e a tela apagada (ou de olhos fechados), ir da capa
até João 3, ouvir o versículo 16, abrir e fechar uma nota e marcar o capítulo, só com gestos ou
teclado.

**Acceptance Scenarios**:

1. **Given** qualquer página do site, **When** o leitor pede a primeira coisa da página, **Then** há
   um "Pular para o conteúdo" que leva direto ao texto principal.
2. **Given** o leitor abre um capítulo pelo sumário, **When** a tela muda, **Then** o leitor de tela
   anuncia o título novo ("João 3") e continua a leitura a partir dele, não do topo da página.
3. **Given** um versículo com nota de rodapé, **When** o leitor ativa o número da nota, **Then** ouve
   a nota e tem um jeito claro de voltar ao versículo de onde saiu.
4. **Given** o botão "Li este capítulo", **When** o leitor o ativa, **Then** ouve que o capítulo foi
   marcado como lido, e o botão passa a informar o estado ("Lido").
5. **Given** um capítulo com "Senhor" em versaletes, **When** o leitor de tela lê o versículo,
   **Then** pronuncia a palavra "Senhor" normalmente, e não letra por letra.

---

### User Story 2 - Pesquisar e buscar palavras com leitor de tela e teclado (Priority: P1)

Um leitor que navega só pelo teclado pesquisa "Sl 23", ouve o resultado no painel, fecha o painel e
volta ao campo. Depois busca "misericórdia", ouve quantos versículos foram encontrados, filtra pelo
Novo Testamento e abre um resultado.

**Why this priority**: a pesquisa é a porta de entrada para a maioria das visitas.

**Independent Test**: só com teclado e leitor de tela, pesquisar uma referência, fechar o painel,
buscar uma palavra, mudar o filtro e abrir um versículo.

**Acceptance Scenarios**:

1. **Given** o painel de resultado aberto, **When** o leitor usa Tab, **Then** o foco fica dentro do
   painel até ele ser fechado; ao fechar (botão ou Esc), o foco volta ao campo de pesquisa.
2. **Given** uma busca por palavra, **When** os resultados aparecem, **Then** o leitor de tela anuncia o
   total uma vez, sem repetir a cada livro preparado.
3. **Given** os filtros da busca, **When** o leitor percorre os botões, **Then** ouve o nome, a
   contagem e se está escolhido.

---

### User Story 3 - Acompanhar uma rota do mapa passo a passo sem ver o desenho (Priority: P1)

Uma pessoa com baixa visão, usando leitor de tela, abre "Viagem a Roma". Ela ouve a introdução, a
legenda (o que significam os marcadores e as linhas), e avança passo a passo ouvindo o lugar, o título,
a narração e o versículo de cada passo, sem depender do desenho. Também consegue ter a rota inteira em
texto, na ordem.

**Why this priority**: os mapas são o maior diferencial do site e hoje são a parte menos acessível.

**Independent Test**: com o leitor de tela, abrir uma rota, percorrer todos os passos e conferir que
cada um traz lugar, título, narração e versículo; conferir a rota inteira em texto.

**Acceptance Scenarios**:

1. **Given** uma rota aberta, **When** o leitor avança ou volta um passo (botão ou teclado), **Then**
   o leitor de tela anuncia o número do passo, o total, o lugar, o título e a narração (por exemplo,
   "Passo 3 de 9: Malta. Náufragos bem recebidos. …"), e o versículo pode ser lido logo em seguida.
2. **Given** uma rota, **When** o leitor procura a versão em texto, **Then** encontra a lista ordenada
   de todos os passos, com lugar, título, narração e referência do versículo, e se o lugar é provável
   ou incerto, num bloco "Ver a rota em texto", abaixo do mapa, que abre e fecha e informa se está
   aberto. Cada passo tem o botão "Ver no mapa", que leva o mapa àquele passo e o anuncia.
3. **Given** o desenho do mapa, **When** o leitor de tela passa por ele, **Then** ouve um resumo curto
   (o que o mapa mostra e quantos passos tem) em vez de dezenas de rótulos soltos.
4. **Given** os botões de zoom e de passo, **When** o leitor usa só o teclado, **Then** alcança todos,
   com nome claro e foco visível, e as setas continuam mudando o passo quando o mapa tem o foco.
5. **Given** as rotas com áreas (tribos, reinos), **When** o leitor escolhe uma área, **Then** ouve o
   nome dela e o texto correspondente, como quem toca no desenho.

---

### User Story 4 - Navegar pelo site inteiro com estrutura clara (Priority: P2)

Um leitor de tela experiente navega por títulos e regiões: encontra o cabeçalho, a navegação, o
conteúdo e o rodapé; na capa, no sumário, nos planos e na página de mapas, a lista de títulos dá um
retrato fiel da página. O nome da aba diz onde ele está. Animações não aparecem para quem pediu
movimento reduzido.

**Why this priority**: torna o site previsível e rápido para quem usa leitor de tela, mas depende das
correções das histórias anteriores para ter valor completo.

**Independent Test**: em cada tipo de tela, listar os títulos e as regiões com o leitor de tela e
conferir que há um só título principal, níveis sem saltos e regiões com nome.

**Acceptance Scenarios**:

1. **Given** qualquer tela, **When** o leitor lista os títulos, **Then** há exatamente um título
   principal (nível 1) e os demais níveis não saltam (de 1 para 3, por exemplo).
2. **Given** qualquer tela, **When** o leitor lista as regiões, **Then** encontra cabeçalho, navegação
   principal, pesquisa, conteúdo principal e rodapé, cada um uma vez.
3. **Given** o item do menu da tela atual, **When** o leitor passa por ele, **Then** ouve que é a
   página atual.
4. **Given** um atlas de Shepherd aberto, **When** o leitor de tela chega à imagem, **Then** ouve uma
   descrição do que o mapa mostra: época e região em uma ou duas frases e a lista dos principais
   reinos, povos e cidades, com os nomes em português.
5. **Given** o sistema configurado para reduzir movimento, **When** o leitor troca de passo ou de tela,
   **Then** não há animação de deslizar ou de zoom suave.

---

### Edge Cases

- **Tela trocada enquanto o texto ainda carrega**: o anúncio e o foco vão para o título quando o
  conteúdo chega, não para uma mensagem "Carregando" que some.
- **Falha ao carregar**: a mensagem de erro é anunciada pelo leitor de tela.
- **Rota sem percurso** (tribos, reinos, Jerusalém): a versão em texto lista as áreas ou lugares na
  ordem dos passos.
- **Passo cujo lugar é incerto**: a versão em texto e o anúncio dizem "localização incerta".
- **Navegação pelo botão Voltar do navegador**: o foco também vai para o título da tela.
- **Páginas `/ler/` (sem JavaScript)**: também têm "Pular para o conteúdo", título principal único e
  notas com ida e volta.
- **Zoom do navegador em 200%**: o texto continua legível, sem rolagem lateral nas telas de leitura.
- **Diálogos de confirmação dos planos**: o foco vai para o diálogo e volta ao botão de origem.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Toda página MUST ter, como primeiro item alcançável, um link "Pular para o conteúdo",
  visível quando recebe o foco.
- **FR-002**: Toda página MUST ter as regiões cabeçalho, navegação principal (com nome), pesquisa,
  conteúdo principal e rodapé, cada uma uma vez.
- **FR-003**: Cada tela MUST ter exatamente um título principal, e os níveis de título MUST não saltar.
- **FR-004**: Ao trocar de tela pelo endereço (clique, pesquisa, botão Voltar), o foco MUST ir para o
  título principal da tela nova depois que o conteúdo estiver pronto, e o nome da aba MUST mudar.
- **FR-005**: Mudanças que não trocam de tela (capítulo marcado, dia do plano concluído, total da busca,
  passo do mapa, erro de carregamento) MUST ser anunciadas uma vez ao leitor de tela, com texto curto.
- **FR-006**: O painel de resultado da pesquisa MUST se comportar como diálogo: foco no painel ao abrir,
  foco preso nele enquanto aberto, fechamento por Esc e retorno do foco ao elemento que o abriu. As
  confirmações dos planos, que aparecem dentro da própria página, MUST levar o foco a si ao abrir,
  fechar com Esc e devolver o foco ao botão de origem (sem prender o foco).
- **FR-007**: As notas de rodapé MUST ter nome claro ("Nota 3"), levar à nota e oferecer volta ao
  versículo de origem, tanto no leitor quanto nas páginas `/ler/`.
- **FR-008**: "Senhor" em versaletes MUST ser lido como a palavra "Senhor".
- **FR-009**: Todo botão e link MUST ter nome que diga a ação ou o destino; ícones e símbolos (×, +, −,
  ⤢, setas) MUST ter nome em texto; estados MUST ser informados (escolhido, página atual, lido,
  aberto/fechado).
- **FR-010**: Cada rota de mapa MUST oferecer, abaixo do mapa, um bloco "Ver a rota em texto" que abre
  e fecha (fechado ao abrir a rota, para todos) com uma versão em texto com todos os passos na ordem: número,
  lugar, título, narração, referência do versículo e se o lugar é provável ou incerto, mais a
  introdução e a legenda em palavras. Cada passo MUST ter o botão "Ver no mapa", que leva o mapa
  àquele passo, com o mesmo anúncio de FR-011.
- **FR-011**: Ao mudar de passo, o leitor de tela MUST anunciar uma vez número do passo, total, lugar,
  título e narração, sem o versículo; o versículo MUST estar logo em seguida no conteúdo, para ser lido
  com um comando.
- **FR-012**: O desenho de cada mapa MUST ser apresentado ao leitor de tela como uma imagem com resumo
  curto; os rótulos e marcadores do desenho MUST não ser lidos um a um. Os lugares e áreas que mudam o
  passo ao toque MUST ter equivalente com nome e alcançável pelo teclado: o botão do passo na lista de
  passos.
- **FR-013**: Os controles do mapa (passo anterior, próximo, zoom, mapa inteiro) MUST funcionar pelo
  teclado, com nome e foco visível; as setas MUST continuar mudando o passo quando o mapa tem o foco.
- **FR-014**: Cada mapa do atlas de Shepherd MUST ter descrição em texto em português (época e região
  em uma ou duas frases, mais a lista dos principais reinos, povos e cidades, com nomes em português,
  visível na página do atlas), e os cartões da
  página de mapas MUST ter imagens com texto alternativo ou marcadas como decorativas quando o nome já
  está no cartão.
- **FR-015**: Todo elemento interativo, novo ou já existente, MUST ter foco visível com contraste de pelo menos 3:1 e área de
  toque de pelo menos 44 × 44 px (exceto links dentro do texto corrido), nos temas claro e escuro.
- **FR-016**: Com movimento reduzido pedido pelo sistema, o site MUST não usar animações de rolagem
  suave, deslizamento ou zoom animado.
- **FR-017**: A verificação automática MUST conferir, em todas as telas geradas e no código: imagens
  com texto alternativo, botões e links com nome, um título principal por página, link "Pular para o
  conteúdo", regiões principais e atributos de acessibilidade válidos.
- **FR-018**: O texto da NBV MUST continuar intacto; as mudanças são de estrutura, nomes e anúncios.
- **FR-019**: Os textos novos (nomes, anúncios, descrições) MUST seguir o guia de voz 5.4 e usar os
  mesmos nomes que a interface mostra.

### Key Entities

- **Versão em texto da rota**: introdução, legenda em palavras e a lista ordenada de passos (número,
  lugar, certeza, título, narração, referência).
- **Resumo do desenho**: uma ou duas frases por mapa desenhado ("Mapa do Mediterrâneo oriental com a
  viagem de Paulo a Roma, em 9 passos").
- **Descrição do atlas**: para cada um dos 7 mapas de Shepherd, época e região em uma ou duas frases e
  a lista dos principais reinos, povos e cidades, com nomes em português.
- **Anúncio**: frase curta lida uma vez quando algo muda sem troca de tela.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Com o leitor de tela, uma pessoa vai da capa até ouvir João 3:16 em até 6 ações
  (gestos ou teclas de navegação por título/link), sem precisar explorar a tela às cegas.
- **SC-002**: As 15 rotas têm versão em texto com 100% dos passos, e cada passo traz lugar, título,
  narração e referência.
- **SC-003**: Em 100% das telas (capa, livro, capítulo, busca, planos, plano, dia, mapas, rota, atlas,
  página `/ler/`), há um único título principal, regiões nomeadas e "Pular para o conteúdo".
- **SC-004**: Nenhum botão, link ou imagem sem nome é encontrado pela verificação automática nas telas
  do leitor e nas 1.189 páginas `/ler/`.
- **SC-005**: Todas as tarefas do roteiro manual (ler, marcar, nota, pesquisar, buscar, filtrar, plano,
  rota inteira, atlas) são concluídas só com teclado e com leitor de tela no computador e no celular.
  O roteiro é feito com NVDA no Windows e com o leitor de tela do celular do responsável (VoiceOver no
  iPhone ou TalkBack no Android).
- **SC-006**: Contraste de texto AA e de foco e componentes de pelo menos 3:1 em 100% dos elementos
  medidos, nos dois temas.
- **SC-007**: Nenhuma mudança no texto bíblico de `data/` e nenhum aumento perceptível no tempo de
  abertura das telas.

## Assumptions

- O público inclui pessoas cegas, com baixa visão e que usam só o teclado; o alvo é WCAG 2.1 AA.
- Os leitores de tela de referência são os mais usados no Brasil: NVDA no Windows (com Chrome ou
  Firefox), VoiceOver no iPhone (Safari) e TalkBack no Android (Chrome).
- As introduções, legendas, narrações e títulos dos passos já existentes são reaproveitados na versão em
  texto; não há texto novo de rota além de resumos e descrições.
- A navegação por `#hash`, o desenho dos mapas e o comportamento visual atual continuam iguais para quem
  enxerga, exceto o "Pular para o conteúdo" (visível só com foco), o bloco "Ver a rota em texto" e a
  descrição do atlas.
- A busca por palavra (005) já tem foco no título, região de estado e botões com estado; esta feature
  confere e completa o que faltar nela.
- O progresso e os planos continuam no navegador; nada muda em `localStorage`.
- Legendas para vídeo e áudio não se aplicam: o site não tem mídia.
