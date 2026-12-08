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
  const f = new Function(src + ';return {ROUTES,ATLAS,MAPS,BASES,GRUPOS:typeof GRUPOS!=="undefined"?GRUPOS:undefined};');
  return f();
}
// Lista de livros: extraída da constante RAW de js/texto.js.
function carregarLivros() {
  const m = ler('js/texto.js').match(/const RAW="([^"]+)"/);
  if (!m) throw new Error('constante RAW não encontrada em js/texto.js');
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
  const gerados = ['404.html'].filter(f => fs.existsSync(path.join(RAIZ, f)));
  return ['index.html', ...gerados, ...fs.readdirSync(path.join(RAIZ, 'js')).filter(f => f.endsWith('.js')).map(f => 'js/' + f)];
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

// C4 regra 1 — título do passo conta o acontecimento, não repete o nome do lugar (FR-018, FR-019, SC-006).
// A planta de Jerusalém fica de fora: lá cada passo apresenta um lugar da cidade.
const semArtigo = s => s.replace(/^(o|a|os|as)\s+/, '');
regra('titulos', c => {
  const erros = [];
  for (const [id, r] of Object.entries(c.mapas.ROUTES)) {
    if (id === 'mapa-jerusalem') continue;
    r.S.forEach((s, i) => {
      const lugar = r.P[s[0]][0];
      if (semArtigo(c.normalizar(s[1])) === semArtigo(c.normalizar(lugar)))
        erros.push(`${id} passo ${i + 1}: o título "${s[1]}" repete o lugar "${lugar}"`);
    });
  }
  return erros;
});

// C4 regra 7 — os 51 títulos novos das tabelas de FR-018 e FR-019, exatamente como na spec.
// [rota, nome do lugar (primeira ocorrência na rota), título esperado]
const TITULOS_ESPERADOS = [
  ['mapa-paulo', 'Icônio', 'Fé e perseguição'], ['mapa-paulo', 'Derbe', 'Hora de voltar'], ['mapa-paulo', 'Atália', 'O último porto'],
  ['mapa-paulo-2', 'Listra', 'Um novo companheiro'], ['mapa-paulo-2', 'Filipos', 'A primeira convertida em Filipos'],
  ['mapa-paulo-2', 'Tessalônica', 'Três sábados na sinagoga'], ['mapa-paulo-2', 'Cesareia', 'Missão cumprida'],
  ['mapa-paulo-3', 'Antioquia da Síria', 'Pelas igrejas da Galácia'], ['mapa-paulo-3', 'Tiro', 'Um aviso dos irmãos'],
  ['mapa-paulo-3', 'Cesareia', 'Pronto até para morrer'],
  ['mapa-roma', 'Sidom', 'Um oficial bondoso'], ['mapa-roma', 'Siracusa', 'Três dias de parada'], ['mapa-roma', 'Potéoli', 'Irmãos no caminho'],
  ['mapa-roma', 'Roma', 'O evangelho na capital'], ['mapa-roma', 'Bons Portos', 'Um aviso ignorado'], ['mapa-roma', 'A tempestade', 'Duas semanas à deriva'],
  ['mapa-mundo-at', 'Harã', 'O chamado'], ['mapa-mundo-at', 'Eziom-Geber', 'Os navios de Salomão'], ['mapa-mundo-at', 'Tiro', 'Um rei aliado'],
  ['mapa-mundo-at', 'Sidom', 'Jezabel'], ['mapa-mundo-at', 'Damasco', 'Os rios de Damasco'], ['mapa-mundo-at', 'Carquêmis', 'A batalha decisiva'],
  ['mapa-mundo-at', 'Nínive', 'Uma cidade arrependida'], ['mapa-mundo-at', 'Susã', 'A capital persa'], ['mapa-mundo-at', 'Caftor (Creta)', 'A origem dos filisteus'],
  ['mapa-mundo-at', 'Monte Ararate', 'A arca repousa'], ['mapa-mundo-at', 'Ur', 'De onde Abraão partiu'], ['mapa-mundo-at', 'Monte Sinai', 'Deus entrega a Lei'],
  ['mapa-davi', 'Damasco', 'Os arameus derrotados'], ['mapa-davi', 'Moabe', 'Moabe submetido'], ['mapa-davi', 'Bozra (Edom)', 'Guardas em Edom'],
  ['mapa-davi', 'Reino de Saul', 'O primeiro rei'], ['mapa-davi', 'Domínio de Davi', 'Um reino que cresce'], ['mapa-davi', 'Rabá', 'A coroa dos amonitas'],
  ['mapa-jesus', 'Jericó', 'Zaqueu desce da árvore'], ['mapa-jesus', 'Betânia', '“Lázaro, venha para fora!”'],
  ['mapa-exodo', 'Travessia do mar', 'O mar se abre'],
  ['mapa-tribos', 'Rúben', 'Pastagens além do Jordão'], ['mapa-tribos', 'Gade', 'As terras de Gileade'],
  ['mapa-tribos', 'Manassés (leste)', 'Os campos de Basã'], ['mapa-tribos', 'Judá', 'A maior porção'],
  ['mapa-tribos', 'Simeão', 'Cidades dentro de Judá'], ['mapa-tribos', 'Benjamim', 'Entre Judá e Efraim'],
  ['mapa-tribos', 'Dã', 'A tribo que mudou de lugar'], ['mapa-tribos', 'Efraim', 'Nas montanhas do centro'],
  ['mapa-tribos', 'Manassés (oeste)', 'Do Jordão ao mar'], ['mapa-tribos', 'Issacar', 'O vale de Jezreel'],
  ['mapa-tribos', 'Zebulom', 'As colinas da Galileia'], ['mapa-tribos', 'Aser', 'O litoral do norte'],
  ['mapa-tribos', 'Naftali', 'À margem do mar da Galileia'], ['mapa-tribos', 'Dã (norte)', 'A conquista de Laís'],
];
regra('titulos-esperados', c => {
  const erros = [];
  if (TITULOS_ESPERADOS.length !== 51) erros.push(`a tabela tem ${TITULOS_ESPERADOS.length} títulos, e não 51`);
  for (const [id, lugar, titulo] of TITULOS_ESPERADOS) {
    const r = c.mapas.ROUTES[id];
    const passo = r && r.S.find(s => r.P[s[0]][0] === lugar);
    if (!passo) { erros.push(`${id}: lugar "${lugar}" não encontrado`); continue; }
    if (passo[1] !== titulo) erros.push(`${id} · ${lugar}: "${passo[1]}" deveria ser "${titulo}"`);
  }
  return erros;
});

