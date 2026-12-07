# Feature Specification: Plano de leitura

**Feature Branch**: `003-plano-leitura`

**Created**: 2026-12-07

**Status**: Draft

**Input**: User description: "Plano de leitura da Bíblia (CLAUDE.md seção 6, item 5): o leitor escolhe um plano (por exemplo, a Bíblia em um ano), vê a leitura do dia, abre os capítulos do dia no leitor e acompanha o progresso usando o mesmo sistema de capítulos lidos (localStorage, sem conta). Seguir o guia de voz 5.4, a arquitetura sem build, a CSP sem inline e celular e acessibilidade primeiro."

## Clarifications

### Session 2026-12-07

- Q: Quais planos oferecer e em que ordem os capítulos são lidos? → A: Três planos: "A Bíblia em
  um ano" (365 dias, com Antigo e Novo Testamento distribuídos juntos ao longo do ano, de modo que
  terminam no mesmo dia), "O Novo Testamento em 90 dias" e "Os Evangelhos em 30 dias" (estes dois
  na ordem da Bíblia).
- Q: Quando o dia do plano avança? → A: No ritmo do leitor: o dia atual é o primeiro dia ainda não
  concluído. A página do plano mostra, numa linha discreta, em que dia o leitor estaria pelo
  calendário desde a data de início, sem tom de cobrança.
- Q: O plano usa os mesmos capítulos lidos do site? → A: Não; o plano tem marcas próprias. Só conta
  no plano o que for marcado depois de começá-lo. Marcar "Li este capítulo" conta no plano e no site;
  deixar, trocar ou recomeçar o plano nunca apaga os capítulos lidos do site.
- Q: Como fica o botão de leitura num capítulo do plano que já estava lido no site antes de começar
  o plano? → A: Um botão só, que segue o plano: num capítulo do plano em andamento, o botão mostra o
  estado no plano ("Li este capítulo" ou "✓ Lido"); marcar registra no plano e no site. Fora do
  plano, o botão continua como hoje.
- Q: Com um plano em andamento, o que é o destaque da capa: a leitura de hoje ou "Continuar: João 4"?
  → A: Os dois lado a lado, com o mesmo peso: "Ler a leitura de hoje" e "Continuar: <livro cap>".
  Quando os dois abririam o mesmo capítulo, aparece só "Ler a leitura de hoje".
- Q: O cabeçalho do site ganha um item "Planos"? → A: Sim, "Livros · Planos · Mapas" em todas as
  telas, inclusive nas páginas estáticas `/ler/`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Escolher um plano e ler a leitura do dia (Priority: P1)

Quem quer ler a Bíblia com constância, mas não sabe por onde começar nem quanto ler por dia,
escolhe um plano numa página própria ("Planos de leitura"), vê quantos dias ele tem e quantos
capítulos por dia pede, e começa. A partir daí, o site mostra a **leitura de hoje**: os capítulos
daquele dia, cada um com acesso em um clique ao leitor. Ao terminar um capítulo, o leitor usa o
mesmo botão "Li este capítulo" de sempre, e o capítulo aparece como lido no plano.

**Why this priority**: é o coração da feature. Sem escolher um plano e ver a leitura do dia, nada
mais faz sentido; sozinha, esta história já entrega um plano utilizável.

**Independent Test**: num navegador sem dados, abrir a página de planos, começar "A Bíblia em um
ano", abrir o primeiro capítulo do dia 1 pela leitura de hoje, marcar "Li este capítulo" e voltar
ao plano: o capítulo aparece como lido e o dia mostra quanto falta.

**Acceptance Scenarios**:

1. **Given** um visitante sem plano, **When** abre a página de planos, **Then** vê cada plano com
   nome, uma frase sobre ele, número de dias e média de capítulos por dia, e um botão para começar.
2. **Given** um visitante sem plano, **When** começa "A Bíblia em um ano", **Then** vê a leitura do
   dia 1 com a lista de capítulos daquele dia, cada um com link para o leitor.
3. **Given** um plano em andamento, **When** o leitor abre um capítulo da leitura de hoje e marca
   "Li este capítulo", **Then** ao voltar ao plano o capítulo aparece como lido.
4. **Given** um plano em andamento, **When** todos os capítulos do dia estão lidos, **Then** o dia
   aparece como concluído, com a mensagem "Leitura do dia concluída!" e um link para ler o dia
   seguinte já, se o leitor quiser (sem esperar o dia do calendário).
5. **Given** o leitor está num capítulo que faz parte do plano, **When** termina o
   capítulo, **Then** encontra, junto aos botões do capítulo, um link para o próximo capítulo do
   dia ou, se era o último, para voltar ao plano.

---

