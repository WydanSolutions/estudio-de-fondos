// =====================================================
//  Estudio de Fondos · Wydan & W. Machado · interfaz
// =====================================================
(async function(){
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const F=Fondos;
const clone=o=>JSON.parse(JSON.stringify(o));
const rand=(a,b)=>a+(b-a)*Math.random();
const rpick=a=>a[Math.floor(Math.random()*a.length)];

// ---------- paletas ----------
const FAMILIAS={
  'Rosas':{
    'Rosa Wydan':{bg:'#fbeff1',c1:'#f4c9d3',c2:'#e7a1b2',c3:'#c97b90',acc:'#1f3350'},
    'Rosa empolvado':{bg:'#f6ebe8',c1:'#ebd3d1',c2:'#d6aaad',c3:'#b07f86',acc:'#3d5a7a'},
    'Frutilla':{bg:'#fff1f4',c1:'#ffc8d6',c2:'#ff98b2',c3:'#f0708f',acc:'#1f3350'},
    'Durazno':{bg:'#fdf1ea',c1:'#f9d5c8',c2:'#f2ad9e',c3:'#d9857a',acc:'#1f3350'},
    'Malva':{bg:'#f4ecf2',c1:'#e4cfe0',c2:'#c9a3bf',c3:'#946f8c',acc:'#2a3a5c'},
    'Rosa y azul':{bg:'#f9eef0',c1:'#f2c6d0',c2:'#bccfe2',c3:'#7d9cbc',acc:'#1b2a44'},
    'Champagne':{bg:'#f8f0e8',c1:'#efdcd3',c2:'#dfbcb1',c3:'#b98f82',acc:'#8c7a6b'},
    'Rosa noche':{bg:'#1c2438',c1:'#2d3653',c2:'#c98a9c',c3:'#e8b4c1',acc:'#f6d9e0'}},
  'Azules':{
    'Azul Wydan':{bg:'#e8f0f8',c1:'#c4d9ee',c2:'#8bb0d6',c3:'#3d6a92',acc:'#1b2a44'},
    'Cielo':{bg:'#f2f8fc',c1:'#d6ecf8',c2:'#a9d3ee',c3:'#5fa3cf',acc:'#1e3a5f'},
    'Océano':{bg:'#e9f4f4',c1:'#bfe0e0',c2:'#7cbcc2',c3:'#2f7f8c',acc:'#0f2f3d'},
    'Denim':{bg:'#eef1f6',c1:'#c9d3e6',c2:'#8fa3c8',c3:'#4a5f8f',acc:'#1c2540'}},
  'Verdes':{
    'Salvia':{bg:'#f1f4ee',c1:'#d8e2d0',c2:'#aec2a4',c3:'#6f8f6a',acc:'#2f4a3a'},
    'Menta':{bg:'#eefaf5',c1:'#cdeee0',c2:'#9edcc2',c3:'#4fae8a',acc:'#1d4a3c'},
    'Oliva':{bg:'#f5f4ea',c1:'#e2e0c6',c2:'#c3c08f',c3:'#858449',acc:'#3b3a22'},
    'Eucalipto':{bg:'#eef3f1',c1:'#cfdcd6',c2:'#9db7ab',c3:'#5d7f72',acc:'#22352f'}},
  'Lilas':{
    'Lavanda':{bg:'#f5f2fb',c1:'#e0d8f3',c2:'#c2b3e8',c3:'#8c7cc4',acc:'#2e2a4f'},
    'Lila y rosa':{bg:'#f8f1f7',c1:'#ecd5ea',c2:'#d4b0e0',c3:'#a07bbf',acc:'#3a2850'},
    'Uva':{bg:'#f3eef6',c1:'#dccbe6',c2:'#b392c9',c3:'#6e4a8e',acc:'#25183a'}},
  'Neutros':{
    'Arena':{bg:'#f7f2eb',c1:'#ebdfcf',c2:'#d6c1a6',c3:'#a68a6d',acc:'#4a3b2f'},
    'Greige':{bg:'#f3f1ee',c1:'#e0dcd6',c2:'#c4bdb3',c3:'#8f877c',acc:'#3a3631'},
    'Café con leche':{bg:'#f6efe8',c1:'#e6d3c2',c2:'#c9a68a',c3:'#8c6448',acc:'#3b2619'},
    'Blanco y negro':{bg:'#f6f6f6',c1:'#e2e2e2',c2:'#b5b5b5',c3:'#6a6a6a',acc:'#141414'}},
  'Cálidos':{
    'Terracota':{bg:'#f8ede5',c1:'#efcdb6',c2:'#dc9d7c',c3:'#b5654a',acc:'#3b2a24'},
    'Atardecer':{bg:'#fff3e9',c1:'#ffd5b8',c2:'#ffa48a',c3:'#e2708a',acc:'#3a2350'},
    'Mostaza':{bg:'#fbf5e6',c1:'#f3e1b0',c2:'#e3bf62',c3:'#b8892c',acc:'#3d2f12'},
    'Coral':{bg:'#fff2ee',c1:'#ffd3c7',c2:'#ff9f8a',c3:'#e5674f',acc:'#2b2340'}},
  'Oscuros':{
    'Medianoche':{bg:'#0f1626',c1:'#1e2a44',c2:'#3d6a92',c3:'#8fb3d9',acc:'#e8eef5'},
    'Negro y dorado':{bg:'#0e0e10',c1:'#1f1f24',c2:'#7a6631',c3:'#c9a24d',acc:'#f1dfa8'},
    'Bosque nocturno':{bg:'#0f1c17',c1:'#1c3229',c2:'#3f6b57',c3:'#8fbfa6',acc:'#e5f2ea'},
    'Vino':{bg:'#1e0f16',c1:'#3a1a28',c2:'#7a2f4b',c3:'#d08aa5',acc:'#f6dfe7'}},
  'Vibrantes':{
    'Tropical':{bg:'#fff8e7',c1:'#ffd166',c2:'#06d6a0',c3:'#118ab2',acc:'#ef476f'},
    'Neón':{bg:'#0b0b1a',c1:'#2b1055',c2:'#7303c0',c3:'#ec38bc',acc:'#00f5d4'},
    'Arcoíris pastel':{bg:'#fffaf3',c1:'#ffd6e0',c2:'#c1e1ff',c3:'#b8e6c4',acc:'#7a6fbe'},
    'Limonada':{bg:'#fffde8',c1:'#fff3a6',c2:'#ffd23f',c3:'#ff8c42',acc:'#2d3047'}},
};
const PALETAS={},FAM_OF={};for(const [f,ps] of Object.entries(FAMILIAS))for(const [n,p] of Object.entries(ps)){PALETAS[n]=p;FAM_OF[n]=f}
function paletteFromColor(h,dark){return dark?{bg:F.darkH(h,0.86),c1:F.darkH(h,0.72),c2:F.darkH(h,0.35),c3:F.lightH(h,0.2),acc:F.lightH(h,0.85)}
  :{bg:F.lightH(h,0.9),c1:F.lightH(h,0.66),c2:F.lightH(h,0.36),c3:h,acc:F.darkH(h,0.72)}}
const DARK_DESIGNS=new Set(['aurora','galaxia','planeta','neon','retro80','bokeh','ciudad','hojas','artdeco']);

// ---------- dispositivos ----------
const DEVICES=[
  {id:'iphone18pm',g:'iPhone',n:'iPhone 18 Pro Max',w:1320,h:2868,t:'phone'},
  {id:'iphone17pm',g:'iPhone',n:'iPhone 16 / 17 Pro Max',w:1320,h:2868,t:'phone'},
  {id:'iphone17p',g:'iPhone',n:'iPhone 17 · 16 Pro · 17 Pro',w:1206,h:2622,t:'phone'},
  {id:'iphone15pm',g:'iPhone',n:'iPhone 15 Pro Max · 15/16 Plus',w:1290,h:2796,t:'phone'},
  {id:'iphone15',g:'iPhone',n:'iPhone 15 · 16 · 15 Pro',w:1179,h:2556,t:'phone'},
  {id:'iphone13',g:'iPhone',n:'iPhone 12 · 13 · 14',w:1170,h:2532,t:'phone'},
  {id:'android',g:'Android',n:'Samsung Galaxy S / Android',w:1080,h:2340,t:'phone'},
  {id:'tabs6lite',g:'Tablets',n:'Samsung Galaxy Tab S6 Lite',w:1200,h:2000,t:'tablet'},
  {id:'ipadpro13',g:'Tablets',n:'iPad Pro 13"',w:2064,h:2752,t:'tablet'},
  {id:'ipadair13',g:'Tablets',n:'iPad Air 13"',w:2048,h:2732,t:'tablet'},
  {id:'ipadpro11',g:'Tablets',n:'iPad Pro 11"',w:1668,h:2420,t:'tablet'},
  {id:'ipad11',g:'Tablets',n:'iPad · iPad Air 11"',w:1640,h:2360,t:'tablet'},
  {id:'ipadmini',g:'Tablets',n:'iPad mini',w:1488,h:2266,t:'tablet'},
  {id:'mba13',g:'Notebooks',n:'MacBook Air 13"',w:2560,h:1664,t:'laptop'},
  {id:'mbp14',g:'Notebooks',n:'MacBook Pro 14"',w:3024,h:1964,t:'laptop'},
  {id:'fhd',g:'Notebooks',n:'Notebook Full HD (1920×1080)',w:1920,h:1080,t:'laptop'},
  {id:'qhd',g:'Notebooks',n:'Notebook 2K (2560×1440)',w:2560,h:1440,t:'laptop'},
  {id:'uhd',g:'Notebooks',n:'Monitor 4K (3840×2160)',w:3840,h:2160,t:'laptop'},
  {id:'hd',g:'Notebooks',n:'Notebook HD (1366×768)',w:1366,h:768,t:'laptop'},
  {id:'awultra',g:'Relojes',n:'Apple Watch Ultra 49 mm',w:410,h:502,t:'watch'},
  {id:'aw46',g:'Relojes',n:'Apple Watch 46 mm',w:416,h:496,t:'watch'},
  {id:'aw42',g:'Relojes',n:'Apple Watch 42 mm',w:374,h:446,t:'watch'},
  {id:'gw',g:'Relojes',n:'Galaxy Watch (redondo, 480)',w:480,h:480,t:'watch',round:true},
  {id:'gw40',g:'Relojes',n:'Galaxy Watch 40 mm (redondo)',w:432,h:432,t:'watch',round:true},
];
const devOf=id=>DEVICES.find(d=>d.id===id)||DEVICES[0];
function dims(st){const d=devOf(st.device);let w=d.w,h=d.h;if(d.t==='tablet'&&st.orient==='h')[w,h]=[h,w];return {d,w,h}}

// ---------- logos ----------
const TINTES=[{k:'original',n:'Original'},{k:'plateado',n:'Plateado'},{k:'oroRosa',n:'Oro rosa'},{k:'dorado',n:'Dorado'},
  {k:'marino',n:'Azul marino'},{k:'blanco',n:'Blanco'},{k:'negro',n:'Negro'},{k:'rosa',n:'Color 3'},{k:'acento',n:'Color detalle'},{k:'custom',n:'Otro…'}];
const GRADS={plateado:['#7d838b','#eef0f3','#a3a9b1','#f8f9fb','#8a9099'],oroRosa:['#a35d6a','#f5d0c5','#c98b8f','#f9e2da','#b76e79'],dorado:['#8a6514','#f7e7a1','#c9a227','#fbefbf','#a67c1f']};
const LOGOS=[
  {id:'wydan_arbol',grupo:'Wydan',n:'Árbol',src:'assets/wydan-horizontal.png',crop:[0,0,570,565],modo:'color'},
  {id:'wydan_completo',grupo:'Wydan',n:'Árbol + nombre',src:'assets/wydan-horizontal.png',modo:'color'},
  {id:'wm_mono',grupo:'Estudio W. Machado',n:'Monograma WM 2025',src:'assets/wm2025-gris.png',crop:[330,340,350,200],modo:'mascara',fondo:234},
  {id:'wm_completo',grupo:'Estudio W. Machado',n:'WM 2025 + nombre',src:'assets/wm2025-gris.png',crop:[300,335,425,372],modo:'mascara',fondo:234},
  {id:'wm_firma',grupo:'Estudio W. Machado',n:'W. machado (firma)',src:'assets/wmachado-firma.png',modo:'color'},
  {id:'wm_tarjeta_azul',grupo:'Estudio W. Machado',n:'Tarjeta 2025 azul',src:'assets/wm2025-negro.png',crop:[18,196,984,622],modo:'tarjeta'},
  {id:'wm_tarjeta_blanca',grupo:'Estudio W. Machado',n:'Tarjeta 2025 blanca',src:'assets/wm2025-blanco.png',crop:[72,262,878,512],modo:'tarjeta'},
  {id:'ninguno',grupo:'Otros',n:'Sin logo'},
  {id:'propio',grupo:'Otros',n:'Subir mi logo',modo:'keyAuto'},
];
const logoById=id=>LOGOS.find(l=>l.id===id);
const imgCache={};
function loadImg(src){return imgCache[src]||(imgCache[src]=new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src}))}
function trim(c){const x=c.getContext('2d');const d=x.getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=-1,y1=-1;
  for(let y=0;y<c.height;y++)for(let xx=0;xx<c.width;xx++){if(d[(y*c.width+xx)*4+3]>12){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y}}
  if(x1<0)return c;x0=Math.max(0,x0-2);y0=Math.max(0,y0-2);x1=Math.min(c.width-1,x1+2);y1=Math.min(c.height-1,y1+2);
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
    const cs=[[0,0],[cw-1,0],[0,ch-1],[cw-1,ch-1]].map(([a,b2])=>{const k=(b2*cw+a)*4;return [p[k],p[k+1],p[k+2]]});const bg=[0,1,2].map(j=>cs.reduce((s2,q)=>s2+q[j],0)/4);
    for(let i=0;i<p.length;i+=4){const dd=Math.max(Math.abs(p[i]-bg[0]),Math.abs(p[i+1]-bg[1]),Math.abs(p[i+2]-bg[2]));const a=Math.max(0,Math.min(1,(dd-14)/90));
      if(a>0&&a<1){for(let j=0;j<3;j++)p[i+j]=Math.max(0,Math.min(255,bg[j]+(p[i+j]-bg[j])/a))}p[i+3]=a*p[i+3]}x2.putImageData(im,0,0);c=trim(c)}
  else if(L.modo!=='tarjeta')c=trim(c);
  L.base=c;L.tints={};return c;
}
function tintColorOf(st,l){const P=st.colors;return {marino:'#1b2a44',blanco:'#ffffff',negro:'#111111',rosa:P.c3,acento:P.acc,custom:l.tintColor}[l.tint]}
function tinted(L,tint,solid){
  if(!L.base)return null;if(L.modo==='tarjeta'||tint==='original')return L.base;const key=tint+'|'+(solid||'');if(L.tints[key])return L.tints[key];
  const b=L.base;const c=document.createElement('canvas');c.width=b.width;c.height=b.height;const x=c.getContext('2d');x.drawImage(b,0,0);x.globalCompositeOperation='source-in';
  if(GRADS[tint]){const g=x.createLinearGradient(0,0,b.width,b.height);GRADS[tint].forEach((col,i,a)=>g.addColorStop(i/(a.length-1),col));x.fillStyle=g}else x.fillStyle=solid||'#000';
  x.fillRect(0,0,b.width,b.height);L.tints[key]=c;return c;
}
// color aproximado de cada tinte (para medir contraste)
function tintSample(st,l){const P=st.colors;switch(l.tint){case 'original':return l.id.startsWith('wydan')?'#2f5578':'#141414';case 'plateado':return '#c9cdd3';case 'oroRosa':return '#d8a5a5';case 'dorado':return '#d4af37';
  case 'marino':return '#1b2a44';case 'blanco':return '#ffffff';case 'negro':return '#111111';case 'rosa':return P.c3;case 'acento':return P.acc;case 'custom':return l.tintColor;default:return '#000000'}}

