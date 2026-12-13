'use strict';
/* ================= PETA (latar) — semi 3D =================
   Tanah digambar sebagai SVG di bidang datar yang kemudian dimiringkan kamera (lihat mesin.js).
   Kesan tinggi: bukit = peta ketinggian dengan gradasi warna + bayangan (terrain()); rumah/pohon/tenda = ekstrusi ke atas + bayangan.
   Cahaya datang dari barat laut (kiri atas), bayangan jatuh ke tenggara.
   Bangunan penting (Ka'bah, Masjid Nabawi, benteng) = kotak 3D CSS sungguhan (PROPS).
   ARAH: di semua peta atas = UTARA, kanan = timur (lihat #kompas). Uhud di utara Madinah; kiblat Madinah ke selatan (bawah).
   Koordinat dunia 1600x1000; gambar diperluas ke -800..2400 x -700..1500 agar tepi miring tetap tertutup. */

const VB={x:-800,y:-700,w:3200,h:2200};
const SCN_TILT={makkah:36,peta:28,madinah:34,nabawi:30,mimpi:0,jalan:34,uhud:32,hijaz:28,badr:32,lembah:34,habasyah:32,lahan:32,khandaq:32,usai:32,galian:34,rumah:32,benteng:34,perkemahan:32,khaibar:32,utara:28,puing:34,mimpis:0,mutah:32,syam:26,fath:34,kabah:34,dalam:34,marr:34,marrs:34,laut:34,jalanfath:28}; /* derajat kemiringan kamera per adegan */
const SCN_BG={makkah:'#c8b48a',peta:'#dcc796',madinah:'#c2b07c',nabawi:'#c2b07c',mimpi:'#0b0e1f',jalan:'#c7b37f',uhud:'#bead7d',hijaz:'#dcc796',badr:'#c9b584',lembah:'#c7b37f',habasyah:'#a9a163',lahan:'#c5b482',khandaq:'#c5b482',usai:'#c5b482',galian:'#c9b583',rumah:'#c5b482',benteng:'#c5b482',perkemahan:'#c9b584',khaibar:'#c5b482',utara:'#dcc796',puing:'#c5b482',mimpis:'#0b0e1f',mutah:'#c6b27c',syam:'#dcc796',fath:'#c8b48a',kabah:'#c8b48a',dalam:'#3a3024',marr:'#c7b37f',marrs:'#c7b37f',laut:'#5f8a9b',jalanfath:'#dcc796'};
const SCN_NAME={makkah:'Makkah',peta:'Jazirah Arab',madinah:'Madinah',nabawi:'Masjid Nabawi',mimpi:'Mimpi Rasulullah ﷺ',jalan:'Jalan menuju Uhud',uhud:'Medan Uhud',hijaz:'Hijaz',badr:'Medan Badr',lembah:'Di perjalanan',habasyah:'Habasyah',lahan:'Utara Madinah',khandaq:'Medan Khandaq',usai:'Medan Khandaq',galian:'Parit (khandaq)',rumah:'Rumah Jabir',benteng:'Benteng',perkemahan:'Perkemahan musuh',khaibar:'Medan Khaibar',utara:'Hijaz utara',puing:'Reruntuhan',mimpis:'Mimpi Shafiyyah',mutah:"Medan Mu'tah",syam:'Hijaz dan Syam',fath:'Makkah',kabah:"Halaman Ka'bah",dalam:"Di dalam Ka'bah",marr:'Marr azh-Zhahran',marrs:'Marr azh-Zhahran',laut:'Di laut',jalanfath:'Hijaz'};

/* ---------- helper warna & bentuk ---------- */
function shade(hex,k){const n=parseInt(hex.slice(1),16);const f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k))));
  return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
const NOISE=(()=>{const c=document.createElement('canvas');c.width=640;c.height=440;const g=c.getContext('2d');const r=rng(7);
  for(let i=0;i<110;i++){const x=r()*640,y=r()*440,rad=12+r()*60;const gr=g.createRadialGradient(x,y,0,x,y,rad);const d=r()<.55;
    gr.addColorStop(0,d?'rgba(70,45,15,.13)':'rgba(255,246,220,.12)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-rad,y-rad,rad*2,rad*2)}
  for(let i=0;i<22000;i++){g.fillStyle=`rgba(${r()<.5?'55,35,10':'255,250,235'},${(r()*.16).toFixed(3)})`;g.fillRect(r()*640,r()*440,1,1)}
  return c.toDataURL()})();
const noise=`<image href="${NOISE}" x="${VB.x}" y="${VB.y}" width="${VB.w}" height="${VB.h}" preserveAspectRatio="none"/>`;
const base=c=>`<rect x="${VB.x}" y="${VB.y}" width="${VB.w}" height="${VB.h}" fill="${c}"/>`;
const lab=(t,x,y,c='')=>`<text class="ml ${c}" x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
function blobs(r,col,x0,y0,x1,y1,n,rad,op=.35){let s='';for(let i=0;i<n;i++)s+=`<ellipse cx="${f1(x0+r()*(x1-x0))}" cy="${f1(y0+r()*(y1-y0))}" rx="${f1(rad*(.5+r()))}" ry="${f1(rad*(.3+r()*.6))}" fill="${col}" opacity="${op}" filter="url(#blur8)"/>`;return s}

/* ---------- gunung & bukit: peta ketinggian ----------
   Tiap bentuk {d|e, col, rad, amp, up, freq, seed, rough}:
     d    path SVG kaki gunung, atau e=[cx,cy,rx,ry] elips
     rad  lebar lereng dari kaki ke ketinggian penuh (px dunia)
     amp  ketajaman bayangan lereng · up  seberapa jauh puncak "naik" di layar (px dunia)
   Ketinggian = jarak dari tepi x derau punggungan; warnanya GRADASI (kaki gelap -> puncak terang),
   ditambah terang/gelap lereng menurut arah cahaya dari barat laut. Hasilnya satu gambar, jadi ringan. */
/* bidang [x,y,w,h] & TQ (px dunia per piksel): kecilkan TQ untuk bukit kecil supaya tepinya halus */
function vnoise(seed){const P=new Float32Array(65536);const r=rng(seed);for(let i=0;i<65536;i++)P[i]=r();
  return (x,y)=>{const xi=Math.floor(x),yi=Math.floor(y);let fx=x-xi,fy=y-yi;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);
    const a=P[(xi&255)|((yi&255)<<8)],b=P[((xi+1)&255)|((yi&255)<<8)],c=P[(xi&255)|(((yi+1)&255)<<8)],d=P[((xi+1)&255)|(((yi+1)&255)<<8)];
    return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy}}
function boxblur(src,w,h,R){let a=src,b=new Float32Array(w*h);
  for(let p=0;p<3;p++){
    for(let y=0;y<h;y++){let s=0,o=y*w;for(let x=-R;x<=R;x++)s+=a[o+Math.min(w-1,Math.max(0,x))];
      for(let x=0;x<w;x++){b[o+x]=s/(2*R+1);s+=a[o+Math.min(w-1,x+R+1)]-a[o+Math.max(0,x-R)]}}
    const c=new Float32Array(w*h);
    for(let x=0;x<w;x++){let s=0;for(let y=-R;y<=R;y++)s+=b[Math.min(h-1,Math.max(0,y))*w+x];
      for(let y=0;y<h;y++){c[y*w+x]=s/(2*R+1);s+=b[Math.min(h-1,y+R+1)*w+x]-b[Math.max(0,y-R)*w+x]}}
    a=c}
  return a}
const rgbOf=h=>{const n=parseInt(h.slice(1),16);return [n>>16,n>>8&255,n&255]};
function knoll(o){const [x,y,a,b]=o.e,m=(o.up||40)+30;return terrain([o],{x:x-a-m,y:y-b-m,w:2*a+2*m,h:2*b+2*m},1)}
function terrain(shapes,VB_=VB,TQ=3){const VB=VB_;const w=Math.round(VB.w/TQ),h=Math.round(VB.h/TQ);const cv=document.createElement('canvas');cv.width=w;cv.height=h;const g=cv.getContext('2d');
  const out=g.createImageData(w,h),D=out.data;
  const put=(i,r,gg,b,a)=>{const j=i*4,A=D[j+3]/255,N=a+A*(1-a);if(N<=0)return;D[j]=(r*a+D[j]*A*(1-a))/N;D[j+1]=(gg*a+D[j+1]*A*(1-a))/N;D[j+2]=(b*a+D[j+2]*A*(1-a))/N;D[j+3]=N*255};
  for(const o of shapes){const {col,rad=70,amp=58,up=40,freq=.011,seed=1,rough=.6}=o;
    const m=document.createElement('canvas');m.width=w;m.height=h;const q=m.getContext('2d',{willReadFrequently:true});q.setTransform(1/TQ,0,0,1/TQ,-VB.x/TQ,-VB.y/TQ);q.fillStyle='#fff';
    if(o.d)q.fill(new Path2D(o.d));else{q.beginPath();q.ellipse(o.e[0],o.e[1],o.e[2],o.e[3],0,0,7);q.fill()}
    const md=q.getImageData(0,0,w,h).data;const M=new Float32Array(w*h);for(let i=0;i<M.length;i++)M[i]=md[i*4+3]/255;
    const E=boxblur(M,w,h,Math.max(2,Math.round(rad/TQ/2))),H=new Float32Array(w*h),V=vnoise(seed);
    for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){const e=(E[i]-.4)/.6;if(e<=0)continue;
      let X=(x*TQ+VB.x+900)*freq,Y=(y*TQ+VB.y+800)*freq,a=.52,n=0;for(let k=0;k<5;k++){const v=1-Math.abs(2*V(X,Y)-1);n+=a*v*v;X=X*2.07+17;Y=Y*2.07+9;a*=.5}
      H[i]=Math.pow(Math.min(1,e),.85)*(1-rough+rough*1.45*n)}
    /* bayangan jatuh ke tenggara */
    const sx=Math.round(up*.55/TQ),sy=Math.round(up*.4/TQ);
    for(let y=sy;y<h;y++)for(let x=sx;x<w;x++){const v=H[(y-sy)*w+x-sx];if(v>.02)put(y*w+x,30,18,5,Math.min(.42,v*1.3))}
    const c0=rgbOf(col),A=amp/(2*TQ),U=up/TQ;
    const lo=c0.map(v=>v*.6),hi=c0.map(v=>v+(255-v)*.5);
    for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,v=H[i];if(v<=0)continue;
      const nx=-(H[i+1]-H[i-1])*A,ny=-(H[i+w]-H[i-w])*A,L=Math.max(0,(-.5*nx-.55*ny+.67)/Math.hypot(nx,ny,1)/.67);
      const t=Math.min(1,v*1.15),k=Math.min(1.22,.6+.4*L);
      const R=(t<.5?lo[0]+(c0[0]-lo[0])*t*2:c0[0]+(hi[0]-c0[0])*(t*2-1))*k,G=(t<.5?lo[1]+(c0[1]-lo[1])*t*2:c0[1]+(hi[1]-c0[1])*(t*2-1))*k,B=(t<.5?lo[2]+(c0[2]-lo[2])*t*2:c0[2]+(hi[2]-c0[2])*(t*2-1))*k;
      const al=Math.min(1,v*6);const y0=Math.round(y-v*U),y1=Math.max(y0,Math.round(y+1-H[i+w]*U)-1);
      for(let yy=Math.max(0,y0);yy<=y1&&yy<h;yy++){const j=yy*w+x;if(al>=1){const p=j*4;D[p]=Math.min(255,R);D[p+1]=Math.min(255,G);D[p+2]=Math.min(255,B);D[p+3]=255}else put(j,Math.min(255,R),Math.min(255,G),Math.min(255,B),al)}}}
  g.putImageData(out,0,0);
  return `<image href="${cv.toDataURL()}" x="${VB.x}" y="${VB.y}" width="${VB.w}" height="${VB.h}" preserveAspectRatio="none"/>`}

/* benda berdiri digambar urut dari jauh (atas) ke dekat (bawah) */
function standing(items){return items.sort((a,b)=>a.y-b.y).map(i=>i.s).join('')}
function house(x,y,w,d,H,col,r){const k=(r()-.5)*.22;
  return {y:y+d,s:`<path d="M${f1(x+w)},${f1(y)} l${f1(H*.8)},${f1(H*.5)} v${f1(d)} h${f1(-w)} l${f1(-H*.8)},${f1(-H*.5)}Z" fill="rgba(25,15,5,.32)"/>`+
    `<rect x="${f1(x)}" y="${f1(y+d-H)}" width="${f1(w)}" height="${f1(H)}" fill="${shade(col,-.4+k)}"/>`+
    `<rect x="${f1(x)}" y="${f1(y-H)}" width="${f1(w)}" height="${f1(d)}" fill="${shade(col,.16+k)}" stroke="rgba(40,22,5,.5)" stroke-width=".7"/>`}}
const hitAvoid=(o,x,y)=>o.avoid&&o.avoid.some(a=>a.length===4?(x>a[0]&&x<a[2]&&y>a[1]&&y<a[3]):Math.hypot(x-a[0],y-a[1])<a[2]);
/* perkampungan: rumah kecil tersebar (rad = sebaran), tidak saling menempel */
function houses(r,cx,cy,rad,n,o={}){const out=[],P=[];const k=o.k||1;for(let i=0;i<n*3&&P.length<n;i++){const x=cx+gauss(r)*rad*1.25,y=cy+gauss(r)*rad;
  if(hitAvoid(o,x,y)||P.some(p=>Math.abs(p[0]-x)<14*k&&Math.abs(p[1]-y)<13*k))continue;P.push([x,y]);
  const w=(7+r()*7)*k,d=(6+r()*5)*k,H=(4+r()*5)*k;out.push(house(x-w/2,y-d/2,w,d,H,o.col||'#8d7a5c',r))}return out}
function palm(x,y,r,s=1){const H=(26+r()*16)*s,lean=(r()-.5)*10;const tx=x+lean,ty=y-H;
  return {y,s:`<ellipse cx="${f1(x+H*.7)}" cy="${f1(y+H*.35)}" rx="${f1(13*s)}" ry="${f1(6*s)}" fill="rgba(20,30,5,.28)"/><path d="M${f1(x)},${f1(y)} L${f1(x+H*.7)},${f1(y+H*.35)}" stroke="rgba(20,30,5,.22)" stroke-width="${f1(2.5*s)}"/>`+
    `<path d="M${f1(x)},${f1(y)} Q${f1(x+lean*.2)},${f1(y-H*.5)} ${f1(tx)},${f1(ty)}" stroke="#6b4a22" stroke-width="${f1(3*s)}" fill="none" stroke-linecap="round"/>`+
    `<use href="#palm" transform="translate(${f1(tx)} ${f1(ty)}) rotate(${f1(r()*360)}) scale(${(s*(.9+r()*.35)).toFixed(2)})"/>`}}
function bush(x,y,r,s=1){s*=.8+r()*.5;return {y,s:`<ellipse cx="${f1(x+9*s)}" cy="${f1(y+5*s)}" rx="${f1(13*s)}" ry="${f1(6*s)}" fill="rgba(20,30,5,.3)"/><use href="#bush" transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})"/>`}}
function tent(x,y,r,s=1){return {y,s:`<use href="#tent3" transform="translate(${f1(x)} ${f1(y)}) scale(${(s*(1+r()*.3)).toFixed(2)})"/>`}}
function peak(x,y,s=1,col='#a88a5c'){const h=22*s,w=17*s;
  return {y,s:`<path d="M${f1(x-w)},${f1(y)} L${f1(x)},${f1(y-h)} L${f1(x+w*1.6)},${f1(y+h*.25)}Z" fill="rgba(30,20,5,.25)"/><path d="M${f1(x-w)},${f1(y)} L${f1(x)},${f1(y-h)} L${f1(x)},${f1(y+3*s)}Z" fill="${shade(col,.18)}"/><path d="M${f1(x)},${f1(y-h)} L${f1(x+w)},${f1(y)} L${f1(x)},${f1(y+3*s)}Z" fill="${shade(col,-.3)}"/>`}}
