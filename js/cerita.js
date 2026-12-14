'use strict';
/* ================= data ================= */
/* CH = tokoh kisah yang sedang dipakai; KIS = kisah yang sedang diputar */
let CH={},KIS=null;
for(const k of window.KISAH){k.CH={};const anon=k.tanpaNama.trim().split(/\s+/);
  k.tokoh.trim().split('\n').forEach(l=>{const p=l.split('|');if(p.length>=4)k.CH[p[0].trim()]={ar:p[1],name:p[2],side:p[3].trim(),anon:anon.includes(p[0].trim())}})}
const SIDE_LBL={m:'syahid',n:'',w:'syahid',y:'gugur'};

/* $BF = dua pasukan bercampur dalam pertempuran; kilatan pedang muncul di titik kontak prajurit, bukan di tengah layar */
const MACROS={BF:'M*melee Q*melee fx:tempur@M'};
/* singkatan milik satu kisah: K('x').makro={NAMA:'token token …'}, dipakai sebagai $NAMA */
let MK={};

function parseMD(md){
  const secs=[];let cur=null,ref='';
  for(const raw of md.split(/\r?\n/)){
    let m;
    if(!cur&&(m=raw.match(/^\*\*Rujukan:\*\*\s*(.+)$/))){ref=m[1];continue}
    if(m=raw.match(/^##\s+(\d+)\.\s+(.+?)\s*(?:\(([^()]*[جص]\s*\d[^()]*)\))?\s*$/)){cur={key:m[1],num:m[1],title:m[2],ref:m[3]||'',items:[]};secs.push(cur);continue}
    if(/^\*\*(Catatan sumber|Teks Arab ayat)\*\*/.test(raw)){break /* catatan sumber tidak masuk slide */}
    if(!cur)continue;
    if(m=raw.match(/^(\s*)-\s+(.+)$/)){cur.items.push({lvl:m[1].length?1:0,text:m[2]});continue}
    if(m=raw.match(/^>\s*(.+)$/))cur.items.push({lvl:0,text:m[1],note:true});
  }
  return {secs,ref};
}
function parseDSL(src){
  const b={};let k=null;
  for(const l of src.split(/\r?\n/)){const t=l.trim();if(!t||t.startsWith('//'))continue;
    const m=t.match(/^==\s*(\S+)/);if(m){k=m[1];b[k]=[];continue}
    if(k)b[k].push(t)}
  return b;
}

const quotesOf=t=>{const q=[];t.replace(/"([^"]+)"/g,(_,a)=>q.push(a.replace(/,$/,'')));return q};
const ayatRef=t=>{const m=t.match(/\(([^()]*?:\s*\d+(?:\s*[–-]\s*\d+)?)\)/);if(m)return m[1];/* surat utuh tanpa nomor ayat, mis. (an-Nashr) */return Object.keys((KIS&&KIS.ayat)||{}).find(k=>!/\d/.test(k)&&t.includes('('+k+')'))||''};
/* keterangan sumber dalam kurung: tetap tampil di panel, tidak ikut ke slide */
const SUMBER=/\s*\((?:(?:HR|ص|ج|riwayat|lihat bagian|Ibnu Ishaq|Musa bin 'Uqbah|jalur yang sama|tambahan riwayat|al-Baihaqi|Ibnu Hisyam|asalnya di|al-Bukhari|Muslim|Malik;|Ahmad,|Abu Dawud|Abdurrazzaq|al-Hakim|al-Bazzar|an-Nasa'i|at-Tirmidzi|ad-Darimi|Ibnu Sa'd|Ibnu Jarir|al-Waqidi|an-Nawawi|catatan pentahqiq|mursal|sanadnya|shahih dengan|hadits puasanya|tanggalnya dari|dari Zaid bin Tsabit|kisahnya di bagian)[^)]*|al-Bara'|'Umar, dalam riwayat Muslim)\)/g;
/* rujukan di ujung butir: "→ ص 12" atau "→ Zad ج 3 ص 45; al-'Umari ج 2 ص 6" */
const SANAD=/\s+Sanadnya [^.]*\./g;
const RUJUK=/\s*→\s*([^→]*ص[^→]*)$/;
const plain=t=>t.replace(/\*\*(.+?)\*\*/g,'$1').replace(/\*(.+?)\*/g,'$1').replace(RUJUK,'').replace(SUMBER,'').replace(SANAD,'').trim();
/* tanpa rujukan halaman, untuk narasi di slide */
const fmtS=t=>fmt(t.replace(RUJUK,'').replace(SUMBER,'').replace(SANAD,''));
function fmt(t){
  let s=esc(t);
  s=s.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>');
  s=s.replace(RUJUK,(_,p)=>/^ص/.test(p)?` <span class="pg">${p.trim()}</span>`:p.split(/;\s*/).map(q=>` <span class="pg"><bdi>${q.trim().replace(/ ([جص])/,'</bdi> <bdi>$1')}</bdi></span>`).join(''));
  return s;
}

/* slides: semua kisah berurutan dalam satu daftar. k.a = indeks pembuka kisah, k.z = baris terakhirnya.
   Baris naskah "-" = butir yang hanya keterangan sumber: tidak menjadi slide, ditempel di bawah butir sebelumnya di panel (item.ekor). s.n = jumlah slide bagian itu */
const SL=[];
for(const k of window.KISAH){k.MD=parseMD(k.md);k.DSL=parseDSL(k.naskah);k.a=SL.length;
  SL.push({k,no:0,sec:null,item:{text:`Kisah ${k.judul}, baris per kejadian.`},dsl:(k.DSL.intro||['.'])[0]});
  for(const s of k.MD.secs){const d=k.DSL[s.key]||[];
    if(d.length!==s.items.length)console.warn(`${k.key} bagian ${s.key}: ${s.items.length} butir, naskah ${d.length} baris`);
    s.n=0;let depan=null;
    s.items.forEach((it,i)=>{if(d[i]==='-'&&depan){(depan.ekor=depan.ekor||[]).push(it.text);return}depan=it;s.n++;SL.push({k,no:SL.length-k.a,sec:s,item:it,dsl:d[i]||'.'})})}
  k.z=SL.length-1}

/* ================= state machine ================= */
const blankEph=()=>({act:[],say:[],fx1:[],tags:[],card:null,big:null,hl:[],from:{},cover:false,placed:[],baru:[],pohon:null});
/* posisi: "x,y"  atau jangkar ke tokoh/objek: "id" / "id+dx,dy" (dihitung setelah tata letak) */
const PT=q=>{const m=q.match(/^([a-zA-Z]\w*)(?:\+(-?[\d.]+),(-?[\d.]+))?$/);return m?{a:m[1],dx:+(m[2]||0),dy:+(m[3]||0)}:q.split(',').map(Number)};
const P=s=>s.split('>').map(PT);
function addChar(st,id){if(!st.ents[id]){if(!CH[id]){console.warn('tokoh tak dikenal',id);return null}st.ents[id]={k:'c',x:800,y:500,dead:false,b:[]};st.eph.baru.push(id)}return st.ents[id]}
/* lepaskan tokoh dari kelompok duel/dekat/susun */
function unduo(st,id){const e=st.ents[id];if(!e||!e.duo)return;const g=e.duo.g;for(const k in st.ents)if(st.ents[k].duo&&st.ents[k].duo.g===g)delete st.ents[k].duo}
function setPos(st,id,e,pts){const L=pts[pts.length-1];if(Array.isArray(L)){e.x=L[0];e.y=L[1];delete e.anc}else e.anc=L;if(pts.length>1)st.eph.from[id]=pts.slice(0,-1)}
function place(st,id,pos){const pts=P(pos);const e=st.ents[id]||addChar(st,id);if(!e)return;unduo(st,id);st.eph.placed.push(id);st.eph.act.push(id);setPos(st,id,e,pts)}
function apply(st,line,slide){
  const toks=[];line.split(/\s+/).forEach(t=>{const mk=t.startsWith('$')&&(MK[t.slice(1)]||MACROS[t.slice(1)]);if(mk)toks.push(...mk.split(/\s+/));else if(t)toks.push(t)});
  for(const t of toks){
    let m;
    if(t==='.'||t==='~~')continue;
    if(m=t.match(/^#(\w+)(!?)$/)){
      if(st.scene)st.saved[st.scene]={ents:st.ents,fx:st.fx,labels:st.labels,cam:st.cam};
      const sv=!m[2]&&st.saved[m[1]];
      st.scene=m[1];st.ents=sv?sv.ents:{};st.fx=sv?sv.fx:[];st.labels=sv?sv.labels:[];st.di='';st.cuaca='';st.cam=sv?sv.cam:{x:800,y:500,z:1};continue}
    /* duel:a,b@x,y (berhadapan + adu pedang) · dekat:a,b[,c]@x,y (bersebelahan) · susun:a,b@x,y (a di belakang/atas, b di depan/bawah) */
    if(m=t.match(/^(duel|dekat|susun):([\w,]+)@([\d.]+),([\d.]+)$/)){const ids=m[2].split(',');const X=+m[3],Y=+m[4];
      ids.forEach(id=>{addChar(st,id);unduo(st,id)});
      ids.forEach((id,i)=>{const e=st.ents[id];if(!e)return;const o=(i-(ids.length-1)/2)*46;e.x=X+(m[1]==='susun'?0:o);e.y=Y+(m[1]==='susun'?o:0);
        e.duo={g:ids.join('-'),i,n:ids.length,v:m[1]==='susun'?1:0,x:X,y:Y};st.eph.placed.push(id);st.eph.act.push(id)});
      if(m[1]==='duel')st.eph.fx1.push({t:'clash',raw:[{a:ids[0],b:ids[1],dx:0,dy:0}]});continue}
    if(m=t.match(/^silsilah:(\w+)$/)){st.eph.pohon=m[1];continue}
    if(m=t.match(/^note:(\w+)=(.+)$/)){st.eph.say.push({id:m[1],text:U(m[2]),note:true});st.eph.act.unshift(m[1]);continue}
    if(m=t.match(/^note@([\d.]+),([\d.]+)=(.+)$/)){st.eph.say.push({pos:[+m[1],+m[2]],text:U(m[3]),note:true});continue}
    if(m=t.match(/^cam:([\d.]+),([\d.]+),([\d.]+)$/)){st.cam={x:+m[1],y:+m[2],z:+m[3]};continue}
    if(m=t.match(/^G:(\w+):(\w):(\w+):(\d+):(\d+)@(.+)$/)){
      const old=st.ents[m[1]];const e=st.ents[m[1]]={k:'g',side:m[2],t:m[3],n:+m[4],cols:+m[5],mode:old&&old.k==='g'?old.mode:'line',b:[]};
      setPos(st,m[1],e,P(m[6]));continue}
    if(m=t.match(/^o:(\w+):(\w+)(?:=([^@]+))?@(.+)$/)){
      const e=st.ents[m[1]]={k:'o',t:m[2],x:0,y:0,label:m[3]?U(m[3]):'',b:[]};setPos(st,m[1],e,P(m[4]));continue}
    if(m=t.match(/^fx(1?):(\w+)@(.+)$/)){const f={t:m[2],raw:P(m[3])};(m[1]?st.eph.fx1:st.fx).push(f);continue}
    if(m=t.match(/^di:(.+)$/)){st.di=U(m[1]);continue}
    if(m=t.match(/^cuaca:(.+)$/)){st.cuaca=m[1]==='-'?'':m[1].replace(/,/g,' ');continue}
    if(t==='nofx'){st.fx=[];continue}
    if(t==='lbl-'){st.labels=[];continue}
    if(m=t.match(/^lbl:(.+)@([\d.]+),([\d.]+)$/)){st.labels.push({t:U(m[1]),x:+m[2],y:+m[3]});continue}
    if(m=t.match(/^tag:(.+)@([\d.]+),([\d.]+)$/)){st.eph.tags.push({t:U(m[1]),x:+m[2],y:+m[3]});continue}
    if(m=t.match(/^(say|kata)(?::(\w))?@([\d.]+),([\d.]+)(?:\/(.+))?$/)){st.eph.say.push({pos:[+m[3],+m[4]],who:m[5]?U(m[5]):'',side:m[2],q:1,shout:m[1]==='say'});continue}
    if(m=t.match(/^say:(\w+)(?::(\d))?(?:=(.+))?$/)){st.eph.say.push({id:m[1],q:m[2]?+m[2]:1,text:m[3]?U(m[3]):null});st.eph.act.unshift(m[1]);continue}
    if(m=t.match(/^card(?::([^=]+))?(?:=(.*))?$/)){st.eph.card={who:m[1]?U(m[1]):'',text:m[2]!==undefined?U(m[2]):null};continue}
    if(m=t.match(/^big:(.+)$/)){st.eph.big=U(m[1]);continue}
    if(t==='cover'){st.eph.cover=true;continue}
    if(m=t.match(/^(\w+)@(.+)$/)){place(st,m[1],m[2]);continue}
    if(m=t.match(/^(\w+)-$/)){unduo(st,m[1]);delete st.ents[m[1]];continue}
    if(m=t.match(/^(\w+)!$/)){st.eph.hl.push(m[1]);st.eph.act.unshift(m[1]);continue}
    if(m=t.match(/^(\w+)~$/)){const e=st.ents[m[1]];if(e){e.dead=true;st.eph.act.unshift(m[1])}continue}
    if(m=t.match(/^(\w+)%-(\w+)$/)){const e=st.ents[m[1]];if(e&&e.b)e.b=e.b.filter(x=>x!==m[2]);continue}
    if(m=t.match(/^(\w+)%(\w+)$/)){const e=st.ents[m[1]];if(!e)continue;e.b=e.b||[];st.eph.act.unshift(m[1]);
      if(m[2]==='up')e.b=e.b.filter(x=>x!=='fallen');else if(!e.b.includes(m[2]))e.b.push(m[2]);continue}
    if(m=t.match(/^(\w+)\*(\w+)$/)){const e=st.ents[m[1]];if(e)e.mode=m[2];continue}
    if(m=t.match(/^(\w+)#(\d+)$/)){const e=st.ents[m[1]];if(e)e.n=+m[2];continue}
    console.warn('token?',t,'@',slide);
  }
}
/* ---------- tata letak ----------
   Posisi asli (x,y) tidak pernah diubah; yang digambar adalah (px,py).
   Papan nama berukuran tetap di LAYAR, jadi makin dekat kamera makin lega.
   v='full'  papan nama lengkap: tokoh yang sedang berperan (baris ini s.d. 2 baris sebelumnya, maks MAX_FULL)
   v='min'   titik kecil; nama polos ditulis hanya bila ada ruang (lab=true)
   v='anon'  titik tanpa nama
   e.duo     tokoh yang sengaja dirapatkan (duel/dekat/susun) bergerak sebagai satu kelompok; nama ditulis selang-seling bawah/atas (lt) */
const MAX_FULL=7, REF={s:.73,cos:.84};
const zoomOf=(scene,z)=>scene==='peta'||scene==='mimpi'||scene==='mimpis'||z<=1?z:1+(z-1)*.8;
/* ukuran satu bingkai prajurit / satu titik orang, dalam px dunia. 1 bingkai infanteri ~ 60 orang, kavaleri ~ 20, pemanah ~ 12 */
/* skala layar (px per satuan dunia, sebelum KS): PC memakai ukuran acuan, HP memakai kamera slide itu sendiri */
const skala=st=>st.kam?st.kam.s/KSHP:REF.s*zoomOf(st.scene,st.cam.z);
function unitSize(e,st){const z=st.cam.z,S=skala(st);const px=e.t==='org'?8.5*Math.pow(z,.45):(st.scene==='peta'?14.5*Math.pow(z,.2):17*Math.pow(z,.45));return px/S}
const SLOT=(()=>{const o=[];for(let r=-3;r<=3;r++)for(let c=-7;c<=7;c++){const x=c*41+(r&1?20:0),y=r*33;if((x/268)**2+(y/112)**2<=1)o.push([x+(hash('a'+r+','+c)-.5)*15,y+(hash('b'+c+','+r)-.5)*12,hash('s'+r+'/'+c)])}return o.sort((a,b)=>a[2]-b[2])})();
/* di Badr prajurit tidak berdiri di atas telaga: yang jatuh di sana digeser ke tepi selatannya */
const slotOf=(e,i,sc)=>{const s=SLOT[((e.side==='m'||e.side==='x'?0:12)+i)%SLOT.length],X=e.x+s[0],Y=e.y+s[1];
  return sc==='badr'&&X>840&&X<1025&&Y>425&&Y<525?[s[0]+(X-930)*.5,530-e.y+(Y-425)*.2]:s};
/* titik-titik satu pasukan relatif terhadap (x,y) */
function spots(id,e,scene){const N=e.n,fs=e.fs,org=e.t==='org',sp=fs*(org?1.75:1.24),out=[];
  const march=scene==='jalan'&&e.mode==='line'&&!org,cols=march?4:Math.max(1,Math.min(N,e.cols||Math.round(Math.sqrt(N)*2))),rows=Math.ceil(N/cols);
  for(let i=0;i<N;i++){const h1=hash(id+'#'+i),h2=hash(i+'@'+id),ri=Math.floor(i/cols),cnt=ri===rows-1?N-ri*cols:cols,c=i%cols;let x,y;
    switch(e.mode){
    case 'melee':{const s=slotOf(e,i,scene);x=s[0];y=s[1];break}
    case 'kepung':{const a=(-12+204*(i+.5)/N)*Math.PI/180;x=Math.cos(a)*(165+h1*40);y=Math.sin(a)*(112+h2*34);break}
    case 'kumpul':case 'bicara':{const r0=e.cols,r1=Math.sqrt(r0*r0+N*sp*sp*1.25/Math.PI),r=Math.sqrt(r0*r0+(r1*r1-r0*r0)*(i+.5)/N),a=i*2.39996;x=Math.cos(a)*r+(h1-.5)*sp*.5;y=Math.sin(a)*r*.82+(h2-.5)*sp*.5;break}
    case 'chaos':x=(h1-.5)*380;y=(h2-.5)*170;break;
    case 'flee':x=(c-(cnt-1)/2)*sp*1.15+(h1-.5)*90;y=(ri-(rows-1)/2)*sp*1.2+(h2-.3)*80;break;
    default:{const j=org?.5:.14;x=(c-(cnt-1)/2)*sp+(h1-.5)*sp*j;y=(march?ri:ri-(rows-1)/2)*sp+(h2-.5)*sp*j}}
    out.push([x,y])}
  return out}
function layout(st,i,hist){
  const S=skala(st),C=st.scene.startsWith('mimpi')?1:REF.cos;
  for(const id of st.eph.act)hist[id]=i;
  const order=[...new Set(st.eph.act)],chars=Object.keys(st.ents).filter(id=>st.ents[id].k==='c');
  const recent=chars.filter(id=>!order.includes(id)&&hist[id]!==undefined&&i-hist[id]<=2).sort((a,b)=>hist[b]-hist[a]);
  let full=0;const isFull=new Set(['nabi']);
  for(const id of [...order,...recent]){if(id==='nabi'||!CH[id]||CH[id].anon||!st.ents[id])continue;if(full>=MAX_FULL)break;isFull.add(id);full++}
  const A=[],D={};
  const lw=(id,e)=>Math.max(19,(CH[id].name.length+(e.dead?9:0))*3.1+10);
  for(const id of chars){const e=st.ents[id];e.v=CH[id].anon?'anon':isFull.has(id)?'full':'min';delete e.lt;
    if(e.duo){(D[e.duo.g]=D[e.duo.g]||[]).push(id);continue}
    const b={m:[{id,e,ox:0,oy:0}],id,x:e.x*S,y:e.y*S*C,w:1};
    if(e.v==='full'){b.hw=lw(id,e);b.t=20;b.b=33}else{b.hw=7;b.t=7;b.b=7}
    if(id==='nabi')b.w=0;else if(st.eph.placed.includes(id))b.w=.35;A.push(b)}
  for(const g in D){const ids=D[g].sort((a,b)=>st.ents[a].duo.i-st.ents[b].duo.i),d=st.ents[ids[0]].duo,n=ids.length;const FW=n>2&&!d.v&&ids.every(id=>st.ents[id].v==='full')?Math.max(20,(lw(ids[0],st.ents[ids[0]])+lw(ids[2],st.ents[ids[2]]))/4+1):20,R=ids.map(id=>st.ents[id].v==='full'?FW:8);
    const b={m:[],id:g,x:d.x*S,y:d.y*S*C,w:ids.includes('nabi')?0:.3,hw:0,t:0,b:0};let o=0;const off=R.map((r,k)=>{if(k)o+=R[k-1]+r;return o});
    ids.forEach((id,k)=>{const e=st.ents[id],p=off[k]-o/2,F=e.v==='full';if(d.v)e.lt=k===0;else e.lt=k%2===1&&F;
      b.m.push({id,e,ox:d.v?0:p,oy:d.v?p:0});
      b.hw=Math.max(b.hw,(d.v?0:Math.abs(p))+(F?lw(id,e):8));b.t=Math.max(b.t,(d.v?-p:0)+(F&&e.lt?33:R[k]));b.b=Math.max(b.b,(d.v?p:0)+(F&&!e.lt?33:R[k]))});
    A.push(b)}
  for(let it=0;it<60;it++){let any=false;
    for(let m=0;m<A.length;m++)for(let n=m+1;n<A.length;n++){const a=A[m],b=A[n];const W=a.w+b.w;if(!W)continue;
      const dx=b.x-a.x,ox=a.hw+b.hw+2-Math.abs(dx);if(ox<=0)continue;
      const oy=dy=>dy>=0?a.b+b.t+2-dy:b.b+a.t+2+dy,dy=b.y-a.y,o=oy(dy);if(o<=0)continue;any=true;
      const sx=dx||hash(a.id+b.id)-.5,sy=dy||hash(b.id+a.id)-.5;
      if(ox*.8<o){const d=Math.sign(sx)*ox*.55;a.x-=d*a.w/W;b.x+=d*b.w/W}
      else{const d=Math.sign(sy)*o*.55;a.y-=d*a.w/W;b.y+=d*b.w/W}}
    if(!any)break}
  const R=A.map(b=>[b.x-b.hw,b.y-b.t,b.x+b.hw,b.y+b.b]),Z=[];
  for(const b of A)for(const q of b.m){const X=b.x+q.ox,Y=b.y+q.oy;q.e.px=Math.round(X/S);q.e.py=Math.round(Y/(S*C));Z.push({id:q.id,e:q.e,x:X,y:Y})}
  /* nama polos untuk tokoh 'min' bila tidak menabrak apa pun */
  for(const b of Z){if(b.e.v!=='min')continue;const w=(CH[b.id].name.length)*2.9+3;b.e.lab=false;
    for(const [t0,t1,up] of [[8,21,false],[-21,-8,true]]){const r=[b.x-w,b.y+t0,b.x+w,b.y+t1];
      if(R.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]))continue;b.e.lab=true;b.e.up=up;R.push(r);break}}
  /* jangkar: objek & efek yang menempel ke tokoh */
  const at=q=>{if(Array.isArray(q))return q;const e=st.ents[q.a];if(!e)return null;const X=e.px===undefined?e.x:e.px,Y=e.py===undefined?e.y:e.py;
    if(q.b){const f=st.ents[q.b];return f?[(X+f.px)/2,(Y+f.py)/2]:null}return [X+q.dx,Y+q.dy]};
  for(const id in st.ents){const e=st.ents[id];if(e.anc){const p=at(e.anc);if(p){e.x=Math.round(p[0]);e.y=Math.round(p[1])}}}
  const res=L=>L.filter(f=>{if(f.t==='tempur'){const M=st.ents[f.raw[0].a];if(!M||M.mode!=='melee'||!st.ents.Q)return false;f.p=tempurPts(M,st.ents.Q,st.scene);return true}
    const p=f.raw.map(at);if(p.some(v=>!v))return false;f.p=p.map(v=>v.map(n=>Math.round(n)));return true});
  st.fx=res(st.fx);st.eph.fx1=res(st.eph.fx1);
  /* pasukan: hitung titiknya; dalam pertempuran/kerumunan, beri ruang di sekitar papan nama */
  const ob=Z.map(b=>b.e.v==='full'?[b.e.px,b.e.py,44/S,40/S/C]:[b.e.px,b.e.py,15/S,15/S/C]);
  for(const id in st.ents){const e=st.ents[id];if(e.k!=='g')continue;e.fs=+unitSize(e,st).toFixed(2);
    const pts=spots(id,e,st.scene);
    if(e.mode!=='line')for(let k=0;k<3;k++)for(const p of pts)for(const o of ob){const dx=e.x+p[0]-o[0]||.5,dy=e.y+p[1]-o[1]||.5,q=Math.hypot(dx/o[2],dy/o[3]);if(q<1){p[0]+=dx/q-dx;p[1]+=dy/q-dy}}
    e.pts=pts.map(p=>[+p[0].toFixed(1),+p[1].toFixed(1)])}
}
/* titik kontak: prajurit muslim dengan prajurit Quraisy terdekat */
function tempurPts(M,Q,sc){const o=[];for(let i=0;i<Math.min(6,M.n);i++){const a=slotOf(M,i,sc);let b=null,d=1e9;for(let k=0;k<Q.n;k++){const s=slotOf(Q,k,sc),q=Math.hypot(s[0]-a[0],s[1]-a[1]);if(q<d){d=q;b=s}}if(b)o.push([Math.round(M.x+(a[0]+b[0])/2),Math.round(M.y+(a[1]+b[1])/2)])}return o}
/* keadaan tiap slide dihitung sekali per kisah, saat kisah itu pertama dibuka.
   Baris yang diawali ~~ adalah sisipan: ia mulai dari keadaan slide sebelumnya, tetapi perubahannya tidak dibawa ke slide berikutnya */
const STATES=[];
function siapkan(k){if(k.siap===TATA)return;k.siap=TATA;const c=CH;CH=k.CH;MK=k.makro||{};
  let hist={},u=0;let st={scene:null,cam:{x:800,y:500,z:1},ents:{},fx:[],labels:[],saved:{},di:'',cuaca:''};
  for(let i=k.a;i<=k.z;i++){const {eph,...rest}=st,sisip=/^~~(\s|$)/.test(SL[i].dsl),h=sisip?{...hist}:hist;u++;const n=structuredClone(rest);n.eph=blankEph();apply(n,SL[i].dsl,k.key+'-'+SL[i].no);
    const lama=n.kam;delete n.kam;if(HP){n.teks=SL[i].item.text;for(const id in n.ents){delete n.ents[id].px;delete n.ents[id].py}
      n.kam=kameraHP(n,null);layout(n,u,h);n.kam=kameraHP(n,lama)}
    layout(n,u,h);STATES[i]=n;if(sisip)u--;else st=n}
  CH=c}
