// Bíblia Aberta para Todos — telas de mapas: lista, visualizador com zoom, rotas passo a passo e atlas
// Scripts clássicos (sem módulos e sem build): as constantes ficam no escopo global e os arquivos são carregados em ordem pelo index.html.

function mapCard(m){
  const B=BASES[m.base];
  const pic=B.svg?`<div class="mini" aria-hidden="true">${drawnSVG(B.svg)}</div>`:`<div class="mini" aria-hidden="true"><img src="mapas/${m.base}-mini.jpg" alt="" loading="lazy"></div>`;
  return`<a class="map" href="#${m.id}">${pic}<span class="tag">${m.rota?'Passo a passo':'Atlas histórico'}</span><h3>${esc(m.t)}</h3></a>`;
}
function maps(){view.innerHTML=`<div class="crumb"><a href="#sumario">← Todos os livros</a></div><h1 class="bt">Mapas bíblicos</h1>
 <p class="small">Escolha uma história e siga o caminho passo a passo, com o versículo de cada lugar.</p>
 ${GRUPOS.map(([g])=>`<h2 class="t-sec grupo">${esc(g)}</h2><div class="maps">${MAPS.filter(m=>m.g==g).map(mapCard).join('')}</div>`).join('')}
 <h2 class="t-sec grupo">Atlas histórico</h2><p class="small">Mapas de William R. Shepherd (1923) para ampliar, com nomes em inglês.</p><div class="maps">${MAPS.filter(m=>!m.rota).map(mapCard).join('')}</div>`}

// Visualizador com arrastar e ampliar
function viewer(box,baseId,onScale){
  const B=BASES[baseId],z=box.querySelector('.mz'),ov=box.querySelector('.ov');
  z.style.width=B.w+'px';z.style.height=B.h+'px';
  z.insertAdjacentHTML('afterbegin',B.svg?drawnSVG(B.svg):`<img class="base" src="${B.img}" width="${B.w}" height="${B.h}" alt="" draggable="false">`);
  ov.setAttribute('viewBox',`0 0 ${B.w} ${B.h}`);ov.setAttribute('width',B.w);ov.setAttribute('height',B.h);
  let s=1,tx=0,ty=0,min=.1,anim=0;
  const apply=()=>{z.style.transform=`translate(${tx}px,${ty}px) scale(${s})`;onScale&&onScale(s)};
  const clampS=v=>Math.min(Math.max(v,min),min*10);
  const fit=()=>{const r=box.getBoundingClientRect();min=Math.min(r.width/B.w,r.height/B.h);s=min;tx=(r.width-B.w*s)/2;ty=(r.height-B.h*s)/2;apply()};
  const zoomAt=(px,py,f)=>{const ns=clampS(s*f);tx=px-(px-tx)*ns/s;ty=py-(py-ty)*ns/s;s=ns;apply()};
  const fly=(x,y,ts)=>{cancelAnimationFrame(anim);const r=box.getBoundingClientRect();ts=clampS(ts||Math.max(s,min*(B.svg?1.5:2.6)));
    const s0=s,x0=tx,y0=ty,x1=r.width/2-x*ts,y1=r.height/2-y*ts,t0=performance.now(),D=matchMedia('(prefers-reduced-motion:reduce)').matches?0:550;
    const step=t=>{const k=D?Math.min((t-t0)/D,1):1,e=k<.5?2*k*k:1-(-2*k+2)**2/2;s=s0+(ts-s0)*e;tx=x0+(x1-x0)*e;ty=y0+(y1-y0)*e;apply();if(k<1)anim=requestAnimationFrame(step)};anim=requestAnimationFrame(step)};
  const pts=new Map();let last=null;
  box.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;box.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);cancelAnimationFrame(anim)});
  box.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const p=pts.get(e.pointerId);
    if(pts.size==1){tx+=e.clientX-p[0];ty+=e.clientY-p[1];pts.set(e.pointerId,[e.clientX,e.clientY]);apply();return}
    pts.set(e.pointerId,[e.clientX,e.clientY]);const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),r=box.getBoundingClientRect();
    if(last)zoomAt((a[0]+b[0])/2-r.left,(a[1]+b[1])/2-r.top,d/last);last=d});
  const up=e=>{pts.delete(e.pointerId);last=null};box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
  box.addEventListener('wheel',e=>{e.preventDefault();const r=box.getBoundingClientRect();zoomAt(e.clientX-r.left,e.clientY-r.top,e.deltaY<0?1.2:1/1.2)},{passive:false});
  box.querySelector('[data-z="in"]').onclick=()=>{const r=box.getBoundingClientRect();zoomAt(r.width/2,r.height/2,1.4)};
  box.querySelector('[data-z="out"]').onclick=()=>{const r=box.getBoundingClientRect();zoomAt(r.width/2,r.height/2,1/1.4)};
  box.querySelector('[data-z="fit"]').onclick=fit;
  const ro=new ResizeObserver(()=>fit());ro.observe(box);
  return{fit,fly,min:()=>min,stop:()=>ro.disconnect()};
}
const mapShell=`<div class="mv"><div class="mz" aria-hidden="true"><svg class="ov" xmlns="http://www.w3.org/2000/svg"></svg></div>
 <div class="zc"><button data-z="in" aria-label="Ampliar">+</button><button data-z="out" aria-label="Reduzir">−</button><button data-z="fit" aria-label="Mostrar o mapa inteiro">⤢</button></div></div>`;
