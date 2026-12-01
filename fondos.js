// =====================================================
//  Motor de diseños · Estudio de Fondos
//  Cada diseño dibuja en (c, W, H) con la paleta P = {bg,c1,c2,c3,acc}
//  y opciones o = {u, dens, esc, tile}. u = lado corto / 1290.
// =====================================================
const Fondos = (() => {
  // ---------- azar con semilla ----------
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function hashStr(s){let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
  let R=mulberry32(1),noise=makeNoise(R);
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
  const hexOf=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
  const rgb=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
  const light=(h,t,a=1)=>rgb(mix(hex(h),[255,255,255],t),a);
  const dark=(h,t,a=1)=>rgb(mix(hex(h),[0,0,0],t),a);
  const alpha=(h,a)=>rgb(hex(h),a);
  const lightH=(h,t)=>hexOf(mix(hex(h),[255,255,255],t));
  const darkH=(h,t)=>hexOf(mix(hex(h),[0,0,0],t));
  const lum=h=>{const c=hex(h).map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]};
  const isDark=h=>lum(h)<0.18;
  const deepH=(P,t)=>isDark(P.bg)?darkH(P.bg,t*0.45):darkH(P.acc,t);
  function ramp(stops){const cs=stops.map(hex);const n=cs.length-1;return t=>{t=t<0?0:t>1?1:t;const i=Math.min(n-1,Math.floor(t*n));return mix(cs[i],cs[i+1],t*n-i)}}

  // ---------- utilidades ----------
  function off(W,H){const c=document.createElement('canvas');c.width=W;c.height=H;return [c,c.getContext('2d')]}
  function fill(c,W,H,col){c.fillStyle=col;c.fillRect(0,0,W,H)}
  function vgrad(c,W,H,cols){const g=c.createLinearGradient(0,0,0,H);cols.forEach((col,i)=>Array.isArray(col)?g.addColorStop(col[0],col[1]):g.addColorStop(i/(cols.length-1),col));c.fillStyle=g;c.fillRect(0,0,W,H)}
  function field(c,W,H,step,fn){const w=Math.ceil(W/step),h=Math.ceil(H/step);const [oc,o]=off(w,h);const img=o.createImageData(w,h);const d=img.data;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const col=fn(x*step,y*step);const k=(y*w+x)*4;d[k]=col[0];d[k+1]=col[1];d[k+2]=col[2];d[k+3]=255}
    o.putImageData(img,0,0);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(oc,0,0,W,H)}
  function grain(c,W,H,a){if(a<=0)return;const img=c.getImageData(0,0,W,H);const d=img.data;for(let i=0;i<d.length;i+=4){const n=(R()-0.5)*a;d[i]+=n;d[i+1]+=n;d[i+2]+=n}c.putImageData(img,0,0)}
  const ak=(W,H,u)=>W*H/(u*u)/3.6e6;
  function stars(c,W,H,n,y0,y1,maxR,fade=true){for(let i=0;i<n;i++){const x=rnd(0,W),y=rnd(y0,y1);const r=Math.pow(R(),3)*maxR+maxR*0.25;let a=rnd(0.3,1);if(fade)a*=1-(y-y0)/(y1-y0)*0.8;c.fillStyle=`rgba(255,255,255,${a})`;c.beginPath();c.arc(x,y,r,0,7);c.fill()}}
  function ridge(W,base,amp,freq,off_,oct,st){const pts=[];for(let x=0;x<=W+st;x+=st)pts.push([x,base+amp*fbm(x*freq,off_,oct)]);return pts}
  function fillRidge(c,W,H,pts,col){c.beginPath();c.moveTo(0,H);pts.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(W,H);c.closePath();c.fillStyle=col;c.fill()}
  function poly(c,pts){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()}
  function heart(c,x,y,s,rot){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();for(let k=0;k<=60;k++){const t=k/60*Math.PI*2;const hx=16*Math.pow(Math.sin(t),3),hy=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));k?c.lineTo(hx*s/32,hy*s/32):c.moveTo(hx*s/32,hy*s/32)}c.closePath();c.restore()}
  function sparkle(c,x,y,s){c.beginPath();c.moveTo(x,y-s);c.quadraticCurveTo(x,y,x+s*0.75,y);c.quadraticCurveTo(x,y,x,y+s);c.quadraticCurveTo(x,y,x-s*0.75,y);c.quadraticCurveTo(x,y,x,y-s);c.closePath()}
  function leaf(c,x,y,len,ang,col,vein){c.save();c.translate(x,y);c.rotate(ang);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*0.45,-len*0.32,len,0);c.quadraticCurveTo(len*0.45,len*0.32,0,0);c.fill();
    if(vein){c.strokeStyle=vein;c.lineWidth=Math.max(1,len*0.02);c.beginPath();c.moveTo(len*0.05,0);c.lineTo(len*0.9,0);c.stroke()}c.restore()}
  function place(n,W,H,rmin,rmax,gap=1,maxTries=4000){const out=[];let t=0;while(out.length<n&&t<maxTries){t++;const x=rnd(-0.03,1.03)*W,y=rnd(-0.02,1.02)*H,r=rnd(rmin,rmax);if(out.some(p=>Math.hypot(p[0]-x,p[1]-y)<(p[2]+r)*gap))continue;out.push([x,y,r])}return out}
  function sphere(c,x,y,r,col){const g=c.createRadialGradient(x-r*0.35,y-r*0.4,r*0.05,x,y,r);g.addColorStop(0,'rgba(255,255,255,0.95)');g.addColorStop(0.25,light(col,0.3));g.addColorStop(0.8,col);g.addColorStop(1,dark(col,0.3));
    c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();const rg=c.createRadialGradient(x+r*0.3,y+r*0.35,r*0.5,x,y,r);rg.addColorStop(0,'rgba(255,255,255,0)');rg.addColorStop(0.9,'rgba(255,255,255,0)');rg.addColorStop(1,'rgba(255,255,255,0.35)');c.fillStyle=rg;c.fill()}
  function softShadow(c,x,y,r,u,col){c.save();c.filter=`blur(${Math.max(1,r*0.18)}px)`;c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,r*0.9,0,0,7);c.fill();c.restore()}
  function tube(c,P,col,w,pathFn){c.save();c.lineCap='round';c.lineJoin='round';
    c.save();c.shadowColor=dark(P.c3,0.55,0.3);c.shadowBlur=w*0.8;c.shadowOffsetX=w*0.25;c.shadowOffsetY=w*0.45;c.strokeStyle=col;c.lineWidth=w;c.beginPath();pathFn(c);c.stroke();c.restore();
    const n=16;for(let i=0;i<n;i++){const t=i/(n-1);c.lineWidth=w*(1-t*0.88);const k=-0.3+0.78*t*t;c.strokeStyle=k>=0?light(col,k):dark(col,-k);const of=-t*w*0.16;c.save();c.translate(of,of);c.beginPath();pathFn(c);c.stroke();c.restore()}
    c.restore()}

  // ---------- diseños ----------
  const D={};
  function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
  // ===== Colores sólidos =====
  D.solido={nombre:'Color sólido',cat:'solidos',draw(c,W,H,P,o){fill(c,W,H,o.solid||P.c3)}};
  D.solidoDegrade={nombre:'Degradé del color',cat:'solidos',draw(c,W,H,P,o){const s=o.solid||P.c3;vgrad(c,W,H,[lightH(s,0.35),s,darkH(s,0.3)])}};
  D.solidoRadial={nombre:'Luz al centro',cat:'solidos',draw(c,W,H,P,o){const s=o.solid||P.c3;const g=c.createRadialGradient(W/2,H*0.45,0,W/2,H*0.45,Math.hypot(W,H)*0.6);g.addColorStop(0,lightH(s,0.32));g.addColorStop(0.55,s);g.addColorStop(1,darkH(s,0.3));c.fillStyle=g;c.fillRect(0,0,W,H)}};
  D.dosTonos={nombre:'Dos tonos',cat:'solidos',draw(c,W,H,P,o){const s=o.solid||P.c3;fill(c,W,H,s);c.fillStyle=lightH(s,0.55);c.beginPath();c.moveTo(0,H*0.62);c.bezierCurveTo(W*0.35,H*0.5,W*0.65,H*0.76,W,H*0.6);c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fill()}};
  // ===== Suaves =====
  D.degrade={nombre:'Degradé suave',cat:'suaves',draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);const [oc,x]=off(W,H);x.fillStyle=P.bg;x.fillRect(0,0,W,H);
    const cols=[P.c1,P.c2,P.c3,P.bg,P.c1,P.c2,P.c1];const n=Math.round((5+o.dens*8)*Math.max(1,Math.sqrt(ak(W,H,u)*0.6)));
    for(let i=0;i<n;i++){x.fillStyle=cols[i%cols.length];x.beginPath();x.ellipse(rnd(-0.1,1.1)*W,rnd(-0.05,1.05)*H,rnd(260,600)*u*o.esc,rnd(300,700)*u*o.esc,rnd(0,3),0,7);x.fill()}
    c.filter=`blur(${Math.max(1,170*u)}px)`;c.drawImage(oc,0,0);c.filter='none';}};
  D.ondas={nombre:'Ondas de papel',cat:'suaves',draw(c,W,H,P,o){
    const u=o.u;const n=Math.round(5+o.dens*8);const pal=ramp([P.bg,P.c1,P.c2,P.c3]);fill(c,W,H,P.bg);const st=Math.max(1,4*u);
    for(let i=0;i<n;i++){const t=(i+1)/n;const base=H*(0.2+0.8*i/n);const amp=(45+60*R())*u*o.esc;const fr=rnd(1,2.4)/o.esc*Math.max(1,W/H);const ph=rnd(0,7);
      c.save();c.shadowColor=dark(P.c3,0.5,0.25);c.shadowBlur=40*u;c.shadowOffsetY=-10*u;c.beginPath();c.moveTo(0,H);
      for(let x=0;x<=W+st;x+=st)c.lineTo(x,base+amp*Math.sin(x/W*Math.PI*fr+ph)+30*u*noise(x/(300*u),i*3.3));
      c.lineTo(W,H);c.closePath();c.fillStyle=rgb(pal(t));c.fill();c.restore()}}};
  D.nubes={nombre:'Nubes',cat:'suaves',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[P.c2,P.c1,P.bg]);
    for(let i=0;i<14;i++){c.fillStyle='rgba(255,255,255,0.85)';sparkle(c,rnd(0.05,0.95)*W,rnd(0.03,0.3)*H,rnd(6,15)*u);c.fill()}
    const cloud=(x,y,w)=>{const [oc,o2]=off(W,H);o2.fillStyle='#fff';o2.beginPath();
      for(let k=0;k<18;k++){const cx=x+rnd(-w*0.42,w*0.42);const r=rnd(w*0.1,w*0.22)*(1-Math.abs(cx-x)/w*0.9);const cy=y-r*rnd(0.2,0.9);o2.moveTo(cx+r,cy);o2.arc(cx,cy,r,0,7)}
      o2.fill();o2.fillRect(x-w*0.45,y-w*0.06,w*0.9,w*0.06);o2.clearRect(0,y,W,H);
      o2.globalCompositeOperation='source-atop';const g=o2.createLinearGradient(0,y-w*0.35,0,y);g.addColorStop(0,'#ffffff');g.addColorStop(1,light(P.c1,0.4));o2.fillStyle=g;o2.fillRect(0,0,W,H);
      c.save();c.shadowColor=dark(P.c3,0.3,0.3);c.shadowBlur=50*u;c.shadowOffsetY=25*u;c.drawImage(oc,0,0);c.restore()};
    const n=Math.round((4+o.dens*5)*Math.max(1,W/H));for(let i=0;i<n;i++){const t=(i+0.5)/n;cloud(W*(i%2?rnd(0.6,0.92):rnd(0.08,0.4)),H*(0.33+t*0.72),rnd(600,900)*u*o.esc)}}};
  D.acuarela={nombre:'Acuarela',cat:'suaves',draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);
    for(let i=0;i<Math.round(3000*ak(W,H,u));i++){c.fillStyle=dark(P.bg,0.15,rnd(0.05,0.15));c.fillRect(rnd(0,W),rnd(0,H),rnd(1,3)*u+0.5,rnd(1,3)*u+0.5)}
    const deform=(pts,v)=>{const out=[];for(let k=0;k<pts.length;k++){const a=pts[k],b=pts[(k+1)%pts.length];const len=Math.hypot(b[0]-a[0],b[1]-a[1]);out.push(a,[(a[0]+b[0])/2+(R()+R()-1)*len*v,(a[1]+b[1])/2+(R()+R()-1)*len*v])}return out};
    const N=Math.round((4+o.dens*8)*Math.max(1,Math.sqrt(ak(W,H,u))));c.globalCompositeOperation=isDark(P.bg)?'screen':'multiply';
    for(let i=0;i<N;i++){const cx=rnd(-0.05,1.05)*W,cy=rnd(0,1)*H,r=rnd(160,380)*u*o.esc;const col=pick([P.c1,P.c2,P.c3,P.c2]);
      let base=[];for(let k=0;k<10;k++){const a=k/10*Math.PI*2;base.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r*rnd(0.7,1.2)])}base=deform(deform(base,0.5),0.4);
      for(let L=0;L<14;L++){const p=deform(deform(deform(base,0.35),0.3),0.25);c.fillStyle=alpha(col,0.055);c.beginPath();p.forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()}}
    c.globalCompositeOperation='source-over';}};
  D.marmol={nombre:'Mármol',cat:'suaves',draw(c,W,H,P,o){
    const u=o.u;const step=Math.max(1,Math.round(2*u));const sc=1500*u*o.esc;const pal=ramp([P.bg,P.bg,lightH(P.c1,0.3),P.c1]);const V=hex(P.c3),G=mix(hex(P.acc),hex(P.bg),0.45);const vk=34-o.dens*18;
    field(c,W,H,step,(x,y)=>{const nx=x/sc,ny=y/sc;const q=fbm(nx,ny,3);const q2=fbm(nx+5.1,ny+2.3,3);const w=fbm(nx+1.6*q,ny+1.6*q2,4);
      let col=pal(0.45+0.8*w);const v=Math.abs(Math.sin((nx*1.1+ny*1.5+w*2.4)*Math.PI*1.3));const v2=Math.abs(Math.sin((-nx*0.8+ny*1.2+q*2.6)*Math.PI*1.7));
      col=mix(col,V,Math.min(1,Math.pow(1-v,vk)*0.75));col=mix(col,G,Math.min(1,Math.pow(1-v2,60)*0.8));return col});}};
  D.holografico={nombre:'Holográfico',cat:'suaves',draw(c,W,H,P,o){
    const u=o.u;const pal=ramp([P.c1,P.c2,lightH(P.c3,0.35),P.bg,lightH(P.c2,0.4),P.c1]);const sc=1300*u*o.esc;
    field(c,W,H,Math.max(1,Math.round(3*u)),(x,y)=>{const nx=x/sc,ny=y/sc;const q=fbm(nx,ny,4);const r2=fbm(nx+3*q+1.7,ny+3*q+9.2,4);let t=(r2*1.2+y/H*0.6)%1;if(t<0)t+=1;
      const base=pal(t);const ir=[0,0.33,0.67].map(of=>255*(0.6+0.4*(0.5+0.5*Math.cos(6.283*(t*1.6+of)))));return mix(base,ir,0.28)});}};
  D.bokeh={nombre:'Bokeh',cat:'suaves',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[deepH(P,0.45),darkH(P.c3,0.6),darkH(P.c3,0.4)]);const cols=[P.c1,P.c2,P.c3,lightH(P.c1,0.4)];const k=Math.max(1,ak(W,H,u));
    const layer=(n,rmin,rmax,amin,amax,blur)=>{const [oc,x]=off(W,H);x.globalCompositeOperation='lighter';
      for(let i=0;i<n*k*(0.5+o.dens);i++){const px=rnd(-50,W+50),py=rnd(0,H),r=rnd(rmin,rmax)*u*o.esc;const col=hex(pick(cols));const a=rnd(amin,amax);const g=x.createRadialGradient(px,py,0,px,py,r);
        g.addColorStop(0,rgb(col,a*0.55));g.addColorStop(0.85,rgb(col,a*0.75));g.addColorStop(1,rgb(col,a));x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill()}
      c.save();c.globalCompositeOperation='lighter';c.filter=`blur(${Math.max(0.5,blur*u)}px)`;c.drawImage(oc,0,0);c.restore()};
    layer(40,120,260,0.08,0.18,20);layer(60,50,130,0.12,0.3,6);layer(70,15,50,0.2,0.5,1.5);}};

  // ===== Patrones =====
  D.cuadros={nombre:'Vichy',cat:'patrones',draw(c,W,H,P,o){
    const u=o.u;const s=(40+70*(1-o.dens))*u*o.esc;fill(c,W,H,P.bg);c.fillStyle=alpha(P.c2,0.45);
    for(let x=-s/2;x<W;x+=2*s)c.fillRect(x,0,s,H);for(let y=-s/2;y<H;y+=2*s)c.fillRect(0,y,W,s);}};
  D.damero={nombre:'Damero ondulado',cat:'patrones',draw(c,W,H,P,o){
    const u=o.u;const s=115*u*o.esc;const A=(15+55*o.dens)*u;const f=1/(260*u*o.esc);fill(c,W,H,P.bg);c.fillStyle=P.c1;
    const wp=(x,y)=>[x+A*Math.sin(y*f),y+A*Math.sin(x*f)];const seg=10;const cols=Math.ceil(W/s)+2,rows=Math.ceil(H/s)+2;
    for(let j=-1;j<rows;j++)for(let i=-1;i<cols;i++){if((i+j)&1)continue;const x0=i*s,y0=j*s;c.beginPath();
      for(let k=0;k<=seg;k++){const p=wp(x0+s*k/seg,y0);k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}
      for(let k=1;k<=seg;k++){const p=wp(x0+s,y0+s*k/seg);c.lineTo(p[0],p[1])}
      for(let k=1;k<=seg;k++){const p=wp(x0+s-s*k/seg,y0+s);c.lineTo(p[0],p[1])}
      for(let k=1;k<seg;k++){const p=wp(x0,y0+s-s*k/seg);c.lineTo(p[0],p[1])}c.closePath();c.fill()}}};
  D.rayas={nombre:'Rayas suaves',cat:'patrones',draw(c,W,H,P,o){
    const u=o.u;const s=60*u*o.esc;const A=o.dens*70*u;const f=1/(230*u*o.esc);const st=Math.max(1,6*u);fill(c,W,H,P.bg);c.fillStyle=P.c1;
    for(let x0=-2*s;x0<W+2*s;x0+=2*s){c.beginPath();for(let y=0;y<=H+st;y+=st)c.lineTo(x0+A*Math.sin(y*f),y);for(let y=H+st;y>=-st;y-=st)c.lineTo(x0+s+A*Math.sin(y*f),y);c.closePath();c.fill()}}};
  D.flores={nombre:'Margaritas',cat:'patrones',draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);const N=Math.round((16+o.dens*45)*ak(W,H,u));
    const pts=place(Math.max(6,N),W,H,45*u*o.esc,190*u*o.esc,0.85);
    const petal=[P.c1,P.c2,light(P.c1,0.6),'#ffffff'];const center=[P.acc,P.c3,'#f2c26b'];
    for(const [x,y,r] of pts){const n=ri(8,13);c.save();c.translate(x,y);c.fillStyle=pick(petal);const a0=rnd(0,7);
      c.shadowColor=dark(P.c3,0.4,0.22);c.shadowBlur=16*u;c.shadowOffsetY=7*u;
      for(let k=0;k<n;k++){c.save();c.rotate(a0+k*2*Math.PI/n);c.beginPath();c.ellipse(r*0.55,0,r*0.45,r*0.17,0,0,7);c.fill();c.restore()}
      c.shadowColor='transparent';c.fillStyle=pick(center);c.beginPath();c.arc(0,0,r*0.22,0,7);c.fill();c.restore()}}};
  D.corazones={nombre:'Corazones',cat:'patrones',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[P.bg,light(P.c1,0.35)]);const N=Math.round((20+o.dens*60)*ak(W,H,u));
    const pts=place(N,W,H,22*u*o.esc,75*u*o.esc,1.6);
    for(const [x,y,r] of pts){heart(c,x,y,r*2,rnd(-0.4,0.4));if(R()<0.55){c.fillStyle=pick([P.c1,P.c2,P.c3]);c.fill()}else{c.strokeStyle=pick([P.acc,P.c3]);c.lineWidth=5*u;c.stroke()}}
    for(let i=0;i<Math.round(10+o.dens*20);i++){c.fillStyle=alpha(P.acc,0.6);sparkle(c,rnd(0,W),rnd(0,H),rnd(8,16)*u);c.fill()}}};
  D.monograma={nombre:'Patrón con logo',cat:'patrones',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[P.bg,light(P.c1,0.3)]);const s=(90+70*(1-o.dens))*u*o.esc;const gx=s*2.1,gy=s*1.9;
    for(let j=-1;j*gy<H+gy;j++)for(let i=-1;i*gx<W+gx;i++){const x=i*gx+(j%2?gx/2:0),y=j*gy;
      if(o.tile){const t=o.tile;const sc=s/Math.max(t.width,t.height);c.globalAlpha=0.55;c.drawImage(t,x-t.width*sc/2,y-t.height*sc/2,t.width*sc,t.height*sc);c.globalAlpha=1}
      c.fillStyle=alpha(P.c2,0.9);c.save();c.translate(x+gx/2,y);c.rotate(Math.PI/4);const d=10*u;c.fillRect(-d/2,-d/2,d,d);c.restore()}}};
  D.seigaiha={nombre:'Olas japonesas',cat:'patrones',draw(c,W,H,P,o){
    const u=o.u;const cols=[P.acc,P.bg,P.c3,P.bg,P.c2,P.bg,P.c1];fill(c,W,H,cols[0]);const r=125*u*o.esc;const rows=Math.ceil(H/(r/2))+3;
    for(let j=-1;j<rows;j++){const y=j*r/2;const of=(j%2)?r:0;for(let x=-2*r+of;x<W+2*r;x+=2*r){for(let k=0;k<cols.length;k++){c.fillStyle=cols[k];c.beginPath();c.arc(x,y,Math.max(0.5,r*(1-k/cols.length)-(k?3*u:0)),0,7);c.fill()}}}}};
  D.terrazzo={nombre:'Terrazzo',cat:'patrones',draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);const k=ak(W,H,u);
    for(let i=0;i<7000*k;i++){c.fillStyle=dark(P.bg,0.25,rnd(0.15,0.35));c.fillRect(rnd(0,W),rnd(0,H),rnd(1,3)*u+0.3,rnd(1,3)*u+0.3)}
    const cols=[P.c1,P.c2,P.c3,P.acc,lightH(P.c2,0.3)];
    for(let i=0;i<(400+o.dens*900)*k;i++){const x=rnd(0,W),y=rnd(0,H);const s=(Math.pow(R(),2.2)*70+8)*u*o.esc;const n=ri(5,8);c.fillStyle=pick(cols);c.beginPath();const a0=rnd(0,7),sq=rnd(0.6,1);
      for(let j=0;j<n;j++){const a=a0+j/n*Math.PI*2+rnd(-0.3,0.3);const rr=s*rnd(0.5,1);const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr*sq;j?c.lineTo(px,py):c.moveTo(px,py)}c.closePath();c.fill()}}};
  D.memphis={nombre:'Memphis 80s',cat:'patrones',draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);const cols=[P.c1,P.c2,P.c3,lightH(P.c3,0.2),P.acc];const DK=P.acc;
    for(let i=0;i<260*ak(W,H,u);i++){c.fillStyle=alpha(pick(cols),0.5);c.beginPath();c.arc(rnd(0,W),rnd(0,H),rnd(3,6)*u,0,7);c.fill()}
    const pts=place(Math.round((40+o.dens*60)*ak(W,H,u)),W,H,50*u*o.esc,110*u*o.esc,1.1);
    for(const [x,y,r] of pts){const col=pick(cols.slice(0,4));c.save();c.translate(x,y);c.rotate(rnd(0,7));c.fillStyle=col;c.strokeStyle=col;c.lineWidth=14*u;c.lineCap='round';c.lineJoin='round';
      c.shadowColor=DK;c.shadowOffsetX=7*u;c.shadowOffsetY=7*u;c.beginPath();const k=ri(0,7);
      if(k===0){for(let t=0;t<=1.001;t+=0.02){const px=-r+2*r*t,py=Math.sin(t*Math.PI*4)*r*0.3;t?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()}
      else if(k===1){c.moveTo(0,-r*0.8);c.lineTo(r*0.8,r*0.6);c.lineTo(-r*0.8,r*0.6);c.closePath();c.stroke()}
      else if(k===2){c.arc(0,0,r*0.7,0,7);c.fill()}
      else if(k===3){c.shadowColor='transparent';c.fillStyle=DK;for(let a=0;a<4;a++)for(let b=0;b<4;b++){c.moveTo(-r*0.6+a*r*0.4+7*u,-r*0.6+b*r*0.4);c.arc(-r*0.6+a*r*0.4,-r*0.6+b*r*0.4,7*u,0,7)}c.fill()}
      else if(k===4){for(let z=0;z<=6;z++){const px=-r+z*r/3,py=(z%2?0.25:-0.25)*r;z?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()}
      else if(k===5){c.arc(0,0,r*0.75,0,Math.PI);c.closePath();c.fill()}
      else if(k===6){c.lineWidth=18*u;c.arc(0,0,r*0.6,0,7);c.stroke()}
      else{c.fillRect(-r*0.5,-r*0.5,r,r)}c.restore()}}};
  D.halftone={nombre:'Puntos halftone',cat:'patrones',draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);const sp=30*u*o.esc;const pal=ramp([P.c1,P.c2,P.c3,P.acc]);const sc=900*u;
    for(let j=0,y=0;y<H+sp;j++,y+=sp*0.866){for(let x=(j%2)*sp/2;x<W+sp;x+=sp){const v=0.5+0.5*Math.sin(x/sc*3.6+y/sc*2.2+3*fbm(x/sc,y/sc,3));const r=(sp/2)*Math.pow(v,1.3)*(0.6+0.4*o.dens)*1.3;if(r<0.5)continue;
      c.fillStyle=rgb(pal(y/H*0.8+v*0.2));c.beginPath();c.arc(x,y,Math.min(r,sp*0.48),0,7);c.fill()}}}};
  D.bauhaus={nombre:'Bauhaus',cat:'patrones',draw(c,W,H,P,o){
    const cols=[P.bg,P.c1,P.c2,P.c3,P.acc,lightH(P.c1,0.4)];const cs=Math.min(W,H)/(4/o.esc);const nx=Math.ceil(W/cs),ny=Math.ceil(H/cs);
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=i*cs,y=j*cs;const bg=pick(cols);let fg=pick(cols);while(fg===bg)fg=pick(cols);
      c.fillStyle=bg;c.fillRect(x,y,cs+1,cs+1);c.fillStyle=fg;c.strokeStyle=fg;c.save();c.translate(x+cs/2,y+cs/2);c.rotate(ri(0,3)*Math.PI/2);c.beginPath();const h=cs/2;const k=ri(0,6);
      if(k===0){c.arc(0,0,h*0.8,0,7);c.fill()}else if(k===1){c.moveTo(-h,-h);c.arc(-h,-h,cs,0,Math.PI/2);c.closePath();c.fill()}
      else if(k===2){c.arc(0,h,h,Math.PI,0);c.fill()}else if(k===3){c.moveTo(-h,-h);c.lineTo(h,-h);c.lineTo(-h,h);c.fill()}
      else if(k===4){c.lineWidth=cs*0.12;c.arc(0,0,h*0.62,0,7);c.stroke();c.beginPath();c.arc(0,0,h*0.22,0,7);c.fill()}
      else if(k===5){for(let s=0;s<4;s++)c.fillRect(-h,-h+s*cs/4,cs,cs/8)}
      else{c.arc(-h,0,h,-Math.PI/2,Math.PI/2);c.fill();c.beginPath();c.arc(h,0,h*0.5,Math.PI/2,Math.PI*1.5);c.fill()}c.restore()}}};

  // ===== Formas =====
  D.arcos={nombre:'Arcoíris boho',cat:'formas',draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);
    const nd=Math.round(15+o.dens*60);for(let i=0;i<nd;i++){c.globalAlpha=rnd(0.5,1);c.fillStyle=pick([P.c1,P.c2,P.c3,P.acc]);c.beginPath();c.arc(rnd(0,W),rnd(0,H*0.55),rnd(4,10)*u,0,7);c.fill()}c.globalAlpha=1;
    const sx=W*0.74,sy=H*0.3,sr=110*u*o.esc;c.fillStyle=P.c2;c.beginPath();c.arc(sx,sy,sr,0,7);c.fill();
    c.strokeStyle=P.c2;c.lineWidth=9*u;c.lineCap='round';for(let a=0;a<12;a++){const an=a*Math.PI/6;c.beginPath();c.moveTo(sx+Math.cos(an)*sr*1.3,sy+Math.sin(an)*sr*1.3);c.lineTo(sx+Math.cos(an)*sr*1.7,sy+Math.sin(an)*sr*1.7);c.stroke()}
    const arch=(cx,cy,R0,bw,cols,legs)=>{const shape=r=>{c.beginPath();c.moveTo(cx-r,cy+legs);c.lineTo(cx-r,cy);c.arc(cx,cy,r,Math.PI,2*Math.PI);c.lineTo(cx+r,cy+legs);c.closePath();c.fill()};
      cols.forEach((col,k)=>{c.fillStyle=col;shape(R0-k*bw)});c.fillStyle=P.bg;shape(R0-cols.length*bw)};
    const R0=Math.min(W*0.47,H*0.36,560*u*o.esc);arch(W/2,H*0.7,R0,R0/7,[P.acc,P.c3,P.c2,P.c1,light(P.c1,0.5)],H);
    arch(W*0.24,H*0.45,150*u*o.esc,30*u*o.esc,[P.c3,P.c2,P.c1],0);}};
  D.organico={nombre:'Formas orgánicas',cat:'formas',draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);const k=Math.max(1,Math.sqrt(ak(W,H,u)));
    const blob=(x,y,r,col)=>{const n=70;const s=rnd(0,100);c.fillStyle=col;c.beginPath();for(let j=0;j<=n;j++){const a=j/n*Math.PI*2;const rr=r*(1+0.38*noise(Math.cos(a)*0.9+s,Math.sin(a)*0.9+s));const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;j?c.lineTo(px,py):c.moveTo(px,py)}c.closePath();c.fill()};
    const n=Math.round((6+o.dens*10)*k);const cols=[P.c1,P.c2,P.c3,P.c1,P.c2];
    for(let i=0;i<n;i++)blob(rnd(-0.1,1.1)*W,rnd(-0.05,1.05)*H,rnd(130,320)*u*o.esc,cols[i%cols.length]);
    for(let i=0;i<Math.round((3+o.dens*6)*k);i++)leaf(c,rnd(0,W),rnd(0,H),rnd(150,280)*u*o.esc,rnd(0,7),pick([P.acc,P.c3]),P.bg);
    c.strokeStyle=P.acc;c.lineWidth=7*u;c.lineCap='round';
    for(let i=0;i<Math.round((2+o.dens*4)*k);i++){const x0=rnd(0,W),y0=rnd(0,H),len=rnd(200,380)*u*o.esc,ang=rnd(0,7);c.beginPath();
      for(let t=0;t<=1.0001;t+=0.02){const w=Math.sin(t*Math.PI*3)*28*u;const px=x0+Math.cos(ang)*len*t-Math.sin(ang)*w,py=y0+Math.sin(ang)*len*t+Math.cos(ang)*w;t?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()}
    for(let i=0;i<Math.round((10+o.dens*25)*k);i++){c.fillStyle=pick([P.acc,P.c3,P.c2]);c.beginPath();c.arc(rnd(0,W),rnd(0,H),rnd(6,14)*u,0,7);c.fill()}}};
  D.minimal={nombre:'Arco y sol',cat:'formas',draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);
    const aw=Math.min(W*0.66,H*0.42)*o.esc,ax=(W-aw)/2,at=H*0.5-aw*0.85,ab=Math.min(H*0.9,at+aw*1.85),acx=W/2,acy=at+aw/2;
    const arch=pad=>{c.beginPath();c.moveTo(ax-pad,ab+pad);c.lineTo(ax-pad,acy);c.arc(acx,acy,aw/2+pad,Math.PI,2*Math.PI);c.lineTo(ax+aw+pad,ab+pad);c.closePath()};
    arch(0);c.fillStyle=P.c1;c.fill();c.save();arch(0);c.clip();
    c.fillStyle=P.c2;c.beginPath();c.arc(acx+aw*0.14,acy+aw*0.05,aw*0.2,0,7);c.fill();
    c.fillStyle=P.c3;c.beginPath();c.ellipse(ax+aw*0.2,ab,aw*0.6,aw*0.42,0,0,7);c.fill();
    c.fillStyle=dark(P.c3,0.15);c.beginPath();c.ellipse(ax+aw*0.95,ab+aw*0.05,aw*0.55,aw*0.36,0,0,7);c.fill();c.restore();
    c.strokeStyle=P.acc;c.lineWidth=3*u;arch(26*u);c.stroke();
    const nd=Math.round(6+o.dens*20);for(let i=0;i<nd;i++){c.fillStyle=pick([P.c2,P.c3,P.acc]);sparkle(c,rnd(0.06,0.94)*W,rnd(0.04,0.3)*H,rnd(8,18)*u);c.fill()}}};
  D.anillos={nombre:'Anillos',cat:'formas',draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);const cx=0.5*W,cy=0.56*H;const w=(50+55*(1-o.dens))*u*o.esc;const cols=[P.c1,light(P.c1,0.45),P.c2,light(P.c2,0.4)];
    const max=Math.ceil(Math.hypot(W,H)/w)+1;for(let k=max;k>=1;k--){c.fillStyle=cols[k%cols.length];c.beginPath();c.arc(cx,cy,k*w,0,7);c.fill();c.strokeStyle='rgba(255,255,255,0.5)';c.lineWidth=2*u;c.stroke()}}};
  D.ondas70={nombre:'Ondas 70s',cat:'formas',draw(c,W,H,P,o){
    const u=o.u;const cols=[P.acc,P.c3,P.c2,P.c1];fill(c,W,H,P.bg);
    const set=(cx,cy,w,max)=>{for(let k=max;k>=1;k--){c.fillStyle=cols[k%cols.length];c.beginPath();c.arc(cx,cy,k*w,0,7);c.fill();c.strokeStyle=P.bg;c.lineWidth=8*u;c.stroke()}};
    const w=(55+40*(1-o.dens))*u*o.esc;set(W*0.05,H*0.92,w,Math.ceil(Math.hypot(W,H)/w));
    c.fillStyle=P.bg;c.beginPath();c.arc(W*0.78,H*0.3,330*u*o.esc,0,7);c.fill();set(W*0.78,H*0.3,55*u*o.esc,5);}};
  D.groovy={nombre:'Groovy',cat:'formas',draw(c,W,H,P,o){
    const u=o.u;const cols=[P.bg,P.c1,P.c2,P.c3,P.acc];const band=(70+50*(1-o.dens))*u*o.esc;const n=Math.ceil(H/band)+6;const st=Math.max(1,6*u);
    for(let i=-4;i<=n;i++){const y0=i*band;c.fillStyle=cols[((i%5)+5)%5];c.beginPath();c.moveTo(0,H+10);
      for(let x=0;x<=W+st;x+=st)c.lineTo(x,y0+130*u*Math.sin(x/(1160*u)*2*Math.PI*0.9+i*0.18)+45*u*Math.sin(x/(1290*u)*Math.PI*3.1+i*0.07));c.lineTo(W,H+10);c.fill()}}};
  D.lowpoly={nombre:'Low poly',cat:'formas',draw(c,W,H,P,o){
    const u=o.u;const s=130*u*o.esc;const nx=Math.ceil(W/s)+2,ny=Math.ceil(H/s)+2;const Pt=[];
    for(let j=0;j<ny;j++){Pt[j]=[];for(let i=0;i<nx;i++)Pt[j][i]=[(i-0.5)*s+rnd(-0.38,0.38)*s,(j-0.5)*s+rnd(-0.38,0.38)*s]}
    const pal=ramp([P.acc,P.c3,P.c2,P.c1,P.bg]);
    const tri=(a,b,d)=>{const cx=(a[0]+b[0]+d[0])/3,cy=(a[1]+b[1]+d[1])/3;const t=(cy/H)*0.82+(cx/W)*0.18+noise(cx/(600*u),cy/(600*u))*0.07;const col=pal(1-t);const l=rnd(-14,14);
      c.fillStyle=rgb([col[0]+l,col[1]+l,col[2]+l]);c.strokeStyle=c.fillStyle;c.lineWidth=1;poly(c,[a,b,d]);c.fill();c.stroke()};
    for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const a=Pt[j][i],b=Pt[j][i+1],cc=Pt[j+1][i+1],d=Pt[j+1][i];if(R()<0.5){tri(a,b,cc);tri(a,cc,d)}else{tri(a,b,d);tri(b,cc,d)}}}};
  D.vitral={nombre:'Vitral',cat:'formas',draw(c,W,H,P,o){
    const u=o.u;const g=(200+160*(1-o.dens))*u*o.esc;const gx=Math.ceil(W/g)+2,gy=Math.ceil(H/g)+2;const sx=new Float32Array(gx*gy),sy=new Float32Array(gx*gy),ci=new Uint8Array(gx*gy);
    for(let j=0;j<gy;j++)for(let i=0;i<gx;i++){const k=j*gx+i;sx[k]=(i-1+rnd(0.1,0.9))*g;sy[k]=(j-1+rnd(0.1,0.9))*g;ci[k]=ri(0,4)}
    const cols=[P.c1,P.c2,P.c3,P.acc,lightH(P.c2,0.35)].map(hex);const lead=hex(deepH(P,0.6));const bw=Math.max(1.2,8*u);
    const img=c.createImageData(W,H);const d=img.data;
    for(let y=0;y<H;y++){const cy=Math.floor(y/g)+1;for(let x=0;x<W;x++){const cx=Math.floor(x/g)+1;let b1=1e18,b2=1e18,k1=0;
      for(let j=cy-1;j<=cy+1;j++)for(let i=cx-1;i<=cx+1;i++){if(i<0||j<0||i>=gx||j>=gy)continue;const k=j*gx+i;const dx=x-sx[k],dy=y-sy[k];const q=dx*dx+dy*dy;if(q<b1){b2=b1;b1=q;k1=k}else if(q<b2)b2=q}
      const d1=Math.sqrt(b1),e=Math.sqrt(b2)-d1;const p=(y*W+x)*4;
      if(e<bw){d[p]=lead[0];d[p+1]=lead[1];d[p+2]=lead[2]}else{const col=cols[ci[k1]];const sh=(1.15-Math.min(0.4,d1/(g*1.4)))*(e<bw*2?0.88:1);d[p]=col[0]*sh;d[p+1]=col[1]*sh;d[p+2]=col[2]*sh}d[p+3]=255}}
    c.putImageData(img,0,0);const rg=c.createRadialGradient(W*0.5,H*0.2,10,W*0.5,H*0.4,Math.hypot(W,H)*0.6);rg.addColorStop(0,'rgba(255,245,220,0.2)');rg.addColorStop(1,'rgba(0,0,0,0.25)');c.fillStyle=rg;c.fillRect(0,0,W,H);}};
  D.topografico={nombre:'Topográfico',cat:'formas',draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);const st=Math.max(2,7*u);const gw=Math.ceil(W/st)+2,gh=Math.ceil(H/st)+2;const v=new Float32Array(gw*gh);const sc=950*u*o.esc;
    for(let j=0;j<gh;j++)for(let i=0;i<gw;i++)v[j*gw+i]=fbm(i*st/sc,j*st/sc,5)*0.5+0.5;
    const levels=Math.round(20+o.dens*24);c.lineCap='round';
    for(let L=0;L<levels;L++){const th=0.12+0.76*L/levels;c.beginPath();
      for(let j=0;j<gh-1;j++)for(let i=0;i<gw-1;i++){const a=v[j*gw+i],b=v[j*gw+i+1],cc=v[(j+1)*gw+i+1],dd=v[(j+1)*gw+i];
        const idx=(a>th?8:0)|(b>th?4:0)|(cc>th?2:0)|(dd>th?1:0);if(idx===0||idx===15)continue;const x=i*st,y=j*st;
        const T=[x+st*(th-a)/(b-a),y],Rr=[x+st,y+st*(th-b)/(cc-b)],B=[x+st*(th-dd)/(cc-dd),y+st],Lf=[x,y+st*(th-a)/(dd-a)];const seg=(p,q)=>{c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1])};
        switch(idx){case 1:case 14:seg(Lf,B);break;case 2:case 13:seg(B,Rr);break;case 3:case 12:seg(Lf,Rr);break;case 4:case 11:seg(T,Rr);break;case 5:seg(Lf,T);seg(B,Rr);break;case 6:case 9:seg(T,B);break;case 7:case 8:seg(Lf,T);break;case 10:seg(T,Rr);seg(Lf,B);break}}
      const major=L%5===0;c.strokeStyle=major?P.acc:alpha(P.c3,0.55);c.lineWidth=(major?3:1.6)*Math.max(0.5,u);c.stroke()}}};
  D.flujo={nombre:'Líneas de flujo',cat:'formas',draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,P.bg);const pal=ramp([P.c1,P.c2,P.c3,P.acc]);c.lineCap='round';const n=Math.round((2000+o.dens*4000)*ak(W,H,u));const sc=750*u*o.esc;const st=6*u;
    for(let i=0;i<n;i++){let x=rnd(-50,W+50)*1,y=rnd(-50,H+50);const col=pal(y/H*0.8+rnd(0,0.2));c.strokeStyle=rgb(col,isDark(P.bg)?0.45:0.3);c.lineWidth=1.5*u*rnd(0.5,1.5)+0.2;c.beginPath();c.moveTo(x,y);
      for(let s=0;s<80;s++){const a=fbm(x/sc,y/sc,3)*Math.PI*3;x+=Math.cos(a)*st;y+=Math.sin(a)*st;c.lineTo(x,y)}c.stroke()}}};
  D.artdeco={nombre:'Art déco',cat:'formas',draw(c,W,H,P,o){
    const u=o.u;const BG=isDark(P.bg)?P.bg:deepH(P,0.35);fill(c,W,H,BG);
    const gold=c.createLinearGradient(0,0,W,H);[lightH(P.c1,0.45),P.c2,P.c3,lightH(P.c2,0.35)].forEach((col,i,a)=>gold.addColorStop(i/(a.length-1),col));
    const r=105*u*o.esc;for(let j=-1;j<H/(r*0.5)+2;j++){const y=j*r*0.5;const of=(j%2)?r:0;for(let x=-r*2+of;x<W+r*2;x+=r*2){
      c.globalAlpha=1;c.fillStyle=BG;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.globalAlpha=0.22;c.strokeStyle=gold;c.lineWidth=2*u;c.stroke();c.beginPath();c.arc(x,y,r*0.55,Math.PI,2*Math.PI);c.stroke();
      for(let a=1;a<12;a++){const an=Math.PI+a*Math.PI/12;c.beginPath();c.moveTo(x+Math.cos(an)*r*0.55,y+Math.sin(an)*r*0.55);c.lineTo(x+Math.cos(an)*r,y+Math.sin(an)*r);c.stroke()}}}
    c.globalAlpha=1;const cx=W/2,cy=H*0.74,R0=Math.min(W*0.43,H*0.3);
    c.fillStyle=BG;c.beginPath();c.moveTo(cx-R0-30*u,H);c.lineTo(cx-R0-30*u,cy);c.arc(cx,cy,R0+30*u,Math.PI,2*Math.PI);c.lineTo(cx+R0+30*u,H);c.fill();
    c.strokeStyle=gold;c.fillStyle=gold;
    for(let k=0;k<6;k++){const rr=R0-k*R0*0.065;c.lineWidth=(k===0?6:3)*u;c.beginPath();c.moveTo(cx-rr,H);c.lineTo(cx-rr,cy);c.arc(cx,cy,rr,Math.PI,2*Math.PI);c.lineTo(cx+rr,H);c.stroke()}
    c.lineWidth=3*u;for(let a=1;a<24;a++){const an=Math.PI+a*Math.PI/24;c.beginPath();c.moveTo(cx+Math.cos(an)*R0*0.25,cy+Math.sin(an)*R0*0.25);c.lineTo(cx+Math.cos(an)*R0*(a%2?0.54:0.62),cy+Math.sin(an)*R0*(a%2?0.54:0.62));c.stroke()}
    c.beginPath();c.arc(cx,cy,R0*0.2,Math.PI,2*Math.PI);c.closePath();c.fill();
    for(let k=-5;k<=5;k++){c.lineWidth=(k%2?2:4)*u;c.beginPath();c.moveTo(cx+k*R0*0.06,cy+40*u);c.lineTo(cx+k*R0*0.06,H);c.stroke()}
    c.lineWidth=4*u;c.strokeRect(48*u,48*u,W-96*u,H-96*u);c.lineWidth=1.5*u;c.strokeRect(68*u,68*u,W-136*u,H-136*u);}};

  // ===== Paisajes =====
  D.montanas={nombre:'Montañas al atardecer',cat:'paisajes',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[[0,darkH(P.c3,0.45)],[0.25,P.c3],[0.42,P.c2],[0.52,P.c1],[0.62,lightH(P.bg,0.3)]]);
    c.save();c.shadowColor=light(P.bg,0.5,0.9);c.shadowBlur=120*u;c.fillStyle=lightH(P.bg,0.6);c.beginPath();c.arc(W*0.5,H*0.53,170*u*o.esc,0,7);c.fill();c.restore();
    const cols=ramp([P.c1,P.c2,P.c3,darkH(P.c3,0.3),darkH(P.c3,0.55),darkH(P.c3,0.72)]);const n=Math.round(4+o.dens*4);
    for(let i=0;i<n;i++){const t=i/(n-1);const base=H*(0.56+0.36*i/(n-1));fillRidge(c,W,H,ridge(W,base,(190-12*i)*u,(0.0011+0.0004*i)/u,i*17+3,5,Math.max(1,4*u)),rgb(cols(t)));
      const g=c.createLinearGradient(0,base-150*u,0,base+260*u);g.addColorStop(0,light(P.bg,0.4,0));g.addColorStop(1,light(P.bg,0.4,0.22*(1-t)));c.fillStyle=g;c.fillRect(0,base-150*u,W,410*u)}}};
  D.dunas={nombre:'Dunas',cat:'paisajes',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[[0,lightH(P.bg,0.3)],[0.3,P.c1],[0.45,P.c2]]);
    c.save();c.shadowColor=light(P.bg,0.6,0.9);c.shadowBlur=80*u;c.fillStyle=lightH(P.bg,0.7);c.beginPath();c.arc(W*0.7,H*0.25,110*u*o.esc,0,7);c.fill();c.restore();
    const lt=ramp([P.c1,P.c2,P.c3,darkH(P.c3,0.2),darkH(P.c3,0.4),darkH(P.c3,0.55),darkH(P.c3,0.7)]);const st=Math.max(1,5*u);
    for(let i=0;i<7;i++){const t=i/6;const base=H*(0.38+0.085*i);const ph=rnd(0,7),fr=rnd(0.6,1.3)*Math.max(1,W/H),amp=rnd(80,160)*u;
      const pts=[];for(let x=-10;x<=W+10;x+=st)pts.push([x,base+amp*Math.sin(x/W*Math.PI*fr+ph)+40*u*fbm(x*0.002/u,i*7,3)]);
      const col=lt(t);const g=c.createLinearGradient(0,0,W,0);const f=i%2;g.addColorStop(f?0:1,rgb(col));g.addColorStop(f?1:0,rgb(col.map(v=>v*0.72)));
      c.beginPath();c.moveTo(-10,H);pts.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(W+10,H);c.closePath();c.fillStyle=g;c.fill();
      c.strokeStyle=light(P.bg,0.5,0.35);c.lineWidth=3*u;c.beginPath();pts.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}}};
  D.bosque={nombre:'Bosque en la niebla',cat:'paisajes',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[[0,lightH(P.bg,0.5)],[0.5,P.c1],[1,P.c2]]);
    c.save();c.fillStyle=light(P.bg,0.7,0.85);c.shadowColor=light(P.bg,0.7,0.8);c.shadowBlur=60*u;c.beginPath();c.arc(W*0.5,H*0.28,130*u*o.esc,0,7);c.fill();c.restore();
    const pine=(x,y,w,h)=>{const tiers=7;const Q=[];for(let k=1;k<=tiers;k++){const f=k/tiers;const ty=y-h+h*0.9*f;const tw=w/2*f;Q.push([x+tw,ty]);if(k<tiers)Q.push([x+tw*0.55,ty])}
      c.beginPath();c.moveTo(x,y-h);Q.forEach(p=>c.lineTo(p[0],p[1]));for(let k=Q.length-1;k>=0;k--)c.lineTo(2*x-Q[k][0],Q[k][1]);c.closePath();c.fill();c.fillRect(x-w*0.04,y-h*0.12,w*0.08,h*0.14)};
    const cols=ramp([P.c1,P.c2,P.c3,darkH(P.c3,0.25),darkH(P.c3,0.45),darkH(P.c3,0.62),darkH(P.c3,0.78)]);const fog=hex(lightH(P.bg,0.3));
    for(let i=0;i<7;i++){const t=i/6;const base=H*(0.45+0.075*i);c.fillStyle=rgb(cols(t));const gy=x=>base+30*u*fbm(x*0.003/u,i*5,3);
      c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+8*u;x+=Math.max(1,8*u))c.lineTo(x,gy(x));c.lineTo(W,H);c.fill();
      const sc=(0.5+t*1.2)*u*o.esc;let x=rnd(-40,20)*u;while(x<W+40*u){const h=rnd(180,380)*sc;const w=h*rnd(0.32,0.42)*(0.6+0.8*(1-o.dens));pine(x,gy(x)+10*u,w,h);x+=w*rnd(0.35,0.8)}
      const g=c.createLinearGradient(0,base-200*sc,0,base+150*u);g.addColorStop(0,rgb(fog,0));g.addColorStop(1,rgb(fog,0.35*(1-t)+0.05));c.fillStyle=g;c.fillRect(0,base-400*u,W,550*u)}}};
  D.aurora={nombre:'Aurora boreal',cat:'paisajes',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[deepH(P,0.6),deepH(P,0.35),darkH(P.c3,0.55)]);
    stars(c,W,H,Math.round(700*ak(W,H,u)),0,H*0.75,1.8*u+0.4);
    const [oc,x]=off(W,H);x.globalCompositeOperation='lighter';const cl=[P.c1,P.c2,lightH(P.c3,0.3)].map(hex);
    const bands=[{y:0.30,amp:260,h:900,c:cl[0],f:0.0012,s:3},{y:0.42,amp:200,h:700,c:cl[1],f:0.0016,s:11},{y:0.22,amp:180,h:650,c:cl[2],f:0.001,s:23}];const st=Math.max(1,2*u);
    for(const b of bands){for(let px=0;px<W;px+=st){const xx=px/u;const yb=H*b.y+b.amp*u*fbm(xx*b.f,b.s,3);const inten=Math.max(0,0.5+0.8*fbm(xx*0.004,b.s+5,3));const hh=b.h*u*(0.6+0.6*Math.max(0,fbm(xx*0.002,b.s+9,2)+0.5))*(0.7+o.esc*0.3);
      const g=x.createLinearGradient(0,yb-hh,0,yb);g.addColorStop(0,rgb(b.c,0));g.addColorStop(0.7,rgb(b.c,0.07*inten));g.addColorStop(0.97,rgb(b.c,0.22*inten));g.addColorStop(1,rgb(b.c,0));x.fillStyle=g;x.fillRect(px,yb-hh,st,hh)}}
    c.save();c.globalCompositeOperation='lighter';c.filter=`blur(${Math.max(1,5*u)}px)`;c.drawImage(oc,0,0);c.filter=`blur(${Math.max(1,40*u)}px)`;c.drawImage(oc,0,0);c.restore();
    fillRidge(c,W,H,ridge(W,H*0.72,260*u,0.0015/u,40,5,Math.max(1,4*u)),deepH(P,0.45));fillRidge(c,W,H,ridge(W,H*0.83,180*u,0.002/u,60,5,Math.max(1,4*u)),deepH(P,0.72));}};
  D.ciudad={nombre:'Ciudad al anochecer',cat:'paisajes',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[[0,deepH(P,0.5)],[0.35,P.acc],[0.55,P.c3],[0.68,P.c2],[0.76,P.c1]]);stars(c,W,H,Math.round(350*ak(W,H,u)),0,H*0.4,1.5*u+0.4);
    const [mc,m]=off(W,H);m.fillStyle=lightH(P.bg,0.6);m.beginPath();m.arc(W*0.75,H*0.16,75*u,0,7);m.fill();m.globalCompositeOperation='destination-out';m.beginPath();m.arc(W*0.75+32*u,H*0.16-18*u,68*u,0,7);m.fill();
    c.save();c.shadowColor='rgba(255,240,200,0.9)';c.shadowBlur=40*u;c.drawImage(mc,0,0);c.restore();
    const L=[{t0:0.40,t1:0.60,col:mix(hex(P.acc),hex(P.c3),0.35),win:0.12,wa:0.35},{t0:0.50,t1:0.70,col:mix(hex(deepH(P,0.35)),hex(P.c3),0.15),win:0.22,wa:0.6},{t0:0.60,t1:0.84,col:hex(deepH(P,0.65)),win:0.32*(0.5+o.dens),wa:0.9}];
    L.forEach((l,li)=>{let x=rnd(-60,0)*u;while(x<W){const w=rnd(80,200)*u*o.esc;const top=H*rnd(l.t0,l.t1);c.fillStyle=rgb(l.col);c.fillRect(x,top,w,H-top);
      if(R()<0.3)c.fillRect(x+w/2-3*u,top-rnd(40,120)*u,6*u,130*u);
      for(let wy=top+24*u;wy<H;wy+=28*u)for(let wx=x+14*u;wx<x+w-16*u;wx+=20*u){if(R()<l.win){c.fillStyle=`rgba(255,${ri(200,230)},${ri(140,170)},${l.wa*rnd(0.5,1)})`;c.fillRect(wx,wy,9*u,13*u)}}
      x+=w+rnd(-12,6)*u}
      if(li<2){const g=c.createLinearGradient(0,H*l.t0,0,H);g.addColorStop(0,alpha(P.c2,0));g.addColorStop(1,alpha(P.c3,0.3));c.fillStyle=g;c.fillRect(0,H*l.t0,W,H)}});}};
  D.luna={nombre:'Luna',cat:'paisajes',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[P.c2,P.c1,P.bg]);stars(c,W,H,Math.round(260*ak(W,H,u)),0,H*0.6,1.6*u+0.4);
    const cx=W*0.5,cy=H*0.42,r=Math.min(W,H)*0.31*o.esc;
    const gl=c.createRadialGradient(cx,cy,r*0.9,cx,cy,r*2.3);gl.addColorStop(0,'rgba(255,255,255,0.35)');gl.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gl;c.fillRect(0,0,W,H);
    c.save();c.beginPath();c.arc(cx,cy,r,0,7);c.clip();const s=Math.max(1,Math.round(2*u));const w=Math.ceil(2*r/s);const [oc,x]=off(w,w);const img=x.createImageData(w,w);const pal=ramp([P.c2,P.c1,lightH(P.bg,0.5),'#ffffff']);
    for(let yy=0;yy<w;yy++)for(let xx=0;xx<w;xx++){const X=xx*s/u,Y=yy*s/u;const v=fbm(X/260,Y/260,5);const mm=fbm(X/520+10,Y/520,3);const t=0.7+0.3*v-(mm>0.08?0.8*(mm-0.08):0);const col=pal(t);const k=(yy*w+xx)*4;img.data[k]=col[0];img.data[k+1]=col[1];img.data[k+2]=col[2];img.data[k+3]=255}
    x.putImageData(img,0,0);c.drawImage(oc,cx-r,cy-r,2*r,2*r);
    for(let i=0;i<60;i++){const a=rnd(0,7),dd=Math.sqrt(R())*r*0.95;const px=cx+Math.cos(a)*dd,py=cy+Math.sin(a)*dd;const cr=(Math.pow(R(),2.5)*55+6)*r/400;
      const cg=c.createRadialGradient(px+cr*0.2,py+cr*0.2,cr*0.2,px,py,cr);cg.addColorStop(0,dark(P.c3,0.2,0.22));cg.addColorStop(0.8,dark(P.c3,0.2,0.1));cg.addColorStop(1,'rgba(255,255,255,0.3)');c.fillStyle=cg;c.beginPath();c.arc(px,py,cr,0,7);c.fill()}
    const sh=c.createRadialGradient(cx-r*0.35,cy-r*0.3,r*0.2,cx-r*0.1,cy-r*0.1,r*1.35);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(0.7,dark(P.c3,0.3,0.12));sh.addColorStop(1,dark(P.c3,0.3,0.55));c.fillStyle=sh;c.fillRect(cx-r,cy-r,2*r,2*r);c.restore();}};
  D.hojas={nombre:'Selva',cat:'paisajes',draw(c,W,H,P,o){
    const u=o.u;fill(c,W,H,darkH(P.c3,0.6));const G=[darkH(P.c3,0.4),darkH(P.c3,0.2),P.c3,P.c2,P.c1,lightH(P.c1,0.2)];
    const leafv=(x,y,len,wid,ang,col)=>{c.save();c.translate(x,y);c.rotate(ang);c.shadowColor='rgba(0,0,0,0.4)';c.shadowBlur=30*u;c.shadowOffsetY=10*u;c.fillStyle=col;
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(len*0.4,-wid,len,0);c.quadraticCurveTo(len*0.4,wid,0,0);c.fill();c.shadowColor='transparent';
      c.strokeStyle=light(col,0.3,0.7);c.lineWidth=Math.max(1,wid*0.04);c.beginPath();c.moveTo(0,0);c.lineTo(len*0.97,0);c.stroke();c.lineWidth=Math.max(0.6,wid*0.02);
      for(let k=1;k<9;k++){const t=k/9;const px=len*t;const w=wid*Math.sin(Math.PI*Math.pow(t,0.8))*0.4;c.beginPath();c.moveTo(px,0);c.quadraticCurveTo(px+len*0.05,-w*0.5,px+len*0.1,-w);c.moveTo(px,0);c.quadraticCurveTo(px+len*0.05,w*0.5,px+len*0.1,w);c.stroke()}c.restore()};
    const n=Math.round((90+o.dens*120)*ak(W,H,u));for(let i=0;i<n;i++){const len=rnd(300,650)*u*o.esc;leafv(rnd(-100,W+100),rnd(-100,H+100),len,len*rnd(0.22,0.32),rnd(0,7),pick(G))}}};

  // ===== Noche y espacio =====
  D.brillos={nombre:'Brillos',cat:'noche',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[P.c1,P.bg,P.c2]);
    const [oc,x]=off(W,H);for(let i=0;i<6;i++){x.fillStyle=pick([P.c2,P.c3,P.bg]);x.globalAlpha=0.5;x.beginPath();x.arc(rnd(0,W),rnd(0,H),rnd(200,420)*u,0,7);x.fill()}
    c.filter=`blur(${Math.max(1,140*u)}px)`;c.drawImage(oc,0,0);c.filter='none';
    for(let i=0;i<Math.round(250*(0.4+o.dens)*ak(W,H,u));i++){c.fillStyle=`rgba(255,255,255,${rnd(0.3,0.9)})`;c.beginPath();c.arc(rnd(0,W),rnd(0,H),rnd(1,3)*u,0,7);c.fill()}
    const N=Math.round((18+o.dens*60)*ak(W,H,u));
    for(let i=0;i<N;i++){const s=(Math.pow(R(),2)*55*o.esc+10)*u;const x0=rnd(0,W),y0=rnd(0,H);c.save();c.shadowColor='rgba(255,255,255,0.9)';c.shadowBlur=s*0.8;c.fillStyle=R()<0.75?'#ffffff':light(P.acc,0.2);sparkle(c,x0,y0,s);c.fill();c.restore()}}};
  D.galaxia={nombre:'Galaxia',cat:'noche',draw(c,W,H,P,o){
    const u=o.u;const pal=ramp(['#03010a',darkH(P.c3,0.75),darkH(P.c3,0.4),P.c3,P.c2,lightH(P.c1,0.5)]);const sc=700*u*o.esc;
    field(c,W,H,Math.max(1,Math.round(3*u)),(x,y)=>{const nx=x/sc,ny=y/sc;const qx=fbm(nx,ny,4),qy=fbm(nx+5.2,ny+1.3,4);const v=fbm(nx+2.5*qx,ny+2.5*qy,5);
      const d=((x-W/2)*0.6-(y-H/2)*0.33)/(620*u);const band=Math.exp(-d*d*1.3);let t=(v*0.55+0.55)*band*1.15;t=Math.pow(Math.max(0,t),1.25);return pal(t)});
    stars(c,W,H,Math.round(1600*ak(W,H,u)),0,H,1.4*u+0.4,false);
    for(let i=0;i<45*Math.max(0.3,ak(W,H,u));i++){const x=rnd(0,W),y=rnd(0,H),r=rnd(1.5,3.5)*u;c.save();c.shadowColor='#fff';c.shadowBlur=20*u;c.fillStyle='#fff';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore();
      if(R()<0.4){c.strokeStyle='rgba(255,255,255,0.45)';c.lineWidth=Math.max(0.5,u);c.beginPath();c.moveTo(x-r*9,y);c.lineTo(x+r*9,y);c.moveTo(x,y-r*9);c.lineTo(x,y+r*9);c.stroke()}}}};
  D.planeta={nombre:'Planeta',cat:'noche',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[deepH(P,0.75),darkH(P.c3,0.82)]);stars(c,W,H,Math.round(1100*ak(W,H,u)),0,H,1.5*u+0.4,false);
    const cx=W*0.5,cy=H*0.47,r=Math.min(W,H)*0.28*o.esc,tilt=-0.35;
    const ring=front=>{c.save();c.translate(cx,cy);c.rotate(tilt);const rc=[light(P.c1,0.3,0.55),alpha(P.c2,0.45),light(P.c1,0.5,0.6),alpha(P.c3,0.35),light(P.c2,0.3,0.45)];
      for(let k=0;k<5;k++){const rx=r*(1.35+k*0.13),ry=rx*0.22;c.strokeStyle=rc[k];c.lineWidth=r*0.1;c.beginPath();c.ellipse(0,0,rx,ry,0,front?0:Math.PI,front?Math.PI:2*Math.PI);c.stroke()}c.restore()};
    ring(false);const bands=ramp([P.c1,P.c2,P.c3,lightH(P.c1,0.3),darkH(P.c3,0.2),P.c1,P.c2,P.c1]);
    const w=Math.max(8,Math.round(r));const [pc,p]=off(w,w);const img=p.createImageData(w,w);const ct=Math.cos(tilt),st=Math.sin(tilt);
    for(let y=0;y<w;y++)for(let x=0;x<w;x++){const X=(x/w*2-1),Y=(y/w*2-1);const ry=-X*st+Y*ct;const rx=X*ct+Y*st;const t=ry*0.5+0.5+0.035*fbm(rx*4,ry*14,4);const col=bands(t);const k=(y*w+x)*4;img.data[k]=col[0];img.data[k+1]=col[1];img.data[k+2]=col[2];img.data[k+3]=255}
    p.putImageData(img,0,0);c.save();c.beginPath();c.arc(cx,cy,r,0,7);c.clip();c.drawImage(pc,cx-r,cy-r,2*r,2*r);
    const sh=c.createRadialGradient(cx-r*0.4,cy-r*0.4,r*0.1,cx-r*0.1,cy-r*0.1,r*1.3);sh.addColorStop(0,'rgba(255,255,255,0.15)');sh.addColorStop(0.6,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(5,0,20,0.85)');c.fillStyle=sh;c.fillRect(cx-r,cy-r,2*r,2*r);c.restore();ring(true);}};
  D.neon={nombre:'Tubos de neón',cat:'noche',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[deepH(P,0.72),darkH(P.c3,0.82),deepH(P,0.85)]);const cols=[P.c1,P.c2,P.c3,lightH(P.c1,0.3),lightH(P.c2,0.2)];
    const path=pts=>{c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let k=1;k<pts.length-1;k++)c.quadraticCurveTo(pts[k][0],pts[k][1],(pts[k][0]+pts[k+1][0])/2,(pts[k][1]+pts[k+1][1])/2);c.lineTo(pts[pts.length-1][0],pts[pts.length-1][1])};
    c.globalCompositeOperation='lighter';c.lineCap='round';c.lineJoin='round';const n=Math.round(3+o.dens*4);const vert=H>=W;
    for(let i=0;i<n;i++){const col=cols[i%cols.length];const pts=[];const m=7;for(let k=0;k<m;k++){const t=-0.06+k*1.12/(m-1);pts.push(vert?[rnd(0.06,0.94)*W,t*H+rnd(-0.05,0.05)*H]:[t*W+rnd(-0.05,0.05)*W,rnd(0.06,0.94)*H])}
      path(pts);c.strokeStyle=col;c.globalAlpha=0.14;c.lineWidth=70*u*o.esc;c.filter=`blur(${Math.max(1,30*u)}px)`;c.stroke();c.filter='none';
      c.globalAlpha=1;c.shadowColor=col;c.shadowBlur=35*u;c.lineWidth=12*u*o.esc;c.stroke();c.shadowBlur=0;c.strokeStyle='rgba(255,255,255,0.8)';c.lineWidth=3.5*u*o.esc;c.stroke()}
    c.globalCompositeOperation='source-over';c.globalAlpha=1;}};
  D.retro80={nombre:'Retro 80s',cat:'noche',draw(c,W,H,P,o){
    const u=o.u;const hz=H*0.6,cx=W/2;const g0=c.createLinearGradient(0,0,0,hz);[[0,deepH(P,0.65)],[0.35,darkH(P.c3,0.55)],[0.85,darkH(P.c3,0.15)],[1,P.c3]].forEach(s=>g0.addColorStop(s[0],s[1]));c.fillStyle=g0;c.fillRect(0,0,W,H);
    stars(c,W,H,Math.round(400*ak(W,H,u)),0,hz*0.7,1.5*u+0.4);
    const [sc,s]=off(W,H);const r=Math.min(390*u*o.esc,W*0.4,hz*0.55);const cy=hz-r*0.44;const g=s.createLinearGradient(0,cy-r,0,cy+r);g.addColorStop(0,lightH(P.c1,0.4));g.addColorStop(0.5,P.c2);g.addColorStop(1,P.c3);s.fillStyle=g;s.beginPath();s.arc(cx,cy,r,0,7);s.fill();
    s.globalCompositeOperation='destination-out';for(let i=0;i<10;i++)s.fillRect(0,cy+r*0.03+(i*i*4+i*30)*r/390,W,(5+i*3)*r/390);
    c.save();c.shadowColor=P.c2;c.shadowBlur=100*u;c.drawImage(sc,0,0);c.restore();
    fillRidge(c,W,H,ridge(W,hz-50*u,80*u,0.003/u,7,4,Math.max(1,4*u)),darkH(P.c3,0.7));
    const fg=c.createLinearGradient(0,hz,0,H);fg.addColorStop(0,darkH(P.c3,0.75));fg.addColorStop(1,deepH(P,0.85));c.fillStyle=fg;c.fillRect(0,hz,W,H-hz);
    c.save();c.strokeStyle=P.c2;c.shadowColor=P.c2;c.shadowBlur=18*u;
    for(let i=1;i<=22;i++){const t=i/22;const y=hz+(H-hz)*t*t;c.lineWidth=(1+3*t)*u;c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
    c.lineWidth=2.5*u;const nn=Math.ceil(W/(18*u)/2)+4;for(let i=-nn;i<=nn;i++){c.beginPath();c.moveTo(cx+i*18*u,hz);c.lineTo(cx+i*250*u,H);c.stroke()}c.restore();
    const hg=c.createLinearGradient(0,hz-40*u,0,hz+40*u);hg.addColorStop(0,alpha(P.c2,0));hg.addColorStop(0.5,light(P.c2,0.3,0.9));hg.addColorStop(1,alpha(P.c2,0));c.fillStyle=hg;c.fillRect(0,hz-40*u,W,80*u);}};

  // ===== 3D =====
  D.esferas3d={nombre:'Esferas 3D',cat:'3d',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[P.bg,P.c1,P.c2]);const n=Math.round((7+o.dens*10)*Math.max(0.6,Math.sqrt(ak(W,H,u))));const os=[];
    for(let i=0;i<n;i++)os.push([rnd(0,W),rnd(0,H),(Math.pow(R(),1.5)*240+50)*u*o.esc]);os.sort((a,b)=>a[2]-b[2]);const cols=[P.c1,P.c2,P.c3,lightH(P.c3,0.3),P.acc];
    for(const [x,y,r] of os){softShadow(c,x+r*0.25,y+r*0.35,r*0.95,u,dark(P.c3,0.5,0.25));sphere(c,x,y,r,pick(cols))}}};
  D.cubos3d={nombre:'Cubos 3D',cat:'3d',draw(c,W,H,P,o){
    const u=o.u;const s=72*u*o.esc*(1.4-o.dens*0.6),h=s*Math.sqrt(3)/2;const pal=ramp([P.bg,P.c1,P.c2,P.c3]);fill(c,W,H,P.bg);
    for(let j=-1;j*1.5*s<H+2*s;j++)for(let i=-1;i*2*h<W+2*h;i++){const cx=i*2*h+(j%2?h:0),cy=j*1.5*s;const col=pal(cy/H*0.85+0.12*noise(cx/(500*u),cy/(500*u))+rnd(0,0.08));
      const T=[cx,cy-s],UR=[cx+h,cy-s/2],LR=[cx+h,cy+s/2],B=[cx,cy+s],LL=[cx-h,cy+s/2],UL=[cx-h,cy-s/2],C=[cx,cy];
      c.fillStyle=rgb(mix(col,[255,255,255],0.45));poly(c,[T,UR,C,UL]);c.fill();c.strokeStyle=c.fillStyle;c.stroke();
      c.fillStyle=rgb(col);poly(c,[UL,C,B,LL]);c.fill();c.strokeStyle=c.fillStyle;c.stroke();
      c.fillStyle=rgb(col.map(v=>v*0.78));poly(c,[C,UR,LR,B]);c.fill();c.strokeStyle=c.fillStyle;c.stroke()}}};
  D.cintas3d={nombre:'Cintas 3D',cat:'3d',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[P.bg,lightH(P.c1,0.4),P.bg]);const L=Math.hypot(W,H)/2+200*u;const n=Math.round(3+o.dens*4);const cols=[P.c2,P.c3,P.c1,P.acc,lightH(P.c2,0.2)];
    c.save();c.translate(W/2,H/2);c.rotate(W>H?-0.25:-0.55);const span=Math.hypot(W,H)*0.85;const st=Math.max(1,3*u);
    for(let i=0;i<n;i++){const y0=-span/2+span*(i+0.5)/n+rnd(-60,60)*u;const A=rnd(80,200)*u*o.esc,f=rnd(0.002,0.004)/u/o.esc,ph=rnd(0,7);const T=rnd(80,160)*u*o.esc;const f2=rnd(0.0025,0.006)/u,ph2=rnd(0,7);const col=cols[i%cols.length];
      const top=[],bot=[],sh=[];for(let x=-L;x<=L;x+=st){const yc=y0+A*Math.sin(x*f+ph);const tw=Math.cos(x*f2+ph2);const th=T*(0.18+0.82*Math.abs(tw));top.push([x,yc-th/2]);bot.push([x,yc+th/2]);sh.push(Math.sin(x*f2+ph2))}
      c.save();c.shadowColor=dark(P.c3,0.5,0.3);c.shadowBlur=40*u;c.shadowOffsetY=25*u;c.beginPath();top.forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let k=bot.length-1;k>=0;k--)c.lineTo(bot[k][0],bot[k][1]);c.closePath();c.fillStyle=col;c.fill();c.restore();
      for(let k=0;k<top.length-1;k++){const s=sh[k];c.fillStyle=s>=0?light(col,0.5*s):dark(col,-0.32*s);c.strokeStyle=c.fillStyle;c.lineWidth=0.8;poly(c,[top[k],top[k+1],bot[k+1],bot[k]]);c.fill();c.stroke()}}
    c.restore();}};
  D.formas3d={nombre:'Formas 3D',cat:'3d',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[lightH(P.bg,0.3),P.bg,P.c1]);const cols=[P.c1,P.c2,P.c3,P.acc,lightH(P.c2,0.25)];
    const n=Math.round((6+o.dens*8)*Math.max(0.6,Math.sqrt(ak(W,H,u))));const pts=place(n,W,H,90*u*o.esc,230*u*o.esc,1.05);
    for(const [x,y,r] of pts){const col=pick(cols);const k=ri(0,4);const rot=rnd(0,7);
      if(k===0){softShadow(c,x+r*0.22,y+r*0.32,r*0.82,u,dark(P.c3,0.55,0.25));sphere(c,x,y,r*0.85,col)}
      else if(k===1)tube(c,P,col,r*0.42,p=>{p.arc(x,y,r*0.62,0,Math.PI*2)});
      else if(k===2)tube(c,P,col,r*0.46,p=>{p.arc(x,y,r*0.68,rot,rot+Math.PI)});
      else if(k===3)tube(c,P,col,r*0.55,p=>{p.moveTo(x-Math.cos(rot)*r*0.6,y-Math.sin(rot)*r*0.6);p.lineTo(x+Math.cos(rot)*r*0.6,y+Math.sin(rot)*r*0.6)});
      else tube(c,P,col,r*0.3,p=>{for(let t=0;t<=1.0001;t+=0.04){const xx=x-r+2*r*t,yy=y+Math.sin(t*Math.PI*2.5)*r*0.3;t?p.lineTo(xx,yy):p.moveTo(xx,yy)}})}}};
  D.pliegues3d={nombre:'Papel plegado 3D',cat:'3d',draw(c,W,H,P,o){
    const n=Math.round(6+o.dens*9);const pal=ramp([P.c1,P.c2,P.c3,P.c2,P.c1]);fill(c,W,H,P.bg);
    const mk=()=>{const a=[0];for(let i=0;i<n;i++)a.push(a[a.length-1]+rnd(0.6,1.4));const tot=a[a.length-1];return a.map(v=>-0.2*W+v/tot*1.4*W)};const xt=mk(),xb=mk().map(v=>v+rnd(-0.25,0.25)*W*(H>W?1:0.4));
    for(let i=0;i<n;i++){const col=hexOf(pal(i/(n-1)));const x0=Math.min(xt[i],xb[i]),x1=Math.max(xt[i+1],xb[i+1]);const g=c.createLinearGradient(x0,0,x1,0);
      if(i%2){g.addColorStop(0,dark(col,0.14));g.addColorStop(1,light(col,0.3))}else{g.addColorStop(0,light(col,0.3));g.addColorStop(1,dark(col,0.1))}
      c.fillStyle=g;poly(c,[[xt[i],-2],[xt[i+1],-2],[xb[i+1],H+2],[xb[i],H+2]]);c.fill();
      c.strokeStyle=i%2?light(col,0.5,0.5):dark(col,0.2,0.35);c.lineWidth=Math.max(1,2*o.u);c.beginPath();c.moveTo(xt[i+1],0);c.lineTo(xb[i+1],H);c.stroke()}
    const t=c.createLinearGradient(0,0,0,H);t.addColorStop(0,'rgba(255,255,255,0.18)');t.addColorStop(1,'rgba(0,0,0,0.08)');c.fillStyle=t;c.fillRect(0,0,W,H);}};
  D.burbujas={nombre:'Burbujas de cristal',cat:'3d',draw(c,W,H,P,o){
    const u=o.u;D.degrade.draw(c,W,H,P,{...o,dens:0.5,esc:1});
    const n=Math.round((8+o.dens*14)*Math.max(0.6,Math.sqrt(ak(W,H,u))));const pts=place(n,W,H,40*u*o.esc,240*u*o.esc,0.9);
    for(const [x,y,r] of pts){const g=c.createRadialGradient(x,y,r*0.6,x,y,r);g.addColorStop(0,'rgba(255,255,255,0.03)');g.addColorStop(0.85,'rgba(255,255,255,0.12)');g.addColorStop(1,'rgba(255,255,255,0.38)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();
      if(c.createConicGradient){const cg=c.createConicGradient(rnd(0,7),x,y);[P.c1,'#bfe6ff','#ffffff',P.c2,'#e0c3ff',P.c1].forEach((col,i,a)=>cg.addColorStop(i/(a.length-1),col));c.strokeStyle=cg}else c.strokeStyle='rgba(255,255,255,0.7)';
      c.globalAlpha=0.8;c.lineWidth=Math.max(1,r*0.035);c.stroke();c.globalAlpha=1;
      c.save();c.filter=`blur(${Math.max(0.5,r*0.03)}px)`;c.strokeStyle='rgba(255,255,255,0.85)';c.lineWidth=r*0.07;c.lineCap='round';c.beginPath();c.arc(x,y,r*0.78,Math.PI*1.1,Math.PI*1.45);c.stroke();c.restore();
      c.fillStyle='rgba(255,255,255,0.9)';c.beginPath();c.arc(x-r*0.45,y-r*0.52,r*0.06,0,7);c.fill();
      c.strokeStyle=alpha(P.c3,0.35);c.lineWidth=r*0.05;c.lineCap='round';c.beginPath();c.arc(x,y,r*0.82,Math.PI*0.15,Math.PI*0.55);c.stroke()}}};
  D.arcos3d={nombre:'Arcos 3D',cat:'3d',draw(c,W,H,P,o){
    const u=o.u;vgrad(c,W,H,[lightH(P.bg,0.3),P.bg,P.c1]);const cols=[P.acc,P.c3,P.c2,P.c1,lightH(P.c1,0.5)];
    const R0=Math.min(W*0.44,H*0.3)*o.esc;const cx=W/2,cy=H*0.68;const bw=R0/(6.5-o.dens*1.5);const depth=Math.max(2,R0*0.07);const stp=Math.max(1,2*u);
    const shape=(r,dx,dy)=>{c.beginPath();c.moveTo(cx-r+dx,H+20);c.lineTo(cx-r+dx,cy+dy);c.arc(cx+dx,cy+dy,r,Math.PI,2*Math.PI);c.lineTo(cx+r+dx,H+20);c.closePath();c.fill()};
    const sr=R0*0.3,sx=W/2+R0*0.75,sy=cy-R0*1.25;softShadow(c,sx+sr*0.2,sy+sr*0.4,sr,u,dark(P.c3,0.5,0.22));sphere(c,sx,sy,sr,P.c2);
    c.save();c.shadowColor=dark(P.c3,0.5,0.3);c.shadowBlur=60*u;c.shadowOffsetX=20*u;c.shadowOffsetY=10*u;c.fillStyle=cols[0];shape(R0,0,0);c.restore();
    cols.forEach((col,k)=>{const r=R0-k*bw;if(r<=0)return;c.fillStyle=dark(col,0.28);for(let d=depth;d>0;d-=stp)shape(r,d*0.7,-d*0.5);
      const g=c.createLinearGradient(cx-r,0,cx+r,0);g.addColorStop(0,light(col,0.12));g.addColorStop(1,dark(col,0.06));c.fillStyle=g;shape(r,0,0)});
    const ri_=R0-cols.length*bw;if(ri_>0){c.fillStyle=dark(P.bg,0.1);shape(ri_,0,0);const g=c.createLinearGradient(0,cy-ri_,0,H);g.addColorStop(0,lightH(P.bg,0.2));g.addColorStop(1,P.bg);c.fillStyle=g;shape(ri_-depth*0.6,depth*0.4,depth*0.3)}}};

  // ---------- efectos (se aplican sobre cualquier diseño; k = intensidad 0..1) ----------
  const ak2=(W,H,o)=>W*H/(o.u*o.u)/3.6e6;
  const copy=c=>{const [t,x]=off(c.canvas.width,c.canvas.height);x.drawImage(c.canvas,0,0);return t};
  const E={};
  E.desenfoque={nombre:'Desenfoque',apply(c,W,H,P,o,k){const t=copy(c);c.save();c.filter=`blur(${Math.max(1,30*o.u*k)}px)`;c.drawImage(t,0,0);c.restore()}};
  E.esmerilado={nombre:'Vidrio esmerilado',apply(c,W,H,P,o,k){const t=copy(c);c.save();c.filter=`blur(${Math.max(1,40*o.u*k)}px)`;c.drawImage(t,0,0);c.restore();c.fillStyle=`rgba(255,255,255,${0.16*k})`;c.fillRect(0,0,W,H)}};
  E.acanalado={nombre:'Vidrio acanalado',apply(c,W,H,P,o,k){const t=copy(c);const s=Math.max(4,64*o.u);const m=1+0.6*k;
    for(let x=0;x<W;x+=s){c.drawImage(t,Math.max(0,x+s/2-s/(2*m)),0,s/m,H,x,0,s,H);const g=c.createLinearGradient(x,0,x+s,0);g.addColorStop(0,`rgba(255,255,255,${0.22*k})`);g.addColorStop(0.45,'rgba(255,255,255,0)');g.addColorStop(0.85,`rgba(0,0,0,${0.08*k})`);g.addColorStop(1,`rgba(0,0,0,${0.2*k})`);c.fillStyle=g;c.fillRect(x,0,s,H)}}};
  E.holo={nombre:'Holográfico',apply(c,W,H,P,o,k){c.save();c.globalCompositeOperation='soft-light';const g=c.createLinearGradient(0,0,W,H);['#ff9ad5','#9ad0ff','#b5ffd9','#fff3a3','#d7a8ff','#ff9ad5'].forEach((col,i,a)=>g.addColorStop(i/(a.length-1),col));c.globalAlpha=Math.min(1,0.95*k+0.1);c.fillStyle=g;c.fillRect(0,0,W,H);c.restore()}};
  E.luz={nombre:'Luz suave',apply(c,W,H,P,o,k){const g=c.createRadialGradient(W*0.25,H*0.08,0,W*0.25,H*0.08,Math.hypot(W,H)*0.75);g.addColorStop(0,`rgba(255,255,255,${0.55*k})`);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}};
  E.reflejo={nombre:'Reflejo de luz',apply(c,W,H,P,o,k){c.save();c.globalCompositeOperation='screen';const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0.25,'rgba(255,255,255,0)');g.addColorStop(0.42,`rgba(255,255,255,${0.4*k})`);g.addColorStop(0.5,`rgba(255,255,255,${0.12*k})`);g.addColorStop(0.58,`rgba(255,255,255,${0.32*k})`);g.addColorStop(0.75,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,W,H);c.restore()}};
  E.luces={nombre:'Luces bokeh',apply(c,W,H,P,o,k){const [t,x]=off(W,H);x.globalCompositeOperation='lighter';const n=Math.round(30*Math.sqrt(ak2(W,H,o)));
    for(let i=0;i<n;i++){const px=rnd(0,W),py=rnd(0,H),r=rnd(30,140)*o.u;const g=x.createRadialGradient(px,py,0,px,py,r);const a=rnd(0.1,0.28)*k;g.addColorStop(0,`rgba(255,255,255,${a*0.5})`);g.addColorStop(0.85,`rgba(255,255,255,${a})`);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill()}
    c.save();c.globalCompositeOperation='screen';c.filter=`blur(${Math.max(0.5,4*o.u)}px)`;c.drawImage(t,0,0);c.restore()}};
  E.ondas={nombre:'Ondas de agua',apply(c,W,H,P,o,k){const cx=W*rnd(0.25,0.75),cy=H*rnd(0.35,0.65);const D_=Math.hypot(W,H);c.save();c.lineWidth=Math.max(1,6*o.u);for(let r=40*o.u;r<D_;r+=70*o.u){c.strokeStyle=`rgba(255,255,255,${0.2*k*Math.max(0.15,1-r/D_)})`;c.beginPath();c.arc(cx,cy,r,0,7);c.stroke()}c.restore()}};
  E.puntos={nombre:'Puntitos',apply(c,W,H,P,o,k){const sp=24*o.u;const r=Math.max(0.5,2.4*o.u);c.fillStyle=`rgba(255,255,255,${0.38*k})`;c.beginPath();for(let j=0,y=sp/2;y<H;j++,y+=sp)for(let x=(j%2)*sp/2;x<W;x+=sp){c.moveTo(x+r,y);c.arc(x,y,r,0,7)}c.fill()}};
  E.lineas={nombre:'Rayado fino',apply(c,W,H,P,o,k){c.save();c.strokeStyle=`rgba(255,255,255,${0.2*k})`;c.lineWidth=Math.max(0.5,2*o.u);const sp=16*o.u;c.beginPath();for(let x=-H;x<W;x+=sp){c.moveTo(x,0);c.lineTo(x+H,H)}c.stroke();c.restore()}};
  E.lino={nombre:'Textura de lino',apply(c,W,H,P,o,k){const n=Math.round(9000*ak2(W,H,o));c.save();c.lineWidth=Math.max(0.5,1.2*o.u);
    for(let i=0;i<n;i++){const x=rnd(0,W),y=rnd(0,H),L=rnd(10,40)*o.u;c.strokeStyle=R()<0.5?`rgba(255,255,255,${0.14*k})`:`rgba(0,0,0,${0.08*k})`;c.beginPath();c.moveTo(x,y);R()<0.5?c.lineTo(x+L,y):c.lineTo(x,y+L);c.stroke()}c.restore()}};
  E.destellos={nombre:'Destellos',apply(c,W,H,P,o,k){const n=Math.round((10+30*k)*Math.sqrt(ak2(W,H,o)));for(let i=0;i<n;i++){const s=(Math.pow(R(),2)*45+8)*o.u;c.save();c.shadowColor='rgba(255,255,255,0.9)';c.shadowBlur=s;c.fillStyle=`rgba(255,255,255,${0.6+0.4*k})`;sparkle(c,rnd(0,W),rnd(0,H),s);c.fill();c.restore()}}};
  E.vineta={nombre:'Viñeta',apply(c,W,H,P,o,k){const g=c.createRadialGradient(W/2,H/2,Math.min(W,H)*0.35,W/2,H/2,Math.hypot(W,H)*0.62);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${0.6*k})`);c.fillStyle=g;c.fillRect(0,0,W,H)}};
  E.cristal={nombre:'Panel de cristal',apply(c,W,H,P,o,k){const m=Math.min(W,H);const pw=Math.min(W*0.8,m*0.8),ph=Math.min(H*0.44,pw*1.15);const x0=(W-pw)/2,y0=H*0.57-ph/2;const r=m*0.07;const t=copy(c);
    c.save();c.shadowColor='rgba(0,0,0,0.18)';c.shadowBlur=50*o.u;c.shadowOffsetY=20*o.u;rr(c,x0,y0,pw,ph,r);c.fillStyle='rgba(255,255,255,0.01)';c.fill();c.restore();
    c.save();rr(c,x0,y0,pw,ph,r);c.clip();c.filter=`blur(${Math.max(1,36*o.u)}px)`;c.drawImage(t,0,0);c.filter='none';c.fillStyle=`rgba(255,255,255,${0.12+0.2*k})`;c.fillRect(x0,y0,pw,ph);
    const g=c.createLinearGradient(x0,y0,x0+pw,y0+ph);g.addColorStop(0,'rgba(255,255,255,0.25)');g.addColorStop(0.5,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(x0,y0,pw,ph);c.restore();
    c.save();c.strokeStyle='rgba(255,255,255,0.6)';c.lineWidth=Math.max(1,3*o.u);rr(c,x0,y0,pw,ph,r);c.stroke();c.restore()}};
  E.marco={nombre:'Marco fino',apply(c,W,H,P,o,k){const m=Math.min(W,H)*0.05;c.save();c.strokeStyle=`rgba(255,255,255,${0.4+0.5*k})`;c.lineWidth=Math.max(1,4*o.u);rr(c,m,m,W-2*m,H-2*m,Math.min(W,H)*0.06);c.stroke();c.restore()}};
  function applyFx(c,W,H,P,o,list,k){Object.keys(E).forEach(key=>{if(!list.includes(key))return;c.save();E[key].apply(c,W,H,P,o,k);c.restore();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.filter='none';c.shadowColor='transparent'})}

  const CATS={solidos:'Colores sólidos',suaves:'Suaves',patrones:'Patrones',formas:'Formas',paisajes:'Paisajes',noche:'Noche y espacio','3d':'3D'};
  return {D,E,applyFx,CATS,seed,grain,hex,mix,rgb,light,dark,alpha,lightH,darkH,lum,isDark,hashStr};
})();
