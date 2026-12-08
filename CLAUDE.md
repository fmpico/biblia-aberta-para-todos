# Bíblia Aberta para Todos — guia do projeto

Este arquivo reúne tudo o que foi decidido e construído até agora, para continuar o projeto no Claude Code. O Claude Code lê este arquivo automaticamente quando ele está na raiz do repositório com o nome `CLAUDE.md`.

---

## 1. Resumo

**O que é:** um site gratuito para ler a Bíblia completa em português do Brasil. Ele tem pesquisa por livro, capítulo e versículo, marcação de capítulos lidos e mapas bíblicos interativos com versículos em cada passo.

**Público:** pessoas que creem na Bíblia e gostam de uma leitura em linguagem de hoje.

**Decisões já tomadas:**

| Tema | Decisão | Motivo |
|---|---|---|
| Tradução | **Biblica® Open Nova Bíblia Viva (ONBV)**  A ONBV tem linguagem atual e licença aberta (CC BY-SA 4.0). |
| Nome | **Bíblia Aberta para Todos** 
| Mapas | Atlas de Shepherd (1923, domínio público) e mapas desenhados em SVG para o site | 
| Hospedagem | **Vercel**, como site estático, em `www.bibliaparatodos.casa` | Não precisa de servidor, banco de dados nem build. |

---

## 2. O que o site já faz

- **Leitura:** os 66 livros, com 31.105 versículos e 3.737 notas de rodapé.
  - "Senhor" aparece em versaletes.
  - Os títulos dos salmos e as quebras de parágrafo seguem o texto original.
- **Sumário geral:** Antigo e Novo Testamento, com uma barra de progresso por livro.
- **Página de cada livro:** link para o sumário geral, catálogo de capítulos com acesso em um clique (os lidos aparecem em verde) e mapas relacionados ao livro.
- **Notas de rodapé:** número clicável ao lado da palavra, com a lista de notas no fim do capítulo.
- **Capítulo concluído:** botão de marcar e desmarcar. A página inicial mostra quantos capítulos foram lidos, a porcentagem da Bíblia e um botão "Continuar a leitura".
- **Planos de leitura:** "A Bíblia em um ano" (Antigo e Novo Testamento lado a lado), "O Novo Testamento em 90 dias" e "Os Evangelhos em 30 dias".
  - O dia atual segue o ritmo do leitor (primeiro dia não concluído), com uma linha discreta do dia pelo calendário.
  - A capa mostra a leitura de hoje ao lado de "Continuar". O plano tem marcas próprias: "Li este capítulo" marca no plano e no site, e deixar, trocar ou recomeçar nunca apaga os capítulos lidos do site.
- **Pesquisa:** aceita formatos como `João 3:16`, `Jo 3.16`, `Sl 23`, `1 Coríntios 13:4-7` e `Gn 1`.
  - Aceita vários trechos de uma vez, separados por `;` ou "e": `João 2,6-10; Marcos 5,2-8`, `Jo 3:16 e Rm 8:28`. Sem livro, o trecho continua o anterior (`Jo 3:16; 5:24`, `Jo 3:16; 18`, `Sl 23; 91`). Em livros de um capítulo, o número é versículo (`Judas 3`).
  - O resultado abre numa tela própria (`#ver-…`), um trecho depois do outro, cada um com as notas desses versículos e "Ler no capítulo". Um trecho com erro mostra a mensagem só nele. O endereço pode ser compartilhado, e o campo de pesquisa mostra a pesquisa da tela.
  - Distingue Jó (`Jó`) de João (`Jo`).
  - Só o nome de um livro (`Atos`) mostra o livro e o botão "Buscar “Atos” no texto".
- **Busca por palavra** em todo o texto, no mesmo campo: o que não é referência vira busca numa tela própria (`#busca-<termo>`).
  - Ignora acentos e maiúsculas e acha palavras inteiras. Várias palavras exigem todas; aspas pedem a expressão exata; `amor*` acha o começo da palavra.
  - Palavras comuns ("de", "o", "que") são ignoradas fora das aspas.
  - Mostra o versículo inteiro com o termo destacado, 50 por vez, com filtro por Testamento e contagem por livro (o filtro entra no endereço: `#busca-amor~nt`).
  - Na primeira busca, o site baixa o texto completo (cerca de 1,6 MB compactado), com progresso; quem não busca não baixa nada a mais.
  - Cada resultado abre o capítulo com o versículo em evidência (`#joao-3.16`).
