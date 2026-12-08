// Bíblia Aberta para Todos — planos de leitura (feature 003-plano-leitura)
// Usa js/texto.js (livros) e js/biblia.js (progresso, leitor), carregados antes.
// Script clássico: a parte de dados não toca no DOM ao carregar (o scripts/verificar.js a avalia em Node).

// ---- Planos (fixos) --------------------------------------------------------------------
// Cada trilha é uma faixa de livros na ordem da Bíblia, repartida pelos dias (research.md D2).
const PLANOS={
  'biblia-em-um-ano':{t:'A Bíblia em um ano',dias:365,trilhas:[['genesis','malaquias'],['mateus','apocalipse']],
    frase:'Antigo e Novo Testamento lado a lado, terminando juntos no fim do ano.'},
  'novo-testamento':{t:'O Novo Testamento em 90 dias',dias:90,trilhas:[['mateus','apocalipse']],
    frase:'Do nascimento de Jesus ao Apocalipse, em três meses.'},
  'evangelhos':{t:'Os Evangelhos em 30 dias',dias:30,trilhas:[['mateus','joao']],
    frase:'A vida de Jesus contada por Mateus, Marcos, Lucas e João.'},
};
for(const id in PLANOS)PLANOS[id].id=id;

// Capítulos de uma faixa de livros, no formato de ORDEM ("joao-3")
function capsDaFaixa(a,z){
  const i=BOOKS.findIndex(b=>b.id==a),j=BOOKS.findIndex(b=>b.id==z);
  return BOOKS.slice(i,j+1).flatMap(b=>Array.from({length:b.n},(_,k)=>b.id+'-'+(k+1)));
}
// Dias do plano: o dia d recebe, de cada trilha, os índices round(N·d/D) a round(N·(d+1)/D)−1.
// O arredondamento garante capítulo de todas as trilhas no primeiro e no último dia.
const CACHE_DIAS={};
function diasDoPlano(p){
  if(CACHE_DIAS[p.id])return CACHE_DIAS[p.id];
  const trilhas=p.trilhas.map(([a,z])=>capsDaFaixa(a,z)),D=p.dias;
  const dias=Array.from({length:D},(_,d)=>trilhas.flatMap(L=>L.slice(Math.round(L.length*d/D),Math.round(L.length*(d+1)/D))));
  const dia={};dias.forEach((caps,d)=>caps.forEach(k=>{dia[k]=d}));
  CACHE_DIAS[p.id]=dias;CACHE_DIAS[p.id+'#dia']=dia;
  return dias;
}
// Índice (0…) do dia que contém o capítulo, ou undefined se o capítulo não é do plano
const diaDoCap=(p,k)=>{diasDoPlano(p);return CACHE_DIAS[p.id+'#dia'][k]};
const totalDoPlano=p=>diasDoPlano(p).reduce((a,d)=>a+d.length,0);

