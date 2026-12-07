# Pesquisa e decisões: SEO e compartilhamento

Feature: `002-seo-compartilhamento` · Data: 2026-12-07

Não havia itens "NEEDS CLARIFICATION" depois da clarificação. As decisões abaixo resolvem os pontos
de implementação levantados na leitura do código e da spec.

## D1. Funções de texto compartilhadas entre o leitor e o gerador

- **Decisão:** mover para um novo script clássico `js/texto.js`, carregado antes de `biblia.js`, o
  que não depende da página: `RAW`, `BOOKS`, `BY`, `TOTAL`, `ORDEM`, `strip`, `key`, `esc`,
  `vtext` e `verses`. `vtext`/`verses` ganham um modo de nota: `'botao'` (leitor, como hoje) ou
  `'link'` (página gerada, `<a class="fn" href="#n0">`, que funciona sem JavaScript). O gerador
  avalia `js/texto.js` em Node num escopo isolado, como o `verificar.js` já faz com
  `mapas-dados.js`.
- **Motivo:** uma única forma de montar o texto (títulos, poesia, versaletes, notas), para o leitor e
  as 1.189 páginas não divergirem (SC-008). Nenhum dado nem regra de texto é copiado.
- **Alternativas descartadas:** reescrever a montagem do texto no gerador (duas versões para
  manter); extrair trechos de `biblia.js` por expressão regular (frágil).

## D2. Gerador das páginas

- **Decisão:** `scripts/gerar-paginas.js`, Node 18+ sem dependências, rodado com
  `node scripts/gerar-paginas.js`. Ele apaga e recria `ler/` (FR-015), escreve
  `ler/<livro>/<capítulo>/index.html` para os 1.189 capítulos, `sitemap.xml`, `robots.txt` e
  atualiza o bloco de metadados da página inicial entre os marcadores
  `<!-- metadados:inicio -->` e `<!-- metadados:fim -->` em `index.html`. A saída é determinística
  (mesma entrada, mesmos bytes), com finais de linha LF.
- **Finais de linha:** o Git deste computador converte LF em CRLF ao gravar os arquivos na pasta
  (`core.autocrlf`). Um `.gitattributes` novo fixa `eol=lf` para `ler/**`, `sitemap.xml`,
  `robots.txt`, `index.html` e `404.html`; e a regra `paginas` compara o conteúdo ignorando a
  diferença entre CRLF e LF, para não acusar falso erro em outro computador.
- **Motivo:** cumpre "sem build na Vercel" (Princípio I): o resultado é commitado e publicado como
  arquivos estáticos. Um comando só regenera tudo o que depende do domínio.
- **Alternativas descartadas:** Python (o texto é montado em JS, D1); build na Vercel (descartado
  na clarificação).

## D3. Domínio de produção num lugar só

- **Decisão:** constante `DOMINIO = 'https://biblia-aberta-para-todos.vercel.app'` no topo de
  `scripts/gerar-paginas.js`. Ela gera os endereços absolutos de `index.html` (endereço oficial,
  `og:url`, `og:image`), das páginas `ler/`, do `sitemap.xml` e do `robots.txt`. O botão
  "Compartilhar" do leitor usa `location.origin`, para funcionar também na prévia e localmente.
- **Motivo:** FR-011 e SC-007: trocar de domínio é mudar um valor e rodar o gerador.
- **Alternativas descartadas:** arquivo de configuração separado (mais um arquivo para um valor);
  endereços relativos nas tags de prévia (os aplicativos exigem endereço absoluto).

## D4. Página de capítulo

- **Decisão:** HTML estático com o mesmo `<head>` de fontes e `/css/estilo.css` (caminhos
  absolutos), o cabeçalho e o rodapé copiados de `index.html` entre marcadores (D12), `<article class="read">` com o capítulo montado por `verses(..., 'link')`, notas com
  âncoras `n0…`, e uma barra de ações com "Abrir no leitor do site" (`/#<livro>-<cap>`, onde se marca como
  lido), capítulo anterior e seguinte (atravessando livros, pela `ORDEM`) e "Mapas bíblicos". O
  rodapé é o mesmo do site, com os créditos completos em `<details>`. Nenhum `<script>`.
- **Metadados:** `<title>` "João 3 · Bíblia Aberta para Todos"; `description` com o começo do
  capítulo (sem marcas, até 155 caracteres, cortado em palavra, com "…"); `canonical`; Open Graph
  `og:type=article`, `og:title`, `og:description`, `og:url`, `og:image`, `og:image:alt`,
  `og:site_name`, `og:locale=pt_BR`; `twitter:card=summary_large_image`.
- **Motivo:** FR-014 a FR-016, FR-014a, FR-014b, FR-014e; legível sem JavaScript e sem estilos
  inline (FR-017).

## D5. Pesquisa vinda das páginas geradas

- **Decisão:** o formulário da página gerada é `<form action="/" method="get" role="search">` com
  `<input name="q">`. No leitor, `iniciar.js` lê `?q=` ao carregar: se houver termo não vazio,
  preenche a caixa e chama `search()`; em seguida remove o `?q=` do endereço com
  `history.replaceState`, mantendo o hash. Termo vazio abre a capa sem painel.
- **Motivo:** FR-014e; funciona sem JavaScript na página gerada; a CSP já permite
  `form-action 'self'`. `search()` já escapa o termo em todas as mensagens (`esc`), então
  `/?q=<script>` aparece como texto.

## D6. Botão "Compartilhar" no leitor

