# Feature Specification: Pesquisa por várias referências, em tela própria

**Feature Branch**: `007-pesquisa-varias-referencias`

**Created**: 2026-12-08

**Status**: Draft

**Input**: User description: "Pesquisa por várias referências e em tela própria. 1) O campo de pesquisa aceita mais de uma referência na mesma busca, separadas por ponto e vírgula ou "e" (ex.: "João 2,6-10; Marcos 5,2-8", "Jo 2:6-10 e Mc 5:2-8"); aceita a vírgula entre capítulo e versículo (costume brasileiro), além de ":" e "."; uma referência sem livro continua o livro anterior ("Jo 3:16; 5:24"). Os trechos aparecem na mesma tela, um após o outro, cada um com título, texto, notas e link para o capítulo; um trecho com erro mostra a mensagem (com "Você quis dizer…?") no lugar dele, sem impedir os outros. 2) O resultado da pesquisa por referência passa a abrir numa tela própria, com endereço compartilhável (#ver-…), em vez do painel lateral à direita, que deixa de existir; o caso de só o nome de um livro ("Atos", com o botão "Buscar no texto") também vai para essa tela; a busca por palavra continua na tela #busca-…. Manter a acessibilidade da feature 006 (foco no título, anúncios), a arquitetura sem build, a CSP sem inline e o guia de voz 5.4."

## Clarifications

### Session 2026-12-08

- Q: Numa referência com versículo seguida de um número sozinho (`Jo 3:16; 18`), o número é outro capítulo ou outro versículo? → A: Depende do anterior: depois de um versículo, é outro versículo do mesmo capítulo (`Jo 3:16; 18` = João 3:16 e 3:18); depois de um capítulo inteiro, é outro capítulo (`Sl 23; 91`).
- Q: O link de cada trecho abre o capítulo no topo ou com o versículo em evidência? → A: "Ler no capítulo" abre o capítulo com o primeiro versículo do trecho em evidência; para um capítulo pedido inteiro, abre no topo.
- Q: Depois da pesquisa, o campo do cabeçalho mostra o que foi digitado ou fica vazio? → A: Na tela de resultado, o campo mostra a pesquisa da tela (também ao abrir um endereço compartilhado); nas outras telas, fica vazio.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ver vários trechos de uma vez (Priority: P1)

Quem prepara um estudo, uma pregação ou uma conversa sobre a Bíblia precisa ler trechos de livros
diferentes lado a lado. Hoje a pesquisa mostra um trecho por vez, e é preciso pesquisar de novo para
cada um. Com esta história, a pessoa escreve todos os trechos no mesmo campo, por exemplo
`João 2,6-10; Marcos 5,2-8`, e lê todos na mesma tela, um depois do outro, na ordem em que escreveu.

**Why this priority**: é o pedido principal e o ganho mais visível: uma pesquisa em vez de várias.

**Independent Test**: pesquisar `João 2,6-10; Marcos 5,2-8` e conferir que aparecem os dois trechos,
na ordem escrita, cada um com seu título, seu texto e suas notas.

**Acceptance Scenarios**:

1. **Given** a capa aberta, **When** a pessoa pesquisa `João 2,6-10; Marcos 5,2-8`, **Then** a tela mostra
   "João 2:6-10" com os versículos 6 a 10 e, em seguida, "Marcos 5:2-8" com os versículos 2 a 8.
2. **Given** a mesma pesquisa escrita como `Jo 2:6-10 e Mc 5:2-8` ou `Jo 2.6-10; Mc 5.2-8`, **When** a
   pessoa pesquisa, **Then** o resultado é o mesmo.
3. **Given** a pesquisa `Jo 3:16; 5:24`, **When** a pessoa pesquisa, **Then** o segundo trecho é João 5:24
   (a referência sem livro continua o livro anterior).
4. **Given** a pesquisa `Sl 23; 91`, **When** a pessoa pesquisa, **Then** aparecem os Salmos 23 e 91
   inteiros (um número sozinho depois de um capítulo inteiro é outro capítulo do mesmo livro).
5. **Given** a pesquisa `Jo 3:16; 18`, **When** a pessoa pesquisa, **Then** aparecem João 3:16 e João 3:18
   (um número sozinho depois de um versículo é outro versículo do mesmo capítulo); `Jo 3:16; 18-20` mostra
   João 3:18-20.