// ---------- estado ----------
const LDEF={id:'ninguno',tint:'original',tintColor:'#1f3350',size:34,x:0.5,y:0.58,alpha:1,badge:false,badgeColor:'#ffffff'};
const mkL=(id,o={})=>({...LDEF,id,...o});
const DEF={device:'iphone18pm',orient:'v',design:'degrade',pal:'Azul Wydan',colors:{...PALETAS['Azul Wydan']},seed:1,dens:0.5,esc:1,grain:12,solid:'#3d6a92',fx:[],fxk:0.6,
  logos:[mkL('wydan_arbol',{badge:true}),mkL('ninguno',{tint:'marino',y:0.72})],slot:0,
  text:'',font:'script',textSize:120,textColor:'acc',textCustom:'#1f3350',tx:0.5,ty:0.8,lock:true};
const LAYOUTS=[
  {k:'apilados',n:'Uno arriba del otro',p:[{x:0.5,y:0.46,size:30},{x:0.5,y:0.66,size:40}]},
  {k:'lado',n:'Lado a lado',p:[{x:0.31,y:0.6,size:28},{x:0.69,y:0.6,size:32}]},
  {k:'esquinas',n:'En las esquinas de abajo',p:[{x:0.2,y:0.82,size:18},{x:0.8,y:0.82,size:22}]},
  {k:'grande',n:'Uno grande y otro chico',p:[{x:0.5,y:0.54,size:46},{x:0.5,y:0.8,size:22}]},
];
const IDEAS=[
  {n:'Wydan suave',design:'degrade',pal:'Azul Wydan',logos:[{id:'wydan_arbol',size:34,y:0.58,badge:true}]},
  {n:'Dúo de marcas',design:'degrade',pal:'Arena',logos:[{id:'wydan_arbol',size:30,y:0.46,badge:true},{id:'wm_mono',tint:'marino',size:40,y:0.66}]},
  {n:'Azul acanalado',design:'solido',pal:'Azul Wydan',solid:'#3d6a92',fx:['acanalado','luz'],logos:[{id:'wydan_arbol',tint:'blanco',size:34,y:0.58}]},
  {n:'Cristal Wydan',design:'solidoDegrade',pal:'Azul Wydan',solid:'#8bb0d6',fx:['cristal','destellos'],logos:[{id:'wydan_arbol',size:28,y:0.5,badge:true},{id:'wm_mono',tint:'marino',size:34,y:0.66}]},
  {n:'Negro elegante',design:'solidoRadial',pal:'Medianoche',solid:'#2a2a2e',fx:['vineta','marco'],logos:[{id:'wm_completo',tint:'plateado',size:56,y:0.55}]},
  {n:'Rosa holográfico',design:'solidoRadial',pal:'Rosa Wydan',solid:'#e7a1b2',fx:['holo','destellos'],logos:[{id:'wydan_arbol',tint:'blanco',size:30,y:0.58}]},
  {n:'Salvia esmerilado',design:'dosTonos',pal:'Salvia',solid:'#8fa98a',fx:['esmerilado','lino'],logos:[{id:'wm_firma',tint:'blanco',size:48,y:0.42}]},
  {n:'Formas 3D',design:'formas3d',pal:'Rosa Wydan'},
  {n:'Esferas 3D',design:'esferas3d',pal:'Lavanda'},
  {n:'Cintas 3D',design:'cintas3d',pal:'Azul Wydan',logos:[{id:'wydan_arbol',size:30,y:0.58,badge:true}]},
  {n:'Arcos 3D',design:'arcos3d',pal:'Salvia'},
  {n:'Papel plegado',design:'pliegues3d',pal:'Arena',logos:[{id:'wm_completo',tint:'marino',size:56,y:0.55}]},
  {n:'Burbujas',design:'burbujas',pal:'Arcoíris pastel'},
  {n:'Damero rosa',design:'damero',pal:'Frutilla',dens:0.4},
  {n:'Boho Wydan',design:'arcos',pal:'Rosa empolvado',logos:[{id:'wydan_arbol',tint:'marino',size:17,y:0.84}]},
  {n:'Margaritas',design:'flores',pal:'Rosa Wydan',dens:0.45},
  {n:'Mármol WM',design:'marmol',pal:'Rosa Wydan',logos:[{id:'wm_mono',tint:'marino',size:46,y:0.55}]},
  {n:'Atardecer',design:'montanas',pal:'Atardecer'},
  {n:'Aurora',design:'aurora',pal:'Medianoche',logos:[{id:'wydan_arbol',tint:'blanco',size:26,y:0.58}]},
  {n:'Noche de brillos',design:'brillos',pal:'Rosa noche',logos:[{id:'wydan_arbol',tint:'blanco',size:30,y:0.6}]},
  {n:'Art déco',design:'artdeco',pal:'Negro y dorado',logos:[{id:'wm_mono',tint:'dorado',size:40,y:0.5}]},
  {n:'Vichy W. Machado',design:'cuadros',pal:'Rosa Wydan',logos:[{id:'wm_firma',tint:'marino',badge:true,badgeColor:'#fffafa',size:46,y:0.6}]},
  {n:'Bosque',design:'bosque',pal:'Salvia'},
  {n:'Cubos 3D',design:'cubos3d',pal:'Cielo'},
  {n:'Bauhaus',design:'bauhaus',pal:'Terracota'},
  {n:'Tarjeta azul',design:'rayas',pal:'Rosa empolvado',dens:0.3,logos:[{id:'wm_tarjeta_azul',size:74,y:0.58}]},
  {n:'WM plateado',design:'degrade',pal:'Medianoche',logos:[{id:'wm_completo',tint:'plateado',size:58,y:0.56}]},
  {n:'Galaxia',design:'galaxia',pal:'Vino'},
  {n:'Acuarela WM',design:'acuarela',pal:'Eucalipto',logos:[{id:'wm_mono',tint:'marino',size:34,y:0.5}],text:'W. Machado',textSize:150,ty:0.62},
];
function ideaState(i,base=state){const s=clone(DEF);Object.assign(s,clone(i));delete s.n;s.colors={...PALETAS[s.pal]};
  const ls=(i.logos||[]).map(l=>mkL(l.id,l));while(ls.length<2)ls.push(mkL('ninguno',{tint:'marino',y:0.72}));s.logos=ls;
  if(base){s.device=base.device;s.orient=base.orient;s.lock=base.lock}if(ls[0].id!=='ninguno'&&ls[1].id!=='ninguno')fitLayout(s,'apilados');return s}

