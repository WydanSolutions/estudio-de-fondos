// =====================================================
//  Fondos Wydan · interfaz
// =====================================================
(async function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const F=Fondos;

// ---------- paletas (combinan con el azul marino y gris del logo) ----------
const PALETAS={
  'Rosa Wydan':     {bg:'#fbeff1',c1:'#f4c9d3',c2:'#e7a1b2',c3:'#c97b90',acc:'#1f3350'},
  'Rosa empolvado': {bg:'#f6ebe8',c1:'#ebd3d1',c2:'#d6aaad',c3:'#b07f86',acc:'#3d5a7a'},
  'Malva':          {bg:'#f4ecf2',c1:'#e4cfe0',c2:'#c9a3bf',c3:'#946f8c',acc:'#2a3a5c'},
  'Rosa y azul':    {bg:'#f9eef0',c1:'#f2c6d0',c2:'#bccfe2',c3:'#7d9cbc',acc:'#1b2a44'},
  'Durazno':        {bg:'#fdf1ea',c1:'#f9d5c8',c2:'#f2ad9e',c3:'#d9857a',acc:'#1f3350'},
  'Frutilla':       {bg:'#fff1f4',c1:'#ffc8d6',c2:'#ff98b2',c3:'#f0708f',acc:'#1f3350'},
  'Champagne':      {bg:'#f8f0e8',c1:'#efdcd3',c2:'#dfbcb1',c3:'#b98f82',acc:'#8c7a6b'},
  'Rosa noche':     {bg:'#1c2438',c1:'#2d3653',c2:'#c98a9c',c3:'#e8b4c1',acc:'#f6d9e0'},
};
const TINTES=[{k:'original',n:'Original'},{k:'plateado',n:'Plateado'},{k:'oroRosa',n:'Oro rosa'},{k:'dorado',n:'Dorado'},
  {k:'marino',n:'Azul marino'},{k:'blanco',n:'Blanco'},{k:'rosa',n:'Rosa'},{k:'acento',n:'Color detalle'},{k:'custom',n:'Otro…'}];
const GRADS={plateado:['#7d838b','#eef0f3','#a3a9b1','#f8f9fb','#8a9099'],oroRosa:['#a35d6a','#f5d0c5','#c98b8f','#f9e2da','#b76e79'],dorado:['#8a6514','#f7e7a1','#c9a227','#fbefbf','#a67c1f']};

// ---------- logos ----------
// modo: 'color' (png transparente), 'mascara' (logo oscuro sobre fondo claro → se recorta), 'tarjeta' (se usa tal cual), 'keyAuto' (subido)
const LOGOS=[
  {id:'wydan_arbol',   grupo:'Wydan',             n:'Árbol',               src:'assets/wydan-horizontal.png', crop:[0,0,570,565], modo:'color'},
  {id:'wydan_completo',grupo:'Wydan',             n:'Árbol + nombre',      src:'assets/wydan-horizontal.png', modo:'color'},
  {id:'wm_mono',       grupo:'Estudio W. Machado',n:'Monograma WM 2025',   src:'assets/wm2025-gris.png', crop:[330,340,350,200], modo:'mascara', fondo:234},
  {id:'wm_completo',   grupo:'Estudio W. Machado',n:'WM 2025 + nombre',    src:'assets/wm2025-gris.png', crop:[300,335,425,372], modo:'mascara', fondo:234},
  {id:'wm_firma',      grupo:'Estudio W. Machado',n:'W. machado (firma)',  src:'assets/wmachado-firma.png', modo:'color'},
  {id:'wm_tarjeta_azul',  grupo:'Estudio W. Machado',n:'Tarjeta 2025 azul',  src:'assets/wm2025-negro.png', crop:[18,196,984,622], modo:'tarjeta'},
  {id:'wm_tarjeta_blanca',grupo:'Estudio W. Machado',n:'Tarjeta 2025 blanca',src:'assets/wm2025-blanco.png', crop:[72,262,878,512], modo:'tarjeta'},
  {id:'ninguno',       grupo:'Otros',             n:'Sin logo'},
  {id:'propio',        grupo:'Otros',             n:'Subir mi logo', modo:'keyAuto'},
];
const logoById=id=>LOGOS.find(l=>l.id===id);
const imgCache={};
function loadImg(src){return imgCache[src]||(imgCache[src]=new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src}))}
function trim(c){const x=c.getContext('2d');const d=x.getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=-1,y1=-1;
  for(let y=0;y<c.height;y++)for(let xx=0;xx<c.width;xx++){if(d[(y*c.width+xx)*4+3]>12){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y}}
  if(x1<0)return c;const p=2;x0=Math.max(0,x0-p);y0=Math.max(0,y0-p);x1=Math.min(c.width-1,x1+p);y1=Math.min(c.height-1,y1+p);
  const o=document.createElement('canvas');o.width=x1-x0+1;o.height=y1-y0+1;o.getContext('2d').drawImage(c,x0,y0,o.width,o.height,0,0,o.width,o.height);return o}
