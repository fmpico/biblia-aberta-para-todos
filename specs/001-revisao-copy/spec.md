# Feature Specification: Revisão de copy do site

**Feature Branch**: `001-revisao-copy`

**Created**: 2026-12-07

**Status**: Draft

**Input**: User description: "Aplicar a revisão de copy da seção 5.3 do CLAUDE.md: capa (título, subtítulo, botões "Começar a ler", "Primeira vez? Comece pelo Evangelho de João", "Explorar os mapas", contadores para novo visitante e para quem já leu com "Continuar: <livro cap>"), navegação e leitura (menu "Livros", link "← Todos os livros", botão "Li este capítulo" / "✓ Lido", placeholder da pesquisa, erro de livro com sugestão "Você quis dizer…?", rodapé de uma linha com link para créditos completos), página de mapas (subtítulo, etiquetas "Passo a passo"/"Atlas histórico", ordem histórica com grupos Patriarcas, Êxodo e conquista, Reino, Jesus, Igreja), introduções das rotas (Êxodo, Abraão, Davi, Tribos, Jerusalém) começando pela história, e títulos dos passos que contam o que aconteceu (Paulo 1, 2, 3, Roma, Mundo do AT, Davi, Jesus, Tribos). Seguir o guia de voz 5.4 e a arquitetura sem build."

## Clarifications

### Session 2026-12-07

- Q: Nesta feature, vamos acrescentar cabeçalhos de segurança à configuração da Vercel? → A: Sim,
  agora: CSP restrita ao próprio site e ao Google Fonts, `nosniff`, `Referrer-Policy`,
  `Permissions-Policy` restritiva e proibição de abrir o site em frames de outros sites.
- Q: Para onde o botão "Continuar" da capa deve levar o leitor que volta? → A: Ao último capítulo
  aberto; se ele já estiver lido, ao capítulo seguinte (passando ao próximo livro se preciso).
- Q: A feature deve incluir verificação automática além da conferência manual? → A: Sim, um
  script sem dependências em `scripts/`, fora da publicação, mais a conferência no navegador.
- Q: A feature só termina depois de conferida numa prévia publicada na Vercel? → A: Sim:
  conferência local completa e, no fim, repositório conectado ao GitHub e à Vercel, com uma
  prévia conferida antes de juntar a branch à principal.
- Q: Estilos inline existentes conflitam com a CSP; liberar ou mover? → A: Mover todos para o
  `estilo.css`; a CSP não libera estilos inline.
- Q: Qual é a branch principal no GitHub? → A: `main`; a `master` local é enviada como `main`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Primeira visita entende o site e escolhe por onde começar (Priority: P1)

Uma pessoa chega à capa pela primeira vez. Em poucos segundos ela entende que pode ler a Bíblia
inteira de graça, sem cadastro, achar versículos e ver mapas. Ela escolhe um de três caminhos:
começar por Gênesis, começar pelo Evangelho de João (sugestão para quem nunca leu) ou explorar
os mapas. Ela não vê contadores zerados.

**Why this priority**: a capa é a primeira impressão e decide se a pessoa fica. Hoje ela não
mostra os diferenciais e desanima com "0 capítulos".

**Independent Test**: abrir a capa num navegador sem progresso salvo e conferir título,
subtítulo, os três caminhos e os contadores do site.

**Acceptance Scenarios**:

1. **Given** um visitante sem progresso salvo, **When** abre a capa, **Then** vê o título
   "A Bíblia inteira, em linguagem de hoje. Grátis e sem cadastro." e o subtítulo
   "Leia os 66 livros, ache qualquer versículo em segundos e veja no mapa por onde Abraão,
   Moisés, Jesus e Paulo andaram."
2. **Given** o mesmo visitante, **When** olha os números da capa, **Then** vê
   "66 livros · 1.189 capítulos · 11 mapas interativos" e nenhum contador de progresso.
3. **Given** o mesmo visitante, **When** toca em "Começar a ler", **Then** abre Gênesis 1.
4. **Given** o mesmo visitante, **When** toca em "Primeira vez? Comece pelo Evangelho de João",
   **Then** abre João 1.
