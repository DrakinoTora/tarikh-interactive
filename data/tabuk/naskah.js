/*
NASKAH ADEGAN — PERANG TABUK.  Panduan lengkap penulisannya ada di kepala data/uhud/naskah.js.
Setiap blok "== N" = bagian N di ../kisah-tabuk.md; satu baris = satu butir (urut). "." = tanpa perubahan.
Satu bingkai pasukan ~ 500 orang (30.000 orang = 60 bingkai). Tidak ada pertempuran di kisah ini.
Pihak: h = munafik · r = Romawi dan sekutunya · g = Tsaqif.
Latar: #petatabuk (Madinah–Syam) · #tabuk (perkemahan di Tabuk) · #hijr (al-Hijr) · #tebing ('Aqabah) · #istana (Heraklius) · #benteng (Dumatul Jandal) · #thaif · #lembah, #rumah (beri di:Nama) · #madinah · #nabawi
Titik #petatabuk: Madinah 1030,930 · Khaibar 1000,790 · Wadil Qura 845,690 · al-Hijr 818,648 · Tabuk 700,480 · Ailah 524,346 · Jarba' dan Adzruh 586,262 · Dumatul Jandal 1060,320 · ar-Rabadzah 1216,912
Titik #tabuk: tengah kemah 800,500 · #tebing: jalan tebing y 350, jalan lembah y 795 · #istana: singgasana 800,300
*/
K('tabuk').makro={
RUTE:'fx1:path@1030,915>1000,800>930,735>845,690>818,648>760,560>710,495',
JALAN:'G:M:m:inf:30:6@800,700',
TEMBOK:'G:T:g:bow:10:10@740,388 G:T2:g:bow:4:1@894,505'};
K('tabuk').naskah=String.raw`
== intro
#petatabuk! cam:830,560,1 G:M:m:inf:60:15@850,640 nabi@790,520 cover

== 1
#nabawi! cam:800,560,1.6 nabi@800,560 G:sh:m:org:40:74@800,560 sh*kumpul card
#petatabuk! cam:760,500,1 G:R:r:inf:40:10@560,110 R! nabi@1030,915 fx1:path@1020,900>845,690>700,480>605,285>555,160
~~ R! G:s1:r:org:8:4@440,170 G:s2:r:org:8:4@690,170 s1! s2! tag:Lakhm_&_Judzam@420,225 tag:'Amilah_&_Ghassan@720,225
~~ card:Al-'Umari=*
#madinah! cam:800,480,1.3 nabi@800,470 G:M:m:org:60:20@800,340 nabi! tag:Rajab_9_H@800,420
#madinah! cam:980,520,1.5 o:k1:kurma@900,500 o:k2:kurma@1000,480 o:k3:kurma@1100,500 G:M:m:org:30:10@990,590 M*sit k1! k2! k3! tag:Buah_matang@1000,440
#petatabuk! cam:790,560,1.1 nabi@1030,900 G:R:r:inf:30:10@560,120 $RUTE note:nabi=Tujuan_kita_Tabuk
~~ card:Pelajarannya=*
~~ tag:±_778_km@950,640 $RUTE

== 2
#nabawi! cam:800,560,1.9 dekat:nabi,jadd@800,560 say:nabi
say:jadd
jadd@900,580 nabi@760,540 say:nabi
~~ card:Teguran_yang_lembut=*
card
#madinah! cam:640,640,1.8 mnf@560,610 mnf2@660,620 G:hm:h:org:8:4@610,690 say:mnf
card mnf!
#rumah! di:Rumah_Suwailim cam:800,520,1.5 G:hm:h:org:12:6@800,460>1000,120 hm*flee thalhah@800,720 thalhah! fx:fire@720,480 fx:fire@870,470 fx:fire@800,390

== 3
#nabawi! cam:800,470,1.4 o:mb:mimbar@800,725 nabi@800,680 G:jm:m:org:60:15@800,480 nabi! note:nabi=Berinfaklah_dan_sediakan_kendaraan
#nabawi! cam:800,520,1.6 nabi@800,600 utsman@800,480 utsman! o:h1:harta@660,500 o:h2:harta@730,470 o:h3:harta@880,470 o:h4:harta@950,500 G:jm:m:org:20:10@800,390
#nabawi! cam:800,560,1.9 dekat:nabi,utsman@800,560 utsman! fx1:coins@utsman>nabi tag:1.000_dinar@800,630
say:nabi fx1:coins@800,620>800,580
#madinah! cam:800,330,1.4 utsman@700,330 utsman! G:un:m:cargo:30:10@860,310 un! tag:300_unta@860,410
#nabawi! cam:800,500,1.6 nabi@800,660 utsman@600,600 G:M:m:inf:30:10@800,380 o:pl:pelana@570,670 o:tl:kantong@640,670 say:nabi utsman!
~~ say:nabi
~~ utsman- pl- tl- ibnauf@600,600 ibnauf! o:pk:perak@670,640 tag:2.000_dirham@670,690 fx1:coins@ibnauf>pk
~~ utsman- pl- tl- abuaqil@620,600 abuaqil! o:gd:gandum@690,630 mnf@1000,560 mnf! note:mnf=Mencela_yang_banyak_dan_yang_sedikit tag:½_sha'@690,680

== 4
#nabawi! cam:800,540,1.8 nabi@800,540 G:tj:m:org:7:7@800,640 tj! note@920,700=Berilah_kami_kendaraan
tj@800,640>800,330 note:nabi=Tidak_ada_kendaraan_untuk_kalian fx1:tears@780,360 fx1:tears@830,360 cam:800,480,1.6
card
~~ card:Ibnul_Qayyim=*
#madinah! cam:880,600,1.8 ibnyamin@900,570 G:du:m:org:2:2@980,570 G:un:m:cargo:1:1@1050,565 o:km:kurma@980,630 ibnyamin! un!
#rumah! di:Rumah_'Ulbah cuaca:malam cam:800,540,1.9 ulbah@800,540 o:hm:hamparan@800,560 say:ulbah
#nabawi! cam:800,560,1.9 dekat:nabi,ulbah@800,560 say:nabi fx1:glow@ulbah G:sh:m:org:24:90@800,560 sh*kumpul
sh- ulbah- nabi@800,540 abumusa@800,640 abumusa! note:nabi=Tidak_akan_kuberi_kendaraan
dekat:nabi,abumusa@760,560 G:un:m:cargo:6:3@930,570 abumusa! un!
say:nabi

== 5
#madinah! cam:780,160,1.2 nabi@790,170 G:M:m:inf:60:15@800,60 G:ek:m:org:30:10@800,400>770,260 nabi! tag:Kamis@900,190 tag:Lebih_dari_30.000@1080,60
ek- ubay@790,350 G:hm:h:org:30:10@790,400 ubay! nabi@790,170>760,20 M@800,60>780,-90 M*line fx1:path@790,140>770,-60 fx1:dust@790,-20 cam:740,160,1.3
~~ #madinah! cam:800,360,1.6 nabi@800,420 G:bd:x:org:40:10@800,280 bd! big:82_orang
#madinah! cam:800,560,1.8 maslamah@720,570 siba@880,570 maslamah! siba! tag:atau@800,575
~~ maslamah! card:Ibnul_Qayyim=*
#rumah! di:Rumah_Nabi_ﷺ cam:800,540,1.8 ali@800,520 G:kl:w:org:5:5@800,600 ali!
#madinah! cam:720,500,1.8 mnf@660,510 G:hm:h:org:6:3@720,560 ali@850,470 say:mnf
#lembah! di:al-Jurf cam:800,480,1.7 nabi@800,400 G:M:m:inf:20:10@800,300 ali@800,880>800,520 ali%sword ali! dekat:ali,nabi@800,470
say:nabi fx1:glow@ali
-

== 6
#madinah! cam:1150,430,1.7 khaitsamah@900,430>1070,430 khaitsamah! o:kb:garden@1200,400
#rumah! di:Kebun_Abu_Khaitsamah cam:800,520,1.7 o:a1:arisy@690,450 o:a2:arisy@910,450 istri1@690,500 istri2@910,500 o:hd:hidangan@740,560 o:bj:bejana@860,560 fx1:water@690,470 fx1:water@910,470 khaitsamah@800,860>800,680
say:khaitsamah
istri1@740,590 istri2@860,590 o:kt:kantong@800,620 khaitsamah@800,680>800,780 khaitsamah! fx1:path@800,700>800,860
#tabuk! cam:800,520,1.6 nabi@800,500 G:sh:m:org:14:7@760,580 penunggang@1180,900>1010,680 penunggang%kuda say:nabi
-
penunggang- dekat:nabi,khaitsamah@800,500 khaitsamah! note:nabi=Mendoakan_kebaikan_untuknya

== 7
#lembah! di:Perjalanan_ke_Tabuk cam:800,480,1.6 nabi@800,360 G:M:m:inf:20:5@800,260 G:tg:m:org:2:2@800,720 tg! say:nabi
tg- M- nabi- abudzar@800,560 G:un:m:cargo:1:1@930,620 o:kt:kantong@abudzar+0,18 abudzar! cam:800,560,1.8 fx1:path@800,520>800,360
#lembah! di:Perjalanan_ke_Tabuk cam:800,520,1.6 nabi@800,400 G:sh:m:org:14:7@800,320 abudzar@800,900>800,640 abudzar! say:nabi
dekat:nabi,abudzar@800,460 say:nabi
#petatabuk! cam:1150,880,1.8 abudzar@1216,850 abudzar~ abudzar! fx1:path@1090,905>1150,890>1200,870
#lembah! di:ar-Rabadzah cam:800,520,1.7 abudzar@860,520 abudzar~ ibnmasud@700,880>760,540 G:rm:m:org:10:5@700,620 fx1:tears@ibnmasud ibnmasud!
~~ card:Ibnul_Qayyim=*

== 8
#lembah! di:Jalan_ke_Tabuk cam:800,500,1.7 G:u1:m:cargo:1:1@640,460 G:u2:m:cargo:1:1@800,460 G:u3:m:cargo:1:1@960,460 G:p1:m:org:3:3@640,520 G:p2:m:org:3:3@800,520 G:p3:m:org:3:3@960,520 p1! p2! p3!
#lembah! di:Jalan_ke_Tabuk cam:800,500,1.8 G:M:m:org:24:12@800,400 M*sit haus@740,540 o:bj:bejana@810,550 G:un:m:cargo:1:1@880,540 haus%sword bj! fx1:water@810,540
#lembah! di:Jalan_ke_Tabuk cam:800,500,1.8 dekat:nabi,abubakr@800,470 G:M:m:org:40:20@800,600 M*sit say:abubakr
cuaca:hujan nabi@800,470 abubakr@700,480 M*line nabi! fx1:water@740,600 fx1:water@860,600 cam:800,520,1.6
cuaca:- mnf@960,520 o:aw:awan@1100,330 say:mnf cam:880,480,1.7
#lembah! di:Jalan_ke_Tabuk cam:800,500,1.7 nabi@760,440 G:M:m:org:14:7@740,540 mnf@1010,540 say:mnf
-
mnf- say:nabi G:un:m:cargo:1:1@1120,620 o:ph:pohon@1160,600 un! cam:900,520,1.5 fx1:path@800,560>940,620>1080,630
#lembah! di:Jalan_ke_Tabuk cam:800,500,1.7 dekat:nabi,umar@800,460 G:M:m:org:30:15@800,600 umar! o:hm:hamparan@800,530 note:umar=Kumpulkan_sisa_bekal,_lalu_doakan_berkah
umar@930,470 nabi@800,460 o:km:kurma@780,530 o:gd:gandum@825,530 G:br:m:org:8:8@800,600 o:b1:bejana@640,620 o:b2:bejana@690,630 o:b3:bejana@910,630 o:b4:bejana@960,620 M- nabi! fx1:glow@800,530 b1! b2! b3! b4!
say:nabi
~~ #lembah! di:Jalan_ke_Tabuk cam:800,500,1.8 G:hm:h:org:8:40@800,540 hm*bicara mnf@800,500 say:mnf:1
~~ #lembah! di:Yamamah cam:800,500,1.8 mukhasysyin@800,500 mukhasysyin%sword G:M:m:inf:8:8@800,600 mukhasysyin~ mukhasysyin! fx1:glow@mukhasysyin

== 9
#hijr! cam:800,480,1.1 nabi@800,490 G:M:m:inf:30:10@800,620 o:sm:sumur@1010,560 sm! fx1:water@1010,540
nabi@720,480 o:pk:periuk@620,600 pk%fallen o:ad:adonan@760,600 G:un:m:cargo:4:2@860,610 o:sm2:sumur@1130,680 M- G:M:m:org:24:8@1010,660 sm2! fx1:path@1020,580>1110,650 cam:860,560,1.4
#hijr! cam:800,440,1.5 nabi@800,470 G:M:m:org:40:10@800,580 say:nabi fx1:tears@720,580 fx1:tears@870,580
-
-
say:nabi
cuaca:malam M@800,590 nabi@800,490 o:k1:kemah@640,640 o:k2:kemah@800,660 o:k3:kemah@960,640 note:nabi=Jangan_ada_yang_keluar_sendirian cam:800,540,1.5

== 10
#lembah! di:Wadil_Qura cam:800,500,1.8 nabi@740,500 wanita@870,480 o:kb:garden@920,420 G:sh:m:org:10:5@680,580 note:nabi=Sepuluh_wasq
-
sh- dekat:nabi,wanita@800,500 o:km:kurma@860,570 o:k2:kurma@900,570 wanita! note:wanita=Tepat_sepuluh_wasq
#tabuk! cuaca:malam,angin cam:800,500,1.4 nabi@800,500 berdiri@930,480>1080,300>1320,60 fx1:path@950,460>1080,310>1240,130 G:sh:m:org:24:12@800,590 sh*sit say:nabi
#lembah! di:Jalan_ke_Tabuk cam:800,480,1.5 nabi@800,600 G:sh:m:org:48:16@800,480 nabi! tag:Zhuhur_+_'Ashar@640,390 tag:Maghrib_+_'Isya@960,390
#tabuk! cam:800,500,1.8 o:ma:mataair@800,540 nabi@740,510 G:sh:m:org:14:7@890,610 ma! fx1:water@800,530 fx1:water@790,510 fx1:water@815,515
-
muadz@870,500 say:nabi muadz!

== 11
#tabuk! cam:800,480,1.5 o:ph:pohon@800,430 nabi@800,470 G:sh:m:org:60:20@800,600 say:nabi
#tabuk! cam:800,480,1 nabi@800,500 G:M:m:inf:60:15@800,600 nabi! tag:Belasan_malam@800,430
~~ big:20_malam
#tabuk! cuaca:malam cam:800,540,1.6 ibnauf@800,620 G:sh:m:org:40:20@800,540 nabi@930,460>830,500 o:bj:bejana@950,450 ibnauf! nabi!
~~ card:Hukumnya=*

== 12
#petatabuk! cam:640,320,1.2 nabi@700,500 dihyah@690,470>605,285>520,90 o:sr:news@dihyah+14,12 dihyah! fx1:path@690,465>640,370>600,280>520,110
#istana! cam:800,480,1.3 heraklius@800,300 heraklius! G:pd:r:org:30:10@800,470 say:heraklius
pd*waver pd! fx1:shout@720,470 fx1:shout@880,470 say:heraklius
pd- G:tn:r:org:6:6@800,420 tanukhi@800,430 tanukhi! o:sr:news@830,440 note:heraklius=Amati_tiga_hal cam:800,400,1.8
#tabuk! cam:800,500,1.9 dekat:nabi,tanukhi@800,500 G:sh:m:org:14:7@800,600 say:tanukhi
o:sr:news@800,560 tanukhi! say:nabi:2
dekat:utsman,tanukhi@760,500 nabi@640,500 o:jb:gamis@800,580 anshar@920,510 o:hd:hidangan@910,570 utsman! anshar!
utsman- anshar- jb- hd- sr- sh- dekat:tanukhi,nabi@800,500 fx1:glow@nabi tanukhi! cam:800,500,2
-

== 13
#tabuk! cam:800,500,1.8 nabi@740,500 yuhannah@1000,200>860,500 G:rm:r:org:8:4@900,570 o:hr:harta@800,570 yuhannah!
~~ o:kn:jubah@800,570 hr- fx1:sparkle@800,560 note:yuhannah=Menghadiahkan_bighal_putih yuhannah!
dekat:nabi,yuhannah@800,500 o:sr:news@800,560 hr- o:kp:kapal@930,600 G:un:r:cargo:3:3@680,600 rm- sr!
#petatabuk! cam:640,380,1.7 nabi@700,480 G:jb:r:org:6:3@586,235>670,450 jb! fx1:path@590,290>620,370>680,450 fx1:coins@600,300>690,460 tag:100_dinar_setiap_Rajab@600,430

== 14
#petatabuk! cam:880,410,1.4 nabi@700,495 khalid@720,460>860,390>1030,330 khalid%sword G:kd:m:cav:8:4@720,440>860,370>1000,300 khalid! fx1:path@715,465>860,385>1020,325
~~ kd! tag:420_penunggang_kuda@1000,370
#tabuk! cam:800,500,1.9 dekat:nabi,khalid@800,500 say:nabi khalid%sword
#benteng! di:Dumatul_Jandal cuaca:malam cam:800,420,1.5 o:bl:bulan@1080,240 o:cw:tanduk@800,480 ukaidir@770,295 istriuk@840,295 cw! fx1:dust@800,470
istriuk@840,295 say:istriuk cw@800,480>960,620 ukaidir@770,430>820,540 ukaidir%kuda saudarauk@740,440>760,560 G:kd:m:cav:14:7@560,900>620,680 kd*serbu khalid@560,820>720,620 khalid%sword fx1:path@800,450>830,530 cam:800,500,1.4
#tabuk! cam:800,500,1.8 nabi@800,460 ukaidir@640,480 o:jb:jubah@800,600 G:sh:m:org:24:60@800,580 sh*kumpul jb! say:nabi khalid@950,480
-
jb- sh- khalid- dekat:nabi,ukaidir@800,480 ukaidir! o:sr:news@800,545 o:hr:harta@900,560 note:nabi=Memberi_jaminan_keamanan
~~ hr- sr- ukaidir! G:un:r:cargo:8:4@640,620 o:bs:armor@930,620 o:tb:spear@980,610 tag:2.000_unta@640,690 tag:400_baju_besi_dan_400_tombak@960,690

== 15
#lembah! di:Wadil_Musyaqqaq cam:800,500,1.7 o:ma:mataair@800,480 G:hm:h:org:4:4@800,540 hm! G:M:m:inf:20:10@800,900>800,720
hm- nabi@790,520 nabi! G:sh:m:org:14:7@800,620 M- fx1:water@800,470 fx1:water@780,450 fx1:water@825,450 fx1:shout@ma cam:800,500,1.9
#lembah! di:Perjalanan_pulang cuaca:malam cam:800,520,1.8 bijadain@800,520 bijadain~ o:kn:cloth@800,580 bijadain!
#lembah! di:Perjalanan_pulang cuaca:malam cam:800,520,1.9 o:kb:pit@800,560 nabi@800,555 abubakr@690,500 umar@910,500 ibnmasud@800,690 bijadain@800,490 bijadain~ ibnmasud! fx1:glow@nabi
bijadain- o:kb:grave@800,580 nabi@740,520 abubakr- umar- ibnmasud@890,600 say:nabi:1 say:ibnmasud:2

== 16
#tebing! cam:800,500,1.1 nabi@1040,345 G:hm:h:org:12:6@1330,345>1170,345 G:M:m:inf:30:10@1300,800 hm! fx1:path@1010,345>940,420>930,620
hm- nabi@1040,345>860,350 ammar@790,355 hudzaifah@930,350 ammar! hudzaifah! M@1300,800>800,800 fx1:path@1000,350>700,355 fx1:path@1250,800>820,800 cam:820,560,1.1
#tebing! cuaca:malam cam:860,400,1.7 dekat:ammar,nabi@740,350 hudzaifah@860,350 o:bt:batang@885,345 bertopeng@930,350 G:hm:h:cav:10:5@1010,350>1230,340 hm*flee fx1:clash@900,345 fx1:path@1020,350>1200,350>1330,560>1300,760 hudzaifah!
#lembah! di:Perjalanan_pulang cam:800,500,2 dekat:nabi,hudzaifah@800,500 hudzaifah! note:nabi=Rahasiakan_nama-nama_mereka
~~ #madinah! cam:800,560,1.9 umar@720,560 hudzaifah@880,560 o:jn:bier@960,600 umar! hudzaifah! note:umar=Melihat_apakah_Hudzaifah_menshalatkannya
-
hudzaifah- orang@880,520 nabi@760,500 say:nabi
#tebing! cam:800,380,1.6 G:hm:h:org:12:12@800,350 hm! tag:12@740,410 tag:atau_14_orang@820,410
#nabawi! cam:800,560,1.8 nabi@800,560 G:sh:m:org:28:80@800,560 sh*kumpul say:nabi
-
#madinah! cam:800,560,1.9 dekat:umar,hudzaifah@800,560 say:umar:1 say:hudzaifah:2

== 17
#lembah! di:Dekat_masjid_Quba' cam:800,500,1.6 o:ms:masjidk@900,430 o:mq:masjidk=Masjid_Quba'@560,430 G:hm:h:org:12:6@900,540 ms! nabi@700,600 note@900,560=Shalatlah_di_masjid_kami
#petatabuk! cam:800,500,1 abuamir@1010,900>700,480>600,285>520,100 abuamir! G:R:r:inf:16:8@380,60 fx1:path@1010,890>700,480>605,285>520,110 note@760,160=Meminta_bantuan_raja_Romawi
#lembah! di:Dzu_Awan cam:800,500,1.6 nabi@800,480 G:M:m:inf:20:10@800,620 card
#lembah! di:Dekat_masjid_Quba' cam:860,480,1.7 o:ms:masjidk@900,430 ms%fallen malikd@760,540 man@850,570 fx:fire@860,420 fx:fire@910,400 fx:fire@945,425 malikd! man!
~~ di:Dekat_Quba' card:Hukumnya=*
~~ di:Dekat_Quba' card:Hukumnya=*

== 18
#lembah! di:Dekat_Madinah cam:800,500,1.6 nabi@800,460 G:M:m:inf:30:10@800,640 say:nabi
-
~~ #madinah! cam:800,560,1.5 G:uz:m:org:14:7@800,560 uz! fx1:glow@uz note@800,460=Hati_dan_tekad,_bukan_badan
#madinah! cam:800,170,1.1 nabi@800,170 G:M:m:inf:40:10@520,120 say:nabi
#madinah! cam:800,280,1.6 nabi@790,100>790,210 saib@800,470>830,300 G:an:m:org:16:8@800,460>800,340 G:M:m:inf:16:8@780,110 saib! an!
-
~~ #nabawi! cam:800,560,1.7 nabi@800,640 nabi! big:2_rakaat
#madinah! cam:800,420,1.4 nabi@790,210>800,480 G:M:m:inf:24:8@790,180>800,340 G:wr:m:org:30:15@800,600 nabi! tag:Ramadhan_9_H@800,430

== 19
#madinah! cam:640,640,1.8 kab@600,640 G:un:m:cargo:2:2@700,640 kab! un!
-
kab@600,640>740,560>600,640 un- fx1:path@620,620>740,560>640,650 G:M:m:inf:20:10@800,300>800,0 fx1:dust@800,140 cam:720,440,1.3
#madinah! cam:700,600,1.7 kab@700,600 G:hm:h:org:5:5@600,530 G:lm:m:org:4:4@820,540 kab! tag:Munafik@600,565 tag:Beruzur@820,575
#tabuk! cam:800,500,1.8 nabi@800,480 orang@900,560 G:sh:m:org:24:80@800,500 sh*kumpul note:nabi=Apa_yang_dilakukan_Ka'b? note@1010,620=Tertahan_pakaian_dan_rasa_bangganya
muadz@600,540 orang! say:muadz
#madinah! cam:700,600,1.8 kab@680,600 kab! o:bt:question@680,540 G:M:m:inf:16:8@800,300
#nabawi! cam:800,540,1.5 nabi@800,600 G:hm:h:org:80:16@800,470 nabi! tag:80_lebih@800,400
hm- dekat:nabi,kab@800,560 say:kab:1 say:nabi:2 cam:800,560,1.9
#madinah! cam:540,640,1.8 kab@560,640 G:km:m:org:10:5@480,690 kab%ragu note@470,670=Kembalilah_dan_buatlah_alasan
#madinah! cam:560,620,1.8 murarah@460,610 kab@560,610 hilal@670,610 murarah! hilal!
~~ card:Ibnul_Qayyim=*

== 20
#nabawi! cam:800,560,1.6 nabi@800,560 G:sh:m:org:34:80@800,560 sh*kumpul note:nabi=Jangan_berbicara_kepada_mereka_bertiga
#madinah! cam:800,620,1.8 kab@800,620 G:a:m:org:6:3@640,560 G:b:m:org:6:3@960,560 G:c:m:org:6:3@800,740 say:kab
a- b- c- #madinah! cam:900,560,1.7 G:ps:m:org:30:10@960,600 kab@840,560 kab! fx1:path@800,610>835,580
#madinah! cam:1120,440,1.8 o:kb:garden@1160,420 abuqatadah@1140,440 kab@1010,470>1070,440 kab! fx1:path@1010,470>1070,430 note:kab=Assalamu'alaikum
dekat:abuqatadah,kab@1100,450 say:kab:1 say:abuqatadah:2 fx1:tears@kab
#madinah! cam:700,600,1.8 utus@900,580>770,600 kab@680,600 o:sr:news@725,620 o:tk:tungku@640,650 say:kab:2 sr@725,620>645,640 fx1:fire@640,635
#madinah! cam:560,620,1.8 kab@420,600 murarah@560,600 hilal@700,600 G:is:w:org:3:3@560,600>560,740 is! tag:Hari_ke-40@560,540
#rumah! di:Rumah_Hilal cam:800,540,1.9 dekat:hilal,istrihilal@800,530 hilal! o:hd:hidangan@800,600

== 21
#madinah! cuaca:senja cam:590,470,1.4 pembawa@590,260 kab@620,620 say:pembawa kab! fx1:shout@pembawa
cuaca:senja kab@620,620 fx1:glow@kab kab! cam:620,600,1.9
cuaca:- pembawa@590,260>700,600 dekat:kab,pembawa@660,620 o:g1:gamis@640,680 o:g2:gamis@690,680 fx1:sparkle@665,670
#nabawi! cam:800,540,1.7 kab@800,200>800,500 thalhah@860,610>840,510 G:sh:m:org:40:20@800,640 nabi@800,700 dekat:kab,thalhah@800,500 thalhah! kab!
thalhah@930,600 dekat:nabi,kab@800,560 say:nabi fx1:glow@nabi
say:nabi o:h1:harta@930,650 o:h2:harta@880,660
~~ say:kab
h1- h2- card
dekat:nabi,kab@800,560 say:kab fx1:glow@kab

== 22
#nabawi! cam:800,640,1.6 abulubabah@760,690 abulubabah%tali G:tj:m:org:6:6@860,700 tj! nabi@800,300>800,520 note@860,720=Terikat_di_tiang_masjid
say:nabi
tj- card abulubabah!
#nabawi! cam:800,540,1.3 G:a:m:org:8:4@620,480 G:b:m:org:8:4@980,480 G:c:m:org:8:4@620,640 G:d:h:org:8:4@980,640 tag:Bertugas,_berpahala@620,530 tag:Beruzur@980,530 tag:Berdosa,_lalu_bertaubat@620,690 tag:Munafik,_tercela@980,690

== 23
#nabawi! cam:800,560,1.9 urwah@800,200>800,560 dekat:nabi,urwah@800,560 urwah! note:urwah=Izinkan_aku_mengajak_kaumku
say:nabi:1 say:urwah:2
#thaif! cam:740,520,1.8 urwah@740,520 urwah%arrows urwah~ G:g1:g:bow:5:5@600,580 G:g2:g:bow:5:5@880,580 G:g3:g:bow:5:5@740,440 fx1:arrows@600,570>735,525 fx1:arrows@880,570>745,525 fx1:arrows@740,440>740,510
g1- g2- g3- say:urwah fx1:glow@urwah
~~ #nabawi! cam:800,560,1.8 nabi@800,560 G:sh:m:org:30:70@800,560 sh*kumpul say:nabi
#nabawi! cam:800,500,1.6 nabi@800,600 G:ts:g:org:10:5@800,100>800,400 ts! o:k1:kemah@940,350 o:k2:kemah@1040,340 tag:Ramadhan_9_H@800,460
~~ ts#6 ts! tag:2_dari_Ahlaf,_3_dari_Bani_Malik@800,460 note@800,330='Abd_Yalil_memimpin
~~ #madinah! cam:800,420,1.8 dekat:abubakr,mughirah@800,420 abubakr! note:abubakr=Ingin_menyampaikan_kabar_gembira_itu
~~ G:jm:m:org:50:10@800,500 nabi@800,680 jm! cam:800,480,1.5 k1! k2!
ts@800,400 note@700,400=Biarkan_al-Lat_tiga_tahun…_setahun…_sebulan note:nabi=Menolak_semuanya
say:nabi
~~ say:nabi
~~ ts! big:15_hari
ts- utsmanash@800,480 G:ts:m:org:10:5@800,390 dekat:nabi,utsmanash@800,580 utsmanash! cam:800,520,1.8
say:nabi
#jalanfath! cam:930,640,1.1 mughirah@960,60>930,400>930,820>1060,900 abusufyan@940,80>910,420>910,840>1020,935 mughirah! abusufyan! fx1:path@960,70>940,500>930,850>1070,912
#thaif! cam:740,520,1.8 o:lt:tugu@740,500 mughirah@690,540 mughirah~ abusufyan@600,590 G:ts:g:org:24:12@800,610 ts! kata@860,600/Penduduk fx1:shout@860,600
mughirah- mughirah@690,530 mughirah%beliung lt%fallen say:mughirah fx1:hit@740,490 fx1:dust@740,500
~~ mughirah! o:hr:harta@800,570 fx1:coins@740,520>hr note:mughirah=Utang_'Urwah_dilunasi_dari_harta_ini

== 24
#rumah! di:Rumah_'Abdullah_bin_Ubay cam:800,540,1.9 ubay@800,520 o:hm:hamparan@800,540 ubay~ abdubay@900,580 tag:Dzulqa'dah_9_H@800,620 silsilah:ubay
#rumah! di:Rumah_'Abdullah_bin_Ubay cam:800,540,1.9 dekat:nabi,ubay@800,530 say:nabi
ubay- dekat:nabi,abdubay@800,530 o:gm:gamis@800,600 abdubay! gm!
#nabawi! cam:800,560,1.8 dekat:umar,nabi@800,600 o:jz:bier@800,690 G:sh:m:org:30:15@800,470 say:umar
umar@670,580 nabi@800,630 sh@800,540 say:nabi
card
#madinah! cam:800,480,1.5 nabi@800,480 G:M:m:org:60:20@800,600 nabi!
== 25
~~ #nabawi! cam:800,500,1.6 nabi@800,660 G:M:m:inf:20:10@800,380 o:h1:harta@640,560 o:h2:harta@960,560 fx1:glow@640,555 fx1:glow@960,555
~~ #madinah! cam:780,200,1.3 G:M:m:inf:40:10@790,120 nabi@790,220 nabi! fx1:shout@nabi
~~ #madinah! cam:680,520,1.4 kab@600,640 kab! o:tn:question@600,580 G:M:m:inf:20:10@800,300>800,60 fx1:dust@800,180 note:kab=Menunda-nunda
~~ #tabuk! cam:800,500,1.8 nabi@800,480 G:sh:m:org:24:80@800,500 sh*kumpul note:nabi=Menanyakan_Ka'b
~~ #tabuk! cam:800,500,1.8 nabi@800,480 G:sh:m:org:24:80@800,500 sh*kumpul orang@900,560 muadz@690,560 muadz! note:muadz=Membela_Ka'b
~~ #madinah! cam:700,600,1.6 G:hm:h:org:10:5@880,580 murarah@480,610 kab@580,610 hilal@680,610 tag:Diterima_lahirnya@880,630 tag:Dikucilkan@580,690
~~ card:Pelajarannya=*
~~ #madinah! cam:560,640,1.9 kab@560,640 kab! o:pk:tungku@640,650 o:sr:news@635,600 fx1:fire@640,620
~~ #madinah! cam:560,620,1.8 pembawa@640,610 kab@540,620 dekat:pembawa,kab@580,620 fx1:glow@kab big:Hari_ke-40
~~ card:Hukumnya=*
~~ #petatabuk! cam:700,420,1 G:M:m:inf:16:4@700,500 fx1:path@700,480>605,285>555,120 fx1:path@720,470>860,390>1030,330 fx1:path@690,470>620,400>535,350 fx1:glow@560,120

`;
