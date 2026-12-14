'use strict';
/* ================= latar & objek Perang Dzatur Riqa' dan Bani Quraizhah =================
   Dimuat setelah objek-hunain-tabuk.js. Fungsi bantu terrain, houses, palm, box3d ada di peta.js; elips, garis, jalanDebu di peta-hunain-tabuk.js; BAYANG di objek-hunain-tabuk.js. */
Object.assign(SCN_TILT,{najd:26,riqa:32,samur:34,quraizhah:32,pasar:34});
Object.assign(SCN_BG,{najd:'#dcc796',riqa:'#cbb583',samur:'#c9b584',quraizhah:'#c5b482',pasar:'#c5b482'});
Object.assign(SCN_NAME,{najd:'Madinah dan Najd',riqa:"Dzatur Riqa'",samur:'Lembah samur',quraizhah:'Bani Quraizhah',pasar:'Pasar Madinah'});

/* pohon samur: batang bercabang, tajuk datar seperti payung, berduri */
function samur(x,y,r,s=1){s*=.85+r()*.4;const c=r()<.5?['#5f7438','#7f9350']:['#6b7a3c','#8b9a58'];
  return {y,s:`<g transform="translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(2)})"><ellipse cx="22" cy="8" rx="46" ry="13" fill="rgba(20,25,5,.28)"/><path d="M0 0Q3 -18 -3 -32M1 -14Q12 -26 22 -36M-1 -22Q-12 -32 -24 -38" stroke="#5f4526" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="${c[0]}" stroke="#3c4a1e" stroke-width="1.2"><ellipse cx="-20" cy="-42" rx="24" ry="9"/><ellipse cx="22" cy="-41" rx="25" ry="9"/><ellipse cx="1" cy="-51" rx="30" ry="10"/></g><g fill="${c[1]}"><ellipse cx="-24" cy="-45" rx="14" ry="4"/><ellipse cx="18" cy="-44" rx="14" ry="4"/><ellipse cx="-3" cy="-55" rx="19" ry="5"/></g></g>`}}

