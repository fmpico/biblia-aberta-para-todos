#!/usr/bin/env node
// Bíblia Aberta para Todos — gerador das páginas estáticas (feature 002-seo-compartilhamento)
// Uso: node scripts/gerar-paginas.js   (Node 18+, sem dependências; não é publicado no site)
// Gera, a partir de data/ e js/texto.js: ler/<livro>/<cap>/index.html, 404.html, sitemap.xml,
// robots.txt e o bloco de metadados de index.html. Rode de novo sempre que mudar data/, js/texto.js,
// o DOMINIO, o cabeçalho ou o rodapé de index.html. Nunca edite esses arquivos à mão.
'use strict';
const fs = require('fs');
const path = require('path');

// Endereço de produção: o único lugar do projeto com o domínio (sem barra final).
const DOMINIO = 'https://www.bibliaparatodos.casa';

const RAIZ = path.resolve(__dirname, '..');
const lerArq = f => fs.readFileSync(path.join(RAIZ, f), 'utf8').replace(/\r\n/g, '\n');

// js/texto.js é um script clássico sem DOM; avaliado num escopo isolado, como no verificar.js.
function carregarTexto() {
  const f = new Function(lerArq('js/texto.js') + ';return {BOOKS,BY,ORDEM,esc,verses,notas};');
  return f();
}

const SITE = 'Bíblia Aberta para Todos';
const IMAGEM = 'compartilhar-v1.png';
const IMAGEM_ALT = 'Bíblia aberta com fita dourada e o nome Bíblia Aberta para Todos';
const TITULO_INICIAL = SITE + ' · A Bíblia inteira em linguagem de hoje';
const DESCRICAO_INICIAL = 'Leia a Bíblia inteira em linguagem de hoje, grátis e sem cadastro. Ache qualquer versículo em segundos e siga Abraão, Moisés, Jesus e Paulo no mapa.';
const escA = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Metadados de compartilhamento (data-model.md; contracts/interface.md C3)
function metadados({ titulo, descricao, url, tipo }) {
  return [
    `<title>${escA(titulo)}</title>`,
    `<meta name="description" content="${escA(descricao)}">`,
    `<link rel="canonical" href="${escA(url)}">`,
    `<meta property="og:type" content="${tipo}">`,
    `<meta property="og:title" content="${escA(titulo)}">`,
    `<meta property="og:description" content="${escA(descricao)}">`,
    `<meta property="og:url" content="${escA(url)}">`,
    `<meta property="og:image" content="${DOMINIO}/${IMAGEM}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${escA(IMAGEM_ALT)}">`,
    `<meta property="og:site_name" content="${SITE}">`,
    '<meta property="og:locale" content="pt_BR">',
    '<meta name="twitter:card" content="summary_large_image">',
  ].join('\n');
}
// Troca o trecho entre <!-- nome:inicio --> e <!-- nome:fim --> (marcadores mantidos)
function trocarBloco(html, nome, conteudo) {
  const ini = `<!-- ${nome}:inicio -->`, fim = `<!-- ${nome}:fim -->`;
  const a = html.indexOf(ini), b = html.indexOf(fim);
  if (a < 0 || b < a) throw new Error(`index.html não tem os marcadores ${ini} e ${fim}`);
  return html.slice(0, a + ini.length) + '\n' + conteudo + '\n' + html.slice(b);
}

// Trecho entre os marcadores de index.html (cabeçalho e rodapé vêm de lá, para as páginas não divergirem)
function bloco(html, nome) {
  const ini = `<!-- ${nome}:inicio -->\n`, fim = `\n<!-- ${nome}:fim -->`;
  const a = html.indexOf(ini), b = html.indexOf(fim);
  if (a < 0 || b < a) throw new Error(`index.html não tem o bloco ${nome}`);
  return html.slice(a + ini.length, b);
}
// Moldura de uma página estática: mesmo <head> de fontes, CSS e favicon do site (caminhos absolutos),
// cabeçalho e rodapé de index.html. Sem <script> e sem estilos inline (CSP).
function pagina(index, { cabeca, corpo }) {
  const fontes = index.split('\n').filter(l => l.includes('fonts.googleapis.com')).join('\n');
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${cabeca}
${fontes}
<link rel="stylesheet" href="/css/estilo.css">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
</head>
<body>

${bloco(index, 'cabecalho')}

<main class="band" id="conteudo" tabindex="-1"><div class="wrap">
${corpo}
</div></main>

${bloco(index, 'rodape')}
</body>
</html>
`;
}
// Endereços do mapa do site, na ordem: página inicial e, depois, os capítulos
function sitemap(enderecos) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${enderecos.map(u => `<url><loc>${DOMINIO}${u}</loc></url>`).join('\n')}
</urlset>
`;
}

