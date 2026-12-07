# Feature Specification: Novas rotas de mapa

**Feature Branch**: `004-novas-rotas`

**Created**: 2026-12-07

**Status**: Draft

**Input**: User description: "Novas rotas de mapa (CLAUDE.md seção 6, item 4): Elias e Eliseu, os reinos divididos de Israel e Judá, o exílio e o retorno, e as sete igrejas do Apocalipse. Os mapas de base reino, mundo e mediterraneo já servem para elas. Seguir o padrão das rotas existentes (passos com versículo, introdução que começa pela história, títulos de passo que contam o acontecimento), o guia de voz 5.4, a arquitetura sem build e a CSP sem inline."

## Clarifications

### Session 2026-12-07

- Q: Quantas rotas entram nesta feature? → A: As quatro (Elias e Eliseu, os reinos de Israel e
  Judá, o exílio e o retorno, as sete igrejas), entregues uma história por vez: cada rota é
  concluída, conferida e comitada antes da seguinte, no mesmo PR.
- Q: O exílio e o retorno ficam numa rota só ou em duas? → A: Uma rota, "O exílio e o retorno", com
  cerca de 13 passos e o percurso de ida e volta.
- Q: Como a rota de Elias mostra a fuga para o Horebe, que fica fora do mapa do reino? → A: O passo
  fica em Berseba, no limite do deserto ("Elias foge para o deserto"), e a narração conta que ele
  caminha 40 dias até o Horebe; o Horebe não vira ponto no mapa e o mapa do reino não muda.
- Q: As conferências automáticas novas (narração de até 30 palavras, lugares dentro do mapa) valem só
  para as rotas novas ou para todas? → A: Para todas as 15 rotas; os textos atuais que passarem do
  limite são corrigidos agora (hoje, só o passo de Siló, em "As 12 tribos", com 33 palavras).
- Q: Na rota do exílio, a linha mostra só o caminho de Judá ou também a deportação de Israel? → A:
  Duas linhas: uma para Israel (Samaria → Assíria) e outra para Judá (Jerusalém → Babilônia →
  Jerusalém); o visualizador passa a desenhar mais de um percurso por rota.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Seguir Elias e Eliseu pelo mapa (Priority: P1)

Quem lê 1 e 2 Reis abre o mapa "Elias e Eliseu" e acompanha, passo a passo, os lugares por onde os
dois profetas passaram: o riacho de Querite, Sarepta, o monte Carmelo, a fuga pelo deserto a partir
de Berseba (a caminho do Horebe), o
chamado de Eliseu, a subida de Elias ao céu junto ao Jordão, Jericó, Suném, Dotã. Cada passo mostra
o lugar no mapa, um título que conta o que aconteceu, uma ou duas frases e o versículo da Nova
Bíblia Viva.

**Why this priority**: são as histórias mais conhecidas do período dos reis e as mais pedidas para
um mapa; usa um mapa de base que já existe; sozinha já entrega uma rota completa.

**Independent Test**: abrir `#mapa-elias`, avançar por todos os passos e conferir que cada um destaca
um lugar, mostra o título, o texto e o versículo carregado do texto bíblico; a rota aparece na página
de mapas e nas páginas de 1 Reis e 2 Reis.

**Acceptance Scenarios**:

1. **Given** a página de mapas, **When** o leitor olha o grupo "Reino", **Then** vê o cartão "Elias e
   Eliseu" depois de "O reino de Davi e Salomão" e de "Os reinos de Israel e Judá".
2. **Given** a rota aberta, **When** o leitor avança os passos, **Then** cada passo amplia o lugar,
   mostra título, narração no presente e o versículo indicado.
3. **Given** a página do livro 1 Reis ou 2 Reis, **When** o leitor desce até "Mapas deste livro",
   **Then** vê o cartão da rota.
4. **Given** um lugar de localização discutida (por exemplo, o riacho de Querite), **When** o passo
   aparece, **Then** o marcador é vazado e a legenda explica o que isso significa.

---

### User Story 2 - Ver o reino dividido em Israel e Judá (Priority: P1)

Depois de Salomão, o reino se divide. O leitor abre "Os reinos de Israel e Judá" e vê, em duas
cores, o reino do Norte (Israel, capital em Siquém e depois Samaria) e o do Sul (Judá, capital
Jerusalém), com passos que contam a divisão, os bezerros de ouro em Betel e Dã, a fundação de
Samaria, a queda de Samaria diante da Assíria e o cerco de Senaqueribe a Jerusalém.

**Why this priority**: é o pano de fundo de quase todos os livros dos profetas; sem ele, Elias, os
reis e o exílio ficam soltos.

**Independent Test**: abrir `#mapa-reinos`, conferir as duas áreas coloridas e os passos, e que um
passo de área destaca o reino correspondente.

**Acceptance Scenarios**:

1. **Given** a rota aberta, **When** o leitor vê o mapa inteiro, **Then** distingue o reino do Norte e
   o do Sul por cor e por rótulo escrito, não só pela cor.
2. **Given** um passo sobre um dos reinos, **When** ele aparece, **Then** a área daquele reino fica
   destacada.
3. **Given** a legenda, **When** o leitor a lê, **Then** sabe que as fronteiras são aproximadas e
   mudaram ao longo de dois séculos.

---

### User Story 3 - Acompanhar o exílio e o retorno (Priority: P2)

O leitor abre "O exílio e o retorno", uma rota só com o percurso de ida e volta, e acompanha a
deportação de Israel para a
Assíria, a de Judá para a Babilônia, Daniel na Babilônia, o decreto de Ciro, o retorno com
Zorobabel, Esdras e Neemias reconstruindo Jerusalém, e Ester em Susã.

**Why this priority**: completa a história do Antigo Testamento, mas depende de um mapa maior e é
menos consultada que as duas primeiras.

**Independent Test**: abrir `#mapa-exilio`, avançar pelos passos e conferir que o percurso vai de Jerusalém à
Mesopotâmia e volta, com o versículo de cada passo.

**Acceptance Scenarios**:

1. **Given** a página de mapas, **When** o leitor procura o exílio, **Then** encontra a rota num grupo
   entre "Reino" e "Jesus".
2. **Given** a rota aberta, **When** o leitor avança, **Then** uma linha mostra a deportação de Israel
   (Samaria → Assíria) e outra, a ida de Judá para a Babilônia e a volta para Jerusalém.
3. **Given** as duas linhas no mapa, **When** o leitor lê a legenda, **Then** sabe qual linha é de
   Israel e qual é de Judá sem depender só da cor (por exemplo, linha cheia e linha tracejada,
   descritas na legenda).

---

### User Story 4 - Visitar as sete igrejas do Apocalipse (Priority: P2)

Quem lê Apocalipse 1 a 3 abre "As sete igrejas do Apocalipse" e segue a ordem das cartas: de Patmos,
onde João recebe a visão, para Éfeso, Esmirna, Pérgamo, Tiatira, Sardes, Filadélfia e Laodiceia. Cada
passo resume a mensagem à igreja e mostra o versículo.

**Why this priority**: muito procurada por quem estuda Apocalipse; percurso curto e com locais bem
conhecidos.

**Independent Test**: abrir `#mapa-igrejas`, conferir os oito passos (Patmos e as sete cidades) na
ordem de Apocalipse 2–3 e o cartão na página de Apocalipse.

**Acceptance Scenarios**:

1. **Given** a página de mapas, **When** o leitor olha o grupo "Igreja", **Then** vê o cartão "As
   sete igrejas do Apocalipse" depois das viagens de Paulo.
2. **Given** a rota aberta, **When** o leitor avança, **Then** os passos seguem a ordem das cartas e a
   linha do percurso forma o circuito entre as cidades.

---

### Edge Cases

- **Lugar fora da área do mapa de base** (por exemplo, o monte Horebe, ao sul do mapa do reino): o
  passo fica no último lugar visível do caminho (Berseba) e a narração cita o destino; o mapa de base
  não é ampliado, para não mudar as rotas atuais.
- **Local de identificação incerta** (Querite, Tesbi, o lugar da subida de Elias): marcador
  vazado e menção curta na narração ou na legenda ("localização incerta", "a tradição identifica…"),
  sem esconder nem exagerar.
- **Nomes com grafia diferente na Nova Bíblia Viva** (por exemplo, Sarepta/Zarefate, Senaqueribe): o
  título e o rótulo seguem a grafia da NBV; a forma mais conhecida aparece uma vez entre parênteses.
- **Versículo indicado num passo não existe no texto** (erro de digitação): a verificação automática
  acusa antes do commit.
- **Rótulos que se sobrepõem** em regiões densas (Samaria, Siquém, Betel, Jerusalém): o visualizador
  esconde os sobrepostos e mostra o do passo atual; os outros reaparecem ao ampliar.
- **Celular estreito (360 px)**: os passos, a legenda e os botões de zoom funcionam como nas rotas
  atuais, sem rolagem lateral.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O site MUST ganhar quatro rotas interativas: "Elias e Eliseu", "Os reinos de Israel e
  Judá", "O exílio e o retorno" (uma rota, com ida e volta) e "As sete igrejas do Apocalipse",
  passando de 11 para 15 mapas interativos. Cada rota é entregue e conferida por inteiro antes da
  seguinte, na ordem das histórias.
- **FR-002**: Cada rota MUST seguir o padrão das rotas atuais: título, introdução que começa pela
  história numa frase com verbo de ação, legenda com os avisos de incerteza e a chave de marcadores,
  passos com lugar, título, narração e versículo.