- **15 rotas interativas,** com passos, versículos e zoom:
  1. Êxodo (15 passos)
  2. Vida de Jesus (15)
  3. 1ª viagem de Paulo (12)
  4. Abraão (14)
  5. 2ª viagem de Paulo (10)
  6. 3ª viagem de Paulo (9)
  7. Viagem a Roma (9)
  8. As 12 tribos (15, com territórios coloridos, 25 cidades e 7 montes)
  9. Reino de Davi e Salomão (13)
  10. Mundo do Antigo Testamento (18)
  11. Jerusalém no tempo de Jesus (15)
  12. Elias e Eliseu (14)
  13. Os reinos de Israel e Judá (11, com as áreas dos dois reinos)
  14. O exílio e o retorno (14, com duas linhas: Judá e Israel)
  15. As sete igrejas do Apocalipse (8)
- **Atlas histórico:** 7 mapas de Shepherd para ampliar.
- **Responsivo:** funciona no celular, com arrastar, pinça para ampliar e botões grandes.
- **Acessível com leitor de tela e teclado:**
  - "Pular para o conteúdo" no começo de cada página. A cada troca de tela, o foco vai para o título.
  - Anúncios curtos numa região única (`anunciar()` em `biblia.js`): capítulo marcado, dia do plano concluído, total da busca, passo do mapa.
  - Notas de ida e volta ("↩ voltar"). A tela de pesquisa anuncia quantos trechos mostrou. O leitor de tela ouve as referências como "Gênesis 18, versículo 24" (`falarRef` em `js/referencias.js`), porque o sintetizador lê "18:24" como horas; o texto visível não muda.
  - Nos mapas, o desenho fica escondido do leitor de tela. A caixa tem um resumo, e o bloco "Ver a rota em texto" traz cada passo com "Ver no mapa".
  - Os mapas do atlas têm descrição e a lista "O que aparece neste mapa".
  - Alvos de toque com 44 px, contraste AA nos dois temas e sem animação quando o sistema pede menos movimento.

---

## 3. Arquitetura

### 3.1 Princípio: o mais simples possível

- **Sem framework, sem build e sem dependências.** São HTML, CSS e JavaScript puros, servidos como arquivos estáticos.
- **Na Vercel**, o deploy é só "subir os arquivos". Não há `package.json`, comando de build nem pasta de saída.
- **Scripts clássicos, sem módulos.** Os arquivos JS são carregados em ordem e compartilham o escopo global. Isso evita ferramentas de empacotamento.
- **Navegação pelo `#hash`** (por exemplo `#joao-3` ou `#mapa-exodo`). Não precisa de regras de reescrita no servidor, e qualquer link pode ser compartilhado.
- **Páginas estáticas para buscadores e compartilhamento.** Cada capítulo também tem um endereço próprio, `/ler/<livro>/<cap>/`, com o texto completo, legível sem JavaScript. Essas páginas são geradas por `scripts/gerar-paginas.js` e vão para o repositório; a Vercel só as publica. A leitura com progresso continua no leitor por hash.
- **Dados sob demanda.** Cada livro é um JSON separado (de 2 a 300 KB), carregado só quando o livro é aberto.
- **Progresso no navegador** (`localStorage`). Não existe conta de usuário. O progresso fica no aparelho e no navegador do leitor: `biblia-lidos` (capítulos lidos), `biblia-ultimo` (último capítulo aberto) e `biblia-plano` (plano em andamento: plano, data de início e marcas do plano).

### 3.2 Estrutura de arquivos

```
/
├── index.html            Estrutura da página (cabeçalho, capa, área de conteúdo, painel de pesquisa, rodapé);
│                         o bloco de metadados é gerado, e o cabeçalho e o rodapé são copiados para as páginas geradas
├── 404.html              Página "não encontrada" (gerada)
├── robots.txt            Permissão para buscadores e endereço do sitemap (gerado)
├── sitemap.xml           Página inicial e os 1.189 capítulos (gerado)
├── compartilhar-v1.png   Imagem das prévias de compartilhamento (1200×630)
├── favicon.svg
├── vercel.json           Cabeçalhos de segurança, barra final nos endereços e cache longo para data/, mapas/ e a imagem
├── .gitattributes        Finais de linha LF nos arquivos gerados
├── .vercelignore         Não publica scripts/ nem arquivos .md
├── CLAUDE.md             Este guia
├── css/
│   └── estilo.css        Todos os estilos (claro e escuro), organizados por seção
├── js/                   Carregados nesta ordem pelo index.html:
│   ├── texto.js          1. Livros e montagem do texto (versículos, notas); usado também pelo gerador
│   ├── referencias.js    2. Índice de nomes dos livros e leitura das referências pesquisadas (funções puras) e endereço #ver-…
│   ├── biblia.js         3. Leitura, progresso, sumário, roteador (#hash), título da aba, pesquisa e tela #ver-…, Compartilhar
│   ├── planos.js         4. Planos de leitura: definição e cálculo dos dias, andamento, telas, bloco da capa, confirmações
│   ├── busca.js          5. Busca por palavra: normalização, termo, destaque, endereço, download do texto, tela #busca-…
│   ├── mapas-dados.js    6. Dados dos mapas: litorais desenhados, mapas de base, rotas, passos, atlas
│   ├── mapas.js          7. Telas de mapas: lista, visualizador com zoom, rotas passo a passo, atlas
│   └── iniciar.js        8. Eventos (pesquisa, sugestões, notas), pesquisa vinda de ?q= e a primeira chamada de route()
├── ler/                  1.189 páginas <livro>/<cap>/index.html geradas (não edite à mão)
├── data/                 66 arquivos <livro>.json com o texto bíblico (CC BY-SA 4.0)
├── mapas/                7 mapas de Shepherd (.jpg) e as miniaturas (-mini.jpg)
└── scripts/
    ├── usfm2json.py      Conversor do texto (USFM do eBible.org) para data/*.json
    ├── gerar-paginas.js  Gerador de ler/, 404.html, sitemap.xml, robots.txt e metadados (tem o DOMINIO)
    ├── compartilhar.svg  Fonte da imagem compartilhar-v1.png
    └── verificar.js      Verificação automática (node scripts/verificar.js), não publicada
```

