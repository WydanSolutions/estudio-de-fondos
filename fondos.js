// =====================================================
//  Motor de diseños · Fondos Wydan
//  Cada diseño dibuja en (c, W, H) con la paleta P = {bg,c1,c2,c3,acc}
//  y opciones o = {u, dens, esc, lx, ly, tile}
// =====================================================
const Fondos = (() => {
  // ---------- azar con semilla ----------
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function hashStr(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
  let R = mulberry32(1), noise = makeNoise(R);
  function seed(s){R=mulberry32(hashStr(s));noise=makeNoise(R)}
  const rnd=(a=0,b=1)=>a+(b-a)*R();
  const ri=(a,b)=>Math.floor(rnd(a,b+1));
  const pick=a=>a[Math.floor(R()*a.length)];

  function makeNoise(rng){
    const g=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]];
    const perm=new Uint8Array(512);const p=[...Array(256).keys()];
    for(let i=255;i>0;i--){const j=Math.floor(rng()*(i+1));[p[i],p[j]]=[p[j],p[i]]}
    for(let i=0;i<512;i++)perm[i]=p[i&255];
    const F2=0.5*(Math.sqrt(3)-1),G2=(3-Math.sqrt(3))/6;
    return function(xin,yin){
      let n0=0,n1=0,n2=0;const s=(xin+yin)*F2;const i=Math.floor(xin+s),j=Math.floor(yin+s);const t=(i+j)*G2;
      const x0=xin-(i-t),y0=yin-(j-t);let i1,j1;if(x0>y0){i1=1;j1=0}else{i1=0;j1=1}
      const x1=x0-i1+G2,y1=y0-j1+G2,x2=x0-1+2*G2,y2=y0-1+2*G2;const ii=i&255,jj=j&255;
      let t0=0.5-x0*x0-y0*y0;if(t0>0){const q=g[perm[ii+perm[jj]]&7];t0*=t0;n0=t0*t0*(q[0]*x0+q[1]*y0)}
      let t1=0.5-x1*x1-y1*y1;if(t1>0){const q=g[perm[ii+i1+perm[jj+j1]]&7];t1*=t1;n1=t1*t1*(q[0]*x1+q[1]*y1)}
      let t2=0.5-x2*x2-y2*y2;if(t2>0){const q=g[perm[ii+1+perm[jj+1]]&7];t2*=t2;n2=t2*t2*(q[0]*x2+q[1]*y2)}
      return 70*(n0+n1+n2);
    };
  }
  function fbm(x,y,o=4){let s=0,a=0.5,f=1,n=0;for(let i=0;i<o;i++){s+=a*noise(x*f,y*f);n+=a;a*=0.5;f*=2.03}return s/n}

  // ---------- color ----------
  function hex(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
  function mix(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}
  const rgb=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
  const light=(h,t)=>rgb(mix(hex(h),[255,255,255],t));
  const dark=(h,t,a=1)=>rgb(mix(hex(h),[0,0,0],t),a);
  const alpha=(h,a)=>rgb(hex(h),a);
  function ramp(stops){const cs=stops.map(hex);const n=cs.length-1;return t=>{t=t<0?0:t>1?1:t;const i=Math.min(n-1,Math.floor(t*n));return mix(cs[i],cs[i+1],t*n-i)}}

  // ---------- utilidades de dibujo ----------
  function off(W,H){const c=document.createElement('canvas');c.width=W;c.height=H;return [c,c.getContext('2d')]}
  function fill(c,W,H,col){c.fillStyle=col;c.fillRect(0,0,W,H)}
  function vgrad(c,W,H,cols){const g=c.createLinearGradient(0,0,0,H);cols.forEach((col,i)=>g.addColorStop(i/(cols.length-1),col));c.fillStyle=g;c.fillRect(0,0,W,H)}
  function field(c,W,H,step,fn){const w=Math.ceil(W/step),h=Math.ceil(H/step);const [oc,o]=off(w,h);const img=o.createImageData(w,h);const d=img.data;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const col=fn(x*step,y*step);const k=(y*w+x)*4;d[k]=col[0];d[k+1]=col[1];d[k+2]=col[2];d[k+3]=255}
    o.putImageData(img,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(oc,0,0,W,H)}
  function grain(c,W,H,a){if(a<=0)return;const img=c.getImageData(0,0,W,H);const d=img.data;for(let i=0;i<d.length;i+=4){const n=(R()-0.5)*a;d[i]+=n;d[i+1]+=n;d[i+2]+=n}c.putImageData(img,0,0)}
  function heart(c,x,y,s,rot){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();for(let k=0;k<=60;k++){const t=k/60*Math.PI*2;const hx=16*Math.pow(Math.sin(t),3),hy=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));k?c.lineTo(hx*s/32,hy*s/32):c.moveTo(hx*s/32,hy*s/32)}c.closePath();c.restore()}
  function sparkle(c,x,y,s){c.beginPath();c.moveTo(x,y-s);c.quadraticCurveTo(x,y,x+s*0.75,y);c.quadraticCurveTo(x,y,x,y+s);c.quadraticCurveTo(x,y,x-s*0.75,y);c.quadraticCurveTo(x,y,x,y-s);c.closePath()}
  function leaf(c,x,y,len,ang,col,vein){c.save();c.translate(x,y);c.rotate(ang);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*0.45,-len*0.32,len,0);c.quadraticCurveTo(len*0.45,len*0.32,0,0);c.fill();
    if(vein){c.strokeStyle=vein;c.lineWidth=Math.max(1,len*0.02);c.beginPath();c.moveTo(len*0.05,0);c.lineTo(len*0.9,0);c.stroke()}c.restore()}
  function place(n,W,H,rmin,rmax,gap=1,maxTries=4000){const out=[];let t=0;while(out.length<n&&t<maxTries){t++;const x=rnd(-0.03,1.03)*W,y=rnd(-0.02,1.02)*H,r=rnd(rmin,rmax);if(out.some(p=>Math.hypot(p[0]-x,p[1]-y)<(p[2]+r)*gap))continue;out.push([x,y,r])}return out}

  // ---------- diseños ----------
  const D = {};

  D.degrade = {nombre:'Degradé suave', draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);const [oc,x]=off(W,H);x.fillStyle=P.bg;x.fillRect(0,0,W,H);
    const cols=[P.c1,P.c2,P.c3,P.bg,P.c1,P.c2,P.c1];const n=Math.round(5+o.dens*8);
    for(let i=0;i<n;i++){x.fillStyle=cols[i%cols.length];x.beginPath();x.ellipse(rnd(-0.1,1.1)*W,rnd(-0.05,1.05)*H,rnd(260,600)*u*o.esc,rnd(300,700)*u*o.esc,rnd(0,3),0,7);x.fill()}
    c.filter=`blur(${Math.max(1,170*u)}px)`;c.drawImage(oc,0,0);c.filter='none';
  }};

  D.ondas = {nombre:'Ondas de papel', draw(c,W,H,P,o){
    const u=o.u;const n=Math.round(5+o.dens*8);const pal=ramp([P.bg,P.c1,P.c2,P.c3]);fill(c,W,H,P.bg);const st=Math.max(1,4*u);
    for(let i=0;i<n;i++){const t=(i+1)/n;const base=H*(0.2+0.8*i/n);const amp=(45+60*R())*u*o.esc;const fr=rnd(1,2.4)/o.esc;const ph=rnd(0,7);
      c.save();c.shadowColor=dark(P.c3,0.5,0.25);c.shadowBlur=40*u;c.shadowOffsetY=-10*u;c.beginPath();c.moveTo(0,H);
      for(let x=0;x<=W+st;x+=st)c.lineTo(x,base+amp*Math.sin(x/W*Math.PI*fr+ph)+30*u*noise(x/(300*u),i*3.3));
      c.lineTo(W,H);c.closePath();c.fillStyle=rgb(pal(t));c.fill();c.restore()}
  }};

  D.arcos = {nombre:'Arcoíris boho', draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);
    const nd=Math.round(15+o.dens*60);for(let i=0;i<nd;i++){c.globalAlpha=rnd(0.5,1);c.fillStyle=pick([P.c1,P.c2,P.c3,P.acc]);c.beginPath();c.arc(rnd(0,W),rnd(0,H*0.55),rnd(4,10)*u,0,7);c.fill()}c.globalAlpha=1;
    const sx=W*0.74,sy=H*0.3,sr=110*u*o.esc;c.fillStyle=P.c2;c.beginPath();c.arc(sx,sy,sr,0,7);c.fill();
    c.strokeStyle=P.c2;c.lineWidth=9*u;c.lineCap='round';for(let a=0;a<12;a++){const an=a*Math.PI/6;c.beginPath();c.moveTo(sx+Math.cos(an)*sr*1.3,sy+Math.sin(an)*sr*1.3);c.lineTo(sx+Math.cos(an)*sr*1.7,sy+Math.sin(an)*sr*1.7);c.stroke()}
    const arch=(cx,cy,R0,bw,cols,legs)=>{const shape=r=>{c.beginPath();c.moveTo(cx-r,cy+legs);c.lineTo(cx-r,cy);c.arc(cx,cy,r,Math.PI,2*Math.PI);c.lineTo(cx+r,cy+legs);c.closePath();c.fill()};
      cols.forEach((col,k)=>{c.fillStyle=col;shape(R0-k*bw)});c.fillStyle=P.bg;shape(R0-cols.length*bw)};
    const R0=Math.min(W*0.47,560*u*o.esc);arch(W/2,H*0.7,R0,R0/7,[P.acc,P.c3,P.c2,P.c1,light(P.c1,0.5)],H);
    arch(W*0.24,H*0.45,150*u*o.esc,30*u*o.esc,[P.c3,P.c2,P.c1],0);
  }};

  D.organico = {nombre:'Formas orgánicas', draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);
    const blob=(x,y,r,col)=>{const n=70;const s=rnd(0,100);c.fillStyle=col;c.beginPath();for(let k=0;k<=n;k++){const a=k/n*Math.PI*2;const rr=r*(1+0.38*noise(Math.cos(a)*0.9+s,Math.sin(a)*0.9+s));const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;k?c.lineTo(px,py):c.moveTo(px,py)}c.closePath();c.fill()};
    const n=Math.round(6+o.dens*10);const cols=[P.c1,P.c2,P.c3,P.c1,P.c2];
    for(let i=0;i<n;i++)blob(rnd(-0.1,1.1)*W,rnd(-0.05,1.05)*H,rnd(130,320)*u*o.esc,cols[i%cols.length]);
    for(let i=0;i<Math.round(3+o.dens*6);i++)leaf(c,rnd(0,W),rnd(0,H),rnd(150,280)*u*o.esc,rnd(0,7),pick([P.acc,P.c3]),P.bg);
    c.strokeStyle=P.acc;c.lineWidth=7*u;c.lineCap='round';
    for(let i=0;i<Math.round(2+o.dens*4);i++){const x0=rnd(0,W),y0=rnd(0,H),len=rnd(200,380)*u*o.esc,ang=rnd(0,7);c.beginPath();
      for(let t=0;t<=1.0001;t+=0.02){const w=Math.sin(t*Math.PI*3)*28*u;const px=x0+Math.cos(ang)*len*t-Math.sin(ang)*w,py=y0+Math.sin(ang)*len*t+Math.cos(ang)*w;t?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()}
    for(let i=0;i<Math.round(10+o.dens*25);i++){c.fillStyle=pick([P.acc,P.c3,P.c2]);c.beginPath();c.arc(rnd(0,W),rnd(0,H),rnd(6,14)*u,0,7);c.fill()}
  }};

  D.cuadros = {nombre:'Vichy', draw(c,W,H,P,o){
    const u=o.u;const s=(40+70*(1-o.dens))*u*o.esc;fill(c,W,H,P.bg);c.fillStyle=alpha(P.c2,0.45);
    for(let x=-s/2;x<W;x+=2*s)c.fillRect(x,0,s,H);for(let y=-s/2;y<H;y+=2*s)c.fillRect(0,y,W,s);
  }};

  D.damero = {nombre:'Damero ondulado', draw(c,W,H,P,o){
    const u=o.u;const s=115*u*o.esc;const A=(15+55*o.dens)*u;const f=1/(260*u*o.esc);fill(c,W,H,P.bg);c.fillStyle=P.c1;
    const wp=(x,y)=>[x+A*Math.sin(y*f),y+A*Math.sin(x*f)];const seg=10;const cols=Math.ceil(W/s)+2,rows=Math.ceil(H/s)+2;
    for(let j=-1;j<rows;j++)for(let i=-1;i<cols;i++){if((i+j)&1)continue;const x0=i*s,y0=j*s;c.beginPath();
      for(let k=0;k<=seg;k++){const p=wp(x0+s*k/seg,y0);k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}
      for(let k=1;k<=seg;k++){const p=wp(x0+s,y0+s*k/seg);c.lineTo(p[0],p[1])}
      for(let k=1;k<=seg;k++){const p=wp(x0+s-s*k/seg,y0+s);c.lineTo(p[0],p[1])}
      for(let k=1;k<seg;k++){const p=wp(x0,y0+s-s*k/seg);c.lineTo(p[0],p[1])}
      c.closePath();c.fill()}
  }};

  D.rayas = {nombre:'Rayas suaves', draw(c,W,H,P,o){
    const u=o.u;const s=60*u*o.esc;const A=o.dens*70*u;const f=1/(230*u*o.esc);const st=Math.max(1,6*u);fill(c,W,H,P.bg);c.fillStyle=P.c1;
    for(let x0=-2*s;x0<W+2*s;x0+=2*s){c.beginPath();for(let y=0;y<=H+st;y+=st)c.lineTo(x0+A*Math.sin(y*f),y);for(let y=H+st;y>=-st;y-=st)c.lineTo(x0+s+A*Math.sin(y*f),y);c.closePath();c.fill()}
  }};

  D.flores = {nombre:'Margaritas', draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);const N=Math.round(16+o.dens*45);
    const pts=place(N,W,H,45*u*o.esc,190*u*o.esc,0.85);
    const petal=[P.c1,P.c2,light(P.c1,0.6),'#ffffff'];const center=[P.acc,P.c3,'#f2c26b'];
    for(const [x,y,r] of pts){const n=ri(8,13);c.save();c.translate(x,y);c.fillStyle=pick(petal);const a0=rnd(0,7);
      c.shadowColor=dark(P.c3,0.4,0.22);c.shadowBlur=16*u;c.shadowOffsetY=7*u;
      for(let k=0;k<n;k++){c.save();c.rotate(a0+k*2*Math.PI/n);c.beginPath();c.ellipse(r*0.55,0,r*0.45,r*0.17,0,0,7);c.fill();c.restore()}
      c.shadowColor='transparent';c.fillStyle=pick(center);c.beginPath();c.arc(0,0,r*0.22,0,7);c.fill();c.restore()}
  }};

  D.corazones = {nombre:'Corazones', draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[P.bg,light(P.c1,0.35)]);const N=Math.round(20+o.dens*60);
    const pts=place(N,W,H,22*u*o.esc,75*u*o.esc,1.6);
    for(const [x,y,r] of pts){heart(c,x,y,r*2,rnd(-0.4,0.4));const k=R();
      if(k<0.55){c.fillStyle=pick([P.c1,P.c2,P.c3]);c.fill()}else{c.strokeStyle=pick([P.acc,P.c3]);c.lineWidth=5*u;c.stroke()}}
    for(let i=0;i<Math.round(10+o.dens*20);i++){c.fillStyle=alpha(P.acc,0.6);sparkle(c,rnd(0,W),rnd(0,H),rnd(8,16)*u);c.fill()}
  }};

  D.brillos = {nombre:'Brillos', draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[P.c1,P.bg,P.c2]);
    const [oc,x]=off(W,H);for(let i=0;i<6;i++){x.fillStyle=pick([P.c2,P.c3,P.bg]);x.globalAlpha=0.5;x.beginPath();x.arc(rnd(0,W),rnd(0,H),rnd(200,420)*u,0,7);x.fill()}
    c.filter=`blur(${Math.max(1,140*u)}px)`;c.drawImage(oc,0,0);c.filter='none';
    for(let i=0;i<Math.round(250*(0.4+o.dens));i++){c.fillStyle=`rgba(255,255,255,${rnd(0.3,0.9)})`;c.beginPath();c.arc(rnd(0,W),rnd(0,H),rnd(1,3)*u,0,7);c.fill()}
    const N=Math.round(18+o.dens*60);
    for(let i=0;i<N;i++){const s=Math.pow(R(),2)*55*u*o.esc+10*u;const x0=rnd(0,W),y0=rnd(0,H);c.save();c.shadowColor='rgba(255,255,255,0.9)';c.shadowBlur=s*0.8;c.fillStyle=R()<0.75?'#ffffff':light(P.acc,0.2);sparkle(c,x0,y0,s);c.fill();c.restore()}
  }};

  D.nubes = {nombre:'Nubes', draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[P.c2,P.c1,P.bg]);
    for(let i=0;i<14;i++){c.fillStyle='rgba(255,255,255,0.85)';sparkle(c,rnd(0.05,0.95)*W,rnd(0.03,0.3)*H,rnd(6,15)*u);c.fill()}
    const cloud=(x,y,w)=>{const [oc,o2]=off(W,H);o2.fillStyle='#fff';o2.beginPath();
      for(let k=0;k<18;k++){const cx=x+rnd(-w*0.42,w*0.42);const r=rnd(w*0.1,w*0.22)*(1-Math.abs(cx-x)/w*0.9);const cy=y-r*rnd(0.2,0.9);o2.moveTo(cx+r,cy);o2.arc(cx,cy,r,0,7)}
      o2.fill();o2.fillRect(x-w*0.45,y-w*0.06,w*0.9,w*0.06);o2.clearRect(0,y,W,H);
      o2.globalCompositeOperation='source-atop';const g=o2.createLinearGradient(0,y-w*0.35,0,y);g.addColorStop(0,'#ffffff');g.addColorStop(1,light(P.c1,0.4));o2.fillStyle=g;o2.fillRect(0,0,W,H);
      c.save();c.shadowColor=dark(P.c3,0.3,0.3);c.shadowBlur=50*u;c.shadowOffsetY=25*u;c.drawImage(oc,0,0);c.restore()};
    const n=Math.round(4+o.dens*5);for(let i=0;i<n;i++){const t=(i+0.5)/n;cloud(W*(i%2?rnd(0.65,0.9):rnd(0.1,0.35)),H*(0.33+t*0.72),rnd(600,900)*u*o.esc)}
  }};

  D.marmol = {nombre:'Mármol rosa', draw(c,W,H,P,o){
    const u=o.u;const step=Math.max(1,Math.round(2*u));const sc=1500*u*o.esc;const pal=ramp([P.bg,P.bg,light(P.c1,0.3).match(/\d+/g).slice(0,3).reduce((s,v)=>s+(+v).toString(16).padStart(2,'0'),'#'),P.c1]);const V=hex(P.c3),G=mix(hex(P.acc),hex(P.bg),0.45);const vk=34-o.dens*18;
    field(c,W,H,step,(x,y)=>{const nx=x/sc,ny=y/sc;const q=fbm(nx,ny,3);const q2=fbm(nx+5.1,ny+2.3,3);const w=fbm(nx+1.6*q,ny+1.6*q2,4);
      let col=pal(0.45+0.8*w);
      const v=Math.abs(Math.sin((nx*1.1+ny*1.5+w*2.4)*Math.PI*1.3));const v2=Math.abs(Math.sin((-nx*0.8+ny*1.2+q*2.6)*Math.PI*1.7));
      col=mix(col,V,Math.min(1,Math.pow(1-v,vk)*0.75));col=mix(col,G,Math.min(1,Math.pow(1-v2,60)*0.8));return col});
  }};

  D.acuarela = {nombre:'Acuarela', draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);
    for(let i=0;i<Math.round(3000*u+300);i++){c.fillStyle=dark(P.bg,0.15,rnd(0.05,0.15));c.fillRect(rnd(0,W),rnd(0,H),rnd(1,3)*u+0.5,rnd(1,3)*u+0.5)}
    const deform=(pts,v)=>{const out=[];for(let k=0;k<pts.length;k++){const a=pts[k],b=pts[(k+1)%pts.length];const len=Math.hypot(b[0]-a[0],b[1]-a[1]);const m=[(a[0]+b[0])/2+(R()+R()-1)*len*v,(a[1]+b[1])/2+(R()+R()-1)*len*v];out.push(a,m)}return out};
    const N=Math.round(4+o.dens*8);c.globalCompositeOperation='multiply';
    for(let i=0;i<N;i++){const cx=rnd(-0.05,1.05)*W,cy=rnd(0,1)*H,r=rnd(160,380)*u*o.esc;const col=pick([P.c1,P.c2,P.c3,P.c2]);
      let base=[];for(let k=0;k<10;k++){const a=k/10*Math.PI*2;base.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r*rnd(0.7,1.2)])}
      base=deform(deform(base,0.5),0.4);
      for(let L=0;L<14;L++){let p=deform(deform(deform(base,0.35),0.3),0.25);c.fillStyle=alpha(col,0.055);c.beginPath();p.forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()}}
    c.globalCompositeOperation='source-over';
  }};

  D.minimal = {nombre:'Arco y sol', draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);
    const aw=W*0.66*o.esc,ax=(W-aw)/2,at=H*0.34,ab=H*0.86,acx=W/2,acy=at+aw/2;
    const arch=(pad)=>{c.beginPath();c.moveTo(ax-pad,ab+pad);c.lineTo(ax-pad,acy);c.arc(acx,acy,aw/2+pad,Math.PI,2*Math.PI);c.lineTo(ax+aw+pad,ab+pad);c.closePath()};
    arch(0);c.fillStyle=P.c1;c.fill();
    c.save();arch(0);c.clip();
    c.fillStyle=P.c2;c.beginPath();c.arc(acx+aw*0.14,acy+aw*0.05,aw*0.2,0,7);c.fill();
    c.fillStyle=P.c3;c.beginPath();c.ellipse(ax+aw*0.2,ab,aw*0.6,aw*0.42,0,0,7);c.fill();
    c.fillStyle=dark(P.c3,0.15);c.beginPath();c.ellipse(ax+aw*0.95,ab+aw*0.05,aw*0.55,aw*0.36,0,0,7);c.fill();
    c.restore();
    c.strokeStyle=P.acc;c.lineWidth=3*u;arch(26*u);c.stroke();
    const nd=Math.round(6+o.dens*20);for(let i=0;i<nd;i++){c.fillStyle=pick([P.c2,P.c3,P.acc]);sparkle(c,rnd(0.06,0.94)*W,rnd(0.05,0.3)*H,rnd(8,18)*u);c.fill()}
  }};

  D.anillos = {nombre:'Anillos', draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);const cx=o.lx*W,cy=o.ly*H;const w=(50+55*(1-o.dens))*u*o.esc;const cols=[P.c1,light(P.c1,0.45),P.c2,light(P.c2,0.4)];
    const max=Math.ceil(Math.hypot(W,H)/w)+1;
    for(let k=max;k>=1;k--){c.fillStyle=cols[k%cols.length];c.beginPath();c.arc(cx,cy,k*w,0,7);c.fill();c.strokeStyle=alpha('#ffffff',0.5);c.lineWidth=2*u;c.stroke()}
  }};

  D.monograma = {nombre:'Patrón con logo', draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[P.bg,light(P.c1,0.3)]);const s=(90+70*(1-o.dens))*u*o.esc;const gx=s*2.1,gy=s*1.9;
    for(let j=-1;j*gy<H+gy;j++)for(let i=-1;i*gx<W+gx;i++){const x=i*gx+(j%2?gx/2:0),y=j*gy;
      if(o.tile){const t=o.tile;const sc=s/Math.max(t.width,t.height);c.globalAlpha=0.55;c.drawImage(t,x-t.width*sc/2,y-t.height*sc/2,t.width*sc,t.height*sc);c.globalAlpha=1}
      c.fillStyle=alpha(P.c2,0.9);c.save();c.translate(x+gx/2,y);c.rotate(Math.PI/4);const d=10*u;c.fillRect(-d/2,-d/2,d,d);c.restore()}
  }};

  return {D, seed, grain, hex, mix, rgb, light, dark, alpha, hashStr};
})();