5. **Given** o mesmo visitante, **When** toca em "Explorar os mapas", **Then** abre a página
   de mapas.

---

### User Story 2 - Leitor que volta retoma de onde parou (Priority: P1)

Uma pessoa que já marcou capítulos volta ao site. A capa mostra quanto ela já leu e um botão
que leva direto ao próximo capítulo.

**Why this priority**: manter o hábito de leitura é o principal motivo de retorno.

**Independent Test**: marcar alguns capítulos, voltar à capa e conferir o resumo e o botão
"Continuar".

**Acceptance Scenarios**:

1. **Given** um leitor com 12 capítulos lidos cujo último capítulo aberto foi João 3, já marcado
   como lido, **When** abre a capa, **Then** vê "Você já leu 12 capítulos (1% da Bíblia)" e o
   botão "Continuar: João 4".
2. **Given** um leitor cujo último capítulo aberto foi João 3, ainda não marcado como lido,
   **When** abre a capa, **Then** o botão é "Continuar: João 3".
3. **Given** um leitor com 1 capítulo lido, **When** abre a capa, **Then** o texto usa o
   singular ("Você já leu 1 capítulo").
4. **Given** um leitor na página de um capítulo não lido, **When** toca em "Li este capítulo",
   **Then** o botão passa a mostrar "✓ Lido"; **When** toca de novo, **Then** o capítulo volta a
   não lido e o botão volta a "Li este capítulo".

---

### User Story 3 - Navegação e pesquisa com nomes claros e consistentes (Priority: P2)

Quem navega encontra sempre os mesmos nomes para as mesmas coisas e, quando digita errado na
pesquisa, recebe uma mensagem que ajuda a corrigir.

**Why this priority**: reduz a confusão, mas o site já funciona sem essa mudança.

**Independent Test**: percorrer menu, página de livro, capítulo e página de mapas conferindo os
nomes; fazer pesquisas válidas e inválidas.

**Acceptance Scenarios**:

1. **Given** qualquer tela, **When** o leitor olha o menu, **Then** vê "Livros" (e não
   "Sumário") ao lado de "Mapas".
2. **Given** a página de um livro, de um capítulo ou de mapas, **When** o leitor procura o link
   de volta, **Then** encontra "← Todos os livros", com esse mesmo texto em todas as telas.
3. **Given** o campo de pesquisa vazio, **When** o leitor olha para ele, **Then** vê
   "Busque um versículo: Jo 3:16, Sl 23…".
4. **Given** o leitor digita "Genesus 1" (livro inexistente parecido com Gênesis), **When**
   pesquisa, **Then** vê "Não encontrei o livro "Genesus 1"." e a sugestão "Você quis dizer Gênesis?",
   que abre a referência corrigida ao ser tocada.
5. **Given** o leitor digita um texto sem nenhum livro parecido, **When** pesquisa, **Then** vê
   "Não encontrei o livro "…"." com exemplos de formatos aceitos, sem sugestão.
6. **Given** qualquer página, **When** o leitor olha o rodapé, **Then** vê uma linha:
   "Texto: Nova Bíblia Viva (Biblica, CC BY-SA 4.0) · Mapas: Shepherd (1923) e mapas próprios ·
   Créditos completos"; **When** toca em "Créditos completos", **Then** vê o crédito integral
   exigido pela licença, incluindo a nota de que o texto foi só convertido de formato.

---

### User Story 4 - Mapas na ordem da história, com introduções que contam a história (Priority: P2)

Quem abre a página de mapas escolhe uma história, organizada na ordem bíblica. Cada rota começa
contando a história, e os avisos de incerteza ficam na legenda.

**Why this priority**: os mapas são um diferencial forte; a ordem e o texto atuais dificultam a
escolha.

**Independent Test**: abrir a página de mapas e conferir grupos, ordem, etiquetas e subtítulo;
abrir as cinco rotas com introdução nova e conferir introdução e legenda.

