// Bíblia Aberta para Todos — livros, leitura, pesquisa, progresso e rotas da página (#hash)
// Usa js/texto.js (livros e montagem do texto), carregado antes.
// Scripts clássicos (sem módulos e sem build): as constantes ficam no escopo global e os arquivos são carregados em ordem pelo index.html.

// índice de nomes: com acento primeiro (distingue Jó de Jo/João), depois sem acento
const EXACT={},LOOSE={};
BOOKS.forEach(b=>{const lc=s=>s.toLowerCase().replace(/\s/g,'');EXACT[lc(b.name)]=EXACT[lc(b.ab)]=b;LOOSE[key(b.name)]??=b;LOOSE[key(b.ab)]??=b});
Object.assign(LOOSE,{cantares:BY.canticodoscanticos,canticos:BY.canticodoscanticos,jo:BY.joao});

// Texto: um arquivo data/<livro>.json por livro, carregado quando necessário
const CACHE={};
function loadBook(b){return CACHE[b.id]??=fetch('data/'+b.id+'.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).catch(e=>{delete CACHE[b.id];throw e})}
async function chapter(b,c){const d=await loadBook(b);return d.ch[c-1]}
const loading='<p class="small">Carregando o texto…</p>',failed='<div class="err" role="alert">Não foi possível carregar o texto. Verifique a conexão e tente de novo.</div>';
let ticket=0;

// Progresso salvo no navegador
let done=new Set(),last=null;
try{done=new Set(JSON.parse(localStorage.getItem('biblia-lidos')||'[]'));last=localStorage.getItem('biblia-ultimo')}catch(e){}
// Só valem capítulos que existem: valores inválidos ou adulterados no navegador são ignorados
const capValido=k=>{const m=typeof k=='string'&&k.match(/^(.+)-(\d+)$/);return!!(m&&BY[m[1]]&&+m[2]>=1&&+m[2]<=BY[m[1]].n)};
done=new Set([...done].filter(capValido));if(!capValido(last))last=null;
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
// Acessibilidade (006): anúncios curtos para o leitor de tela, numa região única (research R4).
// A região é esvaziada antes, para que a mesma frase dita duas vezes também seja lida.
function anunciar(texto){const a=document.getElementById('anuncio');if(!a)return;a.textContent='';setTimeout(()=>{a.textContent=texto},60)}
// Foco no título a cada troca de tela, exceto na primeira carga (research R2). Telas que carregam texto
// mostram o título só quando o conteúdo chega; o observador espera por ele. Se a tela já levou o foco a
// algo dentro do conteúdo (busca, plano), nada muda.
let focoPendente=false,primeiraTela=true;
function focarTitulo(){
  if(!focoPendente)return;
  const h=hero.hidden?view.querySelector('h1'):hero.querySelector('h1');if(!h)return;
  focoPendente=false;
  const a=document.activeElement;if(a&&a!==document.body&&view.contains(a))return;
  h.tabIndex=-1;h.focus({preventScroll:true});
}
new MutationObserver(focarTitulo).observe(view,{childList:true,subtree:true});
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
  const k=b.id+'-'+c,pl=capituloNoPlano(k),ok=pl?plano.lidos.has(k):done.has(k),t=++ticket;last=k;save();
  if(!keepScroll)view.innerHTML=loading;
  let ch;try{ch=await chapter(b,c)}catch(e){if(t==ticket)view.innerHTML=failed;return}
  if(t!=ticket)return;
  const sy=scrollY;
  const prev=c>1?`#${b.id}-${c-1}`:null,next=c<b.n?`#${b.id}-${c+1}`:null;
  view.innerHTML=`<article class="read">
  <div class="crumb"><a href="#sumario">← Todos os livros</a><a href="#${b.id}">Capítulos de ${esc(b.name)}</a></div>
  <h1>${esc(b.name)} ${c}</h1><div class="small sub">Nova Bíblia Viva</div>
  ${verses(ch,1,1e9,'botao')}
  ${notas(ch,c,'botao')}
  <div class="acts"><span class="acoes"><button class="btn ${ok?'on':'main'}" id="mk" aria-pressed="${ok}">${ok?'✓ Lido':'Li este capítulo'}</button><button class="btn" id="compartilhar" type="button">Compartilhar</button></span>
  <span class="pager">${prev?`<a class="btn" href="${prev}">← Cap. ${c-1}</a>`:''}${next?`<a class="btn" href="${next}">Cap. ${c+1} →</a>`:''}</span></div>
  ${pl?linkDoPlano(pl,k):''}
  <p class="aviso-comp" id="avisoComp" role="status" aria-live="polite"></p></article>`;
  if(keepScroll)scrollTo(0,sy);
  // No plano em andamento, o botão segue as marcas do plano e marca nos dois lugares (FR-006)
  // O botão é desenhado de novo: o foco volta a ele e o novo estado é anunciado (feature 006)
  document.getElementById('mk').onclick=()=>{const d=pl&&diaDoCap(pl,k),antes=pl&&diaConcluido(pl,d);
    if(pl)alternarNoPlano(pl,k);else{done.has(k)?done.delete(k):done.add(k);save()}
    const dia=pl&&!antes&&diaConcluido(pl,d)?` Leitura do dia ${d+1} concluída.`:'';
    read(b,c,true).then(()=>{const m=document.getElementById('mk');if(!m)return;m.focus();anunciar((m.getAttribute('aria-pressed')=='true'?'Capítulo marcado como lido.':'Capítulo desmarcado.')+dia)})};
  document.getElementById('compartilhar').onclick=()=>compartilhar(b,c);
}
// Compartilhar o capítulo pelo endereço próprio (/ler/<livro>/<cap>/), que tem prévia com o nome do capítulo.
// Menu do aparelho quando existe; senão copia o link; se nem isso der, mostra o link para copiar à mão.
async function compartilhar(b,c){
  const url=location.origin+'/ler/'+b.id+'/'+c+'/',av=document.getElementById('avisoComp');
  av.textContent='';
  if(navigator.share){
    try{await navigator.share({title:b.name+' '+c+' · '+SITE,url});return}
    catch(e){if(e.name=='AbortError')return}
  }
  try{await navigator.clipboard.writeText(url);av.textContent='Link copiado'}
  catch(e){av.innerHTML=`<label>Copie o link: <input class="link-comp" readonly value="${esc(url)}"></label>`;const i=av.querySelector('input');i.focus();i.select()}
}
// Capa: números do site para quem chega; resumo e "Continuar" para quem já lê
const fmt=n=>n.toLocaleString('pt-BR');
function capa(){
  const cta=document.getElementById('heroCta'),st=document.getElementById('heroStats');
  const n=done.size,dest=destinoContinuar(),mapas=`<a class="btn alt" href="#mapas">Explorar os mapas</a>`;
  // Plano em andamento: leitura de hoje e "Continuar" com o mesmo peso; sem plano, convite (FR-008, FR-009)
  const pc=capaDoPlano(),convite=pc.hoje?'':`<a class="first" href="#planos">Conheça os planos de leitura</a>`;
  document.getElementById('heroPlano').innerHTML=pc.html;
  const continuar=dest&&dest!=pc.hoje?`<a class="btn main" href="#${esc(dest)}">Continuar: ${esc(nomeCap(dest))}</a>`:'';
  const hoje=pc.hoje?`<a class="btn main" href="#${esc(pc.hoje)}">Ler a leitura de hoje</a>`:'';
  if(n>=TOTAL){
    st.textContent='Você leu a Bíblia inteira! Que tal começar de novo?';
    cta.innerHTML=`${hoje}<a class="btn main" href="#genesis-1">Começar de novo</a>${mapas}${convite}`;return;
  }
  if(n){const p=Math.floor(n/TOTAL*100);
    st.innerHTML=`Você já leu <b>${fmt(n)}</b> capítulo${n==1?'':'s'} (${p?p+'%':'menos de 1%'} da Bíblia)`}
  else st.innerHTML=`<b>${BOOKS.length}</b> livros · <b>${fmt(TOTAL)}</b> capítulos · <b>${Object.keys(ROUTES).length}</b> mapas interativos`;
  cta.innerHTML=pc.hoje||dest?`${hoje}${continuar}${mapas}${convite}`
    :`<a class="btn main" href="#genesis-1">Começar a ler</a>${mapas}
    <a class="first" href="#joao-1">Primeira vez? Comece pelo Evangelho de João</a>${convite}`;
}
// Título da aba: o nome da tela seguido do nome do site; hash desconhecido cai na capa, como a tela
const SITE='Bíblia Aberta para Todos';
function tituloTela(h){
  const pl=tituloPlano(h);if(pl)return pl+' · '+SITE;
  if(h.startsWith('busca-'))return tituloBusca()+' · '+SITE;
  const m=h.match(/^(.+)-(\d+)(?:\.\d+)?$/);
  const nome=m&&BY[m[1]]&&+m[2]>=1&&+m[2]<=BY[m[1]].n?BY[m[1]].name+' '+(+m[2])
    :BY[h]?BY[h].name:h=='mapas'?'Mapas bíblicos':ROUTES[h]?ROUTES[h].t:ATLAS[h]?ATLAS[h].t:null;
  return nome?nome+' · '+SITE:SITE+' · A Bíblia inteira em linguagem de hoje';
}
function route(){
  const h=decodeURIComponent(location.hash.slice(1))||'sumario';
  document.title=tituloTela(h);
  hero.hidden=h!='sumario';
  document.querySelectorAll('nav a[data-n]').forEach(a=>{const on=a.dataset.n==h||(a.dataset.n=='mapas'&&!!(ROUTES[h]||ATLAS[h]))||(a.dataset.n=='planos'&&h.startsWith('plano-'));
    if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  focoPendente=!primeiraTela;primeiraTela=false;
  ticket++;fecharPainel();if(curViewer){curViewer.stop();curViewer=null}
  const m=h.match(/^(.+)-(\d+)$/),mv=h.match(/^(.+)-(\d+)\.(\d+)$/);
  if(h=='planos'||h.startsWith('plano-'))rotaPlano(h);
  else if(h.startsWith('busca-'))telaBusca();
  else if(mv&&BY[mv[1]]&&+mv[2]>=1&&+mv[2]<=BY[mv[1]].n)lerVersiculo(BY[mv[1]],+mv[2],+mv[3]);
  else if(m&&BY[m[1]]&&+m[2]>=1&&+m[2]<=BY[m[1]].n)read(BY[m[1]],+m[2]);
  else if(BY[h])book(BY[h]);else if(h=='mapas')maps();else if(ROUTES[h])routeView(h);else if(ATLAS[h])atlasView(h);else home();
  if(h=='sumario')capa();
  window.scrollTo(0,0);
  focarTitulo();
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
  // Sem livro reconhecido: busca por palavra na tela #busca-… (feature 005), que também sugere um livro parecido
  if(!b){const h=hashDaBusca(q);if(location.hash==h)route();else location.hash=h;return}
  const c=+m[2]||0;
  if(!c){res.innerHTML=`<h2 id="rt">${esc(b.name)}</h2><p>${b.n} capítulos.</p><a class="btn main" href="#${b.id}" data-close>Abrir catálogo de capítulos</a>
    <p><a class="btn" href="${esc(hashDaBusca(q))}" data-close>Buscar “${esc(q)}” no texto</a></p>`;return abrirPainel()}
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
