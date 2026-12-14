'use strict';
/* ================= latar & objek Perjanjian Hudaibiyah =================
   Dimuat setelah riqa-quraizhah.js (memakai samur di sana; elips, garis, jalanDebu di peta-hunain-tabuk.js; BAYANG di objek-hunain-tabuk.js). */
Object.assign(SCN_TILT,{hudaibiyah:32,tsaniyah:34,jalanhud:28});
Object.assign(SCN_BG,{hudaibiyah:'#cbb785',tsaniyah:'#c7b37f',jalanhud:'#dcc796'});
Object.assign(SCN_NAME,{hudaibiyah:'al-Hudaibiyah',tsaniyah:'Tsaniyyatul Murar',jalanhud:'Madinah – Makkah'});

/* tugu batas tanah haram */
const tuguHaram=(x,y)=>({y,s:`<path d="M${x-8},${y} l20,9 h14 l-18,-11Z" fill="rgba(30,18,5,.3)"/><path d="M${x-9},${y} L${x-6},${y-38} H${x+6} L${x+9},${y}Z" fill="#e6dcc2" stroke="#7d6f52" stroke-width="1.8"/><path d="M${x-9},${y-38} h18 l-4,-7 h-10Z" fill="#cdbf9c" stroke="#7d6f52" stroke-width="1.6"/>`});

