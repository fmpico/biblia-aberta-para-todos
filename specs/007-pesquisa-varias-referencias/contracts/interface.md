# Contrato de interface: pesquisa por referências

## Entrada (campo de pesquisa e `/?q=`)

| Pesquisa | Resultado |
|---|---|
| `Jo 3:16` | `#ver-joao-3.16` · título "João 3:16" |
| `João 2,6-10; Marcos 5,2-8` | `#ver-joao-2.6-10;marcos-5.2-8` · "2 trechos" |
| `Jo 2:6-10 e Mc 5:2-8` | igual à linha anterior |
| `Jo 3:16; 5:24` | `#ver-joao-3.16;joao-5.24` |
| `Jo 3:16; 18` · `Jo 3:16; 18-20` | `#ver-joao-3.16;joao-3.18` · `…;joao-3.18-20` |
| `Sl 23; 91` | `#ver-salmos-23;salmos-91` |
| `Judas 3` · `Fm 4-6` | `#ver-judas-1.3` · `#ver-filemom-1.4-6` |
| `Atos` | `#ver-atos` (livro, com "Buscar “Atos” no texto") |
| `Jo 3:16; Xyz 4:1; Rm 8:28` | `#ver-joao-3.16;!Xyz%204%3A1;romanos-8.28` |
| `amor` · `pão da vida` | `#busca-…` (como hoje) |
| 25 referências | `#ver-…` com as 20 primeiras e o aviso |

## Tela `#ver-…`

| Item | Texto ou comportamento |
|---|---|
| Trilha | "← Todos os livros" |
| Título (`h1`) | 1 trecho: a referência ("João 3:16"). 2 ou mais: "N trechos", com a lista das referências logo abaixo |
| Título de cada trecho | `h2` com a referência (só quando há 2 ou mais) |
| Trecho | "Nova Bíblia Viva", versículos, "Notas" (se houver), botão-link "Ler no capítulo" |
| Carregando | "Carregando o texto…" em cada trecho até o livro chegar |
| Falha de um livro | Mensagem de falha (alerta) nos trechos desse livro, com "Tentar de novo" |
| Livro não encontrado | "Não encontrei o livro “Xyz”." + "Você quis dizer Jó?" (botão) + "Buscar “Xyz 4:1” no texto" |
| Capítulo inexistente | "João tem 21 capítulos. Tente um número de 1 a 21." |
| Versículo inexistente | "João 3 tem 36 versículos. Tente um número de 1 a 36." |
| Começo sem livro | "Comece pelo nome do livro, como Jo 3:16." |
| Faixa entre capítulos | "Use um trecho por capítulo, como Jo 3:16-36; 4:1-2." |
| Mais de 20 | "Mostrei os 20 primeiros trechos. Pesquise os outros em seguida." (só logo depois da pesquisa) |
| Aba do navegador | "<título> · Bíblia Aberta para Todos" |
| Campo de pesquisa | Mostra "João 2:6-10; Marcos 5:2-8"; vazio nas outras telas (a busca por palavra mantém o seu comportamento) |
| Foco e anúncio | Foco no `h1`; anúncio "1 trecho" / "N trechos" |
| Painel lateral | Não existe mais |

## Verificação (`scripts/verificar.js`)

| Regra | Confere |
|---|---|
| `referencias` (nova) | Itens de research.md R9 |
| `acessibilidade` (existente) | Sem `#drawer` no `index.html`; o resto como antes |
| `paginas` (existente) | Páginas geradas inalteradas (o painel não fazia parte do cabeçalho nem do rodapé) |
