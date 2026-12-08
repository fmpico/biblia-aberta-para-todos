// Bíblia Aberta para Todos — eventos da página e inicialização (carregado por último)
// Scripts clássicos (sem módulos e sem build): as constantes ficam no escopo global e os arquivos são carregados em ordem pelo index.html.

const dr=document.getElementById('drawer');
// "Pular para o conteúdo": no leitor, leva o foco ao conteúdo sem trocar o #hash (o roteador abriria a capa)
document.querySelector('.pular').addEventListener('click',e=>{e.preventDefault();document.getElementById('conteudo').focus()});
// Painel de pesquisa como diálogo (feature 006): o resto da página fica inerte enquanto ele está aberto
// (o foco e o leitor de tela ficam no painel) e, ao fechar, o foco volta a quem o abriu, a menos que a
// tela tenha mudado (aí o foco vai para o título da tela nova).
let origemPainel=null;
const fundoDoPainel=()=>document.querySelectorAll('body > .pular, body > header, body > #hero, body > main, body > footer');
function abrirPainel(){if(!dr.classList.contains('open'))origemPainel=document.activeElement;
  dr.classList.add('open');fundoDoPainel().forEach(el=>el.inert=true);dr.querySelector('.x').focus()}
function fecharPainel(){if(!dr.classList.contains('open'))return;dr.classList.remove('open');fundoDoPainel().forEach(el=>el.inert=false);
  const o=origemPainel;origemPainel=null;if(!focoPendente&&o&&o.isConnected)o.focus()}
dr.addEventListener('click',e=>{if(e.target.closest('[data-close]'))return fecharPainel();
  const s=e.target.closest('.sug');if(s){document.getElementById('q').value=s.dataset.q;search(s.dataset.q)}});
document.addEventListener('keydown',e=>{if(e.key=='Escape')fecharPainel()});
document.getElementById('sf').addEventListener('submit',e=>{e.preventDefault();const q=document.getElementById('q').value;if(q.trim())search(q)});
// Notas: o número leva à nota (com o foco) e "Voltar ao versículo" devolve ao número; sem rolagem suave
// quando o sistema pede menos movimento (feature 006)
const rolar=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
view.addEventListener('click',e=>{
  // Tela #ver-…: um livro que falhou é carregado de novo só no trecho dele
  const tt=e.target.closest('.tentar[data-t]');
  if(tt){const ps=lerHashDeVer(location.hash),i=+tt.dataset.t,c=tt.closest('.corpo');if(c)c.innerHTML=loading;preencherTrecho(ticket,ps[i],i,ps);return}
  const v=e.target.closest('.volta[data-volta]');
  if(v){const f=document.getElementById('fr'+v.dataset.volta);if(f){f.scrollIntoView({behavior:rolar(),block:'center'});f.focus({preventScroll:true})}return}
  const f=e.target.closest('.fn');if(!f)return;const li=document.getElementById('n'+f.dataset.fn);
  document.querySelectorAll('.notes li.hi').forEach(x=>x.classList.remove('hi'));li.classList.add('hi');li.scrollIntoView({behavior:rolar(),block:'center'});li.focus({preventScroll:true})});
addEventListener('hashchange',route);route();
// Pesquisa vinda das páginas /ler/ (formulário sem JavaScript): /?q=<termo>. O termo sai do endereço depois.
{const q=new URLSearchParams(location.search).get('q');
 if(q!==null){history.replaceState(null,'',location.pathname+location.hash);if(q.trim()){document.getElementById('q').value=q;search(q)}}}