async function ensureLogo(id){
  const L=logoById(id);if(!L||!L.src)return null;if(L.base)return L.base;
  const img=await loadImg(L.src);const [x,y,w,h]=L.crop||[0,0,img.naturalWidth,img.naturalHeight];
  const s=Math.min(1,1400/w);const cw=Math.round(w*s),ch=Math.round(h*s);
  let c=document.createElement('canvas');c.width=cw;c.height=ch;const x2=c.getContext('2d');x2.drawImage(img,x,y,w,h,0,0,cw,ch);
  if(L.modo==='mascara'){const im=x2.getImageData(0,0,cw,ch);const p=im.data;const b=L.fondo||240;
    for(let i=0;i<p.length;i+=4){const lum=0.299*p[i]+0.587*p[i+1]+0.114*p[i+2];const a=Math.max(0,Math.min(1,(b-25-lum)/(b-70)));p[i]=p[i+1]=p[i+2]=18;p[i+3]=a*p[i+3]}
    x2.putImageData(im,0,0);c=trim(c)}
  else if(L.modo==='keyAuto'&&L.quitar){const im=x2.getImageData(0,0,cw,ch);const p=im.data;
    const cs=[[0,0],[cw-1,0],[0,ch-1],[cw-1,ch-1]].map(([a,b2])=>{const k=(b2*cw+a)*4;return [p[k],p[k+1],p[k+2]]});
    const bg=[0,1,2].map(j=>cs.reduce((s2,q)=>s2+q[j],0)/4);
    for(let i=0;i<p.length;i+=4){const dd=Math.max(Math.abs(p[i]-bg[0]),Math.abs(p[i+1]-bg[1]),Math.abs(p[i+2]-bg[2]));const a=Math.max(0,Math.min(1,(dd-14)/90));
      if(a>0&&a<1){for(let j=0;j<3;j++)p[i+j]=Math.max(0,Math.min(255,bg[j]+(p[i+j]-bg[j])/a))}p[i+3]=a*p[i+3]}
    x2.putImageData(im,0,0);c=trim(c)}
  else if(L.modo!=='tarjeta'){c=trim(c)}
  L.base=c;L.tints={};return c;
}
function tintColor(st){const P=st.colors;return {marino:'#1b2a44',blanco:'#ffffff',rosa:P.c3,acento:P.acc,custom:st.tintColor}[st.tint]}
function tinted(L,tint,solid){
  if(!L.base)return null;if(L.modo==='tarjeta'||tint==='original')return L.base;
  const key=tint+'|'+(solid||'');if(L.tints[key])return L.tints[key];
  const b=L.base;const c=document.createElement('canvas');c.width=b.width;c.height=b.height;const x=c.getContext('2d');x.drawImage(b,0,0);x.globalCompositeOperation='source-in';
  if(GRADS[tint]){const g=x.createLinearGradient(0,0,b.width,b.height);GRADS[tint].forEach((col,i,a)=>g.addColorStop(i/(a.length-1),col));x.fillStyle=g}else x.fillStyle=solid;
  x.fillRect(0,0,b.width,b.height);L.tints[key]=c;return c;
}

