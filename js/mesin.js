'use strict';
/* ================= renderer ================= */
const L={prop:$('#L-prop'),flat:$('#L-flat'),gfx:$('#L-gfx'),gfx1:$('#L-gfx1'),lbl:$('#L-lbl'),grp:$('#L-grp'),obj:$('#L-obj'),fx:$('#L-fx'),chr:$('#L-chr'),fx1:$('#L-fx1'),tag:$('#L-tag')};
const els=new Map();
function pieces(st){
  const out=[];
  for(const id in st.ents){const e=st.ents[id];
    if(e.k==='c')out.push({key:id,id,layer:L.chr,x:e.px,y:e.py,build:()=>buildTok(id),upd:el=>updTok(el,id,e)});
    else if(e.k==='o')out.push({key:id,id,flat:FLAT_OBJ.has(e.t),layer:FLAT_OBJ.has(e.t)?L.flat:e.t==='angel'?L.chr:L.obj,x:e.x,y:e.y,build:()=>buildObj(e),upd:el=>updObj(el,e)});
    else if(e.k==='g')out.push({key:id+'#'+e.t+e.side,id,flat:true,layer:L.grp,x:e.x,y:e.y,build:()=>buildGrp(e),upd:el=>updGrp(el,id,e)})}
  st.fx.forEach(f=>{const key='fx:'+f.t+JSON.stringify(f.p);out.push({key,layer:FX_STAND.has(f.t)?L.fx:L.gfx,x:null,build:()=>buildFx(f),upd:()=>{}})});
  st.labels.forEach(l=>out.push({key:'lb:'+l.t+l.x+','+l.y,layer:L.lbl,x:l.x,y:l.y,build:()=>div('e',`<div class="sc"><div class="lb">${esc(l.t)}</div></div>`),upd:()=>{}}));
  return out}
/* posisi: rebah di tanah (flat) atau berdiri menghadap kamera */
const XF=(x,y,flat)=>flat?`translate3d(${f1(x)}px,${f1(y)}px,1px)`:STANDXF(x,y);
const STEP=1250;
function renderEnts(st,{instant,from,baru}){
  const want=new Map();pieces(st).forEach(p=>want.set(p.key,p));
  let moved=0;const my=nav;
  for(const [k,el] of els){if(!want.has(k)){els.delete(k);if(instant)el.remove();else{el.style.opacity=0;setTimeout(()=>el.remove(),650)}}}
  for(const [k,p] of want){
    let el=els.get(k);const isNew=!el;
    if(isNew){el=p.build();el.style.opacity=0;p.layer.appendChild(el);els.set(k,el)}
    else if(el.parentNode!==p.layer)p.layer.appendChild(el);
    p.upd(el);el.classList.remove('muncul');
    if(p.x===null){if(isNew){requestAnimationFrame(()=>el.style.opacity=1)}continue}
    const tgt=XF(p.x,p.y,p.flat),fr=from&&from[p.id],pop=baru&&baru.includes(p.id);
    if(instant){el.classList.add('noanim');el.style.transform=tgt;el.style.opacity=1}
    else if(fr){ /* jalur: titik awal > singgahan… > tujuan */
      const pos=q=>{if(Array.isArray(q))return q;const e=st.ents[q.a];return e?[(e.px===undefined?e.x:e.px)+q.dx,(e.py===undefined?e.y:e.py)+q.dy]:[p.x,p.y]};
      const pts=fr.map(pos);el.classList.add('noanim');el.style.transform=XF(pts[0][0],pts[0][1],p.flat);el.style.opacity=1;el.offsetWidth;el.classList.remove('noanim');
      const seq=[...pts.slice(1).map(q=>XF(q[0],q[1],p.flat)),tgt];el.style.transform=seq[0];
      for(let i=1;i<seq.length;i++)setTimeout(()=>{if(my===nav)el.style.transform=seq[i]},i*STEP);
      moved=Math.max(moved,seq.length)}
    else if(isNew||pop){el.classList.add('noanim');el.style.transform=tgt;el.offsetWidth;el.classList.remove('noanim');el.style.opacity=1;if(pop){el.offsetWidth;el.classList.add('muncul')}}
    else{if(el.style.transform!==tgt){moved=Math.max(moved,1);el.style.transform=tgt}el.style.opacity=1}
  }
  if(instant)requestAnimationFrame(()=>requestAnimationFrame(()=>els.forEach(el=>el.classList.remove('noanim'))));
  return moved}

