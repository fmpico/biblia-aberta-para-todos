# Modelo de dados: SEO e compartilhamento

Feature: `002-seo-compartilhamento`. Não há banco de dados nem dados novos do leitor; o progresso em
`localStorage` não muda. As entidades abaixo são derivadas de dados que já existem.

## Tela

O que o leitor vê, definido pelo hash (CLAUDE.md, seção 3.3).

| Campo | Origem | Regra |
|---|---|---|
| `hash` | `location.hash` | Sem `#`, decodificado; vazio = `sumario`. |
| `nome` | `BOOKS[].name`, `ROUTES[].t`, `ATLAS[].t` ou fixo | Igual ao exibido na tela (FR-004). |
| `tituloAba` | derivado | `<nome> · Bíblia Aberta para Todos`; capa: `Bíblia Aberta para Todos · A Bíblia inteira em linguagem de hoje`; hash inválido: o da capa. |

## Página de capítulo

Uma para cada um dos 1.189 capítulos.

| Campo | Origem | Regra |
|---|---|---|
| `livro` | `BOOKS[].id` | Mesmo identificador do hash (`joao`, `1-samuel`). |
| `capitulo` | 1…`BOOKS[].n` | Inteiro. |
| `caminho` | derivado | `ler/<livro>/<capitulo>/index.html`; endereço `/ler/<livro>/<capitulo>/`. |
| `enderecoOficial` | `DOMINIO` + endereço | Absoluto, com barra final. |
| `titulo` | `<nome do livro> <capitulo> · Bíblia Aberta para Todos` | Igual ao título da aba no leitor. |
| `descricao` | início do texto do capítulo | Sem marcas `⟨⟩⟦⟧¶`, espaços normalizados, até 155 caracteres, cortada em fim de palavra com "…". |
| `texto` | `data/<livro>.json`, `ch[capitulo-1]` | Montado por `verses(...,'link')` de `js/texto.js`; idêntico ao do leitor, exceto as notas virarem links. |
| `anterior` / `seguinte` | `ORDEM` | Atravessam livros (Malaquias 4 → Mateus 1); ausentes em Gênesis 1 e Apocalipse 22. |
| `leitor` | derivado | `/#<livro>-<capitulo>`. |

## Metadados de compartilhamento

Declarados na página inicial e em cada página de capítulo.

| Campo | Página inicial | Página de capítulo |
|---|---|---|
| `title` | `Bíblia Aberta para Todos · A Bíblia inteira em linguagem de hoje` | `titulo` |
| `description` / `og:description` | Texto fixo, até 160 caracteres, guia de voz | `descricao` |
| `canonical` / `og:url` | `DOMINIO/` | `enderecoOficial` |
| `og:type` | `website` | `article` |
| `og:image` | `DOMINIO/compartilhar-v1.png` | a mesma |
| `og:image:alt` | Texto fixo que descreve a imagem | o mesmo |
| `og:image:width` / `height` | 1200 / 630 | 1200 / 630 |
| `og:site_name`, `og:locale` | `Bíblia Aberta para Todos`, `pt_BR` | os mesmos |
| `twitter:card` | `summary_large_image` | o mesmo |

## Domínio de produção

| Campo | Onde | Regra |
|---|---|---|
| `DOMINIO` | `scripts/gerar-paginas.js` | `https://…`, sem barra final; único lugar com o domínio. Mudou → rodar o gerador. |

## Mapa do site e robots

| Arquivo | Conteúdo | Regra |
|---|---|---|
| `sitemap.xml` | `DOMINIO/` + 1.189 endereços de capítulo, na ordem da Bíblia | Só endereços existentes, sem `#`; total 1.190. |
| `robots.txt` | `User-agent: *`, `Allow: /`, `Sitemap: DOMINIO/sitemap.xml` | Gerado. |

## Pesquisa vinda de fora

| Campo | Origem | Regra |
|---|---|---|
| `q` | `?q=` no endereço do leitor | Lido uma vez ao carregar; vazio ou só espaços → ignorado; tratado como texto; removido do endereço depois. |

## Compartilhamento a partir do leitor

Estados do botão "Compartilhar":

```text
parado --toque--> [navigator.share?] --sim--> menu do aparelho --(compartilhou | cancelou)--> parado
                                    --não--> [copiar?] --sim--> "Link copiado" (aria-live) --> parado
                                                       --não--> campo com o link selecionado
```
