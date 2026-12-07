// Bíblia Aberta para Todos — dados dos mapas: litorais desenhados, mapas de base, rotas, passos e atlas
// Scripts clássicos (sem módulos e sem build): as constantes ficam no escopo global e os arquivos são carregados em ordem pelo index.html.

// ===== Mapas =====
// Mapas de base: imagens do Atlas de Shepherd (domínio público) ou o mapa do Êxodo desenhado em SVG.
// ===== Mapas desenhados (SVG) =====
// Cada mapa: limites [lon0,lon1,lat0,lat1], escala k, cosseno da latitude média c.
// "sea" = polígonos de água sobre fundo de terra; "land" = polígonos de terra sobre fundo de mar.
const DRAWN={
 sinai:{b:[29.6,36.4,27.4,32.3],k:140,c:.866,bg:'land',
  sea:[[[29.6,32.3],[29.6,30.95],[29.9,31.2],[30.1,31.3],[30.35,31.45],[30.6,31.45],[31,31.6],[31.3,31.55],[31.6,31.5],[31.85,31.52],[32.1,31.2],[32.3,31.27],[32.6,31.07],[33.1,31.1],[33.6,31.15],[33.8,31.15],[34.2,31.3],[34.4,31.45],[34.55,31.65],[34.7,31.9],[34.75,32.05],[34.82,32.3]],
   [[32.55,29.97],[32.5,29.8],[32.4,29.6],[32.6,29.3],[32.7,29.05],[32.95,28.65],[33.2,28.3],[33.45,27.95],[33.6,27.65],[33.75,27.4],[35.45,27.4],[35.2,27.75],[34.95,28.05],[34.82,28.35],[34.85,28.7],[34.92,29.1],[35,29.52],[34.95,29.55],[34.9,29.45],[34.85,29.3],[34.72,29],[34.6,28.6],[34.48,28.2],[34.4,28],[34.25,27.75],[34.1,27.85],[33.9,28],[33.7,28.2],[33.5,28.45],[33.25,28.75],[33.05,29],[32.85,29.3],[32.72,29.6],[32.6,29.92]],
   [[35.48,31.76],[35.58,31.74],[35.6,31.5],[35.55,31.25],[35.5,31.05],[35.4,31.1],[35.38,31.3],[35.42,31.55]],
   [[32.36,30.43],[32.44,30.4],[32.47,30.25],[32.4,30.2],[32.34,30.3]]],
  rivers:[[[30.95,27.4],[30.85,28],[30.75,28.5],[31.05,29],[31.2,29.6],[31.25,30.05]],[[31.25,30.05],[31,30.4],[30.75,30.8],[30.6,31.1],[30.4,31.45]],[[31.25,30.05],[31.3,30.4],[31.5,30.8],[31.7,31.2],[31.82,31.5]],[[35.57,32.3],[35.55,32],[35.55,31.76]],[[35.56,31.46],[35.75,31.45],[35.98,31.4]]],
  wadis:[[[35.5,31.05],[35.42,30.6],[35.15,30.1],[35,29.55]]],
  mts:[[33.9,28.55],[34.05,28.7],[33.75,28.75],[33.6,28.9],[33.85,29]],
  lab:[['EGITO',30.55,29.5,22],['DESERTO DE SUR',32.95,30.75,15],['DESERTO DE PARÃ',34.05,30.05,15],['SINAI',33.55,29.25,18],['EDOM',35.75,30.5,17],['MOABE',36,31.2,17],['CANAÃ',35.05,31.55,17],['MIDIÃ',35.75,28.4,17],['Mar Mediterrâneo',31.6,31.95,17],['Mar Vermelho',34.65,27.6,15],['Golfo de Suez',32.75,28.95,12],['Golfo de Ácaba',35.15,28.75,12],['Mar Morto',35.95,31.62,12],['Rio Nilo',30.62,28.4,12],['Rio Jordão',35.82,32.05,12],['Lagos Amargos',32.0,30.18,11],['Arabá',35.45,30.4,12]]},
 crescente:{b:[30.5,48.5,28.8,38.3],k:86,c:.834,bg:'land',
  sea:[[[30.5,31.45],[31,31.6],[31.3,31.55],[31.6,31.5],[31.85,31.52],[32.1,31.2],[32.3,31.27],[32.6,31.07],[33.1,31.1],[33.8,31.13],[34.2,31.3],[34.45,31.5],[34.75,32.05],[34.89,32.5],[34.96,32.83],[35.07,32.92],[35.2,33.27],[35.37,33.56],[35.48,33.9],[35.64,34.12],[35.84,34.45],[35.88,34.89],[35.77,35.52],[35.85,35.85],[35.93,36.08],[36.17,36.58],[36.2,36.82],[35.79,36.77],[35.38,36.57],[34.63,36.8],[33.95,36.3],[32.85,36.02],[32,36.54],[31.4,36.77],[30.7,36.88],[30.57,36.6],[30.5,36.5]],
   [[48.5,29.95],[48.15,29.95],[47.95,29.7],[47.7,29.4],[48.0,29.3],[48.1,29.0],[48.3,28.8],[48.5,28.8]],
   [[32.55,29.97],[32.4,29.6],[32.6,29.3],[32.7,29.05],[32.85,28.8],[33.1,28.8],[33.05,29],[32.85,29.3],[32.72,29.6],[32.6,29.92]],
   [[35,29.53],[34.92,29.1],[34.87,28.8],[34.68,28.8],[34.72,29],[34.85,29.3],[34.95,29.55]],
   [[35.48,31.76],[35.58,31.74],[35.6,31.5],[35.55,31.25],[35.5,31.05],[35.4,31.1],[35.38,31.3],[35.42,31.55]],
   [[35.52,32.85],[35.62,32.88],[35.65,32.75],[35.58,32.7],[35.52,32.78]]],
  land:[[[32.28,35.05],[32.4,34.75],[33.0,34.57],[33.63,34.9],[34.08,34.96],[33.95,35.13],[34.1,35.4],[34.58,35.69],[33.9,35.43],[33.32,35.34],[32.92,35.4],[32.85,35.2],[32.4,35.15]]],
  rivers:[[[38.8,38.3],[38.55,37.8],[38,37.05],[38,36.75],[38.5,36.2],[39,35.95],[40.14,35.33],[40.9,34.5],[41.98,34.47],[42.83,33.64],[43.78,33.35],[44.3,32.8],[44.42,32.54],[44.7,32.0],[45.28,31.31],[46.1,30.96],[46.6,31.0],[47.43,31.0],[47.8,30.5],[48.47,29.97]],
   [[39.9,38.3],[40.23,37.91],[41.3,37.7],[42.18,37.33],[42.7,36.9],[43.13,36.36],[43.26,35.46],[43.88,34.2],[44.38,33.3],[45.0,33.0],[45.82,32.5],[46.6,32.0],[47.15,31.84],[47.43,31.0]],
   [[39.0,36.95],[39.05,36.5],[39.07,35.95]],[[30.85,28.8],[31.05,29],[31.2,29.6],[31.25,30.05]],[[31.25,30.05],[31,30.4],[30.75,30.8],[30.6,31.1],[30.45,31.45]],[[31.25,30.05],[31.3,30.4],[31.5,30.8],[31.7,31.2],[31.82,31.5]],[[35.65,33.25],[35.6,32.88]],[[35.57,32.7],[35.55,32.2],[35.55,31.77]],[[36.3,36.0],[36.4,35.5],[36.6,35.0],[36.7,34.6]]],
  lab:[['MESOPOTÂMIA',41.6,35.6,18],['CALDEIA',46.2,30.25,16],['PADÃ-ARÃ',40.1,36.6,15],['CANAÃ',35.05,32.55,14],['EGITO',31.3,29.4,18],['DESERTO DA ARÁBIA',40.5,31.3,18],['SÍRIA',37.4,34.6,16],['ASSÍRIA',43.9,36.9,15],['Mar Grande (Mediterrâneo)',32.6,33.9,16],['Golfo Pérsico',47.6,29.05,12],['Rio Eufrates',41.6,34.2,12],['Rio Tigre',44.6,33.8,12],['Rio Nilo',30.9,29.8,11],['CHIPRE',33.3,35.08,11]]},
 tribos:{b:[34.15,36.75,30.85,33.45],k:400,c:.847,bg:'land',
  sea:[[[34.15,31.22],[34.15,33.45],[35.3,33.45],[35.2,33.27],[35.1,33.09],[35.09,33.0],[35.07,32.92],[35.05,32.82],[34.96,32.83],[34.94,32.7],[34.89,32.5],[34.84,32.33],[34.75,32.05],[34.69,31.9],[34.64,31.8],[34.55,31.67],[34.45,31.52],[34.24,31.3]],
   [[35.52,32.87],[35.57,32.89],[35.63,32.86],[35.65,32.8],[35.63,32.72],[35.58,32.7],[35.53,32.76],[35.51,32.82]],
   [[35.47,31.77],[35.55,31.78],[35.59,31.6],[35.58,31.35],[35.53,31.18],[35.47,31.1],[35.4,31.18],[35.38,31.35],[35.42,31.5],[35.44,31.65]],
   [[35.59,33.1],[35.62,33.1],[35.62,33.04],[35.59,33.04]]],
  rivers:[[[35.63,33.25],[35.62,33.1],[35.6,32.98],[35.6,32.89]],[[35.57,32.7],[35.57,32.5],[35.55,32.3],[35.55,32.0],[35.54,31.78]],[[35.95,32.75],[35.75,32.7],[35.58,32.66]],[[36.05,32.25],[35.8,32.2],[35.55,32.12]],[[36.0,31.45],[35.75,31.47],[35.56,31.48]],[[35.25,32.6],[35.08,32.8]],[[35.5,31.1],[35.7,31.03],[35.95,30.98]]],
  lab:[['Mar Grande',34.45,32.6,20],['AMOM',36.45,31.95,15],['Rio Jaboque',36.12,32.3,11],['Rio Arnom',35.92,31.5,11],['Ribeiro de Zerede',35.95,31.06,11],['Mar da Galileia',35.9,32.88,12],['Mar Salgado (Mar Morto)',35.82,31.25,12],['Rio Jordão',35.7,32.3,12],['FILISTEUS',34.42,31.25,12],['MOABE',36.2,31.2,15],['FENÍCIA',35.22,33.4,12],['NEGUEBE',34.75,30.98,13]]},
 mediterraneo:{b:[11.5,38.6,30.5,42.6],k:68,c:.804,bg:'sea',
  land:[[[11.5,42.6],[11.5,42.3],[11.75,42.15],[12.25,41.75],[12.6,41.45],[13.05,41.22],[13.57,41.21],[13.95,40.98],[14.12,40.82],[14.25,40.84],[14.33,40.6],[14.75,40.68],[15,40.35],[15.28,40.03],[15.63,40.07],[15.8,39.75],[16.05,39.3],[16.1,38.98],[16.2,38.72],[15.85,38.67],[15.9,38.45],[15.72,38.25],[15.65,38.11],[16.06,37.92],[16.5,38.35],[17.13,39.08],[16.6,39.6],[16.5,39.75],[16.9,40.15],[17.24,40.47],[17.9,40.3],[17.99,40.05],[18.36,39.8],[18.49,40.15],[17.95,40.64],[16.87,41.13],[16.0,41.45],[16.18,41.9],[15.0,42.0],[14.21,42.46],[14.0,42.6]],
   [[15.65,38.27],[15.29,37.85],[15.09,37.5],[15.29,37.07],[15.13,36.69],[14.25,37.07],[13.94,37.1],[13.58,37.28],[13.08,37.5],[12.44,37.8],[12.51,38.02],[12.73,38.18],[13.36,38.13],[14.02,38.04],[15.24,38.27]],
   [[14.33,35.98],[14.57,35.83],[14.43,35.81],[14.18,35.9]],
   [[11.5,33.2],[12.08,32.93],[13.18,32.9],[14.26,32.65],[15.1,32.38],[15.35,31.8],[16.59,31.2],[17.6,30.5],[11.5,30.5]],
   [[18.0,42.6],[27.7,42.6],[27.9,42.2],[28.05,41.9],[28.2,41.55],[29.05,41.25],[29.6,41.18],[30.7,41.1],[31.42,41.28],[31.8,41.45],[32.38,41.75],[33.0,41.9],[33.76,41.98],[34.6,42.0],[35.15,42.03],[35.5,41.75],[35.95,41.7],[36.33,41.29],[36.7,41.35],[37.2,41.1],[38.0,40.95],[38.6,40.95],[38.6,30.5],[19.6,30.5],[20.07,32.12],[20.95,32.7],[22.64,32.77],[23.97,32.08],[25.15,31.57],[27.24,31.35],[28.95,30.83],[29.9,31.2],[30.4,31.45],[31.0,31.6],[31.8,31.52],[32.3,31.27],[33.1,31.1],[33.8,31.13],[34.45,31.5],[34.75,32.05],[34.89,32.5],[34.96,32.83],[35.07,32.92],[35.2,33.27],[35.37,33.56],[35.48,33.9],[35.64,34.12],[35.84,34.45],[35.88,34.89],[35.77,35.52],[35.85,35.85],[35.93,36.08],[36.17,36.58],[36.2,36.82],[35.79,36.77],[35.38,36.57],[34.63,36.8],[33.95,36.3],[32.85,36.02],[32,36.54],[31.4,36.77],[30.7,36.88],[30.57,36.6],[30.4,36.2],[29.64,36.2],[29.32,36.27],[29.1,36.62],[28.8,36.7],[28.27,36.85],[28.0,36.75],[27.37,36.69],[28.05,36.95],[27.4,37.03],[27.27,37.38],[27.3,37.55],[27.25,37.86],[26.6,38.1],[26.3,38.32],[26.75,38.4],[27.14,38.42],[26.75,38.67],[26.88,39.07],[26.69,39.3],[27.0,39.58],[26.34,39.49],[26.07,39.48],[26.16,39.75],[26.2,40.0],[26.18,40.05],[26.08,40.72],[25.87,40.85],[25.0,40.95],[24.41,40.93],[23.85,40.78],[24.0,40.45],[24.4,40.15],[23.9,40.3],[23.85,39.98],[23.4,40.25],[23.55,39.95],[23.35,39.95],[23.0,40.4],[22.94,40.64],[22.6,40.27],[22.6,40.0],[22.94,39.36],[23.25,39.15],[22.9,39.05],[22.6,38.85],[23.2,38.6],[23.65,38.35],[24.0,38.12],[24.06,37.71],[24.03,37.65],[23.75,37.86],[23.63,37.94],[23.35,38.0],[23.0,37.93],[23.15,37.63],[23.45,37.5],[23.25,37.38],[22.8,37.57],[22.75,37.2],[23.05,36.69],[23.2,36.44],[22.57,36.76],[22.48,36.39],[22.1,37.02],[21.95,36.8],[21.7,36.82],[21.67,37.25],[21.3,37.6],[21.15,37.94],[21.38,38.17],[21.73,38.25],[22.08,38.25],[22.93,37.94],[22.95,38.1],[22.6,38.15],[22.4,38.43],[21.83,38.39],[21.4,38.35],[21.1,38.6],[20.75,38.95],[20.27,39.5],[20.0,39.87],[19.3,40.4],[19.48,40.45],[19.45,41.32],[19.1,42.0],[18.5,42.45]],
   [[32.28,35.05],[32.4,34.75],[33.0,34.57],[33.63,34.9],[34.08,34.96],[33.95,35.13],[34.1,35.4],[34.58,35.69],[33.9,35.43],[33.32,35.34],[32.92,35.4],[32.85,35.2],[32.4,35.15]],
   [[23.55,35.6],[23.7,35.5],[24.0,35.52],[24.47,35.37],[25.13,35.34],[25.72,35.19],[26.1,35.2],[26.31,35.3],[26.2,35.0],[25.73,35.0],[25.0,34.95],[24.81,34.93],[24.69,35.1],[24.1,35.2],[23.6,35.25],[23.52,35.3]],
   [[28.22,36.45],[28.08,36.09],[27.76,35.88],[27.72,36.15],[27.95,36.35]],[[26.95,36.72],[27.1,36.85],[27.35,36.9],[27.2,36.75]],[[26.6,37.75],[26.95,37.8],[27.05,37.7],[26.8,37.65],[26.6,37.65]],[[25.85,38.55],[26.15,38.6],[26.15,38.25],[25.95,38.2],[25.85,38.35]],[[25.85,39.3],[26.2,39.4],[26.6,39.35],[26.55,39.05],[26.2,39.0],[25.95,39.1]],
   [[22.85,38.95],[23.3,38.85],[23.75,38.6],[24.2,38.5],[24.6,38.15],[24.25,38.0],[24.0,38.3],[23.6,38.45],[23.2,38.65],[22.8,38.85]],[[19.65,39.8],[20.0,39.7],[20.1,39.4],[19.9,39.45],[19.6,39.7]],[[20.4,38.35],[20.6,38.4],[20.8,38.1],[20.45,38.1],[20.35,38.25]],[[20.7,37.9],[20.95,37.75],[20.85,37.65],[20.65,37.8]],[[25.45,40.5],[25.65,40.5],[25.62,40.42],[25.45,40.43]]],
  sea:[[[26.18,40.05],[26.4,40.22],[26.7,40.42],[27.0,40.6],[27.5,40.97],[28.2,41.03],[28.98,41.02],[29.05,41.22],[29.12,41.2],[29.1,41.0],[29.4,40.8],[29.9,40.72],[29.3,40.68],[28.9,40.38],[28.0,40.38],[27.3,40.38],[26.7,40.2],[26.4,40.12],[26.22,39.98]]],
  lab:[['Mar Mediterrâneo',19.5,34.2,22],['Mar Egeu',25.0,38.9,16],['Mar Jônico',18.4,37.6,16],['Mar Adriático',16.9,42.25,13],['Mar Negro',31.6,42.3,15],['ITÁLIA',15.6,40.7,16],['SICÍLIA',14.2,37.6,12],['MACEDÔNIA',22.3,41.15,14],['ACAIA',22.15,37.55,13],['ÁSIA',28.9,38.5,15],['GALÁCIA',32.9,39.6,14],['CILÍCIA',34.4,37.35,12],['SÍRIA',36.55,35.1,13],['LÍCIA',29.8,36.62,11],['FRÍGIA',30.7,38.7,12],['CHIPRE',33.3,35.08,11],['CRETA',24.9,35.18,11],['JUDEIA',35.25,31.2,11],['EGITO',30.9,30.75,14],['LÍBIA',22.5,31.5,14],['TRÁCIA',26.6,41.6,13]]}
};
const PROJ=id=>{const D=DRAWN[id],[l0,l1,a0,a1]=D.b;return(lon,lat)=>[(lon-l0)*D.k*D.c,(a1-lat)*D.k]};
const drawnSize=id=>{if(!DRAWN[id])return[CUSTOM[id].w,CUSTOM[id].h];const D=DRAWN[id],[l0,l1,a0,a1]=D.b;return[Math.round((l1-l0)*D.k*D.c),Math.round((a1-a0)*D.k)]};
const SVGCACHE={};
function drawnSVG(id){
  if(SVGCACHE[id])return SVGCACHE[id];
  if(!DRAWN[id])return SVGCACHE[id]=CUSTOM[id].svg();
  const D=DRAWN[id],pj=PROJ(id),[W,H]=drawnSize(id);
  const P=a=>a.map(([x,y])=>pj(x,y).map(n=>n.toFixed(1)).join(',')).join(' ');
  const sea='#bcd6df',land='#efe3c4',edge='#7fa7b5';
  const L=(D.land||[]).map(a=>`<polygon points="${P(a)}" fill="${land}" stroke="${edge}" stroke-width="1.2"/>`),
    S=(D.sea||[]).map(a=>`<polygon points="${P(a)}" fill="${sea}"/><polygon points="${P(a)}" fill="url(#wv-${id})" stroke="${edge}" stroke-width="1.2"/>`);
  const fills=D.bg=='land'?[...S,...L]:[...L,...S];
  const svg=`<svg class="base" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs>
  <pattern id="wv-${id}" width="14" height="8" patternUnits="userSpaceOnUse"><path d="M0 6 Q3.5 3 7 6 T14 6" fill="none" stroke="#a7c6d1" stroke-width=".8"/></pattern></defs>
  <rect width="${W}" height="${H}" fill="${D.bg=='sea'?sea:land}"/>${D.bg=='sea'?`<rect width="${W}" height="${H}" fill="url(#wv-${id})"/>`:''}
  ${fills.join('')}
  ${(D.rivers||[]).map(r=>`<polyline points="${P(r)}" fill="none" stroke="#6f9fb0" stroke-width="1.8" stroke-linejoin="round"/>`).join('')}
  ${(D.wadis||[]).map(r=>`<polyline points="${P(r)}" fill="none" stroke="#6f9fb0" stroke-width="1" stroke-dasharray="3 3"/>`).join('')}
  ${(D.mts||[]).length?`<path d="${D.mts.map(([x,y])=>{const[a,b]=pj(x,y);return`M${a-9},${b+6}l9,-13l9,13`}).join('')}" fill="none" stroke="#b49a6a" stroke-width="1.3"/>`:''}
  ${D.lab.map(([t,x,y,s])=>{const[a,b]=pj(x,y);const big=t==t.toUpperCase();return`<text x="${a.toFixed(1)}" y="${b.toFixed(1)}" text-anchor="middle" font-size="${s}" fill="${big?'#8a6d3b':'#3f6f80'}" font-style="${big?'normal':'italic'}" letter-spacing="${big?3:0}" font-family="Literata,Georgia,serif">${t}</text>`}).join('')}
  <rect x=".5" y=".5" width="${W-1}" height="${H-1}" fill="none" stroke="#b49a6a"/></svg>`;
  return SVGCACHE[id]=svg;
}
const SHEP='William R. Shepherd, Historical Atlas, Nova York, Henry Holt and Company, 1923 (domínio público). Digitalização: Perry-Castañeda Library, Universidade do Texas em Austin.';
const BASES={
 palestina:{img:'mapas/palestina.jpg',w:1808,h:2307,cr:SHEP},
 'asia-menor':{img:'mapas/asia-menor.jpg',w:2350,h:1547,cr:SHEP},
 'oriente-1450ac':{img:'mapas/oriente-1450ac.jpg',w:1137,h:1797,cr:SHEP},
 'imperio-assirio':{img:'mapas/imperio-assirio.jpg',w:1821,h:1127,cr:SHEP},
 'imperios-600ac':{img:'mapas/imperios-600ac.jpg',w:1306,h:735,cr:SHEP},
 'imperio-persa':{img:'mapas/imperio-persa.jpg',w:1314,h:635,cr:SHEP},
 'expansao-roma':{img:'mapas/expansao-roma.jpg',w:2302,h:1812,cr:SHEP},
 sinai:{svg:'sinai'},crescente:{svg:'crescente'},tribos:{svg:'tribos'},mediterraneo:{svg:'mediterraneo'}
};
for(const k in BASES){const B=BASES[k];if(B.svg){[B.w,B.h]=drawnSize(B.svg);B.cr='Mapa desenhado para a Bíblia Aberta para Todos. Litorais simplificados; posições e fronteiras aproximadas.'}}
// Rotas: lugares (x,y no mapa de base), ordem do percurso e passos com versículos.
// c: 1 = local provável, 0 = local incerto
const ROUTES={
 'mapa-exodo':{t:'O Êxodo e a peregrinação no deserto',base:'sinai',books:['exodo','numeros','deuteronomio','josue'],
  intro:'Um povo escravo sai do Egito, atravessa o mar e caminha 40 anos até a Terra Prometida. Siga cada parada, do primeiro acampamento à entrada em Canaã.',legend:'A maioria dos acampamentos não tem localização confirmada; a linha mostra uma rota possível, não estradas exatas.',
  P:{ram:['Ramessés',31.83,30.8,1],suc:['Sucote',32.1,30.55,1],eta:['Etã',32.33,30.44,0],mar:['Travessia do mar',32.45,30.22,0],mara:['Mara',32.88,29.47,0],elim:['Elim',33.05,29.2,0],sim:['Deserto de Sim',33.25,28.85,0],ref:['Refidim',33.62,28.67,0],sinai:['Monte Sinai',33.97,28.54,0],cades:['Cades-Barneia',34.43,30.62,1],ez:['Eziom-Geber',34.98,29.53,1],hor:['Monte Hor',35.4,30.32,0],edom:['',35.95,30.55],arnom:['Ribeiro de Arnom',35.78,31.45,1],nebo:['Monte Nebo',35.72,31.77,1],jer:['Jericó',35.44,31.87,1]},
  path:['ram','suc','eta','mar','mara','elim','sim','ref','sinai','cades','ez','hor','edom','arnom','nebo','jer'],
  S:[['ram','A saída do Egito','Depois da última praga, os israelitas deixam Ramessés, cidade do delta do Nilo onde tinham trabalhado como escravos.',['exodo',12,37,37]],
   ['suc','Primeiro acampamento','Em Sucote o povo faz a primeira parada, ainda dentro da região de Gósen.',['exodo',13,20,20]],
   ['eta','Na entrada do deserto','Em Etã, Deus passa a guiar o povo com uma coluna de nuvem de dia e de fogo à noite.',['exodo',13,21,22]],
   ['mar','O mar se abre','Encurralados pelo exército do faraó, os israelitas atravessam o mar em terra seca. O ponto exato da travessia é desconhecido.',['exodo',14,21,22]],
   ['mara','Água amarga','Três dias depois, em Mara, a água amarga fica doce quando Moisés lança nela um pedaço de madeira.',['exodo',15,23,25]],
   ['elim','Doze fontes','Elim era um oásis com doze fontes e setenta palmeiras, onde o povo descansa.',['exodo',15,27,27]],
   ['sim','Maná e codornizes','No deserto de Sim, Deus envia codornizes ao entardecer e o maná pela manhã.',['exodo',16,13,15]],
   ['ref','Água da rocha','Em Refidim, Moisés bate na rocha e dela sai água para o povo.',['exodo',17,5,6]],
   ['sinai','O monte de Deus','No Sinai, Deus desce sobre o monte e entrega a sua Lei a Moisés. A identificação com o Jebel Musa é tradicional.',['exodo',19,18,20]],
   ['cades','Quarenta anos','De Cades-Barneia saem os espiões para Canaã. Por causa da incredulidade do povo, a peregrinação dura quarenta anos.',['numeros',14,33,34]],
   ['ez','No golfo de Ácaba','Durante os anos no deserto, o povo acampa em Eziom-Geber, à beira do golfo, e volta depois para Cades.',['numeros',33,35,36]],
   ['hor','A morte de Arão','No monte Hor, na fronteira de Edom, Arão morre e Eleazar, seu filho, assume o sacerdócio.',['numeros',20,27,28]],
   ['arnom','A fronteira de Moabe','Contornando Edom, Israel chega ao ribeiro de Arnom, que separava Moabe dos amorreus.',['numeros',21,13,13]],
   ['nebo','Vendo a Terra Prometida','Do alto do monte Nebo, Moisés vê a terra que Deus havia prometido, antes de morrer.',['deuteronomio',34,1,4]],
   ['jer','A entrada em Canaã','Sob o comando de Josué, as águas do Jordão param e o povo atravessa diante de Jericó.',['josue',3,16,17]]]},
 'mapa-jesus':{t:'A vida e o ministério de Jesus',base:'palestina',books:['mateus','marcos','lucas','joao'],
  intro:'Os principais lugares por onde Jesus passou, do nascimento em Belém ao encontro com os discípulos em Emaús. A ordem segue de forma aproximada a narrativa dos Evangelhos.',
  P:{bel:['Belém',753,1673,1],naz:['Nazaré',827,1002,1],jor:['Rio Jordão',1025,1605,0],des:['Deserto da Judeia',900,1760,0],cana:['Caná',897,967,0],caf:['Cafarnaum',1040,858,1],gal:['Mar da Galileia',1050,915,1],bet:['Betsaida',1088,860,1],ces:['Cesareia de Filipe',1118,611,1],tab:['Monte Tabor',898,1001,0],sic:['Sicar',860,1317,1],jerico:['Jericó',980,1576,1],btn:['Betânia',850,1657,1],jrs:['Jerusalém',835,1634,1],ema:['Emaús',794,1615,0]},
  path:['bel','naz','jor','des','cana','caf','gal','bet','ces','tab','sic','jerico','btn','jrs','ema'],
  S:[['bel','O nascimento','José e Maria viajam de Nazaré a Belém, a cidade de Davi, onde Jesus nasce.',['lucas',2,4,7]],
   ['naz','A infância','Jesus cresce em Nazaré, uma pequena aldeia da Galileia.',['lucas',2,39,40]],
   ['jor','O batismo','João batiza Jesus no rio Jordão, e a voz do céu o declara Filho amado.',['mateus',3,16,17]],
   ['des','A tentação','Conduzido pelo Espírito, Jesus jejua quarenta dias no deserto e é tentado.',['mateus',4,1,2]],
   ['cana','O primeiro milagre','Numa festa de casamento em Caná, Jesus transforma água em vinho.',['joao',2,11,11]],
   ['caf','A base na Galileia','Cafarnaum, à beira do lago, torna-se o centro do ministério de Jesus.',['lucas',4,31,32]],
   ['gal','A tempestade acalmada','No mar da Galileia, Jesus repreende o vento e as ondas.',['marcos',4,39,41]],
   ['bet','A multidão alimentada','Perto de Betsaida, Jesus recebe a multidão, ensina e cura os doentes.',['lucas',9,10,11]],
   ['ces','“Quem dizem que eu sou?”','Na região de Cesareia de Filipe, Pedro declara que Jesus é o Cristo.',['mateus',16,13,16]],
   ['tab','A transfiguração','Num monte alto, Jesus é transfigurado diante de três discípulos. A tradição o identifica com o monte Tabor.',['mateus',17,1,2]],
   ['sic','A mulher samaritana','No poço de Jacó, em Sicar, Jesus conversa com uma mulher de Samaria.',['joao',4,5,7]],
   ['jerico','Zaqueu desce da árvore','Em Jericó, a caminho de Jerusalém, Jesus se hospeda na casa de Zaqueu.',['lucas',19,1,5]],
   ['btn','“Lázaro, venha para fora!”','Em Betânia, perto de Jerusalém, Jesus ressuscita o seu amigo Lázaro.',['joao',11,43,44]],
   ['jrs','A entrada em Jerusalém','A multidão recebe Jesus em Jerusalém com gritos de “Hosana!”. Ali ele morre e ressuscita.',['mateus',21,9,10]],
   ['ema','O caminho de Emaús','Depois da ressurreição, dois discípulos reconhecem Jesus quando ele parte o pão. A localização de Emaús é incerta.',['lucas',24,30,31]]]},
 'mapa-paulo':{t:'A primeira viagem missionária de Paulo',base:'asia-menor',books:['atos','galatas'],
  intro:'Paulo e Barnabé partem de Antioquia da Síria, passam por Chipre e pelas cidades da Ásia Menor, e voltam pelo mesmo caminho fortalecendo as novas igrejas (Atos 13 e 14).',
  P:{ant:['Antioquia da Síria',1286,922,1],sel:['Selêucia',1267,945,1],sal:['Salamina',1048,1066,1],paf:['Pafos',871,1126,1],per:['Perge',693,806,1],pis:['Antioquia da Pisídia',687,630,1],ico:['Icônio',878,708,1],lis:['Listra',862,748,1],der:['Derbe',906,787,1],ata:['Atália',689,851,1]},
  path:['ant','sel','sal','paf','per','pis','ico','lis','der','lis','ico','pis','per','ata','ant'],
  S:[['ant','O envio','Na igreja de Antioquia, o Espírito Santo separa Barnabé e Saulo para a missão.',['atos',13,2,3]],
   ['sel','Rumo ao mar','Eles descem ao porto de Selêucia e embarcam para a ilha de Chipre.',['atos',13,4,4]],
   ['sal','Chipre','Em Salamina, pregam nas sinagogas, com João Marcos como ajudante.',['atos',13,5,5]],
   ['paf','O governador crê','Em Pafos, o mágico Elimas fica cego, e o governador Sérgio Paulo crê.',['atos',13,11,12]],
   ['per','Na Panfília','Chegando a Perge, João Marcos deixa o grupo e volta para Jerusalém.',['atos',13,13,13]],
   ['pis','Luz para os gentios','Em Antioquia da Pisídia, a mensagem é rejeitada por muitos judeus e recebida com alegria pelos gentios.',['atos',13,47,49]],
   ['ico','Fé e perseguição','Muitos creem em Icônio, mas a oposição obriga os apóstolos a fugir.',['atos',14,1,3]],
   ['lis','Um paralítico anda','Em Listra, Paulo cura um homem que nunca tinha andado. Depois é apedrejado.',['atos',14,8,10]],
   ['der','Hora de voltar','Em Derbe, fazem muitos discípulos e decidem voltar pelas mesmas cidades.',['atos',14,20,21]],
   ['ico','O caminho de volta','Passando de novo por Listra, Icônio e Antioquia, fortalecem os discípulos e escolhem presbíteros.',['atos',14,22,23]],
   ['ata','O último porto','Depois de pregar em Perge, seguem para o porto de Atália.',['atos',14,24,25]],
   ['ant','De volta a Antioquia','Ao chegar, reúnem a igreja e contam como Deus abriu a porta da fé aos gentios.',['atos',14,26,27]]]}
};
// Atlas: mapas para ver e ampliar
const ATLAS={
 'atlas-palestina':{t:'A Palestina antiga',base:'palestina',books:['josue','juizes','1-samuel','2-samuel','1-reis','mateus','marcos','lucas','joao'],d:'Mapa de referência da terra de Israel, com plantas de Jerusalém e quadros menores sobre o reino de Davi e Salomão, os reinos de Israel e Judá e as tribos no tempo de Josué e dos juízes.',
   desc:'A terra de Israel do tempo dos reis ao tempo de Jesus, com a Galileia, a Samaria, a Judeia e as terras além do Jordão. Quadros menores mostram a planta de Jerusalém, o reino de Davi e Salomão, os reinos de Israel e Judá e as tribos no tempo de Josué.',
   itens:['Fenícia', 'Galileia', 'Samaria', 'Judeia', 'Idumeia', 'Pereia', 'Gileade', 'Basã', 'Moabe', 'Edom', 'Jerusalém', 'Belém', 'Nazaré', 'Cafarnaum', 'Jericó', 'Hebrom', 'Siquém', 'Cesareia', 'Tiro', 'Sidom', 'Damasco', 'Gaza']},
 'atlas-oriente':{t:'O Egito e o Oriente por volta de 1450 a.C.',base:'oriente-1450ac',books:['genesis','exodo'],d:'O mundo antigo nos tempos dos patriarcas e do Êxodo: Egito, Canaã, Mesopotâmia e o mar Egeu.',
   desc:'O Egito, Canaã e a Mesopotâmia por volta de 1450 a.C., na época do Êxodo. Em cima, a Grécia, Creta e o mar Egeu; num quadro menor, o delta do Nilo com a terra de Gósen.',
   itens:['Egito', 'Canaã', 'Fenícia', 'Hititas', 'Mesopotâmia', 'Assíria', 'Babilônia', 'Elão', 'Midiã', 'Creta', 'Chipre', 'Monte Sinai', 'Gósen', 'Mênfis', 'Tebas', 'Nínive', 'Ur', 'Damasco', 'Megido', 'Gaza']},
 'atlas-assiria':{t:'O Império Assírio (750–625 a.C.)',base:'imperio-assirio',books:['2-reis','isaias','jonas','naum'],d:'A Assíria no auge, quando conquistou o Reino do Norte, Israel, em 722 a.C.',
   desc:'O Império Assírio entre 750 e 625 a.C., da Mesopotâmia até o Egito, na época em que conquistou Israel. Mostra também a Grécia, a Itália e as colônias gregas e fenícias no mar Mediterrâneo.',
   itens:['Império Assírio', 'Egito', 'Judá', 'Edom', 'Moabe', 'Fenícia', 'Medos', 'Lídia', 'Grécia', 'Chipre', 'Nínive', 'Babilônia', 'Harã', 'Carquemis', 'Damasco', 'Samaria', 'Jerusalém']},
 'atlas-babilonia':{t:'Os impérios por volta de 600 a.C.',base:'imperios-600ac',books:['2-reis','jeremias','ezequiel','daniel'],d:'A Babilônia de Nabucodonosor, o Egito e a Média na época do exílio de Judá.',
   desc:'Os grandes impérios por volta de 600 a.C., na época do exílio de Judá: o caldeu, com a Babilônia, o medo, o lídio e o egípcio.',
   itens:['Império Caldeu (Babilônia)', 'Império Medo', 'Império Lídio', 'Egito', 'Arábia', 'Armênia', 'Pérsia', 'Babilônia', 'Jerusalém', 'Damasco', 'Nínive', 'Carquemis', 'Susã', 'Ecbátana', 'Sardes', 'Tebas']},
 'atlas-persia':{t:'O Império Persa (cerca de 500 a.C.)',base:'imperio-persa',books:['esdras','neemias','ester','ageu'],d:'O império que permitiu a volta dos judeus e a reconstrução do templo.',
   desc:'O Império Persa por volta de 500 a.C., no reinado de Dario I, do Egito e da Líbia até a Índia. Uma linha mostra a estrada real, que ia de Sardes a Susã.',
   itens:['Pérsia', 'Média', 'Babilônia', 'Assíria', 'Egito', 'Líbia', 'Lídia', 'Capadócia', 'Armênia', 'Arábia', 'Susã', 'Persépolis', 'Ecbátana', 'Sardes', 'Jerusalém', 'Damasco', 'Tiro', 'Mênfis']},
 'atlas-roma':{t:'A expansão do Império Romano',base:'expansao-roma',books:['lucas','atos','romanos'],d:'O mundo romano em que nasceu a igreja e por onde viajaram os apóstolos.',
   desc:'O crescimento de Roma de 264 a.C. até 180 d.C., da Britânia à Mesopotâmia, com as províncias do império. Quadros menores mostram os arredores de Roma e as plantas de Cartago e de Alexandria.',
   itens:['Itália', 'Gália', 'Hispânia', 'Britânia', 'Germânia', 'Macedônia', 'Acaia', 'Ásia', 'Galácia', 'Capadócia', 'Cilícia', 'Síria', 'Judeia', 'Egito', 'Império dos Partos', 'Roma', 'Atenas', 'Filipos', 'Tessalônica', 'Antioquia', 'Jerusalém', 'Alexandria', 'Cartago']},
 'atlas-asia':{t:'A Ásia Menor sob gregos e romanos',base:'asia-menor',books:['atos','galatas','efesios','colossenses','apocalipse'],d:'As províncias e cidades por onde Paulo viajou e onde ficavam as sete igrejas do Apocalipse.',
   desc:'A Ásia Menor e a Síria no tempo dos gregos e dos romanos, com as divisões das províncias romanas. O mapa vai do mar Egeu até a Mesopotâmia e a Babilônia.',
   itens:['Mísia', 'Lídia', 'Cária', 'Lícia', 'Panfília', 'Pisídia', 'Licaônia', 'Galácia', 'Frígia', 'Bitínia', 'Ponto', 'Capadócia', 'Cilícia', 'Síria', 'Chipre', 'Éfeso', 'Esmirna', 'Pérgamo', 'Tiatira', 'Sardes', 'Filadélfia', 'Laodiceia', 'Antioquia', 'Icônio', 'Listra', 'Derbe', 'Tarso', 'Trôade']}
};
// ===== Novas rotas: Abraão, viagens de Paulo, tribos =====
const MED={ant:['Antioquia da Síria',36.16,36.2,1],sel:['Selêucia',35.93,36.12,1],tar:['Tarso',34.9,36.92,1],der:['Derbe',33.37,37.35,1],lis:['Listra',32.35,37.58,1],ico:['Icônio',32.49,37.87,1],pis:['Antioquia da Pisídia',31.19,38.31,1],gal:['Galácia e Frígia',31.9,38.9,1],mis:['',28.6,39.6],tro:['Trôade',26.16,39.75,1],sam:['',25.53,40.47],nea:['Neápolis',24.41,40.94,1],fil:['Filipos',24.29,41.01,1],anf:['',23.84,40.82],tes:['Tessalônica',22.94,40.64,1],ber:['Bereia',22.2,40.52,1,'l'],ate:['Atenas',23.73,37.98,1],cor:['Corinto',22.88,37.91,1,'l'],cen:['',23.0,37.88],efe:['Éfeso',27.34,37.94,1],ces:['Cesareia',34.89,32.5,1,'l'],jrs:['Jerusalém',35.23,31.78,1,'l'],ass:['',26.34,39.49],mit:['',26.55,39.1],qui:['',26.1,38.35],mil:['Mileto',27.28,37.53,1],cos:['',27.29,36.89],rod:['Rodes',28.23,36.44,1],pat:['',29.32,36.27],tir:['Tiro',35.2,33.27,1],ptl:['',35.08,32.92],sid:['Sidom',35.37,33.56,1],chn:['',33.8,35.95],mir:['Mirra',29.98,36.26,1],cni:['Cnido',27.37,36.69,1],sal:['',26.3,35.32],bon:['Bons Portos',24.79,34.9,1],cla:['',24.1,34.8],tem:['A tempestade',19.5,35.1,0],mal:['Malta',14.4,35.9,1],sir:['Siracusa',15.29,37.07,1],reg:['Régio',15.65,38.11,1],put:['Potéoli',14.12,40.82,1,'l'],rom:['Roma',12.48,41.9,1]};
Object.assign(ROUTES,{
 'mapa-abraao':{t:'A caminhada de Abraão',base:'crescente',zoom:3.2,books:['genesis','hebreus'],
  intro:'Deus chama Abraão a deixar tudo e partir sem saber para onde. Acompanhe a viagem de mais de 1.500 km, de Ur até Canaã.',legend:'A linha segue o caminho mais provável pelos vales dos rios, não estradas exatas.',
  P:{ur:['Ur dos caldeus',46.1,30.96,1],w1:['',44.4,32.6],w2:['',40.9,34.5],w3:['',39.6,35.6],har:['Harã',39.03,36.87,1],dam:['',36.3,33.5],siq:['Siquém',35.28,32.21,1],bet:['Betel',35.22,31.93,1,'l'],w4:['',34.8,31.1],w5:['',33.0,30.95],egi:['Egito',31.7,30.65,1],heb:['Hebrom (Manre)',35.1,31.53,1],da:['Dã',35.65,33.25,1],sal:['Salém / Moriá (Jerusalém)',35.23,31.78,1],sod:['Sodoma',35.42,31.05,0],ger:['Gerar',34.6,31.38,0,'l'],ber:['Berseba',34.8,31.25,1]},
  path:['ur','w1','w2','w3','har','dam','siq','bet','w4','w5','egi','w5','w4','bet','heb','da','sal','heb','sod','ger','ber','sal','ber','heb'],
  S:[['ur','A partida de Ur','Terá sai de Ur dos caldeus com o filho Abrão, a nora Sarai e o neto Ló, rumo a Canaã.',['genesis',11,31,31]],
   ['har','O chamado em Harã','Em Harã, Deus chama Abrão a deixar a sua terra e promete fazer dele uma grande nação.',['genesis',12,1,3]],
   ['siq','A promessa da terra','Em Siquém, junto ao carvalho de Moré, Deus promete dar aquela terra aos descendentes de Abrão.',['genesis',12,6,7]],
   ['bet','Um altar entre Betel e Ai','Abrão arma a sua tenda nas montanhas e constrói um altar ao Senhor.',['genesis',12,8,8]],
   ['egi','A fome e a descida ao Egito','Por causa da fome em Canaã, Abrão desce ao Egito por um tempo.',['genesis',12,10,10]],
   ['bet','Abrão e Ló se separam','De volta a Betel, Ló escolhe o vale do Jordão, e Deus renova a promessa a Abrão.',['genesis',13,14,15]],
   ['heb','Os carvalhos de Manre','Abrão se estabelece perto de Hebrom e ali constrói outro altar.',['genesis',13,18,18]],
   ['da','O resgate de Ló','Abrão persegue os reis que levaram Ló e os alcança em Dã.',['genesis',14,14,15]],
   ['sal','Melquisedeque','Na volta, Melquisedeque, rei de Salém e sacerdote do Deus Altíssimo, abençoa Abrão.',['genesis',14,18,19]],
   ['sod','Sodoma e Gomorra','Depois de interceder por elas, Abraão vê de longe a destruição das cidades da planície. A localização exata é desconhecida.',['genesis',19,27,28]],
   ['ger','Em Gerar','Abraão viaja para o sul e vive por um tempo em Gerar, terra dos filisteus.',['genesis',20,1,1]],
   ['ber','O poço do juramento','Em Berseba, Abraão faz aliança com Abimeleque e invoca o nome do Deus eterno.',['genesis',21,31,33]],
   ['sal','O monte Moriá','Deus prova Abraão pedindo Isaque em sacrifício, e provê um carneiro no lugar dele. A tradição identifica Moriá com o monte do templo, em Jerusalém.',['genesis',22,1,2]],
   ['heb','A sepultura em Macpela','Abraão morre em boa velhice e é sepultado com Sara na caverna de Macpela, perto de Manre.',['genesis',25,8,10]]]},
 'mapa-paulo-2':{t:'A segunda viagem missionária de Paulo',base:'mediterraneo',zoom:2.4,books:['atos','filipenses','1-tessalonicenses','1-corintios'],
  intro:'Com Silas, Paulo visita as igrejas da Ásia Menor e, guiado por uma visão, leva o evangelho pela primeira vez à Europa (Atos 15:36 a 18:22).',
  P:MED,path:['ant','tar','der','lis','ico','pis','mis','tro','sam','nea','fil','anf','tes','ber','ate','cor','cen','efe','ces','jrs','ant'],
  S:[['ant','A partida com Silas','Depois de se separar de Barnabé, Paulo escolhe Silas e parte para fortalecer as igrejas.',['atos',15,40,41]],
   ['lis','Um novo companheiro','Em Listra, Timóteo se junta à equipe missionária.',['atos',16,1,3]],
   ['tro','A visão do macedônio','Em Trôade, Paulo vê em visão um homem da Macedônia pedindo ajuda.',['atos',16,9,10]],
   ['fil','A primeira convertida em Filipos','Em Filipos, Lídia, vendedora de púrpura, crê e é batizada com a sua família.',['atos',16,14,15]],
   ['tes','Três sábados na sinagoga','Durante três sábados, Paulo argumenta na sinagoga e muitos creem.',['atos',17,2,4]],
   ['ber','Os bereanos','Em Bereia, o povo examina as Escrituras todos os dias para ver se o que ouvia era verdade.',['atos',17,11,12]],
   ['ate','O Areópago','Em Atenas, Paulo fala sobre o “Deus desconhecido” aos filósofos.',['atos',17,22,23]],
   ['cor','Um ano e meio em Corinto','Encorajado por uma visão do Senhor, Paulo fica em Corinto ensinando a Palavra.',['atos',18,9,11]],
   ['efe','Uma breve parada em Éfeso','Paulo prega na sinagoga de Éfeso e promete voltar, se Deus quiser.',['atos',18,19,21]],
   ['ces','Missão cumprida','Paulo desembarca em Cesareia, visita a igreja em Jerusalém e volta para Antioquia.',['atos',18,22,22]]]},
 'mapa-paulo-3':{t:'A terceira viagem missionária de Paulo',base:'mediterraneo',zoom:2.4,books:['atos','efesios','2-corintios','romanos'],
  intro:'Paulo passa quase três anos em Éfeso, visita de novo a Macedônia e a Grécia e termina a viagem em Jerusalém (Atos 18:23 a 21:17).',
  P:MED,path:['ant','tar','der','lis','ico','pis','gal','efe','tro','fil','tes','ber','cor','ber','tes','fil','tro','ass','mit','qui','mil','cos','rod','pat','tir','ptl','ces','jrs'],
  S:[['ant','Pelas igrejas da Galácia','Paulo sai de Antioquia e percorre a Galácia e a Frígia fortalecendo os discípulos.',['atos',18,23,23]],
   ['efe','Dois anos em Éfeso','Paulo ensina na escola de Tirano, e Deus faz milagres extraordinários por meio dele.',['atos',19,10,11]],
   ['fil','Pela Macedônia','Depois do tumulto em Éfeso, Paulo parte para a Macedônia encorajando as igrejas.',['atos',20,1,2]],
   ['cor','Três meses na Grécia','Paulo passa três meses na Grécia e decide voltar pela Macedônia.',['atos',20,3,3]],
   ['tro','Êutico','Em Trôade, um jovem cai da janela durante a pregação e é trazido de volta à vida.',['atos',20,9,10]],
   ['mil','A despedida em Mileto','Paulo se despede dos presbíteros de Éfeso, que choram ao vê-lo partir.',['atos',20,36,38]],
   ['tir','Um aviso dos irmãos','Os discípulos de Tiro, guiados pelo Espírito, pedem que Paulo não suba a Jerusalém.',['atos',21,4,5]],
   ['ces','Pronto até para morrer','Em Cesareia, Paulo diz estar pronto não só para ser preso, mas até para morrer pelo Senhor.',['atos',21,13,13]],
   ['jrs','A chegada a Jerusalém','Os irmãos de Jerusalém recebem Paulo com alegria.',['atos',21,17,17]]]},
 'mapa-roma':{t:'A viagem de Paulo a Roma',base:'mediterraneo',zoom:2,books:['atos'],
  intro:'Preso, Paulo apela para César e é levado de navio a Roma. A viagem inclui uma tempestade de duas semanas e um naufrágio em Malta (Atos 27 e 28).',
  P:MED,path:['ces','sid','chn','mir','cni','sal','bon','cla','tem','mal','sir','reg','put','rom'],
  S:[['ces','O embarque','Paulo e outros presos são entregues a um oficial romano e embarcam rumo à Itália.',['atos',27,1,2]],
   ['sid','Um oficial bondoso','O oficial trata Paulo com bondade e o deixa visitar os amigos.',['atos',27,3,3]],
   ['mir','Troca de navio','Em Mirra, na Lícia, embarcam num navio de Alexandria que ia para a Itália.',['atos',27,5,6]],
   ['bon','Um aviso ignorado','Com muita dificuldade, chegam a Bons Portos, em Creta. Paulo aconselha a esperar o inverno ali.',['atos',27,8,10]],
   ['tem','Duas semanas à deriva','Um vento violento arrasta o navio por catorze dias, mas um anjo promete a Paulo que ninguém morrerá.',['atos',27,22,24]],
   ['mal','O naufrágio em Malta','Todos chegam salvos à ilha, e os moradores os recebem com bondade.',['atos',28,1,2]],
   ['sir','Três dias de parada','Depois de três meses, partem em outro navio e param três dias em Siracusa.',['atos',28,11,12]],
   ['put','Irmãos no caminho','Em Potéoli encontram irmãos na fé e ficam uma semana com eles.',['atos',28,13,14]],
   ['rom','O evangelho na capital','Por dois anos, Paulo recebe a todos na casa onde mora e anuncia o Reino de Deus sem impedimento.',['atos',28,30,31]]]},
 'mapa-tribos':{t:'A divisão da terra entre as 12 tribos',legend:'Cores: território aproximado de cada tribo. A linha tracejada marca Dã no norte, para onde a tribo migrou depois (Juízes 18). Fronteiras aproximadas.',base:'tribos',zoom:1.6,books:['josue','juizes','numeros'],areas:true,
  intro:'Toque numa tribo para ver a terra que ela recebeu e o texto de Josué que descreve as fronteiras.',
  P:{silo:['Siló',35.29,32.06,1],rub:['Rúben',35.85,31.65,1],gad:['Gade',35.85,32.1,1],mle:['Manassés (leste)',36.15,32.85,1],jud:['Judá',35.0,31.45,1],sim:['Simeão',34.72,31.15,1],ben:['Benjamim',35.3,31.86,1],dan:['Dã',34.88,31.92,1],efr:['Efraim',35.17,32.1,1],mlo:['Manassés (oeste)',35.17,32.42,1],iss:['Issacar',35.42,32.6,1],zeb:['Zebulom',35.3,32.76,1],ase:['Aser',35.18,33.08,1],naf:['Naftali',35.5,33.1,1],dn2:['Dã (norte)',35.68,33.38,1]},
  C:[['Tiro',35.2,33.27],['Dã',35.65,33.25],['Hazor',35.57,33.02],['Aco',35.08,32.92],['Dor',34.92,32.62],['Megido',35.18,32.58],['Bete-Seã',35.5,32.5],['Ramote-Gileade',35.95,32.55],['Jabes-Gileade',35.65,32.38],['Siquém',35.28,32.21],['Sucote',35.62,32.18],['Jope',34.75,32.05],['Betel',35.22,31.93],['Jericó',35.44,31.87],['Rabá',35.93,31.95],['Jerusalém',35.23,31.78],['Belém',35.2,31.7],['Asdode',34.65,31.75],['Gate',34.85,31.7],['Ascalom',34.55,31.66],['Laquis',34.85,31.56],['Hebrom',35.1,31.53],['Gaza',34.45,31.5],['Arade',35.12,31.28],['Berseba',34.8,31.24],
   ['Monte Hermom',35.86,33.42,'m'],['Monte Carmelo',35.05,32.73,'m'],['Monte Tabor',35.39,32.69,'m'],['Monte Gilboa',35.4,32.46,'m'],['Monte Ebal',35.27,32.24,'m'],['Monte Gerizim',35.27,32.19,'m'],['Monte Nebo',35.73,31.77,'m']],
  A:{rub:'#d9a05b',gad:'#9cc28a',mle:'#c7a3d4',jud:'#e3c565',sim:'#e7b39a',ben:'#9fb6dc',dan:'#86c5c0',efr:'#e59a9a',mlo:'#b9a6e0',iss:'#a9d18e',zeb:'#f0c27b',ase:'#8fc0e0',naf:'#d7a6b9',dn2:'#86c5c0'},
  AP:{rub:[[35.59,31.6],[35.58,31.48],[35.75,31.47],[36.0,31.45],[36.1,31.6],[36.05,31.82],[35.75,31.85],[35.55,31.78]],
   gad:[[35.55,31.8],[35.75,31.85],[36.05,31.82],[36.15,32.1],[36.05,32.3],[35.85,32.45],[35.65,32.62],[35.58,32.66],[35.57,32.5],[35.55,32.3],[35.55,32.0]],
   mle:[[35.58,32.66],[35.65,32.62],[35.85,32.45],[36.05,32.3],[36.4,32.5],[36.6,32.9],[36.5,33.3],[35.9,33.35],[35.7,33.2],[35.63,32.9],[35.65,32.8],[35.63,32.72]],
   jud:[[34.69,31.9],[34.9,31.75],[35.05,31.82],[35.2,31.77],[35.4,31.75],[35.47,31.77],[35.44,31.65],[35.42,31.5],[35.38,31.35],[35.4,31.18],[35.3,31.0],[35.1,30.9],[34.9,30.95],[35.0,31.1],[34.95,31.3],[34.7,31.4],[34.45,31.35],[34.24,31.3],[34.45,31.52],[34.55,31.67],[34.64,31.8]],
   sim:[[34.45,31.35],[34.7,31.4],[34.95,31.3],[35.0,31.1],[34.9,30.95],[34.6,30.95],[34.35,31.1],[34.24,31.3]],
   ben:[[35.05,31.95],[35.25,31.95],[35.45,31.92],[35.55,31.85],[35.54,31.78],[35.47,31.77],[35.4,31.75],[35.2,31.77],[35.05,31.82]],
   dan:[[34.75,32.05],[34.78,32.12],[35.05,31.95],[35.05,31.82],[34.9,31.75],[34.69,31.9]],
   efr:[[34.78,32.12],[34.84,32.2],[35.1,32.2],[35.3,32.2],[35.5,32.2],[35.55,32.0],[35.55,31.85],[35.45,31.92],[35.25,31.95],[35.05,31.95]],
   mlo:[[34.84,32.2],[34.84,32.33],[34.89,32.5],[34.94,32.7],[35.0,32.75],[35.12,32.72],[35.18,32.66],[35.22,32.55],[35.3,32.5],[35.45,32.45],[35.57,32.5],[35.55,32.3],[35.5,32.2],[35.3,32.2],[35.1,32.2]],
   iss:[[35.22,32.55],[35.28,32.68],[35.4,32.7],[35.45,32.78],[35.53,32.76],[35.58,32.7],[35.57,32.5],[35.45,32.45],[35.3,32.5]],
   zeb:[[35.12,32.72],[35.22,32.85],[35.3,33.0],[35.38,32.85],[35.45,32.78],[35.4,32.7],[35.28,32.68],[35.18,32.66]],
   ase:[[35.0,32.75],[34.96,32.83],[35.05,32.82],[35.07,32.92],[35.09,33.0],[35.1,33.09],[35.2,33.27],[35.3,33.45],[35.45,33.45],[35.4,33.2],[35.3,33.0],[35.22,32.85],[35.12,32.72]],
   naf:[[35.45,33.45],[35.6,33.45],[35.58,33.3],[35.63,33.25],[35.62,33.1],[35.6,32.89],[35.52,32.84],[35.45,32.78],[35.38,32.85],[35.3,33.0],[35.4,33.2]],
   dn2:[[35.6,33.45],[35.75,33.45],[35.75,33.22],[35.63,33.2],[35.58,33.3]]},
  path:[],
  S:[['silo','A partilha em Siló','Em Siló, onde estava o tabernáculo, Josué tira a sorte e reparte a terra. Levi não recebe território: os levitas ganham cidades em todas as tribos.',['josue',18,10,10]],
   ['rub','Pastagens além do Jordão','A leste do Jordão, desde o ribeiro de Arnom, ao norte de Moabe.',['josue',13,15,16]],
   ['gad','As terras de Gileade','A leste do Jordão, na região de Gileade, até o mar da Galileia.',['josue',13,24,25]],
   ['mle','Os campos de Basã','As terras de Basã, ao norte de Gade, ficam com metade da tribo de Manassés.',['josue',13,29,30]],
   ['jud','A maior porção','A maior porção: as montanhas ao sul de Jerusalém até o deserto do Neguebe.',['josue',15,1,1]],
   ['sim','Cidades dentro de Judá','Simeão recebe cidades dentro do território de Judá, no sul.',['josue',19,1,1]],
   ['ben','Entre Judá e Efraim','Uma faixa estreita entre Judá e Efraim, com Jericó, Betel e Jerusalém na fronteira.',['josue',18,11,11]],
   ['dan','A tribo que mudou de lugar','No início, entre Judá, Efraim e o mar. Mais tarde, a tribo migra para o norte.',['josue',19,40,40]],
   ['efr','Nas montanhas do centro','O coração da região montanhosa, onde ficava Siló.',['josue',16,5,5]],
   ['mlo','Do Jordão ao mar','Ao norte de Efraim, do Jordão até o mar.',['josue',17,7,7]],
   ['iss','O vale de Jezreel','O fértil vale de Jezreel, ao sul da Galileia.',['josue',19,17,18]],
   ['zeb','As colinas da Galileia','As colinas da Baixa Galileia, onde mais tarde ficaria Nazaré.',['josue',19,10,10]],
   ['ase','O litoral do norte','A faixa do litoral norte, do monte Carmelo até a região de Tiro e Sidom.',['josue',19,24,26]],
   ['naf','À margem do mar da Galileia','A Alta Galileia, a oeste do mar da Galileia e do alto Jordão.',['josue',19,32,33]],
   ['dn2','A conquista de Laís','A tribo de Dã conquista Lesém (Laís), no extremo norte, e lhe dá o nome de Dã.',['josue',19,47,47]]]}
});
// converte longitude/latitude em pixels nos mapas desenhados
{const seen=new Set();for(const r of Object.values(ROUTES))if(DRAWN[r.base]){const pj=PROJ(r.base);
  for(const k in r.P){const p=r.P[k];if(seen.has(p))continue;seen.add(p);const[x,y]=pj(p[1],p[2]);p[1]=x;p[2]=y}
  if(r.AP)for(const k in r.AP)r.AP[k]=r.AP[k].map(([a,b])=>pj(a,b));if(r.C)r.C=r.C.map(([n,a,b,t])=>{const[x,y]=pj(a,b);return[n,x,y,t]})}}

