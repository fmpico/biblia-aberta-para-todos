# Feature Specification: SEO e compartilhamento

**Feature Branch**: `002-seo-compartilhamento`

**Created**: 2026-12-07

**Status**: Draft

**Input**: User description: "SEO e compartilhamento (CLAUDE.md, seção 6, item 2): atualizar o título da aba (document.title) a cada rota, por exemplo "João 3 · Bíblia Aberta para Todos"; acrescentar descrição e tags Open Graph com uma imagem de compartilhamento; gerar um sitemap.xml com os livros. Avaliar páginas estáticas por capítulo (/joao/3/) geradas por script sem framework, já que links com #hash não viram páginas separadas para os buscadores. Manter a arquitetura sem build, a CSP sem inline e o guia de voz 5.4."

## Clarifications

### Session 2026-12-07

- Q: Quais endereços próprios (sem `#`) criar? → A: Um por capítulo (1.189, por exemplo `/ler/joao/3/`),
  gerados por script local a partir de `data/`, numa fase depois das Histórias 1 a 3. Exige emenda
  na constituição (Princípio II), porque a navegação deixa de ser só por hash.
- Q: O que o visitante vê ao abrir um endereço próprio? → A: A página completa do capítulo, legível
  sem JavaScript, com o visual do site, o crédito da ONBV e links para o leitor (`#joao-3`), para os
  capítulos anterior e seguinte e para os mapas; sem redirecionamento.
- Q: Onde ficam as páginas de capítulo geradas e qual é o endereço delas? → A: Numa pasta só,
  `ler/`, gerada pelo script local e incluída no repositório; endereço `/ler/<livro>/<capítulo>/`
  (por exemplo `/ler/joao/3/`). Nada é gerado na Vercel.
- Q: O leitor deve ter um botão para compartilhar o capítulo com o endereço próprio? → A: Sim, só
  na tela de capítulo, ao lado de "Li este capítulo": no celular abre o menu de compartilhar do
  aparelho; no computador copia o link `/ler/<livro>/<capítulo>/` e avisa "Link copiado".
- Q: A página de capítulo deve ter a barra de pesquisa do site? → A: Sim, o mesmo cabeçalho (logo,
  pesquisa, Livros, Mapas); a pesquisa abre o leitor do site já com o resultado (por exemplo
  `/?q=Sl+23`), e a página gerada continua sem JavaScript.
- Q: Como deve ser a imagem de compartilhamento? → A: Uma imagem só para todas as páginas, com o
  fundo azul-escuro da capa, a ilustração da Bíblia aberta com a fita dourada, o nome do site e a
  frase "A Bíblia inteira, em linguagem de hoje".

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Título da aba diz onde o leitor está (Priority: P1)

Quem lê com várias abas abertas, volta pelo histórico do navegador ou salva um favorito vê, no
título da aba, a tela exata: "João 3 · Bíblia Aberta para Todos", "Gênesis · Bíblia Aberta para
Todos", "Viagem a Roma · Bíblia Aberta para Todos". Hoje toda tela mostra só "Bíblia Aberta para
Todos".

**Why this priority**: é a mudança mais barata, vale para todo visitante desde já e também é o
título que leitores de tela anunciam ao trocar de tela.

**Independent Test**: abrir a capa, um livro, um capítulo, a página de mapas, uma rota e um mapa
do atlas, e conferir o título da aba e do histórico em cada um.

**Acceptance Scenarios**:

1. **Given** qualquer tela, **When** o leitor navega para `#joao-3`, **Then** o título da aba é
   "João 3 · Bíblia Aberta para Todos".
2. **Given** a tela de um capítulo, **When** o leitor abre `#mapa-roma`, **Then** o título passa a
   ser o título da rota seguido de "· Bíblia Aberta para Todos", sem recarregar a página.
3. **Given** o leitor na capa, **When** a página termina de carregar, **Then** o título é o nome do
   site seguido de uma frase curta sobre o que ele oferece.
4. **Given** um endereço com hash que não corresponde a nenhuma tela, **When** a página abre a capa
   como hoje, **Then** o título é o da capa.

---

### User Story 2 - Link compartilhado mostra uma prévia atraente (Priority: P1)

Quem cola o endereço do site no WhatsApp, Telegram, Facebook, X ou num e-mail vê um cartão com o
nome do site, uma descrição curta do que ele oferece e uma imagem de capa, em vez de um link nu.

**Why this priority**: o público do site chega sobretudo por indicação de outras pessoas, em
grupos e conversas; a prévia é o primeiro contato.

**Independent Test**: colar o endereço de produção num validador de prévias (ou numa conversa) e
conferir título, descrição e imagem.

**Acceptance Scenarios**:

1. **Given** o endereço da página inicial, **When** ele é colado num aplicativo de mensagens,
   **Then** a prévia mostra o nome "Bíblia Aberta para Todos", uma descrição de até 160 caracteres
   e a imagem de compartilhamento.
2. **Given** um link com hash (`…/#joao-3`), **When** ele é compartilhado, **Then** a prévia mostra
   ao menos o cartão geral do site (os aplicativos de mensagem ignoram o hash).
3. **Given** a imagem de compartilhamento, **When** ela aparece num cartão grande ou recortada em
   quadrado, **Then** o nome do site continua legível.

---

### User Story 3 - Buscadores encontram e entendem o site (Priority: P2)

Quem procura "bíblia online linguagem de hoje" ou "ler bíblia grátis" num buscador encontra o site
com um título e uma descrição que dizem o que ele faz. O site informa aos buscadores quais
endereços existem e qual é o endereço oficial de cada página.

**Why this priority**: traz leitores novos sem depender de indicação, mas o efeito só aparece com o
tempo, depois que os buscadores visitam o site.

**Independent Test**: abrir `/sitemap.xml` e `/robots.txt` no endereço de produção e conferir que
são válidos e apontam um para o outro; conferir o endereço oficial declarado na página inicial.

**Acceptance Scenarios**:

1. **Given** o site publicado, **When** um buscador lê `/robots.txt`, **Then** ele encontra
   permissão para visitar o site e o endereço do mapa do site.
2. **Given** o mapa do site, **When** ele é validado, **Then** contém só endereços de produção que
   respondem com sucesso e que não dependem de hash.
3. **Given** uma prévia de branch publicada na Vercel, **When** um buscador a visita, **Then** ela
   não é indexada (só a produção aparece nos buscadores).

---

### User Story 4 - Cada capítulo pode ser encontrado diretamente (Priority: P3)

Quem procura "João 3 Nova Bíblia Viva" ou "Salmo 23 linguagem de hoje" encontra a página daquele
capítulo, e quem compartilha um capítulo vê uma prévia com o nome dele. Para isso, o site oferece
endereços próprios, sem hash, para cada um dos 1.189 capítulos (por exemplo `/ler/joao/3/`).

**Why this priority**: é o maior ganho de busca, mas também a maior mudança do projeto: cria
centenas de arquivos gerados e pode exigir ajustar a constituição (Princípio II, navegação por
hash). Por isso vem por último, numa fase separada da mesma feature, depois das Histórias 1 a 3.

**Independent Test**: abrir um endereço próprio de capítulo (por exemplo `/ler/joao/3/`) direto no
navegador e num validador de prévias.

**Acceptance Scenarios**:

1. **Given** um endereço próprio de capítulo, **When** ele é aberto, **Then** o visitante vê o
   capítulo completo, com o visual do site, mesmo sem JavaScript, e sem ser redirecionado.
2. **Given** um endereço próprio de capítulo, **When** ele é compartilhado, **Then** a prévia mostra
   "João 3 · Bíblia Aberta para Todos" e o início do texto do capítulo.
3. **Given** um endereço próprio de capítulo, **When** ele é exibido, **Then** traz o crédito da
   ONBV exigido pela licença, como todas as páginas de leitura.
4. **Given** um endereço próprio de capítulo, **When** o visitante quer continuar, **Then** encontra
   links para ler no leitor do site (`/#joao-3`, onde pode marcar o capítulo como lido), para os
   capítulos anterior e seguinte (nos endereços próprios deles) e para os mapas.
5. **Given** o visitante no leitor do site em `#joao-3`, **When** ele toca em "Compartilhar", **Then** no
   celular abre o menu de compartilhar do aparelho com o link `…/ler/joao/3/` e o título "João 3",
   e no computador o link é copiado e aparece o aviso "Link copiado".
6. **Given** uma página de capítulo, **When** o visitante busca "Sl 23" no cabeçalho, **Then** o
   leitor do site abre com o resultado de Salmos 23 no painel de pesquisa.

---

### Edge Cases

- Capítulos de livros com um capítulo só (Obadias, Filemom, 2 e 3 João, Judas): o título segue o
  mesmo formato ("Judas 1 · …").
- Livros com número no nome: "1 Samuel 3 · Bíblia Aberta para Todos", com espaço, como no texto.
- Título enquanto o capítulo ainda está carregando ou se o carregamento falha: o título já mostra o
  capítulo pedido, porque ele é conhecido pelo endereço.
- Endereço com hash inválido (`#joao-99`, `#xyz`): o site abre a capa, como hoje, e o título é o da
  capa.
- Prévia em aplicativos que não carregam imagens ou que recortam em quadrado: título e descrição
  continuam fazendo sentido sozinhos.
- Imagem de compartilhamento em cache nos aplicativos: trocar a imagem exige trocar o nome do
  arquivo, como já vale para `mapas/`.
