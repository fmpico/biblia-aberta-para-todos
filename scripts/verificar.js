#!/usr/bin/env node
// Bíblia Aberta para Todos — verificação automática (feature 001-revisao-copy, FR-025)
// Uso: node scripts/verificar.js   (Node 18+, sem dependências; não é publicado no site)
// Saída: "ok  <regra>" por regra; "FALHA [regra] detalhe" por problema; código 1 se houver falha.
'use strict';
const fs = require('fs');
const path = require('path');

const RAIZ = path.resolve(__dirname, '..');
const ler = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const inicio = Date.now();

// ---- Carregamento dos dados do site -------------------------------------------------------
// mapas-dados.js é um script clássico só com dados; avaliado num escopo isolado, sem DOM.
function carregarMapas() {
  const src = ler('js/mapas-dados.js');
  const f = new Function(src + ';return {ROUTES,ATLAS,MAPS,GRUPOS:typeof GRUPOS!=="undefined"?GRUPOS:undefined};');
  return f();
}
// Lista de livros: extraída da constante RAW de js/biblia.js (o arquivo usa o DOM, então não é executado).
function carregarLivros() {
  const m = ler('js/biblia.js').match(/const RAW="([^"]+)"/);
  if (!m) throw new Error('constante RAW não encontrada em js/biblia.js');
  const key = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const livros = {};
  m[1].split('#').forEach(parte => parte.split(':')[1].split(';').forEach(x => {
    const [nome, , n] = x.split('|');
    const id = key(nome).replace(/^(\d)/, '$1-');
    livros[id] = { id, nome, n: +n };
  }));
  return livros;
}
const cacheLivro = {};
function lerLivro(id) {
  if (!(id in cacheLivro)) {
    const f = path.join(RAIZ, 'data', id + '.json');
    cacheLivro[id] = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
  }
  return cacheLivro[id];
}
// Arquivos de código publicados (onde os textos da interface vivem)
function arquivosDoSite() {
  return ['index.html', ...fs.readdirSync(path.join(RAIZ, 'js')).filter(f => f.endsWith('.js')).map(f => 'js/' + f)];
}
const normalizar = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

// ---- Regras -----------------------------------------------------------------------------
// Cada regra recebe o contexto e devolve uma lista de mensagens de falha (vazia = ok).
const REGRAS = [];
const regra = (nome, fn) => REGRAS.push({ nome, fn });

// ---- Execução ---------------------------------------------------------------------------
let ctx;
try {
  ctx = { mapas: carregarMapas(), livros: carregarLivros(), lerLivro, ler, arquivosDoSite, normalizar };
} catch (e) {
  console.log('FALHA [carregamento] ' + e.message);
  process.exit(1);
}
let falhas = 0;
for (const { nome, fn } of REGRAS) {
  let erros;
  try { erros = fn(ctx); } catch (e) { erros = ['erro ao executar a regra: ' + e.message]; }
  if (erros.length) { falhas += erros.length; erros.forEach(m => console.log(`FALHA [${nome}] ${m}`)); }
  else console.log('ok  ' + nome);
}
const seg = ((Date.now() - inicio) / 1000).toFixed(2);
console.log(falhas ? `\n${falhas} falha(s) em ${REGRAS.length} regra(s) · ${seg} s` : `\nTudo certo: ${REGRAS.length} regra(s) · ${seg} s`);
process.exit(falhas ? 1 : 0);