let state;
try{const sv=JSON.parse(localStorage.getItem('estudioFondos5')||'null');state=sv?{...clone(DEF),...sv}:clone(DEF)}catch(e){state=clone(DEF)}
state.colors={...DEF.colors,...state.colors};if(!Array.isArray(state.logos)||state.logos.length<2)state.logos=clone(DEF.logos);
state.logos=state.logos.map(l=>({...LDEF,...l,id:l.id==='propio'?'ninguno':l.id}));if(!F.D[state.design])state.design='degrade';if(!Array.isArray(state.fx))state.fx=[];if(!state.solid)state.solid='#3d6a92';
const save=()=>{try{localStorage.setItem('estudioFondos5',JSON.stringify(state))}catch(e){}};
const cur=()=>state.logos[state.slot];

// ---------- dibujo ----------
function roundRect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function patternTile(st){let L=logoById(st.logos[0].id);if(!L||!L.base||L.modo==='tarjeta'){L=logoById(st.logos[1].id);if(!L||!L.base||L.modo==='tarjeta')L=logoById('wydan_arbol')}return L.base?tinted(L,'solid',st.colors.c3):null}
function drawBg(c,W,H,st){
  F.seed(st.design+'|'+st.seed+'|'+JSON.stringify(st.colors));
  const o={u:Math.min(W,H)/1290,dens:st.dens,esc:st.esc,solid:st.solid,tile:st.design==='monograma'?patternTile(st):null};
  c.save();F.D[st.design].draw(c,W,H,st.colors,o);c.restore();F.applyFx(c,W,H,st.colors,o,st.fx||[],st.fxk??0.6);
  c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.filter='none';c.shadowColor='transparent';
  F.grain(c,W,H,st.grain);
}
function logoBox(W,H,l,img){const m=Math.min(W,H);let w=m*l.size/100,h=w*img.height/img.width;if(h>H*0.7){h=H*0.7;w=h*img.width/img.height}if(w>W*0.96){w=W*0.96;h=w*img.height/img.width}return {w,h,x:l.x*W,y:l.y*H}}
function drawLogo(c,W,H,st,l){
  const L=logoById(l.id);if(!L||!L.base)return null;const img=tinted(L,l.tint,tintColorOf(st,l));const u=Math.min(W,H)/1290;const {w,h,x,y}=logoBox(W,H,l,img);
  c.save();c.globalAlpha=l.alpha;let bx0=x-w/2,by0=y-h/2,bx1=x+w/2,by1=y+h/2;
  if(L.modo==='tarjeta'){const r=Math.min(w,h)*0.05;c.shadowColor='rgba(20,10,25,.32)';c.shadowBlur=44*u;c.shadowOffsetY=18*u;roundRect(c,x-w/2,y-h/2,w,h,r);c.fillStyle='#fff';c.fill();
    c.shadowColor='transparent';roundRect(c,x-w/2,y-h/2,w,h,r);c.clip();c.drawImage(img,x-w/2,y-h/2,w,h);c.restore();return {x0:bx0/W,y0:by0/H,x1:bx1/W,y1:by1/H}}
  if(l.badge){c.save();c.shadowColor='rgba(20,10,25,.24)';c.shadowBlur=40*u;c.shadowOffsetY=14*u;c.fillStyle=l.badgeColor;const asp=w/h;
    if(asp<1.5){const r=Math.max(w,h)*0.5*(asp>1.1?1.12:1.3);c.beginPath();c.arc(x,y,r,0,7);c.fill();bx0=x-r;bx1=x+r;by0=y-r;by1=y+r}
    else{const bw=w*1.2,bh=h*1.7;roundRect(c,x-bw/2,y-bh/2,bw,bh,bh/2);c.fill();bx0=x-bw/2;bx1=x+bw/2;by0=y-bh/2;by1=y+bh/2}c.restore()}
  c.drawImage(img,x-w/2,y-h/2,w,h);c.restore();return {x0:bx0/W,y0:by0/H,x1:bx1/W,y1:by1/H}
}
const FONTS={script:['400','"Pinyon Script"'],serif:['italic 500','"Cormorant Garamond"'],play:['italic 500','"Playfair Display"'],sans:['500','Montserrat']};
function drawText(c,W,H,st){
  if(!st.text||!st.text.trim())return null;const u=Math.min(W,H)/1290;const [sty,fam]=FONTS[st.font]||FONTS.script;const size=st.textSize*u*(st.font==='sans'?0.55:1);
  c.save();c.font=`${sty} ${size}px ${fam}`;c.textAlign='center';c.textBaseline='middle';
  c.fillStyle={acc:st.colors.acc,c3:st.colors.c3,white:'#ffffff',custom:st.textCustom}[st.textColor]||st.colors.acc;
  if('letterSpacing' in c)c.letterSpacing=st.font==='sans'?`${Math.round(size*0.28)}px`:'0px';
  const lines=(st.font==='sans'?st.text.toUpperCase():st.text).split('\n');let mw=0;
  lines.forEach((ln,i)=>{const x=st.tx*W+(st.font==='sans'?size*0.14:0);c.fillText(ln,x,st.ty*H+(i-(lines.length-1)/2)*size*1.2);mw=Math.max(mw,c.measureText(ln).width)});c.restore();
  const hh=size*1.2*lines.length;return {x0:(st.tx*W-mw/2)/W,x1:(st.tx*W+mw/2)/W,y0:(st.ty*H-hh/2)/H,y1:(st.ty*H+hh/2)/H}
}
function drawLock(c,W,H,d){
  const u=Math.min(W,H)/1290;const now=new Date();let fecha=now.toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'});fecha=fecha.charAt(0).toUpperCase()+fecha.slice(1);
  const hora=now.toLocaleTimeString('es',{hour:'2-digit',minute:'2-digit',hour12:false});const SF='-apple-system,"SF Pro Display",Montserrat,sans-serif';
  c.save();c.textAlign='center';c.textBaseline='alphabetic';
  if(d.t==='phone'){c.fillStyle='#000';roundRect(c,W/2-190*u,40*u,380*u,112*u,56*u);c.fill();
    c.fillStyle='rgba(255,255,255,.96)';c.shadowColor='rgba(0,0,0,.25)';c.shadowBlur=24*u;
    c.font=`600 ${54*u}px ${SF}`;c.fillText(fecha,W/2,H*0.098);c.font=`600 ${290*u}px ${SF}`;c.fillText(hora,W/2,H*0.195);
    c.shadowBlur=0;c.fillStyle='rgba(30,30,40,.3)';[0.16,0.84].forEach(fx=>{c.beginPath();c.arc(W*fx,H*0.925,74*u,0,7);c.fill()});
    c.fillStyle='rgba(255,255,255,.9)';roundRect(c,W/2-230*u,H-34*u,460*u,14*u,7*u);c.fill()}
  else if(d.t==='tablet'){const k=Math.min(W,H)/1640;c.fillStyle='rgba(255,255,255,.96)';c.shadowColor='rgba(0,0,0,.25)';c.shadowBlur=24*k;
    c.font=`600 ${46*k}px ${SF}`;c.fillText(fecha,W/2,H*0.07+40*k);c.font=`600 ${230*k}px ${SF}`;c.fillText(hora,W/2,H*0.07+260*k);
    c.shadowBlur=0;c.fillStyle='rgba(255,255,255,.9)';roundRect(c,W/2-200*k,H-30*k,400*k,12*k,6*k);c.fill()}
  else if(d.t==='laptop'){const k=H/1080;c.fillStyle='rgba(255,255,255,.3)';c.fillRect(0,0,W,30*k);c.fillStyle='rgba(10,10,20,.85)';c.textAlign='left';c.font=`600 ${15*k}px ${SF}`;
    c.fillText('●   Finder    Archivo    Edición    Ver    Ir    Ventana    Ayuda',18*k,21*k);c.textAlign='right';c.fillText(fecha.split(',')[0]+'  '+hora,W-18*k,21*k);
    const n=10,s=54*k,g=12*k,dw=n*s+(n+1)*g;c.fillStyle='rgba(255,255,255,.32)';c.shadowColor='rgba(0,0,0,.2)';c.shadowBlur=20*k;roundRect(c,W/2-dw/2,H-s-2*g-8*k,dw,s+2*g,20*k);c.fill();c.shadowBlur=0;
    const ic=['#3b82f6','#22c55e','#f97316','#ef4444','#a855f7','#eab308','#06b6d4','#ec4899','#64748b','#14b8a6'];for(let i=0;i<n;i++){c.fillStyle=ic[i];roundRect(c,W/2-dw/2+g+i*(s+g),H-s-g-8*k,s,s,13*k);c.fill()}}
  else{const k=Math.min(W,H)/416;c.fillStyle='rgba(255,255,255,.97)';c.shadowColor='rgba(0,0,0,.3)';c.shadowBlur=10*k;
    if(d.round){c.font=`600 ${92*k}px ${SF}`;c.fillText(hora,W/2,H*0.36);c.font=`500 ${22*k}px ${SF}`;c.fillText(fecha.split(',')[0].toUpperCase(),W/2,H*0.2)}
    else{c.textAlign='right';c.font=`600 ${84*k}px ${SF}`;c.fillText(hora,W*0.9,H*0.24);c.font=`500 ${22*k}px ${SF}`;c.fillText(fecha.split(',')[0].toUpperCase(),W*0.9,H*0.08+12*k)}}
  c.restore();
}
function drawGuides(c,W,H,g){c.save();c.setLineDash([8,6]);c.strokeStyle='rgba(127,176,230,.95)';c.lineWidth=Math.max(1,W/400);
  if(g.vx){c.beginPath();c.moveTo(W/2,0);c.lineTo(W/2,H);c.stroke()}if(g.hy){c.beginPath();c.moveTo(0,H/2);c.lineTo(W,H/2);c.stroke()}
  if(g.box){const b=g.box;c.setLineDash([]);c.strokeStyle='rgba(255,255,255,.85)';c.strokeRect(b.x0*W-3,b.y0*H-3,(b.x1-b.x0)*W+6,(b.y1-b.y0)*H+6)}c.restore()}

