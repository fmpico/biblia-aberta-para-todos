# Bíblia Aberta para Todos

**A Bíblia inteira, em linguagem de hoje. Grátis e sem cadastro.**

👉 **[www.bibliaparatodos.casa](https://www.bibliaparatodos.casa)**

![Bíblia Aberta para Todos](compartilhar-v1.png)

Um site para ler a Bíblia completa em português do Brasil, na tradução **Nova Bíblia Viva** (Biblica® Open, licença aberta). Ele tem pesquisa por versículo, busca por palavra, planos de leitura e mapas bíblicos interativos. Não precisa de conta: o progresso de leitura fica guardado no próprio navegador.

## O que o site faz

- **Leitura completa:** os 66 livros, com 31.105 versículos e 3.737 notas de rodapé. Os títulos dos salmos e os parágrafos seguem o texto original.
- **Pesquisa por referência:** aceita `João 3:16`, `Jo 3.16`, `Sl 23` e `1 Coríntios 13:4-7`. Também aceita vários trechos de uma vez, como `João 2,6-10; Marcos 5,2-8`. O resultado aparece numa tela própria, com um endereço que pode ser compartilhado.
- **Busca por palavra** em todo o texto:
  - ignora acentos e maiúsculas;
  - aspas pedem a expressão exata (`"pão da vida"`), e o asterisco busca o começo da palavra (`amor*`);
  - os resultados podem ser filtrados por Testamento e por livro.
- **Progresso de leitura:** você marca os capítulos lidos e acompanha uma barra de progresso por livro. O botão "Continuar a leitura" leva de volta ao último capítulo aberto.
- **Planos de leitura:** "A Bíblia em um ano", "O Novo Testamento em 90 dias" e "Os Evangelhos em 30 dias".
- **15 rotas interativas nos mapas,** passo a passo e com o versículo de cada lugar. Entre elas:
  - o Êxodo e a caminhada de Abraão;
  - a vida de Jesus e as viagens de Paulo;
  - as 12 tribos e os reinos de Israel e Judá;
  - o exílio e as sete igrejas do Apocalipse.
- **Atlas histórico:** 7 mapas de William R. Shepherd (1923) para ampliar.
- **Celular e acessibilidade:** funciona bem no celular. Pode ser usado só com o teclado e com leitor de tela (testado com NVDA). Cada rota também tem uma versão em texto.

## Como funciona

O site é feito do jeito mais simples possível: **HTML, CSS e JavaScript puros, sem framework, sem build e sem dependências.**

- A navegação usa o `#` do endereço (`#joao-3`, `#mapa-exodo`, `#ver-joao-3.16`). Por isso, qualquer tela tem um link próprio.
- O texto de cada livro é um arquivo JSON em `data/`, carregado só quando o livro é aberto.
- Cada capítulo também tem uma página estática em `/ler/<livro>/<capítulo>/`, que pode ser lida sem JavaScript e é encontrada pelos buscadores.
- A hospedagem é na [Vercel](https://vercel.com), como site estático.

```
index.html      página principal
css/            estilos (tema claro e escuro)
js/             scripts do site, carregados em ordem
data/           texto bíblico, um JSON por livro
ler/            páginas estáticas dos 1.189 capítulos (geradas)
mapas/          imagens do atlas de Shepherd
scripts/        conversor do texto, gerador de páginas e verificação automática
```

## Rodar no computador

É preciso ter Python, para servir os arquivos, e Node 18 ou mais novo, para a verificação. Não há nada para instalar.

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Abrir o `index.html` direto do disco não funciona, porque o navegador bloqueia a leitura dos arquivos em `data/`.

Antes de cada commit, rode a verificação automática:

```bash
node scripts/verificar.js
```

Se mudar o texto, o cabeçalho ou o rodapé, gere de novo as páginas estáticas:

```bash
node scripts/gerar-paginas.js
```

O guia completo do projeto, com decisões, arquitetura, formato dos dados, mapas e próximos passos, está em [`CLAUDE.md`](CLAUDE.md).

## Licenças e créditos

**Código do site.** O código (HTML, CSS, JavaScript e os scripts em `scripts/`) está sob a [licença MIT](LICENSE): pode ser usado, modificado e distribuído, desde que se mantenha o aviso de copyright. A licença MIT não vale para o texto bíblico nem para os mapas, que têm as licenças abaixo.

**Texto bíblico.** Biblica® Open Nova Bíblia Viva™, Copyright © 2007, 2010 by Biblica, Inc. Licença [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.pt_BR). "Biblica" é uma marca registrada da Biblica, Inc. Usado com permissão.

- O texto foi só convertido de formato (do USFM do [eBible.org](https://ebible.org) para JSON), sem alterações.
- Os arquivos em `data/` são distribuídos sob a mesma licença CC BY-SA 4.0.

**Mapas históricos.** William R. Shepherd, *Historical Atlas*, Henry Holt and Company, 1923. Domínio público. Digitalização: Perry-Castañeda Library, Universidade do Texas em Austin.

**Mapas desenhados.** Os mapas desenhados são do próprio projeto. Os litorais são simplificados e as fronteiras, aproximadas.