### 3.3 Rotas da página (`location.hash`)

| Hash | Tela |
|---|---|
| vazio ou `#sumario` | Capa e sumário geral |
| `#<livro>` (ex.: `#genesis`, `#1-samuel`) | Catálogo de capítulos do livro |
| `#<livro>-<cap>` (ex.: `#joao-3`) | Leitura do capítulo |
| `#mapas` | Lista de rotas e do atlas |
| `#mapa-<id>` (ex.: `#mapa-exodo`) | Rota interativa |
| `#atlas-<id>` (ex.: `#atlas-persia`) | Mapa histórico para ampliar |
| `#planos` | Lista de planos de leitura |
| `#plano-<id>` (ex.: `#plano-biblia-em-um-ano`) | Página do plano: dia atual, leitura de hoje, todos os dias |
| `#plano-<id>-dia-<n>` (ex.: `#plano-evangelhos-dia-3`) | Um dia do plano |
| `#busca-<termo>` (ex.: `#busca-p%C3%A3o+da+vida`) | Busca por palavra; filtro opcional depois de `~`: `~at`, `~nt` ou `~<livro>` |
| `#<livro>-<cap>.<v>` (ex.: `#joao-3.16`) | Leitura do capítulo com o versículo em evidência |
| `#ver-<trechos>` (ex.: `#ver-joao-2.6-10;marcos-5.2-8`) | Resultado da pesquisa: trechos separados por `;`, cada um `<livro>`, `<livro>-<cap>` ou `<livro>-<cap>.<v>[-<w>]`; um trecho com erro vai como `!<texto>` |

Os planos ficam em `PLANOS`, no topo de `js/planos.js`. Cada plano tem trilhas (faixas de livros) que o site reparte pelos dias, sem lista gravada. Os identificadores de plano não podem terminar em dígito, para não se confundir com `#<livro>-<cap>`. Para criar um plano novo, acrescente-o em `PLANOS` e na lista `esperados` da regra `planos` do `verificar.js`.

Além do hash, o site publica endereços próprios:

| Endereço | Página |
|---|---|
| `/ler/<livro>/<cap>/` (ex.: `/ler/joao/3/`) | Página estática do capítulo, para buscadores e compartilhamento |
| `/?q=<termo>` | Abre o leitor já com a pesquisa do termo (usado pela pesquisa das páginas `/ler/`); se não for referência, termina em `#busca-<termo>` |

Os identificadores dos livros são o nome sem acentos, minúsculo e sem espaços. Quando o nome começa com número, ganha um hífen: `1-samuel`, `canticodoscanticos`.

### 3.4 Formato do texto bíblico (`data/<livro>.json`)

```json
{"id":"joao","name":"João","ch":[
  {"v":[[1,"No princípio era a Palavra...","p"], ...],
   "h":{"1":["Título antes do versículo 1"]},
   "n":[[5,"1.5","Texto da nota"], ...]}
]}
```

- **`v`** é a lista de versículos no formato `[número, texto, estilo]`. O estilo pode ser `p` (novo parágrafo), `q1` ou `q2` (poesia), `li` (lista) ou vazio (continuação).
- **Marcas dentro do texto:**
  - `⟨Senhor⟩`: versaletes.
  - `⟦i⟧`: nota número i do capítulo.
  - `¶`: quebra de parágrafo dentro do versículo.
- **`h`** guarda títulos (como os dos salmos), indexados pelo versículo que vêm antes.
- **`n`** guarda as notas no formato `[versículo, referência, texto]`.
- **Para regerar** os arquivos: `python3 scripts/usfm2json.py <pasta_usfm> data`. A fonte é o arquivo `poronbv_usfm.zip` do eBible.org.

### 3.5 Como funcionam os mapas

Todos os dados ficam em `js/mapas-dados.js`.