const bgCache={key:'',canvas:document.createElement('canvas')};
function bgKey(st,W,H){return [st.design,st.seed,JSON.stringify(st.colors),st.dens,st.esc,st.grain,st.solid,(st.fx||[]).join('+'),st.fxk,W,H,st.design==='monograma'?st.logos.map(l=>l.id).join(','):''].join('|')}
function renderAll(cv,st,scale,opts={}){
  const {d,w,h}=dims(st);const W=Math.max(2,Math.round(w*scale)),H=Math.max(2,Math.round(h*scale));if(cv.width!==W)cv.width=W;if(cv.height!==H)cv.height=H;const c=cv.getContext('2d');
  if(opts.cache){const key=bgKey(st,W,H);if(bgCache.key!==key){const bc=bgCache.canvas;bc.width=W;bc.height=H;drawBg(bc.getContext('2d'),W,H,st);bgCache.key=key}c.drawImage(bgCache.canvas,0,0)}
  else drawBg(c,W,H,st);
  const rects=[];st.logos.forEach((l,i)=>{const r=drawLogo(c,W,H,st,l);if(r)rects.push({kind:'logo',i,...r})});
  const tr=drawText(c,W,H,st);if(tr)rects.push({kind:'text',...tr});
  if(opts.lock)drawLock(c,W,H,d);if(opts.guides)drawGuides(c,W,H,opts.guides);return rects;
}
async function ensureAll(st){for(const l of st.logos)await ensureLogo(l.id);if(st.design==='monograma')await ensureLogo('wydan_arbol')}

// ---------- vista previa ----------
const prev=$('#preview');let rects=[];let guides=null;
function layoutFrame(){
  const {d,w,h}=dims(state);const fr=$('#deviceFrame');fr.className='device '+d.t+(d.round?' round':'');const colW=Math.min($('.preview-col').clientWidth||400,440);let cw;
  const wide=window.innerWidth>900;const avail=wide?Math.max(300,window.innerHeight-430):Math.min(640,window.innerHeight*0.68);
  if(d.t==='phone'){cw=Math.min(640,avail)*w/h}
  else if(d.t==='tablet'){cw=w<h?Math.min(560,avail)*w/h:colW-50}
  else if(d.t==='laptop')cw=colW-80;else cw=d.round?230:210;
  cw=Math.max(120,Math.min(cw,colW-40));prev.style.width=cw+'px';prev.style.height=(cw*h/w)+'px';
  document.documentElement.style.setProperty('--ar',`${w}/${h}`);document.body.classList.toggle('landscape',w>h*1.05);
  $$('.thumb').forEach(t=>t.classList.toggle('round',!!d.round));
  $('#orientBox').classList.toggle('hidden',d.t!=='tablet');
  $$('#orientBox button').forEach(b=>b.classList.toggle('on',b.dataset.orient===state.orient));
  $('#hintDescarga').innerHTML={phone:'En el celular: tocá <b>Descargar fondo</b> → <b>Guardar imagen</b>. Después en Fotos → Compartir → <b>Usar como fondo de pantalla</b>.',
    tablet:'En la tablet: guardá la imagen y en Galería/Fotos elegí <b>Usar como fondo</b>.',laptop:'En la compu: abrí la imagen descargada, clic derecho → <b>Establecer como fondo de escritorio</b>.',
    watch:'Apple Watch: en el iPhone abrí la app Watch → Esferas → <b>Fotos</b>. Galaxy Watch: app Galaxy Wearable → Esferas → <b>Mi foto</b>.'}[d.t];
}
function previewScale(){const {w}=dims(state);const css=parseFloat(prev.style.width)||300;return Math.min(1,css*Math.min(2,window.devicePixelRatio||1)/w)}
let busy=false,again=false;
async function refresh(){if(busy){again=true;return}busy=true;await ensureAll(state);await new Promise(r=>requestAnimationFrame(r));
  rects=renderAll(prev,state,previewScale(),{cache:true,lock:state.lock,guides});save();busy=false;if(again){again=false;return refresh()}scheduleTips()}
function quickDraw(){rects=renderAll(prev,state,previewScale(),{cache:true,lock:state.lock,guides})}

// arrastrar y pellizcar
const ptrs=new Map();let drag=null;
const norm=e=>{const r=prev.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height}};
function hit(p){for(let k=rects.length-1;k>=0;k--){const r=rects[k];const pad=0.015;if(p.x>=r.x0-pad&&p.x<=r.x1+pad&&p.y>=r.y0-pad&&p.y<=r.y1+pad)return r}return null}
prev.addEventListener('pointerdown',e=>{const p=norm(e);ptrs.set(e.pointerId,p);
  if(ptrs.size===2&&drag&&drag.r.kind==='logo'){const [a,b]=[...ptrs.values()];drag.pinch=Math.hypot(a.x-b.x,a.y-b.y);drag.size0=state.logos[drag.r.i].size;return}
  const r=hit(p);if(!r)return;e.preventDefault();prev.setPointerCapture(e.pointerId);
  const o=r.kind==='logo'?{x:state.logos[r.i].x,y:state.logos[r.i].y}:{x:state.tx,y:state.ty};drag={r,start:p,o};
  if(r.kind==='logo'&&state.slot!==r.i){state.slot=r.i;syncUI()}prev.style.cursor='grabbing'});
prev.addEventListener('pointermove',e=>{const p=norm(e);
  if(!drag){const r=hit(p);prev.style.cursor=r?'grab':'default';return}
  ptrs.set(e.pointerId,p);
  if(drag.pinch&&ptrs.size===2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);state.logos[drag.r.i].size=Math.max(5,Math.min(95,drag.size0*d/drag.pinch));}
  else{let nx=drag.o.x+(p.x-drag.start.x),ny=drag.o.y+(p.y-drag.start.y);nx=Math.max(0.02,Math.min(0.98,nx));ny=Math.max(0.02,Math.min(0.98,ny));
    guides={};if(Math.abs(nx-0.5)<0.015){nx=0.5;guides.vx=1}if(Math.abs(ny-0.5)<0.01){ny=0.5;guides.hy=1}
    if(drag.r.kind==='logo'){state.logos[drag.r.i].x=nx;state.logos[drag.r.i].y=ny}else{state.tx=nx;state.ty=ny}}
  const rr=rects.find(x=>x.kind===drag.r.kind&&x.i===drag.r.i);guides=guides||{};guides.box=rr;quickDraw();});
const endPtr=e=>{ptrs.delete(e.pointerId);if(ptrs.size===0&&drag){drag=null;guides=null;prev.style.cursor='default';syncUI(false);refresh()}else if(drag&&ptrs.size<2)drag.pinch=null};
prev.addEventListener('pointerup',endPtr);prev.addEventListener('pointercancel',endPtr);
prev.addEventListener('wheel',e=>{const r=hit(norm(e));if(!r||r.kind!=='logo')return;e.preventDefault();const l=state.logos[r.i];l.size=Math.max(5,Math.min(95,l.size*(e.deltaY<0?1.06:0.94)));state.slot=r.i;syncUI(false);quickDraw();clearTimeout(prev._t);prev._t=setTimeout(refresh,250)},{passive:false});

// ---------- miniaturas ----------
const tq=[];let tRun=false;
function queueThumb(cv,st,max=320){const i=tq.findIndex(t=>t.cv===cv);if(i>=0)tq.splice(i,1);tq.push({cv,st,max});if(!tRun)runThumbs()}
async function runThumbs(){tRun=true;while(tq.length){const {cv,st,max}=tq.shift();await ensureAll(st);const {w,h,d}=dims(st);cv.style.aspectRatio=`${w}/${h}`;cv.style.borderRadius=d.round?'50%':'';renderAll(cv,st,max/Math.max(w,h));await new Promise(r=>setTimeout(r,0))}tRun=false}
function makeThumb(label,onClick){const b=document.createElement('button');b.className='thumb'+(devOf(state.device).round?' round':'');b.innerHTML=`<canvas></canvas><span>${label}</span>`;b.onclick=onClick;return b}

// Ideas
function buildIdeas(){const box=$('#ideas');box.innerHTML='';IDEAS.forEach(idea=>{const b=makeThumb(idea.n,async()=>{state=ideaState(idea);await refresh();autoTint(true);syncUI();refreshAll()});box.appendChild(b);queueThumb(b.querySelector('canvas'),ideaState(idea))})}
// Diseños por categoría
let catSel='todos';
function buildCats(){const box=$('#cats');box.innerHTML='';[['todos','Todos'],...Object.entries(F.CATS)].forEach(([k,n])=>{const b=document.createElement('button');b.className='chip plain'+(k===catSel?' on':'');b.textContent=n;b.onclick=()=>{catSel=k;buildCats();buildDesigns()};box.appendChild(b)})}
function buildDesigns(){const box=$('#disenos');box.innerHTML='';Object.entries(F.D).filter(([k,d])=>catSel==='todos'||d.cat===catSel).forEach(([k,d])=>{const b=makeThumb(d.nombre,()=>{state.design=k;syncUI();refresh();scheduleSug()});b.dataset.d=k;b.classList.toggle('on',k===state.design);box.appendChild(b)});refreshDesignThumbs(0)}
let dtT;function refreshDesignThumbs(delay=350){clearTimeout(dtT);dtT=setTimeout(()=>{$$('#disenos .thumb').forEach(b=>{const s=clone(state);s.design=b.dataset.d;s.logos=[mkL('ninguno'),mkL('ninguno')];s.text='';queueThumb(b.querySelector('canvas'),s,260)})},delay)}
// Paletas
let famSel=FAM_OF[state.pal]||'Azules';
function buildFams(){const box=$('#familias');box.innerHTML='';Object.keys(FAMILIAS).forEach(f=>{const b=document.createElement('button');b.className='chip plain'+(f===famSel?' on':'');b.textContent=f;b.onclick=()=>{famSel=f;buildFams();buildPals()};box.appendChild(b)})}
function buildPals(){const box=$('#paletas');box.innerHTML='';Object.entries(FAMILIAS[famSel]).forEach(([n,p])=>{const b=document.createElement('button');b.className='chip'+(n===state.pal?' on':'');b.dataset.p=n;
  b.innerHTML=`<span class="dots">${['bg','c1','c2','c3','acc'].map(k=>`<i style="background:${p[k]}"></i>`).join('')}</span>${n}`;
  b.onclick=async()=>{state.pal=n;state.colors={...p};syncUI();await refresh();autoTint(false);refreshDesignThumbs();scheduleSug()};box.appendChild(b)})}
