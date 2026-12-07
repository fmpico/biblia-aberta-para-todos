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
const DOMINIO = 'https://biblia-aberta-para-todos.vercel.app';

const RAIZ = path.resolve(__dirname, '..');
const lerArq = f => fs.readFileSync(path.join(RAIZ, f), 'utf8').replace(/\r\n/g, '\n');

// js/texto.js é um script clássico sem DOM; avaliado num escopo isolado, como no verificar.js.
function carregarTexto() {
  const f = new Function(lerArq('js/texto.js') + ';return {BOOKS,BY,ORDEM,esc,verses,notas};');
  return f();
}

// Monta todos os arquivos gerados em memória: { 'caminho/relativo': 'conteúdo' }.
// O verificar.js usa esta mesma função para comparar com o que está no disco.
function gerarTudo() {
  const arquivos = {};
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