- **`BASES`** define o fundo de cada mapa. Pode ser uma imagem (`img`, `w`, `h`, `cr` = crédito) ou um mapa desenhado (`svg: '<id>'`).
- **`DRAWN`** guarda os mapas desenhados com longitude e latitude:
  - `b: [lon0, lon1, lat0, lat1]`: limites do mapa.
  - `k`: escala.
  - `c`: cosseno da latitude média.
  - `bg`: fundo, `'land'` (terra) ou `'sea'` (mar).
  - `sea` e `land`: polígonos `[[lon, lat], ...]`.
  - `rivers`, `wadis` e `mts`: rios, leitos secos e montanhas.
  - `lab`: rótulos `[texto, lon, lat, tamanho]`. Texto em MAIÚSCULAS vira nome de região; o resto vira nome de água, em itálico.
- **`CUSTOM`** guarda desenhos livres em pixels. Hoje só a planta de Jerusalém usa.
- **`ROUTES`** guarda as rotas e mapas com passos. Cada rota tem estes campos:
  - `t`, `intro` e `legend`: título, introdução e legenda. A introdução começa pela história; avisos de incerteza vão na `legend`. Nas rotas com `path`, a legenda mostra também a chave de marcadores (local provável, incerto, percurso).
  - Título do passo (2º item de cada `S`): conta o acontecimento e não repete o nome do lugar (exceto na planta de Jerusalém).
  - `base`: o mapa de fundo.
  - `books`: livros relacionados. A rota aparece na página de cada um.
  - `zoom`: quanto ampliar em cada passo, em múltiplos do mapa inteiro.
  - `P`: lugares no formato `id: [nome, lon ou x, lat ou y, certeza, lado do rótulo]`.
    - `certeza`: 1 = provável (marcador cheio), 0 = incerto (marcador vazado).
    - `lado`: `'l'` põe o rótulo à esquerda.
    - Um lugar com nome vazio é só um ponto de passagem da linha.
  - `path`: ordem do percurso (ids de `P`). Fica vazio em mapas sem percurso. Um passo cujo lugar não está no `path` mantém o andamento do passo anterior.
  - `extra` (opcional): percursos a mais, desenhados inteiros, em azul pontilhado, no formato `[{ids:[...], nome:'texto da legenda'}]`. Hoje só o exílio usa, para a deportação de Israel.
  - `S`: passos no formato `[idDoLugar, título, texto, [livro, capítulo, versículoInicial, versículoFinal]]`. O versículo é lido de `data/` na hora em que o passo aparece.
  - `A` e `AP` (opcionais): cor e polígono de áreas, como as tribos e o reino. Um passo cujo id existe em `AP` destaca aquela área.
  - `C` (opcional): cidades e montes de apoio, no formato `[nome, lon, lat, 'm' se for monte]`.
- **`ATLAS`** guarda os mapas de Shepherd sem passos.
  - Cada mapa tem `t`, `base`, `books`, `d` (frase da introdução), `desc` (1 ou 2 frases sobre a época e a região) e `itens`.
  - `itens` lista pelo menos 5 reinos, povos e cidades visíveis na imagem, em português. Escreva os dois campos olhando a imagem.
  - O resumo do mapa para o leitor de tela e a rota em texto saem dos dados de `ROUTES`, sem campo novo.
- **`GRUPOS`** ordena a página de mapas e os mapas de cada livro na ordem da história: Patriarcas, Êxodo e conquista, Reino, Exílio e retorno, Jesus, Igreja. O atlas vem sempre por último. **Toda rota nova precisa entrar em um grupo**, senão não aparece na lista (o script de verificação acusa).
- **Rótulos:** o visualizador esconde os nomes que se sobrepõem. O nome do passo atual tem prioridade, e os outros reaparecem ao ampliar.

**Para criar uma rota nova num mapa já desenhado:**

```js
Object.assign(ROUTES,{
 'mapa-elias':{t:'Elias e Eliseu',base:'reino',books:['1-reis','2-reis'],zoom:2,
  intro:'...', legend:'...',
  P:{carmelo:['Monte Carmelo',35.05,32.73,1], ...},
  path:['carmelo', ...],
  S:[['carmelo','Fogo do céu','Elias desafia os profetas de Baal...',['1-reis',18,38,39]], ...]}
});
```

Mapas em `DRAWN` usam longitude e latitude, e a conversão para pixels acontece no fim de `mapas-dados.js`. Uma rota nova num mapa desenhado precisa ser incluída nessa conversão. Hoje há dois blocos que fazem isso: o laço geral depois das rotas de Abraão e Paulo, e o laço de `mapa-davi`, `mapa-mundo-at` e das rotas da feature 004. O mais simples é declarar a rota nova antes do segundo laço e acrescentar o id dela nele.

### 3.6 Rodar no computador

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

Abrir o `index.html` direto do disco não funciona, porque o navegador bloqueia o `fetch` dos arquivos em `data/`.

