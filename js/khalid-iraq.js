'use strict';
/* ================= latar & objek Khalid bin al-Walid di Iraq (12 H) =================
   Dimuat setelah hudaibiyah.js. Fungsi bantu terrain, houses, palm, bush, box3d di peta.js; elips, garis, jalanDebu di peta-hunain-tabuk.js.
   Peta iraq: x = (bujur - 39) * 95 + 330, y = (35 - lintang) * 92 (kira-kira, bukan hasil ukur). Atas = utara. */
Object.assign(SCN_TILT,{iraq:26,kazhimah:32,sawad:32,hirah:32,anbar:32});
Object.assign(SCN_BG,{iraq:'#dcc796',kazhimah:'#d2bd8a',sawad:'#b6ad74',hirah:'#bfae7a',anbar:'#bcae78'});
Object.assign(SCN_NAME,{iraq:'Iraq',kazhimah:'Kazhimah',sawad:'Sawad Iraq',hirah:'al-Hirah',anbar:'al-Anbar'});

/* titik di peta iraq dari bujur-lintang */
const IQ=(lon,lat)=>[Math.round((lon-39)*95+330),Math.round((35-lat)*92)];
const TEMPAT_IQ=[['Madinah',39.6,24.47,1],['al-Yamamah',46.7,24.6,1],['Dumatul Jandal',39.87,29.81,1],['al-Hafir',45.97,28.43],['Kazhimah',47.6,29.45],['al-Ubullah',47.85,30.5,1],
  ['al-Madzar',47.15,31.85],['al-Walajah',46.3,31.05],['Ullais',45.85,31.35],['al-Hirah',44.37,31.99,1],['al-Mada\'in',44.58,33.09,1],['al-Anbar',43.48,33.38,1],
  ["'Ainut Tamr",43.48,32.57],['al-Firadh',40.9,34.45]];
/* sungai di peta iraq */
const FURAT=[[300,-60],[420,10],[511,51],[600,95],[690,128],[756,149],[790,190],[812,250],[840,290],[900,322],[985,340],[1060,352],[1146,368]],
  DIJLAH=[[720,-60],[760,40],[815,110],[860,176],[905,205],[976,230],[1040,262],[1104,290],[1130,330],[1146,368]],
  SYATH=[[1146,368],[1180,410],[1220,450],[1246,470]];
const halus=L=>{let d=`M${L[0][0]},${L[0][1]}`;for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i];d+=` Q${a[0]},${a[1]} ${f1((a[0]+b[0])/2)},${f1((a[1]+b[1])/2)}`}const z=L[L.length-1];return d+` L${z[0]},${z[1]}`};
const sungai=(L,w)=>{const d=halus(L);return `<path d="${d}" stroke="#9bb07a" stroke-width="${w*5}" fill="none" opacity=".35" filter="url(#blur8)"/><path d="${d}" stroke="#e9dcb8" stroke-width="${w+5}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#6f98a8" stroke-width="${w}" fill="none" stroke-linecap="round"/>`};