6. **Given** um trecho com notas de rodapé, **When** ele aparece, **Then** as notas desses versículos
   aparecem logo abaixo dele, e cada trecho tem o link "Ler no capítulo", que abre o capítulo com o
   primeiro versículo do trecho em evidência (no topo, quando o trecho é o capítulo inteiro).
7. **Given** a pesquisa `Jo 3:16; Xyz 4:1; Rm 8:28`, **When** a pessoa pesquisa, **Then** João 3:16 e
   Romanos 8:28 aparecem normalmente e, no lugar do segundo trecho, aparece a mensagem
   "Não encontrei o livro “Xyz”." (com "Você quis dizer…?" quando houver um livro parecido).
8. **Given** uma pesquisa de um só trecho, como `Jo 3:16`, **When** a pessoa pesquisa, **Then** a tela
   mostra só esse trecho, como hoje, agora na tela própria.

---

### User Story 2 - Resultado em tela própria, com endereço para compartilhar (Priority: P1)

Hoje o resultado da pesquisa abre num painel à direita, que cobre parte da tela, não tem endereço
próprio e some com o "Voltar" do navegador. Com esta história, o resultado abre numa tela como as
outras do site: ocupa a área de leitura, tem um endereço que pode ser copiado e enviado, e o "Voltar"
leva à tela anterior.

**Why this priority**: o usuário pediu explicitamente, e vários trechos não caberiam bem num painel
estreito.

**Independent Test**: pesquisar `Jo 3:16`, conferir que o resultado ocupa a área de leitura (não há
painel à direita), copiar o endereço, abri-lo numa aba nova e ver o mesmo resultado; usar "Voltar" e
voltar à tela anterior.

**Acceptance Scenarios**:

1. **Given** qualquer tela, **When** a pessoa pesquisa uma referência, **Then** o resultado aparece na
   área de leitura, no lugar da tela anterior, e nenhum painel lateral é aberto.
2. **Given** o resultado de `João 2,6-10; Marcos 5,2-8` aberto, **When** a pessoa copia o endereço e o
   abre em outra aba ou em outro aparelho, **Then** vê os mesmos trechos.
3. **Given** o resultado aberto, **When** a pessoa usa "Voltar" no navegador, **Then** volta para a tela
   de onde pesquisou.
4. **Given** a pesquisa só com o nome de um livro, como `Atos`, **When** a pessoa pesquisa, **Then** a
   tela própria mostra o livro (número de capítulos, "Abrir catálogo de capítulos") e o botão
   "Buscar “Atos” no texto".
5. **Given** uma pesquisa que não tem nenhuma referência, como `amor`, **When** a pessoa pesquisa,
   **Then** vai para a busca por palavra, como hoje.
6. **Given** o resultado de `Jo 3:16; Rm 8:28` aberto, **When** a pessoa olha o campo de pesquisa, **Then** ele
   mostra a pesquisa dessa tela, pronta para acrescentar ou corrigir um trecho; o mesmo vale ao abrir o
   endereço compartilhado. Em qualquer outra tela, o campo fica vazio.
7. **Given** uma página estática de capítulo (`/ler/…`), **When** a pessoa pesquisa ali uma ou várias
   referências, **Then** chega ao leitor já na tela do resultado.

---

### User Story 3 - Usar a tela de resultado com leitor de tela e teclado (Priority: P2)

Quem usa leitor de tela precisa saber que o resultado chegou, quantos trechos há e conseguir pular de
um trecho para o outro, com o mesmo cuidado que a feature 006 deu ao resto do site.

**Why this priority**: mantém o nível de acessibilidade já alcançado; sem isso, a mudança seria um
retrocesso para quem usa leitor de tela.

**Independent Test**: com leitor de tela, pesquisar `Jo 3:16; Rm 8:28` e conferir que o foco vai para o
título da tela, que o número de trechos é anunciado e que a navegação por títulos passa de um trecho
ao outro.

**Acceptance Scenarios**:

1. **Given** uma pesquisa feita, **When** a tela do resultado abre, **Then** o foco vai para o título
   principal da tela e é anunciado o número de trechos encontrados (por exemplo "2 trechos").
2. **Given** a tela com vários trechos, **When** a pessoa navega por títulos, **Then** cada trecho tem
   seu próprio título, um nível abaixo do título principal.
3. **Given** um trecho com erro, **When** o leitor de tela chega a ele, **Then** a mensagem de erro é
   lida no lugar do trecho, com a sugestão como botão.

---

### Edge Cases

