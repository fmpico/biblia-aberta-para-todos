// Bíblia Aberta para Todos — busca por palavra em todo o texto (feature 005)
// Script clássico, carregado depois de planos.js. As funções puras (normalizar, ler o termo, buscar, destacar,
// endereço) não usam a página e são conferidas pela regra `busca` de scripts/verificar.js.

// ---- Normalização: cópia comparável do MESMO comprimento do texto (research R3) ----------------
// Cada caractere vira a letra base minúscula sem acento; ⟨ ⟩ ¶, a nota ⟦n⟧ inteira, hífen e apóstrofo viram espaço.
// Assim a posição de um achado na cópia vale também no texto original, que nunca é alterado.
const NORM_CACHE={};
function normalizarBusca(t){
  t=String(t);let out='',nota=false;
  for(let i=0;i<t.length;i++){
    const ch=t[i];
    if(ch=='⟦'){nota=true;out+=' ';continue}
    if(nota){if(ch=='⟧')nota=false;out+=' ';continue}
    if(ch=='⟨'||ch=='⟩'||ch=='¶'||ch=='-'||ch=='‑'||ch=="'"||ch=='’'){out+=' ';continue}
    let b=NORM_CACHE[ch];
    if(b===undefined){b=ch.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();if(b.length!=1)b=b.length?b[0]:' ';NORM_CACHE[ch]=b}
    out+=b;
  }
  return out;
}