function scatterIn(r,fn,x0,y0,x1,y1,n,o={}){const out=[];for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0);
  if(hitAvoid(o,x,y))continue;out.push(fn(x,y,r,o.s||1))}return out}

/* ---------- latar Perang Khandaq ----------
   Utara = Uhud; parit membentang dari harrah timur (Ratij) lewat Dzubab ke harrah barat (Bani 'Ubaid).
   Muslimin di antara parit dan Gunung Sal' (membelakangi Sal'); Quraisy di Rumah (barat laut), Ghathafan di Dzanab Naqma (samping Uhud); Bani Quraizhah di tenggara. */
const PARIT='M110,645 C230,595 330,540 440,490 S680,395 860,385 S1160,400 1290,445 S1430,500 1530,535';
function medanKhandaq(parit,musuh){const r=rng(71);let s=base('#c8b685');
  s+=blobs(r,'#a99467',-500,-400,2100,900,80,90,.28)+blobs(r,'#8ea455',-100,690,1700,1400,90,80,.34);
  for(let i=0;i<46;i++){const x=400+r()*920,t=Math.abs(x-860)/520;s+=`<ellipse cx="${f1(x)}" cy="${f1(450+t*t*95+r()*80)}" rx="${f1(70+r()*60)}" ry="${f1(20+r()*16)}" fill="#e9dfc0" opacity=".17"/>`}
  const qanah='M2400,250 C1900,300 1650,320 1450,250 S1000,95 720,75 S330,0 130,-70 S-300,-280 -800,-360',aqiq='M-800,260 C-400,170 -160,60 130,-70';
  for(const w of [qanah,aqiq])s+=`<path d="${w}" stroke="#a08d64" stroke-width="54" fill="none" opacity=".45" filter="url(#blur8)"/><path d="${w}" stroke="#dccfa9" stroke-width="32" fill="none" opacity=".8" filter="url(#blur3)"/>`;
  const buthhan='M640,1500 C660,1200 560,1060 570,930 S600,780 520,700 S400,600 350,560';
  s+=`<path d="${buthhan}" stroke="#a08d64" stroke-width="30" fill="none" opacity=".45" filter="url(#blur8)"/><path d="${buthhan}" stroke="#ded2ac" stroke-width="18" fill="none" opacity=".9" filter="url(#blur3)"/><path d="${buthhan}" stroke="#7fb0bf" stroke-width="5" fill="none" opacity=".85"/>`;
  s+=terrain([
    {d:'M-800,330 L-60,300 L40,430 L90,620 L20,800 L70,1010 L10,1200 L60,1500 L-800,1500Z',col:'#57504a',rad:60,amp:60,up:16,freq:.03,rough:.5,seed:5},
    {d:'M2400,360 L1690,370 L1580,470 L1540,620 L1620,820 L1560,1030 L1640,1500 L2400,1500Z',col:'#57504a',rad:60,amp:60,up:16,freq:.03,rough:.5,seed:6},
    {d:'M560,-700 H2400 V70 L1980,110 L1720,70 L1500,60 L1300,20 L1120,-30 L960,-20 L800,-75 L690,-160 L600,-330Z',col:'#a06a48',rad:90,up:84,seed:11}]);
  if(parit){ /* parit: tanggul tanah galian di sisi selatan, dinding utara terkena cahaya, dasar gelap */
    s+=`<g fill="none" stroke-linecap="round"><path d="${PARIT}" transform="translate(0 17)" stroke="#8f7848" stroke-width="20" opacity=".55" filter="url(#blur3)"/><path d="${PARIT}" transform="translate(0 13)" stroke="#dcc896" stroke-width="14"/><path d="${PARIT}" transform="translate(0 15)" stroke="#b79d68" stroke-width="6" stroke-dasharray="11 15 22 9"/><path d="${PARIT}" stroke="#a78a57" stroke-width="21"/><path d="${PARIT}" transform="translate(0 1)" stroke="#6d5230" stroke-width="18"/><path d="${PARIT}" transform="translate(0 5)" stroke="#21150a" stroke-width="10"/></g>`}
  s+=knoll({e:[930,456,36,17],col:'#a58c60',rad:22,up:14,seed:16,amp:24,freq:.012,rough:.3});
  s+=knoll({e:[800,645,165,58],col:'#97835f',rad:46,up:46,seed:14,amp:38,freq:.011,rough:.42});
  s+=knoll({e:[215,690,58,30],col:'#97835f',rad:32,up:20,seed:19,amp:30,freq:.012,rough:.35});
  s+=`<path d="M1000,800 C1030,700 1060,600 1010,500 M1042,860 C1150,870 1260,900 1500,930 M955,870 C800,880 700,860 640,870" stroke="#e6dab4" stroke-width="6" fill="none" opacity=".6"/>`;
  const av=[[1000,855,78],[1110,800,36],[1330,600,50],[1390,945,90],[800,650,190],[930,456,50],[560,700,70],[575,900,36],[560,800,46]],st=[];
  [[760,860,90,46],[1180,900,74,36],[880,990,120,48],[1230,740,62,30],[420,830,70,30],[690,1020,80,28],[1120,1050,90,30],[1230,560,44,18],[330,980,70,24],[1440,760,46,16]].forEach(c=>st.push(...houses(r,c[0],c[1],c[2],c[3],{col:'#957b5a',avoid:av})));
  for(let i=0;i<46;i++){const cx=90+r()*1450,cy=740+r()*420;if(hitAvoid({avoid:av},cx,cy))continue;
    s+=`<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="62" ry="40" fill="#7f9a48" opacity=".34" filter="url(#blur8)"/>`;
    for(let j=0;j<9;j++){const x=cx+gauss(r)*85,y=cy+gauss(r)*48;if(y>705&&!hitAvoid({avoid:av},x,y))st.push(palm(x,y,r,.5))}}
  st.push(...scatterIn(r,bush,-500,60,2000,360,130,{s:.34}),...scatterIn(r,tent,610,548,700,574,musuh||parit?9:0,{s:.42}),...scatterIn(r,tent,900,548,990,574,musuh||parit?9:0,{s:.42}));
  if(musuh)st.push(...scatterIn(r,tent,200,90,650,205,90,{s:.42}),...scatterIn(r,tent,930,130,1380,205,62,{s:.42}));
  s+=standing(st);
  return s+noise+lab('GUNUNG UHUD',1180,-70,'big')+lab("Gunung Sal'",800,722,'s')+lab('Dzubab',930,486,'s')+lab('Rumah',300,62,'s')+lab('Zaghabah',130,-105,'s')+lab('al-Juruf',20,255,'s')+lab('Dzanab Naqma',1330,110,'s')+lab('Masjid Nabawi',1000,922,'s')+lab("Benteng Bani Haritsah",1340,650,'s')+lab("Benteng Fari'",1118,838,'s')+lab('Bani Quraizhah',1390,1008,'s')+lab('Buthhan',505,930,'s')+lab("Bani 'Ubaid",225,740,'s')+lab('Harrah',-10,700)+lab('Harrah',1612,740)}

/* parit dari dekat, sedang digali: di kanan (timur) baru ditandai tali */
function latarGalian(){const r=rng(77);let s=base('#cbb987');
  s+=blobs(r,'#a99467',-500,-400,2100,1400,90,80,.28);
  s+=terrain([{d:'M-800,-700 H2400 V-170 L1900,-130 L1500,-190 L1100,-140 L700,-195 L300,-150 L-100,-200 L-800,-150Z',col:'#a06a48',rad:110,up:84,seed:21},
    {d:'M-800,1500 V930 L-200,960 L200,925 L600,960 L1000,930 L1500,965 L2400,930 V1500Z',col:'#97835f',rad:80,up:50,seed:24}]);
  const N=[],S=[];for(let x=-820;x<=1060;x+=26){N.push([x,428+(r()-.5)*9]);S.push([x,588+(r()-.5)*9])}
  for(let a=12;a<86;a+=12){const t=a*Math.PI/180;N.push([1062+92*Math.sin(t),508-80*Math.cos(t)+(r()-.5)*5]);S.push([1062+92*Math.sin(t),508+80*Math.cos(t)+(r()-.5)*5])}
  const L=p=>p.map(q=>f1(q[0])+','+f1(q[1])).join(' L'),E='1154,508';
  s+=`<defs><linearGradient id="gdN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8935a"/><stop offset=".45" stop-color="#8a6637"/><stop offset="1" stop-color="#57391a"/></linearGradient><linearGradient id="gdL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#59401f"/><stop offset=".55" stop-color="#8c6d41"/><stop offset="1" stop-color="#6b4d29"/></linearGradient></defs>`;
  [64,48,34,22].forEach(w=>s+=`<path d="M${L(S)} L${E}" transform="translate(0 14)" stroke="#8f7848" stroke-width="${w}" fill="none" opacity=".13" stroke-linejoin="round"/>`);
  s+=`<path d="M${L(N)} L${E} L${L([...S].reverse())}Z" fill="url(#gdL)"/>`;
  s+=`<path d="M${L(N)} L${E} L${L([...N].reverse().map(q=>{const k=q[0]>1062?Math.sqrt(Math.max(0,1-((q[0]-1062)/92)**2)):1;return [q[0]-(1-k)*26,q[1]+50*k]}))}Z" fill="url(#gdN)"/>`;
  for(let i=0;i<150;i++){const x=-700+r()*1750,y=434+r()*40;s+=`<path d="M${f1(x)},${f1(y)} l${f1(4+r()*12)},${f1((r()-.5)*4)}" stroke="${r()<.5?'#4c3315':'#d0ab70'}" stroke-width="1.6" opacity=".55"/>`}
  for(let i=0;i<240;i++)s+=`<ellipse cx="${f1(-700+r()*1780)}" cy="${f1(484+r()*96)}" rx="${f1(1+r()*3.4)}" ry="${f1(.8+r()*1.8)}" fill="${r()<.5?'#4f371a':'#b39363'}" opacity=".6"/>`;
  s+=`<path d="M${L(S)} L${E}" stroke="#e3cf9b" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M${L(N)} L${E}" stroke="#ead9aa" stroke-width="3.5" fill="none" stroke-linejoin="round"/>`;
  s+='<path d="M1160,440 L2400,470 M1170,592 L2400,620" stroke="#f1e6c4" stroke-width="3" stroke-dasharray="12 7"/>';
  for(let i=0;i<14;i++){const x=1180+i*90;[441+i*2.2,593+i*2.1].forEach(y=>s+=`<path d="M${x},${f1(y)} v-15" stroke="#5a4025" stroke-width="4"/>`)}
  /* tanah galian: hamparan gembur yang menggunduk di tepi selatan */
  for(const [a,b] of [[-560,385],[955,1120]]){const w=b-a,m=(a+b)/2,tb=x=>Math.sqrt(Math.max(.04,1-Math.pow(Math.abs(x-m)/(w/2),6))),n=Math.round(w*1.5);
    for(let i=0;i<w/16;i++){const x=a+r()*w;s+=`<ellipse cx="${f1(x+6)}" cy="${f1(664+r()*6)}" rx="${f1(34*tb(x))}" ry="${f1(9*tb(x))}" fill="#6b5128" opacity=".16"/>`}
    for(let k=0;k<3;k++)for(let i=0;i<n/3;i++){const x=a+r()*w,t=tb(x),v=r();s+=`<ellipse cx="${f1(x)}" cy="${f1(664-v*(20+k*6)*t)}" rx="${f1((4+r()*9)*t)}" ry="${f1((2.4+r()*4)*t)}" fill="${v<.35?(r()<.5?'#a3824d':'#b08f58'):v<.7?(r()<.5?'#c5a56c':'#bb9a61'):(r()<.5?'#dcc28c':'#d2b67e')}" opacity=".9"/>`}}
  const st=[...scatterIn(r,bush,-500,-60,2100,390,90,{s:.75}),...scatterIn(r,tent,1180,800,1560,900,8,{s:1.5}),...scatterIn(r,bush,-300,740,1900,920,36,{s:.75,avoid:[[480,690,1120,960]]})];
  return s+standing(st)+noise+lab("↓ Gunung Sal'",330,872,'s')+lab('belum digali',1400,530,'s')}