### User Story 2 - Ver a leitura de hoje logo na capa (Priority: P1)

Quem já tem um plano em andamento abre o site e encontra, na capa, a leitura de hoje: o dia do
plano, os capítulos e um botão para continuar. Não precisa procurar o plano no menu.

**Why this priority**: a constância depende de o caminho diário ser curto. Se o plano ficar
escondido numa página, o leitor esquece.

**Independent Test**: com um plano começado, abrir a página inicial: a capa mostra a leitura de
hoje e o botão leva ao primeiro capítulo ainda não lido do dia.

**Acceptance Scenarios**:

1. **Given** um plano em andamento, **When** o leitor abre a capa, **Then** vê o nome do plano, o
   dia atual ("Dia 12 de 365"), os capítulos do dia e o botão "Ler a leitura de hoje", que abre o
   primeiro capítulo ainda não lido do dia, ao lado do botão "Continuar: <livro cap>", com o mesmo
   peso.
2. **Given** um plano em andamento em que o próximo capítulo do dia é o mesmo do "Continuar",
   **When** o leitor abre a capa, **Then** vê só o botão "Ler a leitura de hoje".
3. **Given** nenhum plano em andamento, **When** o visitante abre a capa, **Then** vê um convite
   curto para conhecer os planos, sem números zerados.
4. **Given** um plano em que todos os dias estão concluídos, **When** o leitor abre a capa, **Then**
   vê uma mensagem de parabéns e um convite para escolher outro plano.

---

### User Story 3 - Acompanhar o andamento do plano (Priority: P2)

O leitor quer saber quanto já fez e quanto falta: vê a porcentagem do plano, os dias concluídos e
a lista de todos os dias, e pode abrir qualquer dia (passado ou futuro) para ler ou recuperar uma
leitura que ficou para trás.

**Why this priority**: dá sensação de progresso e permite recuperar dias perdidos, mas o plano já
funciona sem isso.

**Independent Test**: com alguns dias concluídos, abrir a página do plano: a porcentagem e os dias
concluídos batem com os capítulos marcados, e um dia futuro pode ser aberto e lido.

**Acceptance Scenarios**:

1. **Given** um plano em andamento, **When** o leitor abre a página do plano, **Then** vê a
   porcentagem concluída, quantos dias faltam e a lista de dias, com os concluídos destacados como
   os capítulos lidos do site.
2. **Given** a lista de dias, **When** o leitor escolhe um dia qualquer, **Then** vê os capítulos
   daquele dia e pode lê-los.
3. **Given** um plano começado há 40 dias e concluído até o dia 25, **When** o leitor abre o plano,
   **Then** vê "Dia 26" como leitura atual e, numa linha discreta, que pelo calendário estaria no
   dia 40, sem linguagem de cobrança.

---

### User Story 4 - Trocar, deixar ou recomeçar o plano (Priority: P3)

O leitor pode desistir de um plano, trocar por outro ou recomeçar do zero, sem perder os capítulos
que já leu no site.

**Why this priority**: necessário para a vida real, mas raro; pode vir depois.

**Independent Test**: com um plano em andamento, escolher "Deixar este plano" e começar outro: o
novo plano aparece na capa e os capítulos lidos do site continuam marcados.

**Acceptance Scenarios**:

1. **Given** um plano em andamento, **When** o leitor escolhe "Deixar este plano" e confirma,
   **Then** o plano sai da capa e os capítulos lidos do site continuam como estavam.
2. **Given** um plano em andamento, **When** o leitor começa outro plano, **Then** o site pede
   confirmação, avisando que o plano atual será deixado.
3. **Given** um plano em andamento, **When** o leitor escolhe "Recomeçar" e confirma, **Then** as
   marcas do plano são apagadas, o plano volta ao dia 1 com a data de hoje como início e os
   capítulos lidos do site continuam como estavam.

---

### Edge Cases

- **Capítulos já lidos antes de começar o plano**: não contam no plano (FR-006). Ao abrir um desses
  capítulos, o botão mostra "Li este capítulo" (estado no plano), e marcá-lo registra no plano; no
  site ele continua lido.
- **Leitor desmarca um capítulo** ("✓ Lido" clicado de novo): o capítulo volta a não lido no site e
  no plano, e o dia deixa de estar concluído; o dia atual volta a ser o primeiro dia não concluído.
- **Leitor fica dias sem abrir o site**: ao voltar, continua do primeiro dia não concluído; a linha
  do calendário mostra a diferença, sem cobrança.
- **Leitor adianta dias futuros**: os dias concluídos à frente continuam concluídos; o dia atual é
  o primeiro dia não concluído, mesmo que dias depois dele já estejam feitos.