- Domínio: hoje o endereço de produção é `biblia-aberta-para-todos.vercel.app`; um domínio próprio
  (CLAUDE.md, seção 6, item 3) muda todos os endereços absolutos de uma vez.
- Pesquisa vinda da página de capítulo com termo vazio ou só com espaços: o leitor abre a capa,
  sem painel de erro.
- Pesquisa vinda de fora com termo malicioso (`/?q=<script>…`): aparece como texto na mensagem
  "Não encontrei o livro…", sem executar nada.
- Compartilhar cancelado pelo leitor no menu do aparelho: nada acontece, sem mensagem de erro.
- Navegador sem menu de compartilhar e sem permissão de copiar: o link aparece selecionável para
  copiar à mão.
- Prévias de branch na Vercel não devem aparecer nos buscadores nem competir com a produção.

## Requirements *(mandatory)*

### Functional Requirements

**Título da aba**

- **FR-001**: Cada tela MUST ter um título de aba no formato "<nome da tela> · Bíblia Aberta para
  Todos": livro ("Gênesis"), capítulo ("João 3"), página de mapas ("Mapas bíblicos"), rota (título
  da rota), mapa do atlas (título do mapa).
- **FR-002**: A capa MUST ter o título "Bíblia Aberta para Todos · A Bíblia inteira em linguagem de
  hoje" (texto canônico em contracts/interface.md, C2).
- **FR-003**: O título MUST mudar a cada troca de tela, inclusive pelos botões voltar e avançar do
  navegador, sem recarregar a página.
- **FR-004**: Os nomes usados no título MUST ser os mesmos exibidos na tela (nome do livro com
  acentos, título da rota como aparece na página de mapas).

**Prévia de compartilhamento**

- **FR-005**: A página inicial MUST declarar título, descrição, endereço oficial, nome do site,
  idioma (pt-BR), tipo de conteúdo e imagem para prévias de compartilhamento, nos formatos lidos
  pelos principais aplicativos de mensagem e redes sociais, incluindo o cartão grande do X.
- **FR-006**: A descrição MUST ter até 160 caracteres, seguir o guia de voz e falar do benefício
  (grátis, sem cadastro, linguagem de hoje, mapas).
- **FR-007**: O site MUST ter uma única imagem de compartilhamento, usada pela página inicial e por
  todas as páginas de capítulo, com o fundo azul-escuro da capa, a ilustração da Bíblia aberta com
  a fita dourada, o nome do site e a frase "A Bíblia inteira, em linguagem de hoje", em formato
  aceito por todos os aplicativos (não vetorial), com proporção de cartão grande (cerca de
  1,91:1) e o nome do site legível também no recorte central quadrado.
- **FR-008**: A imagem MUST ter texto alternativo declarado e MUST NOT usar material com licença
  incompatível (pode usar a ilustração da capa, os mapas próprios ou mapas de Shepherd com crédito).

**Buscadores**

- **FR-009**: O site MUST publicar `/robots.txt` permitindo a visita e indicando o endereço do mapa
  do site.
- **FR-010**: O site MUST publicar `/sitemap.xml` válido, só com endereços absolutos de produção,
  sem hash, que respondam com sucesso.
- **FR-011**: O endereço de produção (domínio) MUST ficar declarado num único lugar do projeto, de
  modo que a troca para um domínio próprio altere todos os endereços absolutos de uma vez.
- **FR-012**: As prévias de branch MUST NOT ser indexadas pelos buscadores.
- **FR-013**: A página inicial MUST manter a descrição para buscadores, revisada pelo guia de voz.

**Páginas próprias (História 4)**

- **FR-014**: O site MUST oferecer um endereço próprio, sem hash, para cada capítulo
  (`/ler/<livro>/<capítulo>/`, com os mesmos identificadores de livro usados no hash), cada um com
  título ("João 3 · Bíblia Aberta para Todos"), descrição (início do texto do capítulo), endereço
  oficial e prévia de compartilhamento próprios, e todos listados no mapa do site.
- **FR-014a**: A página de capítulo MUST mostrar o texto completo do capítulo (títulos, parágrafos,
  poesia, versaletes em "Senhor" e notas de rodapé), legível sem JavaScript, com o visual do site
  nos temas claro e escuro e a partir de 360 px, e MUST NOT redirecionar o visitante.
- **FR-014b**: A página de capítulo MUST ter links para o leitor do site no mesmo capítulo
  (`/#<livro>-<capítulo>`), para os capítulos anterior e seguinte (endereços próprios), para a lista
  de livros e para os mapas.
- **FR-014c**: Antes da implementação da História 4, a constituição MUST receber uma emenda ao
  Princípio II que permita páginas estáticas geradas por script local, mantendo o hash como a
  navegação do leitor.