function latarIraq(){const r=rng(601);let s=base('#dcc796');
  /* Sawad: tanah subur di antara dua sungai */
  s+=`<path d="M560,30 C700,60 820,90 900,150 S1080,250 1180,330 S1260,420 1250,470 C1150,430 1040,400 960,380 S800,330 740,260 S620,140 560,30Z" fill="#a9b26a" opacity=".55" filter="url(#blur8)"/>`;
  s+=blobs(r,'#c4aa76',-200,400,1300,1500,90,90,.4)+blobs(r,'#9aa75c',650,60,1200,380,40,40,.3);
  /* gurun Nafud dan pasir: garis-garis bukit pasir */
  for(let i=0;i<90;i++){const x=180+r()*900,y=430+r()*520,w=40+r()*80;s+=`<path d="M${f1(x)},${f1(y)} q${f1(w/2)},-${f1(7+r()*9)} ${f1(w)},0" stroke="#bfa06c" stroke-width="2" fill="none" opacity=".55"/>`}
  /* Teluk Persia */
  const tl='M1160,520 L1185,508 L1200,470 L1246,470 L1290,452 L1340,470 L1420,520 L1520,560 L1640,600 L2400,640 V1700 H1500 L1450,980 L1400,880 L1352,800 L1320,740 L1270,640 L1200,580 L1175,545Z';
  s+=`<path d="${tl}" fill="#e9dcb8" stroke="#e9dcb8" stroke-width="12" stroke-linejoin="round"/><path d="${tl}" fill="#7ba2b0" stroke="#6f98a8" stroke-width="5" stroke-linejoin="round"/>`;
  /* pegunungan Zagros di timur laut */
  let gn='';for(let i=0;i<300;i++){const t=r(),x=900+t*700+gauss(r)*45,y=-180+t*620+gauss(r)*40;if(x<980+(y+60)*.9)continue;gn+=elips(x,y,12+r()*18,9+r()*14)}
  s+=terrain([{d:gn,col:'#a88a62',rad:13,amp:30,up:16,freq:.035,rough:.55,seed:603}],{x:700,y:-400,w:1300,h:1100},2);
  s+=sungai(FURAT,6)+sungai(DIJLAH,6)+sungai(SYATH,9);
  const st=[];
  TEMPAT_IQ.forEach(([n,lo,la,k])=>{const [x,y]=IQ(lo,la);if(k)st.push(...houses(r,x,y,10,9,{col:'#7d6548',k:.45}))});
  [[840,280,8],[985,345,6],[1171,414,6],[756,150,5],[756,226,7]].forEach(([x,y,n])=>{for(let i=0;i<n;i++)st.push(palm(x+gauss(r)*24,y+gauss(r)*12,r,.32))});
  s+=standing(st)+noise;
  TEMPAT_IQ.forEach(([n,lo,la])=>{const [x,y]=IQ(lo,la),kiri=['Ullais','al-Walajah',"'Ainut Tamr",'al-Anbar','Dumatul Jandal','al-Hafir'].includes(n);
    s+=`<circle cx="${x}" cy="${y}" r="5.5" fill="#3b2a1a" stroke="#fff4dc" stroke-width="2.4"/><text class="ml s" x="${x+(kiri?-11:11)}" y="${y+(n==='al-Hirah'?-8:6)}"${kiri?' text-anchor="end"':''}>${n}</text>`});
  return s+`<text class="ml" transform="translate(1400 760) rotate(48)" text-anchor="middle" style="font-size:30px">Teluk Persia</text>`+
    `<text class="ml s" transform="translate(640 112) rotate(22)" text-anchor="middle">Furat</text><text class="ml s" transform="translate(950 205) rotate(24)" text-anchor="middle">Dijlah</text>`+
    lab('SAWAD',1010,300,'big')+lab('PERSIA',1300,170,'big')+lab('GURUN',640,640,'big')+lab('SYAM ↖',300,-30,'s')}

/* Kazhimah: tanah gurun berbatu dekat teluk, tanpa air */
function latarKazhimah(){const r=rng(611);let s=base('#d2bd8a');
  s+=blobs(r,'#bda675',-500,-500,2100,1500,120,100,.35);
  const tl='M1700,-700 L1520,-300 L1480,100 L1560,400 L1500,700 L1640,1100 L1700,1500 H2400 V-700Z';
  s+=`<path d="${tl}" fill="#e6d8b0" stroke="#e6d8b0" stroke-width="40" stroke-linejoin="round" filter="url(#blur3)"/><path d="${tl}" fill="#7ba2b0" stroke="#6f98a8" stroke-width="6"/>`;
  for(let i=0;i<70;i++){const x=-300+r()*1700,y=-500+r()*1900,w=40+r()*90;s+=`<path d="M${f1(x)},${f1(y)} q${f1(w/2)},-${f1(7+r()*10)} ${f1(w)},0" stroke="#bc9f6b" stroke-width="2" fill="none" opacity=".5"/>`}
  s+=terrain([{d:'M-800,-700 H500 L420,-420 L250,-300 L-40,-330 L-300,-260 L-800,-280Z',col:'#a7895f',rad:80,up:40,seed:613},{d:'M-800,1500 V1080 L-100,1040 L500,1100 L1000,1060 L1400,1110 V1500Z',col:'#a7895f',rad:80,up:36,seed:615}]);
  const st=[...scatterIn(r,bush,-500,-500,1450,1400,110,{s:.35,avoid:[[350,150,1250,850]]})];
  return s+standing(st)+noise+lab('Teluk Persia →',1380,520,'s')+lab('↑ al-Ubullah',1180,-180,'s')}