**Acceptance Scenarios**:

1. **Given** a página de mapas, **When** o leitor a abre, **Then** vê o subtítulo "Escolha uma
   história e siga o caminho passo a passo, com o versículo de cada lugar."
2. **Given** a página de mapas, **When** o leitor percorre a lista, **Then** vê os grupos nesta
   ordem: Patriarcas (Mundo do Antigo Testamento, Abraão) → Êxodo e conquista (Êxodo, Tribos) →
   Reino (Davi e Salomão) → Jesus (Vida de Jesus, Jerusalém) → Igreja (Paulo 1, Paulo 2,
   Paulo 3, Viagem a Roma), seguidos do Atlas histórico.
3. **Given** um cartão de rota, **When** o leitor o vê, **Then** a etiqueta é "Passo a passo";
   num cartão do atlas, a etiqueta é "Atlas histórico".
4. **Given** as rotas Êxodo, Abraão, Davi, Tribos e Jerusalém, **When** o leitor abre cada uma,
   **Then** a introdução é a nova (tabela em FR-016) e nenhum aviso de incerteza que estava na
   introdução antiga se perdeu: ele aparece na legenda.

---

### User Story 5 - Títulos dos passos contam o que aconteceu (Priority: P3)

Ao avançar pelos passos de uma rota, o leitor vê um título que conta o acontecimento, sem
repetir o nome do lugar, que já aparece em destaque.

**Why this priority**: melhora a narrativa, mas é um refinamento de texto.

**Independent Test**: percorrer os passos das rotas afetadas e comparar cada título com a tabela
de FR-018.

**Acceptance Scenarios**:

1. **Given** a 1ª viagem de Paulo, **When** o leitor chega ao passo de Icônio, **Then** o título
   é "Fé e perseguição", e não "Icônio".
2. **Given** as 12 tribos, **When** o leitor chega ao passo de Judá, **Then** o título é
   "A maior porção", e não "Judá".
3. **Given** qualquer rota afetada, **When** o leitor percorre todos os passos, **Then** nenhum
   título (exceto na planta de Jerusalém) é igual ao nome do lugar do passo.

---

### Edge Cases

- Leitor com progresso abaixo de 1% (por exemplo, 3 capítulos): o resumo diz "menos de 1% da
  Bíblia", e não "0%".
- Último capítulo aberto é o último de um livro e já está lido: "Continuar" leva ao capítulo 1
  do livro seguinte. Se for Apocalipse 22, leva ao primeiro capítulo não lido da Bíblia; se todos
  foram lidos, a capa mostra "Você leu a Bíblia inteira! Que tal começar de novo?", com link
  para Gênesis 1, sem botão de continuar.
- Leitor que abriu capítulos mas não marcou nenhum: a capa mostra os números do site (FR-003) e
  também o botão "Continuar" para o último capítulo aberto.
- Valor de progresso salvo inválido ou adulterado no navegador (capítulo inexistente): é
  ignorado, e a capa se comporta como se não houvesse último capítulo aberto.
- Leitor que desmarca todos os capítulos: a capa volta ao estado de novo visitante.
- Pesquisa ambígua entre Jó e João: a sugestão nunca troca um pelo outro quando a abreviação é
  válida ("Jo" continua sendo João, "Jó" continua sendo Jó).
- Pesquisa com livro válido mas capítulo inexistente: mantém a mensagem atual de capítulo
  inválido, reescrita no padrão "o que aconteceu + como resolver".
- Tela de celular estreita (360 px): o título da capa, os três caminhos e a linha do rodapé
  cabem sem rolagem horizontal; os botões continuam com área de toque adequada.
- Rotas que aparecem na página de um livro: seguem a mesma ordem histórica da página de mapas.

## Requirements *(mandatory)*

### Functional Requirements

**Capa**

- **FR-001**: A capa MUST mostrar o título "A Bíblia inteira, em linguagem de hoje. Grátis e sem
  cadastro." e o subtítulo "Leia os 66 livros, ache qualquer versículo em segundos e veja no mapa
  por onde Abraão, Moisés, Jesus e Paulo andaram."