- **FR-014d**: A tela de capítulo do leitor MUST ter um botão "Compartilhar", ao lado de "Li este
  capítulo", que compartilha o endereço próprio do capítulo: pelo menu de compartilhar do aparelho
  quando o navegador oferece; senão, copiando o link e mostrando "Link copiado" de forma anunciada
  a leitores de tela. Se nem copiar for possível, MUST mostrar o link selecionável para copiar à
  mão. O botão MUST seguir as regras de toque (44 px), teclado e contraste.
- **FR-014e**: A página de capítulo MUST ter o mesmo cabeçalho do site (logo, pesquisa, "Livros" e
  "Mapas"). A pesquisa MUST funcionar sem JavaScript na página gerada, levando ao leitor do site com
  o termo pedido; o leitor MUST abrir o resultado dessa pesquisa ao carregar, como se o termo
  tivesse sido digitado nele, e o termo MUST ser tratado como texto (sem virar HTML).
- **FR-015**: Essas páginas MUST ser geradas por um script local sem dependências a partir de
  `data/`, sem alterar o texto da ONBV, todas dentro da pasta `ler/`, que vai para o repositório e é
  publicada como arquivos estáticos, sem etapa de build na Vercel. Rodar o script de novo MUST
  recriar a pasta inteira, sem sobras de páginas antigas.
- **FR-016**: Cada página com texto bíblico MUST exibir o crédito da ONBV (CC BY-SA 4.0).

**Restrições gerais**

- **FR-017**: Esta feature MUST NOT exigir estilos, scripts ou manipuladores de evento inline; a
  CSP atual continua sem `unsafe-inline`.
- **FR-018**: Os links `#hash` existentes MUST continuar funcionando e abrindo a mesma tela.
- **FR-019**: `node scripts/verificar.js` MUST conferir as novas regras verificáveis: presença das
  tags de prévia na página inicial, imagem de compartilhamento existente, `robots.txt` e
  `sitemap.xml` válidos e coerentes com o domínio declarado.

### Key Entities

- **Tela**: cada estado de navegação do site (capa, livro, capítulo, mapas, rota, atlas), com nome
  exibido e título de aba derivado dele.
- **Metadados de compartilhamento**: título, descrição, imagem, texto alternativo da imagem,
  endereço oficial e nome do site, declarados por página publicada.
- **Domínio de produção**: o endereço base usado em todos os endereços absolutos (mapa do site,
  endereço oficial, imagem da prévia).
- **Mapa do site**: a lista de endereços publicáveis, derivada das páginas reais do site.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% das telas do site (66 livros, 1.189 capítulos, página de mapas, 11 rotas e 7
  mapas do atlas, além da capa) mostram um título de aba único e correto.
- **SC-002**: O endereço de produção, colado em pelo menos 3 validadores ou aplicativos (por
  exemplo WhatsApp, Facebook e X), mostra título, descrição e imagem sem avisos de erro.
- **SC-003**: `/robots.txt` e `/sitemap.xml` respondem com sucesso em produção, e 100% dos
  endereços do mapa do site respondem com sucesso.
- **SC-004**: Nenhuma prévia de branch fica indexável.
- **SC-005**: Zero bloqueios da CSP e zero erros no console nas telas conferidas.
- **SC-006**: A verificação automática continua rodando em menos de 10 segundos e passa em todas as
  regras.
- **SC-007**: Trocar o domínio de produção exige mudar um único valor do projeto (e, se houver
  páginas geradas, rodar o script de novo).
- **SC-008**: 100% dos 1.189 endereços de capítulo respondem com sucesso, mostram o texto
  completo sem JavaScript e têm título e prévia próprios; o texto exibido é idêntico ao de `data/`.

## Assumptions

- O endereço de produção, por ora, é `https://biblia-aberta-para-todos.vercel.app`; o domínio
  próprio é outra feature (CLAUDE.md, seção 6, item 3).
- Aplicativos de mensagem e buscadores ignoram o que vem depois do `#`; por isso, sem páginas
  próprias, todo link compartilhado mostra a prévia geral do site.
- A Vercel já envia às prévias de branch um aviso para não indexar; isso será conferido, e só
  completado no projeto se faltar.
- O mapa do site contém a página inicial e os 1.189 endereços de capítulo.
- As páginas de capítulo não têm o botão "Li este capítulo"; marcar como lido continua no leitor
  (`/#joao-3`), para manter o progresso num lugar só.
- O conjunto de páginas geradas ocupa cerca de 5 a 10 MB, dentro dos limites do plano gratuito da
  Vercel.
- Dados estruturados para buscadores (por exemplo schema.org) e registro em ferramentas de
  webmaster (Google Search Console) ficam fora do escopo; o registro depende da conta do
  responsável.
- Vercel Web Analytics fica fora do escopo (item 3 da seção 6).
