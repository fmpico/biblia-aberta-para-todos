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