Antes de cada commit, rode a verificação automática (Node 18+, sem instalar nada):

```bash
node scripts/verificar.js
```

Ela confere títulos dos passos, narrações de até 30 palavras e 2 frases, lugares dentro do mapa, percursos que apontam para lugares existentes, grupos dos mapas, versículos dos passos, textos antigos, estilos inline, o `vercel.json`, os metadados, o sitemap, as páginas geradas os planos de leitura (cada plano cobre seus capítulos, na ordem, sem repetir e com dias equilibrados) e a busca por palavra (10 termos comparados com uma contagem direta no texto, acentos, aspas, asterisco, palavras comuns, destaque que não altera o texto e o endereço `#busca-…`) e a pesquisa por várias referências (regra `referencias`: exemplos da spec 007, continuação do livro, livros de um capítulo, Jó e Jo, mensagens de erro, limite de 20 trechos e o endereço `#ver-…` de ida e volta). A regra `acessibilidade` confere:
- nas páginas estáticas: "Pular para o conteúdo", `main#conteudo`, regiões, um `h1`, nomes de links e botões, `alt`, notas com volta;
- nos modelos de HTML em `js/`: os mesmos nomes e `alt`, sem `tabindex` positivo e com `aria-*` e `role` de uma lista permitida;
- nos dados: `desc` e `itens` do atlas e passos completos para a rota em texto.

O roteiro de conferência manual fica em `specs/001-revisao-copy/quickstart.md`. O roteiro com leitor de tela (NVDA e celular) fica em `specs/006-acessibilidade-leitor-tela/quickstart.md`, seção 4.

**Páginas geradas.** Rode `node scripts/gerar-paginas.js` sempre que mudar `data/`, `js/texto.js`, o cabeçalho ou o rodapé de `index.html`, ou o domínio. Ele recria `ler/`, `404.html`, `sitemap.xml`, `robots.txt` e o bloco de metadados de `index.html`; a regra `paginas` da verificação acusa quando você esquece. Para trocar de domínio (por exemplo, ao configurar um domínio próprio), mude a constante `DOMINIO` no topo do gerador e rode-o. Para trocar a imagem de compartilhamento, edite `scripts/compartilhar.svg`, gere um PNG de 1200×630 com outro nome (`compartilhar-v2.png`) e atualize o nome no gerador, na verificação e no `vercel.json`.

O `python3 -m http.server` não aplica os cabeçalhos do `vercel.json`; a política de segurança (CSP) só vale na Vercel. Por isso, confira o console na prévia da Vercel antes de juntar na `main`.

### 3.7 Deploy na Vercel

1. Crie um repositório no GitHub com esta pasta na raiz.
2. Na Vercel, use **Add New → Project** e importe o repositório.
3. Em **Framework Preset**, escolha **Other**. Deixe **Build Command** vazio e **Output Directory** como a raiz (`.`).
4. Clique em **Deploy**. Cada `git push` publica uma versão nova.

Pela linha de comando, a alternativa é `npx vercel` (prévia) e `npx vercel --prod` (produção).