/* kampung dari dekat: rumah besar dan kurma di sekeliling, bagian tengah kosong */
function kampung(r,kosong){let s=base('#c5b482');
  s+=blobs(r,'#8ea455',-300,-200,1900,1300,70,90,.3)+blobs(r,'#a99467',-400,-300,2000,1400,60,80,.3);
  const st=[];[[200,180,80,26],[180,560,70,22],[260,880,90,24],[560,20,100,20],[1030,30,100,22],[1430,230,80,24],[1430,620,80,24],[1330,930,90,22],[-120,400,80,20],[1720,460,80,20]].forEach(c=>st.push(...houses(r,c[0],c[1],c[2]*1.25,c[3],{col:'#957b5a',k:3,avoid:[kosong,[700,600,900,1500]]})));
  for(let i=0;i<70;i++){const x=-150+r()*1900,y=-80+r()*1180;if(x>kosong[0]&&x<kosong[2]&&y>kosong[1]&&y<kosong[3])continue;if(Math.abs(x-800)<70&&y>500)continue;st.push(palm(x,y,r,1.25))}
  return [s,st]}
function latarRumah(){const r=rng(83);let [s,st]=kampung(r,[480,170,1150,930]);
  s+='<path d="M800,700 C805,820 790,1000 800,1500" stroke="#e6dab4" stroke-width="34" fill="none" opacity=".75" filter="url(#blur3)"/><rect x="592" y="352" width="416" height="338" fill="#dccb9f"/>';
  for(let i=0;i<500;i++)s+=`<circle cx="${f1(596+r()*408)}" cy="${f1(370+r()*316)}" r="${f1(.6+r()*1.4)}" fill="${r()<.5?'#b5a274':'#f1e6c8'}" opacity=".7"/>`;
  return s+standing(st)+noise}
function latarBenteng(){const r=rng(87);let [s,st]=kampung(r,[430,130,1180,900]);
  s+='<path d="M800,425 C805,620 780,900 800,1500 M240,610 C500,560 1000,590 1500,540" stroke="#e6dab4" stroke-width="28" fill="none" opacity=".7" filter="url(#blur3)"/>';
  st.push(...scatterIn(r,bush,440,480,1160,880,16,{s:.8,avoid:[[620,430,980,760]]}));
  return s+standing(st)+noise}
/* perkemahan musuh dari dekat; kemah dan periuknya berupa objek supaya bisa roboh diterpa angin */
function latarPerkemahan(){const r=rng(91);let s=base('#cbb886');
  s+=blobs(r,'#a48d62',-500,-300,2100,1400,90,90,.32)+blobs(r,'#e2d3a6',-300,0,1900,1100,50,90,.3);
  s+=terrain([{d:'M-800,-700 H2400 V-90 L1800,-40 L1400,-110 L1000,-50 L600,-120 L200,-60 L-200,-110 L-800,-50Z',col:'#a06a48',rad:110,up:80,seed:27}]);
  const st=[...scatterIn(r,bush,-400,0,2000,1250,120,{s:.75,avoid:[[560,360,1040,700]]})];
  for(let i=0;i<60;i++){const x=-200+r()*2000,y=60+r()*1000;s+=`<ellipse cx="${f1(x+3)}" cy="${f1(y+3)}" rx="8" ry="4.5" fill="rgba(30,18,5,.3)"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="7" ry="4.6" fill="#9b9280"/>`}
  return s+standing(st)+noise}
const tembok='#b59a6c';
function propKhandaq(){let s=masjid(200,295);
  [[1330,600,46,36,32],[1372,586,18,18,44],[1110,800,34,30,32],[1180,510,18,18,30],[1290,545,15,15,28],[300,800,16,16,28],[860,960,15,15,28],[1345,930,40,32,32],[1425,945,46,34,34],[1390,975,22,18,26]].forEach(([x,y,w,d,h])=>s+=box3d(x,y,w,d,h,{col:'#8a7350'}));return s}
function propRumah(){return box3d(800,322,420,72,46,{col:'#a48a62',top:'repeating-linear-gradient(90deg,#b8a072 0 12px,#a48a62 12px 15px)',sH:'<i style="position:absolute;left:190px;bottom:0;width:34px;height:34px;background:#3a2612"></i>'})
  +box3d(592,524,9,340,22,{col:tembok})+box3d(1008,524,9,340,22,{col:tembok})+box3d(675,692,174,9,22,{col:tembok})+box3d(925,692,174,9,22,{col:tembok})}
function propBenteng(){const W='#a38a62';let s=box3d(800,345,380,150,62,{col:W,top:'#c4ad80',south:'repeating-linear-gradient(0deg,#97805a 0 13px,#8a7350 13px 15px)',sH:'<i style="position:absolute;left:164px;bottom:0;width:52px;height:46px;border-radius:24px 24px 0 0;background:repeating-linear-gradient(90deg,#5a3c1c 0 8px,#43290f 8px 10px);box-shadow:0 0 0 4px #6f5a3a"></i>'});
  for(let x=618;x<=982;x+=26)s+=box3d(x,417,14,6,10,{col:W,z:62})+box3d(x,273,14,6,10,{col:W,z:62});
  return s+box3d(962,300,64,64,96,{col:'#998058',top:'#bfa87b'})}

/* ---------- latar Perang Khaibar ----------
   Utara = Syam. Dua belahan: timur laut = an-Nathah (Na'im, ash-Sha'b, az-Zubair) lalu asy-Syiqq (Ubay, an-Nizar) di barat dayanya;
   barat = al-Katibah (al-Qamush, al-Wathih, as-Sulalim). Perkemahan ar-Raji' di timur, antara Khaibar dan Ghathafan; ash-Shahba' di selatan. */
const BENTENGK=[["Na'im",1010,330,54,40,34],["ash-Sha'b",1150,235,48,38,32],["az-Zubair",890,205,42,34,36],["Ubay",745,400,40,34,30],["an-Nizar",630,325,46,36,36],["al-Qamush",430,500,52,40,36],["al-Wathih",270,400,50,38,34],["as-Sulalim",290,640,50,38,34]];
function medanKhaibar(){const r=rng(131);let s=base('#c5b380');
  s+=blobs(r,'#a99467',-500,-400,2100,1400,90,90,.28);
  const surair='M1500,-700 C1420,-300 1330,40 1240,200 S1080,420 900,440 S640,480 560,620 S520,900 560,1500',khash='M60,-700 C120,-300 180,100 190,320 S330,560 380,640 S480,760 545,800';
  for(const w of [surair,khash])s+=`<path d="${w}" stroke="#7f9a48" stroke-width="190" fill="none" opacity=".3" filter="url(#blur8)"/><path d="${w}" stroke="#a08d64" stroke-width="40" fill="none" opacity=".45" filter="url(#blur8)"/><path d="${w}" stroke="#ded2ac" stroke-width="24" fill="none" opacity=".85" filter="url(#blur3)"/><path d="${w}" stroke="#7fb0bf" stroke-width="5" fill="none" opacity=".8"/>`;
  s+=terrain([
    {d:'M2400,-700 H1650 L1600,-420 L1660,-150 L1560,60 L1620,260 L1540,430 L1600,640 L1530,820 L1600,1020 L1540,1500 H2400Z',col:'#57504a',rad:60,amp:60,up:18,freq:.03,rough:.5,seed:5},
    {d:'M-800,-700 H-60 L-120,-380 L-40,-120 L-110,120 L-30,330 L-90,560 L0,800 L-70,1040 L10,1500 H-800Z',col:'#57504a',rad:60,amp:60,up:18,freq:.03,rough:.5,seed:6},
    {d:'M640,1500 L660,1090 L740,1000 L860,965 L1010,1000 L1100,1080 L1130,1500Z',col:'#a5563a',rad:80,up:70,seed:33}]);
  s+=knoll({e:[890,222,66,30],col:'#a58c60',rad:30,up:18,seed:16,amp:24,freq:.012,rough:.3});
  s+=knoll({e:[630,344,62,28],col:'#a58c60',rad:30,up:14,seed:18,amp:24,freq:.012,rough:.3});
  const el=(x,y,a,b)=>`M${f1(x-a)},${f1(y)} a${f1(a)},${f1(b)} 0 1 0 ${f1(2*a)},0 a${f1(a)},${f1(b)} 0 1 0 ${f1(-2*a)},0Z`;let gn='',hr='';
  [[620,20,120,34],[20,120,60,40],[430,130,60,24],[1010,60,70,24],[1090,820,90,30],[240,860,80,40],[700,-200,160,50]].forEach(([x,y,a,b])=>{for(let i=0;i<34;i++)gn+=el(x+gauss(r)*a*.6,y+gauss(r)*b*.6,7+r()*13,6+r()*9)});
  [[1262,380,20,70],[1270,470,24,30]].forEach(([x,y,a,b])=>{for(let i=0;i<30;i++)hr+=el(x+gauss(r)*a*.7,y+gauss(r)*b*.7,7+r()*11,6+r()*8)});
  s+=terrain([{d:gn,col:'#a38c66',rad:11,amp:24,up:12,freq:.035,rough:.55,seed:21},{d:hr,col:'#5d554d',rad:11,amp:24,up:8,freq:.05,rough:.5,seed:9}],{x:-200,y:-320,w:1700,h:1300},2);
  s+='<path d="M790,1010 C780,880 820,700 900,600 S1000,480 1010,380 M900,600 C1050,600 1200,600 1340,610 M820,720 C660,700 520,660 430,560 M745,440 C720,480 690,520 650,600 M1340,560 C1380,300 1420,0 1400,-700" stroke="#e6dab4" stroke-width="6" fill="none" opacity=".65"/>';
  const av=[...BENTENGK.map(b=>[b[1],b[2],56]),[840,430,1200,660],[540,500,720,660],[1250,500,1480,700],[900,600,46]],st=[];
  for(let i=0;i<16;i++){const q=[[900,470],[700,470],[1180,330],[520,720],[320,520],[200,250],[470,610],[1330,60],[820,320],[560,860],[740,560],[170,520]][i%12],x=q[0]+gauss(r)*46,y=q[1]+gauss(r)*26;if(hitAvoid({avoid:av},x,y))continue;s+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(46+r()*18)}" height="${f1(26+r()*10)}" fill="${r()<.5?'#9db361':'#8fa553'}" opacity=".7" stroke="#7d8f45" stroke-width="1"/>`}
  [[1010,300,70,16],[1170,200,60,16],[740,360,60,14],[440,450,66,18],[250,360,60,14],[300,600,60,16],[560,250,50,8]].forEach(c=>st.push(...houses(r,c[0],c[1],c[2],c[3],{col:'#957b5a',avoid:av})));
  const P=[[1240,180],[1120,400],[960,440],[820,470],[700,500],[590,580],[540,740],[550,900],[190,300],[230,470],[340,580],[420,690],[1320,40],[1390,-120],[110,-60],[1180,300],[830,300],[560,420],[480,780],[380,420],[700,260],[1070,200]];
  P.forEach(([cx,cy])=>{s+=`<ellipse cx="${cx}" cy="${cy}" rx="80" ry="46" fill="#7f9a48" opacity=".34" filter="url(#blur8)"/>`;for(let j=0;j<17;j++){const x=cx+gauss(r)*64,y=cy+gauss(r)*36;if(!hitAvoid({avoid:av},x,y))st.push(palm(x,y,r,.5))}});
  st.push(...scatterIn(r,bush,-400,-300,2000,1300,170,{s:.34,avoid:av}),...scatterIn(r,tent,1290,630,1460,690,26,{s:.42}));
  s+=standing(st)+noise;
  BENTENGK.forEach(b=>s+=lab(b[0],b[1],b[2]+b[4]/2+24,'s').replace('<text','<text style="font-size:21px"'));
  return s+lab('AN-NATHAH',1120,130,'')+lab('ASY-SYIQQ',560,235,'')+lab('AL-KATIBAH',110,470,'')+lab("ar-Raji'",1380,722,'s')+lab("ash-Shahba' ↓",800,930,'s')+lab('Harrah',1640,560)+lab('Harrah',-120,520)+lab('↑ Syam',1330,-110,'s')+lab('Ghathafan →',1500,520,'s')}
function propKhaibar(){let s='';BENTENGK.forEach(([,x,y,w,d,h])=>{const c={col:'#8a7350',top:'#b59c6e'};s+=box3d(x,y,w,d,h,c)+box3d(x+w/2-7,y-d/2+7,16,16,h+14,{col:'#7d6647',top:'#b59c6e'})+box3d(x-w/2+6,y+d/2-6,13,13,h+7,{col:'#7d6647',top:'#b59c6e'})});return s}