// ---- Termo digitado (research R4; data-model.md "Termo") ---------------------------------------
// Palavras comuns: ignoradas entre as palavras soltas, mantidas entre aspas. A comparação usa a palavra
// como foi digitada (minúscula, com acento): "pôr", "dá", "dê" e "é" não se confundem com "por", "da", "de" e "e".
const COMUNS=new Set('a o as os um uma uns umas de da do das dos em na no nas nos por pela pelo pelas pelos para com sem e ou que se ao aos à às num numa mas nem como me te lhe'.split(' '));
const LETRA='\\p{L}\\p{N}';
const palavrasDe=s=>normalizarBusca(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const escRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function lerConsulta(bruto){
  bruto=String(bruto??'').trim();
  const palavras=[],prefixos=new Set(),expressoes=[];
  const resto=bruto.replace(/["“”„]([^"“”„]*)(?:["“”„]|$)/g,(_,e)=>{const ws=palavrasDe(e);if(ws.length)expressoes.push(ws);return ' '});
  for(const tok of resto.split(/\s+/)){
    const pref=/\*$/.test(tok),limpo=tok.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,'');
    if(!limpo||(COMUNS.has(limpo)&&!pref))continue;
    const ws=palavrasDe(limpo);
    if(ws.length>1)expressoes.push(ws);              // "disse-lhe": as partes juntas, na ordem
    else if(ws.length&&!palavras.includes(ws[0])){palavras.push(ws[0]);if(pref)prefixos.add(ws[0])}
  }
  const valida=(palavras.length+expressoes.length)>0&&[...palavras,...expressoes.flat()].some(w=>w.length>=2);
  // Uma expressão regular por palavra ou expressão; o grupo 1 é o caractere antes (limite de palavra)
  const fim=`(?![${LETRA}])`;
  const fontes=[...palavras.map(w=>escRe(w)+(prefixos.has(w)?'':fim)),...expressoes.map(ws=>ws.map(escRe).join(`[^${LETRA}]+`)+fim)]
    .map(c=>`(^|[^${LETRA}])(${c})`);
  return {bruto,palavras,prefixos,expressoes,valida,res:fontes.map(f=>new RegExp(f,'u')),resG:fontes.map(f=>new RegExp(f,'gu'))};
}
const versiculoAtende=(s,k)=>k.res.every(r=>r.test(s));
// Faixas [início, fim) a destacar, em ordem e sem sobreposição
function faixasDe(s,k){
  const fx=[];
  for(const r of k.resG){r.lastIndex=0;let m;
    while((m=r.exec(s))){const a=m.index+m[1].length;fx.push([a,a+m[2].length]);if(!m[0].length)r.lastIndex++}}
  fx.sort((x,y)=>x[0]-y[0]);
  const out=[];for(const f of fx){const u=out[out.length-1];if(u&&f[0]<=u[1])u[1]=Math.max(u[1],f[1]);else out.push([...f])}
  return out;
}
// Insere U+E000 / U+E001 em volta das faixas, sem envolver ⟨ ⟩ ¶ nem ⟦n⟧ (o destaque não cruza versaletes nem notas)
function destacar(t,faixas){
  const esp=new Uint8Array(t.length);
  for(let i=0,nota=false;i<t.length;i++){const ch=t[i];if(ch=='⟦')nota=true;esp[i]=nota||ch=='⟨'||ch=='⟩'||ch=='¶'?1:0;if(ch=='⟧')nota=false}
  let out='',p=0;
  for(const [a,b] of faixas)for(let i=a;i<b;){
    while(i<b&&esp[i])i++;if(i>=b)break;
    let j=i;while(j<b&&!esp[j])j++;
    out+=t.slice(p,i)+'\uE000'+t.slice(i,j)+'\uE001';p=i=j;
  }
  return out+t.slice(p);
}

// ---- Endereço #busca-<termo>[~<filtro>] (research R5) ------------------------------------------
const hashDaBusca=(termo,filtro)=>'#busca-'+encodeURIComponent(termo).replace(/%20/g,'+').replace(/~/g,'%7E')+(filtro&&filtro!='toda'?'~'+filtro:'');
function lerHashDaBusca(h){
  h=String(h).replace(/^#/,'').replace(/^busca-/,'');
  const i=h.indexOf('~'),cru=i<0?h:h.slice(0,i),f=i<0?'':h.slice(i+1);
  const dec=x=>{try{return decodeURIComponent(x)}catch(e){return x}};
  const termo=dec(cru.replace(/\+/g,' ')),fd=dec(f);
  return {termo,filtro:fd=='at'||fd=='nt'||BY[fd]?fd:'toda'};
}

// ---- Texto preparado (data-model.md "Texto preparado") -----------------------------------------
function prepLivro(i,d,vs){d.ch.forEach((ch,ci)=>{for(const [n,t] of ch.v)vs.push({i,b:BOOKS[i].id,c:ci+1,n,t,s:normalizarBusca(t)})})}
function montarPrep(dados){const vs=[];dados.forEach((d,i)=>prepLivro(i,d,vs));return {livros:BOOKS.map(b=>({id:b.id,at:b.t=='AT'})),vs}}

// ---- Tela #busca-… (contracts/interface.md, "Tela de resultados") ------------------------------
// O texto completo é baixado só na primeira busca por palavra, com a função de leitura (o que já está
// no cache é reaproveitado), até 6 livros ao mesmo tempo; depois a busca roda na memória.
let PREP=null,prepando=null,ULTIMA=null,focoFiltro=null;
const POR_PAGINA=50;
function prepararTexto(progresso){
  if(PREP)return Promise.resolve(PREP);
  return prepando??=(async()=>{
    const dados=new Array(BOOKS.length);let prox=0,prontos=0;
    const trab=async()=>{while(prox<BOOKS.length){const j=prox++;dados[j]=await loadBook(BOOKS[j]);progresso(++prontos)}};
    try{await Promise.all(Array.from({length:6},trab))}catch(e){prepando=null;throw e}
    const vs=[];
    for(let i=0;i<BOOKS.length;i++){prepLivro(i,dados[i],vs);if(i%8==7)await new Promise(r=>setTimeout(r))}
    return PREP={livros:BOOKS.map(b=>({id:b.id,at:b.t=='AT'})),vs};
  })();
}
// Resultado do termo (data-model.md "Resultado"), guardado para trocar o filtro sem buscar de novo
function resultado(termo,k){
  if(ULTIMA&&ULTIMA.termo===termo)return ULTIMA;
  const itens=[],porLivro={};let totalAT=0,totalNT=0;
  PREP.vs.forEach((v,i)=>{if(versiculoAtende(v.s,k)){itens.push(i);porLivro[v.b]=(porLivro[v.b]||0)+1;if(PREP.livros[v.i].at)totalAT++;else totalNT++}});
  return ULTIMA={termo,k,itens,porLivro,totalAT,totalNT};
}
// O termo entre aspas no título; se o leitor já usou aspas, elas não são repetidas
const entreAspas=q=>/^["“„]/.test(q)?q:`“${q}”`;
const nVers=n=>n==1?'1 versículo':n.toLocaleString('pt-BR')+' versículos';
const DICA='<p class="small bdica">Dica: use aspas para achar uma expressão exata, como “pão da vida”, e o asterisco para achar o começo de uma palavra, como <b>amor*</b> (amor, amoroso, amores).</p>';
function itemBusca(i,k){
  const v=PREP.vs[i],html=vtext(destacar(v.t,faixasDe(v.s,k)),false).replace(/\uE000/g,'<mark>').replace(/\uE001/g,'</mark>');
  return `<li><a class="bref" href="#${v.b}-${v.c}.${v.n}">${esc(BY[v.b].name)} ${v.c}:${v.n}</a><p class="v">${html}</p></li>`;
}
async function telaBusca(){
  const t=ticket,{termo,filtro}=lerHashDaBusca(location.hash),k=lerConsulta(termo),q=termo.trim();
  const topo=`<div class="crumb"><a href="#sumario">← Todos os livros</a></div><h1 class="bt" tabindex="-1">Busca: ${esc(entreAspas(q))}</h1>`;
  // Foco: no título ao abrir; depois de escolher um filtro, no botão escolhido (depois do scrollTo do roteador)
  const focar=()=>{const f=focoFiltro&&view.querySelector(`[data-id="${focoFiltro}"]`);focoFiltro=null;
    if(f)setTimeout(()=>f.focus());else view.querySelector('h1').focus()};
  if(!k.valida){view.innerHTML=topo+`<div class="err">Use uma palavra mais específica. Palavras como “de” e “que” são ignoradas, a não ser entre aspas.</div>${DICA}`;anunciar('Use uma palavra mais específica.');return focar()}
  if(!PREP){
    view.innerHTML=topo+`<p class="bstatus" role="status">Preparando o texto da Bíblia…</p><progress class="bprog" max="${BOOKS.length}" value="0" aria-label="Livros preparados"></progress> <span class="small bconta">0 de ${BOOKS.length} livros</span>`;
    focar();
    try{await prepararTexto(n=>{if(t!=ticket)return;const p=view.querySelector('.bprog'),c=view.querySelector('.bconta');if(p)p.value=n;if(c)c.textContent=`${n} de ${BOOKS.length} livros`})}
    catch(e){if(t==ticket){view.innerHTML=topo+`<div class="err" role="alert">Não foi possível carregar o texto da Bíblia. Verifique a conexão e tente de novo.<br><button class="btn main bretry">Tentar de novo</button></div>`;
      view.querySelector('.bretry').addEventListener('click',telaBusca)}return}
    if(t!=ticket)return;
  }
  const R=resultado(termo,k);
  const lista=R.itens.filter(i=>{const v=PREP.vs[i];return filtro=='toda'||(filtro=='at'?PREP.livros[v.i].at:filtro=='nt'?!PREP.livros[v.i].at:v.b==filtro)});
  if(!R.itens.length){
    const m=q.match(/^(.+?)\s*(\d+)?(?:\s*[:.,]\s*(\d+)(?:\s*-\s*(\d+))?)?$/),s=m&&sugerirLivro(m[1]),corr=s&&s.name+q.slice(m[1].length);
    view.innerHTML=topo+`<div class="err bvazio">Nenhum versículo tem ${esc(entreAspas(q))}. Confira a grafia, use menos palavras ou tente outra forma da palavra (por exemplo, “amou” em vez de “amar”).${/\d/.test(q)?' Para ir a um versículo, use formatos como <b>João 3:16</b> ou <b>Sl 23</b>.':''}${s?`<br><button class="sug" data-q="${esc(corr)}">Você quis dizer ${esc(s.name)}?</button>`:''}</div>${DICA}`;
    const b=view.querySelector('.sug');if(b)b.addEventListener('click',()=>{document.getElementById('q').value=b.dataset.q;search(b.dataset.q)});
    anunciar(`Nenhum versículo tem ${entreAspas(q)}.`);return focar();
  }
  const nome=filtro=='at'?'no Antigo Testamento':filtro=='nt'?'no Novo Testamento':filtro!='toda'?'em '+BY[filtro].name:'';
  // Filtro (data-model.md "Filtro"): Testamento e, abaixo, a contagem por livro do Testamento escolhido.
  // Tocar de novo no livro escolhido volta ao Testamento dele.
  const bot=(id,alvo,txt,n,on)=>`<button type="button" class="bfil" data-id="${id}" data-f="${alvo}" aria-pressed="${on}"${n||on?'':' disabled'}>${txt} <span class="bn">${n.toLocaleString('pt-BR')}</span></button>`;
  const test=filtro=='toda'?null:filtro=='at'||filtro=='nt'?filtro:(BY[filtro].t=='AT'?'at':'nt');
  const livros=BOOKS.filter(b=>R.porLivro[b.id]&&(!test||(b.t=='AT')==(test=='at')));
  const filtros=`<div class="bfiltro" role="group" aria-label="Onde mostrar os resultados">
    ${bot('toda','toda','Toda a Bíblia',R.itens.length,filtro=='toda')}${bot('at','at','Antigo Testamento',R.totalAT,filtro=='at')}${bot('nt','nt','Novo Testamento',R.totalNT,filtro=='nt')}</div>
  <details class="bpor"${BY[filtro]||BY[focoFiltro]?' open':''}><summary>Ver por livro (${livros.length})</summary>
  <div class="blivros" role="group" aria-label="Resultados por livro${test?(test=='at'?' do Antigo Testamento':' do Novo Testamento'):''}">
    ${livros.map(b=>bot(b.id,filtro==b.id?test:b.id,esc(b.name),R.porLivro[b.id],filtro==b.id)).join('')}</div></details>`;
  view.innerHTML=topo+`<p class="bstatus">${nVers(lista.length)} encontrado${lista.length==1?'':'s'}${nome?' '+esc(nome):''}.</p>${filtros}
  <ol class="bres">${lista.slice(0,POR_PAGINA).map(i=>itemBusca(i,R.k)).join('')}</ol>
  <p class="bmais"></p>${DICA}`;
  // Trocar o filtro muda só o endereço; o resultado guardado é filtrado de novo, sem buscar nem baixar nada
  view.querySelectorAll('.bfil').forEach(b=>b.addEventListener('click',()=>{const h=hashDaBusca(termo,b.dataset.f);
    if(location.hash!=h){focoFiltro=b.dataset.id;location.hash=h}}));
  let mostrados=Math.min(POR_PAGINA,lista.length);
  const mais=view.querySelector('.bmais'),ol=view.querySelector('.bres');
  const botaoMais=()=>{const r=lista.length-mostrados;mais.innerHTML=r>0?`<button class="btn">Mostrar mais (restam ${r.toLocaleString('pt-BR')})</button>`:''};
  botaoMais();
  mais.addEventListener('click',e=>{if(!e.target.closest('button'))return;
    const ini=mostrados;mostrados=Math.min(mostrados+POR_PAGINA,lista.length);
    ol.insertAdjacentHTML('beforeend',lista.slice(ini,mostrados).map(i=>itemBusca(i,R.k)).join(''));
    botaoMais();ol.children[ini].querySelector('a').focus()});
  anunciar(view.querySelector('.bstatus').textContent);focar();
}
// Título da aba (contracts/interface.md, "Endereços")
const tituloBusca=()=>entreAspas(lerHashDaBusca(location.hash).termo.trim())+' · Busca';
// #<livro>-<cap>.<v>: o capítulo abre com o versículo em evidência (research R6)
async function lerVersiculo(b,c,n){
  const t=ticket+1;await read(b,c);if(t!=ticket)return;
  const el=document.getElementById('v'+n);if(!el)return;
  el.classList.add('vfoco');el.setAttribute('tabindex','-1');el.scrollIntoView({block:'center'});el.focus({preventScroll:true});
}
