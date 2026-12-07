# Research: Plano de leitura

Feature: `003-plano-leitura`. Decisões técnicas que resolvem o que a spec deixou para o plano.

## D1. Onde ficam os planos

- **Decision**: um script clássico novo, `js/planos.js`, carregado depois de `biblia.js` e antes de
  `mapas-dados.js`. A parte de dados (definição dos planos e a função que monta os dias) não toca
  no DOM ao carregar, para o `verificar.js` poder avaliá-la em Node, como já faz com `texto.js`.
  A parte de tela (lista de planos, plano, dia, bloco da capa) fica no mesmo arquivo, em funções
  chamadas só pelo roteador.
- **Rationale**: segue o padrão `mapas-dados.js` / `mapas.js` sem criar dois arquivos para pouco
  código; mantém `biblia.js`, que já é o maior arquivo, só com os ganchos.
- **Alternatives considered**: dentro de `biblia.js` (arquivo cresce e o `verificar.js` teria de
  avaliar o leitor inteiro); dois arquivos `planos-dados.js` + `planos.js` (separação sem ganho para
  cerca de 150 linhas).

## D2. Como os dias são calculados

- **Decision**: os dias são calculados no navegador a partir de `BOOKS` (`js/texto.js`), sem lista
  gravada. Cada plano declara uma ou mais **trilhas** (sequências de capítulos na ordem da Bíblia) e
  o número de dias. Cada trilha é repartida pelos dias com divisão proporcional: o dia `d` (1 a `D`)
  recebe os capítulos de índice `round(N·(d−1)/D)` a `round(N·d/D) − 1` (arredondamento, para o
  dia 1 e o último dia terem capítulo de todas as trilhas). Os capítulos do dia são a
  concatenação das trilhas, na ordem em que o plano as declara.
  - "A Bíblia em um ano": trilha AT (929 capítulos) + trilha NT (260), 365 dias. Cada dia tem 2 ou 3
    capítulos do AT e 0 ou 1 do NT (105 dias sem NT); total de 2 a 4. O dia 1 é Gênesis 1–3 e
    Mateus 1; o dia 365 é Malaquias 2–4 e Apocalipse 22.
  - "O Novo Testamento em 90 dias": trilha NT (260), 90 dias; 2 ou 3 por dia.
  - "Os Evangelhos em 30 dias": trilha Mateus a João (89), 30 dias; 2 ou 3 por dia.
- **Rationale**: atende a assumption "as divisões são calculadas pelo próprio site, sem copiar listas
  de terceiros"; é determinístico, cabe em poucas linhas e garante por construção cobertura completa,
  sem repetição, com diferença de no máximo 1 capítulo por trilha (no máximo 2 no total, SC-008).
- **Alternatives considered**: equilibrar pelo número de versículos (exigiria carregar os 66 livros,
  cerca de 5 MB, só para montar o plano); lista fixa escrita à mão (difícil de conferir e de manter).

## D3. Onde fica o andamento

- **Decision**: uma chave nova do `localStorage`, `biblia-plano`, com
  `{"v":1,"id":"<plano>","inicio":"AAAA-MM-DD","lidos":["joao-3", ...]}`. As marcas do plano são os
  identificadores de capítulo já usados em `biblia-lidos`. A leitura do valor é tolerante: JSON
  inválido, `v` diferente, plano inexistente, data inválida ou capítulos fora do plano são
  descartados (FR-016).
- **Rationale**: marcas próprias (Clarifications, P3), sem mexer no formato de `biblia-lidos`;
  versão `v` permite mudar o formato depois.
- **Alternatives considered**: guardar dias concluídos em vez de capítulos (perde o estado parcial do
  dia); guardar dentro de `biblia-lidos` (mistura dois significados).

## D4. Dia atual e linha do calendário