/* Hijaz utara: Madinah di selatan, Khaibar di tengah, Wadil Qura dan Taima' di barat laut, Fadak dan Ghathafan di timur */
function latarUtara(){const r=rng(137);let s=base('#dcc796');
  s+=blobs(r,'#c4aa76',-400,-300,2000,1300,70,90,.45);
  for(let i=0;i<70;i++){const x=1150+r()*1000,y=-500+r()*1900,w=40+r()*90;s+=`<path d="M${f1(x)},${f1(y)} q${f1(w/2)},-${f1(8+r()*10)} ${f1(w)},0" stroke="#bfa06c" stroke-width="2" fill="none" opacity=".6"/>`}
  const sea='M-800,-700 H-260 C-200,-300 -120,0 -60,240 S60,700 120,900 S230,1300 260,1500 H-800Z';
  s+=`<path d="${sea}" fill="#e9dcb8" transform="translate(7 4)"/><path d="${sea}" fill="#6f98a8"/><path d="${sea}" fill="#86abb8" transform="translate(-10 0)"/>`;
  const J=[[[700,900],[716,790],[724,690],[730,590],[735,480]],[[735,480],[640,420],[560,370],[500,330],[540,210],[590,90],[600,-200]],[[735,480],[850,450],[1060,400]],[[850,450],[1000,500],[1230,560]]];
  const kota=[[700,900,60],[716,790,34],[730,590,40],[735,470,80],[850,440,60],[500,330,60],[590,90,50],[1060,400,60],[1230,560,120]],ruas=[];
  J.forEach(L=>{for(let i=1;i<L.length;i++)for(let t=0;t<=1;t+=.1)ruas.push([L[i-1][0]+(L[i][0]-L[i-1][0])*t,L[i-1][1]+(L[i][1]-L[i-1][1])*t])});
  const el=(x,y,a,b)=>`M${f1(x-a)},${f1(y)} a${f1(a)},${f1(b)} 0 1 0 ${f1(2*a)},0 a${f1(a)},${f1(b)} 0 1 0 ${f1(-2*a)},0Z`;let gn='',hr='';
  for(let t=-.5;t<1.4;t+=.0042){const x=330+t*130+(r()+r()-1)*230,y=t*1000+(r()-.5)*24,a=9+r()*15,b=10+r()*17;if(r()<.25)continue;if(kota.some(k=>Math.hypot(x-k[0],y-k[1])<k[2]+a*.7)||ruas.some(q=>Math.hypot(x-q[0],y-q[1])<a+9))continue;gn+=el(x,y,a,b)}
  for(let i=0;i<200;i++){const x=860+gauss(r)*110,y=640+gauss(r)*110,a=12+r()*18,b=8+r()*12;if(kota.some(k=>Math.hypot(x-k[0],y-k[1])<k[2]+a)||ruas.some(q=>Math.hypot(x-q[0],y-q[1])<a+10))continue;hr+=el(x,y,a,b)}
  s+=terrain([{d:gn,col:'#b0936a',rad:13,amp:30,up:15,freq:.035,rough:.55,seed:47},{d:hr,col:'#645a50',rad:13,amp:30,up:8,freq:.05,rough:.5,seed:48}],{x:-300,y:-700,w:1700,h:2200},2);
  J.forEach(L=>s+=`<path d="M${L.map(p=>p.join(',')).join(' L ')}" stroke="#5a3d1f" stroke-width="3" stroke-dasharray="9 8" fill="none" opacity=".7"/>`);
  const st=[];[[700,900,30,26],[735,458,26,30],[500,325,14,20],[590,90,12,16],[1060,395,10,14]].forEach(([x,y,n,q])=>st.push(...houses(r,x,y,q,n,{col:'#7d6548',k:.55})));
  [[735,455,20],[500,330,9],[1060,400,7],[590,90,7]].forEach(([x,y,n])=>{for(let i=0;i<n;i++)st.push(palm(x+gauss(r)*38,y+gauss(r)*17,r,.36))});
  st.push(...scatterIn(r,tent,1180,520,1330,610,14,{s:.4}));s+=standing(st);
  [['Madinah',700,900,30],["'Ishr",716,790],["ash-Shahba'",730,590],['Khaibar',735,470,-40],["ar-Raji'",850,450],['Wadil Qura',500,330,-42],["Taima'",590,90,30],['Fadak',1060,400,30]].forEach(([n,x,y,b])=>{if(!b)s+=`<circle cx="${x}" cy="${y}" r="6" fill="#3b2a1a" stroke="#fff4dc" stroke-width="2.6"/>`;
    s+=`<text class="ml ${b?'':'s'}" x="${x+(b||12)}" y="${y+(n==="ar-Raji'"?-12:6)}"${b<0?' text-anchor="end"':''}>${n}</text>`});
  return s+noise+`<text class="ml" transform="translate(-60 620) rotate(66)" text-anchor="middle" style="font-size:34px">Laut Merah</text>`+lab('GHATHAFAN',1260,650,'big')+lab('↑ Syam',640,-90,'s')+lab('Harrah Khaibar',880,700,'s')}

/* reruntuhan tempat kantong Huyay disembunyikan */
function latarPuing(){const r=rng(141);let [s,st]=kampung(r,[430,130,1180,900]);
  s+='<rect x="600" y="390" width="400" height="260" fill="#b9a273" opacity=".7"/>';
  for(let i=0;i<130;i++){const x=590+r()*430,y=390+r()*280,a=3+r()*9;s+=`<ellipse cx="${f1(x+2)}" cy="${f1(y+2)}" rx="${f1(a)}" ry="${f1(a*.6)}" fill="rgba(30,18,5,.35)"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(a)}" ry="${f1(a*.6)}" fill="${r()<.5?'#a38a62':'#8f7853'}"/>`}
  st.push(...scatterIn(r,bush,470,360,1130,860,20,{s:.8,avoid:[[620,430,980,760]]}));
  return s+standing(st)+noise}
function propPuing(){let s='';[[640,392,110,14,44],[760,392,70,14,22],[940,392,120,14,36],[600,450,14,120,38],[600,590,14,90,16],[1000,440,14,90,30],[1000,580,14,120,18],[690,650,160,14,20],[900,650,60,14,34],[860,440,14,80,26]].forEach(([x,y,w,d,h])=>s+=box3d(x,y,w,d,h,{col:'#9a8259'}));return s}

/* ---------- latar Perang Mu'tah ----------
   Muslimin datang dari selatan (Ma'an), musuh dari utara (Ma'ab). Mu'tah di selatan medan; Masyarif digambar di timur laut, letak pastinya tidak diketahui. */
function medanMutah(){const r=rng(151);let s=base('#c6b27c');
  s+=blobs(r,'#93a457',-500,-600,2100,1400,120,95,.26)+blobs(r,'#a98f5f',-500,-600,2100,1400,80,90,.28);
  for(const w of ['M520,-700 C560,-380 420,-120 470,120 S330,380 360,640 S300,1000 340,1500','M1500,-700 C1420,-360 1480,-60 1400,160 S1470,480 1400,700 S1460,1080 1400,1500'])s+=`<path d="${w}" stroke="#8d9b50" stroke-width="130" fill="none" opacity=".28" filter="url(#blur8)"/><path d="${w}" stroke="#d9cca2" stroke-width="20" fill="none" opacity=".75" filter="url(#blur3)"/>`;
  s+=terrain([
    {d:'M-800,-700 H60 L20,-420 L90,-160 L10,90 L80,330 L0,560 L70,800 L-10,1060 L60,1500 H-800Z',col:'#94754c',rad:90,up:54,seed:61},
    {d:'M2400,-700 H1760 L1700,-330 L1770,40 L1690,400 L1760,760 L1700,1500 H2400Z',col:'#a98a5c',rad:110,up:40,seed:62}]);
  /* bukit kecil bergelombang: gugusan bulatan yang menyatu, bukan satu lempeng */
  const el=(x,y,a,b)=>`M${f1(x-a)},${f1(y)} a${f1(a)},${f1(b)} 0 1 0 ${f1(2*a)},0 a${f1(a)},${f1(b)} 0 1 0 ${f1(-2*a)},0Z`;let gn='';
  [[480,760,90,26],[1170,750,100,28],[250,230,70,40],[1330,120,90,26],[620,-230,130,30],[1250,-330,80,40],[230,-260,70,40],[1240,1000,110,36],[420,1080,110,36]].forEach(([x,y,a,b])=>{for(let i=0;i<30;i++)gn+=el(x+gauss(r)*a*.62,y+gauss(r)*b*.62,12+r()*22,8+r()*13)});
  s+=terrain([{d:gn,col:'#a98f60',rad:24,amp:30,up:11,freq:.02,rough:.4,seed:64}],{x:-100,y:-520,w:1900,h:1800},2);
  s+='<path d="M800,1500 C790,1100 810,900 800,800 S780,420 830,180 S930,-60 1010,-180 S960,-520 980,-700 M800,800 C600,840 380,830 120,850" stroke="#e6dab4" stroke-width="7" fill="none" opacity=".7"/>';
  const av=[[560,120,1040,690]],st=[];
  for(let i=0;i<34;i++){const x=180+r()*1400,y=-520+r()*1640;if(hitAvoid({avoid:[[480,60,1120,720],[340,690,640,830],[1010,680,1330,820]]},x,y))continue;s+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(50+r()*34)}" height="${f1(26+r()*14)}" fill="${['#b5b45e','#a3ad58','#cdb866'][i%3]}" opacity=".55" stroke="#93904a" stroke-width="1"/>`}
  st.push(...houses(r,800,860,95,46,{col:'#9a8260',avoid:[[770,690,830,812]]}),...houses(r,1030,-150,75,34,{col:'#9a8260',avoid:av}));
  st.push(...scatterIn(r,bush,-200,-560,1800,1300,230,{s:.36,avoid:av}),...scatterIn(r,bush,560,120,1040,690,14,{s:.3}));
  s+=standing(st)+noise;
  return s+lab("MU'TAH",800,950,'')+lab('Masyarif',1030,-88,'s')+lab("Ma'an ↓",880,1060,'s')+lab("↑ Ma'ab",930,-330,'s')+lab('↖ Laut Mati',150,-120,'s')}

/* Madinah–Syam: Madinah di tenggara, Mu'tah di ujung utara. Letak memakai lintang-bujur kira-kira; Ma'ab digeser sedikit ke utara agar terbaca. */
function latarSyam(){const r=rng(157);let s=base('#dcc796');
  s+=blobs(r,'#c4aa76',300,-500,2100,1500,80,90,.45)+blobs(r,'#8fa055',500,-560,760,160,36,60,.3);
  for(let i=0;i<70;i++){const x=980+r()*1200,y=-500+r()*1200,w=40+r()*90;s+=`<path d="M${f1(x)},${f1(y)} q${f1(w/2)},-${f1(8+r()*10)} ${f1(w)},0" stroke="#bfa06c" stroke-width="2" fill="none" opacity=".6"/>`}
  const sea='M520,350 L514,430 L502,515 L560,562 L602,604 L650,670 L690,735 L770,850 L855,976 L930,1150 L1010,1330 L1120,1500 H640 L430,1120 L250,810 L150,600 L70,390 L96,372 L250,520 L420,586 L447,560 L470,480 L504,350Z',med='M-800,182 L250,182 L400,166 L464,125 L498,40 L522,-25 L548,-200 L590,-460 L600,-700 H-800Z';
  for(const d of [sea,med])s+=`<path d="${d}" fill="#e9dcb8" stroke="#e9dcb8" stroke-width="12" stroke-linejoin="round"/><path d="${d}" fill="#7ba2b0" stroke="#6f98a8" stroke-width="5" stroke-linejoin="round"/>`;
  s+='<path d="M540,-60 C546,-20 538,30 542,78" stroke="#7ba2b0" stroke-width="4" fill="none"/><path d="M536,78 C522,110 524,150 534,186 C546,190 552,170 548,150 C556,120 554,92 546,78Z" fill="#6f98a8" stroke="#e9dcb8" stroke-width="2.5"/>';
  const J=[[[1030,930],[975,820],[845,690],[770,570],[700,480],[640,380],[605,285],[600,180],[606,90],[612,-40],[640,-300]]];
  const kota=[[1030,930,70],[845,690,70],[700,480,66],[605,285,62],[600,180,60],[606,90,56],[500,64,56],[1000,790,60],[912,575,50],[545,250,40]],ruas=[];
  J.forEach(L=>{for(let i=1;i<L.length;i++)for(let t=0;t<=1;t+=.1)ruas.push([L[i-1][0]+(L[i][0]-L[i-1][0])*t,L[i-1][1]+(L[i][1]-L[i-1][1])*t])});
  const el=(x,y,a,b)=>`M${f1(x-a)},${f1(y)} a${f1(a)},${f1(b)} 0 1 0 ${f1(2*a)},0 a${f1(a)},${f1(b)} 0 1 0 ${f1(-2*a)},0Z`;let gn='';
  for(let i=0;i<360;i++){const t=r()*1.25,x=560+t*420+gauss(r)*58,y=370+t*640+gauss(r)*30,a=9+r()*15,b=10+r()*16;if(kota.some(k=>Math.hypot(x-k[0],y-k[1])<k[2]+a*.7)||ruas.some(q=>Math.hypot(x-q[0],y-q[1])<a+10)||x<560+(y-560)*.72+34&&y>520||x<545)continue;gn+=el(x,y,a,b)}
  for(let i=0;i<60;i++){const x=280+gauss(r)*80,y=400+gauss(r)*60;if(x>440||y<230)continue;gn+=el(x,y,10+r()*16,9+r()*14)}
  for(let i=0;i<54;i++){const x=1250+gauss(r)*170,y=700+gauss(r)*130;if(Math.hypot(x-1030,y-930)<90)continue;gn+=el(x,y,10+r()*16,9+r()*12)}
  s+=terrain([{d:gn,col:'#b0936a',rad:13,amp:30,up:15,freq:.035,rough:.55,seed:71}],{x:0,y:100,w:1800,h:1400},2);
  J.forEach(L=>s+=`<path d="M${L.map(p=>p.join(',')).join(' L ')}" stroke="#5a3d1f" stroke-width="3" stroke-dasharray="9 8" fill="none" opacity=".7"/>`);
  const st=[];[[1030,930,26,30],[845,690,14,16],[700,480,10,12],[605,285,12,14],[600,180,10,11],[606,90,14,14],[500,64,20,18],[1000,790,12,14]].forEach(([x,y,n,q])=>st.push(...houses(r,x,y,q,n,{col:'#7d6548',k:.5})));
  [[845,690,9],[1000,790,10],[1030,930,9],[700,480,5]].forEach(([x,y,n])=>{for(let i=0;i<n;i++)st.push(palm(x+gauss(r)*34,y+gauss(r)*16,r,.34))});s+=standing(st);
  [['Madinah',1030,930,32],['Khaibar',1000,790,24],['Wadil Qura',845,690,28],['Tabuk',700,480,24],["Ma'an",605,285,26],["Mu'tah",600,180,24],["Ma'ab",606,90,26],['Baitul Maqdis',500,64,-26]].forEach(([n,x,y,b])=>s+=`<text class="ml" style="font-size:${n==="Mu'tah"||n==='Madinah'?27:22}px" x="${x+b}" y="${y+6}"${b<0?' text-anchor="end"':''}>${n}</text>`);
  return s+noise+`<text class="ml" transform="translate(520 830) rotate(58)" text-anchor="middle" style="font-size:34px">Laut Merah</text>`+lab('AL-BALQA\'',760,150,'')+lab('SYAM',800,-120,'big')+lab('HIJAZ',1180,820,'big')}