- **Separadores misturados ou repetidos** (`Jo 3:16 ;; Rm 8:28`, `Jo 3:16; e Rm 8:28`, ponto e vírgula
  no fim): partes vazias são ignoradas.
- **Trecho repetido** (`Jo 3:16; Jo 3:16`): aparece as duas vezes, na ordem escrita, como foi pedido.
- **Capítulo que não existe** (`Jo 30`): no lugar do trecho, "João tem 21 capítulos. Tente um número de
  1 a 21."
- **Versículo que não existe** (`Jo 3:99`) ou faixa além do fim (`Jo 3:30-99`): a mensagem de hoje para
  o versículo inexistente; a faixa vai até o último versículo, como hoje.
- **Faixa invertida** (`Jo 3:18-16`): mostra só o versículo 18, como hoje.
- **Referência sem livro no começo** (`3:16; Rm 8:28`): o primeiro trecho mostra "Comece pelo nome do
  livro, como Jo 3:16."; os outros aparecem.
- **Parte que não é referência no meio de referências** (`Jo 3:16; amor`): no lugar dela, a mensagem de
  livro não encontrado, com o botão "Buscar “amor” no texto".
- **Muitos trechos**: até 20 trechos por pesquisa; além disso, aparecem os 20 primeiros e o aviso
  "Mostrei os 20 primeiros trechos. Pesquise os outros em seguida." O endereço guarda só os 20 primeiros;
  por isso, o aviso aparece logo depois da pesquisa, e não ao abrir o endereço compartilhado.
- **Capítulos inteiros longos** (`Sl 119; Sl 119`): aparecem inteiros; a tela pode ficar longa.
- **Livro com um só capítulo** (`Judas 3`, `Fm 4-6`): o número é lido como versículo (Judas 1:3,
  Filemom 1:4-6), como se costuma citar esses livros. Hoje a pesquisa acusa "só 1 capítulo"; isso muda.
  `Jd 1:3` continua funcionando.
- **Falha ao carregar o texto de um livro**: só os trechos desse livro mostram a mensagem de falha, com
  a opção de tentar de novo; os outros aparecem.
- **"Jó" e "Jo"**: continuam distintos em cada trecho (`Jó 1:1; Jo 1:1`).
- **Endereço editado à mão ou antigo**: um endereço de resultado inválido mostra a tela de resultado
  com a mensagem de erro, nunca uma tela em branco.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O campo de pesquisa MUST aceitar várias referências na mesma pesquisa, separadas por ponto e
  vírgula (`;`) ou pela palavra "e" entre espaços.
- **FR-002**: Cada referência MUST aceitar `:`, `.` ou `,` entre capítulo e versículo, e `-` para faixas de
  versículos, como `Jo 2,6-10`, `Jo 2:6-10` e `Jo 2.6-10`.
- **FR-003**: Uma referência sem nome de livro MUST usar o livro da referência anterior. `capítulo:versículo`
  (`5:24`) é outro capítulo e versículo. Um número ou faixa sozinhos (`18`, `18-20`) dependem da referência
  anterior: depois de um versículo ou faixa de versículos, são versículos do mesmo capítulo
  (`Jo 3:16; 18` = João 3:18); depois de um capítulo inteiro, são capítulos (`Sl 23; 91` = Salmo 91). Em livro
  de um só capítulo, são sempre versículos.
- **FR-004**: Os trechos MUST aparecer na ordem em que foram escritos, um depois do outro, na mesma tela.
- **FR-005**: Cada trecho MUST mostrar o título da referência normalizada (por exemplo "João 2:6-10"), os
  versículos, as notas de rodapé desses versículos e o link "Ler no capítulo", que abre o capítulo com o
  primeiro versículo do trecho em evidência, ou no topo quando o trecho é o capítulo inteiro.
- **FR-006**: Um trecho com problema (livro não encontrado, capítulo ou versículo inexistente, falha de
  carregamento) MUST mostrar, no lugar dele, a mesma mensagem que a pesquisa de um trecho mostra hoje,
  incluindo "Você quis dizer…?", sem impedir os outros trechos.
- **FR-007**: Uma pesquisa MUST mostrar no máximo 20 trechos; além disso, mostra os 20 primeiros e um aviso.
- **FR-008**: O resultado da pesquisa por referência MUST abrir numa tela própria, na área de leitura, no
  lugar da tela anterior.
- **FR-008a**: Na tela de resultado, o campo de pesquisa MUST mostrar a pesquisa da tela, também quando ela é
  aberta por um endereço compartilhado; na busca por palavra, MUST mostrar o termo buscado (também por
  endereço compartilhado); nas outras telas, o campo MUST ficar vazio.