// ---------- estado ----------
const DEF={design:'degrade',pal:'Rosa Wydan',colors:{...PALETAS['Rosa Wydan']},seed:1,dens:0.5,esc:1,grain:12,
  logo:'wydan_arbol',tint:'original',tintColor:'#1f3350',logoSize:34,lx:0.5,ly:0.58,logoAlpha:1,badge:true,badgeColor:'#ffffff',
  text:'',font:'script',textSize:120,textColor:'acc',textCustom:'#1f3350',ty:0.78,res:'1290x2796',lock:true};
const IDEAS=[
  {n:'Wydan suave',design:'degrade',pal:'Rosa Wydan',logo:'wydan_arbol',logoSize:34,ly:0.58,badge:true},
  {n:'Damero rosa',design:'damero',pal:'Frutilla',dens:0.4,logo:'ninguno'},
  {n:'Boho Wydan',design:'arcos',pal:'Rosa empolvado',logo:'wydan_arbol',tint:'marino',logoSize:17,ly:0.84},
  {n:'Margaritas',design:'flores',pal:'Rosa Wydan',dens:0.45,logo:'ninguno'},
  {n:'Mármol WM',design:'marmol',pal:'Rosa Wydan',logo:'wm_mono',tint:'marino',logoSize:46,ly:0.55},
  {n:'Patrón Wydan',design:'monograma',pal:'Rosa y azul',logo:'ninguno',dens:0.45},
  {n:'Arco y sol',design:'minimal',pal:'Durazno',logo:'ninguno',text:'Creciendo juntos',font:'script',textSize:110,ty:0.925},
  {n:'Noche de brillos',design:'brillos',pal:'Rosa noche',logo:'wydan_arbol',tint:'blanco',logoSize:30,ly:0.6},
  {n:'Vichy W. Machado',design:'cuadros',pal:'Rosa Wydan',logo:'wm_firma',tint:'marino',badge:true,badgeColor:'#fffafa',logoSize:46,ly:0.6},
  {n:'Ondas malva',design:'ondas',pal:'Malva',logo:'ninguno'},
  {n:'Acuarela WM',design:'acuarela',pal:'Rosa empolvado',logo:'wm_mono',tint:'marino',logoSize:34,ly:0.5,text:'W. Machado',font:'script',textSize:150,ty:0.62},
  {n:'Anillos Wydan',design:'anillos',pal:'Rosa Wydan',logo:'wydan_arbol',logoSize:30,ly:0.6,badge:true},
  {n:'Corazones',design:'corazones',pal:'Frutilla',dens:0.4,logo:'ninguno'},
  {n:'Nubes',design:'nubes',pal:'Rosa y azul',logo:'ninguno'},
  {n:'Formas',design:'organico',pal:'Durazno',logo:'ninguno'},
  {n:'Tarjeta azul',design:'rayas',pal:'Rosa empolvado',dens:0.3,logo:'wm_tarjeta_azul',logoSize:74,ly:0.58},
  {n:'Tarjeta blanca',design:'degrade',pal:'Malva',logo:'wm_tarjeta_blanca',logoSize:76,ly:0.58},
  {n:'WM plateado',design:'degrade',pal:'Rosa noche',logo:'wm_completo',tint:'plateado',logoSize:58,ly:0.56,badge:false},
];
function ideaState(i){const s={...DEF,badge:false,...i};s.colors={...PALETAS[s.pal]};delete s.n;return s}

let state;
try{state={...DEF,...JSON.parse(localStorage.getItem('fondosWydan')||'{}')};if(state.logo==='propio')state.logo='ninguno'}catch(e){state={...DEF}}
state.colors={...DEF.colors,...state.colors};
const save=()=>{try{localStorage.setItem('fondosWydan',JSON.stringify(state))}catch(e){}};