/* ---------- latar Fathu Makkah ----------
   Makkah yang lebih luas: Dzu Thuwa di barat laut, celah Kada' di utara (bagian atas), al-Khandamah = pegunungan timur yang bermula dari Abu Qubais, bagian bawah Makkah di selatan. */
function latarFath(){const r=rng(171);let s=base('#cbb88f');
  s+=blobs(r,'#a8916a',-500,-500,2100,1400,90,80,.35);
  const J='M60,170 C200,215 330,235 420,228 S600,232 660,262 S760,360 762,470 M600,1500 C620,1150 640,960 700,820 S770,700 766,620';
  s+=`<path d="${J}" stroke="#e2d6b3" stroke-width="64" fill="none" opacity=".5" filter="url(#blur8)"/><path d="${J}" stroke="#eadfbc" stroke-width="11" fill="none" opacity=".85"/>`;
  s+=terrain([
    {d:'M-800,-700 H2400 V70 L1700,30 L1380,100 L1120,30 L920,80 L760,30 L560,70 L300,40 L20,80 L-800,30Z',col:'#7d6647',rad:100,up:64,seed:3},
    {d:'M-800,330 L60,330 L210,400 L190,560 L260,720 L170,900 L240,1080 L200,1500 H-800Z',col:'#7d6647',rad:110,up:64,seed:4},
    {d:'M1190,380 L1330,270 L1560,290 L2400,220 V1500 H1480 L1400,1010 L1290,890 L1190,790 L1140,620Z',col:'#75603f',rad:95,up:78,seed:8}]);
  /* tiga bukit di dalam kota: gugusan bulatan yang menyatu, bukan satu lempeng */
  const el=(x,y,a,b)=>`M${f1(x-a)},${f1(y)} a${f1(a)},${f1(b)} 0 1 0 ${f1(2*a)},0 a${f1(a)},${f1(b)} 0 1 0 ${f1(-2*a)},0Z`;let gn='';
  /* punggung bukit: bulatan kecil berderet di sepanjang garis, tepinya tidak rata */
  [[[[545,118],[590,140],[640,122]],16,15],[[[505,345],[528,390],[500,430],[522,480],[545,530],[520,570]],20,38],[[[985,575],[1020,598],[1055,590],[1090,625],[1125,640]],17,30]].forEach(([p,w,n])=>{for(let i=0;i<n;i++){const t=i/(n-1)*(p.length-1),k=Math.min(p.length-2,Math.floor(t)),q=t-k,g=()=>Math.max(-1.5,Math.min(1.5,gauss(r)))*w*.75;gn+=el(p[k][0]+(p[k+1][0]-p[k][0])*q+g(),p[k][1]+(p[k+1][1]-p[k][1])*q+g(),w*(.5+r()*.6),w*(.4+r()*.45))}});
  s+=terrain([{d:gn,col:'#9a8159',rad:13,amp:26,up:14,freq:.034,rough:.55,seed:15}],{x:300,y:0,w:1000,h:800},2);
  s+='<ellipse cx="760" cy="562" rx="60" ry="54" fill="#efe5c8"/><ellipse cx="760" cy="562" rx="60" ry="54" fill="none" stroke="#cdbb90" stroke-width="2"/>';
  const av=[[760,560,84],[600,190,700,290],[640,820,712,1100],[520,450,120],[1035,600,96],[900,760,1130,900]],st=[];
  [[690,390,60,44],[860,400,75,64],[960,300,90,60],[860,230,70,34],[650,660,60,42],[880,690,50,30],[760,760,70,40],[560,800,80,52],[800,920,90,50],[600,960,70,30],[400,640,60,30],[1090,460,40,18],[390,340,40,12],[940,960,90,34],[1010,400,60,34]].forEach(c=>st.push(...houses(r,c[0],c[1],c[2],c[3],{avoid:av,col:'#94805f'})));
  st.push(...scatterIn(r,bush,60,110,520,310,26,{s:.4,avoid:[[60,160,520,250]]}));
  s+=standing(st)+noise;
  return s+lab('MAKKAH',985,215,'big')+lab("Ka'bah",760,648,'s')+lab('Shafa',880,638,'s')+lab('Marwah',868,492,'s')+lab('Abu Qubais',1040,690,'s')+lab("Qu'aiqi'an",505,620,'s')+lab('AL-KHANDAMAH',1370,600,'')+lab("Kada'",610,305,'s')+lab('Dzu Thuwa',300,300,'s')+lab('bagian bawah Makkah',620,1040,'s')}
const propKabah=(x,y,w,d,h,rot=-9)=>box3d(x,y,w,d,h,{col:'#161616',top:'#2b2b2b',south:'linear-gradient(#202020,#0e0e0e)',west:'#1d1d1d',east:'#0b0b0b',back:'#101010',rot,sH:band('h'),nH:band('hn'),wH:band('vw'),eH:band('ve')+'<i class="kdoor"></i>'});

/* halaman Ka'bah dari dekat. Pintu di sisi timur, Hajar Aswad di sudut tenggara, Hijr di utara, Shafa di tenggara */
function latarKabah(){const r=rng(173);let s=base('#cbb88f');
  s+=blobs(r,'#a8916a',-500,-500,2100,1500,70,80,.3);
  s+='<ellipse cx="800" cy="440" rx="440" ry="330" fill="#e8dcb9" filter="url(#blur8)"/><ellipse cx="800" cy="430" rx="250" ry="190" fill="#f2e9cf" stroke="#cdbb90" stroke-width="3"/>';
  for(let i=0;i<700;i++){const a=r()*6.283,q=Math.sqrt(r());s+=`<circle cx="${f1(800+Math.cos(a)*q*420)}" cy="${f1(440+Math.sin(a)*q*310)}" r="${f1(.8+r()*1.5)}" fill="${r()<.5?'#b9a77a':'#fbf4e0'}" opacity=".7"/>`}
  {const el=(x,y,a,b)=>`M${f1(x-a)},${f1(y)} a${f1(a)},${f1(b)} 0 1 0 ${f1(2*a)},0 a${f1(a)},${f1(b)} 0 1 0 ${f1(-2*a)},0Z`,q=rng(44);let gn=el(1215,800,74,34);
   for(let i=0;i<34;i++){const z=q()*6.283,t=.55+q()*.6;gn+=el(1215+Math.cos(z)*112*t,802+Math.sin(z)*54*t,13+q()*20,9+q()*13)}
   s+=terrain([{d:gn,col:'#9a8159',rad:20,amp:30,up:18,freq:.024,rough:.55,seed:21}],{x:1020,y:660,w:400,h:290},1)}
  const st=[],av=[[800,440,420],[1040,690,1390,890]];
  [[330,200,130,30],[250,520,110,26],[330,820,130,30],[620,930,150,26],[940,960,130,22],[1330,420,110,24],[1290,170,130,28],[800,20,230,32],[1500,650,110,20],[60,300,140,24],[1600,250,130,22]].forEach(c=>st.push(...houses(r,c[0],c[1],c[2],c[3],{col:'#957b5a',k:3.4,avoid:av})));
  s+=standing(st)+noise;
  return s+lab('Shafa',1215,872,'s')}
function propKabahDekat(){let s=propKabah(800,400,150,128,120,-7);
  /* Hijr: dinding rendah setengah lingkaran di utara */
  for(let i=0;i<=10;i++){const a=Math.PI+i*Math.PI/10;s+=box3d(800+Math.cos(a)*74,318+Math.sin(a)*52,17,13,16,{col:'#b9a27a',rot:(a*180/Math.PI)+90})}
  return s+box3d(891,392,16,34,16,{col:'#b9a27a',top:'#d9c79c'})+box3d(884,458,9,9,44,{col:'#c9ced2',top:'#111'})+box3d(1035,470,34,30,20,{col:'#a48a62',top:'#4f7f92'})}

/* bagian dalam Ka'bah: enam tiang dalam dua baris; pintu di timur. */
function latarDalam(){const r=rng(175);let s=base('#3a3024');
  s+='<rect x="520" y="300" width="560" height="430" fill="#cdbb96"/>';
  for(let y=0;y<5;y++)for(let x=0;x<7;x++)s+=`<rect x="${521+x*80}" y="${301+y*86}" width="78" height="84" fill="${shade('#cdbb96',(r()-.5)*.14)}"/>`;
  s+='<path d="M1080,560 L1080,650 L800,700 L760,600Z" fill="#fff3cf" opacity=".5" filter="url(#blur8)"/><rect x="1076" y="556" width="90" height="98" fill="#f2e9cf"/>';
  return s+noise+lab('pintu',1130,690,'s')}
function propDalam(){const W='#7c6a4c';let s=box3d(800,294,580,12,96,{col:W,south:'linear-gradient(#b3a27e,#97855f)'})+box3d(514,515,12,442,60,{col:W})+box3d(1086,425,12,262,60,{col:W})+box3d(1086,692,12,76,60,{col:W})+box3d(800,734,580,10,12,{col:W});
  for(const x of [690,900])for(const y of [400,510,620])s+=box3d(x,y,18,18,78,{col:'#8a5a2c',top:'#b98748'});return s}

/* Marr azh-Zhahran: lembah luas penuh kemah; malam = sepuluh ribu api */
function latarMarr(api){const r=rng(177);let s=base('#cbb886');
  s+=blobs(r,'#a99467',-400,-300,2000,1400,70,80,.3)+blobs(r,'#8fa055',0,0,1600,800,60,80,.32);
  const w='M2400,250 C1900,330 1500,260 1200,330 S700,420 400,380 S-300,470 -800,440';
  s+=`<path d="${w}" stroke="#a08d64" stroke-width="80" fill="none" opacity=".35" filter="url(#blur8)"/><path d="${w}" stroke="#e3d5ab" stroke-width="46" fill="none" opacity=".75" filter="url(#blur3)"/>`;
  s+='<path d="M760,-700 C780,-200 810,120 800,380 S820,760 800,1500" stroke="#eadfbc" stroke-width="13" fill="none" opacity=".9"/>';
  s+=terrain([
    {d:'M-800,-700 H2400 V-40 L1700,10 L1380,-40 L1080,20 L760,-30 L420,20 L60,-40 L-800,10Z',col:'#8f6d4b',rad:90,up:64,seed:81},
    {d:'M-800,1500 V880 L80,850 L360,790 L560,830 L690,900 L700,1500Z',col:'#937250',rad:90,up:64,seed:83},
    {d:'M2400,1500 V820 L1560,860 L1260,790 L1040,830 L900,900 L890,1500Z',col:'#8f6d4b',rad:90,up:64,seed:85}]);
  const av=[[800,470,96],[770,-100,832,1000]];
  const st=[...scatterIn(r,tent,160,110,1440,690,210,{s:.5,avoid:av}),...scatterIn(r,palm,60,330,1540,470,26,{s:.5,avoid:av}),...scatterIn(r,bush,0,60,1600,780,90,{s:.4,avoid:av})];
  s+=standing(st);
  if(api)for(let i=0;i<520;i++){const x=110+r()*1380,y=80+r()*640,q=1+r()*.8;if(Math.hypot(x-800,y-470)<78)continue;s+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(15*q)}" ry="${f1(10*q)}" fill="#ffab45" opacity=".5"/><path d="M${f1(x-4*q)},${f1(y+2)} Q${f1(x-5*q)},${f1(y-6*q)} ${f1(x)},${f1(y-13*q)} Q${f1(x+6*q)},${f1(y-5*q)} ${f1(x+4*q)},${f1(y+2)}Z" fill="#ffc04a"/><path d="M${f1(x-2*q)},${f1(y+2)} L${f1(x)},${f1(y-6*q)} L${f1(x+2*q)},${f1(y+2)}Z" fill="#fff3b8"/>`}
  return s+noise+lab('Makkah ↓',905,960,'s')}

