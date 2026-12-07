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

// C4 regra 5 — sem atributos style= no HTML do site (a CSP não libera estilos inline). font-style= do SVG é permitido.
regra('estilos-inline', c => {
  const erros = [];
  for (const f of c.arquivosDoSite()) {
    c.ler(f).split('\n').forEach((linha, i) => {
      const achados = linha.match(/(^|[^-\w])style\s*=/g);
      if (achados) erros.push(`${f}:${i + 1} tem ${achados.length} atributo(s) style=`);
    });
  }
  return erros;
});

// C4 regra 2 — grupos da página de mapas na ordem da história (FR-015, data-model.md GRUPOS)
const GRUPOS_ESPERADOS = ['Patriarcas', 'Êxodo e conquista', 'Reino', 'Jesus', 'Igreja'];
regra('grupos', c => {
  const { GRUPOS, ROUTES, ATLAS, MAPS } = c.mapas;
  if (!Array.isArray(GRUPOS)) return ['GRUPOS não existe em js/mapas-dados.js'];
  const erros = [];
  const nomes = GRUPOS.map(g => g[0]);
  if (nomes.join('|') !== GRUPOS_ESPERADOS.join('|')) erros.push(`grupos ${JSON.stringify(nomes)} ≠ ${JSON.stringify(GRUPOS_ESPERADOS)}`);
  const ids = GRUPOS.flatMap(g => g[1]);
  for (const id of Object.keys(ROUTES)) {
    const n = ids.filter(x => x === id).length;
    if (n !== 1) erros.push(`a rota ${id} aparece ${n} vez(es) em GRUPOS`);
  }
  for (const id of ids) if (!ROUTES[id]) erros.push(`GRUPOS cita a rota inexistente ${id}`);
  const esperado = [...ids, ...Object.keys(ATLAS)];
  if (MAPS.map(m => m.id).join('|') !== esperado.join('|')) erros.push('MAPS não segue a ordem de GRUPOS seguida do ATLAS');
  return erros;
});

// C4 regra 4 — nenhum texto substituído pela revisão de copy (seção 5.3 do CLAUDE.md) pode voltar
const TEXTOS_ANTIGOS = ['Sumário geral', '>Sumário<', 'Marcar capítulo como concluído', 'Capítulo concluído',
  'Pesquisar: João 3:16', 'Não reconheci o livro', 'Começar por Gênesis 1', 'Continuar a leitura',
  'A Palavra em linguagem de hoje', 'capítulos concluídos', 'Rota interativa', 'Rotas interativas',
  'Siga as rotas passo a passo'];
regra('textos-antigos', c => {
  const erros = [];
  for (const f of c.arquivosDoSite()) {
    const txt = c.ler(f);
    for (const t of TEXTOS_ANTIGOS) if (txt.includes(t)) erros.push(`${f} ainda tem "${t}"`);
  }
  return erros;
});

// C4 regra 6 — vercel.json válido, com cabeçalhos de segurança e de cache (FR-022, FR-023)
regra('vercel', c => {
  let cfg;
  try { cfg = JSON.parse(c.ler('vercel.json')); } catch (e) { return ['vercel.json não é JSON válido: ' + e.message]; }
  const erros = [];
  const regras = cfg.headers || [];
  const de = src => { const r = regras.find(h => h.source === src); return r ? Object.fromEntries(r.headers.map(h => [h.key.toLowerCase(), h.value])) : null; };
  const geral = de('/(.*)');
  if (!geral) erros.push('falta a regra de cabeçalhos para "/(.*)"');
  else {
    const csp = geral['content-security-policy'] || '';
    if (!csp) erros.push('falta Content-Security-Policy');
    else {
      if (/unsafe-inline|unsafe-eval/.test(csp)) erros.push('a CSP não pode ter unsafe-inline nem unsafe-eval');
      for (const d of ["default-src 'self'", "script-src 'self'", "frame-ancestors 'none'", "object-src 'none'", 'https://fonts.googleapis.com', 'https://fonts.gstatic.com'])
        if (!csp.includes(d)) erros.push(`a CSP não tem "${d}"`);
    }
    if (geral['x-content-type-options'] !== 'nosniff') erros.push('falta X-Content-Type-Options: nosniff');
    if (geral['referrer-policy'] !== 'strict-origin-when-cross-origin') erros.push('falta Referrer-Policy: strict-origin-when-cross-origin');
    const pp = geral['permissions-policy'] || '';
    for (const p of ['camera=()', 'microphone=()', 'geolocation=()', 'payment=()']) if (!pp.includes(p)) erros.push(`Permissions-Policy não tem ${p}`);
    if (geral['x-frame-options'] !== 'DENY') erros.push('falta X-Frame-Options: DENY');
  }
  const d = de('/data/(.*)'), m = de('/mapas/(.*)');
  if (!d || !/max-age=86400/.test(d['cache-control'] || '')) erros.push('o cache de /data/ mudou ou sumiu');
  if (!m || !/max-age=604800.*immutable/.test(m['cache-control'] || '')) erros.push('o cache de /mapas/ mudou ou sumiu');
  return erros;
});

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
