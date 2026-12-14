/*
NASKAH ADEGAN — PERANG MU'TAH.  Panduan lengkap penulisannya ada di kepala data/uhud/naskah.js.
Setiap blok "== N" = bagian N di ../kisah-mutah.md; satu baris = satu butir (urut). "." = tanpa perubahan.
Satu bingkai infanteri muslim ~ 120 orang. Pihak r = Romawi (ungu), g = Arab Nasrani (kuning tua); bingkai musuh TIDAK sebanding (aslinya puluhan kali lebih banyak).
Latar: #syam (Madinah-Syam) · #mutah (medan) · #lembah (perjalanan, beri di:Nama) · #madinah · #nabawi (objek mimbar di 800,700) · #rumah (beri di:Nama)
Titik penting #mutah: muslimin 800,580 · musuh 800,260 · titik bertempur 800,420 · desa Mu'tah 800,860 · Masyarif 1030,-150 · sayap kanan (timur) 1050,560 · sayap kiri (barat) 550,560
Titik penting #syam: Madinah 1030,930 · Khaibar 1000,790 · Wadil Qura 845,690 · Tabuk 700,480 · Ma'an 605,285 · Mu'tah 600,180 · Ma'ab 606,90
*/
K('mutah').makro={
KEMAH:'o:k1:kemah@470,330 o:k2:kemah@620,285 o:k3:kemah@780,265 o:k4:kemah@950,285 o:k5:kemah@1110,335',
JALAN:'fx1:path@1030,920>975,820>845,690>770,570>700,480>640,380>605,295',
MUSUH:'G:Q:r:inf:60:20@800,250 G:A:g:inf:36:9@1230,230 G:A2:g:inf:36:9@380,230 G:QK:r:cav:20:10@800,130',
PERANG:'G:M:m:inf:22:11@800,430 G:Q:r:inf:44:11@800,430 M*melee Q*melee fx:tempur@M G:A:g:inf:40:20@800,235 G:QK:r:cav:20:10@800,130'};
K('mutah').naskah=String.raw`
== intro
#mutah! cam:800,420,1 G:M:m:inf:24:12@800,600 $MUSUH cover

== 1
~~ #syam! cam:700,420,1.3 haritsumair@1000,900>860,680>720,420>640,260 haritsumair! syurahbil@600,235 syurahbil! o:srt:news@haritsumair+44,0 haritsumair~ fx1:path@1000,900>850,680>710,440>640,280
~~ #syam! cam:700,420,1.3 haritsumair@640,260 haritsumair~ haritsumair! note:haritsumair=Satu-satunya_utusan_Nabi_ﷺ_yang_dibunuh
-
#syam! cam:800,560,1 G:M:m:inf:8:4@1030,880>930,760 $JALAN fx1:path@605,280>600,185 big:Jumadal_Ula_8_H
#madinah! cam:800,360,1.5 nabi@800,470 G:M:m:inf:25:5@800,340 M!
#nabawi! cam:800,560,1.7 G:sh:m:org:40:70@800,560 sh*kumpul dekat:nabi,zaid@800,560 zaid! zaid%flagm
jafar@690,600 ibnrawahah@910,600 say:nabi jafar! ibnrawahah!
-
~~ nabi! zaid! jafar! ibnrawahah!
zaid@930,520 zaid%-flagm ibnrawahah- dekat:nabi,jafar@800,560 say:jafar
say:nabi
#madinah! cam:980,560,1.8 zaid@960,570 yahudi@1040,570 dekat:zaid,yahudi@985,565 say:yahudi
say:zaid cam:980,560,2

== 2
#madinah! cam:800,290,1.6 G:M:m:inf:24:6@800,170 G:wr:m:org:50:25@800,390 zaid@690,290 jafar@800,290 ibnrawahah@910,290 ibnrawahah! fx1:tears@ibnrawahah
say:shb shb@860,350 cam:860,310,1.8
shb- say:ibnrawahah
card=Dan_tidak_seorang_pun_di_antara_kalian_melainkan_akan_mendatanginya_(neraka)… ibnrawahah! cam:880,330,1.9
kata@800,370/Kaum_muslimin cam:800,290,1.6 wr!
note:ibnrawahah=Yang_ia_minta:_ampunan_Allah_dan_tebasan_yang_mematikan
wr- zaid@690,290>740,60 jafar@800,290>800,60 ibnrawahah@910,290>860,60 M@800,170>800,-30 nabi@800,130>800,410 nabi! fx1:dust@800,30 cam:800,220,1.3
~~ nabi! tag:Tsaniyyatul_Wada'@800,470

== 3
#nabawi! cam:800,580,1.5 nabi@800,735 G:jm:m:org:75:15@800,540 ibnrawahah@790,170>860,640 ibnrawahah!
jm*kumpul jm@800,500 dekat:nabi,ibnrawahah@800,640 say:nabi cam:800,590,1.8

== 4
#syam! cam:700,430,1.25 G:M:m:inf:12:4@845,690>700,480>615,335 zaid@855,715>710,505>640,370 zaid! fx1:path@845,680>770,570>700,480>640,380>608,300
cam:690,150,1.8 G:Q:r:inf:24:8@690,15 heraklius@690,-60 heraklius! fx1:shout@heraklius zaid-
G:A:g:inf:24:8@1080,-120>895,15 fx1:dust@940,0 A!
A#12 Q! A!
#lembah! di:Ma'an cuaca:malam cam:800,480,1.5 $KEMAH G:M:m:org:64:80@800,490 M*bicara zaid@800,480 jafar@720,500 ibnrawahah@880,500 zaid!
cuaca:- shb@720,580 say:shb cam:790,510,1.7

== 5
shb- ibnrawahah@800,490 zaid@710,450 jafar@890,450 say:ibnrawahah M*kumpul cam:800,490,1.8
say:ibnrawahah
say:ibnrawahah fx1:glow@ibnrawahah
M- G:M:m:org:48:16@800,520>800,440 k1- k2- k3- k4- k5- say@800,470/Orang-orang zaid@720,360 jafar@800,350 ibnrawahah@880,360 cam:800,420,1.5

== 6
#lembah! di:Jalan_ke_Mu'tah cam:800,500,1.8 G:un:m:cargo:1:1@800,1000>800,530 dekat:ibnrawahah,zaidarqam@800,500 G:M:m:cargo:8:4@800,640 zaidarqam!
cuaca:malam note:ibnrawahah=Melantunkan_kerinduannya_kepada_syahid ibnrawahah!
cuaca:malam o:ky:kayu@840,545 fx1:tears@zaidarqam say:ibnrawahah cam:800,500,2

== 7
#mutah! cam:860,60,1.15 G:M:m:inf:24:8@810,640>830,210 $MUSUH Q@1000,-180 A@1330,-170 A2@640,-170 QK@1000,-290 fx1:dust@1000,-80
#mutah cam:800,420,1 M@830,210>800,600 $MUSUH fx1:dust@800,480
M@800,600 M#16 M*line G:MK:m:inf:6:3@1050,590 G:MR:m:inf:6:3@550,590 quthbah@1050,530 quthbah! tag:Sayap_kanan@1050,650 cam:860,500,1.3
abayah@550,530 abayah! tag:Sayap_kiri@550,650 cam:720,500,1.3
quthbah- abayah- abuhurairah@800,690 abuhurairah! fx1:sparkle@700,250 fx1:sparkle@860,250 fx1:sparkle@1230,230 fx1:sparkle@400,230 cam:800,440,1.1
dekat:tsabit,abuhurairah@800,680 say:tsabit cam:800,620,1.8

== 8
#mutah! cam:800,420,1.4 G:M:m:inf:24:12@800,580 $MUSUH zaid@800,530>800,400 zaid%flagm zaid! fx1:dust@800,440
$PERANG A2- zaid@800,430 zaid~ zaid! o:t1:spear@770,400 o:t2:spear@835,402 cam:800,430,1.7

== 9
t1- t2- zaid- jafar@800,540>800,440 jafar%kuda jafar%flagm jafar%sword jafar! cam:800,430,1.6
jafar%-kuda G:kd:m:cav:1:1@870,470 rumi@745,420 rumi2@850,410 rumi3@790,385 jafar@800,440 fx1:clash@770,430 jafar! cam:800,440,2
kd! fx1:dust@870,480
kd- fx1:hit@jafar fx1:clash@820,430 jafar%-sword
fx1:hit@jafar jafar~ rumi- rumi2- rumi3-
#mutah! cuaca:senja cam:800,450,1.9 jafar@800,450 jafar~ jafar%arrows ibnumar@640,620>760,470 dekat:ibnumar,jafar@790,450 ibnumar! G:sh:m:org:6:3@900,540
-
cuaca:senja ibnumar! jafar! cam:795,450,2.2
cuaca:- sh- ibnumar- jafar@800,450 jafar! note:jafar=Umurnya:_33,_39,_atau_41_tahun cam:800,450,2
jafar%-arrows fx1:glow@jafar fx1:sparkle@770,430 fx1:sparkle@830,430 note:jafar=Dua_sayap_di_surga
#madinah! cam:880,620,2 dekat:ibnumar,abdjafar@880,620 say:ibnumar
-

== 10
#mutah! $PERANG cam:800,430,1.6 ibnrawahah@800,560>800,470 ibnrawahah%kuda ibnrawahah%flagm ibnrawahah!
ibnrawahah%-kuda note:ibnrawahah=Memaksa_dirinya_turun_dari_kuda cam:800,460,1.8
#mutah cam:800,600,2 ibnrawahah@800,600 sepupu@800,760>750,610 dekat:sepupu,ibnrawahah@790,600 o:dg:daging@790,640 say:sepupu
fx1:clash@740,490 fx1:clash@860,480 fx1:dust@800,490 say:ibnrawahah cam:800,580,1.8
sepupu- dg@790,640>730,665 ibnrawahah%sword ibnrawahah@800,600>800,440 ibnrawahah~ ibnrawahah! fx1:hit@800,440 cam:800,500,1.7

== 11
dg- ibnrawahah- tsabit@800,580 tsabit%flagm tsabit! G:sh:m:org:12:56@800,580 sh*kumpul say:tsabit cam:800,560,1.8
shb@880,620 say:shb:1 say:tsabit:2
shb- sh*kumpul dekat:tsabit,khalid@800,580 tsabit%-flagm khalid%flagm khalid! fx1:glow@khalid cam:800,570,2
tsabit- sh- khalid@800,580>800,440 khalid%sword o:pt:patah@850,490 o:pt2:patah@745,495 fx1:clash@830,420 say:khalid cam:800,450,1.8
-
#mutah! cam:800,470,1.15 $MUSUH G:MD:m:inf:8:8@800,540>1010,610>800,680 G:MB:m:inf:8:8@800,680>590,610>800,540 G:MK:m:inf:6:3@1080,600>800,740>520,600 G:MR:m:inf:6:3@520,600>800,480>1080,600 khalid@800,610 khalid%flagm khalid! tag:Kanan_↔_kiri@1080,660 tag:Depan_↔_belakang@800,725
Q%ragu A%ragu A2%ragu Q*flee A*flee A2*flee Q@800,250>820,60 A@1230,230>1260,40 A2@380,230>420,40 QK@800,130>840,-120 o:f1:flagm@700,500 o:f2:flagm@900,500 fx1:dust@800,130 fx1:dust@1200,110 fx1:dust@420,110 cam:800,330,1
#mutah! $PERANG cam:860,440,1.7 quthbah@930,600>860,460 duel:quthbah,malik@880,440 quthbah%sword malik~ fx1:hit@malik quthbah!

== 12
#mutah! cam:800,560,1 $MUSUH G:M:m:inf:24:8@800,460>800,800 khalid@800,500>800,870 khalid%flagm khalid! fx1:path@800,500>800,740 tag:Pendapat_pertama@560,700
#mutah! cam:800,300,1 $MUSUH Q*flee A*flee A2*flee Q@800,250>820,20 A@1230,230>1260,0 A2@380,230>420,0 QK@840,-120 G:M:m:inf:24:8@800,580>800,330 M*serbu khalid@800,600>800,420 khalid%flagm fx1:dust@800,130 tag:Pendapat_kedua@800,480
#nabawi! cam:800,560,1.5 o:mb:mimbar@800,725 nabi@800,680 G:jm:m:org:90:15@800,480 say:nabi
#mutah cam:800,340,1.3 khalid! fx1:glow@khalid
#mutah! cam:800,440,1 $MUSUH G:kp:r:inf:34:17@800,430 kp*kepung G:M:m:inf:24:8@800,440>800,690 khalid@800,460>800,770 khalid%flagm khalid! fx1:path@800,470>800,640 fx1:dust@800,570
~~ card:Ibnul_Qayyim=*
~~ khalid! fx1:glow@khalid note:khalid=Mundur_teratur_itu_sendiri_kemenangan
-

== 13
~~ #nabawi! cam:800,560,1.7 yala@790,170>860,560 dekat:nabi,yala@800,560 yala! say:nabi
~~ #nabawi! cam:800,560,1.8 dekat:nabi,yala@800,560 say:yala
#nabawi! cam:800,560,1.5 o:mb:mimbar@800,725 nabi@950,600>800,680 nabi! G:jm:m:org:90:15@800,480
say:nabi fx1:tears@nabi cam:800,590,1.6
say:nabi
-
say:nabi fx1:tears@nabi
say:nabi fx1:glow@nabi cam:800,600,1.8

== 14
#rumah! di:Rumah_Ja'far cam:800,470,1.5 asma@730,540 asma! o:ad:adonan@660,575 muhammadjafar@870,560 abdjafar@950,560 silsilah:jafar
nabi@800,920>800,610 dekat:muhammadjafar,nabi,abdjafar@830,600 say:nabi fx1:tears@nabi cam:800,560,1.8
dekat:nabi,asma@770,560 muhammadjafar@900,610 abdjafar@960,590 say:asma:1 say:nabi:2
nabi- muhammadjafar- abdjafar- asma@800,540 G:wn:w:org:22:50@800,540 wn*kumpul fx1:shout@asma fx1:tears@asma
#nabawi! cam:1130,580,1.8 nabi@1060,590 G:kl:w:org:5:3@1180,600 o:hd:hidangan@1030,660 say:nabi
#nabawi! cam:1040,560,1.7 nabi@920,570 fx1:tears@nabi aisyah@1135,560 aisyah! note:aisyah=Melihat_dari_celah_pintu
lelaki@790,170>880,560 lelaki! fx1:path@930,540>860,350>792,200 note:nabi=Laranglah_mereka cam:940,480,1.5

== 15
#rumah! di:Rumah_Ja'far cam:800,540,1.8 nabi@800,920>760,560 asma@880,500 G:wn:w:org:6:3@930,570 say:nabi
wn- dekat:muhammadjafar,nabi,abdjafar@800,580 abdjafar! say:abdjafar
pencukur@800,900>900,600 o:ck:cukur@905,630 fx1:sparkle@muhammadjafar cam:820,580,1.9
pencukur- ck- say:nabi
muhammadjafar@920,540 dekat:nabi,abdjafar@800,570 abdjafar! fx1:glow@abdjafar say:nabi cam:810,560,2
dekat:nabi,asma@800,560 abdjafar@900,620 muhammadjafar@960,600 say:nabi
-
#madinah! cam:960,610,1.8 dekat:abubakr,asma@930,600 ali@1060,620 asma! tag:Setelah_'iddah@930,650 tag:Setelah_Abu_Bakr_wafat@1060,672

== 16
#mutah! cam:700,680,2 yaman@700,690 yaman! o:kl:kulit@745,690 kl! note:yaman=Membuat_perisai_dari_kulit_unta
kl- o:bt:rock@690,670 yaman@672,650>745,640 G:kd:r:cav:1:1@1000,560>790,660 o:pl:pelana@800,615 rumi@775,640 fx1:hit@rumi rumi~ fx1:clash@760,640 yaman! cam:750,650,2
rumi- bt- o:hr:harta@840,640 khalid@900,640 dekat:yaman,khalid@780,600 pl@800,615>850,600 fx1:coins@yaman>hr khalid! cam:800,630,2
#nabawi! cam:800,560,1.8 nabi@800,540 auf@700,580 khalid@900,580 auf! o:pl:pelana@800,620 note:nabi=Kembalikan_kepadanya
dekat:auf,khalid@830,600 say:auf pl@720,660
nabi@800,520 say:nabi khalid! auf@700,600 khalid@900,600
-

== 17
#madinah! cam:800,160,1.4 nabi@800,470>800,270 G:wr:m:org:40:20@800,340 G:M:m:inf:22:11@800,-40>800,90 G:an:m:org:10:5@800,320>800,190 an*waver khalid@800,150 fx1:dust@800,30
an- dekat:nabi,abdjafar@800,260 say:nabi cam:800,220,1.8
khalid- G:or:m:org:10:5@700,165 fx1:dustthrow@710,155>770,100 say@700,155/Sebagian_orang cam:760,180,1.5
or- say:nabi
-
M@800,90 M#19 G:lr:m:inf:3:3@1000,90 lr%ragu lr! tag:Hanya_sekelompok@1000,140 cam:860,170,1.5
#nabawi! cuaca:malam cam:960,540,1.7 nabi@1010,550 G:lr:m:org:8:4@840,600 ibnumar@860,540 ibnumar! say:ibnumar
cuaca:malam dekat:ibnumar,nabi@960,550 say:nabi

== 18
#mutah! cam:800,590,1.7 o:q1:grave@710,560 o:q2:grave@770,560 o:q3:grave@830,560 o:q4:grave@890,560 o:q5:grave@710,615 o:q6:grave@770,615 o:q7:grave@830,615 o:q8:grave@890,615
q1- q2- q3- q4- q5- q6- q7- q8- jafar@560,590 zaid@720,590 masud@880,590 wahb@1040,590 jafar~ zaid~ masud~ wahb~ tag:Muhajirin@800,500 cam:800,580,1.7
jafar- zaid- masud- wahb- ibnrawahah@560,590 abbad@720,590 harits@880,590 suraqah@1040,590 ibnrawahah~ abbad~ harits~ suraqah~ tag:Anshar@800,500
ibnrawahah- abbad- harits- suraqah- o:q1:grave@710,540 o:q2:grave@770,540 o:q3:grave@830,540 o:q4:grave@890,540 o:q5:grave@710,595 o:q6:grave@770,595 o:q7:grave@830,595 o:q8:grave@890,595 o:q9:grave@710,650 o:q10:grave@770,650 o:q11:grave@830,650 o:q12:grave@890,650 fx1:glow@710,650 fx1:glow@770,650 fx1:glow@830,650 fx1:glow@890,650
~~ card:Empat_nama_tambahan=*
#mutah! cam:800,420,1 $MUSUH G:M:m:inf:3:3@800,580 M! tag:3.000@800,630 tag:200.000@800,330
card

== 19
#makkah! cam:800,660,1.8 zaid@760,680 khadijah@840,680 nabi@920,650 zaid! dekat:khadijah,zaid,nabi@820,670
khadijah- haritsah@800,1000>690,680 dekat:zaid,nabi@850,660 zaid! note:haritsah=Ayahnya_datang_menjemput fx1:glow@zaid
haritsah- zaid! fx1:sparkle@zaid cam:850,660,2
card=Maka_ketika_Zaid_telah_mengakhiri_keperluannya_dengan_istrinya,_Kami_nikahkan_engkau_dengannya… zaid!
#nabawi! cam:800,560,1.8 nabi@800,540 zaid@720,590 usamah@880,590 dekat:zaid,nabi,usamah@800,560 say:nabi

== 20
#habasyah! cam:800,560,1.6 jafar@800,900>800,570 G:mh:m:org:14:7@800,950>800,650 jafar!
#nabawi! cam:800,560,1.9 dekat:nabi,jafar@800,560 say:nabi
#rumah! di:Rumah_Ja'far cam:800,540,1.7 jafar@800,480 o:hd:hidangan@800,560 o:km:kurma@730,555 o:gd:gandum@870,555 G:ms:m:org:16:56@800,570 ms*kumpul jafar!
abuhurairah@690,500 abuhurairah! say:abuhurairah

== 21
#lembah! di:'Aqabah,_Mina cuaca:malam cam:800,500,1.8 nabi@800,480 G:nq:m:org:12:56@800,480 nq*kumpul ibnrawahah@880,550 ibnrawahah!
#nabawi! cam:800,430,1.15 o:mb:mimbar@800,725 nabi@800,680 G:jm:m:org:60:15@800,540 ibnrawahah@790,-60>790,180 ibnrawahah! say:nabi
say:nabi fx1:glow@ibnrawahah
#lembah! di:Perjalanan_yang_sangat_panas cam:800,500,1.7 dekat:nabi,ibnrawahah@800,470 abudarda@660,560 G:sh:m:org:24:12@820,620 sh*sit say:abudarda abudarda@620,580
~~ #makkah! cam:800,470,1.6 G:M:m:org:24:12@800,610 nabi@800,400 ibnrawahah@860,400 dekat:ibnrawahah,nabi@820,400 ibnrawahah! tag:'Umrah_Qadha'@800,690
== 22
~~ #mutah! cam:800,420,1 $MUSUH G:M:m:inf:24:12@800,580>800,470 M! fx1:dust@800,540
~~ #nabawi! cam:800,560,1.8 nabi@800,520 auf@700,600 khalid@900,600 khalid! note:nabi=Menegur_yang_menyindir_Khalid
~~ #rumah! di:Rumah_Ja'far cam:800,540,1.9 dekat:nabi,asma@790,540 abdjafar@720,620 muhammadjafar@860,620 nabi! fx1:glow@nabi
~~ #syam! cam:760,520,1.1 G:M:m:inf:8:4@1010,880 fx1:path@1010,880>845,690>700,480>600,200 fx1:path@600,180>520,80 tag:Syam@470,120

`;