$$('[data-color]').forEach(inp=>inp.addEventListener('input',()=>{state.colors[inp.dataset.color]=inp.value;state.pal='';syncUI(false);refresh();refreshDesignThumbs()}));
$('#btnMezclar').onclick=()=>{const k=['c1','c2','c3'];const v=k.map(x=>state.colors[x]);for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[v[i],v[j]]=[v[j],v[i]]}k.forEach((x,i)=>state.colors[x]=v[i]);state.pal='';syncUI();refresh();refreshDesignThumbs()};
// colores sólidos y efectos
const SOLIDOS=['#3d6a92','#1b2a44','#8bb0d6','#cfe0f1','#5fa3cf','#2f7f8c','#e7a1b2','#f6d5dc','#c97b90','#b9a3d9','#8c7cc4','#9fb8a0','#5d7f72','#e8dccb','#a68a6d','#c8553d','#f2c26b','#2a2a2e','#141414','#ffffff'];
SOLIDOS.forEach(col=>{const b=document.createElement('button');b.className='sw-btn';b.dataset.c=col;b.style.background=col;b.title=col;b.onclick=()=>{state.solid=col;syncUI();refresh();refreshDesignThumbs()};$('#solidos').appendChild(b)});
Object.entries(F.E).forEach(([k,e])=>{const b=document.createElement('button');b.className='chip plain fx';b.dataset.fx=k;b.textContent=e.nombre;b.onclick=()=>{const a=state.fx=state.fx||[];const i=a.indexOf(k);i>=0?a.splice(i,1):a.push(k);syncUI();refresh();refreshDesignThumbs();scheduleSug()};$('#efectos').appendChild(b)});
$('#btnSinFx').onclick=()=>{state.fx=[];syncUI();refresh();refreshDesignThumbs()};
$('#colorBase').addEventListener('change',async e=>{state.colors=paletteFromColor(e.target.value,false);state.pal='';syncUI();await refresh();autoTint(false);refreshDesignThumbs();scheduleSug()});

// Logos
function buildLogos(){const box=$('#logos');box.innerHTML='';[...new Set(LOGOS.map(l=>l.grupo))].forEach(g=>{const d=document.createElement('div');d.className='grp';d.innerHTML=`<b>${g}</b>`;
  LOGOS.filter(l=>l.grupo===g).forEach(L=>{const b=document.createElement('button');b.className='logo-opt';b.dataset.l=L.id;b.innerHTML=`<canvas width="144" height="104"></canvas><span>${L.n}</span>`;
    b.onclick=async()=>{if(L.id==='propio'&&!L.src){$('#archivoLogo').click()}const l=cur();l.id=L.id;if(L.modo==='mascara'&&l.tint==='original')l.tint='marino';syncUI();await refresh();autoTint(false,state.slot);syncUI()};
    d.appendChild(b);drawLogoThumb(b.querySelector('canvas'),L)});box.appendChild(d)})}
async function drawLogoThumb(cv,L){const c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);c.fillStyle='#eef2f8';roundRect(c,0,0,cv.width,cv.height,18);c.fill();
  if(L.id==='ninguno'){c.strokeStyle='#93a3bd';c.lineWidth=3;c.beginPath();c.moveTo(52,32);c.lineTo(92,72);c.moveTo(92,32);c.lineTo(52,72);c.stroke();return}
  if(L.id==='propio'&&!L.src){c.strokeStyle='#3d6a92';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(72,32);c.lineTo(72,72);c.moveTo(52,52);c.lineTo(92,52);c.stroke();return}
  await ensureLogo(L.id);const img=L.modo==='mascara'?tinted(L,'marino','#1b2a44'):L.base;const s=Math.min(124/img.width,84/img.height);c.drawImage(img,(144-img.width*s)/2,(104-img.height*s)/2,img.width*s,img.height*s)}
$('#archivoLogo').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=async()=>{const L=logoById('propio');L.src=r.result;L.base=null;L.quitar=$('#quitarFondo').checked;
  const l=cur();l.id='propio';l.tint='original';syncUI();await refresh();drawLogoThumb($('[data-l=propio] canvas'),L)};r.readAsDataURL(f)});
$('#quitarFondo').addEventListener('change',async()=>{const L=logoById('propio');L.quitar=$('#quitarFondo').checked;L.base=null;if(L.src){await refresh();drawLogoThumb($('[data-l=propio] canvas'),L)}});
TINTES.forEach(t=>{const b=document.createElement('button');b.className='chip';b.dataset.t=t.k;
  const sw=GRADS[t.k]?`linear-gradient(135deg,${GRADS[t.k].join(',')})`:({original:'conic-gradient(#1f3350 0 33%,#3d6a92 0 66%,#9aa0a6 0)',marino:'#1b2a44',blanco:'#fff',negro:'#111',rosa:'#c97b90',acento:'#7fb0e6',custom:'conic-gradient(red,yellow,lime,cyan,blue,magenta,red)'}[t.k]);
  b.innerHTML=`<span class="sw" style="background:${sw}"></span>${t.n}`;b.onclick=()=>{cur().tint=t.k;syncUI();refresh()};$('#tintes').appendChild(b)});
$$('#slotTabs button').forEach(b=>b.onclick=()=>{state.slot=+b.dataset.slot;syncUI()});
// barra rápida del logo debajo de la vista previa
$$('#slotTabs2 button').forEach(b=>b.onclick=()=>{state.slot=+b.dataset.slot;syncUI()});
const QT=[['original','conic-gradient(#1f3350 0 33%,#3d6a92 0 66%,#9aa0a6 0)','Original'],['marino','#1b2a44','Azul marino'],['blanco','#ffffff','Blanco'],['negro','#111111','Negro'],
  ['plateado',`linear-gradient(135deg,${GRADS.plateado.join(',')})`,'Plateado'],['oroRosa',`linear-gradient(135deg,${GRADS.oroRosa.join(',')})`,'Oro rosa'],['dorado',`linear-gradient(135deg,${GRADS.dorado.join(',')})`,'Dorado'],
  ['rosa','#c97b90','Color 3 de la paleta'],['acento','#7fb0e6','Color detalle de la paleta'],['custom','conic-gradient(red,yellow,lime,cyan,blue,magenta,red)','Elegir cualquier color']];
QT.forEach(([k,bg,n])=>{const b=document.createElement('button');b.className='qt';b.dataset.t=k;b.title=n;b.setAttribute('aria-label',n);b.style.background=bg;
  if(k==='custom'){const i=document.createElement('input');i.type='color';i.value='#3d6a92';i.addEventListener('input',()=>{cur().tint='custom';cur().tintColor=i.value;syncUI(false);refresh()});b.appendChild(i)}
  else b.onclick=()=>{cur().tint=k;syncUI();refresh()};$('#quickTints').appendChild(b)});
let holdT,holdI,sizeT;function stepSize(d){const l=cur();if(!l||l.id==='ninguno')return;l.size=Math.max(5,Math.min(95,Math.round(l.size)+d*2));syncUI(false);quickDraw();clearTimeout(sizeT);sizeT=setTimeout(refresh,250)}
[['#sizeMinus',-1],['#sizePlus',1]].forEach(([id,d])=>{const b=$(id);const stop=()=>{clearTimeout(holdT);clearInterval(holdI)};
  b.addEventListener('pointerdown',e=>{e.preventDefault();stepSize(d);holdT=setTimeout(()=>{holdI=setInterval(()=>stepSize(d),80)},350)});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,stop));
  b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();stepSize(d)}})});
LAYOUTS.forEach(L=>{const b=document.createElement('button');b.className='chip plain';b.textContent=L.n;b.onclick=async()=>{await applyLayout(L);syncUI();refresh()};$('#layouts').appendChild(b)});
// caja normalizada que ocupará un logo (con círculo incluido), sin dibujar
function boxN(st,i){const l=st.logos[i];const L=logoById(l.id);if(!L||!L.base)return null;const {w:W,h:H}=dims(st);const img=tinted(L,l.tint,tintColorOf(st,l));const b=logoBox(W,H,l,img);let hw=b.w/2,hh=b.h/2;
  if(l.badge&&L.modo!=='tarjeta'){const asp=b.w/b.h;if(asp<1.5){const r=Math.max(b.w,b.h)*0.5*(asp>1.1?1.12:1.3);hw=hh=r}else{hw=b.w*0.6;hh=b.h*0.85}}
  return {x0:(b.x-hw)/W,x1:(b.x+hw)/W,y0:(b.y-hh)/H,y1:(b.y+hh)/H}}
// separa los dos logos para que no se encimen en ningún dispositivo
function fitLayout(st,k){for(let t=0;t<10;t++){const a=boxN(st,0),b=boxN(st,1);if(!a||!b)return;const gap=0.03;
  const tol=gap*0.4;const over=a.x0<b.x1+tol&&b.x0<a.x1+tol&&a.y0<b.y1+tol&&b.y0<a.y1+tol;const out=[a,b].some(r=>r.y0<0.02||r.y1>0.97||r.x0<0.02||r.x1>0.98);if(!over&&!out)return;
  if(k==='lado'){const wa=a.x1-a.x0,wb=b.x1-b.x0,tot=wa+wb+gap;if(tot<0.92&&!out){st.logos[0].x=0.5-tot/2+wa/2;st.logos[1].x=0.5+tot/2-wb/2;continue}}
  else if(k!=='esquinas'){const ha=a.y1-a.y0,hb=b.y1-b.y0,tot=ha+hb+gap;const mid=Math.min(0.72,Math.max(0.5,(st.logos[0].y+st.logos[1].y)/2));if(tot<0.62&&!out){st.logos[0].y=mid-tot/2+ha/2;st.logos[1].y=mid+tot/2-hb/2;continue}}
  st.logos[0].size*=0.88;st.logos[1].size*=0.88}}
async function applyLayout(L,st=state){L.p.forEach((p,i)=>Object.assign(st.logos[i],p));await ensureAll(st);fitLayout(st,L.k)}
$('#btnDuo').onclick=async()=>{state.logos[0]={...state.logos[0],id:'wydan_arbol'};state.logos[1]={...state.logos[1],id:'wm_mono',tint:'marino'};await applyLayout(LAYOUTS[0]);syncUI();await refresh();autoTint(true);syncUI()};

