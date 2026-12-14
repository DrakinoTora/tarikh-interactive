/*
NASKAH ADEGAN — PERANG KHANDAQ (AHZAB).  Panduan lengkap penulisannya ada di kepala data/uhud/naskah.js.
Setiap blok "== N" = bagian N di ../kisah-khandaq.md; satu baris = satu butir (urut). "." = tanpa perubahan.
Satu bingkai infanteri di medan Khandaq ~ 120 orang. Pihak g = Ghathafan (kuning tua), y = Yahudi (biru).
Latar: #lahan (sebelum parit digali) · #khandaq (parit + kemah musuh) · #usai (musuh sudah pergi) · #galian (parit dari dekat) · #rumah (rumah Jabir) · #benteng · #perkemahan (kemah musuh dari dekat)
Titik penting #khandaq: muslimin 800,475 · Nabi ﷺ 800,540 · Gunung Sal' 800,645 · Dzubab 930,456 · celah sempit 600,430 · Quraisy 440,270 · Ghathafan 1130,265 ·
  Masjid Nabawi 1000,850 · atap Benteng Bani Haritsah 1330,578 · atap Benteng Fari' 1110,778 · Bani Quraizhah 1390,945 · Buthhan 545,760
Titik penting lain: #galian dasar parit y 505-560, tanggul selatan y 610 · #benteng atap y 290-310, pintu 800,440 · #rumah halaman 600-1000 x 370-680, pintu 800,692
*/
/* singkatan: $KEMAH = kemah dan periuk di #perkemahan, $ROBOH = semuanya diterbangkan angin */
K('khandaq').makro={
KEMAH:'o:k1:kemah@500,320 o:k2:kemah@655,262 o:k3:kemah@830,245 o:k4:kemah@1000,272 o:k5:kemah@1140,345 o:k6:kemah@400,450 o:k7:kemah@1225,480 o:k8:kemah@370,610 o:k9:kemah@1195,640 o:k10:kemah@470,750 o:k11:kemah@1080,770 o:p1:periuk@610,390 o:p2:periuk@1010,400 o:p3:periuk@560,640 o:p4:periuk@1060,620',
ROBOH:'k1%fallen k2%fallen k3%fallen k4%fallen k5%fallen k6%fallen k7%fallen k8%fallen k9%fallen k10%fallen k11%fallen p1%fallen p2%fallen p3%fallen p4%fallen'};
K('khandaq').naskah=String.raw`
== intro
#khandaq cam:800,420,1 cover

== 1
#khandaq! cam:800,380,1 G:M:m:inf:25:9@800,475 nabi@800,540 G:Q:q:inf:40:10@-60,-160>440,270 G:GH:g:inf:27:9@1700,40>1130,265
nabi! big:al-Ahzab_9–27
big:Syawal_5_H
big:5_H,_bukan_4_H
~~ card:Sebab_perbedaannya=*
#nabawi! cam:800,540,1.6 nabi@800,560 ibnumar@790,60>760,430 dekat:nabi,ibnumar@800,560 ibnumar! note:ibnumar=Uhud:_14_tahun,_ditolak._Khandaq:_15_tahun,_diizinkan.
~~ ibnumar! note:ibnumar=Uhud:_awal_14_tahun._Khandaq:_akhir_15_tahun.

== 2
#peta! cam:700,560,1 G:yhd:y:org:9:3@740,230>800,560>655,850 yhd! fx1:dust@760,560
#makkah! cam:800,680,1.6 sallam@800,960>640,780 huyay@800,970>720,820 kinanah@800,960>800,780 haudzah@800,970>880,820 abuammar@800,960>960,780
-
abusufyan@870,655 G:kab:q:org:36:12@800,650 kab*bicara yahudi@770,745 say:yahudi cam:800,690,1.6
qr@790,635 say:qr
say:yahudi
card
yahudi- qr- sallam- huyay- kinanah- haudzah- abuammar- abusufyan@800,640 kab- G:QA:q:inf:30:10@800,760 QA! cam:800,690,1.2

== 3
#peta! cam:820,600,1.15 G:GT:g:org:16:8@985,470 GT*bicara G:yhd:y:org:9:3@620,870>800,720>940,520 yhd! lbl:Ghathafan@990,535
~~ note@960,400=Janji_Yahudi:_separuh_hasil_kurma_Khaibar o:km:kurma@930,520 fx1:glow@930,520
G:QA:q:inf:20:5@590,870>470,690>560,600 abusufyan@600,850>480,650>565,525 fx1:dust@520,720 cam:700,640,1.2
~~ QA! tag:4.000_orang@560,650 G:SL:q:inf:6:3@600,790 tag:Bani_Sulaim_menyusul@600,835
yhd- GT- lbl- cam:840,460,1.7 G:GF:g:inf:6:3@960,440>830,370 uyainah@990,430>890,370 G:GM:g:inf:6:3@970,480>850,455 haritsauf@1010,480>910,455 G:GA:g:inf:6:3@960,520>830,540 misar@1000,530>890,540 tag:Bani_Fazarah@830,405 tag:Bani_Murrah@850,490 tag:Asyja'@830,575

== 4
#lahan! cam:800,430,1 nabi@800,540 nabi! fx1:path@120,640>230,590>440,490>640,415>860,385>1100,405>1290,445>1520,530
dekat:salman,nabi@800,545 salman! cam:800,500,1.5 note:salman=Usul:_menggali_parit fx1:path@440,490>640,415>860,385>1100,405>1290,445
~~ cam:800,480,1 fx1:path@230,590>440,490>640,415>860,385>1100,405>1290,445 tag:Sisi_yang_terbuka@800,300
~~ card:Ukuran_parit=*
~~ big:6_hari
#galian! cam:700,540,1.3 G:gl:m:org:30:15@560,530 gl*waver G:ak:m:org:10:5@820,620 nabi@700,520 nabi%beliung nabi! fx:gali@400,515>480,540>580,515>840,530>930,515
G:mun:h:org:6:3@1010,560>1150,690 mun*sit G:mun2:h:org:3:3@960,560>1180,760>1420,980 mun! mun2! cam:860,600,1.25
card
mun- mun2- gl- ak- nofx cam:640,540,1.25 G:g1:m:org:10:5@330,525 G:g2:m:org:10:5@530,525 G:g3:m:org:10:5@730,525 G:g4:m:org:10:5@930,525 nabi%-beliung nabi@640,650 fx:gali@300,510>560,540>700,512>960,535 tag:40_hasta@330,470 tag:40_hasta@530,470 tag:40_hasta@730,470 tag:40_hasta@930,470
g1- g2- g3- g4- nofx cam:720,610,1.6 salman@700,530 salman%beliung G:muh:m:org:16:5@530,540 muh*bicara G:ans:m:org:16:5@880,540 ans*bicara tag:Muhajirin@530,480 tag:Anshar@880,480 nabi@700,715 say:nabi

== 5
#galian! cuaca:dingin cam:640,540,1.2 G:gl:m:org:34:17@600,535 gl*waver fx:gali@330,515>420,545>540,515>660,540>780,515>880,540 nabi@960,620
G:ak:m:org:12:6@460,530>460,615 G:ak2:m:org:10:5@800,530>800,615 ak! ak2! fx1:dust@460,640 fx1:dust@800,640
nofx ak- ak2- gl- o:pk:periuk@640,690 G:mk:m:org:22:34@640,690 mk*kumpul mk! cam:700,630,1.6 nabi@820,650
say:nabi
~~ say@640,640/Para_sahabat mk! fx1:shout@mk
mk- pk- cuaca:- cam:640,560,1.5 G:gl:m:org:26:13@560,535 gl*waver fx:gali@430,515>540,545>680,515 bara@800,650 nabi@600,530>640,640 nabi! fx1:dust@nabi+0,10
ibnrawahah@480,640 nabi! G:ak:m:org:10:5@760,615 note:nabi=Melantunkan_bait-bait_'Abdullah_bin_Rawahah
~~ ammar@700,600 dekat:nabi,ammar@640,640 ammar! note:nabi=Ia_akan_dibunuh_kelompok_yang_membangkang

== 6
#galian! cam:680,560,1.5 nabi@950,660 G:gl:m:org:16:8@450,535 gl*waver fx:gali@390,515>500,545 o:batu:batu@690,530 shb@640,510>760,630>900,660 batu! note:shb=Ada_tanah_yang_sangat_keras
say:nabi nabi!
nabi! G:gl:m:org:20:0@450,560 gl*line gl#14 note:nabi=Perut_beliau_diganjal_batu;_tiga_hari_tanpa_makanan
shb- nofx nabi@950,660>760,520 nabi%beliung batu- o:pasir:pasir@690,535 fx1:hit@690,520 fx1:dust@690,530 cam:700,550,1.7

== 7
#galian! cam:720,580,1.6 G:gl:m:org:20:10@480,535 gl*waver fx:gali@420,515>540,545 nabi@760,620 dekat:jabir,nabi@760,620 jabir! note:jabir=Meminta_izin_pulang_sebentar
#rumah! cam:800,520,1.6 istrijabir@840,470 jabir@800,960>800,600 dekat:jabir,istrijabir@800,520 say:jabir:1 say:istrijabir:2
o:tg:tungku@950,440 o:pk:periuk@860,425 o:gd:gandum@690,470 istrijabir@740,490 jabir@890,490 istrijabir! jabir!
dekat:istrijabir,jabir@800,540 say:istrijabir
#galian dekat:jabir,nabi@760,620 cam:740,590,2 note:jabir=Berbisik:_datanglah_bersama_beberapa_orang_saja
jabir@850,650 nofx gl- G:sm:m:org:70:70@760,620 sm*kumpul fx1:shout@nabi say:nabi cam:760,590,1.4
say:nabi
#rumah jabir@800,960>800,620 dekat:jabir,istrijabir@800,540 jabir! note:jabir=Nabi_ﷺ_datang_bersama_Muhajirin_dan_Anshar!
say:istrijabir:1 say:jabir:2
say:istrijabir
istrijabir@960,520 jabir@700,520 nabi@800,980>800,690>880,485 nabi! fx1:glow@860,425 fx1:glow@950,440 cam:820,540,1.5
G:tm:m:org:12:4@800,1000>800,640 o:rt:hidangan@830,560 nabi@880,500 nabi! cam:800,580,1.4
G:tm:m:org:50:44@800,790 tm*kumpul o:rt2:hidangan@800,800 G:tm2:m:org:12:26@830,575 tm2*kumpul G:ant:m:org:16:8@960,800>1130,760 cam:820,660,1.15
tm- tm2- ant- rt2- rt- pk! tg! fx1:sparkle@860,410 cam:860,470,2
dekat:istrijabir,jabir@740,520 nabi@880,520 o:rt:hidangan@810,580 say:nabi cam:810,520,1.7

== 8
#galian! cam:760,620,1.5 nabi@720,620 putri@1180,960>960,700 putri! o:km:kurma@putri+34,4 silsilah:basyir
dekat:nabi,putri@740,630 km@nabi+0,44 nabi!
o:hm:hamparan@740,720 km@740,715 nabi@740,640 putri@850,650 shb@850,600>1000,560 fx1:shout@shb shb!
shb- o:km2:kurma@690,705 o:km3:kurma@792,708 o:km4:kurma@712,745 o:km5:kurma@775,745 o:km6:kurma@640,735 o:km7:kurma@842,730 G:mk:m:org:60:78@740,725 mk*kumpul km! fx1:sparkle@740,715 cam:740,700,1.6

== 9
#galian! cam:700,560,1.7 o:batu:batu@690,530 salman@630,515 salman%beliung nabi@820,650>760,515 batu! salman%-beliung nabi%beliung
fx1:kilat@690,515 nabi!
say:nabi salman!
nabi%-beliung batu!
~~ o:kc:kunci@nabi+50,-10 tag:Syam,_lalu_Persia,_lalu_Yaman@700,430
#peta! cam:800,500,1 abuhurairah@700,440 say:abuhurairah fx1:path@650,420>600,240>562,85 fx1:path@690,490>800,760>850,1010 fx1:path@700,440>1000,330>1430,230 tag:Yaman_↓@850,1030 tag:Timur_→@1450,205
#mimpi! cam:800,500,1 nabi@800,790 o:kc:kunci@800,400 fx1:sparkle@800,400 say:nabi

== 10
#khandaq! cam:800,350,1 G:Q:q:inf:44:11@-160,-260>130,-60>440,255 G:QC:q:cav:7:7@-160,-330>130,-130>440,345 abusufyan@-100,-200>180,-40>570,345 fx1:dust@300,150
G:GH:g:inf:27:9@1800,40>1500,200>1130,265 G:GC:g:cav:4:4@1800,100>1500,260>1130,340 uyainah@1800,70>1500,230>1040,345 haritsauf@1800,120>1500,280>1220,345 fx1:dust@1350,250
G:M:m:inf:23:8@990,880>1040,610>800,470 G:MB:m:bow:3:3@980,900>1040,640>800,420 nabi@1000,870>1040,600>800,540 M! nabi! cam:800,460,1.1
G:wn:w:org:16:4@1000,820>1250,700>1335,578 G:wn2:w:org:8:4@980,840>1060,820>1110,778 wn! wn2! cam:1160,690,1.5
ibnumaktum@1000,800 ibnumaktum! cam:1010,820,1.8 note:ibnumaktum=Penjaga_Madinah
cam:800,400,1 M%ragu Q! GH! card
aisyah@1330,575 aisyah! say:aisyah cam:1250,600,1.7
M%-ragu M! nabi! cam:800,440,1.1 card

== 11
#benteng! di:Benteng_Bani_Quraizhah cam:800,460,1.3 G:kz:y:org:20:10@800,700>800,460>790,300 kz!
kab@720,300 huyay@1250,800>830,520 huyay! kab!
say:kab
kab@720,300>800,445 dekat:kab,huyay@800,490 say:huyay cam:800,450,1.7
say:huyay
say:kab
amrsuda@640,500 say:amrsuda
kab! huyay! note:kab=Menyerah:_perjanjian_dilanggar
note:huyay=Janji:_kalau_mereka_pulang_tanpa_hasil,_aku_masuk_ke_bentengmu_dan_menanggung_nasib_yang_sama
o:jj:sobek@800,570 jj! kab! cam:800,490,1.9
G:sy:y:org:4:4@900,470>650,610>430,700 sy! tag:Bani_Su'yah@430,745 cam:640,580,1.2

== 12
#khandaq! G:Q:q:inf:44:11@440,255 G:QC:q:cav:7:7@440,345 G:GH:g:inf:27:9@1130,265 G:GC:g:cav:4:4@1130,340 G:M:m:inf:23:8@800,470 nabi@800,540 cam:800,510,1.5 sadmuadz@610,545 sadubadah@705,545 ibnrawahah@895,545 khawwat@990,545 sadmuadz! sadubadah! ibnrawahah! khawwat!
~~ sadmuadz- sadubadah- ibnrawahah- khawwat- zubair@850,545>1100,620>1330,860 zubair! fx1:path@860,550>1100,620>1320,850 cam:1050,690,1.2
~~ sadmuadz- sadubadah- ibnrawahah- khawwat- dekat:nabi,zubair@800,540 say:nabi cam:800,500,1.8
say:nabi
#benteng! di:Benteng_Bani_Quraizhah cam:780,470,1.4 G:kz:y:org:20:10@790,300 kab@800,445 sadmuadz@200,560>650,530 sadubadah@180,600>720,570 ibnrawahah@150,540>590,570 khawwat@140,600>650,620 fx1:shout@kz
qz@800,290 say:qz
kata@720,520/Salah_satu_Sa'd sadmuadz! sadubadah!
#khandaq ibnrawahah- khawwat- sadmuadz- sadubadah- utusan@1200,760>1010,560>870,545 cam:840,530,1.9 say:utusan='Adhal_dan_al-Qarah
utusan- say:nabi fx1:glow@nabi cam:800,500,1.5 M!
~~ G:r1:m:inf:4:4@1000,690 G:r2:m:inf:6:3@1200,720 tag:Regu_Salamah_bin_Aslam@1000,735 tag:Regu_Zaid_bin_Haritsah@1200,775 fx1:shout@r1 fx1:shout@r2 cam:1050,690,1.3

== 13
cam:800,440,1 M%ragu G:mun:h:inf:3:3@960,520 fx1:path@440,370>520,440 fx1:path@1130,370>1110,395 fx1:path@1370,920>1230,700>1080,560
muattib@900,550 say:muattib cam:860,500,1.7
aus@970,560 say:aus
card
muattib- aus- mun- M%-ragu cam:800,400,1.15 big:±_20_malam fx1:arrows@470,350>740,470 fx1:arrows@1100,340>860,450 fx1:arrows@790,430>500,300 fx1:arrows@830,430>1090,290
~~ big:24_malam,_atau_sebulan
~~ fx1:shout@M say@800,470/Semboyan_kaum_muslimin cam:800,440,1.6

== 14
cam:900,440,1.5 shb@nabi>1000,300 dekat:uyainah,haritsauf@1110,345 uyainah! haritsauf!
o:km:kurma@1000,500 note:nabi=Tawaran:_sepertiga_kurma_Madinah,_asalkan_Ghathafan_pulang shb@1010,330
km- shb- o:nk:news@nabi+46,-6 nk! cam:820,500,1.8
dekat:sadmuadz,nabi,sadubadah@800,545 nk@900,552 cam:800,510,2
kata@800,515/Kedua_Sa'd
say:nabi
say:sadmuadz
say:sadmuadz
say:nabi nk- o:nk2:kosong@sadmuadz+-48,0 nk2!
-

== 15
nk2- uyainah- haritsauf- sadmuadz- sadubadah- cam:600,400,1.5 nabi@800,540 amrwudd@440,340>590,365 amrwudd%kuda ikrimah@400,340>510,375 ikrimah%kuda hubairah@420,310>660,345 hubairah%kuda dhirar@430,290>420,395 dhirar%kuda M@870,470 fx1:dust@500,350
kata:q@590,365/Para_penunggang_kuda
amrwudd@590,365>615,400>625,520 ikrimah@510,375>600,400>520,535 hubairah@660,345>610,395>725,560 dhirar@420,395>590,400>590,600 fx1:dust@610,430 cam:640,440,1.6
ali@800,500>705,478 G:pj:m:inf:4:4@800,480>610,452 ali! pj!
amrwudd! note:amrwudd=Memakai_tanda_agar_dikenali amrwudd%redband
say:amrwudd fx1:shout@amrwudd
dekat:ali,nabi@800,540 say:nabi:1 cam:710,490,1.8
say:ali
ali@790,530>680,510 dekat:ali,amrwudd@640,505 note:ali=Mengajaknya_kepada_Islam cam:660,480,1.9
say:amrwudd
say:ali
amrwudd%-kuda amrwudd%sword ali%sword duel:ali,amrwudd@640,505
ali%shield fx1:hit@ali ali%wounded duel:ali,amrwudd@640,505
fx1:hit@amrwudd dekat:ali,amrwudd@640,505 amrwudd~
fx1:shout@ali fx1:shout@M nabi! ali! note@800,400=Takbir_terdengar cam:720,480,1.6
ali%-sword ali%-shield pj@530,505 ikrimah@520,535>595,405>420,395 hubairah@725,560>615,400>640,340 dhirar@590,600>605,405>510,375 o:tb:spear@560,480 tb! fx1:dust@590,410 cam:590,420,1.5
-

== 16
tb- ikrimah- hubairah- dhirar- pj- ali- amrwudd- qr@500,300>570,360 o:hr:harta@620,355 naufal@690,418 naufal~ qr! cam:680,430,1.6
say:nabi
-
hr- note@690,350='Amr_bin_'Abdi_Wudd,_atau_Naufal_bin_'Abdillah?
qr- naufal- naufal@560,320>690,412 naufal%kuda naufal~ fx1:dust@690,415 cam:670,400,1.8

== 17
#benteng! di:Benteng_Bani_Haritsah cam:800,430,1.5 G:wn:w:org:14:7@700,300 dekat:aisyah,ummusad@850,300 aisyah! ummusad!
sadmuadz@1250,680>880,540 sadmuadz%armor sadmuadz%spear sadmuadz! cam:840,440,1.6
say:ummusad
say:aisyah
#khandaq naufal- sadmuadz@1050,580>740,450 sadmuadz%armor sadmuadz%spear fx1:arrows@700,345>sadmuadz fx1:hit@sadmuadz sadmuadz%wounded cam:740,440,1.8
hibban@700,340 hibban%bow hibban! fx1:arrows@hibban>sadmuadz
~~ hibban!
hibban- sadmuadz%-spear say:sadmuadz
say:sadmuadz
#nabawi! cam:800,540,1.6 o:kt:kemah@720,500 sadmuadz@720,545 sadmuadz%wounded nabi@1100,600>830,545 dekat:sadmuadz,nabi@760,550

== 18
#benteng! di:Benteng_Fari' cam:800,430,1.5 G:wn:w:org:14:7@680,300 shafiyyah@810,300 hassan@900,300 shafiyyah! hassan! silsilah:shafiyyah
pengintai@1200,620>980,520>640,500 pengintai! cam:800,460,1.4
dekat:shafiyyah,hassan@850,300 note:shafiyyah=Turunlah_dan_bunuh_dia note:hassan=Itu_bukan_keahlianku
hassan@900,300 shafiyyah@800,300>800,445>690,500 shafiyyah%tiang dekat:shafiyyah,pengintai@640,500 fx1:hit@pengintai pengintai~ cam:720,450,1.6
hassan! cam:800,420,1.5

== 19
#benteng! di:Di_dalam_benteng cam:800,400,1.7 G:wn:w:org:12:6@680,305 susun:ibnzubair,umarsalamah@850,315 ibnzubair! silsilah:zubair
#khandaq sadmuadz- zubair@930,530>830,545>690,460 zubair%kuda zubair%sword zubair! fx1:dust@720,480 cam:790,450,1.6
#benteng umarsalamah- zubair@1250,700>880,530 ibnzubair@800,445 cuaca:senja cam:820,470,1.7 dekat:ibnzubair,zubair@820,520 say:ibnzubair
say:zubair cuaca:senja

== 20
#khandaq zubair- nabi@800,545 cam:760,420,1.3 G:QS:q:inf:14:7@440,340>690,345 G:QT:q:cav:4:4@440,360>830,325 fx:arrows@700,345>770,470 fx:arrows@810,440>700,330 QS!
cuaca:senja M!
QS@690,345>680,305 QT@830,325>810,305 nofx cuaca:senja dekat:umar,nabi@800,545 say:umar cam:800,490,1.8
cuaca:senja say:nabi
cuaca:malam umar- QS- QT- M- MB- G:ws:m:org:36:9@800,480>520,620>520,800 nabi@800,545>560,640>520,850 fx1:water@545,770 cam:560,780,1.8
cuaca:malam say:nabi
cuaca:malam big:Zhuhur_·_'Ashar_·_Maghrib_·_'Isya
cuaca:malam ws! nabi!

== 21
cuaca:- ws- cam:800,500,1.7 nabi@800,545 G:M:m:inf:23:8@800,465 M%ragu shb@720,560 say:shb
say:nabi M%-ragu
fx1:glow@nabi say:nabi

== 22
shb- nuaim@1130,340>1050,480>870,545 dekat:nabi,nuaim@810,545 say:nuaim cam:820,500,1.9
say:nabi
#benteng! di:Benteng_Bani_Quraizhah cam:800,460,1.6 G:kz:y:org:20:10@790,300 kab@800,445 nuaim@180,640>740,530 dekat:nuaim,kab@790,490 nuaim!
say:nuaim
qz@830,560 say:nuaim:1 say:qz:2
#perkemahan! di:Perkemahan_Quraisy $KEMAH cam:800,480,1.5 G:qs:q:org:20:60@800,500 qs*bicara abusufyan@800,490 nuaim@240,900>740,500 dekat:nuaim,abusufyan@800,495 say:nuaim
say:nuaim
#perkemahan! di:Perkemahan_Ghathafan $KEMAH cam:800,480,1.5 G:gs:g:org:20:70@800,500 gs*bicara dekat:uyainah,nuaim,haritsauf@800,500 nuaim! note:nuaim=Kalau_mereka_meminta_sandera,_jangan_beri_seorang_pun
#benteng! di:Benteng_Bani_Quraizhah cuaca:malam cam:800,460,1.5 G:kz:y:org:20:10@790,300 kab@800,445 ikrimah@180,640>650,560 ikrimah! note:ikrimah=Bersiaplah_untuk_bertempur
cuaca:malam qz@860,490 say:qz
#perkemahan! di:Perkemahan_musuh cuaca:malam $KEMAH cam:800,480,1.5 G:qs:q:org:12:5@690,560 qs*bicara G:gs:g:org:12:5@910,560 gs*bicara dekat:abusufyan,uyainah@800,490 kata:q@800,465/Quraisy_dan_Ghathafan
#benteng! di:Benteng_Bani_Quraizhah cuaca:malam cam:800,450,1.6 G:kz:y:org:20:10@790,300 kab@760,460 qz@840,470 say:qz
-
~~ #khandaq nabi@800,540 say:nabi cam:800,500,1.7

== 23
#perkemahan! di:Perkemahan_musuh cuaca:malam,angin $KEMAH cam:800,480,1.2 G:qs:q:org:30:80@800,510 qs*kumpul
cuaca:malam,angin $ROBOH qs*chaos fx1:dust@640,420 fx1:dust@1000,420 fx1:dust@820,650
~~ #khandaq! cuaca:malam,angin cam:800,490,1.7 G:M:m:inf:23:8@800,440 nabi@800,540 say:nabi
~~ cuaca:malam,angin $ROBOH qs*chaos qs%ragu fx1:nur@800,400 fx1:dust@820,650
-
cuaca:malam,angin fx1:nur@800,400 card

== 24
#khandaq! cuaca:malam,angin cam:800,490,1.7 G:Q:q:inf:44:11@440,255 G:GH:g:inf:27:9@1130,265 G:hd:m:org:34:58@800,520 hd*kumpul nabi@800,520 nabi!
cuaca:malam,angin say:nabi
cuaca:malam,angin hd! note:hd=Tidak_ada_yang_menjawab,_tiga_kali
cuaca:malam,angin dekat:hudzaifah,nabi@800,520 say:nabi
cuaca:malam,angin hudzaifah@790,510>700,450>560,380 hudzaifah! fx1:glow@hudzaifah cam:660,430,1.7 note:hudzaifah=Seperti_berjalan_di_pemandian_hangat
#perkemahan! di:Perkemahan_musuh cuaca:malam,angin $KEMAH $ROBOH cam:800,500,1.4 G:qs:q:org:26:60@800,510 qs*kumpul abusufyan@800,500 hudzaifah@1300,960>1000,700>880,570 hudzaifah! fx1:dust@620,420
cuaca:malam,angin say:abusufyan
cuaca:malam,angin dekat:hudzaifah,qr@920,585 say:hudzaifah cam:840,530,1.9
cuaca:malam,angin say:abusufyan
cuaca:malam,angin abusufyan@790,500>700,440 abusufyan! fx1:dust@700,450
cuaca:malam,angin hudzaifah%bow hudzaifah! note:hudzaifah=Teringat_pesan_Nabi_ﷺ,_lalu_menahan_diri
#khandaq cuaca:malam,angin hd- nabi@800,530 nabi*sit hudzaifah@440,330>600,400>740,530 cam:780,500,1.9
cuaca:malam,angin dekat:nabi,hudzaifah@800,530 o:kn:cloth@hudzaifah+0,16 fx1:zzz@hudzaifah
cuaca:- kn- say:nabi
-
hudzaifah- cam:800,330,1 Q@440,255>120,-60>-220,-300 GH@1130,265>1500,200>1850,40 Q*flee GH*flee fx1:dust@300,120 fx1:dust@1350,220

== 25
#usai! cam:800,400,1 G:M:m:inf:23:8@800,470 nabi@800,540 card
say:nabi cam:800,480,1.6
~~ #peta! cam:660,640,1.2 nabi@660,440 fx1:path@655,470>560,590>450,600>565,835>598,862 fx1:path@605,870>680,895>735,905 fx1:path@655,430>610,300>560,150 tag:Makkah@560,930 tag:Tha'if@780,940 tag:Tabuk@500,200
#peta! cam:620,670,1.3 fx1:path@655,470>560,590>450,600>565,835>598,862
#usai say:nabi fx1:glow@nabi M!

== 26
#usai! cam:800,500,1.6 big:6_syuhada nabi@720,590 G:hdr:m:org:24:12@720,548 o:g1:grave@560,505 o:g2:grave@624,505 o:g3:grave@688,505 o:g4:grave@752,505 o:g5:grave@816,505 o:g6:grave@880,505
~~ big:8_syahid
hdr- nabi- sadmuadz@600,455 sadmuadz~ anasaus@720,455 anasaus~ absahl@840,455 absahl~ sadmuadz! cam:740,470,2 tag:Bani_'Abdil_Asyhal@720,540
sadmuadz- anasaus- absahl- thufail@650,455 thufail~ tsalabah@790,455 tsalabah~ tag:Bani_Salimah@720,540
thufail- tsalabah- kabzaid@720,455 fx1:arrows@620,330>kabzaid kabzaid~ tag:Bani_an-Najjar@720,540
kabzaid- g1- g2- g3- g4- g5- g6- munabbih@560,300 munabbih~ naufal@690,330 naufal~ amrwudd@820,300 amrwudd~ cam:690,350,1.6
munabbih- naufal- amrwudd- cam:1100,790,1.3 G:M:m:inf:10:5@820,470>1030,620>1050,760 nabi@810,540>1030,650>1000,810 nabi! fx1:path@1050,870>1210,920>1345,935
== 27
~~ #khandaq! cam:800,480,1.6 G:M:m:org:40:70@800,530 M*bicara dekat:nabi,salman@800,530 salman!
~~ #galian! cam:700,560,1.5 G:gl:m:org:24:12@560,530 gl*waver nabi@720,520 nabi%beliung nabi! fx:gali@500,515>620,540 fx1:dust@nabi+0,10
~~ #khandaq! cam:800,480,1.7 G:M:m:org:24:12@800,475 nabi@800,540 o:bj:bejana@890,540 fx1:water@890,525
~~ #perkemahan! di:Perkemahan_musuh cuaca:malam $KEMAH cam:800,480,1.5 G:qs:q:org:20:60@800,500 qs*bicara dekat:abusufyan,nuaim@800,495 nuaim!
~~ #perkemahan! di:Perkemahan_musuh cuaca:malam,angin $KEMAH cam:800,500,1.4 G:qs:q:org:26:60@800,510 qs*kumpul abusufyan@800,500 hudzaifah@920,585 hudzaifah!

`;
