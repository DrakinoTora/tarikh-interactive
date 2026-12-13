'use strict';
/* ================= latar Perang Hunain, Tha'if, dan Tabuk =================
   Lanjutan peta.js (dimuat setelahnya). Fungsi bantu terrain, houses, palm, box3d, dst. ada di peta.js. */
Object.assign(SCN_TILT,{sekitar:28,hunain:32,thaif:34,petatabuk:26,hijr:34,tabuk:33,tebing:36,istana:33});
Object.assign(SCN_BG,{sekitar:'#dcc796',hunain:'#c9b584',thaif:'#c2b07c',petatabuk:'#dcc796',hijr:'#d3b586',tabuk:'#d8c291',tebing:'#c7b37f',istana:'#c2b691'});
Object.assign(SCN_NAME,{sekitar:"Makkah dan Tha'if",hunain:'Lembah Hunain',thaif:"Tha'if",petatabuk:'Hijaz dan Syam',hijr:'al-Hijr, negeri Tsamud',tabuk:'Tabuk',tebing:"'Aqabah (jalan tebing)",istana:'Istana Heraklius'});
const elips=(x,y,a,b)=>`M${f1(x-a)},${f1(y)} a${f1(a)},${f1(b)} 0 1 0 ${f1(2*a)},0 a${f1(a)},${f1(b)} 0 1 0 ${f1(-2*a)},0Z`;
const garis=(L,o=.7)=>`<path d="M${L.map(p=>p.join(',')).join(' L ')}" stroke="#5a3d1f" stroke-width="3" stroke-dasharray="9 8" fill="none" opacity="${o}"/>`;
const jalanDebu=(d,w=13)=>`<path d="${d}" stroke="#e8dcb6" stroke-width="${w*4}" fill="none" opacity=".45" filter="url(#blur8)"/><path d="${d}" stroke="#eadfbc" stroke-width="${w}" fill="none" opacity=".85"/>`;