// ---------- render ----------
function roundRect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function drawLogo(c,W,H,st){
  const L=logoById(st.logo);if(!L||!L.base)return;const img=tinted(L,st.tint,tintColor(st));const u=W/1290;
  let w=W*st.logoSize/100,h=w*img.height/img.width;if(h>H*0.6){h=H*0.6;w=h*img.width/img.height}const x=st.lx*W,y=st.ly*H;
  c.save();c.globalAlpha=st.logoAlpha;
  if(L.modo==='tarjeta'){const r=Math.min(w,h)*0.05;c.shadowColor='rgba(70,25,45,.3)';c.shadowBlur=44*u;c.shadowOffsetY=18*u;roundRect(c,x-w/2,y-h/2,w,h,r);c.fillStyle='#fff';c.fill();
    c.shadowColor='transparent';roundRect(c,x-w/2,y-h/2,w,h,r);c.clip();c.drawImage(img,x-w/2,y-h/2,w,h);c.restore();return}
  if(st.badge){c.save();c.shadowColor='rgba(70,25,45,.22)';c.shadowBlur=40*u;c.shadowOffsetY=14*u;c.fillStyle=st.badgeColor;const asp=w/h;
    if(asp<1.5){const r=Math.max(w,h)*0.5*(asp>1.1?1.12:1.3);c.beginPath();c.arc(x,y,r,0,7);c.fill()}else{const bw=w*1.2,bh=h*1.7;roundRect(c,x-bw/2,y-bh/2,bw,bh,bh/2);c.fill()}c.restore()}
  c.drawImage(img,x-w/2,y-h/2,w,h);c.restore();
}
const FONTS={script:['400','"Pinyon Script"'],serif:['italic 500','"Cormorant Garamond"'],play:['italic 500','"Playfair Display"'],sans:['500','Montserrat']};
function drawText(c,W,H,st){
  if(!st.text||!st.text.trim())return;const u=W/1290;const [sty,fam]=FONTS[st.font]||FONTS.script;const size=st.textSize*u*(st.font==='sans'?0.55:1);
  c.save();c.font=`${sty} ${size}px ${fam}`;c.textAlign='center';c.textBaseline='middle';
  c.fillStyle={acc:st.colors.acc,c3:st.colors.c3,white:'#ffffff',custom:st.textCustom}[st.textColor]||st.colors.acc;
  if('letterSpacing' in c)c.letterSpacing=st.font==='sans'?`${Math.round(size*0.28)}px`:'0px';
  const lines=(st.font==='sans'?st.text.toUpperCase():st.text).split('\n');
  lines.forEach((ln,i)=>c.fillText(ln,W/2+(st.font==='sans'?size*0.14:0),st.ty*H+(i-(lines.length-1)/2)*size*1.2));c.restore();
}
function drawLock(c,W,H){
  const u=W/1290;const now=new Date();c.save();
  c.fillStyle='#000';roundRect(c,W/2-190*u,40*u,380*u,112*u,56*u);c.fill();
  c.fillStyle='rgba(255,255,255,.96)';c.shadowColor='rgba(0,0,0,.22)';c.shadowBlur=24*u;c.textAlign='center';c.textBaseline='alphabetic';
  let fecha=now.toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'});fecha=fecha.charAt(0).toUpperCase()+fecha.slice(1);
  c.font=`600 ${54*u}px -apple-system,"SF Pro Display",Montserrat,sans-serif`;c.fillText(fecha,W/2,H*0.098);
  c.font=`600 ${290*u}px -apple-system,"SF Pro Display",Montserrat,sans-serif`;c.fillText(now.toLocaleTimeString('es',{hour:'2-digit',minute:'2-digit',hour12:false}),W/2,H*0.195);
  c.shadowBlur=0;c.fillStyle='rgba(30,30,40,.28)';[[0.16],[0.84]].forEach(([fx])=>{c.beginPath();c.arc(W*fx,H*0.925,74*u,0,7);c.fill()});
  c.fillStyle='rgba(255,255,255,.9)';roundRect(c,W/2-230*u,H-34*u,460*u,14*u,7*u);c.fill();c.restore();
}
function patternTile(st){
  let L=logoById(st.logo);if(!L||!L.base||L.modo==='tarjeta')L=logoById('wydan_arbol');return L.base?tinted(L,'solid',st.colors.c3):null;
}
function render(cv,st,scale,lock){
  const [W0,H0]=st.res.split('x').map(Number);const W=Math.max(2,Math.round(W0*scale)),H=Math.max(2,Math.round(H0*scale));
  cv.width=W;cv.height=H;const c=cv.getContext('2d');
  F.seed(st.design+'|'+st.seed+'|'+JSON.stringify(st.colors));
  const o={u:W/1290,dens:st.dens,esc:st.esc,lx:st.lx,ly:st.ly,tile:st.design==='monograma'?patternTile(st):null};
  F.D[st.design].draw(c,W,H,st.colors,o);
  c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.filter='none';
  F.grain(c,W,H,st.grain);
  drawLogo(c,W,H,st);drawText(c,W,H,st);
  if(lock)drawLock(c,W,H);
}

