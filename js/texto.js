// Bíblia Aberta para Todos — livros e montagem do texto bíblico, sem depender da página.
// Usado pelo leitor (carregado antes de biblia.js) e pelo gerador das páginas /ler/ (scripts/gerar-paginas.js),
// para o texto sair igual nos dois. Script clássico, sem DOM: as constantes ficam no escopo global.

const RAW="AT:Gênesis|Gn|50;Êxodo|Êx|40;Levítico|Lv|27;Números|Nm|36;Deuteronômio|Dt|34;Josué|Js|24;Juízes|Jz|21;Rute|Rt|4;1 Samuel|1Sm|31;2 Samuel|2Sm|24;1 Reis|1Rs|22;2 Reis|2Rs|25;1 Crônicas|1Cr|29;2 Crônicas|2Cr|36;Esdras|Ed|10;Neemias|Ne|13;Ester|Et|10;Jó|Jó|42;Salmos|Sl|150;Provérbios|Pv|31;Eclesiastes|Ec|12;Cântico dos Cânticos|Ct|8;Isaías|Is|66;Jeremias|Jr|52;Lamentações|Lm|5;Ezequiel|Ez|48;Daniel|Dn|12;Oseias|Os|14;Joel|Jl|3;Amós|Am|9;Obadias|Ob|1;Jonas|Jn|4;Miqueias|Mq|7;Naum|Na|3;Habacuque|Hc|3;Sofonias|Sf|3;Ageu|Ag|2;Zacarias|Zc|14;Malaquias|Ml|4#NT:Mateus|Mt|28;Marcos|Mc|16;Lucas|Lc|24;João|Jo|21;Atos|At|28;Romanos|Rm|16;1 Coríntios|1Co|16;2 Coríntios|2Co|13;Gálatas|Gl|6;Efésios|Ef|6;Filipenses|Fp|4;Colossenses|Cl|4;1 Tessalonicenses|1Ts|5;2 Tessalonicenses|2Ts|3;1 Timóteo|1Tm|6;2 Timóteo|2Tm|4;Tito|Tt|3;Filemom|Fm|1;Hebreus|Hb|13;Tiago|Tg|5;1 Pedro|1Pe|5;2 Pedro|2Pe|3;1 João|1Jo|5;2 João|2Jo|1;3 João|3Jo|1;Judas|Jd|1;Apocalipse|Ap|22";
const strip=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'');
const key=s=>strip(s).toLowerCase().replace(/[^a-z0-9]/g,'');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BOOKS=[];
RAW.split('#').forEach(part=>{const[t,list]=part.split(':');list.split(';').forEach(x=>{const[name,ab,n]=x.split('|');BOOKS.push({id:key(name).replace(/^(\d)/,'$1-'),name,ab,n:+n,t})})});
const BY=Object.fromEntries(BOOKS.map(b=>[b.id,b]));
const TOTAL=BOOKS.reduce((a,b)=>a+b.n,0);
// Ordem da Bíblia, capítulo a capítulo (para "Continuar")
const ORDEM=BOOKS.flatMap(b=>Array.from({length:b.n},(_,i)=>b.id+'-'+(i+1)));

// Monta o texto: ⟨Senhor⟩ em versaletes, ⟦i⟧ = nota i, ¶ = quebra de parágrafo.
// Modo da nota: 'botao' (leitor, abre a nota com JavaScript), 'link' (página gerada, âncora #n<i>) ou false (sem nota).
// O número da nota tem id="fr<i>", para a volta ("Voltar ao versículo") encontrá-lo (feature 006).
const marcaNota=(i,modo)=>modo=='botao'?`<button class="fn" id="fr${i}" data-fn="${i}" aria-label="Nota ${+i+1}">${+i+1}</button>`
  :modo=='link'?`<a class="fn" id="fr${i}" href="#n${i}" aria-label="Nota ${+i+1}">${+i+1}</a>`:'';
function vtext(t,modo){
  return esc(t).replace(/⟨/g,'<span class="nd">').replace(/⟩/g,'</span>').replace(/¶/g,'<br>')
    .replace(/⟦(\d+)⟧/g,(_,i)=>marcaNota(i,modo));
}
function verses(ch,a,z,modo){
  let out='',open=false;
  for(const [n,t,st] of ch.v){
    if(n<a||n>z)continue;
    const hs=ch.h[n];
    if(hs){if(open){out+='</p>';open=false}out+=hs.map(h=>`<h2 class="vh">${vtext(h,false)}</h2>`).join('')}
    if(st||!open){if(open)out+='</p>';out+=`<p class="v ${st&&st!='p'?st:''}">`;open=true}
    out+=`<span id="v${n}"><sup class="vn">${n}</sup>${vtext(t,modo)} </span>`;
  }
  return out+(open?'</p>':'');
}
// Lista de notas do fim do capítulo. Cada nota recebe o foco ao ser aberta e termina com a volta ao
// número da nota: botão no leitor (modo 'botao'), link nas páginas geradas (padrão).
// Discreta na tela ("↩ voltar"), completa para o leitor de tela ("Voltar ao versículo 5")
const voltaNota=(n,j,modo)=>modo=='botao'?`<button class="volta" type="button" data-volta="${j}" aria-label="Voltar ao versículo ${n[0]}">↩ voltar</button>`
  :`<a class="volta" href="#fr${j}" aria-label="Voltar ao versículo ${n[0]}">↩ voltar</a>`;
const notas=(ch,c,modo)=>ch.n.length?`<div class="notes"><strong>Notas</strong><ol>${ch.n.map((n,j)=>`<li id="n${j}" tabindex="-1"><b>${j+1}</b> ${esc(n[1]||c+'.'+n[0])} — ${vtext(n[2],false)} ${voltaNota(n,j,modo)}</li>`).join('')}</ol></div>`:'';