- **FR-002**: A capa MUST oferecer o botão principal "Começar a ler" (abre Gênesis 1), o link
  menor "Primeira vez? Comece pelo Evangelho de João" (abre João 1) e o botão secundário
  "Explorar os mapas" (abre a página de mapas).
- **FR-003**: Para quem não tem capítulos lidos, a capa MUST mostrar "66 livros · 1.189 capítulos
  · 11 mapas interativos", com o número de mapas igual ao número real de rotas passo a passo.
- **FR-004**: Para quem tem capítulos lidos, a capa MUST mostrar "Você já leu N capítulo(s)
  (P% da Bíblia)" e o botão "Continuar: <Livro> <capítulo>", apontando para o último capítulo
  aberto ou, se ele já estiver marcado como lido, para o capítulo seguinte na ordem da Bíblia
  (passando ao livro seguinte quando for o caso). Sempre que houver destino para "Continuar", ele
  é o botão principal, "Explorar os mapas" continua como secundário e "Começar a ler" e "Primeira
  vez?…" não aparecem.

**Navegação e leitura**

- **FR-005**: O item de menu que leva à lista de livros MUST se chamar "Livros".
- **FR-006**: Todos os links de volta à lista de livros MUST usar o texto "← Todos os livros".
- **FR-007**: O botão de marcar capítulo MUST mostrar "Li este capítulo" quando não lido e
  "✓ Lido" quando lido, e um toque no estado lido MUST desmarcar o capítulo.
- **FR-008**: Termos de progresso visíveis MUST usar "lido(s)" em vez de "concluído(s)" em todo o
  site (capa, sumário, página do livro).
- **FR-009**: O campo de pesquisa MUST ter o texto de exemplo "Busque um versículo: Jo 3:16,
  Sl 23…" e um rótulo acessível equivalente.
- **FR-010**: Quando o livro não for reconhecido, a pesquisa MUST mostrar "Não encontrei o livro
  "<texto>"." e, se existir um livro com nome ou abreviação parecida, a sugestão
  "Você quis dizer <Livro>?" como link que executa a pesquisa corrigida.
- **FR-011**: Sem livro parecido, a mensagem de erro MUST trazer exemplos de formatos aceitos.

**Rodapé**

- **FR-012**: O rodapé MUST ter uma linha: "Texto: Nova Bíblia Viva (Biblica, CC BY-SA 4.0) ·
  Mapas: Shepherd (1923) e mapas próprios · Créditos completos".
- **FR-013**: "Créditos completos" MUST dar acesso, na mesma página e sem carregar outro site, ao
  crédito integral da ONBV (copyright, licença com link, marca registrada, "usado com permissão",
  fonte eBible.org, aviso de conversão sem alteração), ao crédito de Shepherd e da
  Perry-Castañeda Library, e à informação de que o progresso fica salvo no navegador.

**Página de mapas**

- **FR-014**: O subtítulo da página de mapas MUST ser "Escolha uma história e siga o caminho
  passo a passo, com o versículo de cada lugar."
- **FR-015**: Os cartões MUST ter a etiqueta "Passo a passo" (rotas) ou "Atlas histórico"
  (mapas de Shepherd) e MUST aparecer em grupos com título, na ordem: Patriarcas (Mundo do
  Antigo Testamento, Abraão), Êxodo e conquista (Êxodo, Tribos), Reino (Davi e Salomão), Jesus
  (Vida de Jesus, Jerusalém), Igreja (1ª, 2ª e 3ª viagem de Paulo, Viagem a Roma) e, por último,
  Atlas histórico.