/* laut lepas */
function latarLaut(){const r=rng(179);let s=base('#5f8a9b');
  s+=blobs(r,'#3f6b80',-700,-600,2300,1500,90,120,.4)+blobs(r,'#86abb8',-700,-600,2300,1500,60,100,.35);
  for(let i=0;i<420;i++){const x=-700+r()*3000,y=-600+r()*2000,w=16+r()*20;s+=`<path d="M${f1(x)},${f1(y)} q${f1(w/2)},-${f1(6+r()*6)} ${f1(w)},0 t${f1(w)},0" stroke="#dff0f4" stroke-width="${f1(1.6+r()*1.6)}" fill="none" opacity="${(.35+r()*.5).toFixed(2)}"/>`}
  return s}

/* Madinah–Makkah dengan tempat singgah perjalanan Fath */
function latarJalanFath(){let s=SCN.hijaz();
  [['al-Kadid',800,692],["'Usfan",826,752],['Marr azh-Zhahran',885,820],['al-Watir',900,922,1],['Jeddah',775,868,1]].forEach(([n,x,y,k])=>s+=`<circle cx="${x}" cy="${y}" r="6" fill="#3b2a1a" stroke="#fff4dc" stroke-width="2.6"/><text class="ml s" x="${x+(k?-12:12)}" y="${y+6}"${k?' text-anchor="end"':''}>${n}</text>`);return s}