// ---------- vista previa ----------
const prev=$('#preview');
function previewScale(){const [W0]=state.res.split('x').map(Number);const css=prev.getBoundingClientRect().width||320;return Math.min(0.5,(css*Math.min(2,window.devicePixelRatio||1))/W0)}
let busy=false,again=false;
async function refresh(){if(busy){again=true;return}busy=true;
  await ensureLogo(state.logo);if(state.design==='monograma')await ensureLogo('wydan_arbol');
  await new Promise(r=>requestAnimationFrame(r));
  render(prev,state,previewScale(),state.lock);save();busy=false;if(again){again=false;refresh()}}

// ---------- miniaturas ----------
const thumbQueue=[];let thumbRunning=false;
function queueThumb(cv,st){const i=thumbQueue.findIndex(t=>t.cv===cv);if(i>=0)thumbQueue.splice(i,1);thumbQueue.push({cv,st});if(!thumbRunning)runThumbs()}
async function runThumbs(){thumbRunning=true;while(thumbQueue.length){const {cv,st}=thumbQueue.shift();await ensureLogo(st.logo);await ensureLogo('wydan_arbol');
  render(cv,st,0.14,false);await new Promise(r=>setTimeout(r,0))}thumbRunning=false}

// Ideas
const ideasBox=$('#ideas');
IDEAS.forEach((idea,i)=>{const b=document.createElement('button');b.className='thumb';b.innerHTML=`<canvas></canvas><span>${idea.n}</span>`;
  b.onclick=()=>{state={...ideaState(idea),res:state.res,lock:state.lock};$$('#ideas .thumb').forEach(t=>t.classList.toggle('on',t===b));syncUI();refresh();refreshDesignThumbs()};
  ideasBox.appendChild(b);queueThumb(b.querySelector('canvas'),ideaState(idea))});

// Diseños
const disBox=$('#disenos');
Object.entries(F.D).forEach(([k,d])=>{const b=document.createElement('button');b.className='thumb';b.dataset.d=k;b.innerHTML=`<canvas></canvas><span>${d.nombre}</span>`;
  b.onclick=()=>{state.design=k;syncUI();refresh()};disBox.appendChild(b)});
let dtTimer;function refreshDesignThumbs(){clearTimeout(dtTimer);dtTimer=setTimeout(()=>{$$('#disenos .thumb').forEach(b=>queueThumb(b.querySelector('canvas'),{...state,design:b.dataset.d,logo:'ninguno',text:''}))},350)}

// Paletas
const palBox=$('#paletas');
Object.entries(PALETAS).forEach(([n,p])=>{const b=document.createElement('button');b.className='chip';b.dataset.p=n;
  b.innerHTML=`<span class="dots">${['bg','c1','c2','c3','acc'].map(k=>`<i style="background:${p[k]}"></i>`).join('')}</span>${n}`;
  b.onclick=()=>{state.pal=n;state.colors={...p};syncUI();refresh();refreshDesignThumbs()};palBox.appendChild(b)});