O `vercel.json` também envia cabeçalhos de segurança em todas as respostas: CSP que só permite o próprio site e o Google Fonts (sem scripts nem estilos inline), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` e `X-Frame-Options`. Consequência prática: **não use `style="…"`, `<style>`, `onclick="…"` nem `<script>` inline**; use classes em `css/estilo.css` e `element.style` via JavaScript quando o valor for dinâmico.

O `vercel.json` guarda o texto em cache por 1 dia (e o revalida em segundo plano) e os mapas por 7 dias. Se você mudar uma imagem em `mapas/`, troque o nome do arquivo para que os leitores vejam a versão nova.

---

## 4. Licenças e créditos (obrigatórios)

**Texto bíblico.** O texto está sob a licença CC BY-SA 4.0, que exige três coisas:
1. Manter o crédito em todas as páginas de leitura. Ele já está no rodapé:
   > Biblica® Open Nova Bíblia Viva™, Copyright © 2007, 2010 by Biblica, Inc. — CC BY-SA 4.0. "Biblica" é uma marca registrada... Usado com permissão.
2. Informar qualquer mudança no texto. O rodapé diz que o texto foi só convertido de formato, sem alterações.
3. Distribuir os arquivos de `data/` sob a mesma licença. O código do site pode ter outra licença.

**Mapas de Shepherd.** William R. Shepherd, *Historical Atlas*, Henry Holt and Company, 1923. Domínio público. A digitalização é da Perry-Castañeda Library, da Universidade do Texas em Austin, que pede o crédito da obra.

**Mapas desenhados.** São do próprio projeto. Os litorais são simplificados e as fronteiras, aproximadas. Antes de divulgar amplamente, vale pedir a alguém com formação em geografia bíblica para revisar.

---

## 5. Revisão do roteiro (copy)

### 5.1 Princípios usados

A revisão segue princípios defendidos por referências reconhecidas em redação persuasiva e em textos de interface:

- **David Ogilvy:** o título faz quase todo o trabalho. Ele precisa prometer um benefício concreto, com fatos e números, não adjetivos.
- **Joanna Wiebe (Copyhackers):** clareza vem antes de criatividade. O texto de um botão deve completar a frase "Eu quero…" e falar com as palavras do leitor.
- **Ann Handley:** escreva para uma pessoa só, com palavras simples e frases curtas.
- **Steve Krug (*Não me faça pensar*):** corte metade das palavras e depois metade do que sobrou. O leitor passa os olhos, não lê tudo.
- **Nielsen Norman Group (microcopy):** uma mensagem de erro diz o que aconteceu e como resolver. A interface usa sempre os mesmos nomes para as mesmas coisas.

### 5.2 Diagnóstico geral

**O que está bom:**
- Linguagem simples.
- Narração no presente nos passos dos mapas.
- Honestidade sobre os locais incertos.
- Versículo em cada passo.
- Mensagens de erro da pesquisa com exemplos.

**O que melhorar:**
1. **O título da capa é bonito, mas genérico.** "A Palavra em linguagem de hoje, ao alcance de todos" não diz o que o visitante pode fazer no site. Os diferenciais (grátis, sem cadastro, mapas interativos, progresso) não aparecem.
2. **Os contadores zerados desanimam quem chega pela primeira vez.** "0 capítulos concluídos" e "0%" mostram ao novo visitante o que ele ainda não fez.
3. **Há um único caminho de entrada.** "Começar por Gênesis 1" não ajuda quem nunca leu a Bíblia, e os mapas, um diferencial forte, não aparecem na capa.
4. **Algumas introduções de mapa começam pelo aviso, não pela história.** "A maioria dos acampamentos não tem localização confirmada…" está no lugar mais nobre do texto. Os avisos já estão na legenda.
5. **Os títulos dos passos são inconsistentes.** Alguns contam um acontecimento ("Água da rocha"). Outros só repetem o nome do lugar ("Icônio", "Tiro", "Damasco"), que já aparece logo acima, em destaque.
6. **Nas tribos, o título do passo repete o nome da tribo** ("Rúben" / "Rúben").
7. **Os mapas estão fora da ordem da história.** Abraão aparece depois do Êxodo e de Jesus.
8. **Os nomes variam:** "Sumário" e "Sumário geral", "Rota interativa" e "mapa".

### 5.3 Reescritas propostas

**Capa:**

| Onde | Hoje | Proposta |
|---|---|---|
| Título (h1) | A Palavra em linguagem de hoje, ao alcance de todos | **A Bíblia inteira, em linguagem de hoje. Grátis e sem cadastro.** |
| Subtítulo | Leia a Nova Bíblia Viva livro por livro, encontre qualquer versículo em segundos e acompanhe os capítulos que você já concluiu. | **Leia os 66 livros, ache qualquer versículo em segundos e veja no mapa por onde Abraão, Moisés, Jesus e Paulo andaram.** |
| Botão principal | Começar por Gênesis 1 → | **Começar a ler** (leva a Gênesis 1). Logo abaixo, um link menor: **Primeira vez? Comece pelo Evangelho de João** |
| Botão secundário | (não existe) | **Explorar os mapas** |
| Contadores (novo visitante) | 0 capítulos concluídos · 0% da Bíblia lida · 66 livros | **66 livros · 1.189 capítulos · 11 mapas interativos** |
| Contadores (quem já leu) | 12 capítulos concluídos · 1% da Bíblia lida | **Você já leu 12 capítulos (1% da Bíblia)**, com o botão **Continuar: João 4** |

**Navegação e leitura:**

| Onde | Hoje | Proposta |
|---|---|---|
| Menu | Sumário | **Livros** (mais claro para quem não conhece o termo) |
| Link nas páginas | ← Sumário geral / ← Sumário geral da Bíblia | **← Todos os livros** (o mesmo texto em todo o site) |
| Botão de leitura | Marcar capítulo como concluído | **Li este capítulo** |
| Estado marcado | ✓ Capítulo concluído | **✓ Lido** (clique de novo para desmarcar) |
| Campo de pesquisa | Pesquisar: João 3:16 ou Salmos 23 | **Busque um versículo: Jo 3:16, Sl 23…** |
| Erro de livro | Não reconheci o livro em "x". | **Não encontrei o livro "x".** Se houver um livro parecido, sugerir: **Você quis dizer Jó?** |
| Rodapé | Texto longo de créditos | Uma linha, **Texto: Nova Bíblia Viva (Biblica, CC BY-SA 4.0) · Mapas: Shepherd (1923) e mapas próprios · Créditos completos**, com um link que abre os créditos inteiros. A licença exige o crédito, mas não que ele seja o texto mais visível da página. |

**Página de mapas:**

| Onde | Hoje | Proposta |
|---|---|---|
| Subtítulo | Siga as rotas passo a passo, com o versículo de cada lugar, ou amplie os mapas históricos. | **Escolha uma história e siga o caminho passo a passo, com o versículo de cada lugar.** |
| Etiqueta do cartão | Rota interativa / Mapa | **Passo a passo** / **Atlas histórico** |
| Ordem | Êxodo, Jesus, Paulo 1, Abraão, … | Ordem da história, com grupos: **Patriarcas** (Mundo do AT, Abraão) → **Êxodo e conquista** (Êxodo, Tribos) → **Reino** (Davi e Salomão) → **Jesus** (Vida de Jesus, Jerusalém) → **Igreja** (Paulo 1, 2 e 3, Roma) |

**Introduções das rotas.** A regra é começar pela história, numa frase com verbo de ação, e deixar o aviso para a legenda.

| Rota | Hoje (início) | Proposta |
|---|---|---|
| Êxodo | Do Egito até a margem do Jordão: o caminho do povo de Israel, na ordem do relato. A maioria dos acampamentos… | **Um povo escravo sai do Egito, atravessa o mar e caminha 40 anos até a Terra Prometida. Siga cada parada, do primeiro acampamento à entrada em Canaã.** |
| Abraão | De Ur dos caldeus até a terra de Canaã: a jornada de fé de Abraão… A linha segue o caminho mais provável… | **Deus chama Abraão a deixar tudo e partir sem saber para onde. Acompanhe a viagem de mais de 1.500 km, de Ur até Canaã.** |
| Davi | Do pequeno reino de Saul ao auge de Israel com Davi e Salomão. A cor mais forte… | **Em duas gerações, Israel passa de um pequeno reino de tribos a uma potência do Egito ao Eufrates. Veja como isso aconteceu.** |
| Tribos | Como a terra de Canaã foi repartida… As fronteiras são aproximadas. Toque numa tribo… | **Toque numa tribo para ver a terra que ela recebeu e o texto de Josué que descreve as fronteiras.** |
| Jerusalém | A cidade como era no século I… A área mais clara… | **Caminhe pela Jerusalém que Jesus conheceu: do templo ao Getsêmani, do Gólgota ao sepulcro vazio.** |

**Títulos dos passos.** A regra é que o título conte o que aconteceu, porque o nome do lugar já está no título grande do passo.

| Rota | Hoje | Proposta |
|---|---|---|
| Paulo 1 | Icônio / Derbe / Atália | Fé e perseguição / Hora de voltar / O último porto |
| Paulo 2 | Timóteo / Lídia / Tessalônica / De volta | Um novo companheiro / A primeira convertida em Filipos / Três sábados na sinagoga / Missão cumprida |
| Paulo 3 | A partida / Tiro / Pronto para tudo | Pelas igrejas da Galácia / Um aviso dos irmãos / Pronto até para morrer |
| Roma | Sidom / Siracusa / Potéoli / Roma | Um oficial bondoso / Três dias de parada / Irmãos no caminho / O evangelho na capital |
| Mundo do AT | Harã / Eziom-Geber / Tiro / Sidom / Damasco / Carquêmis / Nínive / Susã / Caftor | O chamado / Os navios de Salomão / Um rei aliado / Jezabel / Os rios de Damasco / A batalha decisiva / Uma cidade arrependida / A capital persa / A origem dos filisteus |
| Davi | Damasco / Moabe / Edom | Os arameus derrotados / Moabe submetido / Guardas em Edom |
| Jesus | Zaqueu / Lázaro | Zaqueu desce da árvore / "Lázaro, venha para fora!" |
| Tribos | Rúben, Gade, Judá… (repetem o nome) | Uma característica de cada tribo, por exemplo: Rúben, **Pastagens além do Jordão**; Judá, **A maior porção**; Benjamim, **Entre Judá e Efraim**; Zebulom, **As colinas da Galileia**; Aser, **O litoral do norte**; Dã, **A tribo que mudou de lugar** |

### 5.4 Guia de voz

- **Tratamento:** "você", no singular. Tom acolhedor e respeitoso, sem jargão de igreja.
- **Narração:** passos no presente ("Paulo chega a Corinto"), de 1 a 2 frases e até 30 palavras.
- **Nomes próprios:** seguir a grafia da Nova Bíblia Viva (Potéoli, Alpendre de Salomão, Carquemis). Quando houver uma forma mais conhecida, mencioná-la uma vez entre parênteses.
- **Termos:** "Antigo Testamento", não "Velho". Datas com "a.C." e "d.C.". Na primeira vez que "gentios" aparecer numa tela, explicar: "os não judeus".
- **Incerteza:** dizer "a tradição identifica…" ou "localização incerta", sem esconder e sem exagerar.
- **Botões:** começar com verbo e falar do ponto de vista do leitor ("Li este capítulo", "Continuar lendo", "Ver no mapa").

---

## 6. Próximos passos (em ordem de prioridade)

1. ~~**Aplicar a revisão de copy** da seção 5~~ — feito na feature `001-revisao-copy` (capa, botões, pesquisa, rodapé, títulos dos passos, ordem dos mapas e cabeçalhos de segurança).
2. ~~**SEO e compartilhamento**~~ — feito na feature `002-seo-compartilhamento` (título da aba, Open Graph com imagem, `robots.txt`, `sitemap.xml`, páginas `/ler/<livro>/<cap>/` e botão Compartilhar). Falta só enviar o sitemap ao Google Search Console, com a conta do responsável.
3. ~~**Domínio próprio**~~ — feito: o site está em `https://www.bibliaparatodos.casa` (`bibliaparatodos.casa` redireciona para o `www`). Falta, se quiser, a Vercel Web Analytics.
4. ~~**Novas rotas**~~ — feito na feature `004-novas-rotas` (Elias e Eliseu, os reinos de Israel e Judá, o exílio e o retorno, as sete igrejas do Apocalipse).
5. ~~**Plano de leitura**~~ — feito na feature `003-plano-leitura` (três planos, leitura de hoje na capa, item "Planos" no cabeçalho).
6. ~~**Busca por palavra**~~ — feito na feature `005-busca-palavra` (tela `#busca-…`, filtro por Testamento e livro, texto baixado só na primeira busca, sem índice).
7. **Teste no celular com leitor de tela** (VoiceOver no iPhone, TalkBack no Android) por alguém que use leitor de tela no dia a dia, por exemplo de uma associação de pessoas com deficiência visual. Seguir o roteiro da seção 4 de `specs/006-acessibilidade-leitor-tela/quickstart.md`: pesquisa com vários trechos, passos de um mapa e notas de um capítulo. Fazer antes de divulgar o site amplamente.
8. **Revisão dos mapas** por alguém com formação em geografia bíblica: litorais, fronteiras das tribos e do reino, posições na planta de Jerusalém.
9. ~~**Acessibilidade**~~ — feito na feature `006-acessibilidade-leitor-tela` (leitor de tela, teclado, mapas com rota em texto, atlas descrito). A conferência com NVDA foi feita pelo responsável, e os ajustes dela entraram na feature `008-ajustes-leitor-tela` (referências faladas como "Gênesis 18, versículo 24", nomes únicos, anúncio limpo a cada tela).
10. ~~**Pesquisa por várias referências**~~ — feito na feature `007-pesquisa-varias-referencias` (vários trechos numa tela própria `#ver-…`, sem o painel lateral).
11. **Versões de mapa sem texto:** os mapas de Shepherd têm nomes em inglês. Para mapas totalmente em português, redesenhar como os mapas em `DRAWN`.

