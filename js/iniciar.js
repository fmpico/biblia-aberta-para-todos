// Bíblia Aberta para Todos — eventos da página e inicialização (carregado por último)
// Scripts clássicos (sem módulos e sem build): as constantes ficam no escopo global e os arquivos são carregados em ordem pelo index.html.

const dr=document.getElementById('drawer');
function abrirPainel(){dr.classList.add('open');dr.querySelector('.x').focus()}
function fecharPainel(){dr.classList.remove('open')}
dr.addEventListener('click',e=>{if(e.target.closest('[data-close]'))fecharPainel()});
document.addEventListener('keydown',e=>{if(e.key=='Escape')fecharPainel()});
document.getElementById('sf').addEventListener('submit',e=>{e.preventDefault();const q=document.getElementById('q').value;if(q.trim())search(q)});
view.addEventListener('click',e=>{const f=e.target.closest('.fn');if(!f)return;const li=document.getElementById('n'+f.dataset.fn);document.querySelectorAll('.notes li.hi').forEach(x=>x.classList.remove('hi'));li.classList.add('hi');li.scrollIntoView({behavior:'smooth',block:'center'})});
addEventListener('hashchange',route);route();