- **Plano começado e nenhum capítulo lido no mesmo dia**: a linha do calendário só aparece quando a
  diferença for de pelo menos 1 dia.
- **Último dia do plano concluído**: o plano mostra parabéns e passa a constar como concluído; a capa
  deixa de mostrar a leitura de hoje e convida a escolher outro plano.
- **Dados do navegador apagados ou outro aparelho**: o plano some junto com os capítulos lidos (já é
  uma limitação conhecida do site); a página de planos aparece como para um novo visitante.
- **Dados guardados corrompidos ou de um plano que não existe mais**: o site ignora o plano salvo e
  mostra a página de planos, sem erro.
- **Endereço de um dia inexistente** (por exemplo, dia 400 de um plano de 365 dias): o site mostra a
  página do plano, sem erro.
- **Leitor abre o capítulo por fora do plano** (sumário, pesquisa, página `/ler/`): ao marcar como
  lido, ele conta no plano do mesmo jeito.
- **Celular estreito (360 px)**: a lista de capítulos do dia, os botões e o cabeçalho com "Livros ·
  Planos · Mapas" cabem sem rolagem lateral.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O site MUST ter uma página "Planos de leitura", alcançável pela capa e pelo item
  "Planos" do cabeçalho, entre "Livros" e "Mapas", presente em todas as telas do leitor e nas
  páginas estáticas `/ler/` (que levam à página de planos do leitor), que lista os planos disponíveis com nome, uma frase, número de dias e média de
  capítulos por dia.
- **FR-002**: O site MUST oferecer três planos: "A Bíblia em um ano" (1.189 capítulos em 365 dias,
  com Antigo e Novo Testamento distribuídos juntos, cada um na ordem da Bíblia, de modo que os dois
  terminam no dia 365), "O Novo Testamento em 90 dias" (260 capítulos, na ordem da Bíblia) e "Os
  Evangelhos em 30 dias" (89 capítulos, de Mateus a João). Cada plano cobre todos os capítulos que promete,
  sem repetir nem pular capítulos, e com quantidade de capítulos por dia equilibrada (a diferença
  entre o dia mais longo e o mais curto não passa de 2 capítulos, salvo capítulos excepcionalmente
  longos, como o Salmo 119).
- **FR-003**: O leitor MUST poder começar um plano com um toque quando não há plano em andamento
  (com um em andamento, vale a confirmação de FR-013); só um plano fica em andamento por vez.
- **FR-004**: O "dia atual" do plano MUST ser o primeiro dia ainda não concluído (ritmo do leitor).
  A página do plano MUST mostrar também, numa linha discreta, o dia em que o leitor estaria pelo
  calendário (dias passados desde a data de início, mais um), só quando esse número for maior que o
  dia atual, sem linguagem de cobrança.
- **FR-005**: A leitura de um dia MUST listar seus capítulos na ordem do plano, cada um marcado como
  lido ou não, com link que abre o capítulo no leitor do site.
- **FR-006**: O plano MUST ter marcas próprias: só conta no plano o capítulo marcado como lido
  depois de começar o plano. Marcar "Li este capítulo" no leitor MUST marcar o capítulo no site e,
  se ele fizer parte do plano em andamento, no plano. Desmarcar MUST tirar a marca dos dois. Num
  capítulo que faz parte do plano em andamento, o botão de leitura MUST mostrar o estado no plano
  ("Li este capítulo" ou "✓ Lido"), mesmo que o capítulo já esteja lido no site; fora do plano, o
  botão continua mostrando o estado no site. Deixar, trocar ou recomeçar o plano MUST NOT apagar capítulos lidos
  do site.
- **FR-007**: Um dia MUST constar como concluído quando todos os seus capítulos estiverem lidos; o
  plano MUST constar como concluído quando todos os dias estiverem concluídos.
- **FR-008**: Com um plano em andamento, a capa MUST mostrar a leitura de hoje: nome do plano, "Dia
  N de T", capítulos do dia com o estado de cada um e o botão "Ler a leitura de hoje", que abre o
  primeiro capítulo não lido do dia.
  Ao lado dele, com o mesmo peso visual, MUST continuar o botão "Continuar: <livro cap>" que a capa
  já mostra para quem já leu; quando os dois abririam o mesmo capítulo, só "Ler a leitura de hoje"
  aparece.
- **FR-009**: Sem plano em andamento, a capa MUST mostrar um convite curto para conhecer os planos,
  sem contadores zerados.
- **FR-010**: Quando o capítulo aberto faz parte do plano em andamento, a tela de leitura MUST
  oferecer, junto aos botões do capítulo, um link para o próximo capítulo não lido **do dia a que
  esse capítulo pertence** ou, se não houver, para voltar ao plano. A regra vale também logo depois
  de marcar o último capítulo do dia, quando a leitura de hoje já passou para o dia seguinte.