// C4 regra 3 — toda referência de passo existe no texto bíblico (data/)
regra('versiculos', c => {
  const erros = [];
  for (const [id, r] of Object.entries(c.mapas.ROUTES)) r.S.forEach((s, i) => {
    const [livro, cap, v1, v2] = s[3];
    const d = c.lerLivro(livro), ch = d && d.ch[cap - 1];
    if (!ch) { erros.push(`${id} passo ${i + 1}: ${livro} ${cap} não existe`); return; }
    const nums = new Set(ch.v.map(v => v[0]));
    for (const v of [v1, v2 ?? v1]) if (!nums.has(v)) erros.push(`${id} passo ${i + 1}: ${livro} ${cap}:${v} não existe`);
    if ((v2 ?? v1) < v1) erros.push(`${id} passo ${i + 1}: intervalo invertido ${v1}-${v2}`);
  });
  return erros;
});

// C4 regra 2 — grupos da página de mapas na ordem da história (FR-015, data-model.md GRUPOS)
const GRUPOS_ESPERADOS = ['Patriarcas', 'Êxodo e conquista', 'Reino', 'Exílio e retorno', 'Jesus', 'Igreja'];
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

// 002 · metadados — prévia de compartilhamento da página inicial (FR-005 a FR-008, contracts C2 e C3)
const { DOMINIO } = require('./gerar-paginas.js');
const IMAGEM = 'compartilhar-v1.png';
const ESPERADO_INICIAL = {
  title: 'Bíblia Aberta para Todos · A Bíblia inteira em linguagem de hoje',
  description: 'Leia a Bíblia inteira em linguagem de hoje, grátis e sem cadastro. Ache qualquer versículo em segundos e siga Abraão, Moisés, Jesus e Paulo no mapa.',
  alt: 'Bíblia aberta com fita dourada e o nome Bíblia Aberta para Todos',
};
// Lê as tags de um <head>: title, meta name/property e link rel=canonical
function lerMetadados(html) {
  const des = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  const m = { title: (html.match(/<title>([^<]*)<\/title>/) || [])[1] };
  for (const t of html.matchAll(/<meta (name|property)="([^"]+)" content="([^"]*)">/g)) m[t[2]] = des(t[3]);
  m.canonical = (html.match(/<link rel="canonical" href="([^"]+)">/) || [])[1];
  if (m.title) m.title = des(m.title);
  return m;
}
regra('metadados', c => {
  const erros = [];
  const html = c.ler('index.html');
  const bloco = html.match(/<!-- metadados:inicio -->([\s\S]*?)<!-- metadados:fim -->/);
  if (!bloco) return ['index.html não tem o bloco <!-- metadados:inicio/fim -->'];
  const m = lerMetadados(bloco[1]), E = ESPERADO_INICIAL;
  const deve = {
    title: E.title, description: E.description, canonical: DOMINIO + '/',
    'og:type': 'website', 'og:title': E.title, 'og:description': E.description, 'og:url': DOMINIO + '/',
    'og:image': `${DOMINIO}/${IMAGEM}`, 'og:image:width': '1200', 'og:image:height': '630', 'og:image:alt': E.alt,
    'og:site_name': 'Bíblia Aberta para Todos', 'og:locale': 'pt_BR', 'twitter:card': 'summary_large_image',
  };
  for (const [k, v] of Object.entries(deve)) if (m[k] !== v) erros.push(`index.html: ${k} = ${JSON.stringify(m[k])}, esperado ${JSON.stringify(v)}`);
  if ((m.description || '').length > 160) erros.push(`a descrição tem ${m.description.length} caracteres (máximo 160)`);
  const f = path.join(RAIZ, IMAGEM);
  if (!fs.existsSync(f)) erros.push(`${IMAGEM} não existe`);
  else {
    const b = fs.readFileSync(f);
    if (b.toString('latin1', 1, 4) !== 'PNG') erros.push(`${IMAGEM} não é PNG`);
    else {
      const w = b.readUInt32BE(16), h = b.readUInt32BE(20);
      if (w !== 1200 || h !== 630) erros.push(`${IMAGEM} tem ${w}×${h}, esperado 1200×630`);
    }
    if (b.length >= 300 * 1024) erros.push(`${IMAGEM} tem ${Math.round(b.length / 1024)} KB (máximo 300 KB)`);
  }
  return erros;
});