Object.assign(SCN,{
/* Makkah – Tha'if. Hunain di timur Makkah, Ji'ranah di timur lautnya, Authas jauh di timur laut (aslinya lebih jauh lagi), Liyyah di selatan Tha'if.
   Nabi ﷺ mendatangi Tha'if dengan memutar lewat timur lalu masuk dari selatan. */
sekitar(){const r=rng(201);let s=base('#dcc796');
  s+=blobs(r,'#c4aa76',-400,-300,2000,1300,70,90,.45)+blobs(r,'#8fa055',900,640,1180,960,16,50,.3);
  const J=[[[330,620],[480,590],[650,540],[740,480],[800,420],[880,395],[960,400]],[[960,400],[1060,480],[1150,600],[1170,760],[1100,890],[1040,830],[1010,740]],[[1010,740],[900,650],[780,590],[650,540]],[[650,540],[560,480],[470,440],[390,520],[330,620]],[[960,400],[1100,300],[1200,210],[1260,130]]];
  const kota=[[330,620,74],[470,440,58],[650,540,66],[800,420,48],[960,400,50],[1010,740,74],[1100,890,62],[1260,120,110]],ruas=[];
  J.forEach(L=>{for(let i=1;i<L.length;i++)for(let t=0;t<=1;t+=.08)ruas.push([L[i-1][0]+(L[i][0]-L[i-1][0])*t,L[i-1][1]+(L[i][1]-L[i-1][1])*t])});
  let gn='',sr='';
  const bebas=(x,y,a)=>!kota.some(k=>Math.hypot(x-k[0],y-k[1])<k[2]+a*.7)&&!ruas.some(q=>Math.hypot(x-q[0],y-q[1])<a+13);
  /* pegunungan menyambung; lembah jalan dan kota dibiarkan terbuka, di sana-sini ada dataran */
  for(let gy=-340;gy<1340;gy+=24)for(let gx=-330;gx<1190;gx+=24){const x=gx+(r()-.5)*20,y=gy+(r()-.5)*20,n=Math.sin(x*.013+y*.004)+Math.sin(y*.017-x*.006+2)+.7*Math.sin((x+y)*.023+1);
    if(n<-.25+Math.max(0,(x-760)/520)||(x>1120&&y<560))continue;const a=13+r()*10,b=12+r()*9;if(bebas(x,y,a+12))gn+=elips(x,y,a,b)}
  /* pegunungan as-Sarat di barat dan selatan Tha'if */
  for(let i=0;i<260;i++){const x=890+gauss(r)*95,y=860+gauss(r)*170,a=13+r()*20,b=12+r()*18;if(kota.some(k=>Math.hypot(x-k[0],y-k[1])<k[2]+a*.7)||ruas.some(q=>Math.hypot(x-q[0],y-q[1])<a+12))continue;sr+=elips(x,y,a,b)}
  s+=terrain([{d:gn,col:'#b0936a',rad:24,amp:46,up:20,freq:.04,rough:.6,seed:203},{d:sr,col:'#93754c',rad:16,amp:34,up:22,freq:.035,rough:.55,seed:204}],{x:-350,y:-350,w:1700,h:1750},2);
  for(let i=0;i<60;i++){const x=1250+r()*900,y=-450+r()*1200,w=40+r()*90;s+=`<path d="M${f1(x)},${f1(y)} q${f1(w/2)},-${f1(8+r()*10)} ${f1(w)},0" stroke="#bfa06c" stroke-width="2" fill="none" opacity=".6"/>`}
  J.forEach((L,i)=>s+=garis(L,i===4?.45:.7));
  const st=[];[[330,620,34,30],[470,440,5,18],[1010,740,24,26],[1100,890,9,18]].forEach(([x,y,n,q])=>st.push(...houses(r,x,y,q,n,{col:'#7d6548',k:.6})));
  [[1010,760,16],[1100,895,12],[800,425,8],[960,405,5]].forEach(([x,y,n])=>{for(let i=0;i<n;i++)st.push(palm(x+gauss(r)*44,y+gauss(r)*20,r,.38))});
  s+=standing(st);
  [['Makkah',330,620,-34],["Ji'ranah",470,440],['Hunain',650,540,0],['Nakhlah',800,420],['Qarn al-Manazil',960,400],["Tha'if",1010,740,-38],['Liyyah',1100,890,28],['Authas',1260,120,0]].forEach(([n,x,y,b])=>{if(b===undefined)s+=`<circle cx="${x}" cy="${y}" r="6" fill="#3b2a1a" stroke="#fff4dc" stroke-width="2.6"/><text class="ml s" x="${x}" y="${y-14}" text-anchor="middle">${n}</text>`;
    else if(b===0)s+=`<circle cx="${x}" cy="${y}" r="6" fill="#3b2a1a" stroke="#fff4dc" stroke-width="2.6"/><text class="ml" x="${x}" y="${y+34}" text-anchor="middle">${n}</text>`;
    else s+=`<text class="ml" x="${x+b}" y="${y+6}"${b<0?' text-anchor="end"':''}>${n}</text>`});
  return s+noise+lab('↑ Madinah',250,120,'s')+lab('NAJD →',1500,330,'big')},

/* Medan Hunain: lembah memanjang barat–timur. Muslimin datang dari barat (Makkah); Hawazin sudah menunggu di celah-celah dan di bagian atas lembah (timur). */
hunain(){const r=rng(211);let s=base('#cdb98a');
  s+=blobs(r,'#a99467',-500,250,2100,760,60,80,.3)+blobs(r,'#96a25e',-300,380,1900,640,26,60,.26);
  const w='M-800,610 C-400,600 -60,580 300,560 S760,530 1000,505 S1400,480 1640,400 S2100,330 2400,300';
  s+=`<path d="${w}" stroke="#a7925f" stroke-width="90" fill="none" opacity=".32" filter="url(#blur8)"/><path d="${w}" stroke="#e6d9b0" stroke-width="54" fill="none" opacity=".7" filter="url(#blur8)"/>`+jalanDebu(w,9);
  s+=terrain([
    {d:'M-800,-700 H2400 V120 L1900,210 L1640,250 L1580,330 L1500,200 L1420,190 L1400,340 L1280,372 L1140,360 L1120,180 L1010,170 L985,382 L860,400 L760,392 L735,215 L630,210 L610,410 L440,425 L240,400 L20,440 L-300,420 L-800,460Z',col:'#8d6d4e',rad:66,amp:60,up:56,seed:213},
    {d:'M-800,1500 V760 L-300,735 L0,705 L250,735 L470,690 L690,680 L705,850 L810,860 L840,672 L1000,655 L1040,830 L1150,838 L1170,640 L1330,615 L1500,600 L1640,520 L1900,470 L2400,430 V1500Z',col:'#937250',rad:66,amp:60,up:46,seed:215}]);
  const av=[[230,440,1440,640]];
  const st=[...scatterIn(r,bush,-500,430,2000,690,60,{s:.36,avoid:av}),...scatterIn(r,palm,-40,520,220,680,10,{s:.45}),...scatterIn(r,bush,640,240,730,380,7,{s:.34}),...scatterIn(r,bush,1010,200,1120,350,7,{s:.34}),...scatterIn(r,bush,710,700,810,840,7,{s:.34}),...scatterIn(r,bush,1040,690,1150,820,7,{s:.34})];
  return s+standing(st)+noise+lab('LEMBAH HUNAIN',860,60,'big')+lab('← Makkah',60,600,'s')+lab("Authas, Tha'if →",1560,480,'s')},

/* Tha'if: kota berpagar tembok. Perkemahan muslimin di timur laut (tempat Masjid Ibnu 'Abbas sekarang). Kebun anggur di selatan dan barat. */
thaif(){const r=rng(221);let s=base('#c3b07c');
  s+=blobs(r,'#8ea455',-400,-200,2000,1300,90,90,.34)+blobs(r,'#a99467',-400,-300,2000,1400,40,80,.28);
  const wj='M-800,1000 C-300,960 60,900 330,820 S760,760 1000,770 S1500,720 2400,760';
  s+=`<path d="${wj}" stroke="#a08d64" stroke-width="70" fill="none" opacity=".35" filter="url(#blur8)"/><path d="${wj}" stroke="#e0d3aa" stroke-width="34" fill="none" opacity=".75" filter="url(#blur3)"/>`;
  s+=terrain([
    {d:'M-800,-700 H120 L60,-330 L150,-90 L40,140 L130,360 L20,560 L90,740 L-80,850 L-800,900Z',col:'#8a6c48',rad:95,up:70,seed:223},
    {d:'M-800,1500 V1120 L-100,1050 L240,960 L560,930 L900,920 L1260,900 L1600,930 L2400,900 V1500Z',col:'#8a6c48',rad:90,up:56,seed:225},
    {d:'M2400,-700 H700 L760,-260 L980,-170 L1260,-210 L1520,-120 L1760,-160 L2400,-60Z',col:'#957651',rad:85,up:56,seed:227}]);
  s+='<rect x="572" y="404" width="336" height="236" fill="#d3c193"/>';
  /* kebun anggur berderet */
  const kebun=(x,y,n,m)=>{s+=`<rect x="${x-16}" y="${y-18}" width="${n*26+20}" height="${m*24+20}" fill="#9aa65a" opacity=".55" stroke="#6b5737" stroke-width="3" stroke-dasharray="4 5"/>`;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const X=x+i*26+(r()-.5)*5,Y=y+j*24+(r()-.5)*4;s+=`<ellipse cx="${f1(X+4)}" cy="${f1(Y+5)}" rx="10" ry="5" fill="rgba(20,30,5,.3)"/><ellipse cx="${f1(X)}" cy="${f1(Y)}" rx="10.5" ry="7" fill="${r()<.5?'#55772f':'#64883a'}"/><circle cx="${f1(X-3)}" cy="${f1(Y+2)}" r="1.9" fill="#5b2d5e"/><circle cx="${f1(X+3)}" cy="${f1(Y+3)}" r="1.9" fill="#5b2d5e"/>`}};
  kebun(210,470,9,5);kebun(230,660,8,4);kebun(540,845,14,3);kebun(1010,845,10,3);
  s+=jalanDebu('M905,470 C1020,420 1150,330 1300,240 S1500,40 1560,-120',8)+jalanDebu('M740,655 C750,720 800,800 820,1000',7);
  const st=[];
  for(const [x,y,n] of [[660,470,14],[760,540,16],[840,470,12],[650,580,10],[830,590,9]])st.push(...houses(r,x,y,44,n,{col:'#9a8260',k:1.35,avoid:[[-999,-999,596,2000],[888,-999,2999,2000],[-999,-999,2999,438],[-999,616,2999,2000]]}));
  st.push(...scatterIn(r,palm,180,640,520,760,12,{s:.5}),...scatterIn(r,bush,0,100,1700,900,110,{s:.4,avoid:[[560,380,930,660],[190,440,480,760],[930,180,1480,600],[520,820,1290,930]]}));
  return s+standing(st)+noise+lab("THA'IF",740,300,'')+lab('Wadi Wajj',1250,745,'s')+lab('Kebun anggur',320,630,'s')+lab('↗ Makkah, lewat Qarn',1430,60,'s')+lab('Liyyah ↓',860,985,'s')},

/* Madinah–Syam dengan tempat-tempat di kisah Tabuk (letak menurut lintang-bujur kira-kira) */
petatabuk(){let s=SCN.syam();
  [['al-Hijr',818,648,12],['Ailah',524,346,-12],["Jarba', Adzruh",586,262,-12],['Dumatul Jandal',1060,320,16],['ar-Rabadzah',1216,912,14]].forEach(([n,x,y,b])=>s+=`<circle cx="${x}" cy="${y}" r="6" fill="#3b2a1a" stroke="#fff4dc" stroke-width="2.6"/><text class="ml s" x="${x+b}" y="${y+(n==='al-Hijr'?-8:6)}"${b<0?' text-anchor="end"':''}>${n}</text>`);
  return s+lab("Pegunungan Thayyi'",1250,600,'s')},

/* al-Hijr: tebing batu pasir dengan rumah-rumah pahatan kaum Tsamud */
hijr(){const r=rng(231);let s=base('#d6b98a');
  s+=blobs(r,'#b98d5c',-500,-300,2100,1400,80,90,.3)+blobs(r,'#ecd9ad',-300,200,1900,1200,50,90,.35);
  s+=jalanDebu('M1560,1500 C1400,1100 1180,860 960,760 S560,640 320,640 S-300,560 -800,520',12);
  s+=terrain([
    {d:'M-800,-700 H2400 V60 L1900,120 L1620,90 L1480,180 L1330,130 L1260,60 L1100,70 L1060,200 L900,222 L700,214 L560,206 L520,90 L380,80 L330,190 L120,210 L-120,160 L-800,190Z',col:'#b9733f',rad:52,amp:64,up:96,seed:233},
    {d:'M1500,470 L1620,400 L1830,420 L1900,560 L1780,680 L1600,660 L1490,580Z',col:'#b9733f',rad:46,amp:64,up:84,seed:235},
    {d:'M-260,360 L-60,320 L70,400 L40,520 L-140,580 L-300,500Z',col:'#b9733f',rad:46,amp:64,up:84,seed:237}]);
  /* muka rumah dipahat: bingkai, undakan di atas, pintu gelap */
  const rumah=(x,y,k=1)=>{const w=54*k,h=78*k;let o=`<path d="M${x-w/2-4},${y} V${y-h} H${x+w/2+4} V${y}Z" fill="#8f5228" opacity=".5"/><path d="M${x-w/2},${y} V${y-h} H${x+w/2} V${y}Z" fill="#d59a62" stroke="#7c4520" stroke-width="1.6"/>`;
    for(let i=0;i<4;i++){const q=w/8;o+=`<path d="M${f1(x-w/2+i*q)},${f1(y-h+26*k-i*5*k)} h${f1(q)} v${f1(6*k)} h${f1(-q)}Z M${f1(x+w/2-i*q-q)},${f1(y-h+26*k-i*5*k)} h${f1(q)} v${f1(6*k)} h${f1(-q)}Z" fill="#8f5228" opacity=".75"/>`}
    return o+`<path d="M${x-w/2},${y-h+36*k} H${x+w/2}" stroke="#7c4520" stroke-width="${3*k}"/><path d="M${x-9*k},${y} V${y-30*k} H${x+9*k} V${y}Z" fill="#23130a"/><path d="M${x-14*k},${y-30*k} L${x},${y-39*k} L${x+14*k},${y-30*k}Z" fill="#b5763f" stroke="#7c4520" stroke-width="1.2"/>`};
  [[640,206,1.05],[760,212,1.2],[880,214,1],[980,206,.85],[200,196,1],[90,198,.85],[1400,160,1],[1700,654,1],[-120,556,.9]].forEach(a=>s+=rumah(...a));
  const st=[...scatterIn(r,bush,-400,260,2000,1300,110,{s:.4,avoid:[[480,360,1150,700]]}),...scatterIn(r,palm,1120,470,1240,540,5,{s:.5})];
  return s+standing(st)+noise+lab('AL-HIJR',800,60,'big')},

/* perkemahan di Tabuk: dataran terbuka, tenda di sekeliling, mata air di tengah (objek) */
tabuk(){const r=rng(241);let s=base('#dcc695');
  s+=blobs(r,'#bfa16c',-500,-400,2100,1400,90,95,.3)+blobs(r,'#8fa055',640,340,980,520,16,50,.36);
  s+=jalanDebu('M1500,1500 C1300,1150 1060,820 900,640 S760,300 700,0 S640,-400 620,-700',11);
  let gn='';[[-100,-60,190,50],[420,-190,170,46],[1180,-170,200,50],[1640,60,150,46],[-260,620,110,60],[1800,760,130,60]].forEach(([x,y,a,b])=>{for(let i=0;i<40;i++)gn+=elips(x+gauss(r)*a*.6,y+gauss(r)*b*.6,16+r()*28,12+r()*18)});
  s+=terrain([{d:gn,col:'#b58a5c',rad:26,amp:34,up:26,freq:.02,rough:.5,seed:243}],{x:-600,y:-420,w:2700,h:1500},2);
  for(let i=0;i<60;i++){const x=-600+r()*2700,y=-100+r()*1300,w=40+r()*90;s+=`<path d="M${f1(x)},${f1(y)} q${f1(w/2)},-${f1(6+r()*8)} ${f1(w)},0" stroke="#b7955c" stroke-width="2" fill="none" opacity=".45"/>`}
  const av=[[500,300,1120,700],[860,560,1160,1000]];
  const st=[...scatterIn(r,tent,120,120,1480,860,230,{s:.5,avoid:av}),...scatterIn(r,palm,660,330,960,372,9,{s:.6}),...scatterIn(r,bush,-300,60,1900,1200,110,{s:.4,avoid:[[120,120,1480,860]]})];
  return s+standing(st)+noise+lab('TABUK',800,60,'big')+lab('↖ Syam',560,-60,'s')+lab('Madinah ↘',1250,960,'s')},

/* jalan tebing: jalan sempit di punggung bukit, lembah lebar di selatannya */
tebing(){const r=rng(251);let s=base('#cbb886');
  s+=blobs(r,'#a99467',-400,-300,2000,1400,70,80,.3)+blobs(r,'#96a25e',-200,640,1800,980,30,70,.28);
  s+=jalanDebu('M2400,820 C1900,800 1500,790 1200,780 S600,790 300,800 S-300,820 -800,830',16);
  s+=terrain([
    {d:'M-800,-700 H2400 V-60 L1800,-20 L1380,-70 L980,-30 L560,-80 L120,-30 L-800,-60Z',col:'#8f6d4b',rad:90,up:60,seed:253},
    {d:'M-800,330 L-300,300 L60,320 L400,300 L800,312 L1200,298 L1560,318 L2400,300 V600 L1900,590 L1600,630 L1330,596 L1050,634 L760,600 L470,632 L180,598 L-200,628 L-800,600Z',col:'#a07a4e',rad:64,amp:66,up:110,rough:.34,seed:255},
    {d:'M-800,1500 V1010 L-100,970 L400,1010 L900,965 L1400,1005 L2400,970 V1500Z',col:'#8f6d4b',rad:80,up:50,seed:257}]);
  s+='<path d="M2400,360 C1900,352 1500,372 1180,352 S620,372 300,352 S-300,366 -800,356" stroke="#4d3518" stroke-width="30" fill="none" opacity=".35" filter="url(#blur3)"/><path d="M2400,356 C1900,348 1500,368 1180,348 S620,368 300,348 S-300,362 -800,352" stroke="#eadcb2" stroke-width="20" fill="none" opacity=".92"/>';
  const st=[...scatterIn(r,bush,-300,680,1900,960,60,{s:.4,avoid:[[200,720,1500,860]]}),...scatterIn(r,bush,-300,60,1900,250,50,{s:.4})];
  return s+standing(st)+noise+lab('jalan tebing',1330,322,'s')+lab('jalan lembah',1330,872,'s')},

/* istana Heraklius: balairung bertiang */
istana(){const r=rng(261);let s=base('#b7ae8a');
  s+=blobs(r,'#8c9a5a',-400,-300,2000,1400,90,90,.3);
  s+='<rect x="470" y="250" width="660" height="500" fill="rgba(30,18,5,.3)" transform="translate(14 10)"/><rect x="470" y="250" width="660" height="500" fill="#d9d1bd" stroke="#6f6550" stroke-width="7"/>';
  for(let y=0;y<7;y++)for(let x=0;x<9;x++)s+=`<rect x="${476+x*72}" y="${256+y*69.7}" width="70.5" height="68" fill="${(x+y)%2?'#e7e0cf':'#c9bfa8'}"/>`;
  s+='<rect x="752" y="256" width="96" height="1240" fill="#7b2340"/><path d="M760,256 V1490 M840,256 V1490" stroke="#d6a436" stroke-width="3"/><rect x="690" y="262" width="220" height="70" fill="#b3a88c" stroke="#6f6550" stroke-width="3"/><rect x="712" y="268" width="176" height="46" fill="#c9bfa8" stroke="#6f6550" stroke-width="2"/>';
  const st=[];const tiang=(x,y)=>st.push({y,s:`<path d="M${x},${y} l44,18" stroke="rgba(30,18,5,.3)" stroke-width="15"/><rect x="${x-10}" y="${y-92}" width="20" height="92" fill="#e9e3d4" stroke="#7d735c" stroke-width="1.5"/><path d="M${x-4},${y-4}V${y-88}M${x+3},${y-4}V${y-88}" stroke="#b7ad95" stroke-width="2"/><rect x="${x-16}" y="${y-100}" width="32" height="11" fill="#d6a436" stroke="#7a5c14" stroke-width="1.5"/><rect x="${x-14}" y="${y-5}" width="28" height="8" fill="#c9bfa8" stroke="#7d735c" stroke-width="1.5"/>`});
  [300,440,580,730].forEach(y=>{tiang(540,y);tiang(650,y);tiang(950,y);tiang(1060,y)});
  [[160,160,90,24],[300,520,60,16],[180,880,110,30],[1420,180,90,24],[1400,600,80,22],[1300,930,110,30],[700,60,140,24]].forEach(c=>st.push(...houses(r,c[0],c[1],c[2],c[3],{col:'#b3a07c',k:2.6,avoid:[[430,120,1180,830],[720,700,880,1500]]})));
  return s+standing(st)+noise}
});

/* tembok Tha'if: empat sisi, menara di sudut, gerbang di sisi selatan */
PROPS.thaif=()=>{const W='#a38a62',H=34;let s='';
  const gigi=(x0,x1,y)=>{let o='';for(let x=x0;x<=x1;x+=22)o+=box3d(x,y,11,5,7,{col:W,z:H});return o};
  s+=box3d(740,412,320,14,H,{col:W,top:'#c4ad80'})+gigi(600,884,408);
  s+=box3d(586,522,14,220,H,{col:W,top:'#c4ad80'})+box3d(894,522,14,220,H,{col:W,top:'#c4ad80'});
  s+=box3d(740,632,320,14,H,{col:W,top:'#c4ad80',sH:`<i style="position:absolute;left:142px;bottom:0;width:36px;height:27px;border-radius:17px 17px 0 0;background:repeating-linear-gradient(90deg,#5a3c1c 0 6px,#43290f 6px 8px);box-shadow:0 0 0 3px #6f5a3a"></i>`})+gigi(600,884,636);
  for(const [x,y] of [[586,412],[894,412],[586,632],[894,632]])s+=box3d(x,y,30,30,52,{col:'#998058',top:'#bfa87b'});
  return s};
