// Bíblia Aberta para Todos — livros, leitura, pesquisa, progresso e rotas da página (#hash)
// Scripts clássicos (sem módulos e sem build): as constantes ficam no escopo global e os arquivos são carregados em ordem pelo index.html.

const RAW="AT:Gênesis|Gn|50;Êxodo|Êx|40;Levítico|Lv|27;Números|Nm|36;Deuteronômio|Dt|34;Josué|Js|24;Juízes|Jz|21;Rute|Rt|4;1 Samuel|1Sm|31;2 Samuel|2Sm|24;1 Reis|1Rs|22;2 Reis|2Rs|25;1 Crônicas|1Cr|29;2 Crônicas|2Cr|36;Esdras|Ed|10;Neemias|Ne|13;Ester|Et|10;Jó|Jó|42;Salmos|Sl|150;Provérbios|Pv|31;Eclesiastes|Ec|12;Cântico dos Cânticos|Ct|8;Isaías|Is|66;Jeremias|Jr|52;Lamentações|Lm|5;Ezequiel|Ez|48;Daniel|Dn|12;Oseias|Os|14;Joel|Jl|3;Amós|Am|9;Obadias|Ob|1;Jonas|Jn|4;Miqueias|Mq|7;Naum|Na|3;Habacuque|Hc|3;Sofonias|Sf|3;Ageu|Ag|2;Zacarias|Zc|14;Malaquias|Ml|4#NT:Mateus|Mt|28;Marcos|Mc|16;Lucas|Lc|24;João|Jo|21;Atos|At|28;Romanos|Rm|16;1 Coríntios|1Co|16;2 Coríntios|2Co|13;Gálatas|Gl|6;Efésios|Ef|6;Filipenses|Fp|4;Colossenses|Cl|4;1 Tessalonicenses|1Ts|5;2 Tessalonicenses|2Ts|3;1 Timóteo|1Tm|6;2 Timóteo|2Tm|4;Tito|Tt|3;Filemom|Fm|1;Hebreus|Hb|13;Tiago|Tg|5;1 Pedro|1Pe|5;2 Pedro|2Pe|3;1 João|1Jo|5;2 João|2Jo|1;3 João|3Jo|1;Judas|Jd|1;Apocalipse|Ap|22";
const strip=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'');
const key=s=>strip(s).toLowerCase().replace(/[^a-z0-9]/g,'');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BOOKS=[];
RAW.split('#').forEach(part=>{const[t,list]=part.split(':');list.split(';').forEach(x=>{const[name,ab,n]=x.split('|');BOOKS.push({id:key(name).replace(/^(\d)/,'$1-'),name,ab,n:+n,t})})});
const BY=Object.fromEntries(BOOKS.map(b=>[b.id,b]));
const TOTAL=BOOKS.reduce((a,b)=>a+b.n,0);
// índice de nomes: com acento primeiro (distingue Jó de Jo/João), depois sem acento
const EXACT={},LOOSE={};
BOOKS.forEach(b=>{const lc=s=>s.toLowerCase().replace(/\s/g,'');EXACT[lc(b.name)]=EXACT[lc(b.ab)]=b;LOOSE[key(b.name)]??=b;LOOSE[key(b.ab)]??=b});
Object.assign(LOOSE,{cantares:BY.canticodoscanticos,canticos:BY.canticodoscanticos,jo:BY.joao});