// ---- Plano em andamento (localStorage['biblia-plano'], data-model.md) ---------------------
// Datas locais como "AAAA-MM-DD"; diferença em dias calculada em UTC, sem efeito do horário de verão.
const hojeISO=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const utcDe=s=>{const[a,m,d]=s.split('-').map(Number);return Date.UTC(a,m-1,d)};
function dataValida(s){
  if(typeof s!='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;
  const[a,m,d]=s.split('-').map(Number),t=new Date(Date.UTC(a,m-1,d));
  return t.getUTCFullYear()==a&&t.getUTCMonth()==m-1&&t.getUTCDate()==d;
}
// Lê e valida; qualquer problema descarta o plano salvo (FR-016). Capítulos fora do plano são ignorados.
function lerPlano(){
  try{
    const o=JSON.parse(localStorage.getItem('biblia-plano'));
    if(!o||o.v!==1||!Object.hasOwn(PLANOS,o.id)||!dataValida(o.inicio)||!Array.isArray(o.lidos))return null;
    const p=PLANOS[o.id],inicio=o.inicio>hojeISO()?hojeISO():o.inicio;
    return{id:o.id,inicio,lidos:new Set(o.lidos.filter(k=>diaDoCap(p,k)!==undefined))};
  }catch(e){return null}
}
let plano=lerPlano();
function gravarPlano(){
  try{plano?localStorage.setItem('biblia-plano',JSON.stringify({v:1,id:plano.id,inicio:plano.inicio,lidos:[...plano.lidos]}))
    :localStorage.removeItem('biblia-plano')}catch(e){}
}
const planoAtual=()=>plano&&PLANOS[plano.id];
const diaConcluido=(p,d)=>diasDoPlano(p)[d].every(k=>plano.lidos.has(k));
// Dia atual: primeiro dia não concluído (ritmo do leitor). Igual a p.dias quando o plano está concluído.
function diaAtual(p){const dias=diasDoPlano(p);const i=dias.findIndex((_,d)=>!diaConcluido(p,d));return i<0?dias.length:i}
// Dia pelo calendário, contando o dia de início como dia 1 (índice 0)
const diaCalendario=()=>Math.floor((utcDe(hojeISO())-utcDe(plano.inicio))/864e5);
const lidosNoPlano=p=>diasDoPlano(p).flat().filter(k=>plano.lidos.has(k)).length;
function porcentagem(p){const n=lidosNoPlano(p),t=totalDoPlano(p),q=Math.floor(n/t*100);return n&&!q?'menos de 1%':q+'%'}
// Próximo capítulo não lido do mesmo dia: depois do capítulo dado; senão, antes dele; null se o dia está completo
function proximoDoDia(p,k){
  const caps=diasDoPlano(p)[diaDoCap(p,k)],i=caps.indexOf(k);
  return caps.slice(i+1).find(x=>!plano.lidos.has(x))||caps.slice(0,i).find(x=>!plano.lidos.has(x))||null;
}

// ---- Telas (chamadas pelo roteador de js/biblia.js) --------------------------------------
const fmt1=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:1});
const mediaPorDia=p=>fmt1(Math.round(totalDoPlano(p)/p.dias*10)/10);
// Lista de capítulos de um dia, com o estado de cada um no plano (marca e texto, não só cor)
function listaDoDia(p,d){
  const em=plano&&plano.id==p.id;
  return`<ul class="dia-caps">${diasDoPlano(p)[d].map(k=>{const ok=em&&plano.lidos.has(k);
    return`<li><a href="#${k}" class="${ok?'ok':''}">${ok?'<span aria-hidden="true">✓ </span>':''}${esc(nomeCap(k))}${ok?'<span class="oculto"> (lido)</span>':''}</a></li>`}).join('')}</ul>`;
}
// Destino do botão principal: primeiro capítulo não lido do dia atual
const primeiroNaoLido=(p,d)=>diasDoPlano(p)[d].find(k=>!plano.lidos.has(k));
let diaRecemConcluido=null; // índice do dia que o leitor acabou de concluir pelo leitor (mensagem no plano)

// #planos — os três planos; o plano em andamento aparece primeiro
function telaPlanos(){
  const ids=Object.keys(PLANOS).sort((a,b)=>(plano&&b==plano.id)-(plano&&a==plano.id));
  view.innerHTML=`<h1 class="t-livros">Planos de leitura</h1>
  <p class="sub-planos">Escolha um plano e leia um pouco por dia. O site mostra a leitura de cada dia e guarda o que você já leu.</p>
  <div class="planos">${ids.map(id=>{const p=PLANOS[id],em=plano&&plano.id==id;
    return`<section class="plano-card${em?' em':''}"><h2>${esc(p.t)}</h2><p>${esc(p.frase)}</p>
    <p class="small">${p.dias} dias · cerca de ${mediaPorDia(p)} capítulos por dia</p>
    ${em?`<p class="small"><b>Em andamento:</b> ${porcentagem(p)} concluído</p><a class="btn main" href="#plano-${id}">Ver o plano</a>`
      :`<button class="btn main" type="button" data-comecar="${id}" aria-label="Começar este plano: ${esc(p.t)}">Começar este plano</button>`}</section>`}).join('')}</div>
  <div id="confirmacao"></div>`;
  view.querySelectorAll('[data-comecar]').forEach(b=>b.onclick=()=>pedirComeco(b.dataset.comecar,b));
}
function comecarPlano(id){plano={id,inicio:hojeISO(),lidos:new Set()};diaRecemConcluido=null;gravarPlano();location.hash='plano-'+id}
// Começar com outro plano em andamento pede confirmação (FR-013); sem plano, um toque (FR-003)
function pedirComeco(id,origem){
  if(!plano)return comecarPlano(id);
  confirmar(`Começar ${PLANOS[id].t}? Você vai deixar ${planoAtual().t}.`,'Sim, começar',()=>comecarPlano(id),origem);
}

