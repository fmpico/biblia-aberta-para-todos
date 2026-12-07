# Feature Specification: Busca por palavra

**Feature Branch**: `005-busca-palavra`

**Created**: 2026-12-07

**Status**: Draft

**Input**: User description: "Busca por palavra em todo o texto da Bíblia (CLAUDE.md seção 6, item 6): o leitor digita uma palavra ou expressão no mesmo campo de pesquisa e vê os versículos que a contêm, com a palavra destacada e link para o capítulo. A pesquisa por referência (Jo 3:16) continua igual. Site estático sem build, sem servidor e sem dependências; o texto completo tem 5 MB (1,6 MB compactado). Resultado com link compartilhável. CSP sem inline. Texto da ONBV nunca alterado."

## Clarifications

### Session 2026-12-07

- Q: Onde aparecem os resultados? → A: Numa tela própria do site, com endereço próprio (`#busca-…`),
  como as telas de livro e de mapa.
- Q: Como o texto é baixado na primeira busca? → A: Automaticamente, na primeira busca por palavra,
  mostrando o progresso; depois fica no cache do navegador.
- Q: Como refinar resultados numerosos? → A: Filtro por Antigo/Novo Testamento e, dentro dele, a
  contagem por livro, que também filtra.
- Q: O que a busca faz com palavras muito comuns ("de", "o", "que")? → A: Uma lista curta (cerca de 40
  artigos, preposições e conjunções) é ignorada nas palavras soltas e mantida nas expressões entre
  aspas; uma busca só com essas palavras recebe o aviso.
- Q: Na lista de resultados, o versículo aparece inteiro ou só um trecho? → A: Sempre o versículo
  inteiro.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Encontrar os versículos que têm uma palavra (Priority: P1)

O leitor lembra de uma palavra ou de um trecho ("misericórdia", "o Senhor é o meu pastor"), mas não
da referência. Ele digita no campo de pesquisa de sempre e vê a lista de versículos que contêm o
termo, na ordem da Bíblia, cada um com a referência, o texto com o termo destacado e um link para
abrir o capítulo.

**Why this priority**: é o pedido principal da feature e o que falta hoje; a pesquisa só aceita
referências.

**Independent Test**: digitar "misericórdia" e conferir que aparecem versículos com a palavra
destacada, o total de resultados e que um toque num resultado abre o capítulo no versículo certo.

**Acceptance Scenarios**:

1. **Given** o campo de pesquisa, **When** o leitor digita "misericórdia" e confirma, **Then** vê os
   versículos que contêm a palavra, na ordem da Bíblia, com a palavra destacada e o total de
   resultados.
2. **Given** um resultado, **When** o leitor toca na referência, **Then** abre o capítulo com o
   versículo em evidência.
3. **Given** uma expressão entre aspas, por exemplo "“o Senhor é o meu pastor”", **When** o leitor
   pesquisa, **Then** só aparecem versículos com as palavras nessa ordem.
4. **Given** um termo digitado sem acento ou com maiúsculas diferentes ("misericordia",
   "MISERICÓRDIA"), **When** o leitor pesquisa, **Then** o resultado é o mesmo de "misericórdia".

---

### User Story 2 - Continuar pesquisando referências como antes (Priority: P1)

Quem digita "Jo 3:16", "Sl 23" ou "Gn 1" continua vendo exatamente o que vê hoje. Quando o texto
digitado é ao mesmo tempo nome de livro e palavra comum ("Rute", "Jó", "Atos"), a referência ganha e
o painel oferece também procurar o termo no texto.

**Why this priority**: a pesquisa por referência é a mais usada; ela não pode piorar.

**Independent Test**: repetir os exemplos atuais da pesquisa por referência e conferir o mesmo
resultado; pesquisar "atos" e ver o livro de Atos com a opção de buscar a palavra no texto.

**Acceptance Scenarios**:

1. **Given** os formatos atuais (`João 3:16`, `Jo 3.16`, `Sl 23`, `1 Coríntios 13:4-7`, `Gn 1`),
   **When** o leitor pesquisa, **Then** o resultado é igual ao de hoje.
2. **Given** um termo que é nome de livro, **When** o leitor pesquisa, **Then** vê o livro e um botão
   "Buscar “<termo>” no texto".
3. **Given** um termo que não é livro nem referência ("amor"), **When** o leitor pesquisa, **Then**
   vê a busca por palavra em vez da mensagem "Não encontrei o livro".

---

### User Story 3 - Refinar e compartilhar a busca (Priority: P2)

Uma palavra comum ("Deus", "amor") traz centenas de versículos. O leitor
filtra por Antigo ou Novo Testamento e vê quantos versículos há em cada livro; um toque no livro
mostra só os dele. Ele também pode copiar o endereço da busca para enviar a alguém, que abre a mesma
lista.

**Why this priority**: torna úteis os termos frequentes e permite compartilhar, mas a busca já
entrega valor sem isso.

**Independent Test**: pesquisar "amor", refinar o resultado e abrir o endereço da busca em outra aba,
obtendo a mesma lista.

**Acceptance Scenarios**:

1. **Given** uma busca com muitos resultados, **When** o leitor escolhe "Novo Testamento", **Then**
   vê só os versículos do NT, o novo total e a contagem por livro do NT.
2. **Given** a contagem por livro, **When** o leitor toca num livro, **Then** vê só os versículos
   daquele livro e um jeito claro de voltar a todos.
3. **Given** o endereço de uma busca, **When** outra pessoa o abre, **Then** vê a mesma busca e os
   mesmos resultados.

---

### Edge Cases

- **Nenhum resultado**: mensagem dizendo que nada foi encontrado, com sugestões (verificar a
  grafia, usar menos palavras, tentar uma forma do verbo) e exemplos que funcionam.
- **Termo curto demais** (1 letra) ou só com palavras muito comuns ("de", "o"): a busca pede um
  termo mais específico em vez de listar dezenas de milhares de versículos.
- **Muitos resultados** (milhares): o total aparece, e a lista é mostrada aos poucos, sem travar o
  celular.
- **Primeira busca em conexão lenta ou sem internet**: o leitor vê que o texto está sendo preparado
  (progresso) e, se falhar, uma mensagem que diz o que aconteceu e oferece tentar de novo.
- **Palavras com marcas internas do texto** (versaletes de "Senhor", números de notas, quebras de
  parágrafo): a busca encontra "Senhor" e ignora as marcas; o destaque não quebra a formatação.
- **Grafias diferentes na NBV** ("Galiléia"/"Galileia"): a busca sem acento encontra as duas formas;
  o texto exibido continua como está na NBV.
- **Hífen e apóstrofo** ("pôr-do-sol", "d’Ele"): o termo é encontrado mesmo com ou sem o sinal.
- **Expressão entre aspas sem fechamento**: tratada como as palavras soltas.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O campo de pesquisa atual MUST aceitar também palavras e expressões, sem um campo novo.
- **FR-002**: Uma entrada que é referência válida MUST continuar com o comportamento atual; uma
  entrada que não é referência nem livro MUST virar busca por palavra; uma entrada que é só nome de
  livro MUST mostrar o livro e oferecer "Buscar “<termo>” no texto".
- **FR-003**: A busca MUST ignorar acentos, cedilha, maiúsculas e minúsculas, e MUST encontrar a
  palavra inteira (buscar "amor" não traz "amoroso"), a menos que o leitor use um asterisco no fim
  ("amor*").
- **FR-004**: Várias palavras sem aspas MUST trazer os versículos que têm todas elas, em qualquer
  ordem; palavras entre aspas MUST trazer só os versículos com a expressão exata, na ordem.
- **FR-005**: Os resultados MUST aparecer numa tela própria do site (não no painel lateral da pesquisa
  por referência), na ordem da Bíblia, com o total, a referência, o texto do
  versículo inteiro (nunca um trecho cortado) com o termo destacado e um link para o capítulo no versículo.