- **FR-016**: As introduções destas rotas MUST ser substituídas por:

  | Rota | Nova introdução |
  |---|---|
  | Êxodo | Um povo escravo sai do Egito, atravessa o mar e caminha 40 anos até a Terra Prometida. Siga cada parada, do primeiro acampamento à entrada em Canaã. |
  | Abraão | Deus chama Abraão a deixar tudo e partir sem saber para onde. Acompanhe a viagem de mais de 1.500 km, de Ur até Canaã. |
  | Davi e Salomão | Em duas gerações, Israel passa de um pequeno reino de tribos a uma potência do Egito ao Eufrates. Veja como isso aconteceu. |
  | Tribos | Toque numa tribo para ver a terra que ela recebeu e o texto de Josué que descreve as fronteiras. |
  | Jerusalém | Caminhe pela Jerusalém que Jesus conheceu: do templo ao Getsêmani, do Gólgota ao sepulcro vazio. |

- **FR-017**: Os avisos retirados das introduções (rota possível e acampamentos sem localização
  confirmada no Êxodo; caminho mais provável pelos vales dos rios em Abraão; fronteiras
  aproximadas nas Tribos e em Davi; bairro de Bezeta cercado depois em Jerusalém) MUST constar na
  legenda da respectiva rota. Rotas sem legenda hoje (Êxodo, Abraão) MUST ganhar uma.

**Títulos dos passos**

- **FR-018**: Os títulos dos passos MUST ser substituídos conforme a tabela (o nome do lugar
  continua no título grande do passo):

  | Rota | Lugar | Hoje | Novo título |
  |---|---|---|---|
  | Paulo 1 | Icônio (ida) | Icônio | Fé e perseguição |
  | Paulo 1 | Derbe | Derbe | Hora de voltar |
  | Paulo 1 | Atália | Atália | O último porto |
  | Paulo 2 | Listra | Timóteo | Um novo companheiro |
  | Paulo 2 | Filipos | Lídia | A primeira convertida em Filipos |
  | Paulo 2 | Tessalônica | Tessalônica | Três sábados na sinagoga |
  | Paulo 2 | Cesareia | De volta | Missão cumprida |
  | Paulo 3 | Antioquia da Síria | A partida | Pelas igrejas da Galácia |
  | Paulo 3 | Tiro | Tiro | Um aviso dos irmãos |
  | Paulo 3 | Cesareia | Pronto para tudo | Pronto até para morrer |
  | Roma | Sidom | Sidom | Um oficial bondoso |
  | Roma | Siracusa | Siracusa | Três dias de parada |
  | Roma | Potéoli | Potéoli | Irmãos no caminho |
  | Roma | Roma | Roma | O evangelho na capital |
  | Mundo do AT | Harã | Harã | O chamado |
  | Mundo do AT | Eziom-Geber | Eziom-Geber | Os navios de Salomão |
  | Mundo do AT | Tiro | Tiro | Um rei aliado |
  | Mundo do AT | Sidom | Sidom | Jezabel |
  | Mundo do AT | Damasco | Damasco | Os rios de Damasco |
  | Mundo do AT | Carquêmis | Carquêmis | A batalha decisiva |
  | Mundo do AT | Nínive | Nínive | Uma cidade arrependida |
  | Mundo do AT | Susã | Susã | A capital persa |
  | Mundo do AT | Caftor (Creta) | Caftor | A origem dos filisteus |
  | Davi | Damasco | Damasco | Os arameus derrotados |
  | Davi | Moabe | Moabe | Moabe submetido |
  | Davi | Bozra (Edom) | Edom | Guardas em Edom |
  | Jesus | Jericó | Zaqueu | Zaqueu desce da árvore |
  | Jesus | Betânia | Lázaro | "Lázaro, venha para fora!" |
  | Tribos | Rúben | Rúben | Pastagens além do Jordão |
  | Tribos | Gade | Gade | As terras de Gileade |
  | Tribos | Manassés (leste) | Meia tribo de Manassés (leste) | Os campos de Basã |
  | Tribos | Judá | Judá | A maior porção |
  | Tribos | Simeão | Simeão | Cidades dentro de Judá |
  | Tribos | Benjamim | Benjamim | Entre Judá e Efraim |
  | Tribos | Dã | Dã | A tribo que mudou de lugar |
  | Tribos | Efraim | Efraim | Nas montanhas do centro |
  | Tribos | Manassés (oeste) | Meia tribo de Manassés (oeste) | Do Jordão ao mar |
  | Tribos | Issacar | Issacar | O vale de Jezreel |
  | Tribos | Zebulom | Zebulom | As colinas da Galileia |
  | Tribos | Aser | Aser | O litoral do norte |
  | Tribos | Naftali | Naftali | À margem do mar da Galileia |
  | Tribos | Dã (norte) | Dã no norte | A conquista de Laís |