// controles genéricos
const FMT={fxk:v=>Math.round(v*100)+'%',dens:v=>Math.round(v*100)+'%',esc:v=>'×'+(+v).toFixed(2),grain:v=>v,textSize:v=>v,ty:v=>Math.round(v*100)+'%'};
const LFMT={size:v=>Math.round(v)+'%',y:v=>Math.round(v*100)+'%',x:v=>Math.round(v*100)+'%',alpha:v=>Math.round(v*100)+'%'};
$$('[data-k]').forEach(el=>{const ev=(el.tagName==='SELECT'||el.type==='checkbox')?'change':'input';el.addEventListener(ev,()=>{const k=el.dataset.k;
  state[k]=el.type==='range'?Number(el.value):el.type==='checkbox'?el.checked:el.value;syncUI(false);refresh();if(['dens','esc','grain','solid','fxk'].includes(k))refreshDesignThumbs()})});
$$('[data-l]').forEach(el=>{const ev=el.type==='checkbox'?'change':'input';el.addEventListener(ev,()=>{const k=el.dataset.l;cur()[k]=el.type==='range'?Number(el.value):el.type==='checkbox'?el.checked:el.value;syncUI(false);refresh()})});
$('#lock').addEventListener('change',e=>{state.lock=e.target.checked;refresh()});
$('#btnVariante').onclick=()=>{state.seed=(state.seed||1)+1;refresh()};
// dispositivo
(function(){const sel=$('#device');[...new Set(DEVICES.map(d=>d.g))].forEach(g=>{const og=document.createElement('optgroup');og.label=g;DEVICES.filter(d=>d.g===g).forEach(d=>{const o=document.createElement('option');o.value=d.id;o.textContent=`${d.n} · ${d.w}×${d.h}`;og.appendChild(o)});sel.appendChild(og)});
  sel.addEventListener('change',()=>{state.device=sel.value;onDevice()});$$('#orientBox button').forEach(b=>b.onclick=()=>{state.orient=b.dataset.orient;onDevice()})})();
async function onDevice(){const d=dims(state).d;const act=state.logos.filter(l=>l.id!=='ninguno');
  if(d.t==='watch'){if(act.length===2)await applyLayout({k:'lado',p:[{x:0.36,y:0.62,size:30},{x:0.66,y:0.62,size:34}]});else if(act.length===1)Object.assign(act[0],{x:0.5,y:0.62,size:Math.min(act[0].size,44)});if(state.text)Object.assign(state,{tx:0.5,ty:0.84})}
  else if(act.length===2){await ensureAll(state);fitLayout(state,'apilados')}
  syncUI(false);layoutFrame();refresh();buildIdeas();refreshDesignThumbs(50);scheduleSug()}

function syncUI(full=true){
  $$('[data-k]').forEach(el=>{const v=state[el.dataset.k];if(el.type==='checkbox')el.checked=!!v;else if(full||document.activeElement!==el)el.value=v});
  $$('[data-out]').forEach(o=>o.textContent=FMT[o.dataset.out](state[o.dataset.out]));
  const l=cur();$$('[data-l]').forEach(el=>{const v=l[el.dataset.l];if(el.type==='checkbox')el.checked=!!v;else if(full||document.activeElement!==el)el.value=v});
  $$('[data-lout]').forEach(o=>o.textContent=LFMT[o.dataset.lout](l[o.dataset.lout]));
  $$('[data-color]').forEach(i=>{if(document.activeElement!==i)i.value=state.colors[i.dataset.color]});
  $$('#disenos .thumb').forEach(b=>b.classList.toggle('on',b.dataset.d===state.design));
  $('#solidCard').classList.toggle('hidden',F.D[state.design].cat!=='solidos');
  $$('#solidos .sw-btn').forEach(b=>b.classList.toggle('on',b.dataset.c.toLowerCase()===String(state.solid).toLowerCase()));
  $$('#efectos .chip').forEach(b=>b.classList.toggle('on',(state.fx||[]).includes(b.dataset.fx)));
  $$('#paletas .chip').forEach(b=>b.classList.toggle('on',b.dataset.p===state.pal));
  $$('.logo-opt').forEach(b=>b.classList.toggle('on',b.dataset.l===l.id));
  $$('#tintes .chip').forEach(b=>b.classList.toggle('on',b.dataset.t===l.tint));
  $$('#slotTabs button').forEach(b=>b.classList.toggle('on',+b.dataset.slot===state.slot));
  $$('#slotTabs2 button').forEach(b=>b.classList.toggle('on',+b.dataset.slot===state.slot));
  {const LL=logoById(l.id);const none=l.id==='ninguno';const card=LL&&LL.modo==='tarjeta';$('#lbName').textContent=none?'Sin logo':LL.n;$('#sizeOut').textContent=none?'–':Math.round(l.size)+'%';
   $('#logoBar').classList.toggle('disabled',none);$('#lbEmpty').classList.toggle('hidden',!none);$('#lbNote').classList.toggle('hidden',!card);$('#quickTints').classList.toggle('hidden',!!card);
   $$('#quickTints .qt').forEach(b=>b.classList.toggle('on',b.dataset.t===l.tint))}
  const L=logoById(l.id);const card=L&&L.modo==='tarjeta';
  $('#logoOpts').classList.toggle('hidden',l.id==='ninguno');
  ['#tintTitle','#tintes','#badgeSwitch'].forEach(s=>$(s).classList.toggle('hidden',!!card));
  $('#tintCustomBox').classList.toggle('hidden',l.tint!=='custom'||!!card);
  $('#badgeColorBox').classList.toggle('hidden',!l.badge||!!card);
  $('#subirBox').classList.toggle('hidden',l.id!=='propio');
  $('#textCustomBox').classList.toggle('hidden',state.textColor!=='custom');
  const both=state.logos.every(x=>x.id!=='ninguno');$('#duoBox').classList.toggle('hidden',!both);$('#btnDuo').classList.toggle('hidden',both);
  $('#lock').checked=state.lock;$('#device').value=state.device;
}
function refreshAll(){famSel=FAM_OF[state.pal]||famSel;buildFams();buildPals();refreshDesignThumbs();scheduleSug()}

// ---------- contraste y sugerencias ----------
function contrast(a,b){const l1=F.lum(a),l2=F.lum(b);return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05)}
function bgColorAt(r){const bc=bgCache.canvas;if(!bc.width)return null;const x0=Math.max(0,Math.floor(r.x0*bc.width)),y0=Math.max(0,Math.floor(r.y0*bc.height));const w=Math.max(1,Math.min(bc.width-x0,Math.ceil((r.x1-r.x0)*bc.width))),h=Math.max(1,Math.min(bc.height-y0,Math.ceil((r.y1-r.y0)*bc.height)));
  const d=bc.getContext('2d').getImageData(x0,y0,w,h).data;let s=[0,0,0],n=0;for(let i=0;i<d.length;i+=16){s[0]+=d[i];s[1]+=d[i+1];s[2]+=d[i+2];n++}return '#'+s.map(v=>Math.round(v/n).toString(16).padStart(2,'0')).join('')}
function logoRect(i){return rects.find(r=>r.kind==='logo'&&r.i===i)}
function bestTint(i){const l=state.logos[i];const r=logoRect(i);if(!r)return null;const bg=bgColorAt(r);if(!bg)return null;
  const isW=l.id.startsWith('wydan');const cands=isW?['original','marino','blanco','plateado','dorado','acento']:['marino','blanco','plateado','dorado','oroRosa','acento','original'];
  const sc=cands.map(t=>({t,c:contrast(tintSample(state,{...l,tint:t}),bg)}));const brand=sc.find(s=>s.t===(isW?'original':'marino'));if(brand&&brand.c>=3.2)return {t:brand.t,c:brand.c,bg};
  sc.sort((a,b)=>b.c-a.c);return {t:sc[0].t,c:sc[0].c,bg}}
function autoTint(force,only){state.logos.forEach((l,i)=>{if(only!==undefined&&i!==only)return;const L=logoById(l.id);if(!L||L.modo==='tarjeta'||l.id==='propio'||l.badge)return;
  const bg=bgColorAt(logoRect(i)||{x0:0,y0:0,x1:0,y1:0});if(!bg)return;const now=contrast(tintSample(state,l),bg);if(!force&&now>=2.6)return;const b=bestTint(i);if(b&&b.t!==l.tint&&b.c>now)l.tint=b.t});refresh()}