/* ---------- adegan ---------- */
const SCN={
/* Khandaq: lahan = sebelum digali, khandaq = parit + kemah musuh, usai = setelah musuh pergi */
fath:latarFath,kabah:latarKabah,dalam:latarDalam,marr:()=>latarMarr(1),marrs:()=>latarMarr(0),laut:latarLaut,jalanfath:latarJalanFath,
mutah:medanMutah,syam:latarSyam,khaibar:medanKhaibar,utara:latarUtara,puing:latarPuing,mimpis:()=>langitMimpi(),
lahan:()=>medanKhandaq(0,0),khandaq:()=>medanKhandaq(1,1),usai:()=>medanKhandaq(1,0),galian:latarGalian,rumah:latarRumah,benteng:latarBenteng,perkemahan:latarPerkemahan,

makkah(){const r=rng(3);let s=base('#cbb88f');
  s+=blobs(r,'#a8916a',-500,-500,2100,1400,90,80,.35);
  s+=`<path d="M790,-700 C740,100 850,360 830,520 S760,900 800,1500" stroke="#e2d6b3" stroke-width="90" fill="none" opacity=".5" filter="url(#blur8)"/>`;
  s+=terrain([
    {d:'M-800,-700 H520 L470,-260 L300,-60 L150,60 L110,230 L190,340 L120,520 L60,700 L150,860 L90,1060 L160,1500 H-800Z',col:'#7d6647',rad:130,up:70,seed:3},
    {d:'M2400,-700 H1080 L1150,-260 L1320,-40 L1480,80 L1500,260 L1430,420 L1510,600 L1540,800 L1450,980 L1520,1500 H2400Z',col:'#7a6346',rad:130,up:70,seed:8}]);
  s+=knoll({e:[255,480,120,120],col:'#8f7853',rad:80,up:46,seed:12,rough:.4,freq:.008})+knoll({e:[1330,590,130,105],col:'#8f7853',rad:80,up:50,seed:15,rough:.4,freq:.008});
  s+=`<ellipse cx="800" cy="502" rx="66" ry="60" fill="#efe5c8"/><ellipse cx="800" cy="502" rx="66" ry="60" fill="none" stroke="#cdbb90" stroke-width="2"/>`;
  const av=[[800,500,92],[772,-200,842,420],[770,590,850,1100],[640,690,960,930]];const st=[];
  [[620,330,120,95],[1010,330,120,90],[520,560,110,80],[1080,560,90,70],[560,800,130,95],[1120,800,130,95],[800,230,190,60],[400,300,70,40],[1230,360,70,45],[760,620,170,60],[340,720,70,40],[1330,820,60,30],[880,1010,220,60]].forEach(c=>st.push(...houses(r,c[0],c[1],c[2],c[3],{avoid:av,col:'#94805f'})));
  s+=standing(st);
  s+=noise+lab('MAKKAH',1090,150,'big')+lab("Ka'bah",800,590,'s')+lab('Shafa',925,640,'s')+lab('Marwah',940,395,'s')+lab("Jabal Abi Qubais",1345,690,'s')+lab("Jabal Qu'aiqi'an",250,600,'s');return s},

peta(){const r=rng(5);let s=base('#dcc796');
  s+=blobs(r,'#c4aa76',-400,-300,2000,1300,70,90,.45);
  for(let i=0;i<110;i++){const x=-400+r()*2400,y=-400+r()*1800,w=40+r()*90;s+=`<path d="M${f1(x)},${f1(y)} q${f1(w/2)},-${f1(8+r()*10)} ${f1(w)},0" stroke="#bfa06c" stroke-width="2" fill="none" opacity=".6"/>`}
  const sea='M-800,-700 L270,-700 L300,0 C330,150 360,250 380,380 C400,520 380,640 418,760 C448,860 470,930 500,1000 L560,1500 L-800,1500Z';
  s+=`<path d="${sea}" fill="#e9dcb8" transform="translate(6 4)"/><path d="${sea}" fill="#6f98a8"/><path d="${sea}" fill="#86abb8" transform="translate(-8 0)"/>`;
  for(let i=0;i<70;i++){const x=-500+r()*780,y=-500+r()*1900;s+=`<path d="M${f1(x)},${f1(y)} q8,-5 16,0 t16,0" stroke="#dff0f4" stroke-width="1.6" fill="none" opacity=".7"/>`}
  const st=[];
  /* pegunungan Hijaz/Sarawat & bukit-bukit Najd: peta ketinggian yang sama dengan peta lain (bukan segitiga) */
  const el=(x,y,a,b)=>`M${f1(x-a)},${f1(y)} a${f1(a)},${f1(b)} 0 1 0 ${f1(2*a)},0 a${f1(a)},${f1(b)} 0 1 0 ${f1(-2*a)},0Z`;
  const kota=[[660,450,50],[600,880,48],[740,905,34],[610,520,30],[560,590,30],[565,835,26],[770,850,26],[560,60,30],[650,350,44]];let gn='',nj='';
  for(let t=-.6;t<1.5;t+=.0075){const x=552+t*130+(r()+r()-1)*78,y=t*1000+(r()-.5)*24,a=6+r()*11,b=7+r()*13;if(r()<.22)continue;if(kota.some(k=>Math.hypot(x-k[0],y-k[1])<k[2]+a*.7))continue;gn+=el(x,y,a,b)}
  for(let i=0;i<34;i++){const x=900+r()*850,y=-250+r()*1500;if(Math.hypot(x-1250,y-480)<70)continue;for(let j=0;j<7;j++)nj+=el(x+(r()-.5)*90,y+(r()-.5)*34,6+r()*13,5+r()*9)}
  const AR={x:300,y:-700,w:1500,h:2200};
  s+=terrain([{d:gn,col:'#b0936a',rad:9,amp:26,up:11,freq:.05,rough:.55,seed:17},{d:nj,col:'#b89a68',rad:8,amp:22,up:8,freq:.05,rough:.55,seed:19},{e:[650,352,34,15],col:'#a5623f',rad:18,amp:30,up:20,freq:.03,seed:23}],AR,2);
  [[660,450,30],[600,880,34],[740,905,16]].forEach(([x,y,n])=>st.push(...houses(r,x,y,20,n,{col:'#7d6548',k:.5})));
  s+=`<path d="M660,450 L610,520 L560,590 L450,600 L440,720 L565,835 L600,880" stroke="#5a3d1f" stroke-width="3" stroke-dasharray="9 8" fill="none" opacity=".7"/>`;
  s+=`<path d="M660,450 C640,300 600,160 560,60" stroke="#5a3d1f" stroke-width="3" stroke-dasharray="9 8" fill="none" opacity=".5"/>`;
  s+=`<path d="M600,880 L740,905 M600,880 C760,790 1040,560 1250,480" stroke="#5a3d1f" stroke-width="3" stroke-dasharray="9 8" fill="none" opacity=".45"/>`;
  s+=standing(st);
  const C=[["Madinah",660,450,1],["Makkah",600,880,1],["Uhud",668,322,0],["Hamra'ul Asad",610,520,0],["ar-Rauha'",560,590,0],["Badr",450,600,0],["Rabigh",440,720,0],["Sarif",565,835,0],["Tha'if",740,905,1],["'Ukazh",770,850,0],["Yamamah",1250,480,1],["Hims (Syam)",560,60,1]];
  C.forEach(([n,x,y,b])=>{if(!['Uhud','Madinah','Makkah',"Tha'if"].includes(n))s+=`<circle cx="${x}" cy="${y}" r="${b?11:7}" fill="#3b2a1a" stroke="#fff4dc" stroke-width="3"/>`;s+=`<text class="ml ${b?'':'s'}" x="${x+(b?24:13)}" y="${y+6}">${n}</text>`});
  s+=noise+`<text class="ml" transform="translate(150 560) rotate(-78)" text-anchor="middle" style="font-size:34px">Laut Merah</text>`+lab('HIJAZ',840,300,'big')+lab('NAJD',1010,390,'big')+lab('Tihamah',470,800,'s');return s},

madinah(){const r=rng(9);let s=base('#c5b482');
  s+=blobs(r,'#8ea455',-100,-100,1700,1150,120,80,.32)+blobs(r,'#a99467',-400,-300,2000,1400,60,80,.3);
  s+=terrain([
    {d:'M-800,-300 L-20,-260 L40,-40 L-30,220 L50,420 L-10,640 L60,860 L0,1080 L60,1500 L-800,1500Z',col:'#57504a',rad:60,amp:60,up:16,freq:.03,rough:.5,seed:5},
    {d:'M2400,-300 L1640,-260 L1560,-20 L1630,240 L1560,460 L1640,700 L1570,900 L1650,1120 L1580,1500 L2400,1500Z',col:'#57504a',rad:60,amp:60,up:16,freq:.03,rough:.5,seed:6},
    {d:'M-800,-700 H2400 V-190 L1700,-150 L1350,-105 L1050,-135 L800,-100 L560,-130 L260,-105 L-100,-150 L-800,-190Z',col:'#a06a48',rad:110,up:80,seed:11}]);
  s+=knoll({e:[585,255,74,48],col:'#97835f',rad:44,up:26,seed:14,amp:34,freq:.01,rough:.4});
  s+=`<path d="M800,500 C790,380 815,200 800,-90" stroke="#e6dab4" stroke-width="9" fill="none" opacity=".85"/><path d="M842,560 C1000,570 1250,600 1540,560 M758,560 C600,590 350,560 60,600 M800,600 C790,750 820,900 800,1500" stroke="#e6dab4" stroke-width="6" fill="none" opacity=".6"/>`;
  /* kampung-kampung terpisah, masing-masing dikelilingi kebun kurma */
  const K=[[640,455,85,55],[975,440,85,55],[530,640,80,48],[1060,650,70,40],[720,800,95,50],[930,830,90,48],[1210,445,62,36],[330,590,62,34],[1290,740,66,36],[380,830,62,32],[1120,905,62,32],[440,360,48,20],[1380,560,46,20]];
  const av=[[800,560,78],[620,700,58],[1000,690,58],[800,690,68],[1150,470,40],[1150,680,40],[560,700,50],[1150,380,95],[790,-100,812,1000]];const st=[];
  K.forEach(c=>st.push(...houses(r,c[0],c[1],c[2],c[3],{col:'#957b5a',avoid:av})));
  const inK=(x,y)=>K.some(c=>Math.hypot((x-c[0])/1.2,y-c[1])<c[2]*.85)||hitAvoid({avoid:av},x,y)||Math.hypot(x-585,y-255)<85;
  for(let i=0;i<34;i++){const cx=110+r()*1400,cy=-40+r()*1080;if(inK(cx,cy))continue;
    s+=`<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="62" ry="40" fill="#7f9a48" opacity=".38" filter="url(#blur8)"/>`;
    for(let j=0;j<11;j++){const x=cx+gauss(r)*85,y=cy+gauss(r)*52;if(!inK(x,y))st.push(palm(x,y,r,.5))}}
  s+=standing(st);
  s+=noise+lab('Gunung Uhud ↑',800,-70)+lab('MADINAH',975,265,'big')+lab('Masjid Nabawi',800,632,'s')+lab("Bani 'Abdil Asyhal",1215,505,'s')+lab('Bani Salimah',330,648,'s')+lab("Gunung Sala'",585,315,'s')+lab('Harrah',30,500)+lab('Harrah',1590,520);return s},

/* Masjid Nabawi dari dekat. Kiblat ke selatan (bawah): imam di selatan, jamaah di utaranya. Tiang batang kurma, atap pelepah di sisi selatan & Shuffah di utara. */
nabawi(){const r=rng(41);let s=base('#c5b482');
  s+=blobs(r,'#8ea455',-300,-200,1900,1300,70,90,.3)+blobs(r,'#a99467',-400,-300,2000,1400,60,80,.3);
  s+='<path d="M780,230 C770,60 800,-200 790,-700 M1290,560 C1500,570 1800,540 2400,560 M470,560 C250,580 -100,540 -800,570" stroke="#e6dab4" stroke-width="26" fill="none" opacity=".7" filter="url(#blur3)"/>';
  s+='<rect x="480" y="240" width="640" height="560" fill="#e2d5ae"/>';
  for(let i=0;i<900;i++)s+=`<circle cx="${f1(484+r()*632)}" cy="${f1(244+r()*552)}" r="${f1(.6+r()*1.3)}" fill="${r()<.5?'#b9a77a':'#f4ead0'}" opacity=".7"/>`;
  const st=[];const tiang=(x,y)=>st.push({y,s:`<path d="M${x},${y} l22,9" stroke="rgba(30,18,5,.3)" stroke-width="7"/><path d="M${x},${y} V${y-34}" stroke="#7a5a34" stroke-width="8"/><path d="M${x-3},${y-6}h6M${x-3},${y-14}h6M${x-3},${y-22}h6M${x-3},${y-30}h6" stroke="#57401f" stroke-width="1.3"/>`});
  s+='<rect x="480" y="670" width="640" height="130" fill="#6d5a33" opacity=".2"/><rect x="480" y="240" width="640" height="56" fill="#6d5a33" opacity=".2"/>';
  for(let x=520;x<=1080;x+=80){if(x!==760&&x!==840){tiang(x,682);tiang(x,742)}tiang(x,300)}
  [[230,200,70,26],[250,520,60,22],[260,820,80,26],[560,60,80,20],[1000,50,90,24],[1420,250,70,24],[1440,780,80,28],[900,980,130,30],[560,990,90,22]].forEach(c=>st.push(...houses(r,c[0],c[1],c[2]*1.25,c[3],{col:'#957b5a',k:3,avoid:[[430,190,1290,850],[740,-300,840,220]]})));
  for(let i=0;i<60;i++){const x=-100+r()*1800,y=-60+r()*1150;if(x>440&&x<1290&&y>180&&y<850)continue;if(Math.abs(y-560)<40)continue;st.push(palm(x,y,r,1.25))}
  s+=standing(st);
  s+=noise+lab('Shuffah',560,325,'s')+lab('Kamar-kamar Nabi ﷺ',1215,745,'s')+lab('arah kiblat ↓',560,772,'s');return s},

jalan(){const r=rng(13);let s=base('#c9b583');
  s+=blobs(r,'#8ea455',-300,50,1900,1300,60,80,.3)+blobs(r,'#a99467',-400,-300,2000,1400,50,80,.3);
  s+=terrain([
    {d:'M-800,120 L20,140 L90,330 L10,520 L80,720 L20,920 L70,1500 L-800,1500Z',col:'#57504a',rad:60,amp:60,up:16,freq:.03,rough:.5,seed:5},
    {d:'M-800,-700 H2400 V40 L1650,60 L1450,20 L1250,70 L1050,35 L900,60 L790,20 L660,62 L480,30 L300,66 L100,30 L-800,70Z',col:'#a06a48',rad:110,up:80,seed:21}]);
  s+=`<path d="M800,1500 C790,850 820,700 790,560 S800,300 800,70" stroke="#e8dcb6" stroke-width="13" fill="none" opacity=".9"/>`;
  s+=`<rect x="1090" y="270" width="170" height="125" fill="#8fa553" opacity=".75"/>`;
  const st=[...scatterIn(r,palm,620,490,740,640,16,{s:.5}),...scatterIn(r,palm,1097,284,1253,388,34,{s:.5}),...scatterIn(r,palm,300,700,700,930,40,{s:.5}),...scatterIn(r,palm,920,820,1500,1010,60,{s:.5})];
  st.push({y:270,s:`<rect x="1090" y="265" width="170" height="5" fill="#6b5640"/><rect x="1090" y="262" width="170" height="3" fill="#a88f6a"/>`});
  st.push({y:395,s:`<rect x="1090" y="390" width="170" height="5" fill="#6b5640"/><rect x="1090" y="387" width="170" height="3" fill="#a88f6a"/>`});
  st.push(...houses(r,1330,560,75,44,{col:'#957b5a'}),...houses(r,640,1060,170,110,{col:'#957b5a'}),...houses(r,1000,1080,170,110,{col:'#957b5a'}),...houses(r,410,540,50,20,{col:'#957b5a'}));
  st.push(...scatterIn(r,bush,100,110,1700,1200,190,{s:.4,avoid:[[740,60,860,1100]]}));
  s+=standing(st);
  s+=noise+lab('GUNUNG UHUD',1290,10,'big')+lab("Kebun Mirba'",1175,420,'s')+lab('Bani Haritsah',1330,640,'s')+lab('Madinah ↓',1180,985);return s},

uhud(){const r=rng(21);let s=base('#c4b384');
  s+=blobs(r,'#94a25d',-500,150,2100,1400,150,70,.3)+blobs(r,'#a48d62',-400,200,2000,1400,60,90,.3);
  const wadi='M-800,680 C-300,640 0,670 0,670 C300,620 520,700 800,672 S1180,690 1330,640 S1500,560 1620,590 S2200,650 2400,630';
  s+=`<path d="${wadi}" stroke="#a08d64" stroke-width="64" fill="none" opacity=".5" filter="url(#blur8)"/><path d="${wadi}" stroke="#dccfa9" stroke-width="42" fill="none" opacity=".8" filter="url(#blur3)"/>`;
  for(let i=0;i<16;i++){const x=-60+(i%5)*88+r()*14,y=745+Math.floor(i/5)*62+r()*10;s+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(62+r()*16)}" height="${f1(40+r()*12)}" fill="${r()<.5?'#9db361':'#8fa553'}" opacity=".75" stroke="#7d8f45" stroke-width="1"/>`}
  s+=terrain([
    {d:'M-800,-700 H2400 V110 L1760,130 L1560,165 L1400,140 L1270,172 L1130,138 L1010,168 L925,178 L885,112 L822,40 L758,112 L712,180 L610,150 L500,178 L360,142 L220,172 L60,140 L-160,165 L-800,120Z',col:'#a06a48',rad:72,up:92,seed:31,amp:62}]);
  s+=knoll({e:[1010,540,104,56],col:'#b39567',rad:50,up:24,amp:30,rough:.22,freq:.009,seed:33});
  s+=`<ellipse cx="805" cy="98" rx="9" ry="4.5" fill="#4f7f92"/><ellipse cx="804" cy="97" rx="7.5" ry="3.6" fill="#8cc0d2"/>`;
  s+=`<ellipse cx="868" cy="135" rx="17" ry="7" fill="rgba(0,0,0,.35)"/><path d="M845,128 q12,-20 28,-8 q9,14 -4,22 q-17,6 -24,-14Z" fill="#8f897b" stroke="#55514a" stroke-width="1.2"/><path d="M850,122 q10,-11 20,-5" stroke="#bdb8aa" stroke-width="2.4" fill="none"/>`;
  const st=[...scatterIn(r,tent,520,905,1080,1030,120,{s:.42}),...scatterIn(r,bush,-500,200,2100,1300,260,{s:.34,avoid:[[1010,540,115]]}),...scatterIn(r,palm,-90,735,400,940,46,{s:.45}),...scatterIn(r,palm,1330,800,1700,1000,30,{s:.45})];
  s+=standing(st);
  s+=noise+lab('GUNUNG UHUD',1330,30,'big')+lab("Celah bukit (syi'b)",820,20,'s')+lab("Bukit 'Ainain (bukit pemanah)",1010,617,'s')+lab('Lembah Qanah',235,632,'s')+lab('Perkemahan Quraisy',1190,975,'s')+lab('Ladang kaum muslimin',160,960,'s')+lab('Madinah ↓',1480,985,'s');return s},

/* Hijaz dari Madinah sampai Makkah. Jarak Madinah - Badr direnggangkan sedikit supaya tempat singgahnya terbaca. */
hijaz(){const r=rng(45);let s=base('#dcc796');
  s+=blobs(r,'#c4aa76',-400,-300,2000,1300,70,90,.45);
  for(let i=0;i<90;i++){const x=1150+r()*1000,y=-500+r()*1900,w=40+r()*90;s+=`<path d="M${f1(x)},${f1(y)} q${f1(w/2)},-${f1(8+r()*10)} ${f1(w)},0" stroke="#bfa06c" stroke-width="2" fill="none" opacity=".6"/>`}
  const sea='M-800,-700 H290 L330,-300 C350,-120 400,20 440,150 C480,270 500,330 520,400 C545,500 600,580 660,640 C710,710 730,800 760,880 C790,980 850,1080 900,1180 L980,1500 H-800Z';
  s+=`<path d="${sea}" fill="#e9dcb8" transform="translate(7 4)"/><path d="${sea}" fill="#6f98a8"/><path d="${sea}" fill="#86abb8" transform="translate(-10 0)"/>`;
  for(let i=0;i<80;i++){const x=-500+r()*900,y=-500+r()*1900;s+=`<path d="M${f1(x)},${f1(y)} q8,-5 16,0 t16,0" stroke="#dff0f4" stroke-width="1.6" fill="none" opacity=".7"/>`}
  const jalan=[[430,-260],[505,60],[560,230],[650,335],[690,470],[760,590],[820,740],[930,880]],madinah=[[960,60],[925,108],[862,165],[825,203],[745,240],[712,288],[650,335]],lain=[[930,880],[1015,835],[1075,915]],pantai=[[560,230],[560,340],[600,470],[700,600],[760,590]];
  const R=(L,o=.7)=>`<path d="M${L.map(p=>p.join(',')).join(' L ')}" stroke="#5a3d1f" stroke-width="3" stroke-dasharray="9 8" fill="none" opacity="${o}"/>`;
  const kota=[[960,60,54],[925,108,30],[862,165,30],[825,203,30],[745,240,30],[712,288,30],[650,335,44],[760,590,36],[930,880,52],[1015,835,34],[1075,915,36],[945,560,32]];
  const el=(x,y,a,b)=>`M${f1(x-a)},${f1(y)} a${f1(a)},${f1(b)} 0 1 0 ${f1(2*a)},0 a${f1(a)},${f1(b)} 0 1 0 ${f1(-2*a)},0Z`;let gn='';
  const ruas=[];[jalan,madinah,lain].forEach(L=>{for(let i=1;i<L.length;i++)for(let t=0;t<=1;t+=.1)ruas.push([L[i-1][0]+(L[i][0]-L[i-1][0])*t,L[i-1][1]+(L[i][1]-L[i-1][1])*t])});
  for(let t=-.5;t<1.4;t+=.0042){const x=760+t*290+(r()+r()-1)*185,y=t*1000+(r()-.5)*24,a=9+r()*15,b=10+r()*17;if(r()<.2)continue;
    if(kota.some(k=>Math.hypot(x-k[0],y-k[1])<k[2]+a*.7)||ruas.some(q=>Math.hypot(x-q[0],y-q[1])<a+9))continue;gn+=el(x,y,a,b)}
  s+=terrain([{d:gn,col:'#b0936a',rad:13,amp:30,up:15,freq:.035,rough:.55,seed:47}],{x:150,y:-700,w:1300,h:2200},2);
  s+=R(jalan)+R(madinah)+R(lain,.45)+R(pantai,.4);
  const st=[];[[960,60,30],[930,880,32],[1075,915,16],[650,335,8]].forEach(([x,y,n])=>st.push(...houses(r,x,y,22,n,{col:'#7d6548',k:.55})));
  for(let i=0;i<10;i++)st.push(palm(650+(r()-.5)*70,340+(r()-.5)*30,r,.4));s+=standing(st);
  [["Madinah",960,60,1],["Dzul Hulaifah",925,108],["'Irqu azh-Zhabyah",862,165],["ar-Rauha'",825,203],["ash-Shafra'",745,240],["Dzafiran",712,288],["Badr",650,335,2],["al-Juhfah",760,590],["Buhran",945,560],["Makkah",930,880,1],["Nakhlah",1015,835],["Tha'if",1075,915]].forEach(([n,x,y,b])=>{if(!b)s+=`<circle cx="${x}" cy="${y}" r="6" fill="#3b2a1a" stroke="#fff4dc" stroke-width="2.6"/>`;
    s+=b===2?`<text class="ml" x="${x-28}" y="${y+7}" text-anchor="end">${n}</text>`:`<text class="ml ${b?'':'s'}" x="${x+(b?30:12)}" y="${y+6}">${n}</text>`});
  s+=noise+`<text class="ml" transform="translate(330 560) rotate(62)" text-anchor="middle" style="font-size:34px">Laut Merah</text>`+lab('HIJAZ',1230,420,'big')+lab('↑ Syam',470,-10,'s');return s},

/* Medan Badr. Utara = tepi lembah yang dekat ke Madinah (muslimin), selatan = tepi yang jauh, di balik bukit pasir al-'Aqanqal (Quraisy), barat = pantai. */
badr(){const r=rng(52);let s=base('#cfbd8e');
  s+=blobs(r,'#b39c6c',-500,-100,2100,1400,120,80,.32)+blobs(r,'#e2d3a6',-300,0,1900,1100,60,90,.4);
  s+=`<path d="M2400,40 C1900,60 1600,110 1380,190 S1040,300 800,330 S420,470 250,520 S-300,690 -800,720" stroke="#e8dcb6" stroke-width="12" fill="none" opacity=".75"/>`;
  const wadi='M2400,520 C2000,560 1700,600 1440,570 S1020,560 800,560 S420,620 200,610 S-300,640 -800,600';
  s+=`<path d="${wadi}" stroke="#a7925f" stroke-width="104" fill="none" opacity=".4" filter="url(#blur8)"/><path d="${wadi}" stroke="#e3d5ab" stroke-width="80" fill="none" opacity=".75" filter="url(#blur8)"/>`;
  s+=terrain([
    {d:'M-800,-700 H2400 V-40 L1900,-10 L1600,-50 L1380,10 L1180,-30 L1010,30 L860,-15 L640,30 L420,-25 L200,25 L-60,-25 L-400,15 L-800,-25Z',col:'#8d6d4e',rad:80,up:72,seed:61,amp:58},
    {d:'M2400,150 L1760,190 L1600,300 L1660,430 L1570,560 L1680,740 L1600,960 L1700,1500 H2400Z',col:'#8d6d4e',rad:80,up:64,seed:64,amp:58}]);
  const pasir=(e,seed,up=34)=>knoll({e,col:'#dcc48a',rad:46,up,amp:26,rough:.16,freq:.006,seed});
  s+=pasir([960,800,350,62],71,48)+pasir([420,815,170,38],72,26)+pasir([1420,765,110,36],73,24)+pasir([590,292,104,44],74,26);
  for(let i=0;i<40;i++){const x=650+r()*620,y=772+r()*56;s+=`<path d="M${f1(x)},${f1(y-26)} q${f1(16+r()*14)},-7 ${f1(40+r()*26)},0" stroke="#b79c62" stroke-width="1.8" fill="none" opacity=".55"/>`}
  const av=[[800,470,330],[590,290,120],[960,800,360]];
  const st=[...scatterIn(r,tent,700,905,1230,1020,110,{s:.42}),...scatterIn(r,bush,-500,90,2100,1300,170,{s:.34,avoid:av}),...scatterIn(r,palm,170,380,430,500,46,{s:.5}),...houses(r,300,430,40,16,{col:'#957b5a',k:.8})];
  s+=standing(st);
  s+=noise+lab('BADR',300,350,'big')+lab("Tepi lembah yang dekat",1180,300,'s')+lab("Tepi lembah yang jauh",1330,880,'s')+lab("Bukit pasir al-'Aqanqal",960,868,'s')+lab('Lembah Yalyal',1330,578,'s')+lab('Perkemahan Quraisy',1310,975,'s')+lab('← ke pantai',80,640,'s')+lab('Madinah ↗',1480,120,'s')+lab('Makkah ↓',620,975,'s');return s},

/* lembah umum untuk kejadian di perjalanan (Nakhlah, Dzafiran, al-Juhfah, ash-Shafra', …); nama tempatnya dari naskah: di:Nama */
lembah(){const r=rng(58);let s=base('#cbb886');
  s+=blobs(r,'#a99467',-400,-300,2000,1400,70,80,.3)+blobs(r,'#96a25e',300,-200,1300,1300,36,70,.28);
  s+='<path d="M830,-700 C800,-200 880,120 800,380 S760,760 840,1000 S820,1300 830,1500" stroke="#e8dcb6" stroke-width="60" fill="none" opacity=".5" filter="url(#blur8)"/><path d="M830,-700 C800,-200 880,120 800,380 S760,760 840,1000 S820,1300 830,1500" stroke="#eadfbc" stroke-width="13" fill="none" opacity=".9"/>';
  s+=terrain([
    {d:'M-800,-700 H520 L430,-260 L470,-40 L330,130 L370,330 L240,520 L330,720 L250,930 L360,1140 L300,1500 H-800Z',col:'#937250',rad:100,up:72,seed:81},
    {d:'M2400,-700 H1120 L1200,-280 L1130,-60 L1270,120 L1230,320 L1370,520 L1290,700 L1380,930 L1270,1120 L1360,1500 H2400Z',col:'#8f6d4b',rad:100,up:72,seed:85}]);
  const av=[[700,-400,960,1400],[560,240,1060,720]];
  const st=[...scatterIn(r,palm,450,180,640,330,14,{s:.55}),...scatterIn(r,palm,1020,640,1180,800,14,{s:.55}),...scatterIn(r,bush,380,-200,1230,1200,110,{s:.4,avoid:av})];
  s+=standing(st)+noise;return s},

/* halaman Najasyi di Habasyah: lantai batu bertiang, rumah bundar beratap jerami di sekitarnya */
habasyah(){const r=rng(63);let s=base('#b5aa6c');
  s+=blobs(r,'#7f9448',-400,-300,2000,1400,110,90,.35);
  s+=terrain([{d:'M-800,-700 H2400 V-60 L1800,-20 L1400,-70 L1050,-25 L700,-75 L350,-20 L-100,-70 L-800,-30Z',col:'#6f7d4c',rad:110,up:80,seed:91}]);
  s+='<rect x="520" y="290" width="560" height="430" fill="rgba(30,18,5,.3)" transform="translate(14 10)"/><rect x="520" y="290" width="560" height="430" fill="#c9b48a" stroke="#75603c" stroke-width="6"/>';
  for(let y=0;y<6;y++)for(let x=0;x<8;x++)s+=`<rect x="${526+x*68.6}" y="${296+y*69.8}" width="66" height="67" fill="${(x+y)%2?'#d8c69c':'#cdb98c'}"/>`;
  s+='<path d="M800,724 C800,900 780,1100 800,1500" stroke="#e0d3a4" stroke-width="40" fill="none" opacity=".7" filter="url(#blur3)"/>';
  const st=[];const tiang=(x,y)=>st.push({y,s:`<path d="M${x},${y} l34,14" stroke="rgba(30,18,5,.3)" stroke-width="12"/><rect x="${x-8}" y="${y-62}" width="16" height="62" fill="#a08a63" stroke="#5f4d2e" stroke-width="1.5"/><rect x="${x-12}" y="${y-68}" width="24" height="9" fill="#c4ad80" stroke="#5f4d2e" stroke-width="1.5"/>`});
  [540,670,930,1060].forEach(x=>{tiang(x,310);tiang(x,706)});[440,570].forEach(y=>{tiang(540,y);tiang(1060,y)});
  const tukul=(x,y)=>st.push({y:y+18,s:`<ellipse cx="${x+16}" cy="${y+16}" rx="36" ry="17" fill="rgba(25,18,5,.3)"/><path d="M${x-26},${y-8} V${y+12} Q${x},${y+28} ${x+26},${y+12} V${y-8}Z" fill="#a5834f" stroke="#5f4724" stroke-width="1.5"/><path d="M${x-7},${y+20}V${y}h14v20Z" fill="#3f2c15"/><path d="M${x-38},${y-4} Q${x},${y+16} ${x+38},${y-4} L${x},${y-48}Z" fill="#c9ad66" stroke="#75602f" stroke-width="1.5"/><path d="M${x},${y-48}L${x-18},${y+3}M${x},${y-48}L${x+4},${y+6}M${x},${y-48}L${x+22},${y+2}" stroke="#97803f" stroke-width="1.4"/>`});
  for(let i=0,P=[];i<160&&P.length<26;i++){const x=-60+r()*1720,y=60+r()*980;if((x>430&&x<1180&&y>180&&y<820)||Math.abs(x-800)<70||P.some(p=>Math.hypot(p[0]-x,p[1]-y)<90))continue;P.push([x,y]);tukul(x,y)}
  st.push(...scatterIn(r,bush,-300,30,1900,1200,90,{s:.8,avoid:[[440,200,1170,810],[730,700,870,1300]]}));
  s+=standing(st)+noise+lab('HABASYAH',800,170,'big');return s},

mimpi(){return langitMimpi()+lab('Mimpi Rasulullah ﷺ',800,80,'big')}
};
function langitMimpi(){const r=rng(31);let s=`<rect x="${VB.x}" y="${VB.y}" width="${VB.w}" height="${VB.h}" fill="url(#dreamg)"/>`;
  s+=blobs(r,'#6c5fb0',0,0,1600,1000,14,160,.18);
  for(let i=0;i<300;i++)s+=`<circle cx="${f1(-200+r()*2000)}" cy="${f1(-100+r()*1200)}" r="${f1(.5+r()*1.7)}" fill="#fff" opacity="${(.3+r()*.7).toFixed(2)}"/>`;
  return s}

