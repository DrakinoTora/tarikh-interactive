/*
NASKAH ADEGAN — FATHU MAKKAH.  Panduan lengkap penulisannya ada di kepala data/uhud/naskah.js.
Setiap blok "== N" = bagian N di ../kisah-fathu-makkah.md; satu baris = satu butir (urut). "." = tanpa perubahan.
Satu bingkai pasukan muslim ~ 125 orang (10.000 orang = 80 bingkai).
Latar: #fath (Makkah luas) · #kabah (halaman Ka'bah) · #dalam (dalam Ka'bah) · #marr / #marrs (Marr azh-Zhahran malam / siang) · #jalanfath (Madinah-Makkah) · #laut · #lembah, #rumah (beri di:Nama) · #madinah · #nabawi
Titik #fath: Ka'bah 760,560 · Shafa 850,650 · Marwah 860,470 · Abu Qubais 1035,600 · kaki al-Khandamah 1020,830 · Kada' 605,228 · Dzu Thuwa 380,225 · bagian bawah 660,960
Titik #kabah: pintu 895,395 · Hajar Aswad 884,458 · atap 800,322 · Shafa 1215,800 · halaman selatan 800,600
Titik #dalam: lantai 530-1070 x 310-720 · pintu 1086,605 · tiang x 690 dan 900, y 400 510 620
Titik #jalanfath: Madinah 960,60 · al-Juhfah 760,590 · al-Kadid 800,692 · 'Usfan 826,752 · Marr 885,820 · Makkah 930,880 · Jeddah 775,868
*/
K('fathu-makkah').makro={
ARCA:'o:b1:arca@600,330 o:b2:arca@540,470 o:b3:arca@610,620 o:b4:arca@760,700 o:b5:arca@930,690 o:b6:arca@1070,600 o:b7:arca@1080,340 o:b8:arca@980,250'};
K('fathu-makkah').naskah=String.raw`
== intro
#fath! cam:800,500,1 G:M1:m:inf:30:10@390,225 nabi@600,228 cover

== 1
#lembah! di:al-Hudaibiyah cam:800,500,1.5 o:ph:pohon@800,350 o:su:news@800,500 nabi@700,480 suhail@900,480 G:M:m:org:40:8@600,560 G:q0:q:org:40:8@1000,560 suhail!
G:KH:x:org:20:5@800,930>600,700 G:BB:g:org:20:5@800,930>1000,700 tag:Khuza'ah@600,770 tag:Bani_Bakr@1000,770 cam:800,580,1.5 fx1:path@780,880>640,760 fx1:path@820,880>960,760
#lembah! di:Masa_jahiliyah cuaca:senja cam:800,520,1.5 G:M:x:inf:14:7@800,520 G:Q:g:inf:14:7@800,520 M*melee Q*melee fx:tempur@M tag:Khuza'ah_–_Bani_Bakr@800,690
#jalanfath! cam:860,480,1 G:m1:m:org:24:8@1150,70 G:q1:q:org:24:8@1160,860 tag:Damai@1000,480

== 2
#lembah! di:al-Watir cuaca:malam cam:800,560,1.5 o:tl:telaga@800,500 G:M:x:org:26:60@800,500 M*kumpul G:Q:g:inf:24:12@800,1000>800,760 Q! tag:Khuza'ah@800,610 fx1:path@800,740>800,640
naufal@800,700 naufal! cam:800,640,1.8
#fath! cuaca:malam cam:800,640,1.7 G:q1:q:org:24:8@850,480 qr@790,650 qr! say:qr o:sj:senjata@690,720 G:kd:q:cav:6:3@870,740 fx1:path@720,790>650,900>610,1000
#lembah! di:al-Watir cuaca:malam cam:800,520,1.6 o:tl:telaga@800,360 G:M:x:inf:14:7@800,530 G:Q:g:inf:24:12@800,530 M*melee Q*melee fx:tempur@M G:q2:q:org:6:3@1180,760>960,620 q2!
#lembah! di:Batas_tanah_haram cuaca:malam cam:800,520,1.5 o:h1:tugu@620,520 o:h2:tugu@800,500 o:h3:tugu@980,520 G:M:x:inf:14:7@760,760>800,390 M*flee G:Q:g:inf:24:12@740,900>790,650 Q*serbu fx1:dust@800,640
naufal@800,560 bakr@700,600 say:bakr cam:780,560,1.8
say:naufal
#fath! cuaca:malam cam:830,480,1.9 budail@900,420 budail! G:M:x:org:22:11@640,900>700,700>900,490 tag:Rumah_Budail@900,345 fx1:path@700,720>760,470>850,450
~~ big:20_orang_tewas

== 3
#nabawi! cam:800,560,1.6 nabi@800,560 G:sh:m:org:34:74@800,560 sh*kumpul amrsalim@790,190>900,560 dekat:nabi,amrsalim@800,560 amrsalim! fx1:shout@amrsalim
-
say:nabi
o:aw:awan@560,330>760,370 say:nabi cam:800,510,1.6
aw- amrsalim- budail@790,190>850,560 dekat:nabi,budail@800,560 budail! G:kz:x:org:5:3@790,200>920,490
~~ #fath! cam:800,480,1.6 utusan@800,420 G:kab:q:org:26:56@800,430 kab*kumpul utusan! note:utusan=Tiga_pilihan:_bayar_diyat,_lepaskan_Bani_Bakr,_atau_perang

== 4
#nabawi! cam:800,560,1.6 nabi@800,560 G:sh:m:org:34:74@800,560 sh*kumpul say:nabi
#jalanfath! cam:860,480,1 abusufyan@930,850>826,752>760,590>690,470>712,288>825,203>930,110 abusufyan! fx1:path@910,850>826,752>760,590>690,470>655,340>712,288>825,203>925,100
#lembah! di:'Usfan cam:800,520,1.8 dekat:budail,abusufyan@800,520 budail! abusufyan! G:un:x:cargo:1:1@690,560
budail- un- abusufyan@800,530 o:bj:biji@800,600 say:abusufyan cam:800,550,2
#rumah! di:Rumah_Ummu_Habibah cam:800,530,1.7 ummuhabibah@740,500 abusufyan@800,920>850,540 abusufyan! o:hm:hamparan@800,620
hm- dekat:ummuhabibah,abusufyan@800,550 o:lp:cloth@730,610 say:ummuhabibah cam:800,540,1.9
#nabawi! cam:800,560,1.8 dekat:nabi,abusufyan@800,560 abusufyan! nabi!
nabi- dekat:abubakr,abusufyan@800,560 abubakr! note:abubakr=Menolak
abubakr- dekat:umar,abusufyan@800,560 say:umar
#rumah! di:Rumah_'Ali cam:800,540,1.8 fathimah@900,470 hasan@950,540 dekat:ali,abusufyan@790,560 say:ali
ali@690,500 dekat:fathimah,hasan@890,500 abusufyan@800,580 fathimah! hasan! note:fathimah=Menolak
#nabawi! cam:800,560,1.6 G:sh:m:org:40:80@800,560 sh*kumpul abusufyan@800,560 say:abusufyan fx1:shout@abusufyan
#fath! cam:820,470,1.8 abusufyan@600,230>760,330>820,470 G:q1:q:org:22:54@820,470 q1*kumpul qr@910,470 qr2@730,440 say:qr:1 say:abusufyan:2 say:qr2:3

== 5
#rumah! di:Rumah_'A'isyah cam:800,540,1.8 dekat:nabi,aisyah@800,520 aisyah! o:pl:pelana@700,620 o:kt:kantong@890,620
nabi- pl- kt- o:gd:gandum@730,610 abubakr@800,920>860,540 dekat:aisyah,abubakr@800,540 abubakr! note:aisyah=Diam cam:800,550,1.9
aisyah- gd- dekat:abubakr,nabi@800,530 say:abubakr:5 say:nabi:6
say:abubakr:1 say:nabi:2
#nabawi! cam:800,580,1.5 nabi@800,700 G:jm:m:org:80:16@800,500 say:nabi
~~ #madinah! cam:800,560,1 G:mz:m:inf:12:6@560,640 G:sl:m:cav:10:5@1080,640 tag:Muzainah:_1.000@560,700 tag:Bani_Sulaim:_700_atau_1.000@1080,700 mz! sl!

== 6
#rumah! di:Madinah cam:800,550,1.9 dekat:hathib,wanita@800,530 hathib! o:sr:news@800,610
sr- hathib- wanita@800,540 fx1:path@800,600>800,760>760,900 note:wanita=Surat_di_gelungan_rambut cam:800,600,1.7
#nabawi! cam:800,540,1.7 nabi@800,520 ali@690,600 zubair@800,650 miqdad@910,600 nabi! fx1:path@800,460>790,340>790,200 ali! zubair! miqdad!
#lembah! di:Raudhah_Khakh cam:800,520,1.7 wanita@800,640 ali@820,60>640,480 zubair@840,60>800,470 miqdad@860,60>940,480 ali%kuda zubair%kuda miqdad%kuda say:ali:1 say:wanita:2 fx1:dust@800,340
o:sr:news@800,710 say:ali cam:800,560,1.8
#nabawi! cam:800,560,1.8 dekat:nabi,hathib@800,560 umar@680,620 o:sr:news@800,650 G:sh:m:org:20:100@800,540 sh*kumpul say:nabi
say:hathib cam:820,550,1.9
say:nabi
say:umar
say:nabi
-
~~ card:Ibnul_Qayyim=*
~~ umar! note:umar=Marah_karena_Allah_dan_Rasul-Nya
card umar- hathib!

== 7
#madinah! cam:800,760,1.2 nabi@800,700>810,850 nabi! G:M:m:inf:56:14@800,560>800,700 G:MK:m:cav:24:12@800,640>800,930 fx1:dust@800,860
#jalanfath! cam:860,420,1.1 G:M:m:inf:20:5@930,110>825,203>712,288 nabi@950,90>790,300 fx1:path@950,70>862,165>745,240>670,320 tag:2_Ramadhan@1140,60 tag:atau@1140,105 tag:10_Ramadhan@1140,150
~~ big:10–19_Ramadhan
#madinah! cam:800,620,1.6 aburuhm@800,640 aburuhm! G:wr:w:org:16:8@800,480
#lembah! di:Jalan_ke_Makkah cam:800,480,1 G:M:m:inf:56:7@800,-300>800,350 G:MK:m:cav:24:8@800,-100>800,620 nabi@800,740 fx1:dust@800,800
tag:Muhajirin_dan_Anshar@1010,350 M! MK!
#jalanfath! cam:800,560,1.4 G:M:m:inf:20:5@712,300>690,470>660,560>690,610 nabi@760,590>770,690 nabi! fx1:path@690,470>760,590>798,682
~~ M! tag:±_86_km@850,790 fx1:path@800,700>826,752>885,820>925,870
#lembah! di:al-Kadid cam:800,520,1.5 nabi@800,500 G:M:m:org:70:74@800,520 M*kumpul shb@880,560 say:shb
shb- o:bn:bejana@800,580 nabi@800,500 nabi! fx1:water@800,560 cam:800,520,1.8
bn- say:nabi cam:800,510,1.6

== 8
#lembah! di:al-Juhfah cam:800,520,1.6 nabi@780,500 abbas@800,900>860,540 dekat:nabi,abbas@800,500 abbas! G:kl:w:org:6:3@800,980>930,600 G:M:m:org:24:8@800,320
-
#lembah! di:Niqul_'Uqab cam:800,560,1.5 nabi@760,330 G:M:m:org:24:8@760,230 harits1@740,920>720,640 umayyah1@860,920>880,640 harits1! umayyah1! silsilah:sepupu
dekat:ummusalamah,nabi@780,360 ummusalamah! note:nabi=Menolak cam:800,480,1.6
ummusalamah- nabi@780,360 harits1@760,630 umayyah1@900,650 anakbs@700,690 say:harits1 cam:780,600,1.8
anakbs- harits1- umayyah1- harits2@760,640>700,430 umayyah2@900,640>860,430 nabi! harits2! umayyah2! cam:785,400,1.8
~~ ali@690,360 harits1@760,360 harits2- dekat:ali,harits1@780,540 ali! nabi@780,330 say:ali cam:780,460,1.8
~~ dekat:nabi,harits2@740,390 say:nabi cam:780,400,1.9
~~ dekat:nabi,harits2@740,390 say:nabi fx1:glow@harits2 cam:780,400,1.9
~~ #thaif! cam:960,440,1.6 G:T:q:bow:10:10@740,388 umayyah2@1030,430 fx1:arrows@880,400>1020,425 umayyah2~ umayyah2!

== 9
#marrs! cam:800,440,1.1 nabi@800,-200>800,470 nabi! G:M:m:inf:30:10@800,-300>800,290
~~ fx1:fire@600,420 fx1:fire@720,440 fx1:fire@900,430 fx1:fire@1010,410 umar@1010,330 umar! note:umar=Memimpin_penjagaan big:10.000_api
M- cam:800,500,1.8 G:sh:m:org:14:58@800,480 sh*kumpul o:ar:arak@790,560 nabi@800,480 say:nabi
nabi@660,490 shb@970,500 say:shb:1 say:nabi:2
#fath! cam:800,480,1.3 G:q1:q:org:30:10@820,450 G:q2:q:org:12:6@700,800 note@800,380=Belum_ada_kabar
#fath! cuaca:malam cam:640,330,1.5 abusufyan@760,480>640,250>470,225 hakim@790,480>660,290>560,320 budail@730,480>620,220>570,160 abusufyan! hakim! budail! fx1:path@740,440>700,290>605,228>440,226
#marr! cuaca:malam cam:800,560,1 abusufyan@800,1050>800,860 hakim@870,1060>920,900 budail@740,1060>680,900 abusufyan!
cam:800,740,1.4 hakim- dekat:budail,abusufyan@800,870 say:abusufyan

== 10
#marr! cuaca:malam cam:800,480,1.7 abbas@800,480 abbas!
abbas%kuda abbas@800,480>900,640>800,760 abbas! cam:800,640,1.5
budail@690,930 hakim@910,930 abusufyan@800,890 abbas@800,770 say:abbas fx1:shout@abbas cam:800,830,1.8
budail- hakim- dekat:abbas,abusufyan@800,830 say:abbas cam:800,800,2
#marr! cuaca:malam abbas@800,700 abbas%kuda dekat:abbas,abusufyan@840,640 umar@690,590 say:umar fx:fire@640,650 cam:780,620,1.9
nofx nabi@800,420 dekat:abbas,abusufyan@830,510 umar@690,590>720,560 fx1:path@690,620>730,560>770,480 fx1:dust@850,570 cam:800,500,1.8
abbas%-kuda umar@680,460 umar! say:abbas cam:790,470,1.9
say:nabi

== 11
#marrs! cam:850,520,1.5 nabi@800,640 G:jm:m:org:90:18@800,500 dekat:abbas,abusufyan@1090,560 abusufyan!
say:abusufyan cam:950,540,1.5
#marrs! cam:800,470,1.8 dekat:nabi,abusufyan@800,470 abbas@920,500 umar@680,490 say:nabi
say:abusufyan
say:nabi:1 say:abusufyan:2
abusufyan- dekat:nabi,abusufyan2@800,470 abusufyan2! abbas! fx1:glow@abusufyan2
dekat:abbas,nabi@790,470 abusufyan2@910,490 say:abbas
say:nabi cam:800,470,1.7
-
~~ #marrs! cam:800,480,1.1 G:M:m:inf:40:10@760,420 G:MK:m:cav:16:8@760,560 dekat:abbas,abusufyan2@1090,520 abusufyan2! fx1:dust@760,620

== 12
#lembah! di:Celah_lembah cam:840,480,1.5 dekat:abbas,abusufyan2@960,500 abbas! abusufyan2!
G:p1:m:cav:12:4@800,-60>800,420 G:p2:m:inf:14:4@800,-300>800,170 o:f1:flagm@870,400 o:f2:flagm@870,170 abusufyan2! fx1:dust@800,480
f1- f2- p1@800,420>800,1200 p2@800,170>800,1080 nabi@800,-40>800,420 nabi%armor G:M:m:inf:30:6@800,-260>800,260 M! nabi! o:f3:flagm@700,400 cam:840,400,1.4
say:abusufyan2 cam:880,440,1.6
say:abbas:1 say:abusufyan2:2

== 13
#lembah! di:Celah_lembah cam:850,480,1.6 abbas@1000,560 abusufyan2@930,490 saad@790,470 saad%flagm G:M:m:inf:18:6@800,300 say:saad
-
saad- M- nabi@800,460 dekat:nabi,abusufyan2@860,490 abusufyan2! cam:850,500,1.9
say:nabi
#lembah! di:Celah_lembah cam:800,500,1.6 saad@640,500 qais@740,500 zubair@860,500 ali@970,500 qais%flagm zubair%flagm ali%flagm qais! zubair! ali! saad! tag:atau@800,600 tag:atau@915,600

== 14
#fath! cam:820,470,1.6 abusufyan2@600,228>740,320>820,460 G:q1:q:org:40:54@820,460 q1*kumpul say:abusufyan2 fx1:shout@abusufyan2
dekat:hindun,abusufyan2@820,460 say:hindun cam:820,450,1.9
hindun@920,490 abusufyan2@820,460 qr@730,430 say:qr
qr- say:abusufyan2
q1- abusufyan2@820,460 hindun- G:a:q:org:12:6@820,460>930,320 G:b:q:org:12:6@790,480>640,690 G:c:q:org:20:7@810,490>760,620 G:d:q:org:10:5@840,480>900,720 fx1:path@800,490>775,545 fx1:path@850,430>910,350 fx1:path@770,500>670,650 cam:790,510,1.5

== 15
#fath! cam:940,540,1.6 abuquhafah@900,690>1020,590 putri@920,710>1060,630 abuquhafah! fx1:path@910,690>960,650>1010,610
say:abuquhafah G:M:m:cav:20:10@300,220>450,226 M*flee fx1:path@1010,570>760,380>560,250 cam:760,440,1.3
#fath! cam:860,700,2 abuquhafah@810,690 putri@870,700 pasukan@700,900>910,710 o:kl:kalung@930,760 putri! abuquhafah!
#kabah! cam:850,580,1.7 nabi@780,590 dekat:abubakr,abuquhafah@950,610 abubakr! abuquhafah! fx1:path@1120,700>1030,650
say:nabi
abuquhafah- abubakr@940,630 dekat:nabi,abuquhafah2@810,600 say:nabi fx1:glow@abuquhafah2
say:nabi:1 say:nabi:2

== 16
#fath! cam:420,260,1.8 nabi@80,180>400,226 nabi! G:M:m:inf:30:10@20,160>240,205 note:nabi=Tunduk_karena_tawadhu'
M@240,205>480,226 nabi@400,226>690,290 nabi! fx1:glow@nabi big:Surat_al-Fath cam:620,280,1.6
-
o:hl:helm@620,360 o:sb:sorban@760,360 nabi! cam:690,310,2
hl- sb- nabi!
#fath! cam:640,290,1.5 G:M:m:inf:40:20@420,226 nabi@420,226>605,228>700,290 nabi! fx1:path@400,226>605,228>720,300>760,440
~~ #fath! cam:620,320,1.6 usamah@760,330 dekat:nabi,usamah@720,300 o:k1:kemah@600,290 o:k2:kemah@650,260 say:nabi tag:al-Hajun@625,345
#fath! cam:740,330,1.9 dekat:nabi,abubakr@760,340 G:kd:m:cav:6:3@670,270 G:wn:w:org:6:3@620,320 o:kn:cloth@640,290 say:nabi

== 17
#fath! cam:800,600,1 nabi@605,228 G:M:m:inf:20:10@470,225 khalid@640,1060>655,890 G:MK:m:cav:24:8@620,1200>615,925 zubair@740,290 G:MZ:m:cav:16:8@690,262 abuubaidah@830,380 G:MA:m:inf:16:8@820,320 khalid! zubair! abuubaidah! nabi! fx1:path@690,870>770,810>900,810
nabi! note:nabi=Jangan_memerangi,_kecuali_yang_memerangi cam:700,420,1.2
#fath! cam:1030,790,1.7 shafwan@940,780 ikrimah@1040,750 suhail@1140,790 G:Q:q:inf:16:8@1040,870 shafwan! ikrimah! suhail!
#rumah! di:Rumah_Himas cam:800,540,1.8 himas%sword dekat:himas,istrihimas@800,540 himas%sword say:himas
#fath! cam:980,820,1.6 khalid@800,840 G:M:m:inf:18:9@1000,830 G:Q:q:inf:16:8@1000,830 M*melee Q*melee fx:tempur@M khalid%sword khalid! fx1:dust@1000,870
#fath! cam:800,860,2 kurz@740,860 khunais@860,870 kurz~ khunais~ kurz! khunais! G:qx:q:inf:4:2@800,800>900,780 fx1:hit@800,840
#fath! cam:1020,780,1.5 G:M:m:inf:18:9@1000,870 M*serbu G:Q:q:inf:10:5@1020,820>1060,640 Q*flee shafwan@980,800>890,600 ikrimah@1050,800>960,510 suhail@1120,820>1160,560 khalid@860,860 khalid%sword fx1:dust@1020,760
~~ card:Jumlah_yang_tewas=*
#rumah! di:Rumah_Himas cam:800,580,1.8 dekat:himas,istrihimas@810,590 fx1:path@800,860>800,720 say:himas:1 say:istrihimas:2
#kabah! cam:800,600,1.7 dekat:nabi,abusufyan2@800,600 G:sh:m:org:20:10@800,730 say:abusufyan2
-
say:nabi

== 18
#fath! cam:800,560,1.2 khathal@800,440 miqyas@900,760 huwairits@640,700 abisarh@640,440 sarah@960,420 khathal! miqyas! huwairits! abisarh! sarah!
~~ card:Ibnul_Qayyim_dan_Ibnu_Hajar=*
#kabah! cam:800,500,1.9 khathal@800,492 shb@720,530 khathal! khathal~ fx1:hit@khathal penyanyi@1000,600 penyanyi2@1030,620
#fath! cam:800,730,1.9 miqyas@800,730 shb@730,740 miqyas! miqyas~ fx1:hit@miqyas
#fath! cam:680,740,1.9 dekat:ali,huwairits@680,740 huwairits~ ali%sword ali! huwairits! fx1:hit@huwairits
#kabah! cam:850,600,1.7 nabi@750,600 dekat:utsman,abisarh@900,610 utsman! abisarh! G:sh:m:org:14:7@740,720 fx1:path@1120,700>980,640
abisarh- utsman@940,630 dekat:nabi,abisarh2@800,600 abisarh2! fx1:glow@abisarh2
abisarh2- utsman- nabi@730,590 sh@900,680 sh*line shb2@1010,650 say:nabi:1 say:shb2:2
say:nabi
#fath! cam:760,700,1.8 dekat:nabi,sarah@780,700 sarah! fx1:path@640,960>680,880>740,760

== 19
#jalanfath! cam:800,800,1.6 o:kp:kapal@715,900>720,1010 ikrimah@930,880>840,870>790,860 ikrimah! fx1:path@920,885>850,870>792,868
#laut! cuaca:malam,hujan cam:800,500,1.6 o:kp:kapal@800,580 ikrimah@760,470 awak@860,450 say:awak fx1:water@690,600 fx1:water@910,600
awak- ikrimah! say:ikrimah cam:790,500,1.9
say:ikrimah
#kabah! cam:850,600,1.8 dekat:nabi,ummuhakim@810,600 ummuhakim! fx1:path@860,650>980,720>1080,860
~~ #jalanfath! cam:860,900,1.5 ummuhakim@930,880>870,1000>840,1090 ummuhakim! fx1:path@930,890>880,990>845,1080 tag:ke_Yaman_↓@920,1080
dekat:ikrimah2,ummuhakim@930,620 nabi@780,590 ikrimah2! ummuhakim! nabi! fx1:glow@ikrimah2

== 20
#rumah! di:Rumah_Ummu_Hani' cam:800,530,1.6 ummuhani@800,560 ummuhani! lelaki1@800,920>760,430 lelaki2@800,940>840,430 silsilah:hani
ali@800,900>800,770 ali%sword ummuhani@800,600 ummuhani! ali! cam:800,620,1.7
#lembah! di:Bagian_atas_Makkah cam:820,520,1.8 o:tr:tirai@740,500 nabi@740,430 fathimah@840,500 fathimah! ummuhani@800,900>940,580 ummuhani!
say:nabi cam:830,500,1.8
-
tr- fathimah- ummuhani- nabi@800,500 nabi! o:sj:hamparan@800,590 big:8_rakaat
~~ nabi! note:nabi=Shalat_syukur_atas_kemenangan

== 21
#kabah! cam:800,470,1.4 $ARCA nabi@900,500 nabi! fx1:path@884,540>700,570>620,400>740,250>930,270>980,430
nabi@800,580 b1! b2! b3! b4! b5! b6! b7! b8! cam:800,450,1.1
card nabi@740,590>690,660 b3%fallen b4%fallen b2%fallen fx1:dust@620,620 fx1:dust@760,700 cam:800,470,1.2
#kabah! cam:870,560,1.9 $ARCA b1%fallen b2%fallen b3%fallen b4%fallen b5%fallen b6%fallen b7%fallen b8%fallen o:br:arca1@930,560 nabi@830,570 nabi%bow nabi! fx1:hit@930,510
#kabah! cam:1050,640,1.4 nabi@860,620>1215,780 nabi! G:mm:m:org:30:10@1010,760 fx1:path@860,600>1050,700>1180,760 fx1:glow@nabi
~~ #kabah! cam:800,600,1.6 G:mm:m:org:30:10@800,700 penyeru@800,600 say:penyeru fx1:shout@penyeru

== 22
#kabah! cam:920,460,1.8 dekat:nabi,utsmanth@990,460 utsmanth! nabi! o:kc:kunci@990,550
#dalam! cam:800,520,1.5 o:a1:arca1@620,470 o:a2:arca1@790,420 o:a3:arca1@990,460 o:g1:gambar@620,350 o:g2:gambar@800,350 shb@1050,610>760,600 shb2@1050,630>940,560 G:sh:m:org:5:3@1040,605
~~ a1- a2- a3- nabi@800,560 o:ky:kayu@870,580 nabi! fx1:hit@870,575 cam:800,520,1.8
a1- a2- a3- sh- shb- shb2- g1! g2! cam:740,400,1.9
nabi@1120,600 say:nabi cam:900,470,1.5
nabi- umar@1040,600>710,410 g1%fallen g2%fallen umar! o:kn:cloth@760,430 fx1:water@620,350 cam:740,420,1.8
#dalam! cam:800,520,1.5 nabi@1040,600>740,565 usamah@1050,580>800,450 bilal@1050,620>840,680 utsmanth@1060,600>990,560 nabi! usamah! bilal! utsmanth!
#dalam! cam:800,540,1.6 ibnumar@1120,600>900,560 dekat:bilal,ibnumar@850,560 ibnumar! bilal! fx1:glow@690,565 tag:Di_sini@690,565
~~ big:2_rakaat
#dalam! cam:780,520,1.7 nabi@780,540 nabi! fx1:glow@nabi note:nabi=Takbir

== 23
#kabah! cam:960,480,1.5 nabi@915,400 nabi! G:qm:q:org:60:10@1150,470 G:mm:m:org:40:10@900,700
say:nabi
say:nabi
say:nabi cam:980,460,1.6
card nabi!
say:nabi
qr@1060,440 say:qr cam:1010,450,1.7
qr- say:nabi qm! cam:990,460,1.5
~~ say:nabi
-
~~ card:Al-Qur'an=Dan_jika_kalian_membalas,_balaslah_setimpal_dengan_yang_ditimpakan_kepada_kalian;_tetapi_jika_kalian_bersabar,_itu_lebih_baik_bagi_orang-orang_yang_sabar say:nabi:2 cam:990,330,1.4

== 24
#kabah! cam:940,480,1.8 dekat:nabi,ali@950,440 ali! G:mm:m:org:16:8@930,660
ali@900,570 nabi@930,430 say:nabi
dekat:nabi,utsmanth@950,440 o:kc:kunci@950,530 say:nabi cam:950,480,1.9
~~ say:nabi
~~ #kabah! cuaca:senja cam:940,480,1.9 utsmanth1@920,420 nabi@1000,480 dekat:utsmanth1,nabi@960,440 tag:Sebelum_hijrah@960,370 o:kc:kunci@utsmanth1+-40,10 say:nabi
-

== 25
#kabah! cam:800,470,1.5 bilal@800,322 bilal! G:mm:m:org:46:23@800,650 fx1:shout@bilal
abusufyan2@1000,600 attab@1080,670 haritsh@1160,600 abusufyan2! attab! haritsh! cam:980,540,1.5
say:attab cam:1060,610,1.8
say:haritsh
say:abusufyan2
nabi@905,420>960,500 say:nabi cam:1050,570,1.7
say:haritsh

== 26
#kabah! cam:800,560,1.6 nabi@760,590 G:tw:m:org:16:8@640,560 fadhalah@1100,700>900,650 fadhalah%sword fadhalah! nabi!
tw- dekat:nabi,fadhalah@800,600 say:nabi:1 say:fadhalah:2 cam:800,570,1.9
fadhalah- dekat:nabi,fadhalah2@800,600 say:nabi fx1:glow@fadhalah2
say:fadhalah2

== 27
#kabah! cam:1120,720,1.7 nabi@1215,780 nabi! G:an:m:org:24:8@1000,720 anshar@980,660 say:anshar
anshar@1080,740 nabi@1190,770 say:nabi:1 say:anshar:2
say:nabi
-
say:anshar fx1:tears@anshar
say:nabi fx1:glow@an

== 28
#jalanfath! cam:830,800,1.8 shafwan@930,880>850,872>790,860 shafwan! o:kp:kapal@700,900 fx1:path@920,885>850,875>792,868
#kabah! cam:800,610,1.8 dekat:nabi,umair@810,590 umair! o:sb:sorban@810,680
#lembah! di:Jeddah cam:800,540,1.9 dekat:shafwan,umair@800,530 o:sb:sorban@850,620 say:umair
#kabah! cam:820,600,1.8 umair@950,630 dekat:nabi,shafwan@810,600 shafwan! note:shafwan=Dua_bulan note:nabi=Empat_bulan
shafwan- umair- dekat:nabi,zibara@810,600 zibara! fx1:glow@zibara

== 29
#fath! cam:760,740,1.8 G:KH:x:org:6:3@690,740 korban@790,750 korban~ fx1:hit@korban KH! tag:Khuza'ah@690,800
-
#kabah! cam:800,580,1.5 nabi@800,580 G:mm:m:org:80:16@800,740 say:nabi
say:nabi
say:nabi
dekat:nabi,abbas@800,580 abbas! o:rm:rumput@890,640 note:abbas=Kecuali_idzkhir cam:810,590,1.8
abbas- rm- nabi@780,580 nabi! o:dy:kantong@860,640 fx1:coins@860,620 G:kl:q:org:4:2@930,610
~~ card:Hukumnya=*
dy- kl- nabi@800,580 say:nabi cam:800,600,1.5
~~ #lembah! di:Batas_tanah_haram cam:800,520,1.6 o:h1:tugu@620,520 o:h2:tugu@800,500 o:h3:tugu@980,520 tamim@860,560 tamim! fx1:dust@810,540

== 30
#lembah! di:Makkah cam:800,520,1.8 pencuri@660,520 G:km:m:org:8:4@720,620 kaum@790,560 dekat:kaum,usamah@840,530 usamah! kaum!
#kabah! cam:800,590,1.9 dekat:nabi,usamah@800,600 say:nabi:1 say:usamah:2
#kabah! cam:800,580,1.5 nabi@800,580 G:mm:m:org:80:16@800,740 say:nabi
say:nabi cam:800,590,1.7
-
#lembah! di:Makkah cam:800,520,1.8 pencuri@800,520 pencuri! fx1:glow@pencuri

== 31
#kabah! cam:1050,700,1.4 nabi@1150,740 umar@1060,740 G:aa:m:org:40:8@880,700 G:ab:w:org:20:10@1080,850 nabi! fx1:path@950,700>1020,710>1110,730
aa- ab- G:wn:w:org:16:4@920,680 hindun2@1010,690 hindun2! note:hindun2=Menyamar cam:1060,720,1.8
abusufyan2@950,810 wn@870,760 nabi@1230,740 hindun2@960,690 umar@1330,790 say:nabi:1 say:hindun2:2 cam:1090,730,1.8
say:nabi:1 say:hindun2:2
say:nabi:1 say:hindun2:2
say:nabi:1 say:hindun2:2 umar! cam:1090,720,1.8
wn! hindun2! nabi! note:nabi=Bai'at_wanita_hanya_dengan_ucapan cam:1060,720,1.7
#kabah! cam:800,590,1.9 dekat:nabi,hindun2@800,600 say:hindun2
hindun2! note:hindun2=Bolehkah_mengambil_dari_hartanya? note:nabi=Secukupnya,_dengan_cara_yang_baik

== 32
#kabah! cam:800,580,1.5 nabi@800,580 G:mm:m:org:80:16@800,740 say:nabi
mm- shb@950,640 dekat:nabi,mujasyi@800,600 mujasyi! say:nabi cam:820,590,1.9
#rumah! di:Rumah_'A'isyah cam:800,540,1.9 aisyah@800,500 G:sh:m:org:6:3@800,640 say:aisyah
#jalanfath! cam:860,480,1 G:hj:m:org:10:5@1190,560>1010,200 fx1:path@1160,500>1060,280>980,110 tag:Negeri_kafir@1190,620

== 33
#lembah! di:Negeri_Bani_Jadzimah cam:800,520,1.5 khalid@800,60>800,420 khalid! G:M:m:inf:10:5@800,-60>800,310 G:BJ:x:org:24:8@800,680 tag:Bani_Jadzimah@800,760
~~ M! tag:350_orang@800,245
jadzimah@860,620 say:jadzimah:2 cam:800,540,1.7
jadzimah- BJ*chaos M@800,310>760,600 khalid! khalid%sword fx1:clash@700,620 fx1:clash@900,660 fx1:dust@800,650
#lembah! di:Negeri_Bani_Jadzimah cam:780,520,1.8 ibnumar@800,520 tawanan@890,560 tawanan%tali khalid@640,480 say:ibnumar G:tm:m:org:4:2@860,440
~~ tawanan%-tali tawanan@890,560>1120,660 ibnumar! tawanan! fx1:path@910,570>1100,650
#kabah! cam:800,610,1.8 nabi@800,600 nabi! G:mm:m:org:24:8@800,740 say:nabi
-
#lembah! di:Negeri_Bani_Jadzimah cam:800,540,1.7 ali@800,100>780,500 ali! o:hr:harta@690,580 G:BJ:x:org:20:8@880,640
#kabah! cam:800,590,1.9 dekat:nabi,ali@800,600 say:nabi
#kabah! cam:800,590,1.9 dekat:nabi,khalid@800,600 khalid! note:khalid=Keliru_memahami;_tidak_dicopot
~~ ibnauf@910,590 ibnauf! say:nabi

== 34
#jalanfath! cam:960,840,1.8 khalid@930,880>1000,842 khalid! fx1:path@940,872>1005,840
#lembah! di:Nakhlah cam:800,500,1.6 o:k:kuil@800,420 o:t1:batang@620,480 o:t2:batang@950,400 o:t3:batang@1010,540 k%fallen khalid@760,580 khalid%beliung khalid! fx1:dust@800,430
#kabah! cam:800,590,1.9 dekat:nabi,khalid@800,600 say:nabi
#lembah! di:Nakhlah cuaca:senja cam:800,500,1.9 o:k:kuil@800,390 k%fallen khalid@750,540 khalid%sword o:uz:hantu@858,535 uz%fallen khalid!
#kabah! cam:800,590,1.9 dekat:nabi,khalid@800,600 say:nabi
~~ say:nabi
~~ #lembah! di:Suwa',_berhala_Hudzail cam:800,500,1.8 o:ar:arca1@800,480 ar%fallen amrash@720,520 amrash%beliung sadin@900,540 amrash! fx1:dust@800,470 fx1:glow@sadin
~~ #lembah! di:Manat,_di_al-Musyallal cam:800,500,1.6 o:ar:arca1@800,470 ar%fallen sadzaid@700,520 sadzaid%beliung sadzaid! G:kd:m:cav:10:5@620,610 fx1:dust@800,470
-

== 35
#fath! cam:780,440,1.4 nabi@800,400 nabi! G:M:m:org:60:15@800,310
-
#jalanfath! cam:900,520,1 G:s1:x:org:8:4@1150,230 G:s2:x:org:8:4@1230,700 G:s3:x:org:8:4@1080,420 G:s4:x:org:8:4@560,30 G:q1:q:org:10:5@1010,900 kata:x@1150,180/Suku-suku_Arab
s1@1150,230>1010,820 s2@1230,700>1030,900 s3@1080,420>960,810 s4@560,30>650,400>840,820 q1- fx1:path@1130,260>1000,800 fx1:path@1200,710>1050,880 fx1:path@560,200>650,340>820,790
#fath! cam:760,560,1.3 nabi@760,480 G:s1:m:org:40:20@760,250>760,390 G:s2:m:org:30:10@640,1000>700,790 G:s3:m:org:20:10@1100,800>900,700 card
#nabawi! cam:800,560,1.8 dekat:umar,ibnabbas@800,560 umar! ibnabbas! G:sh:m:org:24:90@800,560 sh*kumpul
#fath! cam:760,480,1.2 nabi@760,470 G:M:m:org:60:20@760,370 card
== 36
~~ #jalanfath! cam:900,420,1.1 nabi@930,90 G:s1:x:org:8:4@1150,230>990,140 G:s2:x:org:8:4@1230,700>1010,170 G:s3:x:org:8:4@560,30>880,90 nabi!
~~ card:Hukum_perjanjian=*
~~ card:Hukum_perjanjian=*
~~ #nabawi! cam:800,560,1.8 dekat:abusufyan,nabi@800,560 abusufyan! note:abusufyan=Utusan_musuh_tidak_dibunuh
~~ #fath! cam:640,400,1.2 G:M:m:inf:30:10@420,226>640,330 nabi@470,200>690,290 G:M2:m:cav:14:7@640,1050>660,900 fx1:path@400,226>605,228>720,400 fx1:path@640,1000>700,800>750,640
~~ #fath! cam:760,540,1.4 nabi@760,480 nabi! fx1:glow@760,560 note@760,700=Tanahnya_tidak_dibagi
~~ #fath! cam:690,310,1.8 nabi@690,300 nabi! o:hl:helm@620,350 note:nabi=Masuk_tanpa_ihram
~~ #kabah! cam:800,600,1.6 nabi@800,580 G:mm:m:org:60:15@800,720 nabi! note:nabi=Nikah_mut'ah_haram_selamanya
~~ #kabah! cam:800,600,1.6 nabi@800,580 G:mm:m:org:60:15@800,720 o:bj:bejana@930,600 o:ar:arca1@990,600 ar%fallen nabi! bj%fallen note:nabi=Haram_dijual:_khamr,_bangkai,_dan_berhala

`;
