'use strict';
/* ================= tampilan HP =================
   Aktif bila layar sempit (HP, tablet tegak) atau pendek (HP dimiringkan). Tampilan PC tidak tersentuh.
   Naskah tidak perlu diubah: untuk tiap slide dihitung kamera sendiri (st.kam) supaya pembicara dan tokoh yang berperan
   muat di layar tegak, lalu jarak antartokoh dihitung ulang menurut skala kamera itu (lihat layout() di cerita.js). */
const MQHP=matchMedia('(max-width:980px),(max-height:500px)');
let HP=MQHP.matches,KSHP=.88,TATA='pc',LW=0,LH=0;
/* bagian layar yang tertutup: atas = judul tempat & tombol, bawah = narasi yang menumpang saat HP dimiringkan */
const tegak=()=>LH>=LW,BAWAH=()=>tegak()?14:78;
function ukurHP(){const s=$('#stage');HP=MQHP.matches;LW=s.clientWidth;LH=s.clientHeight;KSHP=tegak()?Math.min(1,Math.max(.8,LW/440)):.84;TATA=HP?LW+'x'+LH:'pc'}

/* kamera HP: mulai dari kamera naskah, lalu mundur/bergeser seperlunya. Benda dimasukkan menurut kepentingannya;
   yang tidak muat lagi (dunia hanya boleh diperkecil sampai tepi petanya) dibiarkan di luar layar. */