$$('[data-color]').forEach(inp=>inp.addEventListener('input',()=>{state.colors[inp.dataset.color]=inp.value;state.pal='';syncUI(false);refresh();refreshDesignThumbs()}));
$('#btnMezclar').onclick=()=>{const k=['c1','c2','c3'];const v=k.map(x=>state.colors[x]);for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[v[i],v[j]]=[v[j],v[i]]}k.forEach((x,i)=>state.colors[x]=v[i]);state.pal='';syncUI();refresh();refreshDesignThumbs()};

// Logos
const logosBox=$('#logos');
const grupos=[...new Set(LOGOS.map(l=>l.grupo))];
grupos.forEach(g=>{const d=document.createElement('div');d.className='grp';d.innerHTML=`<b>${g}</b>`;
  LOGOS.filter(l=>l.grupo===g).forEach(L=>{const b=document.createElement('button');b.className='logo-opt';b.dataset.l=L.id;b.innerHTML=`<canvas width="144" height="104"></canvas><span>${L.n}</span>`;
    b.onclick=()=>{if(L.id==='propio'&&!L.src){$('#archivoLogo').click()}state.logo=L.id;
      if(L.modo==='mascara'&&state.tint==='original')state.tint='marino';syncUI();refresh()};
    d.appendChild(b);drawLogoThumb(b.querySelector('canvas'),L)});logosBox.appendChild(d)});
async function drawLogoThumb(cv,L){const c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);c.fillStyle='#fbeff1';roundRect(c,0,0,cv.width,cv.height,18);c.fill();
  if(L.id==='ninguno'){c.strokeStyle='#d6aaad';c.lineWidth=3;c.beginPath();c.moveTo(50,30);c.lineTo(94,74);c.moveTo(94,30);c.lineTo(50,74);c.stroke();return}
  if(L.id==='propio'&&!L.src){c.strokeStyle='#c97b90';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(72,32);c.lineTo(72,72);c.moveTo(52,52);c.lineTo(92,52);c.stroke();return}
  await ensureLogo(L.id);const img=L.modo==='mascara'?tinted(L,'marino','#1b2a44'):L.base;const s=Math.min(124/img.width,84/img.height);c.drawImage(img,(144-img.width*s)/2,(104-img.height*s)/2,img.width*s,img.height*s)}
$('#archivoLogo').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const L=logoById('propio');L.src=r.result;L.base=null;L.quitar=$('#quitarFondo').checked;delete imgCache[L.src];state.logo='propio';state.tint='original';
  syncUI();refresh().then(()=>drawLogoThumb($('[data-l=propio] canvas'),L))};r.readAsDataURL(f)});
$('#quitarFondo').addEventListener('change',()=>{const L=logoById('propio');L.quitar=$('#quitarFondo').checked;L.base=null;if(L.src){refresh().then(()=>drawLogoThumb($('[data-l=propio] canvas'),L))}});
const tintBox=$('#tintes');
TINTES.forEach(t=>{const b=document.createElement('button');b.className='chip';b.dataset.t=t.k;const sw=GRADS[t.k]?`linear-gradient(135deg,${GRADS[t.k].join(',')})`:({original:'conic-gradient(#1f3350 0 33%,#3d6a92 0 66%,#9aa0a6 0)',marino:'#1b2a44',blanco:'#fff',rosa:'var(--rose-d)',acento:'#1f3350',custom:'conic-gradient(red,yellow,lime,cyan,blue,magenta,red)'}[t.k]);
  b.innerHTML=`<span class="sw" style="background:${sw}"></span>${t.n}`;b.onclick=()=>{state.tint=t.k;syncUI();refresh()};tintBox.appendChild(b)});

// Controles genéricos
const FMT={dens:v=>Math.round(v*100)+'%',esc:v=>'×'+(+v).toFixed(2),grain:v=>v,logoSize:v=>v+'%',ly:v=>Math.round(v*100)+'%',lx:v=>Math.round(v*100)+'%',logoAlpha:v=>Math.round(v*100)+'%',textSize:v=>v,ty:v=>Math.round(v*100)+'%'};
$$('[data-k]').forEach(el=>{const ev=(el.tagName==='SELECT'||el.type==='checkbox')?'change':'input';el.addEventListener(ev,()=>{const k=el.dataset.k;
  state[k]=el.type==='range'?Number(el.value):el.type==='checkbox'?el.checked:el.value;syncUI(false);refresh();if(['dens','esc','grain','res'].includes(k))refreshDesignThumbs()})});