// #plano-<id> — sem estar em andamento, apresenta o plano; em andamento, mostra o dia atual
function telaPlano(p){
  const crumb=`<div class="crumb"><a href="#planos">← Planos de leitura</a></div>`;
  if(!plano||plano.id!=p.id){
    view.innerHTML=`${crumb}<h1 class="bt">${esc(p.t)}</h1><p>${esc(p.frase)}</p>
    <p class="small">${p.dias} dias · cerca de ${mediaPorDia(p)} capítulos por dia</p>
    <p><button class="btn main" type="button" id="comecar">Começar este plano</button></p>
    <h2 class="t-sec">Dia 1</h2>${listaDoDia(p,0)}<div id="confirmacao"></div>`;
    const b=document.getElementById('comecar');b.onclick=()=>pedirComeco(p.id,b);return;
  }
  const d=diaAtual(p),fim=d>=p.dias;
  const msgDia=diaRecemConcluido!==null&&diaRecemConcluido==d-1&&!fim
    ?`<p class="ok-dia" role="status">Leitura do dia ${d} concluída!</p>`:'';
  const faltam=diasDoPlano(p).filter((_,i)=>!diaConcluido(p,i)).length,cal=diaCalendario();
  // Linha do calendário só quando o leitor está atrás dele, sem cobrança (FR-004)
  const calendario=!fim&&cal>d?`<p class="small calendario">Pelo calendário, você estaria no dia ${Math.min(cal,p.dias-1)+1}. Siga no seu ritmo.</p>`:'';
  view.innerHTML=`${crumb}<h1 class="bt" tabindex="-1">${esc(p.t)}</h1>
  <p class="small">${porcentagem(p)} concluído${fim?'':` · Faltam ${faltam} dia${faltam==1?'':'s'}`}</p>
  ${fim?`<p class="ok-dia" role="status">Você concluiu ${esc(p.t)}! Que tal escolher outro plano?</p>
    <p><a class="btn main" href="#planos">Ver os planos</a></p>`
  :`<p class="plano-dia">Dia ${d+1} de ${p.dias}</p>${calendario}${msgDia}
    <h2 class="t-sec">Leitura de hoje</h2>${listaDoDia(p,d)}
    <p><a class="btn main" href="#${primeiroNaoLido(p,d)}">${msgDia?'Ler o dia '+(d+1):'Ler a leitura de hoje'}</a></p>`}
  ${todosOsDias(p,d)}
  <p class="acoes acoes-plano"><button class="btn" type="button" id="recomecar">Recomeçar</button><button class="btn" type="button" id="deixar">Deixar este plano</button></p>
  <div id="confirmacao"></div>`;
  // Recomeçar e deixar só mexem no plano; os capítulos lidos do site ficam (FR-012, FR-013)
  const rec=document.getElementById('recomecar'),dei=document.getElementById('deixar');
  rec.onclick=()=>confirmar('Recomeçar do dia 1? Os capítulos que você já leu continuam marcados no site.','Sim, recomeçar',
    ()=>{plano={id:p.id,inicio:hojeISO(),lidos:new Set()};diaRecemConcluido=null;gravarPlano();telaPlano(p);document.querySelector('#view h1').focus()},rec);
  dei.onclick=()=>confirmar('Deixar este plano? Os capítulos que você já leu continuam marcados no site.','Sim, deixar',
    ()=>{plano=null;diaRecemConcluido=null;gravarPlano();location.hash='planos'},dei);
}

// "Ver todos os dias": grade de dias, os concluídos com marca e texto (não só cor)
function todosOsDias(p,atual){
  return`<details class="todos-dias"><summary>Ver todos os dias</summary><ol class="dias">${diasDoPlano(p).map((_,i)=>{const ok=diaConcluido(p,i);
    return`<li><a href="#plano-${p.id}-dia-${i+1}" class="${ok?'ok':''}"${i==atual?' aria-current="step"':''}>${ok?'<span aria-hidden="true">✓</span>':''}${i+1}${ok?'<span class="oculto">, concluído</span>':''}${i==atual?'<span class="oculto">, dia atual</span>':''}</a></li>`}).join('')}</ol></details>`;
}

