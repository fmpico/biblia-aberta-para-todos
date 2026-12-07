# Pesquisa e decisões: Revisão de copy do site

Feature: `001-revisao-copy` · Data: 2026-12-07

Não havia itens "NEEDS CLARIFICATION" no contexto técnico. As decisões abaixo resolvem os pontos de
implementação levantados na leitura do código.

## D1. Estilos inline e a política de segurança (CSP)

- **Decisão:** remover os 13 atributos `style="…"` (2 em `index.html`, 9 em `js/biblia.js`, 2 em
  `js/mapas.js`) e trocá-los por classes em `css/estilo.css`. A largura da barra de progresso
  (`meter`), que é dinâmica, passa a ser aplicada depois da renderização via `elemento.style.width`
  (CSSOM), que a CSP permite. A CSP fica com `style-src 'self' https://fonts.googleapis.com`, sem
  `'unsafe-inline'`.
- **Motivo:** decisão do responsável (spec, Clarifications) e FR-022a. A CSP bloqueia atributos
  `style` em HTML inserido, mas não bloqueia atribuições pelo CSSOM.
- **Atenção:** `font-style="…"` em SVG (`mapas.js`, `mapas-dados.js`) é atributo de apresentação,
  não estilo inline; não é afetado e fica como está.
- **Alternativas descartadas:** `'unsafe-inline'` em `style-src` (enfraquece a política); trocar a
  barra por `<progress>` (muda o visual e exige restilizar em todos os navegadores).

## D2. Conteúdo da CSP e demais cabeçalhos

- **Decisão:** em `vercel.json`, uma regra `source: "/(.*)"` com:
  - `Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`
  - `X-Frame-Options: DENY` (para navegadores antigos que ignoram `frame-ancestors`)
- As regras de cache de `/data/(.*)` e `/mapas/(.*)` continuam; a Vercel aplica todas as regras
  que casam com o caminho, então os dois conjuntos se somam (FR-023).
- **Motivo:** o site só carrega recursos próprios e o Google Fonts; não há scripts inline, `eval`,
  `data:` nem `new Function` no código publicado (conferido por busca).
- **Alternativas descartadas:** CSP com `nonce` (exige servidor ou build); `Report-Only` primeiro
  (útil em sites grandes; aqui a prévia da Vercel cumpre esse papel).

## D3. Regra do botão "Continuar"

- **Decisão:** `biblia-ultimo` (já gravado ao abrir um capítulo) define o destino. Se esse capítulo
  está em `biblia-lidos`, o destino é o próximo na ordem de `BOOKS` (último capítulo do livro →
  capítulo 1 do livro seguinte; Apocalipse 22 → primeiro capítulo não lido; tudo lido → mensagem
  de parabéns). Valor salvo que não corresponde a um capítulo válido é ignorado.
- **Motivo:** spec (Clarifications, FR-004); reaproveita os dados já guardados, sem migração.

## D4. Sugestão "Você quis dizer…?"

- **Decisão:** quando `findBook` falha, calcular a distância de edição (Levenshtein) entre a chave
  digitada (sem acentos) e as chaves dos nomes e abreviações; sugerir o livro mais próximo se a
  distância for ≤ 2 (≤ 1 quando a entrada tem até 4 letras). Em empate, nenhuma sugestão. O link da
  sugestão é `#` + capítulo resolvido quando houver capítulo válido, senão a página do livro.
- **Motivo:** sem dependências, poucas linhas, nunca confunde abreviações válidas (Jó/Jo já são
  resolvidas antes por `EXACT`).
- **Correção na spec:** o exemplo "Joa 3:16" é resolvido hoje como João (a pesquisa aceita prefixo
  com 3+ letras). O exemplo passa a ser "Genesus 1" → "Você quis dizer Gênesis?".

## D5. Grupos e ordem dos mapas

- **Decisão:** nova constante `GRUPOS` em `js/mapas-dados.js` (é dado, não lógica):
  `[['Patriarcas',['mapa-mundo-at','mapa-abraao']], ['Êxodo e conquista',['mapa-exodo','mapa-tribos']], ['Reino',['mapa-davi']], ['Jesus',['mapa-jesus','mapa-jerusalem']], ['Igreja',['mapa-paulo','mapa-paulo-2','mapa-paulo-3','mapa-roma']]]`.
  `MAPS` é reordenado por `GRUPOS`, e a página de cada livro herda a ordem.
- **Motivo:** fica em um lugar só, legível pelo script de verificação e fácil de estender com
  novas rotas.

## D6. Legenda das rotas

- **Decisão:** as rotas com percurso passam a mostrar sempre a chave padrão (local provável, local
  incerto, percurso) e, quando houver, o texto de `legend` ao lado. Êxodo e Abraão ganham `legend`
  com os avisos retirados da introdução; Tribos e Davi ganham "Fronteiras aproximadas."; Jerusalém
  já tem o aviso do bairro de Bezeta.
- **Motivo:** hoje `legend` substitui a chave padrão; sem essa mudança, Êxodo e Abraão perderiam a
  explicação dos marcadores (FR-017).

## D7. Créditos completos no rodapé

- **Decisão:** `<details><summary>Créditos completos</summary>…</details>` no rodapé, com o texto
  integral atual.
- **Motivo:** nativo, acessível por teclado e leitor de tela, sem JavaScript, crédito a 1 toque em
  todas as páginas (FR-013, SC-007).

## D8. Script de verificação

- **Decisão:** `scripts/verificar.js`, Node 18+ sem dependências, rodado com
  `node scripts/verificar.js`. Ele avalia `js/mapas-dados.js` num escopo isolado
  (`new Function`, só no computador do desenvolvedor), extrai a lista de livros da constante `RAW`
  de `js/biblia.js`, lê `data/*.json` e `vercel.json` e confere as regras de FR-025. Sai com código
  1 e lista de falhas quando algo quebra.
- **Motivo:** `scripts/` já está fora da publicação (`.vercelignore`); não é build e não altera o
  site (constituição, Princípio I).
- **Alternativas descartadas:** Python (o projeto já usa, mas os dados são JS; avaliar JS em Node é
  direto); Playwright (dependências, descartado na clarificação).

## D9. Prévia na Vercel

- **Decisão:** criar o repositório no GitHub (branch `main` a partir da `master` local), importar
  na Vercel (Framework "Other", sem build, saída na raiz) e enviar a branch `001-revisao-copy`, que
  gera uma prévia. Conferir cabeçalhos com `curl -sI` na página inicial, num `data/*.json` e numa
  imagem de `mapas/`, e conferir o console no navegador.
- **Motivo:** FR-027, SC-011. Login no GitHub e na Vercel é feito pelo responsável.