$('#lock').addEventListener('change',e=>{state.lock=e.target.checked;refresh()});
$('#btnVariante').onclick=()=>{state.seed=(state.seed||1)+1;refresh()};

function syncUI(full=true){
  $$('[data-k]').forEach(el=>{const v=state[el.dataset.k];if(el.type==='checkbox')el.checked=!!v;else if(full||document.activeElement!==el)el.value=v});
  $$('[data-out]').forEach(o=>o.textContent=FMT[o.dataset.out](state[o.dataset.out]));
  $$('[data-color]').forEach(i=>{if(document.activeElement!==i)i.value=state.colors[i.dataset.color]});
  $$('#disenos .thumb').forEach(b=>b.classList.toggle('on',b.dataset.d===state.design));
  $$('#paletas .chip').forEach(b=>b.classList.toggle('on',b.dataset.p===state.pal));
  $$('.logo-opt').forEach(b=>b.classList.toggle('on',b.dataset.l===state.logo));
  $$('#tintes .chip').forEach(b=>b.classList.toggle('on',b.dataset.t===state.tint));
  const L=logoById(state.logo);
  $('#logoOpts').classList.toggle('hidden',state.logo==='ninguno');
  $('#tintes').parentElement.querySelector('h3').classList.toggle('hidden',L&&L.modo==='tarjeta');
  $('#tintes').classList.toggle('hidden',L&&L.modo==='tarjeta');
  $('#tintCustomBox').classList.toggle('hidden',state.tint!=='custom'||(L&&L.modo==='tarjeta'));
  $('#badgeColorBox').classList.toggle('hidden',!state.badge||(L&&L.modo==='tarjeta'));
  $('[data-k=badge]').parentElement.classList.toggle('hidden',L&&L.modo==='tarjeta');
  $('#subirBox').classList.toggle('hidden',state.logo!=='propio');
  $('#textCustomBox').classList.toggle('hidden',state.textColor!=='custom');
  $('#lock').checked=state.lock;
}

// ---------- descarga ----------
$('#btnDescargar').onclick=async()=>{
  const btn=$('#btnDescargar');btn.disabled=true;const t=btn.textContent;btn.textContent='Preparando…';
  await new Promise(r=>setTimeout(r,30));
  try{await ensureLogo(state.logo);const cv=document.createElement('canvas');render(cv,state,1,false);
    const blob=await new Promise(r=>cv.toBlob(r,'image/png'));const name=`fondo-wydan-${state.design}-${Date.now()%100000}.png`;
    const file=new File([blob],name,{type:'image/png'});
    const mobile=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if(mobile&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]})}catch(e){}}
    else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
  }catch(e){alert('No se pudo generar la imagen: '+e.message)}
  btn.disabled=false;btn.textContent=t;
};

// ---------- inicio ----------
try{await Promise.all(['400 40px "Pinyon Script"','italic 500 40px "Cormorant Garamond"','italic 500 40px "Playfair Display"','500 40px Montserrat','600 40px Montserrat'].map(f=>document.fonts.load(f)))}catch(e){}
syncUI();await refresh();refreshDesignThumbs();
window.addEventListener('resize',()=>refresh());
// modo para generar imágenes de muestra: ?idea=N&full=1
const q=new URLSearchParams(location.search);
if(q.has('idea')){const i=+q.get('idea');state={...ideaState(IDEAS[i]),res:q.get('res')||'1290x2796',lock:false};
  await ensureLogo(state.logo);await ensureLogo('wydan_arbol');document.body.innerHTML='';document.body.style.cssText='margin:0;background:#000';
  const cv=document.createElement('canvas');cv.style.display='block';render(cv,state,1,false);document.body.appendChild(cv);document.title='LISTO';}
})();