- **Decisão:** na tela de capítulo, ao lado de "Li este capítulo", `<button id="compartilhar">`.
  Ao tocar: se `navigator.share` existir, chama com `{title:'João 3 · Bíblia Aberta para Todos',
  url: location.origin + '/ler/joao/3/'}` e ignora o cancelamento (`AbortError`); senão,
  `navigator.clipboard.writeText` e mostra "Link copiado" numa região `aria-live="polite"`; se
  isso falhar, mostra um campo somente leitura com o link já selecionado.
- **Motivo:** FR-014d. A `Permissions-Policy` atual não bloqueia `web-share` nem a escrita na área
  de transferência.

## D7. Título da aba

- **Decisão:** função `tituloTela(h)` chamada em `route()`: capa → "Bíblia Aberta para Todos · A
  Bíblia inteira em linguagem de hoje"; livro → "<nome> · …"; capítulo → "<nome> <cap> · …";
  `mapas` → "Mapas bíblicos · …"; rota → `ROUTES[h].t`; atlas → `ATLAS[h].t`. Hash inválido cai na
  capa, como hoje. O título muda antes do carregamento do texto (FR-003, casos-limite).
- **Motivo:** um ponto só, já percorrido em toda troca de tela, inclusive voltar e avançar.

## D8. Imagem de compartilhamento

- **Decisão:** fonte vetorial `scripts/compartilhar.svg` (1200×630: fundo azul-escuro da capa,
  ilustração da Bíblia com a fita dourada no alto, nome do site e a frase abaixo, tudo
  centralizado, para o essencial caber no quadrado central de 630×630 do recorte). Na implementação
  o leiaute lado a lado foi trocado pelo centralizado, porque o nome não cabia inteiro no recorte. O PNG publicado,
  `compartilhar-v1.png`, é gerado uma vez no computador do desenvolvedor (captura pelo navegador
  headless) e commitado. Trocar a imagem exige novo nome (`-v2`), por causa do cache dos
  aplicativos. Tamanho alvo: menos de 300 KB.
- **Motivo:** FR-007 e FR-008. PNG é aceito por todos os aplicativos; SVG não é. A ilustração é do
  próprio projeto, sem problema de licença.
- **Atenção:** as fontes do site (Cormorant Garamond, Literata) estão sob a SIL Open Font License,
  que permite usá-las em imagens.

## D9. Buscadores, prévias da Vercel e endereços

- **Decisão:** `robots.txt` com `User-agent: *`, `Allow: /` e `Sitemap: <DOMINIO>/sitemap.xml`.
  `sitemap.xml` com `/` e os 1.189 `/ler/<livro>/<cap>/`, sem `lastmod` (o texto não muda).
  `vercel.json` ganha `"trailingSlash": true`, para `/ler/joao/3` redirecionar para `/ler/joao/3/`
  (um endereço oficial por capítulo). Uma página `404.html` simples, em português, com links para a
  capa e os livros, responde a endereços que não existem (por exemplo `/ler/joao/99/`).
- **Prévias:** a Vercel envia `X-Robots-Tag: noindex` nas implantações que não são de produção; o
  roteiro confere isso com `curl -sI` na prévia (FR-012). Se não vier, a correção é feita na
  configuração do projeto na Vercel, não no código.
- **Cache:** as páginas `ler/` ficam com o cache padrão da Vercel (revalidação a cada acesso), para
  correções aparecerem na hora. `compartilhar-v1.png` ganha cache longo, como `mapas/`.

## D10. Verificação automática

- **Decisão:** novas regras em `scripts/verificar.js`:
  - `paginas`: gera em memória as 1.189 páginas, o `sitemap.xml`, o `robots.txt` e o bloco de
    metadados, e compara com os arquivos no disco; acusa páginas faltando, sobrando ou
    desatualizadas (por exemplo, `data/` ou `js/texto.js` mudou e o gerador não foi rodado).
  - `metadados`: `index.html` tem título, descrição de até 160 caracteres, `canonical` e as tags
    Open Graph e do X; a imagem existe, é PNG de 1200×630 e tem menos de 300 KB.
  - `sitemap`: todos os endereços começam pelo `DOMINIO`, não têm `#` e correspondem a arquivos
    existentes; o `robots.txt` aponta para o `sitemap.xml`.
  - `estilos-inline` passa a varrer também `ler/` e `404.html`, e acusa qualquer `<script>` nas
    páginas geradas.
- **Motivo:** FR-019 e SC-006. A geração em memória leva cerca de 1 s; a verificação segue abaixo
  de 10 s.

## D11. Emenda à constituição

- **Decisão:** antes da História 4, emendar o Princípio II (versão 1.1.0, mudança MINOR): "Páginas
  estáticas geradas por script local a partir de `data/`, commitadas e publicadas sem build, são
  permitidas para buscadores e compartilhamento; a navegação do leitor continua por hash." O
  relatório de impacto da emenda vai na mensagem do commit.
- **Motivo:** FR-014c.

## D12. Cabeçalho e rodapé num lugar só (achado U1 da análise)

- **Decisão:** `index.html` ganha os marcadores `<!-- cabecalho:inicio/fim -->` e
  `<!-- rodape:inicio/fim -->`; o gerador copia esses trechos para as páginas `ler/` e para a
  `404.html`, que passa a ser gerada também. Para o mesmo cabeçalho servir às duas páginas, os
  links de `index.html` ficam absolutos (`/#sumario`, `/#mapas`) e o formulário ganha
  `action="/" method="get"` e `name="q"`; no leitor, `iniciar.js` continua impedindo o envio e
  pesquisando na própria página. Do endereço `/`, um link `/#mapas` só troca o hash, sem recarregar.
- **Motivo:** sem isso, uma mudança no rodapé de `index.html` deixaria as 1.189 páginas
  desatualizadas sem que a regra `paginas` percebesse, porque ela compara o disco com o gerador.
  Agora a regra pega a diferença.