// Texto: um arquivo data/<livro>.json por livro, carregado quando necessário
const CACHE={};
function loadBook(b){return CACHE[b.id]??=fetch('data/'+b.id+'.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).catch(e=>{delete CACHE[b.id];throw e})}
async function chapter(b,c){const d=await loadBook(b);return d.ch[c-1]}
// Monta o texto: ⟨Senhor⟩ em versaletes, ⟦i⟧ = nota i, ¶ = quebra de parágrafo
function vtext(t,withNotes){
  return esc(t).replace(/⟨/g,'<span class="nd">').replace(/⟩/g,'</span>').replace(/¶/g,'<br>')
    .replace(/⟦(\d+)⟧/g,(_,i)=>withNotes?`<button class="fn" data-fn="${i}" aria-label="Nota ${+i+1}">${+i+1}</button>`:'');
}
function verses(ch,a,z,withNotes){
  let out='',open=false;
  for(const [n,t,st] of ch.v){
    if(n<a||n>z)continue;
    const hs=ch.h[n];
    if(hs){if(open){out+='</p>';open=false}out+=hs.map(h=>`<h3 class="vh">${vtext(h,false)}</h3>`).join('')}
    if(st||!open){if(open)out+='</p>';out+=`<p class="v ${st&&st!='p'?st:''}">`;open=true}
    out+=`<span id="v${n}"><sup class="vn">${n}</sup>${vtext(t,withNotes)} </span>`;
  }
  return out+(open?'</p>':'');
}
const loading='<p class="small">Carregando o texto…</p>',failed='<div class="err">Não foi possível carregar o texto. Verifique a conexão e tente de novo.</div>';
let ticket=0;

// Progresso salvo no navegador
let done=new Set(),last=null;
try{done=new Set(JSON.parse(localStorage.getItem('biblia-lidos')||'[]'));last=localStorage.getItem('biblia-ultimo')}catch(e){}
// Só valem capítulos que existem: valores inválidos ou adulterados no navegador são ignorados
const capValido=k=>{const m=typeof k=='string'&&k.match(/^(.+)-(\d+)$/);return!!(m&&BY[m[1]]&&+m[2]>=1&&+m[2]<=BY[m[1]].n)};
done=new Set([...done].filter(capValido));if(!capValido(last))last=null;
// Ordem da Bíblia, capítulo a capítulo (para "Continuar")
const ORDEM=BOOKS.flatMap(b=>Array.from({length:b.n},(_,i)=>b.id+'-'+(i+1)));
const nomeCap=k=>{const m=k.match(/^(.+)-(\d+)$/);return BY[m[1]].name+' '+m[2]};
// Destino de "Continuar": o último capítulo aberto; se já foi lido, o seguinte; no fim, o primeiro não lido
function destinoContinuar(){
  if(!last&&!done.size)return null;
  if(last&&!done.has(last))return last;
  const i=last?ORDEM.indexOf(last):-1;
  if(i>=0&&i<ORDEM.length-1)return ORDEM[i+1];
  return ORDEM.find(k=>!done.has(k))||null;
}
const save=()=>{try{localStorage.setItem('biblia-lidos',JSON.stringify([...done]));if(last)localStorage.setItem('biblia-ultimo',last)}catch(e){}};
const bookDone=b=>{let k=0;for(let c=1;c<=b.n;c++)if(done.has(b.id+'-'+c))k++;return k};

const view=document.getElementById('view'),hero=document.getElementById('hero');
// Barra de progresso: a largura é aplicada depois via CSSOM (aplicarBarras), porque a CSP não libera estilos inline
const meter=p=>`<div class="meter" aria-hidden="true"><i data-p="${(+p||0).toFixed(1)}"></i></div>`;
const aplicarBarras=raiz=>raiz.querySelectorAll('.meter i[data-p]').forEach(i=>{i.style.width=i.dataset.p+'%'});

function home(){
  const col=(t,title)=>`<section class="sec"><h2>${title}</h2><div class="small">${BOOKS.filter(b=>b.t==t).length} livros</div><ul class="books">${BOOKS.filter(b=>b.t==t).map(b=>{const d=bookDone(b);return`<li><a href="#${b.id}">${esc(b.name)}<span>${b.n} cap. · ${d} lidos</span>${meter(d/b.n*100)}</a></li>`}).join('')}</ul></section>`;
  view.innerHTML=`<h2 class="t-livros">Todos os livros</h2><div class="cols">${col('AT','Antigo Testamento')}${col('NT','Novo Testamento')}</div>`;
  aplicarBarras(view);
}
function book(b){
  const d=bookDone(b),rel=MAPS.filter(m=>m.b.includes(b.id));
  view.innerHTML=`<div class="crumb"><a href="#sumario">← Todos os livros</a></div>
  <h1 class="bt">${esc(b.name)}</h1><div class="small">${b.t=='AT'?'Antigo':'Novo'} Testamento · ${b.n} capítulo${b.n>1?'s':''} · ${d} lido${d==1?'':'s'}</div>${meter(d/b.n*100)}
  <h2 class="t-sec">Capítulos</h2>
  <nav class="chaps" aria-label="Capítulos de ${esc(b.name)}">${Array.from({length:b.n},(_,i)=>{const c=i+1,ok=done.has(b.id+'-'+c);return`<a href="#${b.id}-${c}" class="${ok?'ok':''}" aria-label="Capítulo ${c}${ok?', lido':''}">${c}</a>`}).join('')}</nav>
  ${rel.length?`<h2 class="t-sec">Mapas deste livro</h2><div class="maps">${rel.map(mapCard).join('')}</div>`:''}`;
  aplicarBarras(view);
}
async function read(b,c,keepScroll){
  const k=b.id+'-'+c,ok=done.has(k),t=++ticket;last=k;save();
  if(!keepScroll)view.innerHTML=loading;
  let ch;try{ch=await chapter(b,c)}catch(e){if(t==ticket)view.innerHTML=failed;return}
  if(t!=ticket)return;
  const sy=scrollY;
  const prev=c>1?`#${b.id}-${c-1}`:null,next=c<b.n?`#${b.id}-${c+1}`:null;
  view.innerHTML=`<article class="read">
  <div class="crumb"><a href="#sumario">← Todos os livros</a><a href="#${b.id}">Capítulos de ${esc(b.name)}</a></div>
  <h2>${esc(b.name)} ${c}</h2><div class="small sub">Nova Bíblia Viva</div>
  ${verses(ch,1,1e9,true)}
  ${ch.n.length?`<div class="notes"><strong>Notas</strong><ol>${ch.n.map((n,j)=>`<li id="n${j}"><b>${j+1}</b> ${esc(n[1]||c+'.'+n[0])} — ${vtext(n[2],false)}</li>`).join('')}</ol></div>`:''}
  <div class="acts"><button class="btn ${ok?'on':'main'}" id="mk" aria-pressed="${ok}">${ok?'✓ Lido':'Li este capítulo'}</button>
  <span class="pager">${prev?`<a class="btn" href="${prev}">← Cap. ${c-1}</a>`:''}${next?`<a class="btn" href="${next}">Cap. ${c+1} →</a>`:''}</span></div></article>`;
  if(keepScroll)scrollTo(0,sy);
  document.getElementById('mk').onclick=()=>{done.has(k)?done.delete(k):done.add(k);save();read(b,c,true)};
}
// Capa: números do site para quem chega; resumo e "Continuar" para quem já lê
const fmt=n=>n.toLocaleString('pt-BR');
function capa(){
  const cta=document.getElementById('heroCta'),st=document.getElementById('heroStats');
  const n=done.size,dest=destinoContinuar(),mapas=`<a class="btn alt" href="#mapas">Explorar os mapas</a>`;
  if(n>=TOTAL){
    st.textContent='Você leu a Bíblia inteira! Que tal começar de novo?';
    cta.innerHTML=`<a class="btn main" href="#genesis-1">Começar de novo</a>${mapas}`;return;
  }
  if(n){const p=Math.floor(n/TOTAL*100);
    st.innerHTML=`Você já leu <b>${fmt(n)}</b> capítulo${n==1?'':'s'} (${p?p+'%':'menos de 1%'} da Bíblia)`}
  else st.innerHTML=`<b>${BOOKS.length}</b> livros · <b>${fmt(TOTAL)}</b> capítulos · <b>${Object.keys(ROUTES).length}</b> mapas interativos`;
  cta.innerHTML=dest?`<a class="btn main" href="#${esc(dest)}">Continuar: ${esc(nomeCap(dest))}</a>${mapas}`
    :`<a class="btn main" href="#genesis-1">Começar a ler</a>${mapas}
    <a class="first" href="#joao-1">Primeira vez? Comece pelo Evangelho de João</a>`;
}
function route(){
  const h=decodeURIComponent(location.hash.slice(1))||'sumario';
  hero.hidden=h!='sumario';
  document.querySelectorAll('nav a[data-n]').forEach(a=>a.toggleAttribute('aria-current',a.dataset.n==h||(a.dataset.n=='mapas'&&!!(ROUTES[h]||ATLAS[h]))));
  ticket++;fecharPainel();if(curViewer){curViewer.stop();curViewer=null}
  const m=h.match(/^(.+)-(\d+)$/);
  if(m&&BY[m[1]]&&+m[2]>=1&&+m[2]<=BY[m[1]].n)read(BY[m[1]],+m[2]);
  else if(BY[h])book(BY[h]);else if(h=='mapas')maps();else if(ROUTES[h])routeView(h);else if(ATLAS[h])atlasView(h);else home();
  if(h=='sumario')capa();
  window.scrollTo(0,0);
}

// Pesquisa: mostra só o que foi pedido
function findBook(s){
  const raw=s.toLowerCase().replace(/\s/g,'');if(EXACT[raw])return EXACT[raw];
  const k=key(s);if(LOOSE[k])return LOOSE[k];
  if(k.length>=3)return BOOKS.find(b=>key(b.name).startsWith(k));
}
// "Você quis dizer…?": livro com nome ou abreviação a até 2 letras de distância (1 se a entrada for curta); empate não sugere
function distancia(a,b){const d=Array.from({length:b.length+1},(_,j)=>j);
  for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]==b[j-1]?0:1));p=t}}return d[b.length]}
