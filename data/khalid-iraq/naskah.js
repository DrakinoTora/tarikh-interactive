/*
NASKAH ADEGAN — KHALID BIN AL-WALID DI IRAQ (12 H).  Panduan lengkap penulisannya ada di kepala data/uhud/naskah.js.
Setiap blok "== N" = bagian N di ../kisah-khalid-iraq.md; satu baris = satu butir (urut). "." = tanpa perubahan.
Pihak: m muslimin, p Persia (merah tua), g Arab Nasrani (kuning tua), r Romawi (ungu), x lainnya (petani, tawanan).
Bingkai musuh tidak sebanding jumlah aslinya.
Latar: #iraq (peta) · #kazhimah · #sawad (dataran bersungai, beri di:Nama) · #hirah · #anbar · #benteng (beri di:Nama) · #puing · #madinah · #nabawi · #peta · #kabah
Titik penting #iraq (perkiraan dari bujur-lintang): Madinah 387,969 · al-Yamamah 1062,957 · Dumatul Jandal 413,477 · al-Hafir 992,604 · Kazhimah 1147,511 · al-Ubullah 1171,414
  al-Madzar 1104,290 · al-Walajah 1024,363 · Ullais 985,336 · al-Hirah 840,277 · al-Mada'in 860,176 · al-Anbar 756,149 · 'Ainut Tamr 756,224 · al-Firadh 511,51
Titik penting #sawad: muslimin 800,700 · musuh 800,330 · bertempur 800,480 · sungai y 160, seberangnya y < 60
#kazhimah: muslimin 800,700 · Persia 800,330 · laut di timur (x > 1500)
#hirah: benteng-benteng sekitar 800,330 · al-Khawarnaq 420,420 · perkemahan Khalid 800,720 · Furat x 1300
#anbar: kota 800,380, parit elips rx 300 ry 190 (tepi selatan 800,570) · muslimin datang dari 800,800 · Furat y -150
*/
K('khalid-iraq').makro={
PERANG:'G:M:m:inf:24:12@800,480 G:Q:p:inf:30:10@800,480 M*melee Q*melee fx:tempur@M',
PETA:'#iraq! cam:800,500,1'};
K('khalid-iraq').naskah=String.raw`
== intro
#iraq! cam:800,470,1 G:M:m:inf:12:6@1062,940 khalid@1062,957 cover

== 1
#iraq! cam:760,700,1.1 G:M:m:inf:12:6@1090,990 khalid@1062,957 abubakr@387,969 o:sr:news@1040,945 fx1:path@400,960>1040,950 khalid! abubakr!
cam:1100,560,1.5 fx1:path@1062,940>1000,620>1160,430 fx1:glow@1171,414 tag:Farjul_Hind@1171,450
#nabawi! cam:800,560,1.7 G:sh:m:org:36:70@800,560 sh*kumpul abubakr@800,560 abubakr! card:Pesan_Abu_Bakr=*
note:abubakr=Jangan_memaksa_siapa_pun_ikut
G:rd:x:org:10:4@1050,700 tag:Pernah_murtad@1050,760 rd! cam:880,600,1.6
#iraq! cam:640,620,1.1 iyadh@387,969>413,477 khalid@1062,957 iyadh! khalid! fx1:path@395,950>413,490>830,290 fx1:path@1060,940>1150,520>850,290 o:q:question@840,240
mutsanna@840,300 G:ms:m:cav:4:2@870,325 quthbah@1171,440 G:qt:m:cav:3:3@1195,460 mutsanna! quthbah! cam:980,420,1.4
iyadh- mutsanna- quthbah- ms- qt- q- cam:760,800,1.05 khalid! fx1:path@1062,940>1000,620 fx1:path@1040,960>420,970
cam:1030,780,1.6 G:M:m:inf:12:6@1062,940>1000,800 khalid@1062,957>1010,780 big:Muharram_12_H
khalid- M- G:A1:m:inf:6:3@1040,930>1000,700 mutsanna@1030,940>990,690 G:A2:m:inf:6:3@1070,950>1040,830 adi@1060,960>1050,810 ashim@1090,960>1090,830 G:A3:m:inf:6:3@1100,990 khalid@1080,975 mutsanna! adi! ashim! khalid!
A1@992,604 A2@992,604 A3@992,604 mutsanna@940,620 adi@1040,620 ashim@990,660 khalid@992,604 fx1:path@1040,830>995,615 fx1:path@1080,960>995,615 khalid! cam:1000,650,1.7
A1- A2- A3- adi- ashim- mutsanna- G:M:m:inf:24:8@992,604 khalid@992,640 big:18.000_orang

== 2
cam:1120,460,1.8 M- khalid- hurmuz@1171,414 G:P:p:inf:12:6@1171,440 hurmuz! fx1:glow@1171,414
khalid@992,604 o:srt:news@1150,425 ardasyir@860,176 fx1:path@992,604>1160,420 fx1:path@1170,410>870,180 cam:1000,400,1.4 hurmuz! ardasyir!
#kazhimah! cam:800,380,1.15 G:P:p:inf:40:10@800,300 G:PL:p:cav:10:5@500,320 G:PR:p:cav:10:5@1100,320 hurmuz@800,200 qubadz@500,240 anusyajan@1100,240 hurmuz! qubadz! anusyajan! fx1:dust@800,300
o:r1:rantai@640,350 o:r2:rantai@800,355 o:r3:rantai@960,350 cam:800,330,1.6 P!
big:Dzatus_Salasil
r1- r2- r3- o:kp:helm=Kopiah_Hurmuz@848,190 cam:800,220,2 hurmuz!
cam:800,560,1 G:M:m:inf:30:10@800,700 khalid@800,800 G:sh:m:org:10:5@940,820 sh!
shb@930,800 say:khalid cam:860,760,1.8
shb- cuaca:hujan o:t1:telaga@560,860 o:t2:telaga@1050,860 fx1:water@560,850 fx1:water@1050,850 cam:800,700,1.2
cuaca:- kp- sh- hurmuz@800,450 khalid@800,780 hurmuz! cam:800,520,1.4
duel:khalid,hurmuz@800,480 khalid! cam:800,480,1.9
G:pg:p:inf:4:4@800,330>800,410 pg! hurmuz~ fx1:hit@hurmuz
qaqa@800,700>810,470 qaqa! pg- fx1:hit@820,420
P*flee P@800,-120 PL*flee PL@500,-140 PR*flee PR@1100,-140 M@800,260 hurmuz- khalid@800,330 qaqa@880,380 cuaca:senja cam:800,300,1
cuaca:- t1- t2- G:un:m:cargo:12:6@800,520 o:rs:senjata@960,520 un! cam:820,520,1.5
P- PL- PR- qubadz@560,-40 anusyajan@1040,-40 qubadz! anusyajan! fx1:path@500,240>560,-30 fx1:path@1100,240>1040,-30 cam:800,250,1
#iraq! cam:740,730,1.1 zirr@1147,511>992,604>387,969 G:kh5:m:cargo:3:3@1147,525>990,620>420,960 zirr! fx1:path@1147,511>992,604>400,960
#madinah! cam:800,520,1.7 zirr@820,600 G:kh5:m:cargo:3:3@900,620 abubakr@680,570 G:wn:w:org:10:4@1040,520 wanita1@990,500 say:wanita1
#iraq! cam:740,730,1.1 o:kp:helm=Kopiah_Hurmuz@1000,580 khalid@1010,600 fx1:path@400,960>1000,620 khalid!
#sawad! di:Kazhimah cam:800,560,1.3 G:tani:x:org:30:8@800,520 tani*sit khalid@800,780 G:M:m:inf:20:10@800,860 tani! khalid!

== 3
#sawad! di:al-Madzar cam:800,350,1 big:Shafar_12_H
#iraq! cam:980,320,1.7 qarin@860,176>1104,290 G:Pq:p:inf:12:6@860,190>1104,300 qarin! fx1:path@870,185>1095,285
G:sisa:p:inf:6:3@1171,414>1110,305 qubadz@1171,414>1060,300 anusyajan@1171,414>1150,300 qarin! qubadz! anusyajan!
khalid@1147,511>1104,350 G:M:m:inf:16:8@1147,511>1104,380 walid@1147,511 fx1:path@1147,511>1104,360 fx1:path@1140,520>990,610>420,960 walid! khalid!
#sawad! di:al-Madzar cam:800,440,1.4 G:M:m:inf:30:10@800,680 G:P:p:inf:36:12@800,290 qarin@800,420 khalid@800,580 maqil@650,560 adi@890,580 ashim@1010,560 qubadz@560,320 anusyajan@1040,320 qarin! khalid!
duel:maqil,qarin@620,460 duel:adi,qubadz@820,460 duel:ashim,anusyajan@1020,460 qarin~ qubadz~ anusyajan~ maqil! adi! ashim! khalid@800,640
P*flee P@800,110 fx1:water@800,160 fx1:water@560,170 fx1:water@1060,150 M@800,420 cam:800,330,1.1
o:hr:harta@700,500 fx1:coins@hr>maqil cam:700,480,1.8
#iraq! cam:740,640,1.1 said@1104,290>387,969 G:kh5:m:cargo:3:3@1104,300>400,960 said! fx1:path@1104,290>990,610>400,960
#sawad! di:al-Madzar cam:800,520,1.3 G:tani:x:org:24:8@560,560 tani*sit G:tw:x:org:16:4@1060,600 tw*sit khalid@800,700 fx1:coins@tani>khalid tani! tw!
habib@1060,660 habib! silsilah:hasan cam:950,620,1.6
#iraq! cam:1000,560,1.7 said@992,604 suwaid@1040,640 khalid@1104,300 said! suwaid! fx1:path@1104,300>995,600

== 4
#iraq! cam:1000,350,1.7 khalid@1104,300>1024,363 G:M:m:inf:10:5@1104,320>1024,380 khalid! fx1:path@1104,300>1030,360
ardasyir@860,176 andarzaghar@860,176>1010,340 bahman@860,190>950,300 ardasyir! andarzaghar! bahman! fx1:path@860,176>1010,340
G:BW:g:inf:6:3@900,440>1000,380 BW! tag:Bakr_bin_Wa'il@900,470
#sawad! di:al-Walajah cam:800,560,1.1 G:M:m:inf:24:12@800,720 khalid@800,800 G:P:p:inf:30:10@800,330 G:BW:g:inf:10:5@1050,360 andarzaghar@800,240 khalid!
G:S1:m:cav:5:5@330,280 G:S2:m:cav:5:5@1270,300 S1! S2! cam:800,420,1
P@800,480 BW@1000,470 $PERANG khalid@800,600 cam:800,480,1.2
S1@560,400 S2@1060,400 S1*serbu S2*serbu S1! S2! fx1:dust@560,400 fx1:dust@1060,400
nofx M@800,360 Q*flee Q@-200,500 BW*flee BW@-200,600 andarzaghar@-150,520 andarzaghar~ S1@600,330 S2@1000,330 cam:600,480,1
Q- BW- andarzaghar- S1- S2- M*kumpul M@800,520 khalid@800,520 say:khalid cam:800,520,1.6
G:tani:x:org:20:6@500,700 tani*sit fx1:coins@tani>khalid G:kh5:m:cargo:3:3@1100,700 kh5!
M*line M@800,720 G:Q:p:inf:20:10@800,330 jagoan@800,430 duel:khalid,jagoan@800,500 jagoan~ o:hd:hidangan@860,530 cam:800,480,1.6

== 5
#iraq! cam:980,340,1.9 khalid@1024,363>985,336 G:M:m:inf:10:5@1024,380>985,350 khalid! fx1:path@1024,363>990,340
#sawad! di:Ullais cam:800,330,1.4 G:BW:g:inf:16:8@800,330 abdulaswad@800,240 abdulaswad! fx1:shout@abdulaswad
G:Pj:p:inf:16:8@1500,300>1050,330 jaban@1500,240>1050,250 jaban! fx1:path@1500,280>1080,300 cam:900,330,1.2
o:hd1:hidangan@680,440 o:hd2:hidangan@920,440 o:hm:hamparan@800,460 G:M:m:inf:24:12@800,1100>800,720 khalid@800,1060>800,640 khalid! cam:800,520,1.1
nasrani@680,400 jaban@1000,330 say:nasrani say:jaban:2 cam:840,420,1.6
nasrani- khalid@800,560 say:khalid cam:800,480,1.5
malikqais@800,450 duel:khalid,malikqais@800,500 malikqais~ khalid!
hd1- hd2- hm- malikqais- abdulaswad- jaban- G:M:m:inf:24:12@800,480 G:Q:p:inf:20:10@900,480 BW@700,480 BW*melee M*melee Q*melee fx:tempur@M Pj- cam:800,450,1.1
note:khalid=Nadzar_Khalid:_sungai_mereka_akan_mengalir_dengan_darah_mereka khalid@800,640
nofx Q*flee BW*flee Q@1300,250 BW@300,260 M@800,380 penyeru@800,600 say:penyeru
tag:Nahrud_Dam@800,110 cam:800,200,1.4 Q- BW- G:tw:g:org:20:6@800,300 tw*sit
#iraq! cam:920,260,1.8 bahman@860,176 jaban@985,336>870,190 bahman! jaban! fx1:path@985,336>870,195
#sawad! di:Ullais cuaca:senja cam:800,470,1.5 o:hd1:hidangan@680,450 o:hd2:hidangan@920,450 G:M:m:org:40:80@800,470 M*kumpul khalid@800,560 say:khalid
badui@680,420 kota@940,420 say:badui say:kota:2 cam:810,440,1.9

== 6
#iraq! cuaca:- cam:960,330,1.9 tag:Amghisyia@955,305 fx1:glow@960,330
#puing! di:Amghisyia cam:800,560,1.1 G:M:m:inf:20:10@800,1000>800,720 khalid@800,980>800,640 khalid! fx1:dust@800,450
o:hr:harta@800,560 G:kv:m:cav:8:8@800,700 fx1:coins@hr>kv kv! cam:800,620,1.5
#iraq! cam:740,640,1.1 jandal@985,336>387,969 G:kh5:m:cargo:3:3@985,350>400,960 jandal! fx1:path@985,336>990,610>400,960
#nabawi! cam:800,560,1.7 G:sh:m:org:36:70@800,560 sh*kumpul abubakr@800,560 jandal@900,620 say:abubakr
#iraq! cam:800,470,1 G:M:m:inf:12:6@960,330 khalid@960,310 khalid! fx1:path@1062,957>1000,620>1150,520>1104,300>1024,363>985,336

== 7
#hirah! cam:800,400,1.1 lbl:al-Hirah@800,180
cam:1180,560,1.3 o:kp:kapal@1300,520 khalid@1300,470 G:M:m:inf:6:2@1300,900>1300,620 khalid! fx1:path@1300,1100>1300,560
azadzbeh@1050,260 o:sl:saluran@1290,400 azadzbeh! fx1:hit@1300,400 fx1:water@1300,350 khalid@1240,520 cam:1150,420,1.4
sl- kp- cam:800,500,1 khalid@800,760 G:M:m:inf:30:10@800,820 G:K1:m:inf:6:3@460,520 G:K2:m:inf:6:3@1110,430 G:K3:m:inf:6:3@800,140 G:K4:m:inf:6:3@560,280 K1! K2! K3! K4! tag:al-Khawarnaq@420,470
G:H:g:org:24:12@800,330 H! azadzbeh@1050,260>1600,-200 fx1:path@1050,260>1450,-100
azadzbeh- qabishah@620,560 G:pm:g:org:6:3@520,600 khalid@960,600 qabishah! khalid! cam:790,570,1.5
say:khalid
say:qabishah
qabishah- pm- ibnbuqailah@1060,600 khalid@790,620 say:khalid say:ibnbuqailah:2 cam:920,580,1.6
say:khalid say:ibnbuqailah:2
say:khalid say:ibnbuqailah:2
o:ks:kantong=Racun@1100,640 say:ibnbuqailah
ks@830,650 say:khalid
qaqa@700,580 adi@880,560 ks- khalid! qaqa! adi! card:Doa_Khalid=Bismillah,_sebaik-baik_nama,_Rabb_bumi_dan_langit,_yang_tidak_ada_penyakit_yang_membahayakan_bersama_nama-Nya
qaqa- adi- say:ibnbuqailah
ibnbuqailah- G:H2:g:org:6:3@960,560 o:hr:harta@880,640 fx1:coins@H2>khalid H2!
say:khalid
#iraq! cam:620,620,1.1 G:jz:m:cargo:3:3@840,290>400,960 fx1:path@840,277>700,500>400,960 jz!
#nabawi! di:Dahulu,_di_Madinah cam:800,560,1.8 nabi@760,560 syuwail@1010,600 G:sh:m:org:20:60@800,560 sh*kumpul say:nabi
#hirah! cam:820,560,1.6 khalid@700,640 syuwail@880,640 saksi1@960,680 saksi2@1030,640 karamah@880,480 o:hr:harta@800,560 syuwail! karamah! saksi1! saksi2!
saksi1- saksi2- karamah- hr- shb@620,600 say:syuwail cam:800,600,1.7
shb- say:khalid
syuwail- G:M:m:inf:30:10@800,820 khalid@800,700 fx1:glow@khalid cam:800,700,1.6
G:dh:x:org:12:4@1300,640>980,640 dh! tag:Para_dihqan@980,600 cam:900,600,1.2
ibnshaluba@1300,700>1060,700 o:hr:harta@1000,700 fx1:coins@ibnshaluba>khalid ibnshaluba! tag:Baniqya_dan_Barusma@1100,760
dh- ibnshaluba- hr- jarir@800,1200>880,720 G:bj:m:inf:4:2@800,1260>880,800 jarir! fx1:path@800,1200>880,740
#iraq! cam:860,200,2 ardasyir@860,176 ardasyir~ G:pk:p:org:16:6@900,200 pk*chaos ardasyir!
pk- ardasyir- khalid@840,277 o:srt:news@860,180 fx1:path@840,277>860,180 card:Surat_Khalid
#hirah! cam:800,560,1 G:M:m:inf:30:10@800,780 khalid@800,700 G:K1:m:inf:6:3@460,520 G:K2:m:inf:6:3@1110,520 big:Sekitar_setahun

== 8
#anbar! cam:800,420,1.1 syirzadz@800,380 G:Pa:p:inf:20:10@800,330 syirzadz! tag:Parit@800,620
G:Ar:g:inf:12:12@800,650 G:M:m:inf:20:10@800,900 khalid@800,830 Ar! khalid! cam:800,620,1.2
G:B:m:bow:10:10@800,780 fx1:arrows@800,660 B! cam:800,660,1.4
say@800,560/Orang-orang
syirzadz@800,470 utusan@800,560 syirzadz! utusan! o:srt:news@830,560 cam:800,520,1.6
utusan- srt- Ar- G:un:m:cargo:6:6@800,820>800,600 o:tb:timbun@800,575 un! cam:800,600,1.5
un- M@800,450 syirzadz@800,380>1400,40 G:es:m:cav:3:3@800,420>1350,60 fx1:path@800,380>1380,50 syirzadz! cam:900,300,1
syirzadz- es- B- M*kumpul M@800,400 o:su:surat@860,420 cam:800,400,1.6
#iraq! cam:800,150,2.1 tag:al-Bawazij@815,105 tag:Kalwadza@835,175 fx1:path@756,149>815,110 fx1:path@756,149>835,170
o:sb:sobek@756,170 tag:Baniqya@800,300 fx1:glow@815,110 cam:800,200,1.8
sb- fx1:glow@840,277 big:3_kali cam:830,260,1.7

== 9
#iraq! cam:760,200,2 zibriqan@756,149 khalid@756,149>756,224 G:M:m:inf:10:5@756,160>756,240 zibriqan! khalid! fx1:path@756,149>756,224
#benteng! di:'Ainut_Tamr cam:800,560,1.1 G:Pm:p:inf:16:8@920,520 mihran@960,470 G:Tg:g:inf:24:12@650,660 aqqah@650,600 mihran! aqqah!
say:aqqah cam:800,560,1.6
say:mihran
persia@1100,500 say:mihran
G:M:m:inf:24:12@800,950 G:Ma:m:inf:8:4@480,900 G:Mb:m:inf:8:4@1120,900 khalid@800,870 say:khalid cam:800,800,1.3 persia-
khalid@660,660 dekat:khalid,aqqah@660,650 aqqah%tali khalid! cam:700,640,1.7
Tg*flee Tg@100,700 M@800,760 cam:700,650,1
Pm@1500,100 mihran@1500,60 fx1:dust@1200,300 fx1:path@960,470>1450,80 cam:1000,450,1
Pm- mihran- Tg- G:Tg2:g:org:20:10@800,340 Tg2! cam:800,420,1.2
M@800,420 M*kepung Ma@520,480 Mb@1080,480 khalid@800,600
aqqah~ Tg2- khalid! cam:800,480,1.2
G:an:x:org:40:10@800,560 o:kc:kunci@800,470 khalid@700,520 an! cam:800,520,1.6
humran@720,600 sirin@880,600 anas@1000,620 humran! sirin! anas! silsilah:sirin
silsilah:sirin

== 10
#benteng! di:Dumatul_Jandal cam:800,640,1.1 iyadh@800,840 G:I:m:inf:12:6@800,900 G:D:g:inf:20:10@800,520 iyadh! D! tag:Kalb,_Bahra',_Ghassan@800,600
walid@1400,1000>1000,880 G:W:m:inf:6:3@1450,1050>1060,940 G:D2:g:inf:12:6@800,1120 walid! D2! cam:850,800,1.1
iyadh@700,860 walid@1000,880 say:iyadh say:walid:2 cam:850,860,1.6
#iraq! cam:600,370,1.4 o:srt:news@740,240 khalid@756,224 iyadh@413,477 fx1:path@420,470>750,230 say:khalid
uwaimir@756,224 khalid@756,224>413,477 G:M:m:inf:12:6@756,240>430,470 uwaimir! khalid! fx1:path@756,224>413,477
#benteng! di:Dumatul_Jandal cam:800,560,1 G:D:g:inf:20:10@800,520 G:D3:g:inf:20:10@1500,250>1100,480 D3! fx1:dust@1300,380 tag:Bahra',_Tanukh,_Kalb,_Ghassan,_adh-Dhaja'im@1150,560
ukaidir@680,470 judi@920,470 ukaidir! judi! cam:800,500,1.5
say:ukaidir
ukaidir@1300,700 judi! ukaidir! fx1:path@680,470>1300,700 cam:1000,560,1.1
ashim@1500,880>1320,730 dekat:ashim,ukaidir@1300,720 ukaidir~ ashim! cam:1300,700,1.6
ukaidir- ashim- G:K:m:inf:20:10@800,100 khalid@800,40 G:I:m:inf:12:6@800,900 iyadh@800,840 D3- G:Da:g:inf:12:6@800,200 G:Db:g:inf:12:6@800,640 khalid! iyadh! cam:800,480,1
judi@920,640 judi%tali aqra@1000,660 wadiah@1080,640 wadiah%tali aqra! judi! wadiah! cam:960,640,1.6
Da- Db- judi- wadiah- D@800,330 G:luar:g:org:14:7@620,600 luar! cam:760,520,1.1
G:tm:m:org:8:4@460,720 o:kr:keranjang@520,680 tm! tag:Bani_Tamim@460,780 cam:560,660,1.5
ashim@560,640 aqra@660,700 G:tk:g:org:8:4@600,590 kr- tm- luar- ashim! aqra! tk! cam:620,640,1.6
khalid@900,700 say:khalid cam:760,660,1.6
say:ashim
ashim- aqra- tk- fx1:hit@800,440 M@800,420 G:M:m:inf:30:10@800,420 D- K- I- iyadh@760,560 khalid@860,560 cam:800,460,1.2
#iraq! cam:520,320,1.2 fx1:glow@413,477 fx1:path@413,477>300,-20 fx1:path@413,477>840,277 tag:Syam@330,30 tag:Iraq@840,320
aqra@413,477>756,149 khalid@413,477>840,277 aqra! khalid! fx1:path@413,477>750,160 fx1:path@413,477>835,280 cam:620,320,1.2

== 11
#iraq! cam:780,150,2 aqra- khalid- zibriqan@756,149 G:Pj:p:inf:8:4@880,60>795,115 G:Aj:g:inf:6:3@640,40>725,105 Pj! Aj! zibriqan!
qaqa@840,277 o:srt:news@820,250 fx1:path@756,149>840,277 qaqa! cam:800,210,1.8
abad@840,277>790,135 urwahjad@840,277>730,100 abad! urwahjad! tag:al-Hushaid@790,120 tag:al-Khanafis@720,85 fx1:path@840,277>790,135 fx1:path@840,277>730,100
khalid@413,477>840,290 khalid! o:q:question@860,176 fx1:path@840,277>860,180 cam:700,300,1.3
q- qaqa! khalid@820,300 cam:820,250,1.8
#sawad! di:al-Hushaid cam:800,450,1.2 G:M:m:inf:20:10@800,700 qaqa@800,620 ishmah@960,640 G:P:p:inf:24:12@800,330 ruzbah@700,260 zarmihr@900,260 ruzbah! zarmihr! qaqa!
duel:qaqa,zarmihr@860,470 duel:ishmah,ruzbah@660,470 zarmihr~ ruzbah~ P*flee P@800,-100 qaqa! ishmah!
#iraq! cam:760,120,2.1 abulaila@790,135>730,95 G:al:m:cav:4:2@790,150>730,110 abulaila! fx1:path@790,135>730,95

== 12
#iraq! cam:800,90,2.1 G:mu:p:org:16:6@730,95>852,64 G:mu2:g:org:10:5@790,135>852,80 tag:al-Mushayyakh@852,40 fx1:path@730,95>850,64
#sawad! di:al-Mushayyakh cuaca:malam cam:800,420,1.1 G:E:g:org:30:10@800,330 E*sit G:M1:m:inf:8:4@300,560>620,360 G:M2:m:inf:8:4@800,900>800,480 G:M3:m:inf:8:4@1300,560>980,360 khalid@800,560 M1! M2! M3!
tag:Tempat_kabilah_Hudzail@800,240 cam:800,380,1.2
E- M1- M3- hurqush@780,400 keluarga@1060,420 o:bj:bejana@900,430 adi@600,620 adi! hurqush! cam:880,450,1.6
say:keluarga say:hurqush:2
hurqush~ keluarga%tali bj-
abduluzza@560,470 labid@640,500 abduluzza~ labid~ o:srt:news@600,520 abduluzza! labid! cam:620,480,1.8
#nabawi! cuaca:- cam:800,560,1.7 abubakr@760,560 o:hr:harta@880,620 fx1:coins@hr>760,700 G:kl:m:org:6:3@900,720 abubakr!
umar@1020,580 umar! cam:880,580,1.7
hr- kl- say:abubakr
card:Hadits
#sawad! di:ats-Tsani_dan_az-Zumail cuaca:malam cam:800,450,1.1 G:E:g:org:24:8@800,330 E*sit G:M:m:inf:16:8@800,900>800,480 M*serbu M! fx1:dust@800,420
#iraq! cuaca:- cam:620,560,1.1 G:kh5:m:cargo:3:3@852,80>400,960 fx1:path@852,70>840,280>400,960 kh5!
#nabawi! cam:800,560,1.8 ali@800,560 ali! silsilah:ali
#iraq! cam:900,340,1.3 khalid@840,277 G:M:m:inf:16:8@860,300 khalid! fx1:glow@840,277 fx1:glow@1104,290 fx1:glow@756,149 fx1:glow@1171,414

== 13
cam:600,150,1.7 khalid@840,277>511,51 G:M:m:inf:10:5@840,300>520,70 khalid! fx1:path@840,277>756,149>511,51
#sawad! di:al-Firadh cam:800,560,1.1 G:M:m:inf:24:12@800,660 khalid@800,580 khalid! big:Ramadhan_12_H
G:R:r:inf:36:12@800,-60 G:Rg:g:inf:16:8@1220,-40 R! Rg! cam:800,250,0.9 fx1:dust@800,-60
G:Rp:p:inf:14:7@380,-40 Rp! tag:Romawi@800,30 tag:Persia@380,40 tag:Arab_Nasrani@1220,40
cam:800,260,1 fx1:water@800,160 fx1:water@500,170 fx1:water@1100,150
rumi@1000,40 khalid@700,580 say:rumi say:khalid:2
rumi- R@800,330 Rg@1120,360 Rp@480,360 fx1:water@800,160 fx1:water@1120,170 fx1:water@480,170 big:Dzulqa'dah_12_H
Rg- Rp- G:M:m:inf:24:12@800,480 G:Q:r:inf:30:10@800,480 M*melee Q*melee R- fx:tempur@M khalid@800,640 cam:800,480,1.1
nofx Q- M*line M@800,560 khalid@800,640 cam:800,560,1.1 fx1:path@800,640>800,900 tag:10_hari@800,450

== 14
#iraq! cam:700,170,1.8 ashim@600,95>760,230 G:Md:m:inf:8:4@600,110>760,240 syajarah@520,60 G:Mb:m:inf:8:4@520,75 khalid@540,60 ashim! syajarah! khalid! fx1:path@600,95>760,230>835,275
#peta! cam:900,560,1 khalid@1500,-80>1100,300>600,880 G:kh:m:cav:2:2@1500,-60>620,880 khalid! fx1:path@1500,-80>1100,300>600,880
#kabah! cam:800,560,1.3 G:jm:m:org:24:12@800,560 G:jb:m:org:16:2@660,440 G:jt:m:org:16:2@955,440 khalid@800,690 khalid!
#nabawi! cam:800,560,1.7 abubakr@800,560 G:hj:m:org:20:6@800,900>800,700 abubakr! hj!
#iraq! cam:600,200,1.4 khalid@840,277 fx1:path@840,277>300,-20 tag:Ke_Syam@330,30 khalid!
card:Surat_Abu_Bakr
G:Mk:m:inf:10:5@840,290>400,0 khalid@840,277>420,-10 G:Mm:m:inf:10:5@860,300 mutsanna@860,320 khalid! mutsanna! fx1:path@840,277>420,0
Mk- khalid- Mm@790,340 mutsanna@790,340 tag:Khaffan@780,380 mutsanna! fx1:path@860,300>790,340 cam:810,300,2
cam:600,250,1.1 khalid@420,-10 khalid! fx1:path@420,-10>250,-60 tag:Menuju_Syam_dan_Yarmuk@330,40
`;
