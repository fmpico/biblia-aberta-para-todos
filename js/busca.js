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