## 7. Limitações conhecidas

- **Progresso de leitura:** fica no navegador. Se o leitor trocar de aparelho ou limpar os dados, perde o progresso e o plano de leitura.
- **Planos de leitura:** são divididos por número de capítulos, não pelo tamanho deles; um dia com o Salmo 119 é mais longo que os outros. Não há lembretes nem notificações.
- **Busca por palavra:** procura só no texto dos versículos (não em títulos nem notas) e não conhece sinônimos nem variações da palavra ("amar" não acha "amou"; use `am*`). A primeira busca baixa o texto completo, o que pode levar alguns segundos numa conexão lenta.
- **Pesquisa por referências:** um trecho não passa de um capítulo para outro (`Jo 3:16-4:2` pede para separar em `Jo 3:16-36; 4:1-2`). A pesquisa mostra no máximo 20 trechos.
- **Acessibilidade:** a conferência automática não substitui um leitor de tela de verdade. O site foi testado com NVDA no computador, mas ainda não com o leitor de tela do celular. O desenho dos mapas não é explorável pelo leitor de tela; a rota em texto é a alternativa. Os nomes nas imagens do atlas continuam em inglês.
- **Fontes:** vêm do Google Fonts. Sem internet, o site usa fontes do sistema.
- **Mapas desenhados:** os litorais foram traçados à mão, ponto a ponto, a partir de coordenadas aproximadas.
- **Texto da ONBV:** a grafia de alguns nomes é diferente da mais comum (por exemplo "Galiléia" em alguns versículos). O site não altera o texto, por causa da licença.

## 8. Sugestão de primeira mensagem para o Claude Code

> Leia o CLAUDE.md. Aplique a revisão de copy da seção 5.3 (capa, botões, títulos dos passos e ordem dos mapas na página de mapas), mantendo a arquitetura sem build. Depois rode o site com `python3 -m http.server` e confira a capa, uma leitura, a pesquisa e dois mapas.