const TN=t=>(TINTES.find(x=>x.k===t)||{}).n;
let tipT;function scheduleTips(){clearTimeout(tipT);tipT=setTimeout(buildTips,250)}
function buildTips(){
  const tips=[];const d=dims(state).d;const nm=i=>logoById(state.logos[i].id).n;
  state.logos.forEach((l,i)=>{const L=logoById(l.id);const r=logoRect(i);if(!L||!r||l.id==='ninguno')return;
    if(L.modo!=='tarjeta'&&!l.badge){const bg=bgColorAt(r);const c=contrast(tintSample(state,l),bg);if(c<2.2){const b=bestTint(i);
      if(b&&b.c>=2.6)tips.push({w:1,t:`El logo “${nm(i)}” casi no se ve sobre este fondo. Queda mejor en ${TN(b.t)}.`,a:'Cambiar color',f:()=>{l.tint=b.t}});
      else tips.push({w:1,t:`El logo “${nm(i)}” se pierde con el fondo. Ponerlo dentro de un círculo lo hace resaltar.`,a:'Agregar círculo',f:()=>{l.badge=true;l.badgeColor=F.isDark(state.colors.bg)?'#f4f6fa':'#ffffff'}})}}
    if((d.t==='phone'||d.t==='tablet')&&state.lock&&r.y0<0.23&&r.y1>0.05)tips.push({w:1,t:`“${nm(i)}” queda tapado por la hora de la pantalla bloqueada.`,a:'Bajarlo',f:()=>{l.y=Math.max(0.5,l.y+0.3)}});
    if(d.t==='phone'&&r.y1>0.89&&(r.x0<0.27||r.x1>0.73))tips.push({w:1,t:`“${nm(i)}” choca con los botones de linterna y cámara.`,a:'Subirlo',f:()=>{l.y=0.8}});
    if(l.size>62&&L.modo!=='tarjeta')tips.push({t:'Un logo un poco más chico suele verse más elegante.',a:'Achicarlo',f:()=>{l.size=36}})});
  const a=logoRect(0),b=logoRect(1);if(a&&b&&a.x0<b.x1&&b.x0<a.x1&&a.y0<b.y1&&b.y0<a.y1)tips.push({w:1,t:'Los dos logos están encimados.',a:'Acomodarlos',f:()=>applyLayout(LAYOUTS[0])});
  const tr=rects.find(r=>r.kind==='text');if(tr)[a,b].forEach((r,i)=>{if(r&&tr.x0<r.x1&&r.x0<tr.x1&&tr.y0<r.y1&&r.y0<tr.y1)tips.push({w:1,t:'La frase queda encima de un logo.',a:'Separar',f:()=>{state.ty=Math.min(0.92,r.y1+0.07)}})});
  if(!tips.length){
    if(state.dens>0.78)tips.push({t:'Menos es más: con menos elementos el fondo se ve más limpio y los íconos se leen mejor.',a:'Probar',f:()=>{state.dens=0.45}});
    if(state.grain<4&&!F.isDark(state.colors.bg))tips.push({t:'Un toque de textura de papel le da ese acabado suave tipo Pinterest.',a:'Agregar',f:()=>{state.grain=12}});
    if(state.logos.every(l=>l.id==='ninguno'))tips.push({t:'Sumá tu logo chiquito y con algo de transparencia para un fondo de marca sutil.',a:'Agregar logo',f:()=>{Object.assign(state.logos[0],{id:'wydan_arbol',size:24,alpha:0.9,x:0.5,y:0.6,badge:true})}});
    else if(state.logos.filter(l=>l.id!=='ninguno').length===1)tips.push({t:'Probá combinar Wydan con el Estudio W. Machado en el mismo fondo.',a:'Ver cómo queda',f:()=>{state.logos[0].id='wydan_arbol';state.logos[1].id='wm_mono';state.logos[1].tint='marino';return applyLayout(LAYOUTS[0])}});
    if(F.D[state.design].cat==='solidos'&&!(state.fx||[]).length)tips.push({t:'Los colores sólidos quedan divinos con un efecto. Probá el vidrio acanalado con luz suave.',a:'Probar',f:()=>{state.fx=['acanalado','luz']}});
    if(!state.text&&d.t!=='watch')tips.push({t:'Una frase corta en letra manuscrita queda muy aesthetic. Por ejemplo: “Creciendo juntos”.',a:'Agregar frase',f:()=>{state.text='Creciendo juntos';state.font='script';state.ty=0.82;state.tx=0.5}});
  }
  const ul=$('#tips');ul.innerHTML='';
  if(!tips.length){const li=document.createElement('li');li.textContent='¡Se ve muy bien! Abajo tenés más ideas que combinan.';ul.appendChild(li)}
  tips.slice(0,3).forEach(t=>{const li=document.createElement('li');if(t.w)li.className='warn';const s=document.createElement('span');s.textContent=t.t;const btn=document.createElement('button');btn.className='btn tiny';btn.textContent=t.a;
    btn.onclick=async()=>{await t.f();syncUI();await refresh();refreshDesignThumbs();scheduleSug()};li.append(s,btn);ul.appendChild(li)});
}
let sugT;function scheduleSug(){clearTimeout(sugT);sugT=setTimeout(buildSug,700)}
function buildSug(){
  const box=$('#sugerencias');box.innerHTML='';const fam=FAM_OF[state.pal]||'Azules';const dark=F.isDark(state.colors.bg);const cat=F.D[state.design].cat;
  const pals=(f,fn=()=>true)=>Object.keys(FAMILIAS[f]).filter(n=>n!==state.pal&&fn(PALETAS[n]));
  const out=[];
  const p1=rpick(pals(fam,p=>F.isDark(p.bg)===dark)||[]);if(p1)out.push({l:`Misma idea en ${p1}`,s:{...clone(state),pal:p1,colors:{...PALETAS[p1]}}});
  const otherF=Object.keys(FAMILIAS).filter(f=>f!==fam&&(dark?f==='Oscuros'||f==='Vibrantes':f!=='Oscuros'));const f2=rpick(otherF);const p2=rpick(pals(f2,p=>F.isDark(p.bg)===dark)||pals(f2));if(p2)out.push({l:`Probalo en ${p2}`,s:{...clone(state),pal:p2,colors:{...PALETAS[p2]}}});
  const same=Object.keys(F.D).filter(k=>F.D[k].cat===cat&&k!==state.design);const d3=rpick(same);if(d3)out.push({l:`${F.D[d3].nombre} con tus colores`,s:{...clone(state),design:d3}});
  if(state.logos.some(l=>l.id==='ninguno')){const s=clone(state);s.logos[0]={...s.logos[0],id:'wydan_arbol',badge:true,tint:'original'};s.logos[1]={...s.logos[1],id:'wm_mono',tint:dark?'plateado':'marino'};LAYOUTS[0].p.forEach((p,i)=>Object.assign(s.logos[i],p));fitLayout(s,'apilados');out.push({l:'Con los dos logos',s})}
  else{const td=rpick(Object.keys(F.D).filter(k=>F.D[k].cat==='3d'&&k!==state.design));out.push({l:`${F.D[td].nombre} con tus colores`,s:{...clone(state),design:td}})}
  const fxs=Object.keys(F.E).filter(k=>!(state.fx||[]).includes(k)&&k!=='desenfoque');const fk=rpick(fxs);if(fk)out.push({l:`Con efecto ${F.E[fk].nombre.toLowerCase()}`,s:{...clone(state),fx:[...(state.fx||[]),fk]}});
  out.forEach(o=>{const b=makeThumb(o.l,async()=>{state={...o.s,slot:state.slot};syncUI();await refresh();autoTint(false);syncUI();refreshAll()});box.appendChild(b);queueThumb(b.querySelector('canvas'),o.s,300)});
}
$('#btnOtrasSug').onclick=buildSug;

// ---------- sorprendeme ----------
$('#btnSorpresa').onclick=async()=>{const keys=Object.keys(F.D).filter(k=>k!=='monograma');const design=rpick(keys);
  let names=Object.keys(PALETAS);if(DARK_DESIGNS.has(design)&&Math.random()<0.5)names=Object.keys(FAMILIAS['Oscuros']);else if(!DARK_DESIGNS.has(design))names=names.filter(n=>!F.isDark(PALETAS[n].bg)||Math.random()<0.25);
  const pal=rpick(names);const s=clone(state);Object.assign(s,{design,pal,colors:{...PALETAS[pal]},seed:Math.floor(rand(1,9999)),dens:rand(0.3,0.7),esc:rand(0.85,1.2)});s.solid=PALETAS[pal].c3;s.fxk=rand(0.4,0.8);s.fx=(Math.random()<0.4||F.D[design].cat==='solidos')?[...new Set([rpick(Object.keys(F.E).filter(k=>k!=='desenfoque')),Math.random()<0.5?rpick(['luz','destellos','lino']):'luz'])]:[];
  const opt=rpick(['wydan','estudio','dos','dos','ninguno']);s.logos=[mkL('ninguno'),mkL('ninguno',{tint:'marino'})];
  if(opt==='wydan')s.logos[0]=mkL('wydan_arbol',{size:30,y:0.58,badge:Math.random()<0.5});
  if(opt==='estudio')s.logos[0]=mkL(rpick(['wm_mono','wm_completo','wm_firma']),{tint:'marino',size:44,y:0.56});
  if(opt==='dos'){s.logos=[mkL('wydan_arbol',{badge:Math.random()<0.5}),mkL('wm_mono',{tint:'marino'})];const L=rpick(LAYOUTS);await applyLayout(L,s)}
  state=s;syncUI();await refresh();autoTint(true);syncUI();refreshAll()};

// ---------- cuestionario ----------
const Q={step:0,a:{}};
const QDEV=[['iphone18pm','iPhone','📱'],['android','Android','📱'],['ipad11','iPad','▭'],['tabs6lite','Tablet Samsung','▭'],['mba13','Notebook','💻'],['aw46','Reloj','⌚']];
const QCAT={solidos:['solidoRadial','Azul Wydan'],suaves:['degrade','Azul Wydan'],patrones:['damero','Rosa Wydan'],formas:['arcos','Terracota'],paisajes:['montanas','Atardecer'],noche:['brillos','Medianoche'],'3d':['formas3d','Lavanda']};
const QSTEPS=[
  {t:'¿Para qué dispositivo es?',s:'Así preparamos el tamaño justo.',r:body=>grid(body,QDEV.map(([id,n,ic])=>({k:id,html:`<span class="ico">${ic}</span>${n}`})),'device',false)},
  {t:'¿Qué estilo te gusta más?',s:'Podés elegir varios.',r:body=>grid(body,Object.entries(QCAT).map(([k,[d,p]])=>({k,label:F.CATS[k],st:{...ideaState({design:d,pal:p}),device:'iphone15pm'}})),'cats',true)},
  {t:'¿Qué colores te gustan?',s:'Elegí una o varias familias, o tu color exacto.',r:body=>{const g=document.createElement('div');g.className='q-colors';
    Object.entries(FAMILIAS).forEach(([f,ps])=>{const b=document.createElement('button');b.className='q-color'+((Q.a.fams||[]).includes(f)?' on':'');const p=Object.values(ps)[0];const p2=Object.values(ps)[1]||p;
      b.innerHTML=`<span class="bar">${[p.c1,p.c2,p.c3,p2.c2,p2.c3].map(c=>`<i style="background:${c}"></i>`).join('')}</span>${f}`;b.onclick=()=>{const a=Q.a.fams=Q.a.fams||[];const i=a.indexOf(f);i>=0?a.splice(i,1):a.push(f);b.classList.toggle('on')};g.appendChild(b)});body.appendChild(g);
    const ex=document.createElement('label');ex.className='q-exact';ex.innerHTML=`<input type="checkbox" id="qExactOn" ${Q.a.exact?'checked':''}><input type="color" id="qExact" value="${Q.a.exact||'#e7a1b2'}"> Usar mi color exacto`;body.appendChild(ex);
    const upd=()=>{Q.a.exact=$('#qExactOn').checked?$('#qExact').value:null};ex.querySelector('#qExactOn').onchange=upd;ex.querySelector('#qExact').oninput=()=>{$('#qExactOn').checked=true;upd()}}},
  {t:'¿Claro u oscuro?',r:body=>grid(body,[{k:'claro',label:'Claro y luminoso',st:{...ideaState({design:'degrade',pal:'Rosa Wydan'}),device:'iphone15pm'}},{k:'oscuro',label:'Oscuro y elegante',st:{...ideaState({design:'degrade',pal:'Medianoche'}),device:'iphone15pm'}},{k:'igual',label:'Me da igual',st:{...ideaState({design:'ondas',pal:'Malva'}),device:'iphone15pm'}}],'tono',false)},
  {t:'¿Qué logo querés mostrar?',r:body=>grid(body,[{k:'wydan',label:'Wydan',st:{...ideaState({design:'degrade',pal:'Azul Wydan',logos:[{id:'wydan_arbol',size:50,y:0.5,badge:true}]}),device:'iphone15pm',lock:false}},
    {k:'estudio',label:'Estudio W. Machado',st:{...ideaState({design:'degrade',pal:'Rosa Wydan',logos:[{id:'wm_mono',tint:'marino',size:60,y:0.5}]}),device:'iphone15pm'}},
    {k:'dos',label:'Los dos',st:{...ideaState({design:'degrade',pal:'Arena',logos:[{id:'wydan_arbol',size:40,y:0.4,badge:true},{id:'wm_mono',tint:'marino',size:50,y:0.66}]}),device:'iphone15pm'}},
    {k:'ninguno',label:'Sin logo',st:{...ideaState({design:'degrade',pal:'Lavanda'}),device:'iphone15pm'}}],'logo',false)},
  {t:'¿Cuánto detalle te gusta?',r:body=>grid(body,[[0.15,'Minimalista'],[0.5,'Equilibrado'],[0.9,'Con mucho detalle']].map(([v,n])=>({k:v,label:n,st:{...ideaState({design:'flores',pal:'Rosa Wydan',dens:v}),device:'iphone15pm'}})),'detalle',false)},
  {t:'¿Querés agregar una frase?',s:'Es opcional. Podés dejarlo vacío.',r:body=>{const i=document.createElement('input');i.type='text';i.className='q-text';i.placeholder='Ej: Creciendo juntos';i.value=Q.a.text||'';i.style.cssText='width:100%;padding:12px;border-radius:14px;border:1.5px solid var(--line);background:var(--bg2);color:var(--ink);font-size:15px';i.oninput=()=>Q.a.text=i.value;body.appendChild(i);
    const h=document.createElement('h3');h.textContent='Tipo de letra';h.style.cssText='font-size:12px;color:var(--muted);letter-spacing:1.3px;text-transform:uppercase;margin:16px 0 8px';body.appendChild(h);
    grid(body,[['script','Manuscrita','"Pinyon Script"'],['serif','Elegante','"Cormorant Garamond"'],['play','Clásica','"Playfair Display"'],['sans','Moderna','Montserrat']].map(([k,n,f])=>({k,html:`<span class="ico" style="font-family:${f};font-style:${k==='serif'||k==='play'?'italic':'normal'};font-size:26px">Aa</span>${n}`})),'font',false)}},
  {t:'¡Listo! Estas son tus plantillas',s:'Las armamos según tus respuestas. Tocá la que más te guste para seguir editándola.',r:body=>{const g=document.createElement('div');g.className='thumbs';g.style.setProperty('--tw','120px');body.appendChild(g);
    genFromQuiz(Q.a).forEach(s=>{const b=makeThumb(s._n,async()=>{delete s._n;state={...s,slot:0};closeQuiz();layoutFrame();syncUI();await refresh();autoTint(false);syncUI();buildIdeas();refreshAll()});g.appendChild(b);queueThumb(b.querySelector('canvas'),s,340)});
    const again=document.createElement('button');again.className='btn ghost small-btn';again.style.marginTop='14px';again.textContent='Generar otras';again.onclick=()=>renderQuiz();body.appendChild(again)}},
];
function grid(body,opts,key,multi){const g=document.createElement('div');g.className='q-grid';opts.forEach(o=>{const b=document.createElement('button');const sel=multi?(Q.a[key]||[]).includes(o.k):Q.a[key]===o.k;b.className='q-opt'+(sel?' on':'');
  if(o.st){b.innerHTML=`<canvas></canvas>${o.label}`;const cv=b.querySelector('canvas');cv.style.aspectRatio=`${dims(o.st).w}/${dims(o.st).h}`;queueThumb(cv,o.st,300)}else b.innerHTML=o.html;
  b.onclick=()=>{if(multi){const a=Q.a[key]=Q.a[key]||[];const i=a.indexOf(o.k);i>=0?a.splice(i,1):a.push(o.k);b.classList.toggle('on')}else{Q.a[key]=o.k;g.querySelectorAll('.q-opt').forEach(x=>x.classList.toggle('on',x===b))}};g.appendChild(b)});body.appendChild(g)}