// ===== Mapas: Davi e Salomão, mundo do AT, Jerusalém =====
Object.assign(DRAWN,{
 reino:{b:[34.1,36.9,29.35,33.6],k:240,c:.853,bg:'land',
  sea:[[[34.1,31.22],[34.1,33.6],[35.42,33.6],[35.37,33.56],[35.2,33.27],[35.1,33.09],[35.09,33.0],[35.07,32.92],[35.05,32.82],[34.96,32.83],[34.94,32.7],[34.89,32.5],[34.84,32.33],[34.75,32.05],[34.69,31.9],[34.64,31.8],[34.55,31.67],[34.45,31.52],[34.24,31.3]],
   [[35.52,32.87],[35.57,32.89],[35.63,32.86],[35.65,32.8],[35.63,32.72],[35.58,32.7],[35.53,32.76],[35.51,32.82]],
   [[35.47,31.77],[35.55,31.78],[35.59,31.6],[35.58,31.35],[35.53,31.18],[35.47,31.1],[35.4,31.18],[35.38,31.35],[35.42,31.5],[35.44,31.65]],
   [[34.95,29.55],[35.0,29.52],[35.0,29.35],[34.88,29.35],[34.9,29.45]]],
  rivers:[[[35.63,33.25],[35.62,33.1],[35.6,32.98],[35.6,32.89]],[[35.57,32.7],[35.57,32.5],[35.55,32.3],[35.55,32.0],[35.54,31.78]],[[35.95,32.75],[35.75,32.7],[35.58,32.66]],[[36.05,32.25],[35.8,32.2],[35.55,32.12]],[[36.0,31.45],[35.75,31.47],[35.56,31.48]],[[35.5,31.1],[35.7,31.03],[35.95,30.98]]],
  wadis:[[[35.45,31.08],[35.35,30.6],[35.15,30.1],[35.0,29.55]]],
  lab:[['Mar Grande',34.4,32.6,18],['FILÍSTIA',34.35,31.75,12],['FENÍCIA',35.25,33.45,11],['ARÃ-DAMASCO',36.3,33.45,13],['GESUR',35.85,32.9,11],['AMOM',36.35,31.95,14],['MOABE',36.0,31.25,14],['EDOM',35.75,30.45,15],['AMALEQUE',34.45,30.35,13],['ISRAEL',35.18,32.35,15],['JUDÁ',34.95,31.4,13],['Arabá',35.32,30.2,12],['Mar Salgado',35.9,31.62,11],['Rio Jordão',35.72,32.32,11],['Rio Arnom',35.95,31.52,10],['Ribeiro de Zerede',36.05,31.06,10]]},
 mundo:{b:[25.5,52,26,42.6],k:50,c:.826,bg:'land',
  sea:[[[25.5,31.55],[25.5,40.9],[25.87,40.85],[26.08,40.72],[26.18,40.05],[26.2,40.0],[26.16,39.75],[26.07,39.48],[26.34,39.49],[27.0,39.58],[26.69,39.3],[26.88,39.07],[26.75,38.67],[27.14,38.42],[26.75,38.4],[26.3,38.32],[26.6,38.1],[27.25,37.86],[27.3,37.55],[27.27,37.38],[27.4,37.03],[28.05,36.95],[27.37,36.69],[28.0,36.75],[28.27,36.85],[28.8,36.7],[29.1,36.62],[29.32,36.27],[29.64,36.2],[30.4,36.2],[30.57,36.6],[30.7,36.88],[31.4,36.77],[32.0,36.54],[32.85,36.02],[33.95,36.3],[34.63,36.8],[35.38,36.57],[35.79,36.77],[36.2,36.82],[36.17,36.58],[35.93,36.08],[35.85,35.85],[35.77,35.52],[35.88,34.89],[35.84,34.45],[35.64,34.12],[35.48,33.9],[35.37,33.56],[35.2,33.27],[35.07,32.92],[34.96,32.83],[34.89,32.5],[34.75,32.05],[34.45,31.5],[33.8,31.13],[33.1,31.1],[32.3,31.27],[31.8,31.52],[31.0,31.6],[30.4,31.45],[29.9,31.2],[28.95,30.83],[27.24,31.35]],
   [[26.18,40.05],[26.4,40.22],[26.7,40.42],[27.0,40.6],[27.5,40.97],[28.2,41.03],[28.98,41.02],[29.05,41.22],[29.12,41.2],[29.1,41.0],[29.4,40.8],[29.9,40.72],[29.3,40.68],[28.9,40.38],[28.0,40.38],[27.3,40.38],[26.7,40.2],[26.4,40.12],[26.22,39.98]],
   [[27.7,42.6],[27.9,42.2],[28.05,41.9],[28.2,41.55],[29.05,41.25],[29.6,41.18],[30.7,41.1],[31.42,41.28],[31.8,41.45],[32.38,41.75],[33.0,41.9],[33.76,41.98],[34.6,42.0],[35.15,42.03],[35.5,41.75],[35.95,41.7],[36.33,41.29],[36.7,41.35],[37.2,41.1],[37.88,41.0],[38.39,40.92],[39.72,41.0],[40.52,41.03],[41.42,41.4],[41.63,41.64],[41.67,42.15],[41.55,42.6]],
   [[47.8,42.6],[48.29,42.06],[49.0,41.4],[49.5,40.8],[50.37,40.43],[49.7,40.2],[49.4,39.6],[48.95,39.1],[48.85,38.75],[48.87,38.43],[49.0,37.8],[49.47,37.47],[50.3,37.15],[51.0,36.8],[52,36.7],[52,42.6]],
   [[52,27.85],[51.4,27.95],[50.83,28.97],[50.5,29.58],[49.6,30.0],[48.9,30.0],[48.5,29.95],[47.98,29.6],[47.7,29.4],[48.1,29.0],[48.4,28.4],[48.9,27.6],[49.6,26.95],[50.1,26.4],[50.05,26],[52,26]],
   [[32.55,29.97],[32.4,29.6],[32.6,29.3],[32.7,29.05],[32.95,28.65],[33.2,28.3],[33.45,27.95],[33.6,27.65],[33.8,27.25],[34.0,26.8],[34.28,26.1],[34.35,26],[36.55,26],[36.45,26.23],[35.7,27.35],[35.2,27.75],[34.95,28.05],[34.82,28.35],[34.85,28.7],[34.92,29.1],[35,29.52],[34.95,29.55],[34.9,29.45],[34.85,29.3],[34.72,29],[34.6,28.6],[34.48,28.2],[34.4,28],[34.25,27.75],[34.1,27.85],[33.9,28],[33.7,28.2],[33.5,28.45],[33.25,28.75],[33.05,29],[32.85,29.3],[32.72,29.6],[32.6,29.92]],
   [[35.48,31.76],[35.58,31.74],[35.6,31.5],[35.55,31.25],[35.5,31.05],[35.4,31.1],[35.38,31.3],[35.42,31.55]],
   [[42.3,38.55],[42.9,38.95],[43.5,38.7],[43.2,38.35],[42.8,38.4]],[[45.3,38.1],[45.9,37.9],[45.7,37.2],[45.3,37.4]]],
  land:[[[32.28,35.05],[32.4,34.75],[33.0,34.57],[33.63,34.9],[34.08,34.96],[33.95,35.13],[34.1,35.4],[34.58,35.69],[33.9,35.43],[33.32,35.34],[32.92,35.4],[32.85,35.2],[32.4,35.15]],
   [[23.55,35.6],[23.7,35.5],[24.0,35.52],[24.47,35.37],[25.13,35.34],[25.72,35.19],[26.1,35.2],[26.31,35.3],[26.2,35.0],[25.73,35.0],[25.0,34.95],[24.81,34.93],[24.69,35.1],[24.1,35.2],[23.6,35.25],[23.52,35.3]],
   [[28.22,36.45],[28.08,36.09],[27.76,35.88],[27.72,36.15],[27.95,36.35]],[[26.95,36.72],[27.1,36.85],[27.35,36.9],[27.2,36.75]],[[26.6,37.75],[26.95,37.8],[27.05,37.7],[26.8,37.65],[26.6,37.65]],[[25.85,38.55],[26.15,38.6],[26.15,38.25],[25.95,38.2],[25.85,38.35]],[[25.85,39.3],[26.2,39.4],[26.6,39.35],[26.55,39.05],[26.2,39.0],[25.95,39.1]],[[25.45,40.5],[25.65,40.5],[25.62,40.42],[25.45,40.43]]],
  rivers:[[[41.2,39.9],[40.0,39.7],[39.5,39.4],[38.8,38.8],[38.6,38.2],[38.3,37.6],[38,37.05],[38,36.75],[38.5,36.2],[39,35.95],[40.14,35.33],[40.9,34.5],[41.98,34.47],[42.83,33.64],[43.78,33.35],[44.3,32.8],[44.42,32.54],[44.7,32.0],[45.28,31.31],[46.1,30.96],[46.6,31.0],[47.43,31.0],[47.8,30.5],[48.47,29.97]],
   [[39.9,38.3],[40.23,37.91],[41.3,37.7],[42.18,37.33],[42.7,36.9],[43.13,36.36],[43.26,35.46],[43.88,34.2],[44.38,33.3],[45.0,33.0],[45.82,32.5],[46.6,32.0],[47.15,31.84],[47.43,31.0]],
   [[32.7,26],[32.24,26.05],[31.7,26.56],[31.18,27.18],[30.75,28.1],[31.1,29.07],[31.25,30.05]],[[31.25,30.05],[31,30.4],[30.75,30.8],[30.6,31.1],[30.4,31.45]],[[31.25,30.05],[31.3,30.4],[31.5,30.8],[31.7,31.2],[31.82,31.5]],
   [[35.6,33.2],[35.57,32.7],[35.55,31.77]],[[39.0,36.95],[39.05,36.5],[39.07,35.95]],[[48.7,33.5],[48.6,32.5],[48.3,31.6],[48.6,31.0],[48.4,30.4]]],
  mts:[[44.3,39.7],[44.0,39.9]],
  lab:[['Mar Grande ou Superior',29.6,33.6,15],['(Mar Mediterrâneo)',29.6,33.15,11],['Mar Negro',34.5,42.3,15],['Mar Cáspio',51.0,39.6,14],['Mar Inferior',50.9,27.3,12],['(Golfo Pérsico)',50.9,26.85,10],['Mar Vermelho',35.4,26.5,11],['MESOPOTÂMIA',41.3,35.9,15],['ASSÍRIA',44.0,36.9,14],['BABILÔNIA',45.4,31.6,14],['ACADE',44.9,33.8,11],['ELÃO',49.3,32.8,14],['HETEUS',33.5,39.0,15],['URARTU',43.0,40.3,13],['SÍRIA',37.4,34.6,13],['CANAÃ',35.95,31.2,11],['EGITO',30.5,28.6,15],['GÓSEN',31.9,30.4,10],['MIDIÃ',36.3,28.4,11],['DESERTO DA ARÁBIA',40.5,30.6,15],['Rio Eufrates',40.8,34.1,11],['Rio Tigre',45.2,33.5,11],['Rio Nilo',30.6,27.3,11]]}
});
// Planta de Jerusalém no tempo de Jesus (coordenadas próprias, norte para cima)
const CUSTOM={jerusalem:{w:900,h:1100,svg:()=>`<svg class="base" viewBox="0 0 900 1100" aria-hidden="true">
 <defs><pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="10" stroke="#c9b383" stroke-width="1"/></pattern></defs>
 <rect width="900" height="1100" fill="#ece0bf"/>
 <ellipse cx="800" cy="560" rx="95" ry="230" fill="#e2d3a8"/><ellipse cx="800" cy="560" rx="55" ry="150" fill="#dac99a"/>
 <path d="M700,0 C700,250 690,430 668,560 S 640,820 618,1000 L612,1100" fill="none" stroke="#d3bd8b" stroke-width="70" stroke-linecap="round"/>
 <path d="M90,600 C190,630 235,720 245,820 S 380,975 520,975 S 610,1010 612,1100" fill="none" stroke="#d3bd8b" stroke-width="70" stroke-linecap="round"/>
 <path d="M700,0 C700,250 690,430 668,560 S 640,820 618,1000 L612,1100 M90,600 C190,630 235,720 245,820 S 380,975 520,975 S 610,1010 612,1100" fill="none" stroke="#bda56f" stroke-width="2" stroke-dasharray="6 6"/>
 <path d="M470,420 C480,560 520,700 552,885" fill="none" stroke="#d8c495" stroke-width="30" stroke-linecap="round"/>
 <g stroke="#fffaf0" stroke-width="9" fill="none" stroke-linecap="round"><path d="M440,190 L410,0"/><path d="M300,520 L0,430"/><path d="M330,870 L250,1100"/><path d="M662,520 C720,520 760,560 900,610"/><path d="M570,915 C620,980 680,1040 720,1100"/></g>
 <polygon points="150,470 200,250 420,170 600,190 640,250 640,430 600,445 560,425 520,432 470,432 430,480 455,595 410,610 300,620 220,600" fill="#f5ecd6" stroke="#8a7350" stroke-width="2.5" stroke-dasharray="10 6"/>
 <polygon points="300,620 410,610 455,595 430,480 470,432 520,432 575,442 665,470 650,672 612,702 600,800 582,880 562,912 520,906 470,880 400,880 340,862 300,822 290,720" fill="#cdb98a" stroke="#5f4524" stroke-width="5" stroke-linejoin="round"/>
 <polygon points="300,620 410,610 455,595 430,480 470,432 520,432 575,442 665,470 650,672 612,702 600,800 582,880 562,912 520,906 470,880 400,880 340,862 300,822 290,720" fill="url(#hatch)" opacity=".5"/>
 <path d="M455,640 C462,720 480,800 500,880" fill="none" stroke="#5f4524" stroke-width="3"/>
 <polygon points="555,480 662,490 652,668 548,660" fill="#e3d2a6" stroke="#5f4524" stroke-width="4"/>
 <path d="M650,500 L642,660" stroke="#8a7350" stroke-width="5"/><path d="M560,648 L645,655" stroke="#8a7350" stroke-width="5"/>
 <rect x="588" y="545" width="38" height="62" fill="#f3e6c4" stroke="#5f4524" stroke-width="2"/><rect x="598" y="550" width="18" height="18" fill="#c9a96a"/>
 <rect x="512" y="440" width="54" height="42" fill="#bfa673" stroke="#5f4524" stroke-width="3"/><g fill="#5f4524"><rect x="508" y="436" width="10" height="10"/><rect x="560" y="436" width="10" height="10"/><rect x="508" y="476" width="10" height="10"/><rect x="560" y="476" width="10" height="10"/></g>
 <rect x="305" y="645" width="46" height="110" fill="#bfa673" stroke="#5f4524" stroke-width="3"/><g fill="#5f4524"><rect x="300" y="622" width="14" height="16"/><rect x="320" y="622" width="14" height="16"/><rect x="340" y="622" width="14" height="16"/></g>
 <rect x="448" y="615" width="32" height="22" fill="#bfa673" stroke="#5f4524" stroke-width="2"/>
 <g fill="#7fb0c6" stroke="#4d7f93" stroke-width="1.5"><rect x="568" y="398" width="14" height="24"/><rect x="586" y="398" width="14" height="24"/><rect x="414" y="555" width="16" height="20"/><rect x="546" y="886" width="22" height="12"/><circle cx="640" cy="745" r="7"/><rect x="230" y="760" width="20" height="44"/></g>
 <path d="M640,745 C610,780 650,820 600,850 S 572,880 558,892" fill="none" stroke="#b3261e" stroke-width="2.5" stroke-dasharray="4 5"/>
 <path d="M300,560 C250,600 260,680 270,760 C280,830 330,880 420,905" fill="none" stroke="#6f9fb0" stroke-width="2" stroke-dasharray="7 4"/>
 <g font-family="Literata,Georgia,serif" text-anchor="middle">
  <text x="370" y="760" font-size="20" fill="#5f4524" letter-spacing="3" transform="rotate(-60 400 760)">CIDADE ALTA</text>
  <text x="522" y="800" font-size="16" fill="#5f4524" letter-spacing="2" transform="rotate(-75 522 800)">CIDADE BAIXA</text>
  <text x="300" y="420" font-size="20" fill="#8a7350" letter-spacing="3">BEZETA</text><text x="300" y="442" font-size="13" fill="#8a7350" font-style="italic">(Cidade Nova, murada depois)</text>
  <text x="725" y="300" font-size="16" fill="#8a7350" font-style="italic" transform="rotate(84 725 300)">Vale do Cedrom</text>
  <text x="380" y="1015" font-size="16" fill="#8a7350" font-style="italic" transform="rotate(-8 380 1015)">Vale de Hinom</text>
  <text x="820" y="420" font-size="16" fill="#8a7350" font-style="italic" transform="rotate(90 820 420)">Monte das Oliveiras</text>
  <text x="250" y="745" font-size="12" fill="#3f6f80" font-style="italic">Tanque da Serpente</text><text x="285" y="560" font-size="11" fill="#3f6f80" font-style="italic" transform="rotate(80 285 560)">Aqueduto</text>
  <g font-size="12" fill="#6b5a3a" font-style="italic"><text x="440" y="40" transform="rotate(-82 440 40)">Estrada para Samaria</text><text x="90" y="470" transform="rotate(16 90 470)">Estrada para Emaús e Jope</text><text x="250" y="1060" transform="rotate(-70 250 1060)">Estrada para Belém e Hebrom</text><text x="840" y="610" transform="rotate(18 840 610)">Para Betânia e Jericó</text><text x="700" y="1080" transform="rotate(52 700 1080)">Para o Mar Morto</text></g>
 </g>
 <g transform="translate(850,60)"><path d="M0,-22 L9,10 L0,4 L-9,10Z" fill="#5f4524"/><text y="28" text-anchor="middle" font-size="13" font-family="Literata,serif" fill="#5f4524">N</text></g>
 <rect x=".5" y=".5" width="899" height="1099" fill="none" stroke="#b49a6a"/></svg>`}};
