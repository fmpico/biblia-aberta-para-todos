// Bíblia Aberta para Todos — nomes dos livros e leitura das referências pesquisadas (feature 007)
// Só funções puras, sem tocar na página: a verificação (scripts/verificar.js) carrega este arquivo com js/texto.js.
// Scripts clássicos (sem módulos e sem build): as constantes ficam no escopo global e os arquivos são carregados em ordem pelo index.html.

// índice de nomes: com acento primeiro (distingue Jó de Jo/João), depois sem acento
const EXACT={},LOOSE={};
BOOKS.forEach(b=>{const lc=s=>s.toLowerCase().replace(/\s/g,'');EXACT[lc(b.name)]=EXACT[lc(b.ab)]=b;LOOSE[key(b.name)]??=b;LOOSE[key(b.ab)]??=b});
Object.assign(LOOSE,{cantares:BY.canticodoscanticos,canticos:BY.canticodoscanticos,jo:BY.joao});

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

// ---- Pesquisa por várias referências (research.md R2) ----
// Uma pesquisa vira uma lista de partes (data-model.md "Parte"):
//   {tipo:'livro',livro} · {tipo:'cap',livro,c} · {tipo:'vers',livro,c,v,w} · {tipo:'erro',texto,msg,sugestao}
const LIMITE_TRECHOS=20;
const NUMEROS=/^(\d+)(?:\s*[:.,]\s*(\d+))?(?:\s*[-–]\s*(\d+)(?:\s*[:.,]\s*(\d+))?)?$/;
const parteErro=(texto,msg,sugestao)=>({tipo:'erro',texto,msg,sugestao:sugestao||null});
const parteCap=(b,c)=>c>=1&&c<=b.n?{tipo:'cap',livro:b.id,c}:null;
function parteVers(b,c,v,w){
  if(c<1||c>b.n)return null;v=Math.max(1,v);
  return{tipo:'vers',livro:b.id,c,v,w:Math.max(v,w||v)}}
const semCapitulo=(b,texto)=>parteErro(texto,b.n>1?`${b.name} tem ${b.n} capítulos. Tente um número de 1 a ${b.n}.`:`${b.name} tem só 1 capítulo. Tente ${b.name} 1.`);

// Lê uma parte. `ant` é a última parte válida (para continuar o livro e o capítulo).
function lerParte(texto,ant){
  const s=texto.trim(),m=s.match(/^(.*?)\s*(\d+(?:\s*[:.,]\s*\d+)?(?:\s*[-–]\s*\d+(?:\s*[:.,]\s*\d+)?)?)?$/);
  const nomeLivro=m?m[1].trim():s,nums=m&&m[2]?m[2].match(NUMEROS):null;
  if(m&&m[2]&&!nums)return parteErro(s,`Não encontrei o livro “${s}”.`,sugerirLivro(s)&&sugerirLivro(s).id);
  let b;
  if(nomeLivro){b=findBook(nomeLivro);
    if(!b){const sug=sugerirLivro(nomeLivro);return parteErro(s,`Não encontrei o livro “${nomeLivro}”.`,sug&&sug.id)}
    if(!nums)return{tipo:'livro',livro:b.id}}
  else{if(!ant)return parteErro(s,'Comece pelo nome do livro, como Jo 3:16.');b=BY[ant.livro]}
  const A=+nums[1],B=nums[2]!==undefined?+nums[2]:null,C=nums[3]!==undefined?+nums[3]:null,D=nums[4]!==undefined?+nums[4]:null;
  // faixa entre capítulos (Jo 3:16-4:2): fora desta feature
  if(D!==null&&(B===null||C!==A))return parteErro(s,'Use um trecho por capítulo, como Jo 3:16-36; 4:1-2.');
  if(B!==null)return parteVers(b,A,B,D!==null?D:C)||semCapitulo(b,s);
  // só números: versículos no livro de um capítulo ou depois de um versículo; senão, capítulo
  if(b.n==1)return parteVers(b,1,A,C);
  if(!nomeLivro&&ant.tipo=='vers')return parteVers(b,ant.c,A,C);
  if(C!==null)return parteErro(s,'Use um capítulo por trecho, como Sl 23; 24.');
  return parteCap(b,A)||semCapitulo(b,s);
}
function lerPartes(textos){
  const partes=[];let ant=null;
  for(const t of textos){const p=lerParte(t,ant);partes.push(p);if(p.tipo!='erro')ant=p}
  return partes;
}
// Pesquisa digitada → {partes, cortadas, temReferencia}
function lerPesquisa(q){
  const textos=String(q).split(/\s*;\s*|\s+e\s+/i).map(t=>t.replace(/^e\s+/i,'').trim()).filter(Boolean);
  const partes=lerPartes(textos.slice(0,LIMITE_TRECHOS));
  return{partes,cortadas:Math.max(0,textos.length-LIMITE_TRECHOS),temReferencia:partes.some(p=>p.tipo!='erro')};
}