// Descrição: começo do texto do capítulo, sem marcas, até 155 caracteres, cortado em palavra
function descricaoDe(ch) {
  const t = ch.v.map(v => v[1]).join(' ').replace(/⟦\d+⟧/g, '').replace(/[⟨⟩]/g, '').replace(/¶/g, ' ').replace(/\s+/g, ' ').trim();
  if (t.length <= 155) return t;
  const corte = t.slice(0, 154);
  return corte.slice(0, corte.lastIndexOf(' ')).replace(/[\s,;:.—–-]+$/, '') + '…';
}
// Página de um capítulo (contracts/interface.md C4)
function paginaCapitulo(T, index, livro, c, ch) {
  const nome = `${livro.name} ${c}`, url = `${DOMINIO}/ler/${livro.id}/${c}/`;
  const i = T.ORDEM.indexOf(`${livro.id}-${c}`);
  const vizinho = k => { if (!k) return ''; const [, id, n] = k.match(/^(.+)-(\d+)$/); return { href: `/ler/${id}/${n}/`, nome: `${T.BY[id].name} ${n}` }; };
  const ant = vizinho(T.ORDEM[i - 1]), seg = vizinho(T.ORDEM[i + 1]);
  const esc = T.esc;
  return pagina(index, {
    cabeca: metadados({ titulo: `${nome} · ${SITE}`, descricao: descricaoDe(ch), url, tipo: 'article' }),
    corpo: `<article class="read">
<div class="crumb"><a href="/#sumario">← Todos os livros</a><a href="/#${livro.id}">Capítulos de ${esc(livro.name)}</a></div>
<h1>${esc(nome)}</h1><div class="small sub">Nova Bíblia Viva</div>
${T.verses(ch, 1, 1e9, 'link')}
${T.notas(ch, c)}
<div class="acts"><a class="btn main" href="/#${livro.id}-${c}">Abrir no leitor do site</a>
<span class="pager">${ant ? `<a class="btn" href="${ant.href}">← ${esc(ant.nome)}</a>` : ''}${seg ? `<a class="btn" href="${seg.href}">${esc(seg.nome)} →</a>` : ''}</span></div>
<p class="p-acao"><a href="/#mapas">Mapas bíblicos</a></p>
</article>`,
  });
}

// Monta todos os arquivos gerados em memória: { 'caminho/relativo': 'conteúdo' }.
// O verificar.js usa esta mesma função para comparar com o que está no disco.
function gerarTudo() {
  const arquivos = {};
  const index = lerArq('index.html');
  arquivos['index.html'] = trocarBloco(index, 'metadados',
    metadados({ titulo: TITULO_INICIAL, descricao: DESCRICAO_INICIAL, url: DOMINIO + '/', tipo: 'website' }));
  arquivos['404.html'] = pagina(index, {
    cabeca: `<title>Página não encontrada · ${SITE}</title>
<meta name="robots" content="noindex">`,
    corpo: `<h1 class="bt">Página não encontrada</h1>
<p>Este endereço não existe. Veja <a href="/#sumario">todos os livros</a> ou busque um versículo.</p>`,
  });
  const T = carregarTexto();
  const enderecos = ['/'];
  for (const livro of T.BOOKS) {
    const dados = JSON.parse(lerArq(`data/${livro.id}.json`));
    for (let c = 1; c <= livro.n; c++) {
      arquivos[`ler/${livro.id}/${c}/index.html`] = paginaCapitulo(T, index, livro, c, dados.ch[c - 1]);
      enderecos.push(`/ler/${livro.id}/${c}/`);
    }
  }
  arquivos['sitemap.xml'] = sitemap(enderecos);
  arquivos['robots.txt'] = `User-agent: *
Allow: /

Sitemap: ${DOMINIO}/sitemap.xml
`;
  return arquivos;
}

// Grava os arquivos (LF, UTF-8) e recria ler/ do zero, sem sobras de páginas antigas.
function gravar(arquivos) {
  fs.rmSync(path.join(RAIZ, 'ler'), { recursive: true, force: true });
  for (const [rel, conteudo] of Object.entries(arquivos)) {
    const f = path.join(RAIZ, rel);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, conteudo, 'utf8');
  }
}

module.exports = { DOMINIO, gerarTudo };

if (require.main === module) {
  const inicio = Date.now();
  const arquivos = gerarTudo();
  gravar(arquivos);
  const paginas = Object.keys(arquivos).filter(f => f.startsWith('ler/')).length;
  console.log(`Gerados ${Object.keys(arquivos).length} arquivo(s), ${paginas} página(s) de capítulo · ${((Date.now() - inicio) / 1000).toFixed(2)} s`);
}