- **FR-011**: A página do plano em andamento MUST mostrar a porcentagem concluída, os dias
  concluídos e restantes e a lista de todos os dias, permitindo abrir qualquer dia.
- **FR-012**: O leitor MUST poder recomeçar o plano em andamento, com confirmação: as marcas do
  plano são apagadas e a data de início passa a ser hoje.
- **FR-013**: O leitor MUST poder deixar o plano e começar outro, com confirmação antes de deixar um
  plano em andamento.
- **FR-014**: O plano escolhido, a data de início e o andamento MUST ficar guardados só no aparelho
  e no navegador do leitor, como os capítulos lidos, sem conta nem servidor.
- **FR-015**: Cada tela nova (lista de planos, plano, dia) MUST ter endereço próprio na navegação do
  site, que pode ser salvo como favorito, funciona com voltar e avançar do navegador e atualiza o
  título da aba (por exemplo "A Bíblia em um ano · Bíblia Aberta para Todos").
- **FR-016**: Dados guardados inválidos ou de um plano inexistente MUST ser ignorados sem erro; o
  site mostra a página de planos.
- **FR-017**: Todos os textos novos MUST seguir o guia de voz 5.4: "você", botões que começam com
  verbo, frases curtas, sem jargão de igreja.
- **FR-018**: As telas novas MUST funcionar a partir de 360 px, nos temas claro e escuro, com alvos
  de toque de pelo menos 44 px, foco visível, contraste AA e estados (lido, concluído) que não
  dependam só de cor.
- **FR-019**: A feature MUST respeitar a política de segurança do site (nenhum estilo ou script
  embutido na página) e não pode alterar o texto bíblico.

### Key Entities

- **Plano**: leitura proposta pelo site. Tem identificador, nome, frase de apresentação, número de
  dias e a lista de dias. Fixo, igual para todos os leitores.
- **Dia do plano**: número do dia (1 a T) e a lista ordenada de capítulos (livro e capítulo) a ler
  naquele dia.
- **Plano em andamento**: escolha do leitor, guardada no aparelho: qual plano, data de início e os
  capítulos marcados como lidos no plano (marcas próprias, FR-006).
- **Capítulo lido**: o mesmo registro que o site já usa para "Li este capítulo".

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Um visitante novo começa um plano e abre o primeiro capítulo da leitura de hoje em até
  3 toques a partir da capa.
- **SC-002**: Com um plano em andamento, a leitura de hoje é acessível em 1 toque a partir da capa.
- **SC-003**: Cada plano cobre exatamente os capítulos que promete (por exemplo, os 1.189 capítulos
  em "A Bíblia em um ano"), sem repetição nem falta, conferido automaticamente.
- **SC-004**: Em 100% dos casos, marcar ou desmarcar um capítulo no leitor muda o andamento do plano
  na próxima vez que a tela do plano ou a capa é aberta.
- **SC-005**: Deixar, trocar ou recomeçar o plano preserva 100% dos capítulos lidos do site.
- **SC-006**: As telas novas não apresentam rolagem lateral em 360 px e passam no contraste AA nos
  dois temas.
- **SC-007**: O site continua funcionando normalmente, sem erros no console, para quem nunca usa um
  plano.
- **SC-008**: Em "A Bíblia em um ano", o último capítulo do Antigo e o último do Novo Testamento caem
  no dia 365, e nenhum dia tem mais de 2 capítulos de diferença em relação aos outros, salvo
  capítulos excepcionalmente longos.

## Assumptions

- Os planos são fixos e definidos pelo site; o leitor não monta planos personalizados nesta versão.
- Não há lembretes, notificações nem e-mails; o site não sabe quando o leitor não abriu a página.
- Não há sincronização entre aparelhos; vale a mesma limitação dos capítulos lidos (seção 7 do
  CLAUDE.md).
- Os planos usam a ordem e os capítulos da Nova Bíblia Viva já disponíveis no site; nenhum texto
  bíblico novo é necessário.
- A unidade de leitura é o capítulo inteiro; planos que dividem capítulos (por exemplo, por
  versículos) ficam fora do escopo.
- O "dia" é o dia do calendário no relógio do aparelho do leitor.
- As páginas estáticas `/ler/` não mostram o plano (não têm JavaScript); o plano existe só no leitor.
  Elas só ganham o item "Planos" no cabeçalho, copiado do leitor como os demais.
- Planos de leitura de outros projetos (listas prontas com direitos autorais) não são copiados; as
  divisões de capítulos são calculadas pelo próprio site.
