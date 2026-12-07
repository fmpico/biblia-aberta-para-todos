# Contratos de interface: SEO e compartilhamento

Feature: `002-seo-compartilhamento`. O site não tem API; os contratos são os endereços publicados,
os textos canônicos, o formato das páginas geradas e os comandos locais.

## C1. Endereços publicados

| Endereço | Resposta | Observação |
|---|---|---|
| `/` | `index.html` com metadados (C3) | Hashes existentes continuam iguais (FR-018). |
| `/?q=<termo>` | `index.html`; o leitor abre a pesquisa do termo | Termo tratado como texto; `?q` sai do endereço depois. |
| `/ler/<livro>/<cap>/` | Página de capítulo (C4) | 1.189 endereços; identificadores do hash. |
| `/ler/<livro>/<cap>` | Redirecionamento para a versão com barra | `trailingSlash: true`. |
| `/ler/<livro>/<cap-inexistente>/` | `404.html` com status 404 | Links para a capa e os livros. |
| `/sitemap.xml` | 1.190 endereços (C5) | |
| `/robots.txt` | Permite tudo e aponta o sitemap | |
| `/compartilhar-v1.png` | PNG 1200×630, < 300 KB | Cache longo; nome muda se a imagem mudar. |

Cabeçalhos: todos os endereços mantêm os cabeçalhos de segurança atuais (CSP sem `unsafe-inline`,
`nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`). Prévias de branch recebem
`X-Robots-Tag: noindex` da Vercel.

## C2. Textos canônicos

| Onde | Texto |
|---|---|
| Título da capa | `Bíblia Aberta para Todos · A Bíblia inteira em linguagem de hoje` |
| Sufixo dos títulos | ` · Bíblia Aberta para Todos` |
| Título da página de mapas | `Mapas bíblicos · Bíblia Aberta para Todos` |
| Descrição da página inicial | `Leia a Bíblia inteira em linguagem de hoje, grátis e sem cadastro. Ache qualquer versículo em segundos e siga Abraão, Moisés, Jesus e Paulo no mapa.` (≤ 160 caracteres) |
| Texto alternativo da imagem | `Bíblia aberta com fita dourada e o nome Bíblia Aberta para Todos` |
| Botão no leitor | `Compartilhar` |
| Aviso de cópia | `Link copiado` |
| Falha ao copiar | `Copie o link:` seguido do campo com o link |
| Ações na página de capítulo | `Abrir no leitor do site` · `← <Livro> <cap>` · `<Livro> <cap> →` · `Mapas bíblicos` |
| Página 404 | Título `Página não encontrada`; texto `Este endereço não existe. Veja todos os livros ou busque um versículo.` |

## C3. Metadados da página inicial

Bloco gerado em `index.html`, entre `<!-- metadados:inicio -->` e `<!-- metadados:fim -->`, com
`<title>`, `description`, `canonical`, `og:type`, `og:title`, `og:description`, `og:url`,
`og:image`, `og:image:width`, `og:image:height`, `og:image:alt`, `og:site_name`, `og:locale` e
`twitter:card`, conforme o [modelo de dados](../data-model.md). Editar o bloco à mão é inútil: o
gerador o reescreve.

## C4. Página de capítulo (`ler/<livro>/<cap>/index.html`)

Estrutura obrigatória, nesta ordem:

1. `<html lang="pt-BR">`, `<head>` com charset, viewport, metadados (C3, valores do capítulo), fontes,
   `/css/estilo.css` e `/favicon.svg`.
2. Cabeçalho copiado byte a byte de `index.html` (entre `<!-- cabecalho:inicio -->` e
   `<!-- cabecalho:fim -->`). Para servir às duas páginas, o cabeçalho de `index.html` passa a usar
   endereços absolutos (logo `/#sumario`, "Livros" `/#sumario`, "Mapas" `/#mapas`) e o formulário
   `<form action="/" method="get" role="search">` com `<input name="q">`; no leitor, o JavaScript
   continua interceptando o envio.
3. `<main>` com `<article class="read">`: trilha (`/#sumario`, `/#<livro>`), `<h1>` "<Livro> <cap>",
   "Nova Bíblia Viva", o texto montado por `verses(...,'link')`, notas com âncoras `#n<i>`, ações
   (C2).
4. Rodapé copiado byte a byte de `index.html` (entre `<!-- rodape:inicio -->` e
   `<!-- rodape:fim -->`), com os créditos completos em `<details>`.

Proibido: `<script>`, `<style>`, atributos `style=` e `on*=`.

## C5. Comandos locais

| Comando | Faz | Saída |
|---|---|---|
| `node scripts/gerar-paginas.js` | Recria `ler/`, `404.html`, `sitemap.xml`, `robots.txt` e o bloco de metadados de `index.html` | Resumo com o número de páginas; código 0. Determinístico. |
| `node scripts/verificar.js` | Regras antigas + `paginas`, `metadados`, `sitemap` (D10) | `ok <regra>` ou `FALHA [regra] …`; código 0 ou 1; < 10 s. |

Quando rodar o gerador: sempre que mudar `data/`, `js/texto.js`, o `DOMINIO`, o cabeçalho ou o
rodapé do site. A regra `paginas` acusa quando ele não foi rodado.
