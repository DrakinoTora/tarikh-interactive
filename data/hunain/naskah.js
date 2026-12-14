/*
NASKAH ADEGAN — PERANG HUNAIN, AUTHAS, DAN THA'IF.  Panduan lengkap penulisannya ada di kepala data/uhud/naskah.js.
Setiap blok "== N" = bagian N di ../kisah-hunain.md; satu baris = satu butir (urut). "." = tanpa perubahan.
Satu bingkai pasukan ~ 300 orang di medan Hunain (12.000 orang = 40 bingkai). Pihak g = Hawazin dan Tsaqif (kuning tua).
Latar: #hunain (medan) · #sekitar (Makkah–Tha'if) · #thaif (kota dan pengepungan) · #lembah (perjalanan, Authas, Ji'ranah; beri di:Nama) · #kabah · #fath · #madinah · #nabawi
Titik #hunain: masuk dari barat 430,545 · titik bertempur 820,500 · Hawazin 1230,470 · celah utara 685,290 dan 1065,270 · celah selatan 760,770 dan 1095,740 · tempat Nabi ﷺ bertahan (bergeser ke kanan = selatan) 650,590 · celah bukit Malik 1460,300
Titik #sekitar: Makkah 330,620 · Ji'ranah 470,440 · Hunain 650,540 · Nakhlah 800,420 · Qarn 960,400 · Tha'if 1010,740 · Liyyah 1100,890 · Authas 1260,120
Titik #thaif: kota 740,522 · atas tembok utara 740,388 · atas tembok timur 894,500 · gerbang 740,640 · perkemahan pertama 1040,430 · perkemahan mundur 1290,330
*/
K('hunain').makro={
KEMAH:'o:k1:kemah@470,330 o:k2:kemah@620,285 o:k3:kemah@780,265 o:k4:kemah@950,285 o:k5:kemah@1110,335',
PERANG:'G:M:m:inf:22:11@820,500 G:Q:g:inf:30:10@820,500 M*melee Q*melee fx:tempur@M',
TEMBOK:'G:T:g:bow:10:10@740,388 G:T2:g:bow:4:1@894,505',
RAMPASAN:'o:hr1:harta@560,330 o:hr2:harta@660,310 G:ternak:g:cargo:15:5@960,320'};
K('hunain').naskah=String.raw`
== intro
#hunain! cam:800,500,1 G:M:m:inf:40:10@380,555 G:Q:g:inf:30:6@1240,470 cover

== 1
#sekitar! cam:1080,400,1.1 malik@1480,420>1260,60 malik! G:h1:g:org:22:6@1020,700>1150,190 G:h2:g:org:18:6@1480,520>1290,220 G:h3:g:org:18:6@1560,180>1390,140 fx1:path@1030,690>1140,600>1140,330>1180,240 fx1:path@1470,500>1330,270 fx1:path@1540,180>1440,150
~~ h1! h2! h3!
~~ h1! h2! h3! big:20.000_orang
#sekitar! cam:1260,230,1.5 malik@1260,60 G:h1:g:org:24:6@1040,250 G:h2:g:org:18:6@1150,270 G:h3:g:org:18:6@1260,280 G:h4:g:org:18:6@1370,270 G:h5:g:org:4:4@1480,250 tag:Tsaqif@1040,325 tag:Nashr@1150,325 tag:Jusyam@1260,335 tag:Sa'd_bin_Bakr@1372,325 tag:Bani_Hilal@1485,290
h1- h2- h3- h4- h5- G:kb:g:org:24:6@1120,330 G:kl:g:org:24:6@1400,330 kb*waver kl*waver kb! kl! tag:Ka'b@1120,400 tag:Kilab@1400,400
#lembah! di:Jalan_ke_Authas cam:800,520,1.5 malik@800,370 malik! G:Q:g:inf:14:7@800,460 G:kel:g:org:34:17@800,560 G:ternak:g:cargo:12:6@800,660 note:malik=Bawalah_harta,_istri,_dan_anak-anak
~~ #lembah! di:Jalan_ke_Authas cam:800,500,1.3 G:b1:g:cav:14:7@800,330 G:b2:g:inf:14:7@800,430 G:b3:g:org:20:10@800,530 G:b4:g:cargo:12:6@800,680 tag:Berkuda@980,330 tag:Pejalan_kaki@980,430 tag:Wanita@980,530 tag:Ternak@980,680
#lembah! di:Authas cam:800,500,1.2 $KEMAH o:k6:kemah@560,440 o:k7:kemah@1030,440 malik@800,400 G:Q:g:org:40:20@800,500 G:kel:g:org:30:10@620,620 G:ternak:g:cargo:12:6@980,640

== 2
#lembah! di:Authas $KEMAH cam:800,500,1.7 malik@870,480 G:Q:g:org:24:12@800,640 duraid@1180,620>760,480 o:td:tandu@duraid+0,22 duraid!
G:kel:g:org:18:6@560,590 G:ternak:g:cargo:8:4@1050,590 say:duraid
say:malik
say:duraid
note:duraid=Pindahkan_mereka_ke_tempat_yang_aman fx1:path@1090,550>1120,470>1060,380 fx1:path@540,550>520,470>570,390
say:malik malik%sword
kata:g@1000,620/Hawazin Q! malik%-sword
Q- G:Q:g:inf:24:12@800,650 o:s1:sarung@640,560 o:s2:sarung@960,560 say:malik

== 3
#lembah! di:Perkemahan_Hawazin $KEMAH cam:800,500,1.7 malik@800,470 mata@640,960>620,520 say:mata
#lembah! di:Perkemahan_Hawazin cuaca:malam $KEMAH cam:800,500,1.6 malik@800,360 G:Q:g:org:44:62@800,500 Q*kumpul ibnabihadrad@800,1000>790,700>800,500 ibnabihadrad! fx1:path@790,820>800,600
-

== 4
#kabah! cam:800,590,1.9 dekat:nabi,shafwan@800,600 shafwan! note:nabi=Meminjam_baju_besi_dan_senjata
say:shafwan:1 say:nabi:2
#kabah! cam:800,610,1.7 dekat:nabi,shafwan@760,600 o:z1:zirah@900,640 o:z2:zirah@990,620 o:z3:zirah@1080,640 shafwan! tag:100_baju_besi@990,695 tag:atau_30–40@990,735
#kabah! cam:800,610,1.8 dekat:nabi,shafwan2@780,600 o:z1:zirah@930,640 o:z2:zirah@1020,625 note:nabi=Menawarkan_ganti
say:shafwan2 fx1:glow@shafwan2 cam:800,600,1.9

== 5
#sekitar! cam:560,570,1.6 G:M:m:inf:24:8@330,640>560,600 nabi@320,610>640,530 nabi! fx1:path@350,616>480,590>640,545 tag:5_Syawal@400,700 tag:atau@485,700 tag:6_Syawal@570,700
#fath! cam:780,420,1.2 G:M:m:inf:80:20@760,330 G:K:m:inf:16:8@760,680 tag:10.000_dari_Madinah@760,430 tag:2.000_dari_Makkah@760,745
#kabah! cam:800,590,1.9 dekat:nabi,attab@800,600 attab! note:attab=Amir_Makkah
~~ #hunain! cuaca:senja cam:560,540,1.3 G:M:m:inf:40:10@160,570>420,555 nabi@120,600>430,600 nabi! big:10_Syawal
~~ #hunain! cuaca:senja cam:480,540,1.2 G:M:m:inf:40:10@400,555 nabi@430,610 M! big:±_12.000_orang
#lembah! di:Jalan_ke_Hunain cam:800,480,1.3 nabi@800,60>800,300 G:M:m:inf:30:6@800,-100>800,430 G:pn:x:org:14:7@800,60>800,680 pn! tag:Penonton@800,735 fx1:dust@800,560

== 6
#lembah! di:Jalan_ke_Hunain cam:810,470,1.6 o:ph:pohon@960,460 nabi@740,940>720,430 G:M:m:org:44:11@740,1060>740,600 ph! M!
#lembah! di:Masa_jahiliyah cuaca:senja cam:800,500,1.7 o:ph:anwath@800,500 G:Q:x:org:34:74@800,530 Q*kumpul
#lembah! di:Jalan_ke_Hunain cam:810,470,1.7 o:ph:pohon@990,470 nabi@720,430 G:M:m:org:44:11@740,620 baru@930,560 say:baru
baru- card:Rasulullah_ﷺ
say:nabi cam:780,480,1.8
~~ nabi! note:nabi=Menegur_dan_mengajari,_tanpa_menghukum

== 7
#lembah! di:Dekat_Hunain cuaca:senja cam:800,500,1.6 nabi@760,470 G:M:m:org:44:11@780,650 penunggang@1060,60>860,440 penunggang%kuda say:penunggang
-
say:nabi
penunggang- anas@870,520 say:nabi:1 say:anas:2
cuaca:malam anas%kuda anas@870,520>980,380>1170,250 anas! fx1:path@890,500>1000,370>1150,265 cam:930,400,1.5
#lembah! di:Dekat_Hunain cuaca:senja cam:880,420,1.5 nabi@640,520 G:M:m:org:60:10@790,520 anas@1170,250 anas%kuda nabi! fx1:path@660,505>900,380>1140,265
nabi@700,500 M@820,620 anas@1170,250>960,420 say:nabi anas!
#lembah! di:Puncak_lembah cuaca:malam cam:1110,290,1.9 anas@1170,250 anas%kuda anas!
#lembah! di:Dekat_Hunain cam:800,500,1.9 dekat:nabi,anas@800,500 say:nabi fx1:glow@anas

== 8
#hunain! cuaca:malam cam:900,480,1.15 malik@1290,420 malik! G:Q:g:inf:14:7@1230,490 G:c1:g:bow:8:2@1200,470>685,290 G:c2:g:bow:8:2@1200,460>1065,270 G:c3:g:inf:8:2@1180,500>760,770 G:c4:g:inf:8:2@1220,510>1095,745 fx1:path@1180,470>720,430>690,350 fx1:path@1180,450>1070,400>1065,330 fx1:path@1170,520>800,610>765,700 fx1:path@1190,520>1100,590>1097,680
cuaca:malam nabi@-120,580>330,545 nabi%kuda G:M:m:inf:40:10@-260,590>440,550 M! cam:720,500,1.05 fx1:dust@330,580
~~ khalid@610,545 khalid%kuda khalid! G:kl:m:cav:8:4@590,600 kl! tag:Bani_Sulaim@590,655
cuaca:senja G:kd:g:cav:14:7@1120,480>700,515 kd*serbu Q@1230,490>960,500 M*flee M@440,550>120,580 nabi@420,560 nabi%kuda c3@760,770>720,640 c1@685,290>670,440 fx1:dust@560,540 fx1:dust@300,570 cam:640,510,1.2
#hunain! cam:800,470,1.35 G:M:m:inf:26:13@760,510 M*chaos G:Q:g:inf:14:7@1260,465 o:hr:harta@730,550 o:hr2:harta@850,510 G:c1:g:bow:8:2@685,290 G:c2:g:bow:8:2@1065,270 fx:arrows@685,330>740,490 fx:arrows@1060,310>850,480
~~ M! note@760,380=Berangkat_tergesa-gesa_tanpa_perlengkapan_cukup
~~ fx1:arrows@685,330>740,490 fx1:arrows@1060,310>850,480 bara@640,600 say:bara
#hunain! cam:560,520,1.1 G:M:m:inf:40:10@160,580 M*flee G:Q:g:inf:24:8@820,500 card
~~ #hunain! cam:640,590,1.8 nabi@650,590 nabi%kuda G:Q:g:inf:20:10@960,500 say:nabi

== 9
#hunain! cam:560,550,1.5 G:M:m:inf:30:10@230,570 M*flee G:Q:g:inf:20:10@960,490 nabi@600,545>650,590 nabi%kuda nabi! say:nabi
#hunain! cam:540,580,1.8 nabi@650,570 nabi%kuda abbas@560,530 harits2@740,530 ali@480,600 fadhl@565,650 rabiah@745,650 aiman@830,600 usamah@655,690 silsilah:bertahan
cam:640,580,1.8 nabi! abubakr@540,590 umar@760,590 abbas@600,500 harits2@700,500 ali@470,540 fadhl@480,660 rabiah@820,650 aiman@840,540 abubakr! umar!
#hunain! cam:640,590,1.7 nabi@650,590 nabi%kuda G:sh:m:inf:9:30@650,590 sh*kumpul sh! tag:100,_80,_atau_lebih_sedikit@650,690
#hunain! cam:650,590,1.9 dekat:nabi,harits2@650,590 nabi%kuda harits2! harits2%tali
~~ nabi! fx1:glow@nabi
say:nabi fx1:glow@nabi
-
dekat:abbas,nabi,harits2@650,590 abbas! abbas%tali fx1:path@720,580>800,550
#hunain! cam:720,560,1.7 susun:bara,nabi@650,570 nabi%kuda G:Q:g:inf:20:10@900,510 Q*serbu G:sh:m:inf:6:3@640,480 fx1:clash@765,540 say:bara

== 10
#hunain! cam:330,570,1.7 G:M:m:inf:22:11@160,590 M*flee abusufyan@380,560 say:abusufyan
kaladah@460,600 abusufyan@300,540 say:kaladah fx1:shout@kaladah
dekat:shafwan,kaladah@440,590 abusufyan- say:shafwan cam:400,570,1.9
~~ #hunain! cam:360,570,1.8 abusufyan@250,600 shafwan@340,610 hakim@430,600 abusufyan! shafwan! hakim! note@340,500=Menunggu_siapa_yang_menang

== 11
#hunain! cam:600,570,1.7 dekat:nabi,abbas@650,590 nabi%kuda G:M:m:inf:24:12@300,570 M*flee say:nabi fx1:shout@abbas
-
~~ fx1:shout@abbas abbas! note:abbas=Menyeru_Bani_al-Harits_bin_al-Khazraj
M- G:an:m:inf:14:7@230,580>470,570 an*serbu kata@470,540/Anshar abbas!
an- lari@330,590>520,580 lari%sword lari%bow G:un:m:cargo:1:1@330,585 o:zr:armor@lari+0,-6 fx1:path@350,590>510,582 lari!
lari- zr- un- G:an:m:inf:16:8@520,570>650,680 say:abbas cam:640,590,1.7
#hunain! cam:780,530,1.5 nabi@650,590 nabi%kuda abbas@560,640 $PERANG M#8 M! fx1:dust@820,520
nabi! say:nabi fx1:dust@800,480

== 12
#hunain! cam:760,540,1.6 nabi@690,570 nabi%kuda $PERANG fx1:dustthrow@nabi>840,500 say:nabi
nabi%-kuda fx1:dustthrow@nabi>850,490 say:nabi cam:760,530,1.7
-
Q*flee Q@820,500>1180,480 M@820,500>880,510 M*serbu nofx fx1:dust@1060,490 fx1:dust@1180,470 nabi! cam:900,520,1.3
#hunain! cam:560,570,1.6 nabi@650,580 tw1@690,650 tw2@730,645 tw3@690,690 tw4@735,688 tw1%tali tw2%tali tw3%tali tw4%tali G:M:m:inf:20:10@80,590>330,580 tw1! tw2! tw3! tw4!
#hunain! cam:940,500,1.9 bendera@960,500 bendera%flagh G:un:g:cargo:1:1@962,530 ali@820,520>905,505 ali%sword anshar@1060,540>1005,515 anshar%sword bendera~ ali! fx1:hit@un fx1:clash@985,500 G:Q:g:inf:10:5@1130,470
#hunain! cam:860,440,1.4 jubairmuthim@600,560 jubairmuthim! o:kh:selubung@860,60>860,420 G:Q:g:inf:20:10@880,500>1060,490 Q*flee fx1:nur@880,500 G:M:m:inf:16:8@640,640

== 13
#hunain! cam:800,540,1.6 $PERANG M@960,480 Q@960,480 nabi@660,570 nabi%kuda syaibah@890,680 syaibah%sword say:syaibah silsilah:syaibah
syaibah@890,680>760,620>580,620>640,500 nabi@660,570 fx1:fire@646,530 fx1:kilat@650,525 cam:700,560,1.9
dekat:nabi,syaibah@660,580 syaibah%-sword say:nabi
syaibah- dekat:nabi,syaibah2@660,580 say:syaibah2 fx1:glow@syaibah2
nabi@660,580 syaibah2@720,580>850,510 syaibah2%sword say:nabi syaibah2! fx1:clash@880,500 cam:780,550,1.7
~~ #lembah! di:Setelah_perang cam:800,500,1.9 dekat:nabi,syaibah2@800,500 say:nabi

== 14
#hunain! cam:640,590,1.9 dekat:abuthalhah,ummusulaim@640,590 ummusulaim%belati ummusulaim!
-
abuthalhah@540,600 dekat:nabi,ummusulaim@660,590 say:ummusulaim
note@690,520=Bunuh_saja_yang_lari say:nabi

== 15
#hunain! cam:820,500,1.9 $PERANG M@820,470 Q@820,470 shb@780,560 musyrik@800,560 abuqatadah@900,580>824,560 abuqatadah%sword musyrik~ fx1:hit@musyrik abuqatadah! cam:810,530,1.9
-
#hunain! cam:660,580,1.6 nabi@660,570 G:sh:m:org:44:76@660,570 sh*kumpul say:nabi
~~ abuthalhah@820,540 abuthalhah! o:z1:armor@890,600 o:z2:armor@930,580 o:z3:sword@960,610 o:z4:armor@900,640 tag:Barang_20_orang@930,690
abuqatadah@790,580 abuqatadah! note:abuqatadah=Mencari_saksi_sampai_tiga_kali cam:690,580,1.8
shb@960,640 o:zr:armor@985,655 say:shb
abubakr@520,620 say:abubakr
shb- nabi! say:nabi zr@985,655>820,620
#madinah! cam:1000,620,1.8 abuqatadah@920,640 o:kb:garden@1030,640 abuqatadah! kb!
~~ card:Hukumnya=*

== 16
#hunain! cam:1200,460,1.6 G:M:m:inf:16:8@1180,480 G:Q:g:inf:12:6@1180,480 M*melee Q*melee fx:tempur@M benderam@1240,440 benderam%flagh benderam~ benderam! tag:Bani_Malik@1250,400
#hunain! cam:1440,320,1.5 malik@1250,440>1445,330 malik! G:kd:g:cav:8:4@1240,460>1440,290 G:lm:g:org:20:10@1180,490>1600,370 fx1:path@1230,470>1400,430>1560,390 tag:Yang_lemah@1560,425
lm- zubair@1000,500>1400,390 zubair%kuda zubair%sword zubair! kd@1440,290>1590,330 kd*flee malik@1445,330>1640,360 fx1:dust@1470,320 fx1:clash@1420,350
#sekitar! cam:930,430,1.15 G:h1:g:org:20:5@690,540>1010,690 G:h2:g:org:20:5@690,520>1250,190 G:h3:g:org:10:5@690,510>810,460 fx1:path@680,545>780,590>900,650>980,715 fx1:path@690,510>800,440>950,410>1190,220 fx1:path@670,520>740,480>785,435 h1! h2! h3!
#lembah! di:Setelah_pertempuran cam:800,500,1.9 duraid@800,500 o:td:tandu@duraid+0,16 rabiahr@560,540>720,500 rabiahr%sword dekat:rabiahr,duraid@790,500 duraid~ fx1:hit@duraid rabiahr!
-
#lembah! di:Medan_perang cam:800,500,1.8 wanita@800,540 wanita~ wanita! o:kn:cloth@800,545 nabi@740,500 G:sh:m:org:12:6@600,480 khalid@1060,420 say:nabi:1 note:khalid=Jangan_membunuh_anak-anak_dan_pekerja fx1:path@780,490>1020,425
#sekitar! cam:560,490,1.9 masud@660,520>530,415 masud! G:ternak:g:cargo:8:4@660,540>560,400 G:tw:g:org:20:10@680,560>450,490 fx1:path@640,530>560,480>490,445
~~ tag:6.000_tawanan@450,540 tag:24.000_unta@640,400 tag:40.000_lebih_kambing@640,440 tag:4.000_uqiyah_perak@640,480 masud!

== 17
#sekitar! cam:950,330,1.2 abuamir@660,530>800,420>960,400>1180,190 abuamir! G:M:m:inf:10:5@650,560>1080,260 G:Q:g:inf:8:4@1290,200 fx1:path@690,510>800,430>950,410>1150,240
#lembah! di:Authas cam:800,500,1.7 duel:abuamir,saudara@760,500 abuamir%sword G:sd:g:inf:9:3@1000,500 G:M:m:inf:10:5@560,560 say:abuamir
sd- saudara- saudara10@840,500 dekat:abuamir,saudara10@780,500 abuamir%-sword say:saudara10
saudara10@840,500>1050,330 abuamir@760,500 jusyami@1060,600 jusyami%bow fx1:panah@jusyami>abuamir abuamir%arrows abuamir! cam:860,500,1.6
-
abumusa@620,540>1010,600 abumusa%sword jusyami@1060,600 jusyami~ say:abumusa cam:900,540,1.7
jusyami- saudara10- abumusa%-sword dekat:abumusa,abuamir@760,500 abuamir%-arrows fx1:water@abuamir cam:770,500,2
say:abuamir abuamir~
#lembah! di:Di_hadapan_Nabi_ﷺ cam:800,500,1.9 dekat:nabi,abumusa@800,500 o:bj:bejana@860,590 say:nabi
bj- say:abumusa:1 say:nabi:2 fx1:glow@abumusa

== 18
#hunain! cam:800,540,1.8 aiman@560,540 aiman~ aiman!
yazid@720,540 yazid~ yazid! G:kd:m:cav:1:1@840,600 fx1:dust@850,610
kd- suraqah@880,540 suraqah~ suraqah!
abuamir@1040,540 abuamir~ abuamir!

== 19
#thaif! cam:740,500,1.5 $TEMBOK G:tq:g:inf:14:7@740,540 G:lr:g:org:14:3@820,900>745,700>745,590 tq!
~~ tq! o:g1:gandum@690,470 o:g2:gandum@740,460 o:g3:kurma@790,470 tag:Bekal_setahun@740,430
#sekitar! cam:930,620,1.2 G:M:m:inf:20:5@660,530>960,400>1150,600>1170,760>1090,840 nabi@670,510>960,380>1170,600>1190,740>1060,790 fx1:path@690,510>800,430>960,405>1060,480>1150,600>1170,760>1110,870>1040,830
~~ #lembah! di:Negeri_Daus cam:800,500,1.8 o:ar:arca1@800,460 ar%fallen fx1:fire@800,440 thufail@720,520 thufail! G:ds:m:org:24:8@620,620 tag:400_orang_menyusul@640,680
~~ #lembah! di:Menuju_Tha'if cam:800,500,1.5 khalid@800,620 khalid%kuda khalid! G:kd:m:cav:12:6@800,520 G:M:m:inf:24:6@800,330 nabi@800,400
#lembah! di:Bahratur_Ragha' cam:800,500,1.7 o:ms:masjidk@800,440 nabi@800,530 G:M:m:org:40:10@800,630 ms!
#lembah! di:Liyyah cam:800,500,1.6 o:kb:kubu@860,440 kb%fallen nabi@680,520 G:M:m:inf:10:5@820,560 fx1:gali@800,470>900,480 fx1:dust@870,420
#lembah! di:al-Yusra cam:800,500,1.6 nabi@800,900>800,470 G:M:m:inf:24:3@800,1100>800,680 say:nabi
#lembah! di:Kubur_Abu_Righal cam:800,520,1.9 nabi@700,480 o:gr:grave@800,540 shb@860,550 shb2@740,570 fx1:gali@830,530 o:rt:ranting@800,610 rt! fx1:sparkle@800,610

== 20
#thaif! cam:1010,430,1.35 $TEMBOK G:M:m:inf:24:8@1040,430>1300,350 nabi@1040,370>1300,260 fx1:arrows@894,480>1030,430 fx1:arrows@840,390>1040,400 fx1:path@1080,420>1220,350 G:lk:m:org:4:2@1020,470 T!
~~ fx1:arrows@860,390>1280,340 fx1:arrows@894,480>1270,360 fx1:arrows@840,385>1320,330 T!
#thaif! cuaca:malam cam:980,440,1.15 $TEMBOK G:M:m:inf:24:8@1290,350 nabi@1290,290 tag:Belasan,_17,_20_lebih,_atau_30_malam@1220,610
~~ big:±_setengah_bulan
#thaif! cam:1280,320,1.9 o:t1:kemah@1190,300 o:t2:kemah@1380,300 nabi@1285,310 ummusalamah@1200,360 nabi! G:M:m:org:21:7@1285,400
#thaif! cam:980,440,1.5 $TEMBOK o:mj:manjaniq@1070,440 nabi@1150,400 fx:stones@1055,405>850,430 G:M:m:inf:12:4@1190,480
~~ mj! fx1:stones@1055,405>850,430
#thaif! cam:920,490,1.9 $TEMBOK o:db:dabbabah@950,510 G:M:m:inf:4:2@990,560 o:b1:besi@930,470 o:b2:besi@965,540 fx1:fire@950,500 fx1:arrows@894,470>1000,560 T2!
#thaif! cam:640,680,1.5 $TEMBOK o:a1:anggur@560,760 o:a2:anggur@630,770 o:a3:anggur@700,755 o:a4:anggur@480,740 a1%fallen a2%fallen G:M:m:inf:6:3@640,810 note@880,380=Demi_Allah_dan_hubungan_kerabat,_biarkanlah_kebun_itu
#thaif! cam:960,450,1.5 $TEMBOK nabi@1080,430 G:M:m:inf:16:8@1200,400 say:nabi fx1:shout@nabi
G:bd:m:org:22:6@860,400>980,400 abubakrah@870,400>960,440 abubakrah! fx1:path@890,395>960,400 nabi@1090,420 cam:980,430,1.7
~~ bd! abubakrah! note:nabi=Tiap_orang_ditanggung_seorang_muslim
bd- abubakrah- amrabasah@1010,450 amrabasah%bow amrabasah! fx1:arrows@amrabasah>860,400 say:nabi

== 21
#thaif! cam:1280,340,1.7 $TEMBOK nabi@1280,330 G:M:m:org:44:74@1280,330 M*kumpul say:nabi
-
kata@1080,300/Para_sahabat say:nabi:2
G:lk:m:org:6:3@1180,400 nabi! say:nabi
~~ #lembah! di:Pulang_dari_Tha'if cam:800,500,1.5 nabi@800,400 G:M:m:inf:24:6@800,540 say:nabi M!
naufal@1430,390 say:naufal
naufal- say:nabi fx1:glow@nabi
#thaif! cam:1240,440,1.7 o:q1:grave@1080,400 o:q2:grave@1130,400 o:q3:grave@1180,400 o:q4:grave@1230,400 o:q5:grave@1280,400 o:q6:grave@1330,400 o:q7:grave@1380,400 o:q8:grave@1080,470 o:q9:grave@1130,470 o:q10:grave@1180,470 o:q11:grave@1230,470 o:q12:grave@1330,470 tag:7_Quraisy@1230,360 tag:4_Anshar@1155,515 tag:1_Bani_Laits@1330,515
#thaif! cam:1240,420,1.9 abdabubakr@1240,420 abdabubakr%arrows abdabubakr! fx1:panah@920,420>abdabubakr
#nabawi! cam:800,540,1.6 nabi@800,580 G:sh:m:org:30:70@800,580 sh*kumpul G:ts:m:org:14:7@790,150>800,420 ts! tag:Ramadhan_9_H@800,360 fx1:path@790,200>798,360

== 22
#lembah! di:Ji'ranah cam:800,480,1.2 $RAMPASAN G:tw:g:org:80:20@800,600 nabi@800,440 tw! tag:6.000_tawanan@800,690
nabi! cuaca:senja note:nabi=Menunggu_Hawazin cam:800,480,1.5
cuaca:- G:dl:m:org:14:7@800,60>790,370 dl! nabi@800,470 cam:800,450,1.6
~~ card:Al-'Umari=*
dl@640,470 zuhair@730,480 nabi@860,470 say:zuhair cam:800,500,1.8
note:nabi=Pilihlah:_keluarga_atau_harta dl!
say:nabi
G:mh:m:org:24:12@1000,480 kata@1000,470/Muhajirin_dan_Anshar
mh- dl- zuhair- aqra@660,500 uyainah@800,510 abbasmirdas@940,500 nabi@800,350 aqra! uyainah! abbasmirdas! note:uyainah=Menolak G:sl:m:org:10:5@1060,500 tag:Bani_Sulaim_setuju@1060,555
sl- aqra- uyainah- abbasmirdas- tw@800,600>800,1000 fx1:path@800,640>800,820 note:nabi=Diganti_dari_rampasan_pertama cam:800,520,1.4
~~ #lembah! di:Ji'ranah cam:800,500,1.7 nabi@800,400 G:w1:m:org:12:26@580,560 w1*kumpul G:w2:m:org:12:26@800,600 w2*kumpul G:w3:m:org:12:26@1020,560 w3*kumpul fx1:path@600,500>700,440 fx1:path@800,540>800,460 fx1:path@1000,500>900,440 note:nabi=Tanyai_satu_per_satu
~~ o:kn1:cloth@720,700 o:kn2:cloth@800,700 o:kn3:cloth@880,700 tw@800,800 tw!

== 23
#lembah! di:Ji'ranah cam:800,500,1.8 syaima@800,900>800,500 G:sh:m:org:10:5@900,470 G:tw:g:org:24:12@760,690 say:syaima
tw- sh- dekat:nabi,syaima@800,500 syaima! note:syaima=Bekas_gigitan_di_punggung
syaima@830,560 nabi@720,520 o:sl:selendang@830,600 nabi! fx1:glow@syaima
G:bk:m:cargo:3:3@960,600 syaima@830,560>920,540 fx1:path@950,560>1010,460>960,300 note:nabi=Tinggal_atau_pulang?

== 24
~~ #lembah! di:Ji'ranah cam:800,480,1.4 $RAMPASAN nabi@800,440 nabi! note:nabi=Menunggu_Hawazin_masuk_Islam
#lembah! di:Ji'ranah cam:800,500,1.7 nabi@800,500 o:ph:pohon@920,480 o:sl:selendang@905,440 G:bd:x:org:34:60@800,500 bd*kumpul sl!
sl- G:bd:x:org:34:17@800,630 bd*line say:nabi
-
ph- bd- G:sh:m:org:30:66@800,500 sh*kumpul o:bu:bulu@850,560 say:nabi bu! cam:800,500,1.8
bu- o:jr:jarum@850,570 jr! say:nabi
~~ jr- anshar@880,540 o:bn:bulu@830,570 anshar! bn! fx1:sparkle@830,565
#lembah! di:Ji'ranah cam:800,500,1.5 nabi@800,360 abusufyan@500,500 shafwan2@640,480 uyainah@780,500 aqra@920,480 malik2@1060,500 hakim@800,590 G:u1:m:cargo:4:2@500,610 G:u2:m:cargo:4:2@650,600 G:u4:m:cargo:4:2@950,600 G:u5:m:cargo:4:2@1080,610 fx1:coins@nabi>abusufyan fx1:coins@nabi>aqra
~~ abusufyan! G:u1:m:cargo:10:5@640,610 shafwan2- uyainah- aqra- malik2- hakim- yazids@620,520 muawiyah@740,520 abusufyan@500,520 u2- u4- u5- o:pk:perak@560,650 tag:100_unta_dan_40_uqiyah_setiap_orang@620,690
~~ #lembah! di:Ji'ranah cam:800,490,1.8 G:kd:m:cav:1:1@640,440 G:jl:m:inf:1:1@980,440 G:u1:m:cargo:6:6@640,530 G:u2:m:cargo:2:2@980,530 tag:Penunggang_kuda:_3_kali_lipat@640,600 tag:4_unta,_40_kambing@980,600
#lembah! di:Ji'ranah cam:800,500,1.8 nabi@740,470 abbasmirdas@880,500 abbasmirdas! G:u1:m:cargo:3:3@960,590 G:u2:m:cargo:5:5@760,600>960,625 fx1:path@780,590>890,612 note:abbasmirdas=Mengadu_dengan_syair
#lembah! di:Ji'ranah cam:800,500,1.9 dekat:nabi,shafwan2@800,500 G:u1:m:cargo:10:5@960,590 say:shafwan2 fx1:coins@nabi>960,570
-
#lembah! di:Ji'ranah cam:800,500,1.8 nabi@760,480 juail@880,520 juail! say:nabi fx1:glow@juail
#lembah! di:Ji'ranah cam:800,500,1.9 badui@960,560>880,505 nabi@790,500 o:sl:selendang@838,505 badui! note:nabi=Berilah_dia fx1:coins@nabi>badui
~~ #lembah! di:Ji'ranah cam:800,500,1.8 nabi@800,470 G:sh:m:org:30:70@800,480 sh*kumpul say:nabi
~~ #lembah! di:Ji'ranah cam:800,500,1.8 anas2@800,500 G:sh:m:org:16:8@800,620 say:anas2

== 25
#lembah! di:Tha'if cam:800,500,1.7 malik@800,480 mata@620,860>690,520 o:sr:news@740,580 note@690,440=Datanglah_sebagai_muslim:_keluarga_dan_hartamu_kembali,_ditambah_seratus_unta
#thaif! cuaca:malam cam:860,430,1.6 $TEMBOK malik@740,560>905,420>1120,340>1240,270 malik! fx1:path@900,400>1060,360>1220,280
#thaif! cam:1040,440,1.4 $TEMBOK malik2@1180,360 malik2%flagm malik2%kuda malik2! G:M:m:inf:14:7@1160,460 fx1:arrows@894,480>1080,450 fx1:dust@1080,470

== 26
#lembah! di:Ji'ranah cam:800,500,1.7 G:an:m:org:30:10@800,560 anshar2@800,480 say:anshar2
-
#lembah! di:Ji'ranah cam:800,500,1.8 dekat:nabi,saadub@760,480 saadub! G:an:m:org:40:10@1040,700>930,580 fx1:path@900,700>910,600
#lembah! di:Tenda_Anshar cam:800,500,1.7 $KEMAH nabi@800,500 G:an:m:org:80:76@800,500 an*kumpul say:nabi:1 anshar@1010,610 say:anshar:2
anshar- say:nabi
say:nabi cam:800,500,1.8
say:nabi
say:nabi
say:nabi fx1:glow@nabi
~~ say:nabi
anshar@1010,600 say:anshar fx1:tears@700,560 fx1:tears@890,560 fx1:tears@800,620 cam:800,510,1.9
anshar- say:nabi cam:800,500,1.7

== 27
#lembah! di:Ji'ranah cam:800,500,1.8 munafik@700,540 G:sh:m:org:10:5@640,600 ibnmasud@880,500 say:munafik fx1:path@900,480>980,400>980,330
sh- munafik- dekat:nabi,ibnmasud@800,500 say:nabi cam:800,500,1.9
ibnmasud- nabi@720,500 khuwaishirah@1000,620>880,520 G:sh:m:org:24:8@800,640 say:khuwaishirah
say:nabi
umar@640,560 umar%sword umar! say:nabi
umar%-sword khuwaishirah@880,520>1100,360 fx1:path@900,500>1060,390 fx1:panah@760,460>1100,330 say:nabi
~~ umar%sword umar! khuwaishirah@880,520 say:nabi
card:Rasulullah_ﷺ=* nabi!
#lembah! di:Masa_'Ali cam:800,500,1.7 ali@720,480 abusaid@600,540 G:M:m:inf:12:6@680,620 khawarij@900,540 khawarij~ G:kw:x:inf:6:3@1010,600 kw*flee ali! abusaid! tag:Khawarij@1010,665

== 28
#sekitar! cam:420,530,1.8 nabi@470,440 nabi! tag:Dzulqa'dah@560,500 fx1:glow@nabi
#sekitar! cuaca:malam cam:410,530,1.8 nabi@470,440>390,520>335,610>390,520>470,440 nabi! fx1:path@450,460>390,530>345,600 fx1:path@300,590>350,500>440,430
#lembah! di:Riwayat_tentang_umrah_ini cam:800,500,1.8 ibnumar@720,500 nafi@880,500 ibnumar! nafi! note:ibnumar=Mengingkari_umrah_ini
#kabah! cam:800,600,1.8 attab@700,610 nabi@800,580 muadz@900,610 attab! muadz! tag:Amir@700,665 tag:Pengajar@900,665
#hijaz! cam:860,470,1 G:M:m:inf:16:4@930,900>820,740>760,590>690,470>650,335>745,240>900,130 nabi@930,870>820,740>760,590>690,440>650,335>745,240>930,95 nabi! fx1:path@925,870>820,740>760,590>690,470>655,340>712,288>825,203>925,108>955,70
~~ #madinah! cam:800,560,1.5 nabi@800,560 G:wr:m:org:34:74@800,560 wr*kumpul nabi! tag:Akhir_Dzulqa'dah_8_H@800,680
== 29
~~ #hunain! cam:560,550,1.3 G:M:m:inf:30:10@230,570 M*flee G:Q:g:inf:20:10@900,490 nabi@650,590 nabi%kuda nabi! card:Hikmahnya=*
~~ #sekitar! cam:560,490,1.7 G:ternak:g:cargo:12:6@640,540>520,440 o:hr:harta@450,500 o:hr2:harta@490,510 fx1:path@640,530>560,480>490,445
~~ #hunain! cam:800,520,1.4 nabi@690,570 G:M:m:inf:14:7@600,560 G:Q:g:inf:20:10@960,490 Q*waver fx1:nur@840,470 fx1:dustthrow@nabi>860,500 tag:Badr_dan_Hunain@800,400
~~ #lembah! di:Perkemahan_Hawazin cuaca:malam $KEMAH cam:800,500,1.6 malik@800,360 G:Q:g:org:44:62@800,500 Q*kumpul ibnabihadrad@800,500 ibnabihadrad!
~~ #lembah! di:Makkah cam:800,500,1.9 dekat:nabi,shafwan@800,500 shafwan! o:z1:armor@720,590 o:z2:armor@770,600 o:z3:sword@820,590 o:z4:armor@870,600 note:shafwan=Masih_musyrik,_meminjamkan_senjata
~~ #hunain! cam:650,590,1.9 nabi@650,590 nabi%kuda nabi%armor nabi! fx1:glow@nabi
~~ card:Pelajarannya=*
~~ #nabawi! cam:800,500,1.4 nabi@800,600 G:d1:m:org:10:5@700,170>640,440 G:d2:m:org:10:5@790,150>800,420 G:d3:m:org:10:5@880,170>960,440 d1! d2! d3! tag:Delegasi_kabilah-kabilah@800,340

`;