- **FR-019**: Além da tabela, os passos fora da planta de Jerusalém cujo título só repete o nome
  do lugar MUST ser trocados por:

  | Rota | Lugar | Hoje | Novo título |
  |---|---|---|---|
  | Êxodo | Travessia do mar | A travessia do mar | O mar se abre |
  | Roma | Bons Portos | Bons Portos | Um aviso ignorado |
  | Roma | A tempestade | A tempestade | Duas semanas à deriva |
  | Mundo do AT | Monte Ararate | Os montes de Ararate | A arca repousa |
  | Mundo do AT | Ur | Ur dos caldeus | De onde Abraão partiu |
  | Mundo do AT | Monte Sinai | O monte Sinai | Deus entrega a Lei |
  | Davi | Reino de Saul | O reino de Saul | O primeiro rei |
  | Davi | Domínio de Davi | O domínio de Davi | Um reino que cresce |
  | Davi | Rabá | Rabá dos amonitas | A coroa dos amonitas |

  Os passos de "Jerusalém no tempo de Jesus" mantêm os títulos atuais: nessa planta cada passo
  apresenta um lugar da cidade, não um acontecimento de viagem.

**Regras gerais**

- **FR-020**: Todo texto novo MUST seguir o guia de voz (constituição, Princípio IV): "você",
  presente, botões com verbo, grafia da Nova Bíblia Viva.
- **FR-021**: O texto bíblico, os versículos dos passos e as rotas, coordenadas e links
  compartilháveis existentes MUST continuar iguais; a feature muda textos de interface, textos
  próprios do site e a configuração de segurança da publicação (FR-022 a FR-024).

**Segurança da publicação (Vercel)**

- **FR-022**: Todas as respostas do site publicado MUST trazer: uma política de segurança de
  conteúdo que só permita scripts, imagens e dados do próprio site e estilos e fontes do próprio
  site e do Google Fonts, sem scripts inline nem `eval`; `X-Content-Type-Options: nosniff`;
  `Referrer-Policy: strict-origin-when-cross-origin`; `Permissions-Policy` negando câmera,
  microfone, geolocalização e pagamento; e proibição de exibição em frames de outros sites.
- **FR-022a**: Nenhum estilo inline (atributo `style` ou bloco de estilo na página) MUST
  permanecer no site; todos os estilos MUST ficar em `css/estilo.css`, para que a política de
  segurança não precise liberar estilos inline.
- **FR-023**: Os cabeçalhos de cache atuais de `data/` e `mapas/` MUST continuar valendo junto com
  os de segurança.
- **FR-024**: Texto digitado pelo leitor (pesquisa) e dados lidos do navegador (progresso) MUST
  ser exibidos sempre como texto, nunca interpretados como HTML, inclusive na sugestão
  "Você quis dizer…?" e no botão "Continuar".

**Verificação**

- **FR-025**: O projeto MUST ter uma verificação automática, executada no computador do
  desenvolvedor com um único comando, sem instalar dependências e fora dos arquivos publicados, que
  falhe com mensagem clara quando: algum título de passo fora da planta de Jerusalém for igual ao
  nome do lugar; a ordem ou os grupos da página de mapas divergirem de FR-015; algum passo apontar
  para livro, capítulo ou versículo inexistente nos dados; algum texto antigo substituído pela
  seção 5.3 ainda aparecer; ou a configuração da Vercel não for válida ou não tiver os cabeçalhos
  de FR-022 e FR-023.