- **FR-003**: O título de cada passo MUST contar o acontecimento e MUST NOT repetir o nome do lugar.
- **FR-004**: A narração de cada passo MUST estar no presente, com 1 a 2 frases e até 30 palavras.
- **FR-005**: O versículo de cada passo MUST ser lido do texto bíblico do site na hora em que o passo
  aparece; nenhuma citação é digitada à mão.
- **FR-006**: Cada rota MUST ter entre 8 e 15 passos e mostrar todos os seus lugares dentro da área do
  mapa de base.
- **FR-007**: Lugares de identificação incerta MUST ter marcador vazado; os prováveis, marcador cheio.
- **FR-008**: "Os reinos de Israel e Judá" MUST mostrar os dois reinos como áreas de cores diferentes,
  identificadas também por rótulo escrito, e destacar a área do reino nos passos que tratam dele.
- **FR-009**: Cada rota MUST aparecer na página de mapas no grupo da sua época: Elias e Eliseu e os
  reinos no grupo "Reino", depois de "O reino de Davi e Salomão"; o exílio e o retorno num grupo novo,
  "Exílio e retorno", entre "Reino" e "Jesus"; as sete igrejas no grupo "Igreja", depois das viagens
  de Paulo.
- **FR-010**: Cada rota MUST aparecer em "Mapas deste livro" nas páginas dos livros relacionados (por
  exemplo, 1 e 2 Reis; 2 Crônicas; Esdras, Neemias, Ester, Daniel, Jeremias; Apocalipse).
- **FR-011**: Cada rota MUST ter endereço próprio (`#mapa-<id>`) e título de aba "<título da rota> ·
  Bíblia Aberta para Todos", como as rotas atuais.
- **FR-012**: Os nomes próprios MUST seguir a grafia da Nova Bíblia Viva; quando houver forma mais
  conhecida, ela aparece uma vez entre parênteses.
- **FR-013**: Os textos MUST seguir o guia de voz 5.4 ("você", sem jargão de igreja, "a.C." nas
  datas, "localização incerta" quando for o caso).
- **FR-014**: A capa MUST continuar mostrando o número correto de mapas interativos.
- **FR-015**: As rotas MUST funcionar a partir de 360 px, nos temas claro e escuro, com o arrastar, a
  pinça e os botões de zoom das rotas atuais, sem estilos ou scripts embutidos na página.
- **FR-016**: Uma rota MUST poder ter mais de um percurso (linha); "O exílio e o retorno" usa dois,
  distinguidos por cor e por traço, e a legenda explica cada um. As rotas com um percurso só continuam
  desenhadas como hoje.

### Key Entities

- **Rota**: título, introdução, legenda, mapa de base, livros relacionados, grupo, ampliação por
  passo, lugares, um ou mais percursos (cada um, uma sequência de lugares), passos e, quando houver,
  áreas.
- **Lugar**: nome (grafia da NBV), posição e certeza (provável ou incerto).
- **Passo**: lugar, título do acontecimento, narração e referência ao versículo (livro, capítulo,
  versículo inicial e final).
- **Área**: região colorida (por exemplo, um reino), com cor e contorno aproximado.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: As novas rotas aparecem na página de mapas, no grupo da sua época, e a capa passa a
  mostrar o novo total de mapas interativos.
- **SC-002**: 100% dos passos novos têm título que não repete o nome do lugar, narração de até 30
  palavras e versículo existente, conferidos automaticamente.
- **SC-003**: 100% dos lugares das novas rotas ficam dentro da área visível do mapa de base.
- **SC-004**: Um leitor abre uma rota nova a partir da página de um livro relacionado em até 2 toques.
- **SC-005**: As rotas novas não apresentam rolagem lateral em 360 px e passam no contraste AA nos dois
  temas, como as atuais.
- **SC-006**: As rotas atuais continuam com os mesmos passos, lugares e versículos, na mesma ordem da
  página de mapas (exceto pelos cartões novos); só muda a narração dos passos que passam de 30
  palavras, encurtada sem mudar o sentido.
- **SC-007**: A verificação automática confere, em todas as rotas, a narração de até 30 palavras e que
  todos os lugares ficam dentro do mapa de base, e acusa qualquer passo fora da regra.

## Assumptions

- As rotas usam mapas desenhados do próprio projeto ("reino", "mundo", "mediterraneo") ou uma versão
  ampliada deles; nenhum mapa novo de terceiros é necessário. Os mapas de Shepherd não recebem rotas.
- As posições dos lugares vêm de fontes de referência de geografia bíblica e são aproximadas, como nas
  rotas atuais; a revisão por um especialista continua sendo um próximo passo separado (seção 6,
  item 7).
- As datas citadas nas narrações são as aproximações usuais (por exemplo, a queda de Samaria em
  722 a.C. e a de Jerusalém em 586 a.C.).
- O texto bíblico não é alterado; os versículos vêm de `data/`.
- Nenhuma mudança no leitor, nos planos de leitura nem nas páginas `/ler/`. Nas rotas atuais, a única
  mudança é encurtar narrações acima de 30 palavras.