let curViewer=null;
const refName=r=>`${BY[r[0]].name} ${r[1]}:${r[2]}${r[3]>r[2]?'-'+r[3]:''}`;
// Acessibilidade dos mapas (feature 006): resumo do desenho, anúncio do passo e rota em texto
function resumoRota(R){const lugares=new Set(R.S.map(s=>s[0]).filter(k=>R.P[k][0])).size,areas=R.AP?Object.keys(R.AP).length:0;
  return`Mapa da rota “${R.t}”, com ${R.S.length} passos e ${lugares} lugares marcados${areas?` e ${areas} áreas coloridas`:''}`}
const anuncioPasso=(R,i)=>{const s=R.S[i],p=R.P[s[0]];return`Passo ${i+1} de ${R.S.length}: ${p[0]}${p[3]?'':', localização incerta'}. ${s[1]}. ${s[2]}`};
function rotaEmTexto(R){
  const leg=[];
  if(R.path.length)leg.push('Marcador cheio: local provável. Marcador vazado: local incerto. Linha contínua: o caminho já feito, na ordem do relato; linha tracejada: o caminho que falta.');
  (R.extra||[]).forEach(e=>leg.push(`Linha pontilhada azul: ${e.nome}.`));
  if(R.AP)leg.push('Cada área colorida é destacada no passo que fala dela.');
  if(R.legend)leg.push(R.legend);
  return`<details class="rota-texto"><summary>Ver a rota em texto</summary>${leg.map(t=>`<p class="small">${esc(t)}</p>`).join('')}
  <ol>${R.S.map((s,i)=>{const p=R.P[s[0]],r=s[3];return`<li><h3>Passo ${i+1}: ${esc(p[0])}${p[3]?'':' <span class="small">(localização incerta)</span>'}</h3>
    <p><b>${esc(s[1])}.</b> ${esc(s[2])}</p><p class="small">Versículo: <a href="#${r[0]}-${r[1]}.${r[2]}" aria-label="${esc(falarRef(refName(r)))}">${esc(refName(r))}</a></p>
    <button class="btn vermapa" type="button" data-ver="${i}" aria-label="Ver no mapa o passo ${i+1}, ${esc(p[0])}">Ver no mapa</button></li>`}).join('')}</ol></details>`}
const related=bs=>bs.map(id=>`<a href="#${id}">${esc(BY[id].name)}</a>`).join(', ');