/* camera — dunia dimiringkan (rotateX) dengan perspektif; titik fokus kamera selalu di tengah layar */
const stage=$('#stage'),world=$('#world'),CAMS=[...document.querySelectorAll('.cam')];let TS=1,KS=1,camNow=null;
/* panel disembunyikan (#app.penuh): skala tetap memakai lebar seolah panel ada, supaya yang di atas dan bawah tidak terpotong; petanya saja yang lebih lebar */
function skalaPC(W,H,Z){const s=Math.max(W/1600,H/1000);if(HP||!$('#app').classList.contains('penuh'))return s*Z;
  return Math.max(Math.max((W-410)/1600,H/1000)*Z,W/1600*Math.min(1,Z))}
function camXf(c){const W=stage.clientWidth,H=stage.clientHeight;const s=c.s||skalaPC(W,H,zoomOf(curScene,c.z));
  const th=TILT*Math.PI/180,cos=Math.cos(th),sin=Math.sin(th),P=Math.max(W,H)*1.6;
  const hx=W/2/s;let cx=1600<=2*hx?800:Math.min(1600-hx+120,Math.max(hx-120,c.x));
  const down=H/2/(s*cos*1.12),up=H/2/(s*cos*.88);let cy=Math.min(1000+70-down,Math.max(-560+up,c.y));
  if(!TILT){const hy=H/2/s;cy=1000<=2*hy?500:Math.min(1000-hy,Math.max(hy,c.y))}
  /* proyeksi titik dunia (x,y, tinggi z) ke layar */
  const proj=(x,y,z=0)=>{const dx=(x-cx)*s,dy=(y-cy)*s,dz=z*s;const Y=dy*cos-dz*sin,Z=dy*sin+dz*cos,f=P/(P-Z);return {x:W/2+dx*f,y:H/2+Y*f,f}};
  return {s,cx,cy,P,proj}}
/* --ts: kebalikan zoom, supaya papan nama berukuran tetap di layar */
function setCam(c,instant){const k=camXf(c);KS=HP?KSHP:Math.min(1.35,Math.max(.9,stage.clientHeight/728));TS=KS/k.s;stage.style.setProperty('--ts',TS.toFixed(4));CAMS.forEach(c=>c.classList.toggle('anim',!instant));stage.style.perspective=f1(k.P)+'px';
  const tf=`translate(${f1(stage.clientWidth/2)}px,${f1(stage.clientHeight/2)}px) rotateX(${TILT}deg) scale3d(${k.s.toFixed(4)},${k.s.toFixed(4)},${k.s.toFixed(4)}) translate(${f1(-k.cx)}px,${f1(-k.cy)}px)`;
  CAMS.forEach(c=>c.style.transform=tf);
  const ch=!camNow||camNow.x!==c.x||camNow.y!==c.y||camNow.z!==c.z||camNow.s!==c.s;camNow={...c};return ch}