Object.assign(BASES,{reino:{svg:'reino'},mundo:{svg:'mundo'},jerusalem:{svg:'jerusalem'}});
for(const k of ['reino','mundo','jerusalem']){const B=BASES[k];[B.w,B.h]=drawnSize(B.svg);B.cr=k=='jerusalem'?'Planta desenhada para a Bíblia Aberta para Todos, simplificada e sem escala exata. A localização de vários lugares segue a tradição.':'Mapa desenhado para a Bíblia Aberta para Todos. Litorais simplificados; posições e fronteiras aproximadas.'}

Object.assign(ROUTES,{
 'mapa-davi':{t:'O reino de Davi e Salomão',legend:'Rosa: o reino no auge do governo de Saul. Verde: as terras dominadas por Davi e mantidas por Salomão. As faixas da Filístia e da Fenícia ficaram fora. Fronteiras aproximadas.',base:'reino',books:['1-samuel','2-samuel','1-reis','1-cronicas'],areas:true,zoom:1.7,
  intro:'Em duas gerações, Israel passa de um pequeno reino de tribos a uma potência do Egito ao Eufrates. Veja como isso aconteceu.',
  P:{saul:['Reino de Saul',35.35,32.35,1],davi:['Domínio de Davi',35.9,30.95,1],gil:['Monte Gilboa',35.4,32.46,1],heb:['Hebrom',35.1,31.53,1],jrs:['Jerusalém',35.23,31.78,1],dam:['Damasco',36.3,33.5,1],rab:['Rabá',35.93,31.95,1],dib:['Moabe',35.78,31.5,1],boz:['Bozra (Edom)',35.6,30.68,1],meg:['Megido',35.18,32.58,1],ez:['Eziom-Geber',34.98,29.53,1],da:['Dã',35.65,33.25,1]},
  A:{davi:'#cfd9a6',saul:'#e2a6b0'},
  AP:{davi:[[35.35,33.6],[36.9,33.6],[36.9,31.6],[36.5,30.6],[35.9,29.9],[35.02,29.4],[34.92,29.45],[34.6,30.0],[34.3,30.55],[34.2,30.95],[34.35,31.2],[34.55,31.45],[34.7,31.7],[34.8,32.05],[34.84,32.2],[34.84,32.33],[34.89,32.5],[34.94,32.7],[35.0,32.8],[35.15,33.0],[35.3,33.3]],
   saul:[[35.62,33.3],[35.72,33.2],[35.68,32.95],[35.9,32.8],[36.15,32.55],[36.1,32.25],[35.95,32.05],[36.2,31.9],[36.45,31.7],[36.35,31.45],[35.95,31.45],[35.62,31.55],[35.58,31.35],[35.47,31.08],[35.15,30.95],[34.75,31.0],[34.6,31.2],[34.75,31.45],[34.85,31.75],[34.95,31.95],[34.95,32.2],[35.05,32.45],[35.1,32.65],[35.2,32.85],[35.3,33.05],[35.45,33.2]]},
  path:[],
  C:[['Tiro',35.2,33.27],['Hazor',35.57,33.02],['Aco',35.08,32.92],['Dor',34.92,32.62],['Jezreel',35.33,32.56],['Bete-Seã',35.5,32.5],['Ramote-Gileade',35.95,32.55],['Siquém',35.28,32.21],['Sucote',35.62,32.18],['Jope',34.75,32.05],['Siló',35.29,32.06],['Betel',35.22,31.93],['Gibeá',35.23,31.83],['Jericó',35.44,31.87],['Gilgal',35.5,31.84],['Gezer',34.92,31.86],['Hesbom',35.8,31.8],['Medeba',35.8,31.72],['Asdode',34.65,31.75],['Ascalom',34.55,31.66],['Gate',34.85,31.7],['Belém',35.2,31.7],['En-Gedi',35.39,31.46],['Laquis',34.85,31.56],['Gaza',34.45,31.5],['Ziclague',34.75,31.4],['Arade',35.12,31.28],['Berseba',34.8,31.24],['Cades-Barneia',34.43,30.62],
   ['Monte Hermom',35.86,33.42,'m'],['Monte Carmelo',35.05,32.73,'m'],['Monte Tabor',35.39,32.69,'m'],['Monte Ebal',35.27,32.24,'m'],['Monte Nebo',35.73,31.77,'m']],
  S:[['saul','O primeiro rei','Saul, o primeiro rei, governa as tribos de Israel a partir de Gibeá. Em Gilgal o povo o confirma como rei.',['1-samuel',11,15,15]],
   ['gil','A morte de Saul','Saul e seus filhos morrem lutando contra os filisteus no monte Gilboa.',['1-samuel',31,1,1]],
   ['heb','Davi, rei em Hebrom','Os homens de Judá ungem Davi como rei em Hebrom, onde ele reina sete anos e meio.',['2-samuel',2,4,4]],
   ['jrs','A cidade de Davi','Davi conquista a fortaleza de Sião dos jebuseus e faz de Jerusalém a capital.',['2-samuel',5,6,7]],
   ['davi','Um reino que cresce','Davi derrota os povos vizinhos e estende o seu domínio do Egito ao Eufrates. O Senhor lhe dá vitória por onde vai.',['2-samuel',8,14,15]],
   ['dam','Os arameus derrotados','Davi coloca tropas em Damasco, e os arameus passam a lhe pagar tributo.',['2-samuel',8,6,6]],
   ['rab','A coroa dos amonitas','Davi conquista Rabá, a capital de Amom.',['2-samuel',12,29,30]],
   ['dib','Moabe submetido','Os moabitas também se tornam súditos de Davi.',['2-samuel',8,2,2]],
   ['boz','Guardas em Edom','Davi põe guarnições em todo Edom, ao sul do mar Morto.',['2-samuel',8,14,14]],
   ['jrs','O templo de Salomão','Salomão, filho de Davi, constrói o templo do Senhor em Jerusalém.',['1-reis',6,1,1]],
   ['meg','Cidades fortificadas','Salomão reforça as muralhas de Jerusalém e das cidades de Hazor, Megido e Gezer.',['1-reis',9,15,15]],
   ['ez','Navios no mar Vermelho','Em Eziom-Geber, junto ao golfo de Ácaba, Salomão constrói uma frota de navios.',['1-reis',9,26,26]],
   ['da','De Dã a Berseba','No tempo de Salomão, todo o povo de Judá e de Israel vive em paz e segurança, de Dã, no extremo norte, até Berseba, no sul.',['1-reis',4,25,25]]]},
 'mapa-mundo-at':{t:'O mundo do Antigo Testamento',legend:'Marcador cheio: local conhecido. Marcador vazado: local incerto.',base:'mundo',books:['genesis','exodo','2-reis','daniel','neemias','ester'],zoom:2.4,
  intro:'Os grandes cenários da história do Antigo Testamento: da arca no Ararate às capitais dos impérios da Assíria, da Babilônia e da Pérsia.',
  P:{ara:['Monte Ararate',44.3,39.7,0],bab:['Babel / Babilônia',44.42,32.54,1],ur:['Ur',46.1,30.96,1],har:['Harã',39.03,36.87,1],can:['Canaã',35.2,31.9,1],egi:['Egito',31.25,30.0,1],sin:['Monte Sinai',33.97,28.54,0],ez:['Eziom-Geber',34.98,29.53,1],tir:['Tiro',35.2,33.27,1],sid:['Sidom',35.37,33.56,1,'l'],dam:['Damasco',36.3,33.5,1],car:['Carquêmis',38.0,36.83,1],nin:['Nínive',43.15,36.36,1],ass:['Assur',43.26,35.46,1],dur:['Planície de Dura',44.05,32.95,0,'l'],sus:['Susã',48.25,32.19,1],caf:['Caftor (Creta)',25.9,35.2,1]},
  path:[],
  S:[['ara','A arca repousa','Depois do dilúvio, a arca de Noé para sobre os montes de Ararate. O lugar exato é desconhecido.',['genesis',8,4,4]],
   ['bab','A torre de Babel','Na planície de Sinar, os homens tentam construir uma torre até o céu, e Deus confunde a língua deles.',['genesis',11,8,9]],
   ['ur','De onde Abraão partiu','Abrão sai de Ur com o pai, Terá, em direção a Canaã.',['genesis',11,31,31]],
   ['har','O chamado','Em Harã, Deus chama Abrão para ir à terra que ele lhe mostraria.',['genesis',12,4,5]],
   ['can','A terra prometida','Deus promete dar a terra de Canaã aos descendentes de Abraão para sempre.',['genesis',17,8,8]],
   ['egi','Israel no Egito','A família de Jacó se estabelece em Gósen, no Egito, e se multiplica.',['genesis',47,27,27]],
   ['sin','Deus entrega a Lei','Depois de sair do Egito, o povo recebe a Lei de Deus no monte Sinai.',['exodo',20,1,3]],
   ['ez','Os navios de Salomão','Salomão constrói navios em Eziom-Geber, no golfo de Ácaba.',['1-reis',9,26,26]],
   ['tir','Um rei aliado','Hirão, rei de Tiro, amigo de Davi, ajuda Salomão a construir o templo.',['1-reis',5,1,1]],
   ['sid','Jezabel','O rei Acabe se casa com Jezabel, filha do rei de Sidom, e passa a adorar Baal.',['1-reis',16,31,31]],
   ['dam','Os rios de Damasco','Naamã, comandante do exército da Síria, prefere os rios de Damasco ao rio Jordão.',['2-reis',5,12,12]],
   ['car','A batalha decisiva','Em Carquêmis, junto ao Eufrates, Nabucodonosor derrota o exército do faraó Neco.',['jeremias',46,2,2]],
   ['nin','Uma cidade arrependida','Jonas prega em Nínive, a grande capital da Assíria, e a cidade se arrepende.',['jonas',3,3,5]],
   ['ass','A Assíria','O rei da Assíria conquista Samaria e leva o povo de Israel para o exílio.',['2-reis',17,6,6]],
   ['bab','O exílio na Babilônia','Nabucodonosor destrói Jerusalém e leva o povo de Judá para a Babilônia.',['2-reis',25,11,11]],
   ['dur','A estátua de ouro','Na planície de Dura, Nabucodonosor ergue uma estátua de ouro. Sadraque, Mesaque e Abede-Nego se recusam a adorá-la.',['daniel',3,1,1]],
   ['sus','A capital persa','Na fortaleza de Susã, capital persa, vivem Neemias e a rainha Ester.',['neemias',1,1,1]],
   ['caf','A origem dos filisteus','Deus lembra que trouxe os filisteus de Caftor, a ilha de Creta.',['amos',9,7,7]]]},
 'mapa-jerusalem':{t:'Jerusalém no tempo de Jesus',legend:'Área escura: a cidade murada no tempo de Jesus. Área clara tracejada: o bairro de Bezeta, cercado por um novo muro por volta de 41–44 d.C. Linha vermelha pontilhada: o túnel de Ezequias. Marcador vazado: localização tradicional ou incerta.',base:'jerusalem',books:['mateus','marcos','lucas','joao','atos'],zoom:2.2,
  intro:'Caminhe pela Jerusalém que Jesus conheceu: do templo ao Getsêmani, do Gólgota ao sepulcro vazio.',
  P:{tem:['Templo',607,600,1],por:['Alpendre de Salomão',648,560,1],pin:['Pináculo do Templo',652,668,0],bet:['Tanque de Betesda',584,410,1],sil:['Tanque de Siloé',557,892,1],gio:['Fonte de Giom',640,745,1],ant:['Fortaleza Antônia',539,461,1,'l'],her:['Palácio de Herodes',328,700,1,'l'],cai:['Casa de Caifás',395,815,0,'l'],cen:['Cenáculo',352,872,0,'l'],get:['Getsêmani',728,540,0],oli:['Monte das Oliveiras',800,640,1],gol:['Gólgota',430,388,0],sep:['Horto do Sepulcro',398,350,0,'l'],hin:['Vale de Hinom',450,965,1]},
  path:[],
  S:[['tem','O templo de Herodes','Aos doze anos, Jesus é encontrado no templo, sentado entre os mestres, ouvindo e fazendo perguntas.',['lucas',2,46,47]],
   ['pin','O pináculo do templo','Na tentação, o Diabo leva Jesus ao ponto mais alto do templo. A tradição o localiza no canto sudeste.',['mateus',4,5,6]],
   ['bet','O tanque de Betesda','Junto ao tanque de cinco pórticos, Jesus cura um homem doente havia 38 anos.',['joao',5,8,9]],
   ['sil','O tanque de Siloé','Jesus manda um cego de nascença se lavar em Siloé, e ele volta enxergando.',['joao',9,7,7]],
   ['por','O Alpendre de Salomão','Durante a festa da Dedicação, Jesus anda pelo Alpendre (ou Pórtico) de Salomão, uma galeria de colunas no lado leste do templo.',['joao',10,23,24]],
   ['oli','O monte das Oliveiras','Sentado no monte, de frente para o templo, Jesus fala sobre o fim dos tempos.',['mateus',24,3,3]],
   ['cen','O cenáculo','Numa sala no andar de cima, Jesus celebra a Páscoa com os discípulos. O local é indicado pela tradição.',['lucas',22,11,12]],
   ['get','O Getsêmani','Num jardim ao pé do monte das Oliveiras, Jesus ora angustiado e é preso.',['mateus',26,36,36]],
   ['cai','A casa de Caifás','Jesus é levado ao sumo sacerdote Caifás, e ali Pedro o nega.',['mateus',26,57,57]],
   ['her','O palácio de Herodes','Pilatos envia Jesus a Herodes Antipas, que estava em Jerusalém naqueles dias.',['lucas',23,7,7]],
   ['ant','A Fortaleza Antônia','Ao lado do templo ficava a guarnição romana. Anos depois, Paulo é levado para essa fortaleza.',['atos',21,34,34]],
   ['gol','O Gólgota','Fora dos muros da cidade, no lugar chamado Caveira, Jesus é crucificado.',['joao',19,17,18]],
   ['sep','O sepulcro','Perto dali havia um jardim com um túmulo novo, onde Jesus é sepultado e de onde ressuscita.',['joao',19,41,42]],
   ['gio','A fonte de Giom','Na fonte de Giom, Salomão foi ungido rei. O túnel de Ezequias leva a sua água até Siloé.',['2-cronicas',32,30,30]],
   ['hin','O vale de Hinom','No vale ao sul da cidade, reis de Judá chegaram a queimar crianças em sacrifício a deuses pagãos.',['jeremias',7,31,31]]]}
});
// 004 · Elias e Eliseu (mapa do reino). O Horebe fica fora do mapa: o passo da fuga é Berseba.
Object.assign(ROUTES,{
 'mapa-elias':{t:'Elias e Eliseu',base:'reino',books:['1-reis','2-reis'],zoom:2.2,
  intro:'Elias enfrenta um rei e os profetas de Baal; depois, Eliseu recebe o seu manto e continua a obra. Siga os dois profetas pelo reino de Israel, de Sarepta a Damasco.',
  legend:'Marcador vazado: localização incerta (Tesbi, o córrego de Querite, Abel-Meolá e o ponto da travessia do Jordão). O monte Horebe fica ao sul, fora deste mapa; a rota marca Berseba, onde começa o deserto.',
  P:{tes:['Tesbi',35.72,32.43,0],que:['Córrego de Querite',35.62,32.2,0],sar:['Sarepta',35.31,33.46,1],car:['Monte Carmelo',35.08,32.67,1,'l'],jez:['Jezreel',35.33,32.56,1],ber:['Berseba',34.8,31.24,1],abe:['Abel-Meolá',35.55,32.38,0],bet:['Betel',35.22,31.93,1,'l'],jer:['Jericó',35.44,31.87,1,'l'],jor:['Jordão',35.56,31.84,0],sun:['Suném',35.33,32.61,1],dot:['Dotã',35.24,32.42,1,'l'],dam:['Damasco',36.3,33.51,1]},
  path:['tes','que','sar','car','jez','ber','abe','jez','bet','jer','jor','jer','sun','dot','dam'],
  S:[['tes','A seca anunciada','Elias, profeta de Tesbi, em Gileade, avisa o rei Acabe: não haverá orvalho nem chuva enquanto ele não disser.',['1-reis',17,1,1]],
   ['que','Pão trazido pelos corvos','Escondido junto ao córrego, a leste do Jordão, Elias bebe da sua água, e os corvos lhe trazem pão e carne.',['1-reis',17,5,6]],
   ['sar','A farinha que não acaba','Na aldeia perto de Sidom, uma viúva divide o pouco que tem com Elias. A farinha e o azeite não faltam até a chuva voltar.',['1-reis',17,14,16]],
   ['car','Fogo do céu','Diante do povo e dos profetas de Baal, Elias ora, e o fogo do Senhor queima o sacrifício. O povo grita: “O Senhor é Deus!”',['1-reis',18,38,39]],
   ['jez','Correndo à frente do rei','A chuva forte chega. Com o poder do Senhor, Elias corre à frente do carro de Acabe até a entrada de Jezreel.',['1-reis',18,45,46]],
   ['ber','Fuga para o deserto','Ameaçado por Jezabel, Elias foge até Berseba e entra no deserto. Dali caminha 40 dias até o monte Horebe, o monte de Deus.',['1-reis',19,3,4]],
   ['abe','A capa sobre os ombros','Elias encontra Eliseu arando com doze parelhas de bois e joga a sua capa sobre ele. Eliseu deixa tudo e o segue.',['1-reis',19,19,19]],
   ['jez','A plantação de Nabote','Acabe e Jezabel matam Nabote para tomar a sua plantação de uvas. Elias vai ao encontro do rei com a sentença de Deus.',['1-reis',21,17,19]],
   ['bet','A última caminhada juntos','Elias sabe que vai partir. De Gilgal a Betel e a Jericó, Eliseu jura que não vai deixá-lo sozinho.',['2-reis',2,1,2]],
   ['jor','O carro de fogo','Os dois atravessam o Jordão a seco. Do outro lado, um carro de fogo os separa, e Elias é levado ao céu num redemoinho.',['2-reis',2,8,11]],
   ['jer','A fonte purificada','Eliseu volta com o manto de Elias. Em Jericó, joga sal na fonte, e a água fica boa de novo.',['2-reis',2,21,22]],
   ['sun','O menino que volta a viver','Uma mulher rica sempre recebe Eliseu. Anos depois, o filho dela morre, e o profeta ora até o menino espirrar sete vezes e abrir os olhos.',['2-reis',4,32,35]],
   ['dot','Cavalos e carros de fogo','O rei da Síria cerca a cidade para prender Eliseu. O profeta ora, e o servo vê as colinas cheias de cavalos e carros de fogo.',['2-reis',6,15,17]],
   ['dam','Visita ao rei inimigo','Eliseu vai à capital da Síria, onde o rei Ben-Hadade está doente, e chora ao anunciar que Hazael vai reinar.',['2-reis',8,11,13]]]}
});
// 004 · Os reinos de Israel e Judá (mapa do reino), com as áreas dos dois reinos
Object.assign(ROUTES,{
 'mapa-reinos':{t:'Os reinos de Israel e Judá',base:'reino',books:['1-reis','2-reis','2-cronicas','isaias','amos','oseias'],zoom:1.7,
  intro:'Depois de Salomão, o povo se divide em dois reinos: Israel, ao norte, e Judá, ao sul. Acompanhe dois séculos de reis, profetas e guerras, até a chegada da Assíria.',
  legend:'Azul: reino de Israel, ao norte. Amarelo: reino de Judá, ao sul. Fronteiras aproximadas, que mudaram nos dois séculos entre a divisão (c. 930 a.C.) e a queda de Samaria (722 a.C.).',
  P:{isr:['Reino de Israel',35.78,32.45,1],jud:['Reino de Judá',35.1,31.28,1],sqm:['Siquém',35.28,32.21,1],tir:['Tirza',35.35,32.29,1],sam:['Samaria',35.19,32.28,1,'l'],bet:['Betel',35.22,31.93,1],dan:['Dã',35.65,33.25,1],laq:['Láquis',34.85,31.56,1,'l'],jrs:['Jerusalém',35.23,31.78,1]},
  A:{isr:'#9fb6dc',jud:'#e3c565'},
  AP:{isr:[[35.05,32.85],[35.15,33.0],[35.3,33.1],[35.55,33.3],[35.75,33.3],[35.9,33.0],[36.1,32.75],[36.25,32.45],[36.1,32.1],[35.95,31.85],[35.75,31.75],[35.56,31.78],[35.45,31.86],[35.25,31.88],[35.05,31.9],[34.9,31.95],[34.84,32.2],[34.84,32.33],[34.89,32.5],[34.94,32.7],[35.0,32.8]],
   jud:[[34.9,31.95],[35.05,31.9],[35.25,31.88],[35.45,31.86],[35.56,31.78],[35.47,31.77],[35.44,31.65],[35.42,31.5],[35.38,31.35],[35.4,31.18],[35.47,31.1],[35.2,30.85],[34.95,30.85],[34.7,31.05],[34.75,31.3],[34.85,31.55],[34.88,31.75]]},
  path:[],
  C:[['Jezreel',35.33,32.56],['Megido',35.18,32.58],['Jericó',35.44,31.87],['Hebrom',35.1,31.53],['Berseba',34.8,31.24],['Damasco',36.3,33.5],['Monte Carmelo',35.05,32.73,'m']],
  S:[['sqm','O reino se divide','Roboão, filho de Salomão, recusa aliviar o peso sobre o povo. As tribos do norte rejeitam a família de Davi e fazem Jeroboão rei.',['1-reis',12,19,20]],
   ['isr','Dez tribos com Jeroboão','O reino do Norte, Israel, reúne dez tribos sob Jeroboão, como o profeta Aías tinha anunciado.',['1-reis',11,31,31]],
   ['jud','Fiéis à família de Davi','O reino do Sul, Judá, continua com os reis da família de Davi e com o templo de Jerusalém.',['1-reis',11,32,32]],
   ['bet','Os bezerros de ouro','Para o povo não subir a Jerusalém, Jeroboão faz dois bezerros de ouro e põe um em Betel, perto da fronteira com Judá.',['1-reis',12,28,29]],
   ['dan','O santuário do extremo norte','O outro bezerro fica em Dã. O povo vai até lá para adorá-lo, e isso se torna um grande pecado.',['1-reis',12,29,30]],
   ['tir','A capital dos primeiros reis','Os reis de Israel passam a morar em Tirza. Onri reina ali seis anos antes de construir uma capital nova.',['1-reis',16,23,23]],
   ['sam','Uma cidade no alto do monte','Onri compra o monte de Sêmer e constrói Samaria, a capital de Israel até o fim do reino.',['1-reis',16,24,24]],
   ['bet','O profeta expulso','Por volta de 760 a.C., o profeta Amós anuncia o exílio de Israel. Amazias, o sacerdote de Betel, manda-o de volta para Judá.',['amos',7,12,13]],
   ['sam','O fim do reino do Norte','Depois de três anos de cerco, Samaria cai diante dos assírios em 722 a.C. O povo de Israel é levado para a Assíria.',['2-reis',17,5,6]],
   ['laq','O cerco de Senaqueribe','Em 701 a.C., Senaqueribe, rei da Assíria, toma as cidades fortificadas de Judá. Do acampamento em Láquis, exige de Ezequias prata e ouro.',['2-reis',18,13,14]],
   ['jrs','A cidade que não cai','O profeta Isaías anuncia que o rei da Assíria não entrará em Jerusalém. Naquela noite, o anjo do Senhor fere o exército assírio.',['2-reis',19,34,35]]]}
});
// 004 · O exílio e o retorno (mapa do mundo). Duas linhas: Judá no percurso principal (ida e volta,
// com a volta por pontos de passagem deslocados) e Israel num percurso extra.
Object.assign(ROUTES,{
 'mapa-exilio':{t:'O exílio e o retorno',base:'mundo',books:['2-reis','2-cronicas','jeremias','daniel','esdras','neemias','ester'],zoom:2.4,
  intro:'Primeiro Israel, depois Judá: os dois reinos perdem a terra e vão para o exílio. Setenta anos depois, os judeus voltam para reconstruir o templo e os muros de Jerusalém.',
  legend:'Linha vermelha: o caminho de Judá para a Babilônia e a volta para Jerusalém. Linha azul pontilhada: a deportação de Israel para a Assíria. Hala e as cidades dos medos têm localização incerta; os caminhos são aproximados.',
  P:{sam:['Samaria',35.19,32.28,1,'l'],goz:['Gozã',40.04,36.83,1],jrs:['Jerusalém',35.23,31.78,1,'l'],rib:['Ribla',36.55,34.45,1],bab:['Babilônia',44.42,32.54,1],sus:['Susã',48.25,32.19,1],
   car:['',38.0,36.83,1],mar:['',40.9,34.5,1],tad:['',38.27,34.56,1],dmv:['',36.3,33.5,1],
   isd:['',36.45,33.75,1],ish:['',36.75,35.13,1],hal:['',41.0,36.6,0],med:['',48.52,34.8,0]},
  path:['jrs','rib','car','mar','bab','tad','dmv','jrs'],
  extra:[{ids:['sam','isd','ish','goz','hal','med'],nome:'Deportação de Israel (722 a.C.)'}],
  C:[['Nínive',43.15,36.36],['Hala',41.0,36.6],['Cidades dos medos',48.52,34.8],['Damasco',36.3,33.5],['Tadmor',38.27,34.56],['Carquêmis',38.0,36.83]],
  S:[['sam','O fim de Israel','Em 722 a.C., depois de três anos de cerco, Samaria cai diante dos assírios. O reino do Norte chega ao fim.',['2-reis',18,9,10]],
   ['goz','Espalhados pela Assíria','Os israelitas são levados para Hala, para as margens do rio Habor, em Gozã, e para as cidades dos medos.',['2-reis',18,11,11]],
   ['jrs','Os primeiros cativos','Em 597 a.C., Nabucodonosor, rei da Babilônia, leva para o exílio o rei Joaquim e dez mil prisioneiros de Judá.',['2-reis',24,14,15]],
   ['jrs','O templo em chamas','Em 586 a.C., os babilônios queimam o templo e o palácio e derrubam os muros. O restante do povo é levado para o exílio.',['2-reis',25,9,11]],
   ['rib','Judá deixa a sua terra','Em Ribla, na terra de Hamate, o rei da Babilônia julga os líderes de Judá. O povo segue para o exílio, longe da sua terra.',['2-reis',25,20,21]],
   ['bab','Uma vida nova no exílio','Jeremias escreve aos exilados: construam casas, plantem pomares, casem-se e orem pela paz da cidade onde vocês estão.',['jeremias',29,4,7]],
   ['bab','O fim de um império','Em 539 a.C., numa só noite, o rei Belsazar é morto, e a Babilônia passa para as mãos dos medos e persas.',['daniel',5,30,31]],
   ['bab','Na cova dos leões','Daniel continua orando ao seu Deus, mesmo proibido. Lançado na cova dos leões, ele sai sem nenhum ferimento.',['daniel',6,22,22]],
   ['bab','O decreto de Ciro','Ciro, rei da Pérsia, permite que os judeus voltem para casa e reconstruam o templo do Senhor em Jerusalém.',['esdras',1,1,2]],
   ['jrs','A volta com Zorobabel','Cerca de 50 mil exilados voltam com Zorobabel. Quando os alicerces do templo ficam prontos, o povo canta e louva ao Senhor.',['esdras',3,10,11]],
   ['sus','Uma rainha corajosa','Na capital persa, a judia Ester se torna rainha. Mordecai a lembra de que talvez ela tenha chegado ali para salvar o seu povo.',['ester',4,14,14]],
   ['jrs','A Lei ensinada de novo','Em 458 a.C., Esdras, mestre da Lei, chega da Babilônia a Jerusalém para ensinar o povo a seguir a Lei de Deus.',['esdras',7,8,10]],
   ['sus','O pedido do copeiro','No palácio de Susã, Neemias, copeiro do rei Artaxerxes, pede licença para reconstruir a cidade dos seus pais. O rei concorda.',['neemias',2,5,6]],
   ['jrs','Muros em 52 dias','Mesmo sob ameaças dos inimigos, o povo termina de reconstruir os muros de Jerusalém em apenas 52 dias.',['neemias',6,15,15]]]}
});
// 004 · As sete igrejas do Apocalipse (mapa do Mediterrâneo), na ordem das cartas
Object.assign(ROUTES,{
 'mapa-igrejas':{t:'As sete igrejas do Apocalipse',base:'mediterraneo',books:['apocalipse'],zoom:5,
  intro:'Exilado em Patmos, João recebe de Jesus sete cartas para sete igrejas da Ásia. Siga o caminho do mensageiro, na ordem em que as cartas aparecem.',
  legend:'O percurso liga as cidades na ordem das cartas, que acompanha uma estrada romana em círculo pela província da Ásia. As ruínas das sete cidades ficam na Turquia de hoje.',
  P:{pat:['Patmos',26.55,37.32,1,'l'],efe:['Éfeso',27.34,37.94,1],esm:['Esmirna',27.14,38.42,1,'l'],per:['Pérgamo',27.18,39.12,1,'l'],tia:['Tiatira',27.84,38.92,1],sar:['Sardes',28.04,38.48,1],fil:['Filadélfia',28.52,38.35,1],lao:['Laodiceia',29.11,37.84,1]},
  path:['pat','efe','esm','per','tia','sar','fil','lao'],
  S:[['pat','A visão no dia do Senhor','Exilado na ilha por causa da palavra de Deus, João vê Jesus glorificado e recebe a ordem de escrever às sete igrejas.',['apocalipse',1,9,11]],
   ['efe','O primeiro amor','A igreja trabalha muito e não desiste, mas já não ama Jesus como no princípio. Ele a chama de volta.',['apocalipse',2,2,4]],
   ['esm','Fiéis até a morte','Pobre e perseguida, a igreja é rica aos olhos de Deus. Jesus pede que ela não tenha medo e seja fiel até a morte.',['apocalipse',2,9,10]],
   ['per','Firmes numa cidade difícil','A igreja vive onde está o trono de Satanás e continua fiel, mesmo depois da morte de Antipas, testemunha de Jesus.',['apocalipse',2,13,13]],
   ['tia','Um amor que cresce','Jesus elogia o amor, a fé, o serviço e a paciência da igreja, que faz mais agora do que no princípio.',['apocalipse',2,19,19]],
   ['sar','Viva só na fama','A igreja tem fama de viva, mas está morta. Jesus manda que ela acorde e fortaleça o pouco que resta.',['apocalipse',3,1,2]],
   ['fil','Uma porta aberta','A igreja tem pouca força, mas guarda a palavra de Jesus. Diante dela, ele abre uma porta que ninguém pode fechar.',['apocalipse',3,8,8]],
   ['lao','Nem quente nem frio','A igreja se acha rica e sem necessidades, mas está morna. Mesmo assim, Jesus bate à porta e quer entrar.',['apocalipse',3,15,20]]]}
});
{const seen=new Set();for(const id of ['mapa-davi','mapa-mundo-at','mapa-elias','mapa-reinos','mapa-exilio','mapa-igrejas']){const r=ROUTES[id],pj=PROJ(r.base);
  for(const k in r.P){const p=r.P[k];if(seen.has(p))continue;seen.add(p);const[x,y]=pj(p[1],p[2]);p[1]=x;p[2]=y}
  if(r.AP)for(const k in r.AP)r.AP[k]=r.AP[k].map(([a,b])=>pj(a,b));if(r.C)r.C=r.C.map(([n,a,b,t])=>{const[x,y]=pj(a,b);return[n,x,y,t]})}}

// Grupos da página de mapas, na ordem da história. Uma rota nova entra no grupo do seu período.
const GRUPOS=[
 ['Patriarcas',['mapa-mundo-at','mapa-abraao']],
 ['Êxodo e conquista',['mapa-exodo','mapa-tribos']],
 ['Reino',['mapa-davi','mapa-reinos','mapa-elias']],
 ['Exílio e retorno',['mapa-exilio']],
 ['Jesus',['mapa-jesus','mapa-jerusalem']],
 ['Igreja',['mapa-paulo','mapa-paulo-2','mapa-paulo-3','mapa-roma','mapa-igrejas']]
];
// Lista de cartões: rotas na ordem de GRUPOS (cada uma sabe seu grupo), depois o atlas histórico
const MAPS=[...GRUPOS.flatMap(([g,ids])=>ids.map(id=>{const r=ROUTES[id];return{id,t:r.t,b:r.books,base:r.base,rota:true,g}})),...Object.entries(ATLAS).map(([id,a])=>({id,t:a.t,b:a.books,base:a.base}))];