function kameraHP(st,lama){
  const c=st.cam,W=LW,H=LH,cos=Math.cos((SCN_TILT[st.scene]||0)*Math.PI/180),Z=zoomOf(st.scene,c.z),e=st.eph,E=st.ents;
  const s0=Math.max(W/1600,H/1000,.56)*Z,smin=Math.min(s0,SCN_TILT[st.scene]?Math.max(H*1.015/(cos*1630),W/1640):Math.max(W/1600,H/1000));
  /* yang di PC memang di luar gambar tidak usah dikejar */
  const sp=.73*Z,hw=Math.min(800,545/sp),hh=346/(sp*cos),cx=Math.min(1600-hw+120,Math.max(hw-120,c.x)),tampak=(x,y)=>Math.abs(x-cx)<=hw&&Math.abs(y-c.y)<=hh*1.15;
  let atas=50;
  if(e.card){const t=st.teks||'';atas=Math.min(H*.5,70+Math.ceil(t.length/(W/8.2))*23+(/\(.+: ?\d+/.test(t)?t.length*.75:0))}
  if(e.pohon)atas=Math.min(H*.5,220);
  const bawah=BAWAH(),K=KSHP,I=[],ada=new Set(),pos=q=>[q.px??q.x,q.py??q.y];
  const tambah=(x,y,l,r,t,b)=>I.push([x,y,l,r,t,b]);
  const tokoh=(id,balon)=>{const q=E[id];if(!q||(ada.has(id)&&!balon))return;ada.add(id);const [x,y]=pos(q);
    if(q.k==='c'){const n=CH[id],a=n&&n.anon,w=a?10:Math.max(20,n.name.length*3.2+8)*K;tambah(x,y,w,w,balon?(a?95:112):a?10:36*K,a?10:36*K)}
    else if(q.k==='g'){if(!tampak(x,y))return;const P=q.pts||[[0,0]];let a=0,b=0,u=0,d=0;for(const p of P){a=Math.min(a,p[0]);b=Math.max(b,p[0]);u=Math.min(u,p[1]);d=Math.max(d,p[1])}
      tambah(x+a,y+u,10,0,10,0);tambah(x+b,y+d,0,10,0,10);if(I.length>1)I[I.length-2].g=I[I.length-1].g=id}
    else if(tampak(x,y))tambah(x,y,30,30,40,q.label?40:18)};
  for(const s of e.say)s.pos?tambah(s.pos[0],s.pos[1],60,60,80,10):tokoh(s.id,true);
  if(e.hl.includes('nabi'))tokoh('nabi');e.hl.forEach(i=>tokoh(i));if(E.nabi)tokoh('nabi');[...new Set(e.act)].forEach(i=>tokoh(i));Object.keys(e.from).forEach(i=>tokoh(i));
  for(const t of e.tags)tambah(t.x,t.y,t.t.length*3.2+10,t.t.length*3.2+10,16,12);
  for(const f of e.fx1)(f.p||[]).forEach(p=>tampak(p[0],p[1])&&tambah(p[0],p[1],8,8,8,8));
  for(const id in E){const q=E[id];if(q.k==='c'?q.v==='full':true)if(tampak(...pos(q)))tokoh(id)}
  if(!I.length)tambah(c.x,c.y,10,10,10,10);
  const kotak=(L,s)=>{let a=1e9,b=-1e9,u=1e9,d=-1e9;for(const p of L){a=Math.min(a,p[0]*s-p[2]);b=Math.max(b,p[0]*s+p[3]);u=Math.min(u,p[1]*s*cos-p[4]);d=Math.max(d,p[1]*s*cos+p[5])}return [a,b,u,d]};
  const muat=(L,s)=>{const [a,b,u,d]=kotak(L,s);return b-a<=W-14&&d-u<=H-atas-bawah};
  const L=[];for(const p of I){L.push(p);if(!muat(L,smin))L.pop()}
  if(!L.length)L.push(I[0]);
  let s=s0;while(s>smin&&!muat(L,s))s=Math.max(smin,s*.96);
  /* kamera slide sebelumnya dipakai lagi bila masih cukup, supaya gambar tidak bergoyang terus */
  const batas=s=>{const [a,b,u,d]=kotak(L,s);return [(b+7-W/2)/s,(a-7+W/2)/s,(d+bawah-H/2)/(s*cos),(u-atas+H/2)/(s*cos)]};
  if(lama&&lama.sc===st.scene&&lama.cx===c.x&&lama.cy===c.y&&lama.cz===c.z&&lama.s<=s*1.001&&lama.s>s*.72){const q=batas(lama.s);
    if(lama.x>=q[0]-1&&lama.x<=q[1]+1&&lama.y>=q[2]-1&&lama.y<=q[3]+1)return {...lama}}
  const q=batas(s),jepit=(v,a,b)=>a>b?(a+b)/2:Math.min(b,Math.max(a,v));
  return {x:jepit(c.x,q[0],q[1]),y:jepit(c.y,q[2],q[3]),z:c.z,s,sc:st.scene,cx:c.x,cy:c.y,cz:c.z}}

/* ================= tombol, panel, geser ================= */
function pasangHP(){
  const ctrl=$('#ctrl'),cap=$('#cap'),menu=$('#menu'),app=$('#app');
  const letak=()=>{document.body.classList.toggle('hp',HP);const p=HP?cap:$('#stage');if(ctrl.parentNode!==p)p.appendChild(ctrl);if(!HP)tutup();tanda()};
  /* panel: dibuka dan ditutup dengan garis tiga (atau tombol "kembali" HP); memilih baris tidak menutupnya */
  let riwayat=false;const buka=()=>app.classList.contains('buka');
  const setel=on=>{app.classList.toggle('buka',on);tanda()};
  function tutup(){if(!buka())return;setel(false);if(riwayat){riwayat=false;history.back()}}
  /* PC: garis tiga menyembunyikan panel supaya peta memenuhi layar; pilihannya diingat browser */
  const keBaris=()=>{if(lastOn){list.style.scrollBehavior='auto';list.scrollTop=lastOn.offsetTop-list.clientHeight*.38}};
  const penuh=on=>{app.classList.toggle('penuh',on);tanda();if(!on)keBaris()};
  function tanda(){const on=HP?buka():!app.classList.contains('penuh');menu.setAttribute('aria-expanded',on);menu.title=HP?(on?'Tutup daftar':'Buka daftar baris'):(on?'Sembunyikan daftar (M)':'Tampilkan daftar (M)')}
  try{if(localStorage.getItem('kisah-penuh')==='1')app.classList.add('penuh')}catch(_){}
  menu.onclick=e=>{e.stopPropagation();menu.blur();
    if(!HP){const on=!app.classList.contains('penuh');penuh(on);try{localStorage.setItem('kisah-penuh',on?'1':'0')}catch(_){}return}
    if(buka()){tutup();return}
    setel(true);try{history.pushState({panel:1},'');riwayat=true}catch(_){}
    keBaris()};
  addEventListener('popstate',()=>{riwayat=false;setel(false);if(cur>=0)try{history.replaceState(null,'','#'+SL[cur].k.key+'-'+SL[cur].no)}catch(_){}});
  /* legenda di balik tombol i */
  $('#bInfo').onclick=e=>{e.stopPropagation();$('#legend').classList.toggle('on')};
  $('#legend').addEventListener('click',e=>{if(HP){e.stopPropagation();$('#legend').classList.remove('on')}});
  /* geser ke kiri = berikutnya, ke kanan = sebelumnya */
  let a=null,geser=0;const kiri=$('#left');
  kiri.addEventListener('touchstart',e=>{a=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
  kiri.addEventListener('touchend',e=>{if(!a||e.touches.length)return;const t=e.changedTouches[0],dx=t.clientX-a[0],dy=t.clientY-a[1];a=null;
    if(Math.abs(dx)<45||Math.abs(dx)<Math.abs(dy)*1.4)return;geser=Date.now();stopPlay();dx<0?next():prev()},{passive:true});
  kiri.addEventListener('click',e=>{if(Date.now()-geser<400){e.stopPropagation();e.preventDefault()}},true);
  letak();return letak}

/* balon di layar sempit: dari banyak calon tempat di sekitar pembicara, pilih yang paling sedikit menutupi papan nama dan balon lain */
function balonHP(st,s,k,ax,ay,bw,bh,r,BA,BB,lain){
  const W=LW,H=LH,K=KSHP,X=[];
  for(const id in st.ents){const q=st.ents[id];if(q.k!=='c'&&q.t!=='angel')continue;const p=k.proj(q.px??q.x,q.py??q.y),full=q.k==='c'&&q.v==='full';
    if(!full){X.push([p.x-6,p.y-6,p.x+6,p.y+6,id===s.id?3:.25]);continue}
    const w=(CH[id].name.length*3+7)*K,b=id===s.id?1.4:1;X.push([p.x-19*K,p.y-19*K,p.x+19*K,p.y+19*K,6*b]);X.push(q.lt?[p.x-w,p.y-35*K,p.x+w,p.y-18*K,1.6*b]:[p.x-w,p.y+18*K,p.x+w,p.y+35*K,1.6*b])}
  const luas=(l,t,o)=>Math.max(0,Math.min(l+bw,o[2])-Math.max(l,o[0]))*Math.max(0,Math.min(t+bh,o[3])-Math.max(t,o[1]));
  const T0=ay-r-10-bh,T1=ay+r+10;let best=null;
  const coba=(l,t,below)=>{l=Math.min(Math.max(6,l),W-6-bw);t=Math.min(Math.max(BA,t),H-BB-bh);
    let n=Math.abs(l+bw/2-ax)*.5+(below?Math.abs(t-T1)*1.1+14:Math.abs(t-T0));
    if(!s.note&&(ax<l+10||ax>l+bw-10))n+=70;for(const o of X){const a=luas(l,t,o);if(a)n+=a*o[4]*.35+25*o[4]}for(const o of lain){const a=luas(l-5,t-5,[o[0],o[1],o[2]+10,o[3]+10]);if(a)n+=400+a}
    if(!best||n<best.n)best={n,l,t,below:t>ay}};
  for(const dx of [0,-.25,.25,-.44,.44,-.7,.7])for(const dy of [0,14,28,45,65,90,120,155])for(const bl of [false,true])coba(ax-bw/2+dx*bw,bl?T1+dy:T0-dy,bl);
  return best}