/* ---------- bangunan 3D sungguhan (CSS) ---------- */
function box3d(x,y,w,d,h,o={}){
  const c=o.col||'#7d6548',F=(st,bg,inner='')=>`<div class="bf" style="${st};background:${bg}">${inner}</div>`;
  return `<div class="box3" style="transform:translate3d(${x}px,${y}px,${o.z||0}px) rotateZ(${o.rot||0}deg)">`+
    `<div class="bsh" style="left:${-w/2}px;top:${-d/2}px;width:${w}px;height:${d}px;transform:translate(${h*.55}px,${h*.35}px)${Math.max(w,d)>150?'':' skew(-20deg)'}"></div>`+
    F(`left:${-w/2}px;top:${-d/2}px;width:${w}px;height:${h}px;transform-origin:50% 0;transform:rotateX(90deg)`,o.back||shade(c,-.45),o.nH)+
    F(`left:${-w/2}px;top:${-d/2}px;width:${h}px;height:${d}px;transform-origin:0 50%;transform:rotateY(-90deg)`,o.west||`linear-gradient(90deg,${shade(c,-.05)},${shade(c,-.2)})`,o.wH)+
    F(`left:${w/2-h}px;top:${-d/2}px;width:${h}px;height:${d}px;transform-origin:100% 50%;transform:rotateY(90deg)`,o.east||`linear-gradient(270deg,${shade(c,-.3)},${shade(c,-.5)})`,o.eH)+
    F(`left:${-w/2}px;top:${d/2-h}px;width:${w}px;height:${h}px;transform-origin:50% 100%;transform:rotateX(-90deg)`,o.south||`linear-gradient(${shade(c,-.15)},${shade(c,-.35)})`,o.sH)+
    F(`left:${-w/2}px;top:${-d/2}px;width:${w}px;height:${d}px;transform:translateZ(${h}px)`,o.top||shade(c,.15),o.tH)+`</div>`}
const band=dir=>`<i class="kband ${dir}"></i>`;
/* Masjid Nabawi kecil, digeser (dx,dy) dari letaknya di peta madinah */
function masjid(dx,dy){const W='#c4ad7e',b=(x,y,...a)=>box3d(x+dx,y+dy,...a);let s=`<div class="yard" style="left:${758+dx}px;top:${522+dy}px;width:84px;height:70px"></div>`;
  s+=b(800,590,84,4,9,{col:W})+b(800,524,84,4,9,{col:W})+b(760,557,4,70,9,{col:W})+b(840,557,4,70,9,{col:W})+b(800,535,76,18,11,{col:'#a68f63',top:'repeating-linear-gradient(90deg,#b8a072 0 6px,#a68f63 6px 7.5px)'});
  [537,557,577].forEach(y=>s+=b(855,y,22,16,13,{col:'#8f7856'}));return s}
const PROPS={
  lahan:propKhandaq,khandaq:propKhandaq,usai:propKhandaq,rumah:propRumah,benteng:propBenteng,khaibar:propKhaibar,puing:propPuing,fath:()=>propKabah(760,560,32,28,36),kabah:propKabahDekat,dalam:propDalam,
  makkah:()=>box3d(800,500,36,32,40,{col:'#161616',top:'#2b2b2b',south:'linear-gradient(#202020,#0e0e0e)',west:'#1d1d1d',east:'#0b0b0b',back:'#101010',rot:-9,
    sH:band('h'),nH:band('hn'),wH:band('vw'),eH:band('ve')+'<i class="kdoor"></i>'}),
  madinah:()=>{let s=masjid(0,0);
    [[560,420],[1080,600],[700,850],[1250,420],[300,560]].forEach(([x,y])=>s+=box3d(x,y,15,15,30,{col:'#7a6548'}));
    return s},
  nabawi:()=>{let s='';const W='#bfa777';
    s+=box3d(800,238,640,9,24,{col:W})+box3d(478,390,9,300,24,{col:W})+box3d(478,710,9,190,24,{col:W})+box3d(1122,520,9,560,24,{col:W})+box3d(800,802,652,9,24,{col:W});
    [520,600,680].forEach(y=>s+=box3d(1185,y,96,66,30,{col:'#9c8460',top:'repeating-linear-gradient(90deg,#b09768 0 12px,#9c8460 12px 15px)'}));
    return s}
};

let TILT=0;
const bgEls={},propEls={};
function setScene(name){
  if(!bgEls[name]){const d=document.createElement('div');d.className='scn';d.innerHTML=`<svg viewBox="${VB.x} ${VB.y} ${VB.w} ${VB.h}" width="${VB.w}" height="${VB.h}" style="position:absolute;left:${VB.x}px;top:${VB.y}px">${SCN[name]()}</svg>`;$('#L-bg').appendChild(d);bgEls[name]=d;
    if(PROPS[name]){const p=document.createElement('div');p.className='scn props';p.innerHTML=PROPS[name]();$('#L-prop').appendChild(p);propEls[name]=p}}
  for(const k in bgEls)bgEls[k].classList.toggle('on',k===name);
  for(const k in propEls)propEls[k].classList.toggle('on',k===name);
  const stg=$('#stage');stg.classList.toggle('night',name.startsWith('mimpi'));
  stg.style.setProperty('--ground',SCN_BG[name]);
  TILT=SCN_TILT[name]||0;world.style.setProperty('--tilt',TILT+'deg');
}