// ---- Endereço #ver-… (research.md R4; data-model.md "Endereço") ----
function pedacoDoHash(p){
  if(p.tipo=='erro')return'!'+encodeURIComponent(p.texto);
  if(p.tipo=='livro')return p.livro;
  if(p.tipo=='cap')return p.livro+'-'+p.c;
  return`${p.livro}-${p.c}.${p.v}${p.w>p.v?'-'+p.w:''}`;
}
const hashDeVer=partes=>'#ver-'+partes.map(pedacoDoHash).join(';');
// Lê o hash cru (sem decodificar): cada pedaço vira o texto da referência e é lido de novo, com o mesmo
// contexto, para que as mensagens dos erros sejam as mesmas; um pedaço estranho vira um erro, nunca nada.
function lerHashDeVer(h){
  const s=String(h).replace(/^#/,'').replace(/^ver-/,'');
  const dec=t=>{try{return decodeURIComponent(t)}catch(e){return t}};
  const textos=s.split(';').filter(Boolean).slice(0,LIMITE_TRECHOS).map(x=>{
    if(x.startsWith('!'))return dec(x.slice(1));
    const m=dec(x).match(/^(.+?)(?:-(\d+)(?:\.(\d+)(?:-(\d+))?)?)?$/),b=m&&BY[m[1]];
    if(!b)return dec(x);
    return b.name+(m[2]?' '+m[2]+(m[3]?':'+m[3]+(m[4]?'-'+m[4]:''):''):'');
  });
  return textos.length?lerPartes(textos):[parteErro('','Escreva uma referência, como Jo 3:16 ou Sl 23.')];
}

// Texto normalizado da pesquisa (campo de pesquisa e título): "João 2:6-10; Marcos 5:2-8"
function textoDaParte(p){
  if(p.tipo=='erro')return p.texto;
  const n=BY[p.livro].name;
  if(p.tipo=='livro')return n;
  if(p.tipo=='cap')return n+' '+p.c;
  return`${n} ${p.c}:${p.v}${p.w>p.v?'-'+p.w:''}`;
}
const textoDaPesquisa=partes=>partes.map(textoDaParte).join('; ');

// Referência falada (feature 008): o sintetizador lê "18:24" como horas; o leitor de tela ouve
// "18, versículo 24" e "2, versículos 6 a 10". O texto visível continua "18:24".
const falarRef=s=>String(s).replace(/(\d+):(\d+)(?:-(\d+))?/g,(m,c,v,w)=>w?`${c}, versículos ${v} a ${w}`:`${c}, versículo ${v}`);
// Para títulos e linhas inteiras: o visível fica escondido do leitor, e o leitor ouve a forma falada
const refHtml=s=>falarRef(s)==String(s)?esc(s):`<span aria-hidden="true">${esc(s)}</span><span class="oculto">${esc(falarRef(s))}</span>`;