/* Sawad: dataran subur, kebun kurma, sawah, saluran air. Sungai besar melintang di utara (y sekitar 160),
   anak sungai bertemu dari timur laut. Muslimin 800,700 · musuh 800,330 · titik bertempur 800,480 · seberang sungai y < 60. */
const SUNGAI_SAWAD='M-800,190 C-300,130 250,210 800,160 S1500,100 2400,150',ANAK_SAWAD='M1700,-700 C1560,-380 1380,-60 1180,140';
function latarSawad(){const r=rng(621);let s=base('#b6ad74');
  for(let i=0;i<90;i++){const x=-500+r()*2600,y=-600+r()*2000;s+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(70+r()*70)}" height="${f1(36+r()*26)}" fill="${['#a5b25c','#98aa55','#c2bc6c','#b0ae62'][i%4]}" opacity=".5" stroke="#8a9348" stroke-width="1" transform="rotate(${f1((r()-.5)*20)} ${f1(x)} ${f1(y)})"/>`}
  s+=blobs(r,'#c9b984',-500,-600,2100,1500,60,100,.35);
  for(const d of ['M-800,980 C-200,950 400,930 1060,1000','M200,180 C230,500 120,800 160,1500','M1400,160 C1420,500 1500,900 1460,1500'])s+=`<path d="${d}" stroke="#e5d8ae" stroke-width="12" fill="none"/><path d="${d}" stroke="#6f98a8" stroke-width="5" fill="none" opacity=".8"/>`;
  for(const [d,w] of [[SUNGAI_SAWAD,96],[ANAK_SAWAD,60]])s+=`<path d="${d}" stroke="#96a76a" stroke-width="${w*2.3}" fill="none" opacity=".35" filter="url(#blur8)"/><path d="${d}" stroke="#e5d8ae" stroke-width="${w+22}" fill="none"/><path d="${d}" stroke="#6f98a8" stroke-width="${w}" fill="none"/><path d="${d}" stroke="#86adbb" stroke-width="${w*.4}" fill="none" opacity=".5"/>`;
  const st=[];
  for(let i=0;i<300;i++){const x=-500+r()*2600,y=-600+r()*2000;if(Math.abs(y-160)<110||Math.hypot(x-1450,y+250)<200&&y<150||hitAvoid({avoid:[[260,240,1340,860]]},x,y))continue;st.push(palm(x,y,r,.42+r()*.2))}
  return s+standing(st)+noise}

/* al-Hirah: kota Arab Nasrani di tepi gurun, Furat di timurnya. Benteng-benteng (propHirah) di sekitar 800,330; al-Khawarnaq 420,420; perkemahan Khalid di selatan 800,720. */
function latarHirah(){const r=rng(631);let s=base('#bfae7a');
  s+=blobs(r,'#cbb987',-500,300,2100,1500,70,110,.45)+blobs(r,'#a5ae68',900,-600,2100,900,50,80,.35);
  const sg='M1500,-700 C1420,-300 1380,0 1300,240 S1180,700 1280,1500';
  s+=`<path d="${sg}" stroke="#96a76a" stroke-width="200" fill="none" opacity=".35" filter="url(#blur8)"/><path d="${sg}" stroke="#e5d8ae" stroke-width="100" fill="none"/><path d="${sg}" stroke="#6f98a8" stroke-width="80" fill="none"/>`;
  for(let i=0;i<60;i++){const x=-500+r()*1300,y=600+r()*900,w=40+r()*90;s+=`<path d="M${f1(x)},${f1(y)} q${f1(w/2)},-${f1(7+r()*10)} ${f1(w)},0" stroke="#b39a68" stroke-width="2" fill="none" opacity=".5"/>`}
  const st=[...houses(r,800,330,140,70,{col:'#9a8260',avoid:[[640,250,960,420]]}),...houses(r,420,420,60,14,{col:'#9a8260'})];
  for(let i=0;i<150;i++){const x=900+r()*1300,y=-600+r()*1300;if(x>1180&&x<1460)continue;st.push(palm(x,y,r,.45))}
  st.push(...scatterIn(r,bush,-500,550,1100,1400,80,{s:.36,avoid:[[480,600,1120,900]]}));
  return s+standing(st)+noise+lab('al-Khawarnaq',420,500,'s')+lab('Furat',1300,-60,'s')+lab('↓ Najaf',600,960,'s')}