Object.assign(SCN,{
/* Dari Hudaibiyah, Tsaniyyatul Murar tampak di utara: celah lebar di antara dua gunung, dengan Wadi Marr azh-Zhahran di antaranya.
   Makkah 22 km di timur; batas tanah haram tidak jauh di timur perkemahan. */
hudaibiyah(){const r=rng(401);let s=base('#cbb785');
  s+=blobs(r,'#a99467',-500,-300,2200,1500,90,90,.28)+blobs(r,'#96a25e',-200,180,1700,1100,34,66,.26);
  const w='M-800,300 C-400,250 0,240 360,250 S820,205 1080,225 S1600,170 2400,190';
  s+=`<path d="${w}" stroke="#a7925f" stroke-width="84" fill="none" opacity=".32" filter="url(#blur8)"/><path d="${w}" stroke="#e8dcb4" stroke-width="50" fill="none" opacity=".65" filter="url(#blur8)"/>`;
  s+=jalanDebu('M-800,690 C-300,700 200,760 520,740 S960,600 1180,585 S1800,640 2400,610',10)+jalanDebu('M800,-700 C820,-300 770,-60 790,120 S700,420 690,560',9);
  s+=terrain([
    {d:'M-800,-700 H700 L690,-330 L720,-150 L650,20 L560,120 L420,80 L300,140 L120,90 L-120,150 L-420,110 L-800,150Z',col:'#8a694a',rad:95,up:80,seed:403},
    {d:'M2400,-700 H900 L920,-340 L890,-150 L960,10 L1070,110 L1220,70 L1380,130 L1580,70 L1900,110 L2400,60Z',col:'#8d6c4c',rad:95,up:80,seed:405},
    {d:'M-800,1500 V1080 L-200,1020 L260,1075 L720,1030 L1180,1080 L1700,1020 L2400,1060 V1500Z',col:'#937250',rad:80,up:48,seed:407}]);
  s+=knoll({e:[1590,400,120,70],col:'#8f7050',rad:60,up:38,seed:409,rough:.4,freq:.01});
  /* sumur kecil bertepi batu */
  let sm='';for(let i=0;i<18;i++){const a=i/18*6.283;sm+=`<ellipse cx="${f1(700+Math.cos(a)*29)}" cy="${f1(740+Math.sin(a)*18)}" rx="7" ry="5" fill="${i%3?'#a2957a':'#8b7f66'}" stroke="#5c523f" stroke-width="1.2"/>`}
  s+=`<ellipse cx="700" cy="742" rx="52" ry="33" fill="#a58d5a" opacity=".6" filter="url(#blur3)"/><ellipse cx="700" cy="740" rx="26" ry="15" fill="#3b2f1e"/><ellipse cx="700" cy="743" rx="19" ry="9" fill="#5f93a4"/>`+sm;
  const av=[[630,300,1300,900],[640,690,780,800]];
  const st=[samur(960,400,()=>.5,1.75),...scatterIn(r,(x,y,q,k)=>tent(x,y,q,k),300,360,600,690,30,{s:.5}),
    ...scatterIn(r,samur,-500,330,2100,1000,20,{s:.6,avoid:[[230,300,1340,900]]}),...scatterIn(r,bush,-500,290,2100,1010,150,{s:.42,avoid:[...av,[290,340,620,710]]}),
    ...[[1350,330],[1372,450],[1380,570],[1372,700],[1350,830]].map(([x,y])=>tuguHaram(x,y))];
  return s+standing(st)+noise+lab('Tsaniyyatul Murar',800,60,'')+lab('Sumur',700,800,'s')+lab('Tanah haram →',1490,520,'s')+lab('Makkah →',1540,680,'')+lab('← Jeddah',130,660,'s')},

/* celah bukit yang berat dan berbatu, turun ke tanah datar Hudaibiyah di selatan */
tsaniyah(){const r=rng(421);let s=base('#c7b37f');
  s+=blobs(r,'#a99467',-400,-500,2000,1400,70,80,.3);
  s+=jalanDebu('M620,-700 C700,-460 1000,-320 900,-120 S650,60 720,250 S900,470 820,650 S760,950 800,1500',12);
  s+=terrain([
    {d:'M-800,-700 H480 L560,-420 L760,-240 L700,-80 L520,80 L570,270 L700,420 L640,560 L470,640 L250,610 L-50,680 L-800,640Z',col:'#8a694a',rad:95,amp:60,up:84,freq:.02,rough:.5,seed:423},
    {d:'M2400,-700 H800 L1010,-500 L1140,-260 L1030,-60 L880,60 L900,220 L1060,380 L1010,560 L1130,660 L1400,620 L1800,690 L2400,640Z',col:'#8d6c4c',rad:95,amp:60,up:84,freq:.02,rough:.5,seed:425}]);
  const st=[...scatterIn(r,bush,-300,700,1900,1300,70,{s:.45}),...scatterIn(r,samur,-200,760,1800,1200,10,{s:.6,avoid:[[620,700,1000,1300]]})];
  /* batu-batu di jalannya */
  for(let i=0;i<150;i++){const y=-600+r()*1300,q=[[620,-700],[940,-280],[900,-120],[700,90],[720,250],[860,450],[820,650]];let k=0;while(k<q.length-2&&y>q[k+1][1])k++;
    const t=Math.max(0,Math.min(1,(y-q[k][1])/(q[k+1][1]-q[k][1]))),x=q[k][0]+(q[k+1][0]-q[k][0])*t+(r()-.5)*190,a=5+r()*11;
    st.push({y,s:`<ellipse cx="${f1(x+4)}" cy="${f1(y+4)}" rx="${f1(a*1.2)}" ry="${f1(a*.6)}" fill="rgba(30,18,5,.3)"/><path d="M${f1(x-a)},${f1(y+a*.4)} l${f1(a*.4)},${f1(-a*.9)} ${f1(a*.8)},${f1(-a*.2)} ${f1(a*.7)},${f1(a*.6)} ${f1(-a*.2)},${f1(a*.6)}Z" fill="${r()<.5?'#a08a66':'#8b7657'}" stroke="#5b4930" stroke-width="1.2"/>`})}
  return s+standing(st)+noise+lab('↓ al-Hudaibiyah',960,900,'s')+lab("↑ 'Usfan",560,-620,'s')},

/* peta Hijaz dengan tempat-tempat di jalan Hudaibiyah */
jalanhud(){let s=SCN.hijaz();
  [["'Usfan",826,740],["Kura'ul Ghamim",852,785],['Marr azh-Zhahran',886,828],['al-Hudaibiyah',868,884,1],['Jeddah',775,868,2],['Ghaiqah',618,440,1]].forEach(([n,x,y,k])=>s+=`<circle cx="${x}" cy="${y}" r="6" fill="${n==='al-Hudaibiyah'?'#1d5c45':'#3b2a1a'}" stroke="#fff4dc" stroke-width="2.6"/><text class="ml s" x="${x+(k===2?-12:k?0:12)}" y="${y+(k===1?26:6)}"${k===2?' text-anchor="end"':k?' text-anchor="middle"':''}>${n}</text>`);return s}
});