Object.assign(SCN,{
/* Madinah – Najd. Nakhl = Wadi al-Hinakiyah, sekitar 100 km di timur (agak ke utara) Madinah; Shirar 3 mil dari Madinah di jalan Irak. */
najd(){const r=rng(301);let s=base('#dcc796');
  s+=blobs(r,'#c4aa76',-400,-300,2000,1300,70,90,.45)+blobs(r,'#8fa055',330,520,500,690,16,44,.36)+blobs(r,'#8fa055',950,410,1090,520,12,36,.28);
  const J=[[[420,600],[520,585],[650,570],[790,525],[900,490],[1010,470]],[[1010,470],[1130,430],[1300,400],[1500,390]]];
  const kota=[[420,600,78],[520,585,40],[1010,470,66],[1100,380,74],[1400,400,130]],ruas=[];
  J.forEach(L=>{for(let i=1;i<L.length;i++)for(let t=0;t<=1;t+=.06)ruas.push([L[i-1][0]+(L[i][0]-L[i-1][0])*t,L[i-1][1]+(L[i][1]-L[i-1][1])*t])});
  const bebas=(x,y,a)=>!kota.some(k=>Math.hypot(x-k[0],y-k[1])<k[2]+a*.7)&&!ruas.some(q=>Math.hypot(x-q[0],y-q[1])<a+12);
  let gn='',hr='',uh='';
  /* pegunungan = punggung-punggung memanjang yang bercabang, jarang di timur (dataran Najd) */
  for(let k=0;k<64;k++){let x=-330+r()*1560,y=-330+r()*1640,t=1.1+gauss(r)*.9;if(x>700&&r()<(x-700)/760)continue;const n=14+r()*26,b0=8+r()*7;
    for(let i=0;i<n;i++){const q=1-Math.abs(2*i/n-1)*.45;for(let m=0;m<2;m++){const a=(b0+r()*8)*q,b=(b0+r()*6)*q,X=x+gauss(r)*15,Y=y+gauss(r)*13;if(bebas(X,Y,a+8))gn+=elips(X,Y,a,b)}x+=Math.cos(t)*13;y+=Math.sin(t)*13;t+=gauss(r)*.34}}
  for(let i=0;i<230;i++){const x=650+gauss(r)*120,y=740+gauss(r)*120,a=12+r()*18,b=11+r()*15;if(bebas(x,y,a+8))hr+=elips(x,y,a,b)}
  for(let i=0;i<40;i++)uh+=elips(425+gauss(r)*60,496+gauss(r)*9,9+r()*9,7+r()*6);
  const bd={x:-350,y:-350,w:1700,h:1750};
  s+=terrain([{d:gn,col:'#b0936a',rad:15,amp:38,up:16,freq:.045,rough:.55,seed:303},{d:hr,col:'#5d554d',rad:14,amp:34,up:10,freq:.05,rough:.5,seed:304},{d:uh,col:'#a06a48',rad:12,amp:36,up:18,freq:.04,rough:.5,seed:305}],bd,2);
  /* Gunung Dzatur Riqa' yang belang */
  [['#9c4a30',1066,352],['#4a443e',1098,346],['#e0d6bf',1130,354]].forEach(([c,x,y],i)=>{let d='';for(let k=0;k<16;k++)d+=elips(x+gauss(r)*17,y+gauss(r)*11,8+r()*8,7+r()*7);s+=terrain([{d,col:c,rad:11,amp:34,up:18,freq:.045,rough:.5,seed:306+i}],{x:960,y:220,w:300,h:240},1)});
  for(let i=0;i<70;i++){const x=1230+r()*900,y=-450+r()*1700,w=40+r()*90;s+=`<path d="M${f1(x)},${f1(y)} q${f1(w/2)},-${f1(8+r()*10)} ${f1(w)},0" stroke="#bfa06c" stroke-width="2" fill="none" opacity=".6"/>`}
  J.forEach((L,i)=>s+=garis(L,i?.4:.7));
  const st=[...houses(r,420,600,28,26,{col:'#7d6548',k:.6})];
  for(let i=0;i<14;i++)st.push(palm(420+gauss(r)*60,610+gauss(r)*26,r,.38));
  for(let i=0;i<10;i++)st.push(palm(1010+gauss(r)*56,484+gauss(r)*18,r,.36));
  st.push(...scatterIn(r,(x,y,q,k)=>tent(x,y,q,k),1310,350,1500,450,16,{s:.42}));
  s+=standing(st);
  [['Madinah',420,600,44,''],['Shirar',520,585,-16,'s'],['Nakhl',1010,470,38,'']].forEach(([n,x,y,d,c])=>s+=`<circle cx="${x}" cy="${y}" r="6" fill="#3b2a1a" stroke="#fff4dc" stroke-width="2.6"/><text class="ml ${c}" x="${x}" y="${y+d}" text-anchor="middle">${n}</text>`);
  return s+noise+lab('Uhud',425,462,'s')+lab("Gunung Dzatur Riqa'",1100,304,'s')+lab('NAJD',1330,620,'big')+lab('Ghathafan',1405,490,'')+lab('↑ Khaibar',330,150,'s')+lab('↓ Makkah',330,960,'s')+lab('Harrah',650,770,'s')},

/* medan: lembah terbuka dengan pohon samur; gunung belang merah, hitam, putih di utara */
riqa(){const r=rng(311);let s=base('#ccb785');
  s+=blobs(r,'#a99467',-500,-200,2100,1400,90,90,.28)+blobs(r,'#96a25e',-300,480,1900,900,30,66,.26);
  const w='M-800,760 C-400,740 -60,700 300,690 S760,730 1000,700 S1400,620 1640,600 S2100,560 2400,540';
  s+=`<path d="${w}" stroke="#a7925f" stroke-width="90" fill="none" opacity=".3" filter="url(#blur8)"/><path d="${w}" stroke="#e6d9b0" stroke-width="54" fill="none" opacity=".6" filter="url(#blur8)"/>`+jalanDebu('M-800,600 C-300,590 100,560 500,540 S1100,520 1400,500 S2000,420 2400,400',8);
  s+=terrain([
    {d:'M-800,-700 H520 L470,-120 L540,40 L430,190 L250,230 L60,200 L-160,250 L-800,230Z',col:'#8d6d4e',rad:80,up:66,seed:313},
    {d:'M2400,-700 H1180 L1230,-60 L1150,80 L1270,210 L1480,230 L1700,190 L2400,220Z',col:'#957651',rad:80,up:66,seed:315},
    {d:'M-800,1500 V1010 L-100,960 L400,1000 L900,960 L1400,1000 L2400,960 V1500Z',col:'#937250',rad:80,up:50,seed:317}]);
  /* gunung belang: satu gunung yang sama digambar tiga warna, lalu dipotong per jalur */
  const G='M420,-330 H1270 L1250,-60 L1180,60 L1200,150 L1090,215 L1000,180 L905,250 L800,205 L700,255 L610,190 L520,215 L450,120 L490,10 L400,-110Z';
  const tepi=[320,560,690,830,960,1090,1400].map((x,i)=>{const p=[];for(let y=-440;y<=360;y+=40)p.push([x+(i&&i<6?-(y-100)*.12+Math.sin(y*.021+i*2)*20+gauss(r)*12:0),y]);return p});
  ['#a34b2f','#47413b','#ddd2ba'].forEach((c,k)=>{const P=[0,1,2,3,4,5].filter(i=>i%3===k).map(i=>'M'+[...tepi[i],...[...tepi[i+1]].reverse()].map(q=>f1(q[0])+','+f1(q[1])).join(' L')+'Z').join('');
    s+=`<clipPath id="rq${k}"><path d="${P}"/></clipPath><g clip-path="url(#rq${k})">${terrain([{d:G,col:c,rad:74,amp:66,up:92,freq:.011,rough:.5,seed:321}],{x:320,y:-440,w:1080,h:800},2)}</g>`});
  const av=[[330,400,1330,800]];
  const st=[...scatterIn(r,samur,-500,330,2000,920,52,{s:.62,avoid:av}),...scatterIn(r,bush,-500,280,2000,1000,150,{s:.42,avoid:av}),...scatterIn(r,bush,330,760,1330,860,14,{s:.4})];
  return s+standing(st)+noise+lab('↙ Madinah',170,530,'s')+lab('Ghathafan →',1470,560,'s')},

/* lembah penuh pohon samur, tempat istirahat siang */
samur(){const r=rng(331);let s=base('#cbb886');
  s+=blobs(r,'#a99467',-400,-300,2000,1400,70,80,.3)+blobs(r,'#96a25e',100,0,1500,1100,46,70,.28);
  s+=jalanDebu('M2400,120 C1800,140 1400,200 1160,330 S760,760 420,820 S-300,900 -800,930',11);
  s+=terrain([
    {d:'M-800,-700 H2400 V-40 L1900,10 L1480,-50 L1040,0 L620,-60 L200,-10 L-240,-60 L-800,-20Z',col:'#937250',rad:100,up:72,seed:333},
    {d:'M-800,1500 V1060 L-200,1090 L300,1050 L800,1095 L1300,1050 L2400,1085 V1500Z',col:'#8f6d4b',rad:90,up:60,seed:335}]);
  const av=[[620,330,980,690]],st=[...scatterIn(r,bush,-300,60,1900,1040,90,{s:.6,avoid:av})],P=[];
  for(let i=0;i<900&&P.length<64;i++){const x=-260+r()*2120,y=90+r()*950;if((x>600&&x<1000&&y>310&&y<740)||P.some(p=>Math.hypot(p[0]-x,(p[1]-y)*1.5)<128))continue;P.push([x,y]);st.push(samur(x,y,r,1.3))}
  return s+standing(st)+noise},

/* Dari Masjid Nabawi (barat laut) ke perkampungan Bani Quraizhah di dataran tinggi Madinah (tenggara) */
quraizhah(){const r=rng(341);let s=base('#c7b685');
  s+=blobs(r,'#a99467',-500,-400,2100,1400,80,90,.28)+blobs(r,'#8ea455',-100,-60,1500,1100,90,80,.34);
  const bt='M640,1500 C610,1240 520,1060 470,900 S360,620 300,480 S200,160 150,-60 S60,-400 40,-700';
  s+=`<path d="${bt}" stroke="#a08d64" stroke-width="34" fill="none" opacity=".45" filter="url(#blur8)"/><path d="${bt}" stroke="#ded2ac" stroke-width="20" fill="none" opacity=".9" filter="url(#blur3)"/><path d="${bt}" stroke="#7fb0bf" stroke-width="5" fill="none" opacity=".85"/>`;
  s+=terrain([
    {d:'M2400,-700 H1500 L1440,-380 L1500,-120 L1420,110 L1490,330 L1410,520 L1480,720 L1390,880 L1250,960 L1120,1050 L980,1030 L860,1110 L900,1500 H2400Z',col:'#57504a',rad:60,amp:60,up:18,freq:.03,rough:.5,seed:5},
    {d:'M-800,-700 H-170 L-120,-300 L-200,0 L-110,260 L-190,520 L-100,800 L-170,1100 L-120,1500 H-800Z',col:'#57504a',rad:60,amp:60,up:18,freq:.03,rough:.5,seed:6}]);
  s+='<path d="M472,190 C560,250 620,300 690,380 S860,520 980,560 S1120,620 1180,640 M430,220 C420,420 520,700 640,1000 M388,180 C300,190 150,190 0,160" stroke="#e6dab4" stroke-width="8" fill="none" opacity=".72"/>';
  const av=[[430,180,80],[640,330,56],[1120,600,40],[880,640,120],[760,480,60],[1010,470,66],[1220,490,66],[1190,690,66],[1330,620,60],[1060,570,90]],st=[];
  [[330,250,60,28],[540,90,64,30],[300,60,60,26],[600,230,54,24],[560,420,56,18],[380,400,54,18],[740,180,50,14],[660,760,60,14],[900,250,50,12],[520,880,54,12],[1120,540,90,26],[1240,610,70,20]].forEach(c=>st.push(...houses(r,c[0],c[1],c[2],c[3],{col:'#957b5a',avoid:av})));
  const jalan=[[472,190],[560,250],[620,300],[690,380],[780,460],[880,525],[980,560],[1080,600],[1180,640]];
  for(let i=0;i<46;i++){const cx=-60+r()*1440,cy=-40+r()*1040;if(hitAvoid({avoid:av},cx,cy)||jalan.some(q=>Math.hypot(q[0]-cx,q[1]-cy)<60))continue;
    s+=`<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="66" ry="42" fill="#7f9a48" opacity=".34" filter="url(#blur8)"/>`;
    for(let j=0;j<10;j++){const x=cx+gauss(r)*80,y=cy+gauss(r)*44;if(!hitAvoid({avoid:av},x,y)&&!jalan.some(q=>Math.hypot(q[0]-x,q[1]-y)<32))st.push(palm(x,y,r,.5))}}
  st.push(...scatterIn(r,bush,-300,-300,1500,1200,130,{s:.34,avoid:av}));
  return s+standing(st)+noise+lab('Masjid Nabawi',430,130,'s')+lab('Bani Ghanm',640,300,'s')+lab('Pasar',270,170,'s')+lab('BANI QURAIZHAH',1190,395,'')+lab("Bi'r Anna",905,705,'s')+lab('Harrah',1590,560)+lab('Harrah',-330,430)+lab('↑ Uhud',560,-190,'s')+lab("↓ Quba'",500,1010,'s')},

/* pasar Madinah: tanah lapang dengan tiga parit yang digali */
pasar(){const r=rng(351);let [s,st]=kampung(r,[430,200,1170,880]);
  s+='<path d="M800,860 C805,960 790,1200 800,1500 M240,640 C420,720 600,720 800,700 S1180,660 1500,600" stroke="#e6dab4" stroke-width="28" fill="none" opacity=".6" filter="url(#blur3)"/>';
  [390,480,570].forEach((y,k)=>{const x0=590+k*8,x1=1000-k*6;
    s+=`<path d="M${x0-6},${y+26} H${x1+6}" stroke="#8f7848" stroke-width="30" opacity=".35" stroke-linecap="round" filter="url(#blur3)"/><path d="M${x0},${y} H${x1}" stroke="#ead9aa" stroke-width="34" stroke-linecap="round"/><path d="M${x0},${y} H${x1}" stroke="#8a6637" stroke-width="29" stroke-linecap="round"/><path d="M${x0+2},${y+4} H${x1-2}" stroke="#4a3217" stroke-width="20" stroke-linecap="round"/>`;
    for(let i=0;i<150;i++){const x=x0+r()*(x1-x0),v=r();s+=`<ellipse cx="${f1(x)}" cy="${f1(y+33-v*12)}" rx="${f1(3+r()*7)}" ry="${f1(2+r()*3)}" fill="${v<.35?'#a3824d':v<.7?'#c5a56c':'#dcc28c'}" opacity=".9"/>`}});
  /* lapak beratap pelepah di pinggir */
  [[470,300],[470,470],[480,640],[1120,330],[1125,500],[1110,660]].forEach(([x,y])=>st.push({y,s:`<path d="M${x-30},${y} l26,14 h62 l-8,-16Z" fill="rgba(30,18,5,.28)"/><path d="M${x-30},${y} v-34 M${x+30},${y} v-34 M${x-22},${y-14} v-32 M${x+38},${y-14} v-32" stroke="#6b4a22" stroke-width="4"/><path d="M${x-38},${y-32} L${x-26},${y-50} H${x+46} L${x+36},${y-32}Z" fill="#8b8a45" stroke="#4b4a20" stroke-width="1.8"/><path d="M${x-24},${y-33} l11,-16 M${x-8},${y-33} l11,-16 M${x+8},${y-33} l11,-16 M${x+24},${y-33} l11,-16" stroke="#656424" stroke-width="1.8"/>`}));
  return s+standing(st)+noise}
});