/* ephemeral layer: bubbles, cards, tags, fx1, highlights */
const ui=$('#ui'),card=$('#card'),big=$('#big'),cover=$('#cover'),pohon=$('#pohon');
let timers=[];
function clearEph(){timers.forEach(clearTimeout);timers=[];ui.innerHTML='';L.fx1.innerHTML='';L.gfx1.innerHTML='';L.tag.innerHTML='';
  card.classList.remove('on','quran');pohon.classList.remove('on');big.classList.remove('on');cover.classList.remove('on');
  document.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'))}
function anchorOf(st,s){if(s.pos)return s.pos;const e=st.ents[s.id];if(!e)return null;return e.px!==undefined?[e.px,e.py]:[e.x,e.y]}
function showBubble(st,s,slide){
  const q=quotesOf(slide.item.text);let text=s.text||q[s.q-1]||q[0]||'';if(!text)return;
  if(text.length>230)text=text.slice(0,230).replace(/\s+\S*$/,'')+' …';
  const ch=s.id&&CH[s.id];const who=s.who||(ch?ch.name:'');
  const b=div('bub'+(ch||s.side?' s-'+(ch?ch.side:s.side):'')+(s.shout?' shout':'')+(s.note?' catat':''),`${who&&!s.note?`<span class="who">${esc(who)}</span>`:''}${esc(text)}`);
  [...ui.children].forEach(x=>{if(x._s===s)x.remove()});b._s=s;
  ui.appendChild(b);
  const a=anchorOf(st,s);const k=camXf(st.kam||st.cam);const W=stage.clientWidth,H=stage.clientHeight;
  const pr=a?k.proj(a[0],a[1]):null;
  let ax=pr?pr.x:W/2,ay=pr?pr.y:H*.3;const small=s.pos||(ch&&ch.anon),E=s.id&&st.ents[s.id];const r=small?7:(E&&(E.lt||E.duo)?33:19)*KS;
  const bw=b.offsetWidth,bh=b.offsetHeight;let below=false;let top=ay-r-12-bh;
  const BA=!HP?8:Math.max(46,...[pohon,card].filter(x=>x.classList.contains('on')).map(x=>x.offsetTop+x.offsetHeight*(x===pohon?+pohon.style.zoom||1:1)+8)),BB=HP?BAWAH()-6:8;
  if(top<BA){below=true;top=ay+(small?19:(E&&E.lt?19:35)*KS+12)}
  if(top+bh>H-BB)top=Math.max(BA,H-BB-bh);
  let left=Math.min(Math.max(8,ax-bw/2),W-8-bw);
  /* dua pembicara berdekatan: balon kedua ditaruh di bawah tokohnya, atau digeser ke samping, supaya tidak menutupi yang pertama */
  const lain=[...ui.querySelectorAll('.bub')].filter(x=>x!==b).map(x=>[x.offsetLeft,x.offsetTop,x.offsetLeft+x.offsetWidth,x.offsetTop+x.offsetHeight]);
  const kena=(l,t)=>lain.some(o=>l<o[2]+6&&l+bw>o[0]-6&&t<o[3]+6&&t+bh>o[1]-6);
  if(lain.length&&kena(left,top)){const bawah=ay+(small?19:(E&&E.lt&&E.duo.v?19:35)*KS+12),C=[];
    if(!below)C.push([left,bawah,true]);lain.forEach(o=>C.push([o[2]+8,top,below],[o[0]-8-bw,top,below]));
    const c=C.find(([l,t])=>l>=8&&l+bw<=W-8&&t>=BA&&t+bh<=H-(HP?BB:50)&&!kena(l,t));if(c){left=c[0];top=c[1];below=c[2]}}
  if(HP){const c=balonHP(st,s,k,ax,ay,bw,bh,small?9:E&&E.lt?33*KS:(E&&E.k==='c'?20:14)*KS+(E&&E.duo&&E.k==='c'?12:0),BA,BB,lain);left=c.l;top=c.t;below=c.below}
  if(!HP&&pohon.classList.contains('on')){const z=pohon.getBoundingClientRect(),o=stage.getBoundingClientRect(),pr=z.right-o.left+10;if(top<z.bottom-o.top+10&&left<pr)left=Math.min(pr,W-8-bw)}
  b.style.left=left+'px';b.style.top=top+'px';b.classList.toggle('below',below);
  b.style.setProperty('--tx',Math.min(Math.max(16,ax-left),bw-16)+'px')}
function showEph(st,slide,delay){
  const e=st.eph;
  e.fx1.forEach(f=>(FX_STAND.has(f.t)?L.fx1:L.gfx1).appendChild(buildFx(f)));
  e.tags.forEach(t=>{const w=div('tagw');w.style.transform=STANDXF(t.x,t.y);w.innerHTML=`<div class="sc"><div class="tag">${esc(t.t)}</div></div>`;L.tag.appendChild(w)});
  const hl=()=>e.hl.forEach(id=>{const ent=st.ents[id];if(!ent)return;
    const ks=ent.k==='g'?[id+'#'+ent.t+ent.side]:[id];ks.forEach(k=>{const el=els.get(k);if(el){el.classList.remove('hl');el.offsetWidth;el.classList.add('hl')}})});
  timers.push(setTimeout(hl,Math.max(0,delay-300)));
  if(e.cover)cover.classList.add('on');
  if(e.pohon)showPohon(e.pohon);
  if(e.big){big.querySelector('span').textContent=e.big;big.classList.add('on')}
  if(e.card){const t=slide.item.text;const q=quotesOf(t);const ref=ayatRef(t);const isQ=!!ref&&(q.length>0||!!KIS.ayat[ref]);
    let text=e.card.text==='*'?plain(t):(e.card.text||(q.length?q.join(' … '):plain(t)));
    card.querySelector('.who').textContent=e.card.who||(isQ?"Al-Qur'an":'Riwayat');
    card.querySelector('.rf').textContent=isQ?ref:'';card.querySelector('.tx').textContent=text;const ar=isQ&&(KIS.ayat[slide.sec.key+'|'+ref]||KIS.ayat[ref]),AR=card.querySelector('.ar');AR.textContent=ar?'﴿ '+ar+' ﴾':'';AR.style.display=ar?'':'none';
    card.classList.toggle('quran',!!isQ);card.classList.add('on')}
  e.say.forEach((s,i)=>timers.push(setTimeout(()=>showBubble(st,s,slide),delay+i*1100)))}

/* bagan silsilah kecil di pojok kiri atas peta */
function showPohon(key){let d=KIS.silsilah[key];if(!d){console.warn('silsilah?',key);return}
  const dead=d.d||[];if(d.k)d=KIS.silsilah[d.k];
  const W=112,H=46,GX=122,GY=74,xs=d.n.map(n=>n[4]),ys=d.n.map(n=>n[5]),w=Math.max(...xs)*GX+W+8,h=Math.max(...ys)*GY+H+14;const N={};d.n.forEach(n=>N[n[0]]={x:n[4]*GX+4+W/2,y:n[5]*GY+4});
  let s='';d.e.forEach(([a,b])=>{const A=N[a],B=N[b],m=(A.y+H+B.y)/2;s+=`<path d="M${A.x} ${A.y+H}V${m}H${B.x}V${B.y}"${d.p?' stroke-dasharray="5 4"':''}/>`});
  (d.s||[]).forEach(([a,b])=>{const A=N[a],B=N[b],y=A.y+H/2;s+=`<path d="M${A.x+W/2} ${y}H${B.x-W/2}" stroke-dasharray="4 3"/>`});
  const boxes=d.n.map((n,i)=>{const q=n[6]||(dead.includes(n[0])?'syahid':''),p=N[n[0]];
    return `<div class="nd s-${n[3]}${q?' mati':''}" style="left:${p.x-W/2}px;top:${p.y}px;width:${W}px;height:${H}px;animation-delay:${(i*.12).toFixed(2)}s"><b>${esc(n[1])}</b>${n[2]?`<small>${esc(n[2])}</small>`:''}${q?`<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M6 8L94 92M94 8L6 92"/></svg><em>${q==='badr'?'tewas di Badr':q}</em>`:''}</div>`}).join('');
  const sp=(d.s||[]).map(([a,b,t])=>`<i style="left:${(N[a].x+N[b].x)/2}px;top:${N[a].y+H/2}px">${esc(t)}</i>`).join('');
  pohon.innerHTML=`<div class="jd">${esc(d.t)}</div><div class="bd" style="width:${w}px;height:${h}px"><svg width="${w}" height="${h}">${s}</svg>${boxes}${sp}</div>`;pohon.style.zoom=HP?Math.min(.8,(stage.clientWidth-44)/w).toFixed(2):'';pohon.classList.add('on')}

/* ================= navigation ================= */
let cur=-1,curScene=null,nav=0,mulaiUlang=false;const cuaca=$('#cuaca');
const capSec=$('#capSec'),capTx=$('#capTx'),prog=$('#prog'),count=$('#count'),chipT=$('#chipT');
function caption(i){const s=SL[i];
  if(!s.sec){capSec.innerHTML='Pembuka';capTx.className='tx';capTx.innerHTML=`${esc(s.item.text)} Klik peta, tekan <b>→</b> / spasi, atau pilih baris di sebelah kanan.`}
  else{capSec.innerHTML=`${s.sec.num?'Bagian '+s.sec.num+' · ':''}${esc(s.sec.title)}`;
    capTx.className='tx'+(s.item.note?' riwayat':'');capTx.innerHTML=fmtS(s.item.text)}
  const nx=cari(i,1),N=$('#capNx');N.innerHTML=nx>i?`<u>${SL[nx].k!==s.k?'Kisah berikutnya':'Berikutnya'}</u>${fmtS(SL[nx].item.text)}`:'';
  $('#cap').scrollTop=capTx.scrollTop=0;capTx.style.animation='none';capTx.offsetWidth;capTx.style.animation='';
  const T=s.k.z-s.k.a;prog.style.width=(s.no/T*100)+'%';count.textContent=`${s.no} / ${T}`;
  chipT.innerHTML=`${esc(STATES[i].di||SCN_NAME[STATES[i].scene]||'')}${s.sec&&s.sec.num?` <small>· Bagian ${s.sec.num}</small>`:''}`;
  listSel(i);
  try{history.replaceState(null,'','#'+s.k.key+'-'+s.no)}catch(_){}
}
/* pindah ke kisah k: tokoh, sampul, judul */
function pakai(k){siapkan(k);KIS=k;CH=k.CH;cover.querySelector('.ar').textContent=k.ar;cover.querySelector('h1').textContent='Kisah '+k.judul;cover.querySelector('.sub').textContent=k.waktu;legenda()}
async function go(i,opt={}){
  i=Math.max(0,Math.min(SL.length-1,i));if(i===cur&&!opt.force)return;
  const ganti=SL[i].k!==KIS;if(ganti)pakai(SL[i].k);const maju=cur>=0&&i>cur&&!ganti;const st=STATES[i];const my=++nav;cur=i;const from=maju?st.eph.from:null,baru=maju?st.eph.baru.filter(id=>!st.eph.from[id]):null;
  clearEph();caption(i);
  if(st.scene!==curScene||ganti||mulaiUlang){mulaiUlang=mulaiUlang||ganti;/* tetap true bila perpindahan ini terpotong klik berikutnya */
    const first=curScene===null;
    if(!first){$('#curtain').classList.add('on');await new Promise(r=>setTimeout(r,400));if(my!==nav)return}
    els.forEach(el=>el.remove());els.clear();mulaiUlang=false;
    setScene(st.scene);curScene=st.scene;cuaca.className=st.cuaca;
    renderEnts(st,{instant:true});setCam(st.kam||st.cam,true);
    /* yang baru datang / dipanggil: sembunyikan dulu, lalu masuk setelah tirai terbuka */
    let n=0;if(maju&&(Object.keys(from).length||baru.length)){[...Object.keys(from),...baru].forEach(id=>els.forEach((el,k)=>{if(k.split('#')[0]===id)el.style.opacity=0}));
      $('#curtain').classList.remove('on');await new Promise(r=>setTimeout(r,450));if(my!==nav)return;n=renderEnts(st,{instant:false,from,baru})}
    $('#curtain').classList.remove('on');
    showEph(st,SL[i],first?300:n?n*STEP:650);
  }else{
    cuaca.className=st.cuaca;const moved=renderEnts(st,{instant:false,from,baru});
    const camMoved=setCam(st.kam||st.cam,false);
    showEph(st,SL[i],Math.max(moved*STEP-100,camMoved?1150:280));
  }
}
/* baris yang tidak dicentang dilewati saat maju/mundur/putar otomatis (tetap bisa dibuka dengan mengekliknya) */
const lewati=new Set();const KUNCI='uhud-lewati';
const idBaris=i=>(SL[i].k.key==='uhud'?'':SL[i].k.key+':')+hash(SL[i].item.text)+'-'+SL[i].item.text.length;
try{const s=new Set(JSON.parse(localStorage.getItem(KUNCI)||'[]'));SL.forEach((x,i)=>{if(x.sec&&s.has(idBaris(i)))lewati.add(i)})}catch(_){}
const simpan=()=>{try{localStorage.setItem(KUNCI,JSON.stringify([...lewati].map(idBaris)))}catch(_){}};
const sisa=(a,z)=>{let n=0;for(let i=a;i<=z;i++)if(SL[i].sec&&!lewati.has(i))n++;return n};
/* sampul kisah yang semua barisnya dilepas ikut dilewati */
const lompat=j=>SL[j].sec?lewati.has(j):!sisa(SL[j].k.a,SL[j].k.z);
function cari(i,d){let j=i+d;while(j>0&&j<SL.length&&lompat(j))j+=d;return j>=SL.length?i:Math.max(0,j)}
const next=()=>go(cari(cur,1)),prev=()=>go(cari(cur,-1));

/* panel: zaman (zamans) > kisah (buku) > bagian (heads) > baris (items). Semuanya bisa diciutkan: klik judulnya. */
const list=$('#list');const items=[],heads=[],buku=[],zamans=[];
(()=>{const frag=document.createDocumentFragment();let zg=null,kh0=null;
  for(const k of window.KISAH){
    const zk=k.zaman||'nabi';let Z=zamans.find(z=>z.key==='zaman:'+zk);
    if(!Z){const d=(window.ZAMAN||[]).find(z=>z.key===zk)||{judul:zk,ar:'',waktu:''};const h=div('zh',`<input type="checkbox" title="Centang / lepas semua kisah di kelompok ini"><div class="jk">${esc(d.judul)}<span>${d.ar}</span><small></small></div><u class="cv"></u>`);
      h.title='Klik untuk menciutkan / membuka kelompok ini';zg=div('zg');Z={h,gr:zg,key:'zaman:'+zk,cb:h.firstChild,a:k.a,z:k.z,ks:[],mau:false,d};zamans.push(Z);frag.append(h,zg);kh0=null}
    Z.z=k.z;Z.ks.push(k);
    if(k.khalifah&&k.khalifah!==kh0){kh0=k.khalifah;zg.appendChild(div('zs',esc((window.KHALIFAH||{})[k.khalifah]||k.khalifah)))}
    const h=div('kh',`<input type="checkbox" title="Centang / lepas semua baris kisah ini"><div class="jk">${esc(k.judul)}<span>${k.ar}</span><small>${esc(k.waktu)} · ${k.MD.secs.length} bagian · ${k.z-k.a} baris</small></div><button type="button" class="mulai" title="Putar kisah ini dari awal">&#9654;</button><u class="cv"></u>`);
    h.title='Klik untuk menciutkan / membuka kisah ini';const kg=div('kg'),b={h,gr:kg,k,key:k.key,cb:h.firstChild,a:k.a,z:k.z,heads:[],mau:true};buku.push(b);zg.append(h,kg);
    const it0=div('it buka','<b>Pembuka</b>');it0.dataset.i=k.a;items[k.a]=it0;b.bc=document.createElement('button');b.bc.type='button';b.bc.className='bc';const bar=div('kb');bar.append(it0,b.bc);kg.appendChild(bar);
    let lastSec=null,gr=null;
    for(let i=k.a+1;i<=k.z;i++){const s=SL[i];
      if(s.sec!==lastSec){lastSec=s.sec;gr=div('gr');const h=div('sh',`<input type="checkbox" title="Centang / lepas semua baris bagian ini"><b>${s.sec.num}</b><span>${esc(s.sec.title)}</span>${s.sec.ref?`<em>${esc(s.sec.ref)}</em>`:''}<u class="cv"></u>`);h.title='Klik untuk menciutkan / membuka bagian ini';
        const o={h,gr,key:k.key+'/'+s.sec.key,cb:h.firstChild,a:i,z:i+s.sec.n-1,mau:false};heads.push(o);b.heads.push(o);kg.append(h,gr)}
      const it=div('it'+(s.item.lvl?' l1':'')+(s.item.note?' nt':''),`<input type="checkbox" title="Lepas centang = dilewati saat diputar"><span class="no">${s.no}</span>${fmt(s.item.text)}${(s.item.ekor||[]).map(t=>`<small class="ek">${fmt(t)}</small>`).join('')}`);it.dataset.i=i;it.firstChild.dataset.c=i;gr.appendChild(it);items[i]=it}}
  list.appendChild(frag);
  list.addEventListener('click',e=>{const T=e.target;if(T.tagName==='INPUT')return;
    const kb=buku.find(b=>b.bc===T);if(kb){ciutBagian(kb);return}
    const hd=T.closest('.sh,.kh,.zh');if(hd){const s=heads.find(h=>h.h===hd)||buku.find(h=>h.h===hd)||zamans.find(h=>h.h===hd);if(T.closest('.mulai')){stopPlay();go(s.a);return}
      lipat(s,!s.ciut,true);if(s.ciut){list.style.scrollBehavior='auto';tampak(s)}return}
    const t=T.closest('[data-i]');if(t){stopPlay();go(+t.dataset.i)}});
  list.addEventListener('change',e=>{const c=e.target;if(c.tagName!=='INPUT')return;const s=heads.find(h=>h.cb===c)||buku.find(h=>h.cb===c)||zamans.find(h=>h.cb===c);
    if(s){for(let i=s.a;i<=s.z;i++)if(SL[i].sec)c.checked?lewati.delete(i):lewati.add(i)}else c.checked?lewati.delete(+c.dataset.c):lewati.add(+c.dataset.c);ubahCentang()});
  $('#cAll').addEventListener('change',e=>{if(e.target.checked)lewati.clear();else SL.forEach((x,i)=>{if(x.sec)lewati.add(i)});ubahCentang()});
})();
function segarCentang(){items.forEach((it,i)=>{if(!SL[i].sec)return;const on=!lewati.has(i);it.firstChild.checked=on;it.classList.toggle('off',!on)});
  [...heads,...buku,...zamans].forEach(s=>{const n=sisa(s.a,s.z),t=s.t??=(()=>{let t=0;for(let i=s.a;i<=s.z;i++)if(SL[i].sec)t++;return t})();s.cb.checked=n===t;s.cb.indeterminate=n>0&&n<t;s.h.classList.toggle('off',!n)});
  const T=SL.length-buku.length,n=T-lewati.size,A=$('#cAll');A.checked=n===T;A.indeterminate=n>0&&n<T;
  $('#phs').textContent=n===T?`${buku.length} kisah · ${T} baris · al-Bidayah wan Nihayah, Zadul Ma'ad, as-Sirah ash-Shahihah, 'Ashr al-Khilafah`:`${n} dari ${T} baris akan diputar, ${T-n} dilewati`}
function ubahCentang(){simpan();segarCentang();if(cur>=0)caption(cur)}
segarCentang();
/* ciut = keadaan sekarang, mau = pilihan pengguna. Yang sedang diputar dibuka sendiri saat dimasuki, lalu kembali ke pilihan pengguna setelah lewat;
   kalau diciutkan pengguna saat sedang diputar, ia tetap ciut. */
const KCIUT='kisah-ciut';let aktif=null,kAktif=null,zAktif=null,baruMuat=true,ingat=null;
try{ingat=JSON.parse(localStorage.getItem(KCIUT))}catch(_){}
function lipat(s,on,user){s.ciut=on;s.gr.hidden=on;s.h.classList.toggle('ciut',on);if(user){s.mau=on;simpanCiut()}}
function simpanCiut(){try{localStorage.setItem(KCIUT,JSON.stringify([...zamans,...buku,...heads].filter(s=>s===kAktif||s===zAktif?s.ciut:s.mau).map(s=>s.key)))}catch(_){}
  buku.forEach(b=>b.bc.textContent=b.heads.every(s=>s.ciut)?'Buka semua bagian':'Ciutkan semua bagian')}
zamans.forEach(z=>z.h.querySelector('small').textContent=`${z.d.waktu} · ${z.ks.length} kisah`);
[...zamans,...buku,...heads].forEach(s=>{if(Array.isArray(ingat))s.mau=ingat.includes(s.key);lipat(s,s.mau)});
/* gulir supaya judul s terlihat (judul menempel di atas, jadi posisinya dihitung dari saudaranya) */
function tampak(s){const top=s.gr.hidden?s.h.offsetTop:s.gr.offsetTop-s.h.offsetHeight;const r=s.gr.previousSibling.getBoundingClientRect(),l=list.getBoundingClientRect();if(r.top<l.top||r.bottom>l.bottom||top<list.scrollTop)list.scrollTop=Math.max(0,top-(s.k?0:60))}
function ciutBagian(b){const on=!b.heads.every(s=>s.ciut);b.heads.forEach(s=>{s.mau=on;lipat(s,on)});simpanCiut();list.style.scrollBehavior='auto';
  if(on||!lastOn||b!==kAktif||!aktif)list.scrollTop=b===kAktif&&aktif?aktif.h.offsetTop-list.clientHeight*.38:b.h.offsetTop;else list.scrollTop=lastOn.offsetTop-list.clientHeight*.38}
let lastOn=null;
function listSel(i){if(lastOn)lastOn.classList.remove('on');const k=SL[i].k;for(let j=k.a;j<=k.z;j++)items[j].classList.toggle('past',j<i);
  const b=buku.find(x=>x.k===k),s=heads.find(h=>i>=h.a&&i<=h.z)||null,z=zamans.find(x=>x.ks.includes(k));
  if(z!==zAktif){if(zAktif){zAktif.h.classList.remove('kini');if(zAktif.mau)lipat(zAktif,true)}zAktif=z;z.h.classList.add('kini');if(z.ciut&&!(baruMuat&&ingat))lipat(z,false)}
  if(b!==kAktif){if(kAktif){kAktif.h.classList.remove('kini');if(kAktif.mau)lipat(kAktif,true)}kAktif=b;b.h.classList.add('kini');if(b.ciut&&!(baruMuat&&ingat))lipat(b,false)}
  if(s!==aktif){if(aktif){aktif.h.classList.remove('kini');if(aktif.mau)lipat(aktif,true)}aktif=s;if(s){s.h.classList.add('kini');if(s.ciut)lipat(s,false)}}
  baruMuat=false;simpanCiut();
  const it=items[i];it.classList.add('on');lastOn=it;if(b.ciut||(s&&s.ciut))return;
  const r=it.getBoundingClientRect(),lr=list.getBoundingClientRect();
  if(r.top<lr.top+95||r.bottom>lr.bottom-60){const far=Math.abs(r.top-lr.top)>lr.height*2;list.style.scrollBehavior=far?'auto':'smooth';list.scrollTop=it.offsetTop-list.clientHeight*.38}}

/* K('x').tanpaQuraisy=true menghilangkan Quraisy dari legenda */
/* legend — pihak tambahan per kisah: K('x').legenda=[['g','Ghathafan'],…] */
function legenda(){$('#legend').innerHTML=[['inf','Infanteri'],['cav','Kavaleri'],['bow','Pemanah']].map(([t,n])=>`<span><b class="s-x">${IC[t]}</b>${n}</span>`).join('')+'<span><b class="s-m"></b>Muslimin</span>'+(KIS.tanpaQuraisy?'':'<span><b class="s-q"></b>Quraisy</span>')+(KIS.legenda||[]).map(([s,n])=>`<span><b class="s-${s}"></b>${n}</span>`).join('')+'<span><u class="s-x"></u>Orang (bukan pasukan)</span>'}

/* controls */
let playT=null;
function stopPlay(){clearTimeout(playT);playT=null;$('#bPlay').classList.remove('on');$('#bPlay').innerHTML='&#9654;&#9654;'}
function tick(){if(cari(cur,1)===cur){stopPlay();return}next();const s=SL[cur];const len=(s.item.text||'').length;playT=setTimeout(tick,Math.min(12000,3800+len*45))}
function togglePlay(){if(playT){stopPlay()}else{$('#bPlay').classList.add('on');$('#bPlay').innerHTML='&#10074;&#10074;';playT=setTimeout(tick,600)}}
$('#bPlay').innerHTML='&#9654;&#9654;';
$('#bNext').onclick=e=>{e.stopPropagation();stopPlay();next()};
$('#bPrev').onclick=e=>{e.stopPropagation();stopPlay();prev()};
$('#bPlay').onclick=e=>{e.stopPropagation();togglePlay()};
stage.addEventListener('click',e=>{if(e.target.closest('#ctrl'))return;stopPlay();next()});
document.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')e.target.blur();
  if(['ArrowRight','PageDown',' ','Enter'].includes(e.key)){e.preventDefault();stopPlay();next()}
  else if(['ArrowLeft','PageUp','Backspace'].includes(e.key)){e.preventDefault();stopPlay();prev()}
  else if(e.key==='Home'){stopPlay();go(KIS.a)}else if(e.key==='End'){stopPlay();go(KIS.z)}
  else if(e.key==='p'||e.key==='P')togglePlay();
  else if((e.key==='m'||e.key==='M')&&!e.ctrlKey&&!e.metaKey)$('#menu').click();
  else if(e.key==='f'||e.key==='F'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}});
let rz,lastWH='';new ResizeObserver(()=>{const wh=stage.clientWidth+'x'+stage.clientHeight;if(wh===lastWH)return;lastWH=wh;if(cur<0)return;const t0=TATA;ukurHP();if(TATA!==t0){tataHP();clearTimeout(rz);rz=setTimeout(()=>{siapkan(KIS);go(cur,{force:true});setTimeout(()=>window.KISAH.forEach(siapkan),900)},160);return}
  setCam(STATES[cur].kam||STATES[cur].cam,true);clearTimeout(rz);rz=setTimeout(()=>{if(!ui.children.length)return;ui.innerHTML='';STATES[cur].eph.say.forEach(s=>showBubble(STATES[cur],s,SL[cur]))},150)}).observe(stage);

$('#capNx').onclick=()=>{stopPlay();next()};
const tataHP=pasangHP();ukurHP();
/* alamat: index.html#badr-12 = kisah Badr baris 12 */
{const m=(location.hash||'').match(/^#(?:([\w-]+)-)?(\d+)$/),k=m&&(m[1]?window.K(m[1]):window.K('uhud'));go(k?Math.min(k.z,k.a+ +m[2]):0)}
setTimeout(()=>window.KISAH.forEach(siapkan),1500);