// #plano-<id>-dia-<n> — os capítulos de um dia, passado ou futuro
function telaDia(p,d){
  const em=plano&&plano.id==p.id,feito=em&&diaConcluido(p,d),prox=d+1<p.dias;
  view.innerHTML=`<div class="crumb"><a href="#planos">← Planos de leitura</a><a href="#plano-${p.id}">${esc(p.t)}</a></div>
  <h1 class="bt">Dia ${d+1} de ${p.dias}</h1>
  ${feito?`<p class="ok-dia" role="status">Leitura do dia concluída!</p>`:''}
  ${listaDoDia(p,d)}
  <p class="pager">${d>0?`<a class="btn" href="#plano-${p.id}-dia-${d}">← Dia ${d}</a>`:''}${prox?`<a class="btn${feito?' main':''}" href="#plano-${p.id}-dia-${d+2}">${feito?'Ler o dia '+(d+2):'Dia '+(d+2)+' →'}</a>`:''}</p>`;
}

// Roteador: #planos, #plano-<id>, #plano-<id>-dia-<n> (contracts/interface.md C1)
function rotaPlano(h){
  const m=h.match(/^plano-(.+?)(?:-dia-(\d+))?$/),p=m&&Object.hasOwn(PLANOS,m[1])?PLANOS[m[1]]:null;
  if(!p)return telaPlanos();
  const n=m[2]&&+m[2];
  if(n>=1&&n<=p.dias)telaDia(p,n-1);else telaPlano(p);
}
function tituloPlano(h){
  if(h=='planos')return'Planos de leitura';
  const m=h.match(/^plano-(.+?)(?:-dia-(\d+))?$/),p=m&&Object.hasOwn(PLANOS,m[1])?PLANOS[m[1]]:null;
  if(!p)return h.startsWith('plano-')?'Planos de leitura':null;
  return m[2]&&+m[2]>=1&&+m[2]<=p.dias?p.t+', dia '+(+m[2]):p.t;
}

// ---- Leitor: botão seguindo o plano e link para o próximo do dia (FR-006, FR-010) ------------
// Devolve null quando o capítulo não é do plano em andamento.
function capituloNoPlano(k){const p=planoAtual();return p&&diaDoCap(p,k)!==undefined?p:null}
function alternarNoPlano(p,k){
  const d=diaDoCap(p,k);
  if(plano.lidos.has(k)){plano.lidos.delete(k);done.delete(k)}
  else{plano.lidos.add(k);done.add(k);if(diaConcluido(p,d))diaRecemConcluido=d}
  gravarPlano();save();
}
function linkDoPlano(p,k){
  const d=diaDoCap(p,k),prox=proximoDoDia(p,k);
  return`<p class="p-plano">${prox?`<a class="btn" href="#${prox}">Próximo do dia ${d+1}: ${esc(nomeCap(prox))}</a>`
    :`<a class="btn" href="#plano-${p.id}">Voltar ao plano</a>`}</p>`;
}

// ---- Confirmação na própria página (research.md D10) ------------------------------------
function confirmar(texto,sim,acao,origem){
  const box=document.getElementById('confirmacao');if(!box)return;
  box.innerHTML=`<div class="confirma" role="alertdialog" aria-modal="false" aria-labelledby="confTxt" tabindex="-1">
  <p id="confTxt">${esc(texto)}</p><p class="acoes"><button class="btn main" type="button" id="confSim">${esc(sim)}</button><button class="btn" type="button" id="confNao">Cancelar</button></p></div>`;
  const fechar=()=>{box.innerHTML='';if(origem&&origem.isConnected)origem.focus()};
  document.getElementById('confSim').onclick=()=>{box.innerHTML='';acao()};
  document.getElementById('confNao').onclick=fechar;
  box.querySelector('.confirma').onkeydown=e=>{if(e.key=='Escape')fechar()};
  document.getElementById('confSim').focus();
}

// ---- Capa (FR-008, FR-009) --------------------------------------------------------------
// Devolve o bloco "Leitura de hoje" e o capítulo de destino; plano concluído traz parabéns e convite.
function capaDoPlano(){
  const p=planoAtual();if(!p)return{html:'',hoje:null};
  const d=diaAtual(p);
  if(d>=p.dias)return{html:`<p class="hoje">Você concluiu ${esc(p.t)}! <a href="#planos">Que tal escolher outro plano?</a></p>`,hoje:null};
  return{hoje:primeiroNaoLido(p,d),html:`<div class="hoje"><p class="hoje-t">Leitura de hoje · <a href="#plano-${p.id}">${esc(p.t)}</a></p>
  <p class="hoje-d">Dia ${d+1} de ${p.dias}</p>${listaDoDia(p,d)}</div>`};
}