function sugerirLivro(s){
  const k=key(s);if(!k)return null;let melhor=null,md=Infinity,empate=false;
  for(const b of BOOKS)for(const c of new Set([key(b.name),key(b.ab)])){const d=distancia(k,c);
    if(d<md){md=d;melhor=b;empate=false}else if(d==md&&melhor!==b)empate=true}
  return md<=(k.length<=4?1:2)&&!empate?melhor:null;
}
async function search(q){
  const res=document.getElementById('res');q=q.trim();
  const m=q.match(/^(.+?)\s*(\d+)?(?:\s*[:.,]\s*(\d+)(?:\s*-\s*(\d+))?)?$/);
  const b=m&&findBook(m[1]);
  const help='<p>Formatos que funcionam: <b>João 3:16</b>, <b>Salmos 23</b>, <b>1 Coríntios 13:4-7</b>, <b>Gn 1:1</b>.</p>';
  if(!b){const s=m&&sugerirLivro(m[1]),corr=s&&s.name+q.slice(m[1].length);
    res.innerHTML=`<h2 id="rt">Não encontrado</h2><div class="err">Não encontrei o livro “${esc(q)}”.${s?`<br><button class="sug" data-q="${esc(corr)}">Você quis dizer ${esc(s.name)}?</button>`:help}</div>`;return abrirPainel()}
  const c=+m[2]||0;
  if(!c){res.innerHTML=`<h2 id="rt">${esc(b.name)}</h2><p>${b.n} capítulos.</p><a class="btn main" href="#${b.id}" data-close>Abrir catálogo de capítulos</a>`;return abrirPainel()}
  if(c>b.n){res.innerHTML=`<h2 id="rt">${esc(b.name)} ${c}</h2><div class="err">${esc(b.name)} tem ${b.n>1?b.n+' capítulos. Tente um número de 1 a '+b.n:'só 1 capítulo. Tente '+esc(b.name)+' 1'}.</div>`;return abrirPainel()}
  res.innerHTML=`<h2 id="rt">${esc(b.name)} ${c}</h2>${loading}`;abrirPainel();
  let ch;try{ch=await chapter(b,c)}catch(e){res.innerHTML=`<h2 id="rt">${esc(b.name)} ${c}</h2>${failed}`;return}
  const max=ch.v.length?ch.v[ch.v.length-1][0]:0,a=+m[3]||1,z=m[3]?Math.min(Math.max(+m[4]||a,a),max):max;
  const ref=`${b.name} ${c}${m[3]?':'+a+(z>a?'-'+z:''):''}`;
  if(a>max){res.innerHTML=`<h2 id="rt">${esc(ref)}</h2><div class="err">${esc(b.name)} ${c} tem ${max} versículos. Tente um número de 1 a ${max}.</div>`;return}
  const ns=ch.n.map((n,j)=>[n,j]).filter(([n])=>n[0]>=a&&n[0]<=z);
  res.innerHTML=`<h2 id="rt">${esc(ref)}</h2><div class="small sub sm">Nova Bíblia Viva</div>
  ${verses(ch,a,z,false)}
  ${ns.length?`<div class="notes"><strong>Notas</strong><ol>${ns.map(([n])=>`<li>${esc(n[1]||c+'.'+n[0])} — ${vtext(n[2],false)}</li>`).join('')}</ol></div>`:''}
  <p class="p-acao"><a class="btn main" href="#${b.id}-${c}" data-close>Ler o capítulo inteiro</a></p>`;
}