- **FR-009**: O painel lateral de pesquisa MUST deixar de existir; nenhum resultado abre à direita da tela.
- **FR-010**: A tela de resultado MUST ter um endereço próprio que, aberto em outra aba ou aparelho, mostra
  os mesmos trechos; o "Voltar" do navegador MUST levar à tela anterior.
- **FR-011**: A pesquisa só com o nome de um livro MUST mostrar, na tela própria, o livro (capítulos e
  "Abrir catálogo de capítulos") e o botão "Buscar “<termo>” no texto".
- **FR-012**: Uma pesquisa sem nenhuma referência reconhecida MUST continuar indo para a busca por palavra
  (`#busca-…`), como hoje.
- **FR-013**: Uma parte que não é referência, no meio de outras referências, MUST mostrar a mensagem de livro
  não encontrado e o botão "Buscar “<parte>” no texto".
- **FR-014**: A pesquisa vinda das páginas estáticas (`/?q=`) MUST levar à tela de resultado quando houver
  referência.
- **FR-015**: Ao abrir a tela de resultado, o foco MUST ir para o título principal, e MUST ser anunciado o
  número de trechos ("1 trecho", "3 trechos").
- **FR-016**: Cada trecho MUST ter um título um nível abaixo do título principal da tela.
- **FR-017**: As mensagens e botões novos MUST seguir o guia de voz (seção 5.4 do CLAUDE.md).
- **FR-018**: A verificação automática MUST conferir a leitura das referências (separadores, vírgula,
  continuação do livro, Jó e Jo, limite de 20, partes inválidas) e o endereço de ida e volta.
- **FR-019**: O texto bíblico MUST continuar sem alterações, e a página MUST continuar sem código inline.

### Key Entities

- **Pesquisa**: o texto digitado; dividido em partes pelos separadores.
- **Trecho pedido** (no modelo de dados: Parte): livro, capítulo e, opcionalmente, versículo inicial e final; ou um erro com a parte
  original e uma sugestão de livro; ou só um livro.
- **Endereço do resultado**: forma compartilhável da lista de trechos pedidos, que reconstrói a mesma tela.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Quem quer ler dois trechos de livros diferentes faz 1 pesquisa em vez de 2.
- **SC-002**: 100% dos formatos de exemplo da spec (`;` e "e"; `:`, `.` e `,`; continuação do livro; capítulo
  inteiro; livro sozinho) dão o resultado esperado na verificação automática.
- **SC-003**: Um endereço de resultado aberto em outro aparelho mostra os mesmos trechos em 100% dos casos
  conferidos.
- **SC-004**: Nenhuma pesquisa abre conteúdo à direita da tela; o resultado ocupa a área de leitura em
  360 px e em 1280 px.
- **SC-005**: Uma pesquisa de 3 trechos de livros já carregados aparece em menos de 1 segundo; com livros
  ainda não carregados, no mesmo tempo que hoje leva um trecho, somado por livro.
- **SC-006**: Com leitor de tela, a pessoa ouve o título e o número de trechos logo depois de pesquisar, e
  passa de um trecho ao outro pela navegação por títulos.

## Assumptions

- A vírgula já é aceita hoje entre capítulo e versículo; a novidade é a lista de trechos. A vírgula não
  separa trechos, para não confundir `Jo 2,6` (capítulo 2, versículo 6) com dois trechos.
- Trechos que atravessam capítulos (`Jo 3:16-4:2`) ficam fora desta feature; aparecem como erro com o
  exemplo de uso, e a pessoa pode pedir `Jo 3:16-36; 4:1-2`.
- A tela de resultado não marca capítulos como lidos; "Ler no capítulo" leva ao leitor, onde isso
  acontece.
- O endereço segue o padrão das outras telas (`#ver-…`), sem servidor e sem páginas geradas novas.
- Livros já baixados não são baixados de novo; os livros de uma pesquisa podem ser carregados ao mesmo
  tempo.
- A busca por palavra (`#busca-…`) não muda nesta feature.
- As melhorias de acessibilidade da feature 006 que tratavam do painel (diálogo, fundo inerte, foco
  devolvido) deixam de ser necessárias, porque o painel some; a tela nova segue o padrão das outras
  telas (foco no título, anúncio).
- Esta feature parte da branch da 006, que ainda não foi juntada à `main`.