function routeView(id){
  const R=ROUTES[id],B=BASES[R.base];
  view.innerHTML=`<div class="crumb"><a href="#sumario">← Todos os livros</a><a href="#mapas">Todos os mapas</a></div>
  <h1 class="bt">${esc(R.t)}</h1><p class="lead">${esc(R.intro)}</p>
  <div class="mapwrap">${mapShell}
   <aside class="steps" aria-label="Passos da rota"><div class="stepcard" id="sc" tabindex="-1"></div>
    <div class="nav2"><button class="btn" id="pv">← Anterior</button><span id="pc" class="small"></span><button class="btn main" id="nx">Próximo →</button></div>
    <ol class="slist" id="sl">${R.S.map((s,i)=>`<li><button data-i="${i}"><b>${i+1}</b> ${esc(R.P[s[0]][0])}</button></li>`).join('')}</ol>
   </aside></div>
  <div class="legend small">${R.path.length?`<span><i class="lg ok"></i>Local provável</span><span><i class="lg unk"></i>Local incerto</span><span><i class="lg ln"></i>Percurso na ordem do relato</span>${(R.extra||[]).map(e=>`<span><i class="lg ex"></i>${esc(e.nome)}</span>`).join('')}`:''}${R.legend?`<span class="lg-txt">${esc(R.legend)}</span>`:''}</div>
  ${rotaEmTexto(R)}
  <p class="small cred">Mapa: ${esc(B.cr)} Nomes e percursos em português acrescentados para este site.</p>
  <p class="small">Livros relacionados: ${related(R.books)}</p>`;
  const box=view.querySelector('.mv'),ov=box.querySelector('.ov');
  // índice de cada passo dentro do percurso
  // um passo fora do percurso (ex.: a deportação de Israel no exílio) mantém o ponto do passo anterior
  let j=0;const at=R.S.map(s=>{const k=R.path.indexOf(s[0],j);if(k>=0)j=k;return j});
  const used=[...new Set(R.S.map(s=>s[0]))];
  let cur=0;
  let K=1;
  const draw=()=>{const xy=k=>R.P[k][1]+','+R.P[k][2],upto=at[cur],f=n=>(n*K).toFixed(2);
    const done=R.path.slice(0,upto+1).map(xy).join(' '),rest=R.path.slice(upto).map(xy).join(' ');
    const AR=R.AP?Object.entries(R.AP).map(([k,pts])=>{const i=R.S.findIndex(s=>s[0]==k);return`<polygon class="ar ${R.S[cur][0]==k?'on':''}" data-i="${i}" points="${pts.map(p=>p.map(n=>n.toFixed(1)).join(',')).join(' ')}" fill="${R.A[k]}" stroke-width="${f(R.S[cur][0]==k?3:1.2)}" ${k=='dn2'?`stroke-dasharray="${f(5)} ${f(4)}"`:''}/>`}).join(''):'';
    const EX=(R.extra||[]).map(e=>`<polyline class="rt extra" points="${e.ids.map(xy).join(' ')}" stroke-width="${f(3)}" stroke-dasharray="${f(2)} ${f(5)}"/>`).join('');
    ov.innerHTML=AR+EX+`<polyline class="rt rest" points="${rest}" stroke-width="${f(3)}" stroke-dasharray="${f(7)} ${f(6)}"/><polyline class="rt done" points="${done}" stroke-width="${f(4)}"/>
    ${pins()}`};
  // marcadores com rótulos que não se sobrepõem (o passo atual tem prioridade)
  const pins=()=>{const f=n=>(n*K).toFixed(2),boxes=[],hit=(a)=>boxes.some(b=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1]);
    const order=[R.S[cur][0],...used.filter(k=>k!=R.S[cur][0])];
    if(!R.AP)used.forEach(k=>{const p=R.P[k],r=8*K;boxes.push([p[1]-r,p[2]-r,p[1]+r,p[2]+r])});
    const out=order.map(k=>{const p=R.P[k],on=R.S[cur][0]==k,i=R.S.findIndex(s=>s[0]==k),fs=(on?17:14)*K,w=.56*fs*p[0].length,x=p[1],y=p[2];
      if(R.AP&&R.AP[k]){const fz=(on?17:13)*K,ww=.56*fz*p[0].length,bx=[x-ww/2,y-fz*.7,x+ww/2,y+fz*.5];const show=on||!hit(bx);if(show)boxes.push(bx);
        return`<g class="pt tl ${on?'on':''}" data-i="${i}" transform="translate(${x},${y})">${show?`<text class="lb" text-anchor="middle" y="${f(5)}" font-size="${f(on?17:13)}" stroke-width="${f(4)}">${esc(p[0])}</text>`:''}</g>`}
      const R1=[x+12*K,y-fs*.75,x+12*K+w,y+fs*.4],L1=[x-12*K-w,y-fs*.75,x-12*K,y+fs*.4];
      let side=p[4]=='l'?'l':'r',lab=true;const first=side=='l'?L1:R1,second=side=='l'?R1:L1;
      if(!hit(first))boxes.push(first);else if(!on&&!hit(second)){side=side=='l'?'r':'l';boxes.push(second)}else if(on)boxes.push(first);else lab=false;
      const tx=side=='l'?`x="${f(-12)}" text-anchor="end"`:`x="${f(12)}"`;
      return`<g class="pt ${p[3]?'':'unk'} ${on?'on':''}" data-i="${i}" transform="translate(${x},${y})"><circle class="hit" r="${f(18)}"/><circle class="dot" r="${f(on?10:7)}" stroke-width="${f(2.5)}" ${p[3]?'':`stroke-dasharray="${f(3)} ${f(2)}"`}/>${lab?`<text class="lb" ${tx} y="${f(5)}" font-size="${f(on?17:14)}" stroke-width="${f(4)}">${esc(p[0])}</text>`:''}</g>`});
    // cidades e montes: rótulos menores, só onde há espaço
    const cs=(R.C||[]).map(([n,x,y,t])=>{const fz=11.5*K,w=.55*fz*n.length,r=4*K;
      const Rb=[x+7*K,y-fz*.75,x+7*K+w,y+fz*.4],Lb=[x-7*K-w,y-fz*.75,x-7*K,y+fz*.4];let tx='';
      if(!hit(Rb)){boxes.push(Rb);tx=`x="${f(7)}"`}else if(!hit(Lb)){boxes.push(Lb);tx=`x="${f(-7)}" text-anchor="end"`}
      const mk=t=='m'?`<path d="M${f(-5)},${f(4)} L0,${f(-5)} L${f(5)},${f(4)}Z" class="mt"/>`:`<circle r="${f(3.5)}" class="cd" stroke-width="${f(1.2)}"/>`;
      return`<g class="ct" transform="translate(${x},${y})">${mk}${tx?`<text ${tx} y="${f(4)}" font-size="${f(11.5)}" stroke-width="${f(3)}" font-style="${t=='m'?'italic':'normal'}">${esc(n)}</text>`:''}</g>`}).join('');
    return cs+out.slice(1).join('')+out[0]};
  const show=async(i,falar=true)=>{cur=(i+R.S.length)%R.S.length;const s=R.S[cur],p=R.P[s[0]],r=s[3];draw();
    if(falar)anunciar(anuncioPasso(R,cur));
    document.getElementById('pc').textContent=`Passo ${cur+1} de ${R.S.length}`;
    view.querySelectorAll('#sl button').forEach((b,k)=>{if(k==cur)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
    const sc=document.getElementById('sc');
    sc.innerHTML=`<div class="small">Passo ${cur+1}${p[3]?'':' · localização incerta'}</div><h2>${esc(p[0])}</h2><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p>
      <blockquote id="vq"><p class="small">Carregando o versículo…</p></blockquote>`;
    v.fly(p[1],p[2],R.zoom?v.min()*R.zoom:0);
    try{const ch=await chapter(BY[r[0]],r[1]);if(R.S[cur]!==s)return;
      document.getElementById('vq').innerHTML=`${verses(ch,r[2],r[3],false)}<a class="vref" href="#${r[0]}-${r[1]}" aria-label="${esc(falarRef(refName(r)))}, ler o capítulo">${esc(refName(r))} · ler o capítulo →</a>`}
    catch(e){document.getElementById('vq').innerHTML=`<a class="vref" href="#${r[0]}-${r[1]}" aria-label="${esc(falarRef(refName(r)))}">${esc(refName(r))} →</a>`}};
  const v=curViewer=viewer(box,R.base,s=>{K=1/s;draw()});
  ov.addEventListener('click',e=>{const g=e.target.closest('.pt,.ar');if(g)show(+g.dataset.i)});
  document.getElementById('pv').onclick=()=>show(cur-1);document.getElementById('nx').onclick=()=>show(cur+1);
  document.getElementById('sl').addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.i)});
  view.querySelector('.rota-texto').addEventListener('click',e=>{const b=e.target.closest('[data-ver]');if(!b)return;
    show(+b.dataset.ver);const sc=document.getElementById('sc');sc.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});sc.focus({preventScroll:true})});
  box.tabIndex=0;box.setAttribute('role','group');box.setAttribute('aria-label','Mapa: '+resumoRota(R));
  box.insertAdjacentHTML('beforeend','<p class="oculto" id="mapadica">Use as setas para mudar de passo, ou a rota em texto abaixo do mapa.</p>');box.setAttribute('aria-describedby','mapadica');
  box.addEventListener('keydown',e=>{if(e.key=='ArrowRight')show(cur+1);if(e.key=='ArrowLeft')show(cur-1)});
  requestAnimationFrame(()=>{v.fit();show(0,false)});
}
function atlasView(id){
  const A=ATLAS[id],B=BASES[A.base];
  view.innerHTML=`<div class="crumb"><a href="#sumario">← Todos os livros</a><a href="#mapas">Todos os mapas</a></div>
  <h1 class="bt">${esc(A.t)}</h1><p class="lead">${esc(A.d)} Arraste para mover e use a roda do mouse, os botões ou dois dedos para ampliar. Os nomes estão em inglês, como no atlas original.</p>
  <div class="mapwrap one">${mapShell}</div>
  <section class="atlas-itens" aria-labelledby="atlas-o-que"><h2 id="atlas-o-que">O que aparece neste mapa</h2><p>${esc(A.desc)}</p>
   <ul>${A.itens.map(n=>`<li>${esc(n)}</li>`).join('')}</ul></section>
  <p class="small cred">Mapa: ${esc(B.cr)}</p><p class="small">Livros relacionados: ${related(A.books)}</p>`;
  // A imagem fica escondida (desenho em .mz); a caixa diz o que o mapa mostra (feature 006, research R8)
  const box=view.querySelector('.mv');box.setAttribute('role','img');box.setAttribute('aria-label',`Mapa: ${A.t}. A descrição e os nomes estão logo abaixo.`);
  curViewer=viewer(box,A.base,null);
}