/* Masjid Nabawi di barat laut; enam benteng kecil Bani Quraizhah di tenggara */
PROPS.quraizhah=()=>{let s=masjid(-370,-380);
  [[1010,470,48,38,36],[1105,505,18,18,44],[1220,490,52,40,38],[1330,620,44,36,34],[1190,690,50,38,36],[1270,560,18,18,42],[1085,650,17,17,40]].forEach(([x,y,w,d,h])=>{const c={col:'#8a7350',top:'#b59c6e'};s+=box3d(x,y,w,d,h,c);if(w>30)s+=box3d(x+w/2-7,y-d/2+7,16,16,h+14,{col:'#7d6647',top:'#b59c6e'})+box3d(x-w/2+6,y+d/2-6,13,13,h+7,{col:'#7d6647',top:'#b59c6e'})});return s};

Object.assign(OBJ2,{
  /* kaki dibalut kain diwakili gulungan dan potongan kainnya */
  perban:[`<svg width="120" height="70" viewBox="0 0 120 70">${BAYANG(62,60,50,7)}<path d="M8 46Q30 30 54 42T112 34L110 48Q84 58 56 54T12 60Z" fill="#efe6cf" stroke="#7d6f52" stroke-width="2.2"/><path d="M18 50Q34 42 54 48M66 50Q86 50 102 42" stroke="#b5a583" stroke-width="2" fill="none"/><ellipse cx="40" cy="26" rx="20" ry="16" fill="#e2d6b8" stroke="#7d6f52" stroke-width="2.2"/><path d="M40 26m-11 0a11 9 0 1 1 11 9a7 5 0 1 1 4-8" stroke="#9c8d6a" stroke-width="2" fill="none"/><path d="M76 8L104 14 98 30 72 24Z" fill="#b9755a" stroke="#5a2c1a" stroke-width="2"/></svg>`,-60,-40,0],
  /* kain bendera yang ditambal */
  tambal:[`<svg width="120" height="100" viewBox="0 0 120 100">${BAYANG(52,94,36,5)}<path d="M18 94V6" stroke="#4a3217" stroke-width="6" stroke-linecap="round"/><path d="M20 10Q46 2 68 12T112 10L108 60Q84 70 64 60T20 62Z" fill="#f2ecdc" stroke="#6f6550" stroke-width="2.2"/><g stroke="#3d2a14" stroke-width="1.6" stroke-dasharray="4 3"><path d="M36 18L56 20 54 38 34 36Z" fill="#b9755a"/><path d="M72 30L94 26 96 46 76 50Z" fill="#7c8f6a"/><path d="M46 44L64 46 62 58 46 56Z" fill="#c9a25a"/></g></svg>`,-18,-94,0],
  /* sarang dengan dua butir telur: pengganti gambar burung (tidak menggambar makhluk bernyawa) */
  sarang:[`<svg width="100" height="60" viewBox="0 0 100 60">${BAYANG(54,50,40,7)}<path d="M8 26Q14 54 50 54T92 26Q72 36 50 36T8 26Z" fill="#8a6434" stroke="#3f2a10" stroke-width="2.4"/><ellipse cx="50" cy="26" rx="42" ry="13" fill="#4d3416" stroke="#3f2a10" stroke-width="2.4"/><ellipse cx="42" cy="25" rx="9" ry="6.5" fill="#efe6cf" stroke="#8a7a58" stroke-width="1.4"/><ellipse cx="58" cy="26" rx="9" ry="6.5" fill="#e6dabc" stroke="#8a7a58" stroke-width="1.4"/><path d="M4 30L24 40M14 46L40 44M62 48L88 40M74 34L98 26M30 52L54 50M10 22L30 18M70 16L94 24" stroke="#c19a5c" stroke-width="2.4" stroke-linecap="round"/></svg>`,-50,-34,0],
  tongkat:[`<svg width="130" height="60" viewBox="0 0 130 60"><path d="M8 50Q60 34 118 10" stroke="#3b2510" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M8 50Q60 34 118 10" stroke="#a8743c" stroke-width="4.8" fill="none" stroke-linecap="round"/></svg>`,-65,-30,0],
  /* sapu tangan halus */
  sapu:[`<svg width="90" height="70" viewBox="0 0 90 70">${BAYANG(48,62,36,5)}<path d="M8 16L62 6L84 42L28 60Z" fill="#e9f3ec" stroke="#4f7a63" stroke-width="2.4" stroke-linejoin="round"/><path d="M16 20L60 12L76 40L32 53Z" fill="none" stroke="#7fb096" stroke-width="2"/><path d="M34 16Q44 34 58 45M22 18Q32 38 42 51" stroke="#b9d6c5" stroke-width="2.2" fill="none"/></svg>`,-45,-35,0],
  /* pakaian sutra hadiah */
  sutra:[`<svg width="110" height="106" viewBox="0 0 110 106">${BAYANG(58,99,38,6)}<path d="M40 8H70L92 22L106 58L88 64L82 48L88 98H22L28 48L22 64L4 58L18 22Z" fill="#c9a63a" stroke="#5f4a0f" stroke-width="2.4" stroke-linejoin="round"/><path d="M48 8L55 22L62 8M55 22V98M36 30Q46 60 34 96M74 30Q64 60 76 96" stroke="#fff0b0" stroke-width="2.4" fill="none"/></svg>`,-55,-98,0],
  /* bantal kulit alas duduk di punggung keledai */
  bantal:[`<svg width="110" height="62" viewBox="0 0 110 62">${BAYANG(58,54,46,6)}<path d="M10 22Q24 8 55 10T100 22Q108 40 96 50Q56 58 14 50Q2 38 10 22Z" fill="#9a6436" stroke="#3f2410" stroke-width="2.6"/><path d="M18 24Q54 14 92 24M16 46Q54 52 94 46" stroke="#d9a566" stroke-width="2.4" stroke-dasharray="5 4" fill="none"/></svg>`,-55,-36,0],
  /* uang perak satu uqiyah */
  perak:[`<svg width="90" height="62" viewBox="0 0 90 62">${BAYANG(48,54,38,6)}${[[26,44],[46,48],[64,43],[36,36],[54,37],[45,27]].map(([x,y])=>`<ellipse cx="${x}" cy="${y+3}" rx="13" ry="7" fill="#6f777d"/><ellipse cx="${x}" cy="${y}" rx="13" ry="7" fill="#dfe5e8" stroke="#6f777d" stroke-width="1.6"/><ellipse cx="${x}" cy="${y}" rx="7.5" ry="3.8" fill="none" stroke="#9aa3a9" stroke-width="1.3"/>`).join('')}</svg>`,-45,-40,0]
});
['perban','tongkat','sapu'].forEach(t=>FLAT_OBJ.add(t));