- **Decision**: dia atual = primeiro dia com algum capítulo fora de `lidos`; se não houver, o plano
  está concluído. Dia do calendário = dias entre `inicio` e hoje + 1, calculado com as datas locais
  convertidas por `Date.UTC(ano, mês, dia)`, para o horário de verão não somar nem tirar um dia.
  A linha aparece só se dia do calendário > dia atual e o plano não estiver concluído.
- **Rationale**: Clarifications P2 (opção C); o relógio local é o "dia" do leitor (Assumptions).

## D5. Endereços

- **Decision**: `#planos` (lista), `#plano-<id>` (página do plano), `#plano-<id>-dia-<n>` (um dia).
  Identificadores sem dígito no fim (`biblia-em-um-ano`, `novo-testamento`, `evangelhos`), para não
  colidir com a regra `<livro>-<cap>` do roteador; mesmo assim, `route()` e `tituloTela()` testam os
  endereços de plano antes da regra de capítulo. Dia fora do intervalo cai na página do plano.
- **Rationale**: FR-015; segue o padrão de hash do site, sem regra de servidor.

## D6. Integração com o leitor

- **Decision**: em `read()`, se o capítulo pertence ao plano em andamento, o botão mostra e alterna o
  estado do plano (Clarifications Q4): marcar acrescenta em `lidos` e em `done`; desmarcar tira dos
  dois. Fora do plano, nada muda. Quando o capítulo é do plano, aparece, nas ações, o link "Próximo do dia
  <n>: <livro cap>" (próximo não lido do dia a que o capítulo pertence) ou "Voltar ao plano"
  (FR-010); o dia é o do capítulo, não o dia atual, para o link não sumir quando o dia é concluído.
- **Rationale**: um único ponto de marcação; o resto do site (sumário, catálogo, barra de progresso)
  continua lendo só `done`.

## D7. Capa

- **Decision**: com plano em andamento, `capa()` mostra um bloco "Leitura de hoje" (nome do plano,
  "Dia N de T", capítulos do dia com estado) e, no `.cta`, "Ler a leitura de hoje" e "Continuar:
  <livro cap>" com a mesma classe `btn main`; se os dois apontam para o mesmo capítulo, só o
  primeiro. Sem plano, acrescenta o link "Conheça os planos de leitura" (FR-009). Plano concluído:
  parabéns e convite para outro plano.
- **Rationale**: Clarifications Q5 (opção B) com a regra de não duplicar destino.

## D8. Cabeçalho e páginas geradas

- **Decision**: `nav` de `index.html` passa a `Livros · Planos · Mapas` (`/#planos`, `data-n="planos"`);
  o roteador marca `aria-current` em "Planos" para `#planos` e `#plano-…`. Rodar
  `node scripts/gerar-paginas.js` recria as 1.189 páginas `/ler/` com o cabeçalho novo; a regra
  `paginas` acusa se esquecer.
- **Rationale**: Clarifications Q6; o gerador já copia o cabeçalho byte a byte (feature 002).

## D9. Verificação automática

- **Decision**: regra nova `planos` em `scripts/verificar.js`: para cada plano, cada trilha cobre
  exatamente seus capítulos, na ordem, sem repetição; número de dias certo; nenhum dia vazio;
  diferença entre o maior e o menor dia ≤ 2; em "A Bíblia em um ano", Malaquias 4 e Apocalipse 22
  caem no dia 365; todos os identificadores de plano terminam sem dígito; o cabeçalho de
  `index.html` tem o link `/#planos`.
- **Rationale**: SC-003 e SC-008 conferidos a cada commit.

## D10. Confirmações

- **Decision**: "Deixar este plano", "Recomeçar" e começar outro plano com um em andamento usam um
  painel de confirmação na própria página (texto + "Sim, …" e "Cancelar"), com foco movido para ele;
  não usam `confirm()`.
- **Rationale**: `confirm()` funciona, mas é feio no celular e não segue o guia de voz; o painel é
  acessível por teclado e leitor de tela.