- **FR-006**: O texto mostrado MUST ser o da NBV, sem alteração; o destaque não pode trocar letras,
  acentos nem pontuação.
- **FR-007**: O texto completo (cerca de 1,6 MB compactado) MUST ser baixado automaticamente na
  primeira busca por palavra, sem pedir confirmação, e nunca antes dela.
- **FR-008**: Depois da primeira busca, as buscas seguintes MUST responder sem novo download
  enquanto o leitor estiver no site, e o texto MUST ser reaproveitado do cache do navegador nas
  visitas seguintes.
- **FR-009**: Enquanto o texto é preparado, o leitor MUST ver o progresso; se a preparação falhar, MUST
  ver o que aconteceu e um botão para tentar de novo.
- **FR-010**: Toda busca MUST ter endereço próprio, que abre a mesma busca (e o mesmo refinamento,
  quando houver) e pode ser compartilhado.
- **FR-011**: Uma lista fixa de cerca de 40 palavras comuns (artigos, preposições, conjunções e
  contrações como "de", "da", "o", "que", "e", "em", "no") MUST ser ignorada nas palavras soltas e
  mantida nas expressões entre aspas. Uma busca que, sem essas palavras, fica vazia ou só com termos de
  1 letra (mínimo de 2, para aceitar “fé”) MUST receber uma mensagem pedindo um termo mais específico.
- **FR-012**: Listas longas MUST ser mostradas aos poucos ("Mostrar mais"), mantendo o total visível.
- **FR-013**: A busca por palavra MUST funcionar a partir de 360 px, nos temas claro e escuro, pelo
  teclado, e anunciar o total de resultados para leitores de tela.
- **FR-014**: A busca MUST funcionar sem servidor próprio, sem serviço externo e sem conta, como o
  resto do site.
- **FR-015**: Os textos da busca (mensagens, botões, dicas) MUST seguir o guia de voz 5.4.
- **FR-016**: A tela de resultados MUST oferecer o filtro Antigo Testamento / Novo Testamento / Toda a
  Bíblia e, abaixo dele, a contagem de resultados por livro; tocar num livro mostra só os resultados
  dele, e o filtro escolhido entra no endereço da busca.

### Key Entities

- **Termo de busca**: o que o leitor digitou; palavras soltas, expressão entre aspas ou prefixo com
  asterisco.
- **Resultado**: um versículo (livro, capítulo, número, texto) que atende ao termo, com as posições a
  destacar.
- **Busca compartilhável**: endereço com o termo e, se houver, o refinamento.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Num celular comum com 4G, a primeira busca mostra resultados em até 6 segundos; as
  buscas seguintes, em até 1 segundo.
- **SC-002**: 100% dos exemplos atuais da pesquisa por referência continuam com o mesmo resultado.
- **SC-003**: A busca por uma palavra encontra 100% dos versículos que a contêm, conferido em pelo
  menos 10 palavras de referência contra uma contagem feita direto no texto.
- **SC-004**: Um leitor encontra um versículo de que lembra só uma frase em até 3 ações (digitar,
  confirmar, tocar no resultado).
- **SC-005**: Quem nunca faz busca por palavra não baixa nenhum dado a mais.
- **SC-006**: A tela de resultados não tem rolagem lateral em 360 px e passa no contraste AA nos dois
  temas, inclusive o destaque.

## Assumptions

- A busca procura no texto dos versículos; títulos de seção e notas de rodapé ficam fora nesta
  versão.
- Não há busca por sinônimos, por raiz das palavras (além do asterisco) nem correção automática de
  grafia.
- O texto vem dos mesmos arquivos de `data/` usados na leitura, sem cópia alterada; qualquer índice
  derivado é gerado a partir deles.
- O leitor de tela é considerado aqui só na tela de busca; a revisão geral de acessibilidade é a
  feature seguinte (006).