- **FR-026**: A conferência manual no navegador (constituição, Princípio VI) MUST seguir um roteiro
  escrito com cada tela, a ação e o resultado esperado, cobrindo também o caso de SC-009.
- **FR-027**: Antes de juntar a branch à principal, o repositório MUST estar publicado no GitHub e
  conectado à Vercel, e uma prévia publicada da branch MUST ser conferida: cabeçalhos de segurança
  e de cache presentes nas respostas, console sem bloqueios da política de segurança, e capa,
  leitura de um capítulo e um mapa funcionando.

### Key Entities

- **Rota passo a passo**: história num mapa, com título, introdução, legenda, grupo histórico e
  passos.
- **Passo**: lugar + título do acontecimento + narração + referência de versículo.
- **Grupo de mapas**: Patriarcas, Êxodo e conquista, Reino, Jesus, Igreja, Atlas histórico;
  define a ordem de exibição.
- **Progresso de leitura**: capítulos lidos e último capítulo aberto, guardados no navegador;
  define o estado da capa e o destino de "Continuar".

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% dos textos listados na tabela da seção 5.3 do CLAUDE.md aparecem no site como
  especificado, conferidos tela a tela.
- **SC-002**: Um visitante novo chega a um capítulo ou a um mapa em no máximo 1 toque a partir da
  capa.
- **SC-003**: Um leitor que volta chega ao capítulo indicado por "Continuar" em 1 toque a partir
  da capa.
- **SC-004**: Nenhuma tela mostra "0 capítulos" ou "0%" a quem nunca marcou um capítulo.
- **SC-005**: O mesmo destino tem o mesmo nome em 100% das telas ("Livros" no menu, "← Todos os
  livros" nos links de volta).
- **SC-006**: Nenhum passo fora da planta de Jerusalém tem título igual ao nome do lugar.
- **SC-007**: O crédito integral da licença continua acessível a partir de 100% das páginas de
  leitura, a 1 toque.
- **SC-008**: As telas conferidas (capa, leitura, pesquisa com erro, dois mapas) funcionam em
  celular e computador sem erros no console, incluindo nenhum bloqueio da política de segurança.
- **SC-009**: Uma pesquisa com o texto `<img src=x onerror=alert(1)>` mostra esse texto literal na
  mensagem de erro e não executa nada.
- **SC-010**: A verificação automática termina sem falhas em menos de 10 segundos.
- **SC-011**: Na prévia publicada, 100% dos cabeçalhos de FR-022 e FR-023 aparecem nas respostas
  da página inicial, de um arquivo de `data/` e de uma imagem de `mapas/`.

## Assumptions

- Criar o repositório no GitHub e o projeto na Vercel exige login nas contas do responsável; essas
  etapas são feitas por ele ou com a autorização dele no momento.
- A branch principal no GitHub é `main`; a `master` local é publicada como `main`, e a branch
  desta feature é juntada a ela.

- Os 6 títulos de tribo do CLAUDE.md eram exemplos; os demais títulos de tribo em FR-018 foram
  propostos com base em Josué 13 a 19 e Juízes 18 e podem ser ajustados na revisão.
- "Créditos completos" abre um bloco expansível no próprio rodapé (sem página nova), o que mantém
  o crédito a 1 toque em todas as páginas.
- O número de capítulos (1.189) e de mapas (11) é calculado a partir dos dados do site, para não
  ficar desatualizado quando novas rotas forem criadas.
- A porcentagem do resumo é arredondada para baixo, com "menos de 1%" quando houver capítulos
  lidos mas o valor não chegar a 1%.
- A sugestão "Você quis dizer…?" considera nomes e abreviações já aceitos pela pesquisa; não há
  busca por palavra no texto (fora do escopo).
- As introduções das rotas não listadas (Vida de Jesus, Paulo 1, 2 e 3, Roma, Mundo do AT) já
  começam pela história e ficam como estão.
- A ordem histórica vale também para a lista de mapas relacionados na página de cada livro.
- Título da aba do navegador, Open Graph e sitemap ficam para a feature de SEO (próximo passo 2
  do CLAUDE.md).