PROPS.hirah=()=>{const W='#a38a62',c={col:W,top:'#c4ad80'};let s='';
  [[700,300,70,52,40],[880,290,80,56,44],[790,400,64,48,36],[950,410,56,44,34],[620,400,52,40,32]].forEach(([x,y,w,d,h])=>{s+=box3d(x,y,w,d,h,c)+box3d(x+w/2-8,y-d/2+8,16,16,h+14,{col:'#8f7651',top:'#b9a274'})});
  s+=box3d(420,420,90,60,50,{col:'#b39c70',top:'#d1bd90'})+box3d(420,380,40,20,70,{col:'#a58e62',top:'#c9b486'});return s};

/* al-Anbar: kota bertembok di tepi Furat, dikelilingi parit; muslimin datang dari selatan. Parit: elips pusat 800,380 rx 300 ry 190 */
function latarAnbar(){const r=rng(641);let s=base('#bcae78');
  s+=blobs(r,'#c9b984',-500,-600,2100,1500,70,100,.4);
  const sg='M-800,-120 C-200,-150 300,-170 800,-150 S1600,-60 2400,-120';
  s+=`<path d="${sg}" stroke="#96a76a" stroke-width="220" fill="none" opacity=".35" filter="url(#blur8)"/><path d="${sg}" stroke="#e5d8ae" stroke-width="110" fill="none"/><path d="${sg}" stroke="#6f98a8" stroke-width="88" fill="none"/>`;
  const pr=elips(800,380,300,190);
  s+=`<path d="${pr}" stroke="#8a7350" stroke-width="58" fill="none" opacity=".5"/><path d="${pr}" stroke="#4b3a26" stroke-width="40" fill="none"/><path d="${pr}" stroke="#2e2416" stroke-width="22" fill="none"/>`;
  const st=[...houses(r,800,370,120,60,{col:'#9a8260',avoid:[[700,330,900,420]]})];
  for(let i=0;i<180;i++){const x=-500+r()*2600,y=-600+r()*2000;if(Math.hypot((x-800)/360,(y-380)/240)<1.15||Math.abs(y+140)<90)continue;st.push(y<0?palm(x,y,r,.45):bush(x,y,r,.38))}
  return s+standing(st)+noise+lab('Furat',300,-60,'s')+lab('Parit',800,620,'s')}
PROPS.anbar=()=>{const W='#a38a62',c={col:W,top:'#c4ad80'};let s='';const H=30;
  s+=box3d(800,250,380,12,H,c)+box3d(800,510,380,12,H,c)+box3d(610,380,12,260,H,c)+box3d(990,380,12,260,H,{...c,eH:''});
  for(const [x,y] of [[610,250],[990,250],[610,510],[990,510]])s+=box3d(x,y,30,30,48,{col:'#998058',top:'#bfa87b'});
  s+=box3d(800,380,70,50,46,{col:'#9a8058',top:'#c0a97c'});return s};

Object.assign(SCN,{iraq:latarIraq,kazhimah:latarKazhimah,sawad:latarSawad,hirah:latarHirah,anbar:latarAnbar});