// 002 · sitemap — robots.txt e sitemap.xml coerentes com o domínio e com os arquivos (FR-009, FR-010)
// Endereço publicado → arquivo no disco: "/" é index.html; "/ler/x/y/" é ler/x/y/index.html.
const arquivoDoEndereco = u => u === '/' ? 'index.html' : u.replace(/^\//, '') + (u.endsWith('/') ? 'index.html' : '');
regra('sitemap', c => {
  const erros = [];
  const existe = f => fs.existsSync(path.join(RAIZ, f));
  if (!existe('robots.txt')) erros.push('robots.txt não existe');
  else {
    const r = c.ler('robots.txt');
    if (!/^User-agent: \*$/m.test(r) || !/^Allow: \/$/m.test(r)) erros.push('robots.txt não permite a visita de todos');
    if (!r.includes(`Sitemap: ${DOMINIO}/sitemap.xml`)) erros.push(`robots.txt não aponta para ${DOMINIO}/sitemap.xml`);
  }
  if (!existe('404.html')) erros.push('404.html não existe');
  if (!existe('sitemap.xml')) return erros.concat('sitemap.xml não existe');
  const xml = c.ler('sitemap.xml');
  if (!xml.startsWith('<?xml') || !xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')) erros.push('sitemap.xml sem cabeçalho XML ou urlset');
  const locs = [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map(m => m[1]);
  if (!locs.length) erros.push('sitemap.xml sem endereços');
  if (new Set(locs).size !== locs.length) erros.push('sitemap.xml tem endereços repetidos');
  for (const u of locs) {
    if (!u.startsWith(DOMINIO + '/')) { erros.push(`endereço fora do domínio: ${u}`); continue; }
    if (u.includes('#')) { erros.push(`endereço com #: ${u}`); continue; }
    const f = arquivoDoEndereco(u.slice(DOMINIO.length));
    if (!existe(f)) erros.push(`${u} não corresponde a nenhum arquivo (${f})`);
  }
  return erros;
});

// 002 · paginas — os arquivos gerados no disco são iguais ao que o gerador produz hoje (FR-015, SC-008).
// Acusa páginas faltando, sobrando ou desatualizadas (data/, js/texto.js, cabeçalho ou rodapé mudaram
// e scripts/gerar-paginas.js não foi rodado). CRLF e LF contam como iguais.
function listarLer(dir = 'ler') {
  const abs = path.join(RAIZ, dir);
  if (!fs.existsSync(abs)) return [];
  return fs.readdirSync(abs, { withFileTypes: true }).flatMap(e => e.isDirectory() ? listarLer(dir + '/' + e.name) : [dir + '/' + e.name]);
}
regra('paginas', c => {
  const erros = [];
  const { gerarTudo } = require('./gerar-paginas.js');
  const esperados = gerarTudo();
  const capitulos = Object.keys(esperados).filter(f => f.startsWith('ler/')).length;
  const total = Object.values(c.livros).reduce((a, l) => a + l.n, 0);
  if (capitulos !== total) erros.push(`o gerador produz ${capitulos} páginas de capítulo, e não ${total}`);
  for (const [f, conteudo] of Object.entries(esperados)) {
    const abs = path.join(RAIZ, f);
    if (!fs.existsSync(abs)) { erros.push(`${f} não existe (rode node scripts/gerar-paginas.js)`); continue; }
    if (fs.readFileSync(abs, 'utf8').replace(/\r\n/g, '\n') !== conteudo) erros.push(`${f} está desatualizado (rode node scripts/gerar-paginas.js)`);
  }
  for (const f of listarLer()) if (!(f in esperados)) erros.push(`${f} sobrou de uma geração antiga`);
  // Páginas geradas: sem <script>, <style>, style= nem on*= (CSP)
  for (const f of [...listarLer(), '404.html']) {
    if (!fs.existsSync(path.join(RAIZ, f))) continue;
    const t = c.ler(f);
    if (/<script|<style|\sstyle\s*=|\son[a-z]+\s*=/i.test(t)) erros.push(`${f} tem script, style ou manipulador inline`);
  }
  return erros.length > 20 ? erros.slice(0, 20).concat(`… e mais ${erros.length - 20} falha(s)`) : erros;
});

// 003 · planos — cada plano cobre exatamente seus capítulos, na ordem, sem repetir, com dias
// equilibrados (SC-003, SC-008); identificadores sem dígito no fim; "Planos" no cabeçalho.
regra('planos', c => {
  const erros = [];
  const { BOOKS, PLANOS, diasDoPlano } = new Function(ler('js/texto.js') + '\n' + ler('js/planos.js') +
    ';return {BOOKS,PLANOS:typeof PLANOS!=="undefined"?PLANOS:undefined,diasDoPlano:typeof diasDoPlano!=="undefined"?diasDoPlano:undefined};')();
  if (!PLANOS || !diasDoPlano) return ['js/planos.js não define PLANOS e diasDoPlano'];
  const esperados = { 'biblia-em-um-ano': 365, 'novo-testamento': 90, 'evangelhos': 30 };
  for (const [id, d] of Object.entries(esperados)) if (!PLANOS[id] || PLANOS[id].dias !== d) erros.push(`falta o plano ${id} com ${d} dias`);
  const caps = (a, z) => { const i = BOOKS.findIndex(b => b.id === a), j = BOOKS.findIndex(b => b.id === z);
    return BOOKS.slice(i, j + 1).flatMap(b => Array.from({ length: b.n }, (_, k) => b.id + '-' + (k + 1))); };
  for (const [id, p] of Object.entries(PLANOS)) {
    if (/\d$/.test(id)) erros.push(`o identificador ${id} termina em dígito`);
    if (!p.t || !p.frase || p.frase.split(/\s+/).length > 20) erros.push(`${id}: nome ou frase ausente, ou frase com mais de 20 palavras`);
    const dias = diasDoPlano(p);
    if (dias.length !== p.dias) erros.push(`${id}: ${dias.length} dias, e não ${p.dias}`);
    if (dias.some(x => !x.length)) erros.push(`${id}: há dia sem capítulo`);
    const L = dias.map(x => x.length);
    if (Math.max(...L) - Math.min(...L) > 2) erros.push(`${id}: dias de ${Math.min(...L)} a ${Math.max(...L)} capítulos (diferença maior que 2)`);
    const todos = dias.flat(), esperado = p.trilhas.flatMap(([a, z]) => caps(a, z));
    if (new Set(todos).size !== todos.length) erros.push(`${id}: capítulo repetido`);
    if ([...esperado].sort().join() !== [...todos].sort().join()) erros.push(`${id}: não cobre exatamente os capítulos das trilhas`);
    // Cada trilha aparece na ordem da Bíblia
    for (const [a, z] of p.trilhas) { const t = caps(a, z), s = new Set(t);
      if (todos.filter(k => s.has(k)).join() !== t.join()) erros.push(`${id}: trilha ${a}–${z} fora de ordem`); }
  }
  const ano = PLANOS['biblia-em-um-ano'] && diasDoPlano(PLANOS['biblia-em-um-ano']);
  if (ano && !(ano[364] || []).includes('malaquias-4')) erros.push('A Bíblia em um ano: Malaquias 4 não está no dia 365');
  if (ano && !(ano[364] || []).includes('apocalipse-22')) erros.push('A Bíblia em um ano: Apocalipse 22 não está no dia 365');
  if (!/<a href="\/#planos" data-n="planos">Planos<\/a>/.test(ler('index.html'))) erros.push('o cabeçalho de index.html não tem o link /#planos');
  return erros;
});

// 004 · narracao — em todas as rotas, a narração de cada passo tem 1 a 2 frases e até 30 palavras
// (FR-004, SC-002). "a.C."/"d.C." não encerram frase; "!”." e "?”." contam como um fim só.
const frasesDe = t => {
  const s = String(t).replace(/\b([ad])\.C\./g, '$1C').replace(/([!?…])([”"’]*)\./g, '$1$2').trim();
  return (s.match(/[.!?…]+[”"’)]*(?=\s|$)/g) || []).length || 1;
};
regra('narracao', c => {
  const erros = [];
  for (const [id, r] of Object.entries(c.mapas.ROUTES)) r.S.forEach((s, i) => {
    const palavras = String(s[2]).trim().split(/\s+/).length, frases = frasesDe(s[2]);
    if (palavras > 30) erros.push(`${id} passo ${i + 1}: narração com ${palavras} palavras (máximo 30)`);
    if (frases > 2) erros.push(`${id} passo ${i + 1}: narração com ${frases} frases (máximo 2)`);
  });
  return erros;
});

// 004 · limites — todo lugar de toda rota fica dentro do mapa de base, depois da conversão (SC-003)
regra('limites', c => {
  const erros = [];
  for (const [id, r] of Object.entries(c.mapas.ROUTES)) {
    const B = c.mapas.BASES[r.base];
    if (!B || !(B.w > 0) || !(B.h > 0)) { erros.push(`${id}: mapa de base "${r.base}" sem largura e altura`); continue; }
    for (const [k, p] of Object.entries(r.P))
      if (!(p[1] >= 0 && p[1] <= B.w && p[2] >= 0 && p[2] <= B.h))
        erros.push(`${id}: o lugar ${k} (${p[0] || 'ponto de passagem'}) está fora do mapa ${r.base}`);
  }
  return erros;
});

// 004 · percursos — percursos e passos apontam para lugares existentes; extra com 2+ lugares;
// as rotas novas têm de 8 a 15 passos (FR-006, FR-016)
const ROTAS_NOVAS = ['mapa-elias', 'mapa-reinos', 'mapa-exilio', 'mapa-igrejas'];
regra('percursos', c => {
  const erros = [];
  for (const [id, r] of Object.entries(c.mapas.ROUTES)) {
    for (const k of r.path || []) if (!r.P[k]) erros.push(`${id}: o percurso cita o lugar inexistente ${k}`);
    if (r.extra !== undefined) {
      if (!Array.isArray(r.extra)) erros.push(`${id}: extra deve ser uma lista`);
      else r.extra.forEach((e, i) => {
        if (!e || !Array.isArray(e.ids) || e.ids.length < 2) erros.push(`${id}: o percurso extra ${i + 1} precisa de 2 ou mais lugares`);
        else for (const k of e.ids) if (!r.P[k]) erros.push(`${id}: o percurso extra ${i + 1} cita o lugar inexistente ${k}`);
        if (!e || !e.nome) erros.push(`${id}: o percurso extra ${i + 1} não tem nome para a legenda`);
      });
    }
    r.S.forEach((s, i) => { if (!r.P[s[0]]) erros.push(`${id} passo ${i + 1}: lugar inexistente ${s[0]}`); });
    if (ROTAS_NOVAS.includes(id) && (r.S.length < 8 || r.S.length > 15)) erros.push(`${id}: ${r.S.length} passos (de 8 a 15)`);
  }
  return erros;
});

// 005 · busca — o motor da busca por palavra (js/busca.js) confere com uma contagem independente feita
// direto no texto; acentos, maiúsculas, asterisco, aspas, palavras comuns, destaque fiel ao texto e
// endereço #busca-… de ida e volta (FR-003, FR-004, FR-006, FR-010, FR-011, SC-003).
regra('busca', c => {
  const erros = [];
  const B = new Function(ler('js/texto.js') + '\n' + ler('js/busca.js') + ';return {BOOKS,' +
    ['normalizarBusca', 'lerConsulta', 'versiculoAtende', 'faixasDe', 'destacar', 'hashDaBusca', 'lerHashDaBusca', 'montarPrep']
      .map(n => `${n}:typeof ${n}!=="undefined"?${n}:undefined`).join(',') + '};')();
  const faltam = Object.keys(B).filter(k => !B[k]);
  if (faltam.length) return ['js/busca.js não define: ' + faltam.join(', ')];
  const prep = B.montarPrep(B.BOOKS.map(b => c.lerLivro(b.id)));
  if (prep.vs.length !== 31105) erros.push(`o texto preparado tem ${prep.vs.length} versículos, e não 31.105`);
  const vsErr = prep.vs.find(v => v.s.length !== v.t.length);
  if (vsErr) erros.push(`${vsErr.b} ${vsErr.c}:${vsErr.n}: texto comparável com comprimento diferente do original`);
  const buscar = q => { const k = B.lerConsulta(q); return k.valida ? prep.vs.filter(v => B.versiculoAtende(v.s, k)) : null; };
  const ref = v => `${v.b}-${v.c}.${v.n}`;
  // (1) Contagem independente: sem acento por outro caminho (NFD) e limite de palavra ASCII (\b)
  const simples = t => t.replace(/⟦\d+⟧/g, ' ').replace(/[⟨⟩¶]/g, ' ').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const TEXTO = prep.vs.map(v => simples(v.t));
  for (const w of ['misericórdia', 'amor', 'luz', 'pastor', 'graça', 'fé', 'jerusalém', 'senhor', 'paz', 'coração']) {
    const re = new RegExp('\\b' + simples(w) + '\\b'), esperado = TEXTO.filter(t => re.test(t)).length, r = buscar(w);
    if (!r) erros.push(`"${w}" foi recusado`);
    else if (!esperado || r.length !== esperado) erros.push(`"${w}": ${r.length} versículos, a contagem direta dá ${esperado}`);
  }
  // (2) Acento, maiúsculas e asterisco
  const n = q => (buscar(q) || []).length;
  if (!(n('misericordia') === n('misericórdia') && n('MISERICÓRDIA') === n('misericórdia'))) erros.push('acento ou maiúsculas mudam o resultado de "misericórdia"');
  if (!(n('amor*') > n('amor'))) erros.push('"amor*" não traz mais versículos que "amor"');
  // (3) Expressão entre aspas: na ordem, atravessando as marcas de versalete
  const exp = buscar('“o Senhor é o meu pastor”') || [];
  if (!exp.some(v => ref(v) === 'salmos-23.1')) erros.push('a expressão “o Senhor é o meu pastor” não acha Salmos 23:1');
  if (exp.some(v => !/\bo senhor e o meu pastor\b/.test(simples(v.t).replace(/[^a-z0-9]+/g, ' ')))) erros.push('a expressão entre aspas trouxe versículo sem a expressão');
  // (4) Palavras comuns ignoradas fora das aspas
  const pv = buscar('pão da vida') || [];
  if (pv.length !== n('pão vida') || !pv.some(v => ref(v) === 'joao-6.35')) erros.push('"pão da vida" difere de "pão vida" ou não acha João 6:35');
  // (5) Destaque: tirando as marcas, o texto é o original; nenhuma marca dentro de ⟨⟩, ¶ ou ⟦n⟧
  for (const q of ['senhor', '“o Senhor é o meu pastor”', 'amor*']) {
    const k = B.lerConsulta(q);
    for (const v of prep.vs.filter(x => B.versiculoAtende(x.s, k))) {
      const fx = B.faixasDe(v.s, k), d = B.destacar(v.t, fx);
      if (!fx.length) { erros.push(`${q}: ${ref(v)} atende à busca, mas não tem trecho a destacar`); break; }
      if (d.replace(/[\uE000\uE001]/g, '') !== v.t) { erros.push(`${q}: o destaque alterou ${ref(v)}`); break; }
      if (/[⟨⟩¶⟦⟧\d]\uE001|\uE000[⟨⟩¶⟦⟧]|\uE000[^\uE001]*[⟨⟩¶⟦][^\uE001]*\uE001/.test(d)) { erros.push(`${q}: marca de destaque mal colocada em ${ref(v)}`); break; }
    }
  }
  // (6) Termos recusados e palavras com acento que não são comuns
  for (const q of ['de', 'o que', 'a', '  ']) if (B.lerConsulta(q).valida) erros.push(`"${q}" deveria pedir um termo mais específico`);
  for (const q of ['"o que"', 'fé', 'Jó']) if (!B.lerConsulta(q).valida) erros.push(`"${q}" foi recusado`);
  for (const [q, w] of [['pôr do sol', 'por'], ['dá', 'da'], ['é bom', 'e'], ['dê', 'de']])
    if (!B.lerConsulta(q).palavras.includes(w)) erros.push(`"${q}": "${w}" foi tratado como palavra comum`);
  // (7) Endereço de ida e volta
  for (const [t, f] of [['amor', 'toda'], ['pão da vida', 'nt'], ['a~b + "c"', 'joao'], ['100% fé', 'at'], ['1 João', '1-joao']]) {
    const h = B.hashDaBusca(t, f), r = B.lerHashDaBusca(h);
    if (!h.startsWith('#busca-') || r.termo !== t || r.filtro !== f) erros.push(`endereço "${h}" volta como "${r.termo}" / ${r.filtro}`);
  }
  const r2 = B.lerHashDaBusca('#busca-pão%20da%20vida~xyz');
  if (r2.termo !== 'pão da vida' || r2.filtro !== 'toda') erros.push('endereço digitado à mão (%20, filtro desconhecido) mal lido');
  return erros;
});

// 006 · acessibilidade — páginas estáticas (index, 404, /ler/), modelos de HTML em js/*.js e dados do
// atlas e das rotas (FR-001 a FR-003, FR-007, FR-009, FR-012, FR-014, FR-017; research R9).
const ARIA_OK = new Set(['aria-label', 'aria-labelledby', 'aria-describedby', 'aria-hidden', 'aria-live', 'aria-modal', 'aria-current',
  'aria-pressed', 'aria-expanded', 'aria-controls', 'aria-atomic', 'aria-disabled', 'aria-roledescription']);
const ROLE_OK = new Set(['search', 'dialog', 'alertdialog', 'status', 'alert', 'img', 'group', 'region', 'list', 'listitem']);
const semTags = s => s.replace(/<[^>]*>/g, '').replace(/&[a-z#0-9]+;/gi, 'x').trim();
function conferirMarcacao(nome, t, erros) {
  for (const m of t.matchAll(/<img\b[^>]*>/g)) if (!/\salt=/.test(m[0])) erros.push(`${nome}: imagem sem alt: ${m[0].slice(0, 60)}`);
  for (const tag of ['a', 'button']) for (const m of t.matchAll(new RegExp(`<${tag}\b([^>]*)>([\s\S]*?)</${tag}>`, 'g')))
    if (!semTags(m[2]) && !/aria-label=/.test(m[1])) erros.push(`${nome}: <${tag}> sem nome: ${m[0].slice(0, 70)}`);
  for (const m of t.matchAll(/tabindex="?(\d+)/g)) if (+m[1] > 0) erros.push(`${nome}: tabindex positivo (${m[1]})`);
  for (const m of t.matchAll(/\s(aria-[a-z]+)=/g)) if (!ARIA_OK.has(m[1])) erros.push(`${nome}: atributo ${m[1]} fora da lista permitida`);
  for (const m of t.matchAll(/\srole="([a-z]+)"/g)) if (!ROLE_OK.has(m[1])) erros.push(`${nome}: role="${m[1]}" fora da lista permitida`);
}
regra('acessibilidade', c => {
  const erros = [];
  const conta = (t, re) => (t.match(re) || []).length;
  const paginas = ['index.html', '404.html', ...listarLer()];
  // Nas páginas, o mesmo problema é agrupado: "<problema> (N páginas, ex.: <arquivo>)"
  const grupos = new Map();
  const anota = (f, msg) => { const g = grupos.get(msg) || { n: 0, ex: f }; g.n++; grupos.set(msg, g); };
  for (const f of paginas) {
    if (!fs.existsSync(path.join(RAIZ, f))) continue;
    const t = c.ler(f), corpo = t.slice(t.indexOf('<body'));
    const pular = corpo.match(/<a\b[^>]*>[\s\S]*?<\/a>/);
    if (!pular || !/href="#conteudo"/.test(pular[0]) || semTags(pular[0]) !== 'Pular para o conteúdo') anota(f, 'o primeiro link não é "Pular para o conteúdo" (#conteudo)');
    if (conta(corpo, /<main\b/g) !== 1 || !/<main\b[^>]*id="conteudo"/.test(corpo)) anota(f, 'falta um único <main id="conteudo">');
    for (const [re, n] of [[/<header\b/g, 'header'], [/<footer\b/g, 'footer'], [/role="search"/g, 'role="search"']]) if (conta(corpo, re) !== 1) anota(f, `${n} deveria aparecer uma vez`);
    if (conta(corpo, /<nav\b/g) !== 1 || !/<nav\b[^>]*aria-label=/.test(corpo)) anota(f, 'falta uma navegação principal com nome');
    if (f !== 'index.html' && conta(corpo, /<h1\b/g) !== 1) anota(f, 'deveria ter exatamente um <h1>');
    // 007: a pesquisa abre a tela #ver-…; o painel lateral não volta
    if (f === 'index.html' && /id="drawer"/.test(corpo)) anota(f, 'não deveria ter o painel lateral (id="drawer"); a pesquisa abre a tela #ver-…');
    const locais = [];conferirMarcacao(f, corpo, locais);locais.forEach(m => anota(f, m.replace(f + ': ', '')));
    if (f.startsWith('ler/')) for (const m of corpo.matchAll(/<li id="n(\d+)">([\s\S]*?)<\/li>/g)) {
      if (!m[2].includes(`href="#fr${m[1]}"`)) anota(f, 'nota sem volta ao versículo (#fr<i>)');
      if (!corpo.includes(`id="fr${m[1]}"`)) anota(f, 'número de nota sem id="fr<i>"');
    }
  }
  for (const [msg, g] of grupos) erros.push(`${msg} (${g.n} ocorrência${g.n > 1 ? "s" : ""}, ex.: ${g.ex})`);
  for (const f of fs.readdirSync(path.join(RAIZ, 'js')).filter(f => f.endsWith('.js'))) conferirMarcacao('js/' + f, c.ler('js/' + f), erros);
  // Atlas descrito (R8) e rotas completas para a versão em texto (R7)
  for (const [id, A] of Object.entries(c.mapas.ATLAS)) {
    if (!A.desc || frasesDe(A.desc) > 2) erros.push(`${id}: falta desc com 1 ou 2 frases`);
    if (!Array.isArray(A.itens) || A.itens.length < 5) erros.push(`${id}: itens precisa listar pelo menos 5 reinos, povos ou cidades`);
  }
  for (const [id, R] of Object.entries(c.mapas.ROUTES)) {
    if (!R.t || !R.intro) erros.push(`${id}: falta título ou introdução`);
    R.S.forEach((s, i) => { if (!(R.P[s[0]] && R.P[s[0]][0] && s[1] && s[2] && s[3])) erros.push(`${id}: passo ${i + 1} incompleto para a versão em texto`); });
  }
  return erros.length > 40 ? erros.slice(0, 40).concat(`… e mais ${erros.length - 40} falha(s)`) : erros;
});

// 007 · referencias — leitura da pesquisa por várias referências (js/referencias.js) e o endereço #ver-…
// de ida e volta (FR-001 a FR-003, FR-007, FR-012, FR-013, FR-018; SC-002; research R2, R4, R9).
regra('referencias', c => {
  if (!fs.existsSync(path.join(RAIZ, 'js/referencias.js'))) return ['js/referencias.js não existe'];
  const nomes = ['findBook', 'sugerirLivro', 'lerPesquisa', 'hashDeVer', 'lerHashDeVer', 'textoDaPesquisa', 'falarRef'];
  const R = new Function(ler('js/texto.js') + '\n' + ler('js/referencias.js') + ';return {' +
    nomes.map(n => `${n}:typeof ${n}!=="undefined"?${n}:undefined`).join(',') + '};')();
  const faltam = nomes.filter(k => !R[k]);
  if (faltam.length) return ['js/referencias.js não define: ' + faltam.join(', ')];
  const erros = [];
  const hash = q => R.hashDeVer(R.lerPesquisa(q).partes);
  // contracts/interface.md "Entrada" e os casos da spec
  const casos = [
    ['Jo 3:16', 'joao-3.16'],
    ['João 2,6-10; Marcos 5,2-8', 'joao-2.6-10;marcos-5.2-8'],
    ['Jo 2:6-10 e Mc 5:2-8', 'joao-2.6-10;marcos-5.2-8'],
    ['Jo 2.6-10; Mc 5.2-8', 'joao-2.6-10;marcos-5.2-8'],
    ['Jo 3:16; 5:24', 'joao-3.16;joao-5.24'],
    ['Jo 3:16; 18', 'joao-3.16;joao-3.18'],
    ['Jo 3:16; 18-20', 'joao-3.16;joao-3.18-20'],
    ['Sl 23; 91', 'salmos-23;salmos-91'],
    ['Salmos; 23', 'salmos;salmos-23'],
    ['Judas 3', 'judas-1.3'], ['Fm 4-6', 'filemom-1.4-6'], ['Jd 1:3', 'judas-1.3'],
    ['Atos', 'atos'],
    ['Jó 1:1; Jo 1:1', 'jo-1.1;joao-1.1'],
    ['1 Coríntios 13:4-7', '1-corintios-13.4-7'],
    ['Jo 3:16 ;; Rm 8:28', 'joao-3.16;romanos-8.28'],
    ['Jo 3:16; e Rm 8:28', 'joao-3.16;romanos-8.28'],
    ['Jo 3:16;', 'joao-3.16'],
    ['Jo 3:16; Jo 3:16', 'joao-3.16;joao-3.16'],
    ['Jo 3:18-16', 'joao-3.18'],
    ['Jo 3:99', 'joao-3.99'],
    ['Jo 3:16; Xyz 4:1; Rm 8:28', 'joao-3.16;!Xyz%204%3A1;romanos-8.28'],
  ];
  for (const [q, h] of casos) { const r = hash(q); if (r !== '#ver-' + h) erros.push(`"${q}" deu ${r}, esperado #ver-${h}`); }
  // mensagens de erro e sugestão
  const erro = (q, i) => R.lerPesquisa(q).partes[i] || {};
  const msgs = [
    ['Jo 30', 0, 'João tem 21 capítulos. Tente um número de 1 a 21.'],
    ['3:16; Rm 8:28', 0, 'Comece pelo nome do livro, como Jo 3:16.'],
    ['Jo 3:16-4:2', 0, 'Use um trecho por capítulo, como Jo 3:16-36; 4:1-2.'],
    ['Jo 3:16; amor', 1, 'Não encontrei o livro “amor”.'],
    ['Jo 3:16; Xyz 4:1', 1, 'Não encontrei o livro “Xyz”.'],
  ];
  for (const [q, i, m] of msgs) { const p = erro(q, i); if (p.tipo !== 'erro' || p.msg !== m) erros.push(`"${q}", parte ${i + 1}: esperado o erro "${m}", veio ${JSON.stringify(p)}`); }
  if (erro('Romanus 8:28; Jo 3:16', 0).sugestao !== 'romanos') erros.push('"Romanus 8:28" deveria sugerir Romanos');
  if (erro('Jo 3:16; amor', 1).texto !== 'amor') erros.push('a parte com erro deveria guardar o texto original');
  // sem referência: busca por palavra (FR-012)
  for (const q of ['amor', 'pão da vida', 'pão e vinho', '"o que"']) if (R.lerPesquisa(q).temReferencia) erros.push(`"${q}" não deveria contar como referência`);
  if (!R.lerPesquisa('Jo 3:16; amor').temReferencia) erros.push('"Jo 3:16; amor" tem uma referência');
  // limite de 20 (FR-007)
  const muitos = R.lerPesquisa(Array.from({ length: 25 }, (_, i) => 'Sl ' + (i + 1)).join('; '));
  if (muitos.partes.length !== 20 || muitos.cortadas !== 5) erros.push(`25 trechos: esperado 20 e 5 cortados, veio ${muitos.partes.length} e ${muitos.cortadas}`);
  // texto da pesquisa (campo e título)
  const textos = [['Jo 2,6-10; Mc 5,2-8', 'João 2:6-10; Marcos 5:2-8'], ['Sl 23; Atos', 'Salmos 23; Atos'], ['Jo 3:16; Xyz 4:1; Rm 8:28', 'João 3:16; Xyz 4:1; Romanos 8:28']];
  for (const [q, t] of textos) { const r = R.textoDaPesquisa(R.lerPesquisa(q).partes); if (r !== t) erros.push(`texto de "${q}": "${r}", esperado "${t}"`); }
  // endereço de ida e volta (FR-010, SC-003)
  for (const [q] of casos.concat([['Jo 30; 1 Sm 3:4-10; Jo 3:16-4:2; Atos']])) {
    const p = R.lerPesquisa(q).partes, h = R.hashDeVer(p), volta = R.lerHashDeVer(h);
    if (R.hashDeVer(volta) !== h || JSON.stringify(volta) !== JSON.stringify(p)) erros.push(`endereço de "${q}" não faz ida e volta: ${h}`);
  }
  for (const h of ['#ver-xyz', '#ver-', '#ver-joao-99', '#ver-joao-3.x']) { const p = R.lerHashDeVer(h); if (!p.length || p.some(x => !x.tipo)) erros.push(`${h} deveria dar uma parte com erro, nunca uma tela vazia`); }
  // 008: referência falada, para o sintetizador não ler "18:24" como horas
  const falas = [['Gênesis 18:24', 'Gênesis 18, versículo 24'], ['João 2:6-10; Marcos 5:2-8', 'João 2, versículos 6 a 10; Marcos 5, versículos 2 a 8'],
    ['Salmos 23', 'Salmos 23'], ['2 trechos', '2 trechos'], ['1 Coríntios 13:4-7', '1 Coríntios 13, versículos 4 a 7']];
  for (const [a, b] of falas) { const r = R.falarRef(a); if (r !== b) erros.push(`falarRef("${a}") deu "${r}", esperado "${b}"`); }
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