Object.assign(OBJ2,{
  /* lembar perjanjian, tempat tinta, dan pena */
  surat:[`<svg width="130" height="92" viewBox="0 0 130 92">${BAYANG(62,82,52,7)}<path d="M14 10Q50 2 88 10L96 74Q54 66 20 76Z" fill="#f1e3bf" stroke="#6f5a36" stroke-width="2.4"/><path d="M14 10Q50 2 88 10L89 17Q50 9 15 18Z" fill="#d9c593" stroke="#6f5a36" stroke-width="1.8"/><g stroke="#4a3a22" stroke-width="2" fill="none" stroke-linecap="round"><path d="M26 27Q52 21 80 26M25 37Q54 31 82 36M26 47Q56 41 84 46M27 57Q50 51 68 54"/></g><path d="M102 62h20l3 18q-13 7-26 0Z" fill="#4b3a2a" stroke="#1f140a" stroke-width="2"/><ellipse cx="112" cy="62" rx="10" ry="4" fill="#0d0a08" stroke="#8a6f48" stroke-width="1.6"/><path d="M112 60L124 18" stroke="#1f140a" stroke-width="5" stroke-linecap="round"/><path d="M112 60L124 18" stroke="#c9a25a" stroke-width="2.8" stroke-linecap="round"/></svg>`,-56,-46,0],
  /* sebatang anak panah yang ditancapkan */
  panah1:[`<svg width="40" height="110" viewBox="0 0 40 110">${BAYANG(24,104,14,4)}<path d="M20 104V10" stroke="#2a1a0c" stroke-width="7" stroke-linecap="round"/><path d="M20 104V10" stroke="#c79a5e" stroke-width="4" stroke-linecap="round"/><path d="M20 34L8 24V4L20 14L32 4V24Z" fill="#f3ead2" stroke="#5b4930" stroke-width="2" stroke-linejoin="round"/><path d="M20 14V34" stroke="#5b4930" stroke-width="1.6"/></svg>`,-20,-104,0],
  /* belenggu besi */
  rantai:[`<svg width="120" height="50" viewBox="0 0 120 50">${BAYANG(62,43,50,5)}<g fill="none" stroke="#2c3136" stroke-width="8"><circle cx="20" cy="24" r="14"/><circle cx="100" cy="24" r="14"/></g><g fill="none" stroke="#8f999f" stroke-width="4.4"><circle cx="20" cy="24" r="14"/><circle cx="100" cy="24" r="14"/></g><g fill="none" stroke="#2c3136" stroke-width="5"><ellipse cx="42" cy="28" rx="9" ry="5.5"/><ellipse cx="55" cy="31" rx="9" ry="5.5"/><ellipse cx="68" cy="30" rx="9" ry="5.5"/><ellipse cx="80" cy="27" rx="9" ry="5.5"/></g><g fill="none" stroke="#a9b2b7" stroke-width="2.4"><ellipse cx="42" cy="28" rx="9" ry="5.5"/><ellipse cx="55" cy="31" rx="9" ry="5.5"/><ellipse cx="68" cy="30" rx="9" ry="5.5"/><ellipse cx="80" cy="27" rx="9" ry="5.5"/></g></svg>`,-60,-30,0],
  /* anting hidung unta dari perak */
  anting:[`<svg width="60" height="66" viewBox="0 0 60 66">${BAYANG(32,60,20,4)}<path d="M22 12A20 20 0 1 0 38 12" fill="none" stroke="#5f686e" stroke-width="10" stroke-linecap="round"/><path d="M22 12A20 20 0 1 0 38 12" fill="none" stroke="#e6ecef" stroke-width="5.4" stroke-linecap="round"/><path d="M14 36Q18 48 30 50" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`,-30,-50,0]
});
FLAT_OBJ.add('rantai');