function genFromQuiz(a){
  const out=[];const cats=a.cats&&a.cats.length?a.cats:Object.keys(F.CATS);const fams=a.fams&&a.fams.length?a.fams:Object.keys(FAMILIAS).filter(f=>f!=='Oscuros');const tono=a.tono||'igual';const used=new Set();
  const device=a.device||state.device;
  for(let i=0;i<8;i++){const cat=cats[i%cats.length];let pool=Object.keys(F.D).filter(k=>F.D[k].cat===cat&&k!=='monograma');
    if(tono==='claro')pool=pool.filter(k=>!DARK_DESIGNS.has(k));if(!pool.length)pool=Object.keys(F.D).filter(k=>!DARK_DESIGNS.has(k)&&k!=='monograma');
    let design=rpick(pool.filter(k=>!used.has(k)))||rpick(pool);used.add(design);
    const dark=tono==='oscuro'||(tono==='igual'&&DARK_DESIGNS.has(design));let pal,colors;const fxPick=i%3===1?[rpick(['luz','acanalado','reflejo','destellos','cristal','esmerilado','holo'])]:(F.D[design].cat==='solidos'?[rpick(['luz','acanalado','reflejo','lino'])]:[]);
    if(a.exact&&(i%2===0||!(a.fams&&a.fams.length))){pal='Tu color';colors=paletteFromColor(a.exact,dark&&!DARK_DESIGNS.has(design))}
    else{const f=rpick(fams);const nm=rpick(Object.keys(FAMILIAS[f]));const p=PALETAS[nm];const pd=F.isDark(p.bg);
      if(tono==='oscuro'&&!pd&&!DARK_DESIGNS.has(design)){pal=nm+' (noche)';colors=paletteFromColor(p.c3,true)}
      else if(tono==='claro'&&pd){pal=nm+' (claro)';colors=paletteFromColor(p.c3,false)}else{pal=nm;colors={...p}}}
    const s=ideaState({design,pal:'Rosa Wydan'},null);s.pal=PALETAS[pal]?pal:'';s.colors=colors;s.device=device;s.orient=state.orient;s.lock=state.lock;s.seed=Math.floor(rand(1,9999));
    s.dens=Math.max(0.05,Math.min(0.95,(a.detalle??0.5)+rand(-0.08,0.08)));s.solid=dark?colors.c2:colors.c3;s.fx=fxPick;s.fxk=0.6;s.text=a.text||'';s.font=a.font||'script';s.ty=0.82;
    const darkBg=F.isDark(colors.bg)||DARK_DESIGNS.has(design);const wT=darkBg?'blanco':'original',mT=darkBg?'plateado':'marino';const lg=a.logo||'wydan';
    if(lg==='wydan')s.logos[0]=mkL('wydan_arbol',{tint:wT,size:30,y:0.58,badge:i%2===0&&!darkBg});
    if(lg==='estudio')s.logos[0]=mkL(['wm_mono','wm_completo','wm_firma','wm_tarjeta_azul'][i%4],{tint:mT,size:[42,54,48,72][i%4],y:0.56});
    if(lg==='dos'){s.logos=[mkL('wydan_arbol',{tint:wT,badge:!darkBg&&i%2===0}),mkL('wm_mono',{tint:mT})];const LL=LAYOUTS[i%LAYOUTS.length];LL.p.forEach((p,j)=>Object.assign(s.logos[j],p));fitLayout(s,LL.k)}
    if(s.text&&lg!=='ninguno')s.ty=0.86;s._n=`${F.D[design].nombre} · ${pal}`;out.push(s)}
  return out}
function renderQuiz(){const st=QSTEPS[Q.step];$('#quizTitle').textContent=st.t;$('#quizSub').textContent=st.s||'';const body=$('#quizBody');body.innerHTML='';st.r(body);
  $('#quizProgress').innerHTML=QSTEPS.map((_,i)=>`<i class="${i<=Q.step?'on':''}"></i>`).join('');
  $('#quizBack').style.visibility=Q.step?'visible':'hidden';const last=Q.step===QSTEPS.length-1;$('#quizNext').textContent=last?'Cerrar':(Q.step===QSTEPS.length-2?'Ver mis plantillas':'Siguiente')}
function openQuiz(){Q.step=0;Q.a={device:state.device};$('#quiz').classList.remove('hidden');document.body.style.overflow='hidden';renderQuiz()}
function closeQuiz(){$('#quiz').classList.add('hidden');document.body.style.overflow=''}
$('#btnQuiz').onclick=openQuiz;$('#quizClose').onclick=closeQuiz;$('#quiz').addEventListener('click',e=>{if(e.target.id==='quiz')closeQuiz()});
$('#quizNext').onclick=()=>{if(Q.step===QSTEPS.length-1)return closeQuiz();Q.step++;renderQuiz();$('.modal-box').scrollTop=0};
$('#quizBack').onclick=()=>{if(Q.step>0){Q.step--;renderQuiz()}};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeQuiz()});

// ---------- descarga ----------
$('#btnDescargar').onclick=async()=>{
  const btn=$('#btnDescargar');btn.disabled=true;const t=btn.textContent;btn.textContent='Preparando…';await new Promise(r=>setTimeout(r,30));
  try{await ensureAll(state);const cv=document.createElement('canvas');renderAll(cv,state,1);
    const blob=await new Promise(r=>cv.toBlob(r,'image/png'));const name=`fondo-${state.device}-${state.design}.png`;const file=new File([blob],name,{type:'image/png'});
    const mobile=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if(mobile&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]})}catch(e){}}
    else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
  }catch(e){alert('No se pudo generar la imagen: '+e.message)}btn.disabled=false;btn.textContent=t};

// ---------- inicio ----------
try{await Promise.all(['400 40px "Pinyon Script"','italic 500 40px "Cormorant Garamond"','italic 500 40px "Playfair Display"','500 40px Montserrat','600 40px Montserrat'].map(f=>document.fonts.load(f)))}catch(e){}
const q=new URLSearchParams(location.search);
if(q.has('idea')||q.has('design')){ // modo de exportación: ?idea=N&device=ID  o  ?design=X&pal=Y&device=ID
  const base={...clone(DEF),device:q.get('device')||'iphone15pm',orient:q.get('orient')||'v'};
  state=q.has('idea')?ideaState(IDEAS[+q.get('idea')],base):ideaState({design:q.get('design'),pal:q.get('pal')||'Rosa Wydan'},base);if(q.has('nologo'))state.logos=[mkL('ninguno'),mkL('ninguno')];
  await ensureAll(state);document.body.innerHTML='';document.body.style.cssText='margin:0;background:#000';const cv=document.createElement('canvas');cv.style.display='block';renderAll(cv,state,1,{lock:q.has('lock')});document.body.appendChild(cv);document.title='LISTO';return}
(async()=>{await ensureLogo('wm_mono');const L=logoById('wm_mono');const img=tinted(L,'plateado');const c=$('#wmMini').getContext('2d');const s=Math.min(120/img.width,80/img.height);c.drawImage(img,(120-img.width*s)/2,(80-img.height*s)/2,img.width*s,img.height*s)})();
buildLogos();buildCats();buildFams();buildPals();layoutFrame();syncUI();await refresh();buildIdeas();buildDesigns();buildSug();
window.addEventListener('resize',()=>{layoutFrame();refresh()});
})();
