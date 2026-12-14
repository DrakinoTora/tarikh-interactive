/*
NASKAH ADEGAN — PERANG KHAIBAR.  Panduan lengkap penulisannya ada di kepala data/uhud/naskah.js.
Setiap blok "== N" = bagian N di ../kisah-khaibar.md; satu baris = satu butir (urut). "." = tanpa perubahan.
Satu bingkai infanteri ~ 60 orang, kavaleri ~ 20. Pihak y = Yahudi (biru), g = Ghathafan (kuning tua). Pasukan lawan ber-id Q supaya $BF berlaku.
Latar: #utara (Hijaz utara) · #khaibar (medan) · #benteng (benteng dari dekat, beri di:Nama) · #lembah (kemah ar-Raji', beri di:Nama) · #puing (reruntuhan) · #mimpis (mimpi Shafiyyah)
Titik penting #khaibar: Na'im 1010,330 · ash-Sha'b 1150,235 · az-Zubair 890,205 · Ubay 745,400 · an-Nizar 630,325 · al-Qamush 430,500 · al-Wathih 270,400 · as-Sulalim 290,640 ·
  kemah ar-Raji' 1380,660 · jalan dari ash-Shahba' 790,1000 > 900,600
Titik penting #utara: Madinah 700,900 · 'Ishr 716,790 · ash-Shahba' 730,590 · Khaibar 735,470 · ar-Raji' 850,450 · Ghathafan 1230,560 · Fadak 1060,400 · Wadil Qura 500,330 · Taima' 590,90
*/
K('khaibar').makro={
KEMAH:'o:k1:kemah@470,330 o:k2:kemah@620,285 o:k3:kemah@780,265 o:k4:kemah@950,285 o:k5:kemah@1110,335'};
K('khaibar').naskah=String.raw`
== intro
#khaibar cam:720,430,1 cover

== 1
#peta! cam:660,680,1.5 G:M:m:org:30:10@600,880>600,690 nabi@600,850>600,640 nabi! big:Surat_al-Fath
card
~~ card
#nabawi! cam:800,540,1.6 nabi@800,560 G:M:m:org:16:60@800,560 M*kumpul big:Dzulhijjah_–_Muharram
#utara! cam:740,720,1.4 G:M:m:inf:12:4@700,860>718,750 nabi@700,880>718,690 nabi! big:Muharram_7_H
~~ big:±_20_malam
~~ big:7_H_atau_6_H
#khaibar! cam:640,430,1 G:y1:y:org:14:7@1010,400 G:y2:y:org:12:6@745,460 G:y3:y:org:14:7@430,570 G:y4:y:org:10:5@250,470 G:y5:y:org:10:5@1150,300 kinanah@520,600 kinanah! tag:Bani_an-Nadhir@430,625
~~ #utara! cam:740,680,1.4 fx1:path@700,885>716,790>730,590>735,490 tag:±_165_km@820,690 o:km:kurma@800,460 o:km2:kurma@680,455
~~ kinanah! note@640,330=Dari_sini_pasukan_Ahzab_dihimpun
#nabawi! cam:800,560,1.6 siba@740,560 siba! numailah@930,560 numailah! note:numailah=Dalam_riwayat_Ibnu_Hisyam
#utara! cam:740,690,1.5 G:M:m:inf:20:5@712,770 G:KD:m:cav:10:5@722,660 nabi@722,600 tag:1.400_orang@860,770 tag:200_kuda@860,660

== 2
#lembah! di:Jalan_ke_Khaibar cuaca:malam cam:800,520,1.2 G:un:m:cargo:8:8@800,1000>800,520 G:M:m:org:60:20@800,1150>800,690 nabi@800,1040>800,600 M!
cam:700,560,1.8 nabi@860,600 dekat:shb,amir@640,580 amir! say:shb
shb- amir@640,580>640,470 amir! fx1:shout@amir un@800,520>760,500 cam:720,520,1.6
shb@930,580 say:nabi:1 say:shb:2 cam:780,550,1.8
shb- say:nabi amir! cam:740,540,1.8
umar@950,600 say:umar
amir! fx1:glow@amir cam:660,490,2

== 3
#utara! cam:800,620,1.4 G:M:m:inf:12:4@700,860>716,790>730,590>850,450 nabi@700,880>716,810>730,620>850,505 nabi! fx1:path@700,880>716,790>724,690>730,590>850,460
cam:950,480,1.6 M! G:GH:g:inf:12:6@1230,560 fx1:path@1170,540>1040,505>920,470
~~ M! fx1:path@735,470>650,330>570,120 tag:Jalan_ke_Syam_terputus@640,240
GH@1230,560>1060,500 GH! fx1:dust@1100,520
GH%ragu fx1:shout@1240,590 note@1240,570=Suara_dari_kampung_mereka
GH%-ragu GH@1060,500>1240,560 fx1:dust@1130,530 G:yh:y:org:14:7@735,500 cam:930,490,1.4
#lembah! di:ash-Shahba' cam:800,510,1.6 G:M:m:org:40:70@800,510 M*kumpul nabi@800,440 o:sw:gandum=Sawiq@800,520 nabi!

== 4
#khaibar! cuaca:malam cam:1120,500,1.3 G:M:m:inf:23:8@1560,640>1180,580 nabi@1600,640>1180,650 nabi!
cuaca:malam note:nabi=Menunggu_Subuh:_adakah_adzan? cam:1120,520,1.5
cuaca:malam M- G:SH:m:org:72:18@1160,580 nabi@1160,650 SH! cam:1150,590,1.8
cuaca:- SH- G:M:m:inf:23:8@1190,590 nabi@1190,660 G:yh:y:org:18:9@1010,370>940,470 yh*waver o:kr:keranjang@875,490 o:kr2:keranjang@1010,500 o:kr3:keranjang@945,520 yahudi@920,510 yahudi%beliung yh! cam:1020,490,1.6
say:yahudi yahudi%-beliung yahudi@920,510>985,385 yh@940,470>1010,360 yh*flee fx1:dust@960,430
yh- yahudi- say:nabi fx1:shout@nabi M! cam:1130,560,1.6
-

== 5
#khaibar! cam:640,430,1 fx1:path@1010,360>1140,270>900,240>760,420>640,345>450,510>285,420>290,620 M-
cam:1010,420,1.6 G:M:m:inf:23:8@1010,530 nabi@1010,610 G:Q:y:inf:12:6@1010,355 fx1:arrows@1010,345>1010,510 fx1:arrows@960,520>1000,350
#benteng! di:Benteng_Na'im cam:800,430,1.5 yahudi@800,292 mahmud@790,520 o:gl:gilingan@800,290>830,510 mahmud~ fx1:dust@810,530
#lembah! di:Perkemahan cam:800,400,1.7 $KEMAH nabi@780,350 nabi! note:nabi=Sakit_kepala_sebelah
#khaibar! cam:1010,470,1.7 G:M:m:inf:16:8@1010,480 G:Q:y:inf:14:7@1010,480 $BF abubakr@1010,570>1000,490 abubakr%flagm abubakr!
abubakr- umar@1010,570>1000,490 umar%flagm umar! fx1:shout@umar fx1:dust@1040,470
~~ umar- abubakr@930,490 ali@1090,490 abubakr%flagm ali%flagm abubakr! ali! tag:Dua_hari_pertama@930,555 tag:Hari_ketiga@1090,555
-
~~ M! big:10_hari

== 6
#lembah! di:Perkemahan cuaca:senja cam:800,470,1.6 $KEMAH nabi@800,440 nabi%flagm G:M:m:org:50:80@800,450 M*kumpul say:nabi
-
cuaca:malam nabi- M- G:m1:m:org:9:26@600,420 m1*bicara G:m2:m:org:10:26@800,400 m2*bicara G:m3:m:org:9:26@1000,420 m3*bicara G:m4:m:org:8:26@700,560 m4*bicara umar@920,560 cam:800,460,1.5
cuaca:malam say:umar cam:880,520,1.8
cuaca:- m1- m2- m3- m4- G:M:m:org:60:90@800,470 M*kumpul umar@690,500 nabi@800,440 nabi%flagm cam:800,470,1.5
shb@900,500 say:nabi:1 say:shb:2 cam:820,470,1.8
#utara! cam:780,680,1.4 ali@700,890>716,790>730,600 say:ali fx1:path@700,890>716,790>724,690>730,590>850,460
#lembah di:Perkemahan shb- salamah@300,900>640,620 ali@330,900>690,620 dekat:salamah,ali@680,600 salamah! ali! cam:760,520,1.6
salamah- dekat:nabi,ali@800,450 fx1:sparkle@ali ali! cam:800,450,2
nabi%-flagm ali%flagm say:ali
say:nabi
say:nabi ali!

== 7
#benteng! di:Benteng_Marhab cam:800,510,1.5 G:M:m:inf:14:7@800,745 G:Q:y:inf:7:7@800,298 marhab@800,430>800,540 marhab%sword fx1:shout@marhab marhab!
amir@800,690>840,560 amir%shield duel:marhab,amir@800,560 fx1:hit@amir cam:800,540,1.9
amir%sword duel:marhab,amir@800,560 amir~
marhab- amir- shb2@690,650 say:shb2 salamah@860,660 salamah! note:salamah=Keponakan_'Amir cam:780,620,1.7
shb2- M@800,790 nabi@930,640 dekat:salamah,nabi@870,640 fx1:tears@salamah say:nabi
-
salamah- nabi@800,700 marhab@800,540 marhab%sword ali%sword ali@800,700>760,560 duel:ali,marhab@800,540 fx1:hit@marhab marhab~ Q- fx1:glow@800,440 cam:800,540,1.7
ali- marhab- Q- G:Q:y:inf:7:7@800,298 marhab@800,520 marhab%sword ibnmaslamah@800,640 ibnmaslamah%sword ibnmaslamah! tag:Riwayat_lain@800,400
o:ph:pohon@800,590 marhab@920,540 ibnmaslamah@680,600 say:ibnmaslamah
~~ card:Ibnul_Qayyim=*
ph- o:bt:batang@800,600 o:ky:kayu@745,620 o:ky2:kayu@870,615 o:ky3:kayu@820,640 ibnmaslamah@730,570 marhab@870,570 fx1:clash@800,560 fx1:dust@800,620
ibnmaslamah%shield duel:ibnmaslamah,marhab@800,550 marhab%-sword fx1:hit@marhab marhab~
marhab- ibnmaslamah- bt- ky- ky2- ky3- yasir@800,430>800,530 yasir%sword fx1:shout@yasir zubair@720,740>720,610 zubair%sword zubair! yasir!
dekat:ibuzubair,nabi@900,690 say:ibuzubair:1 say:nabi:2 cam:840,610,1.7
duel:zubair,yasir@800,540 fx1:hit@yasir yasir~ zubair! cam:800,560,1.8

== 8
#lembah! di:Perkemahan cam:800,470,1.8 $KEMAH nabi@800,440 shb@720,470 orang@950,580 orang! say:nabi
-
#khaibar! cam:960,480,1.8 G:M:m:inf:16:8@960,480 G:Q:y:inf:16:8@960,480 $BF orang@960,480 orang%sword orang! M%ragu fx1:dust@990,470
nofx M%-ragu M@960,400 M*line Q- orang@960,520 orang%-sword orang%arrows orang~ orang! cam:960,490,1.9
#lembah di:Perkemahan shb@540,700>760,470 orang- shb2@730,500 say:shb
shb2- penyeru@900,470 say:nabi penyeru!

== 9
#khaibar! cam:800,480,1.6 penggembala@820,500 penggembala! G:kb:x:org:16:8@745,520 kb*waver lbl:Kambing@745,560
G:Q:y:inf:10:5@890,260>900,400 yahudi@870,460 dekat:penggembala,yahudi@850,490 say:yahudi Q!
#lembah! di:Perkemahan cam:800,480,1.7 $KEMAH nabi@800,440 G:kb:x:org:16:8@400,800>590,580 kb*waver lbl:Kambing@590,620 penggembala@430,780>758,462 say:penggembala
say:nabi
say:penggembala:1 say:nabi:2
penggembala! say:penggembala fx1:glow@penggembala
say:nabi kb@590,580>490,840 kb*flee lbl- penggembala@758,462>580,640 fx1:stones@580,640>500,780 cam:660,580,1.4
#khaibar! cam:1010,470,1.8 G:M:m:inf:16:8@1010,470 G:Q:y:inf:14:7@1010,470 $BF penggembala@1010,470 penggembala%sword penggembala~ penggembala!
#lembah di:Perkemahan kb- penggembala@800,540 penggembala~ nabi@800,440 fx1:glow@770,520 fx1:glow@830,520 say:nabi cam:800,480,1.9
penggembala! fx1:sparkle@penggembala cam:800,510,2
~~ penggembala- shb@1000,560 say:shb:1 say:nabi:2 cam:860,480,1.9
~~ penggembala! say:nabi fx1:glow@penggembala

== 10
#nabawi! cam:800,560,1.7 badui@790,170>840,570 dekat:nabi,badui@800,570 badui!
#lembah! di:Perkemahan cam:800,480,1.7 $KEMAH nabi@800,440 o:hr:harta@910,500 badui@660,560>758,465 fx1:coins@hr>badui say:badui
say:badui
say:nabi
#khaibar! cam:1010,470,1.7 G:M:m:inf:16:8@1010,480 G:Q:y:inf:14:7@1010,480 $BF badui@1010,560 fx1:panah@1010,330>badui badui~ badui!
#lembah di:Perkemahan hr- badui@800,540 badui~ o:kf:cloth@800,540 G:sh:m:org:30:10@800,420 nabi@800,480 say:nabi cam:800,480,1.8
~~ say:nabi
-

== 11
#khaibar! cam:1010,430,1.5 G:Q:y:inf:10:5@1010,335 G:M:m:inf:23:8@1010,380 M*kepung M!
#lembah! di:Perkemahan cuaca:senja cam:800,500,1.5 $KEMAH o:p1:periuk@580,500 o:p2:periuk@700,580 o:p3:periuk@910,580 o:p4:periuk@1030,500 G:g1:m:org:6:34@580,500 g1*kumpul G:g2:m:org:6:34@700,580 g2*kumpul G:g3:m:org:6:34@910,580 g3*kumpul G:g4:m:org:6:34@1030,500 g4*kumpul nabi@800,430 shb@700,500 say:nabi:1 say:shb:2
say:nabi p1%fallen p2%fallen p3%fallen p4%fallen
say:shb:1 say:nabi:2 cam:770,480,1.8
cuaca:senja shb- penyeru@800,540 fx1:shout@penyeru say:penyeru cam:800,500,1.5
~~ card:Sebab_larangannya=*
cuaca:- penyeru- big:Daging_kuda:_boleh
card

== 12
#lembah! di:Perkemahan cam:800,480,1.7 $KEMAH nabi@800,440 aslam@758,465 G:as:m:org:8:4@690,510 say:aslam
say:nabi
#khaibar! cam:1140,290,1.8 G:M:m:inf:14:7@1150,350 M! nabi@1150,400 o:gd:gandum@1085,290 o:gd2:gandum@1215,290 o:km:kurma@1120,310 o:km2:kurma@1180,310 fx1:glow@1150,235
~~ hubab@1150,410 hubab%flagm hubab! nabi- big:3_hari

== 13
#benteng! di:Benteng_yang_dikepung cuaca:senja cam:800,540,1.3 G:kb:x:org:14:7@1150,700>860,510 kb*waver yahudi@1190,720>910,530 tag:Kambing@860,550 G:M:m:org:30:15@560,850 nabi@560,770 kb!
cuaca:senja abuyasar@650,780 abuyasar! say:nabi cam:680,680,1.5
cuaca:senja abuyasar@650,780>820,540 say:nabi kb@860,510>810,440 kb#8 yahudi@910,530>820,430 fx1:path@640,760>830,550
cuaca:senja yahudi- kb- G:k2:x:org:2:2@830,560>630,770 abuyasar@820,540>640,760 dekat:abuyasar,nabi@600,770 abuyasar! cam:660,690,1.6
#nabawi! cam:800,560,1.8 abuyasar@800,560 G:pd:m:org:14:56@800,560 pd*kumpul fx1:tears@abuyasar abuyasar!

== 14
#benteng! di:Benteng_Khaibar cam:800,470,1.7 o:kt:kantong@800,300>838,572 ibnmughaffal@740,640>800,560 say:ibnmughaffal
nabi@930,540 nabi! ibnmughaffal! cam:850,550,2
~~ di:Benteng card:Hukumnya=*

== 15
#khaibar! cam:940,280,1.7 G:Q:y:inf:12:6@1150,235>890,215 G:M:m:inf:23:8@890,230 M*kepung nabi@890,400 tag:3_hari@890,120
yahudi@890,230>985,350 nabi@1010,380 dekat:nabi,yahudi@1010,380 o:sl:saluran@790,290 fx1:water@790,290 tag:Saluran_air@770,335 cam:900,310,1.8
Q- M- sl- yahudi- nabi@780,570 hubab@690,480 hubab%sword yahudi@640,480 duel:hubab,yahudi@680,480 yahudi2@870,480 abudujanah%sword abudujanah@830,480 duel:abudujanah,yahudi2@840,480 G:M:m:inf:14:14@760,540 G:Q:y:inf:6:6@745,395 cam:755,460,1.8
hubab- abudujanah- yahudi- yahudi2- M- Q- G:Q:y:bow:7:7@630,325 G:M:m:inf:14:7@630,480 nabi@630,425 fx1:arrows@630,315>nabi nabi! cam:630,390,1.8
-

== 16
#khaibar! cam:320,520,1.3 G:y4:y:org:12:6@270,400 G:y5:y:org:12:6@290,640 G:M:m:inf:14:7@275,430 M*kepung G:M2:m:inf:12:6@300,675 M2*kepung nabi@470,600 nabi! 
~~ o:mj:manjaniq@430,480 mj! big:14_hari
yahudi@290,440>420,560 dekat:yahudi,nabi@450,580 note:yahudi=Minta_diusir,_asal_nyawa_dijaga cam:400,540,1.7
M- M2- o:hr:harta=Ditinggal@360,570 G:un:y:cargo:3:3@545,550 tag:Boleh_dibawa@530,590 nabi! cam:430,540,1.8
un- o:nk:news@450,625 nk! note:nabi=Tidak_boleh_menyembunyikan_apa_pun
~~ card:Ibnul_Qayyim=*

== 17
#puing! cam:800,560,1.5 yahudi@1000,900>860,610 yahudi2@960,920>760,620 o:kt:kantong@980,910>810,590 kt!
#lembah! di:Khaibar cam:800,480,1.8 nabi@760,470 paman@860,480 dekat:nabi,paman@800,470 say:nabi:1 say:paman:2
say:nabi
zubair@920,480 dekat:zubair,paman@890,500 nabi@740,470 note:paman=Huyay_pernah_berputar-putar_di_sebuah_reruntuhan
#puing! cam:800,540,1.8 shb@800,900>760,580 G:cr:m:org:6:3@900,580 o:kt:kantong@810,560 fx1:sparkle@810,550 o:klg:kalung@860,600 shb!
#khaibar! cam:430,570,1.8 kinanah@410,600 kinanah%tali yahudi@480,600 yahudi%tali kinanah! G:jg:m:org:8:8@440,650
-

== 18
#khaibar! cam:520,600,1.6 nabi@520,640 yahudi@430,620 G:yh:y:org:10:5@370,590 dekat:nabi,yahudi@480,630 say:yahudi
yh- yahudi@400,640 nabi@640,640 o:g1:kurma@450,600 o:g2:kurma@480,615 o:g3:kurma@580,600 o:g4:kurma@610,615 tag:½_penggarap@455,560 tag:½_muslimin@605,560 cam:520,610,1.9
-
say:nabi yahudi!
#khaibar! cam:540,740,1.8 ibnrawahah@790,1000>580,740 ibnrawahah! o:g1:kurma@470,740 o:g2:kurma@500,760 o:g3:kurma@440,765 yahudi@420,700 G:yh:y:org:6:3@380,730
~~ ibnrawahah! note:ibnrawahah=Memberi_mereka_pilihan_atas_taksirannya tag:20.000_wasaq@470,800
yahudi@420,700>530,735 fx1:coins@530,735>ibnrawahah say:ibnrawahah
say:ibnrawahah
say:yahudi
~~ card:Hukumnya=*

== 19
#utara! cam:900,440,1.7 nabi@735,500 fadak@1060,415>790,490 fadak! o:nk:news@740,470>1050,395
fadak@790,490 muhayyishah@780,500>1050,430 muhayyishah! fx1:path@770,480>850,450>1040,405
muhayyishah- nk- fadak- nabi@1060,430 fx1:glow@1060,395 tag:Tanpa_pertempuran@1060,345 nabi! cam:1040,430,2
#nabawi! cam:800,560,1.7 nabi@800,560 o:km:kurma@640,540 tag:Nafkah_setahun@620,580 o:hr:harta@920,540 G:M:m:org:10:5@930,640 fx1:coins@hr>930,640 tag:Keperluan_muslimin@930,690

== 20
#khaibar! cam:660,430,1 fx1:glow@950,300 fx1:glow@330,520 tag:Separuh:_kaum_muslimin@960,470 tag:Separuh:_keperluan_umum_dan_tamu@330,740
cam:890,310,1.4 tag:asy-Syiqq@690,460 tag:an-Nathah@1020,440 big:18_bagian_besar
~~ tag:36_bagian_besar@660,240 tag:1.800_saham:_muslimin@960,600 tag:1.800_saham:_keperluan_umum@330,740 cam:660,430,1
#lembah! di:Khaibar cam:800,490,1.8 G:kd:m:cav:1:1@640,440 G:jl:m:inf:1:1@980,440 o:b1:gandum@570,530 o:b2:gandum@640,530 o:b3:gandum@710,530 o:b4:gandum@980,530 tag:Penunggang_kuda:_3@640,590 tag:Pejalan_kaki:_1@980,590
#utara! cam:720,690,1.4 jabir@700,910 jabir! fx1:coins@735,480>jabir note:jabir=Peserta_Hudaibiyah,_tidak_ikut_ke_Khaibar
~~ card:Janji_Allah=*
-
#nabawi! cam:800,540,1.8 aisyah@790,500 o:km:kurma@800,600 o:km2:kurma@850,615 o:km3:kurma@750,615 say:aisyah
~~ ibnumar@920,560 say:ibnumar
#lembah! di:Khaibar cam:800,480,1.7 nabi@800,440 G:wn:w:org:8:4@650,570 G:bd:m:org:8:4@950,570 fx1:coins@nabi>650,570 fx1:coins@nabi>950,570 tag:Wanita@650,620 tag:Budak@950,620

== 21
#nabawi! cam:800,560,1.7 nabi@800,560 G:wn:w:org:8:4@790,170>700,640 gadis@790,170>740,610 say:nabi gadis!
#lembah! di:Jalan_ke_Khaibar cam:800,500,1.8 G:M:m:org:20:10@800,680 G:un:m:cargo:1:1@300,540>800,540 dekat:nabi,gadis@800,480 gadis!
un@950,560 nabi@690,470 o:tr:tirai@860,470 gadis@860,490 M- note:nabi=Mengajarinya_dengan_lembut
tr- un- dekat:nabi,gadis@790,480 o:kl:kalung@790,535 fx1:sparkle@790,525 gadis! cam:790,490,2
#madinah! cam:960,600,1.8 o:kb:grave@960,600 o:kl:kalung@960,580 kl!

== 22
#khaibar! cam:430,560,1.7 shafiyyah@430,590 shafiyyah! silsilah:shafiyyah
#mimpis! cam:800,480,1 shafiyyah@800,640 o:bl:bulan@1150,60>800,560 fx1:sparkle@800,560
#rumah! di:Rumah_Kinanah cam:800,520,1.8 dekat:kinanah,shafiyyah@800,530 kinanah! say:kinanah
#lembah! di:Khaibar cam:800,490,1.7 G:tw:y:org:12:6@620,560 shafiyyah@660,540 dihyah@760,540 dekat:dihyah,shafiyyah@760,540 dihyah! nabi@950,450
shb@880,470 say:shb shb! cam:840,490,1.8
shb- dihyah@720,600 dihyah! tawanan@640,570>670,610 shafiyyah@880,500 nabi!
dihyah- tawanan- tw- dekat:nabi,shafiyyah@830,490 fx1:sparkle@830,470 shafiyyah! cam:830,490,2
shafiyyah! note:shafiyyah=Bekas_tamparan_karena_mimpi_bulan
say:shafiyyah
#lembah! di:Saddush_Shahba' cuaca:malam cam:800,400,1.8 o:k3:kemah@800,330 dekat:nabi,shafiyyah@800,410 G:M:m:org:24:12@800,700 M*sit
cuaca:- nabi@800,410 shafiyyah@760,350 M- G:M:m:org:30:90@800,560 M*kumpul o:hm:hamparan@800,560 o:km:kurma=Kurma@755,550 o:hd:hidangan=Keju,_samin@848,550 cam:800,480,1.7
hm- km- hd- shafiyyah- o:tr:tirai=Shafiyyah@800,440 tr! nabi@900,450 M@800,610 M*bicara cam:800,450,1.8
tr- k3- M- G:un:m:cargo:1:1@862,492 dekat:nabi,shafiyyah@800,490 nabi! shafiyyah! cam:820,480,2
~~ shafiyyah! note:shafiyyah=Enggan_menginjak_paha_beliau
cuaca:malam un- nabi- shafiyyah- o:k3:kemah@800,430 abuayyub@640,480>700,520>800,540>900,480 abuayyub%sword abuayyub! fx1:path@690,470>760,530>870,520>900,450 cam:800,470,1.8
cuaca:- nabi@810,500 dekat:nabi,abuayyub@840,510 say:nabi

== 23
#utara! cam:480,680,1.2 o:kp:kapal@130,1150>30,800 jafar@120,790>450,620>700,490 jafar! fx1:path@110,790>450,620>690,490
abumusa@110,800>440,640 G:ya:m:org:18:6@110,820>400,690 abumusa! ya! cam:400,700,1.5
#lembah! di:Khaibar cam:800,480,2 jafar@300,640>840,480 dekat:nabi,jafar@800,480 say:nabi
-
abumusa@640,540 G:kp:m:org:24:8@640,600 o:hr:harta@940,480 fx1:coins@hr>640,590 jafar@720,480 nabi@850,470 nabi! cam:790,510,1.7

== 24
#rumah! di:Rumah_Hafshah cam:800,510,1.8 hafshah@680,470 umar@800,690>760,520 asma@870,520 umar! say:umar
say:asma
asma! o:hd:hidangan@930,570 cam:870,530,2
#nabawi! cam:800,560,1.8 nabi@780,560 asma@790,170>850,570 dekat:nabi,asma@810,560 say:nabi
-
#rumah! di:Rumah_Asma' cam:800,530,1.7 asma@800,450 abumusa@800,900>760,560 G:kp:m:org:20:10@800,950>800,620 fx1:sparkle@800,540 abumusa! asma!

== 25
#nabawi! cuaca:malam cam:800,600,1.6 G:sh:m:org:30:15@800,600 siba@800,670 abuhurairah@790,170>700,555 abuhurairah! siba!
#utara! cam:740,680,1.4 abuhurairah@700,890>716,790>730,590>735,485 abuhurairah! fx1:path@700,890>716,790>724,690>730,590>735,485
#lembah! di:Khaibar cam:800,490,1.8 abuhurairah@800,520 G:M:m:org:24:60@800,510 M*kumpul fx1:coins@700,470>abuhurairah fx1:coins@900,470>abuhurairah abuhurairah!

== 26
#lembah! di:Khaibar cam:800,490,1.8 nabi@800,440 bisyr@900,470 shb@700,480 o:pg:panggang@420,700>800,520 pg!
nabi- bisyr- shb- zainab@800,460 zainab! note:zainab=Bagian_mana_yang_paling_beliau_sukai?
o:rc:kantong=Racun@880,520 fx1:dustthrow@870,500>815,515 zainab! cam:810,500,2
zainab- rc- nabi@800,440 bisyr@900,470 shb@700,480 say:nabi cam:800,480,1.8
bisyr! cam:850,490,2
shb- zainab@700,480 say:nabi:1 say:zainab:2 cam:800,480,1.8
shb@900,520 bisyr@960,460 say:shb:1 say:nabi:2
zainab- shb- bisyr- pg- G:yh:y:org:12:6@650,560 yahudi@720,520>758,465 note:yahudi=Mengaku_memberi_racun nabi!
~~ yahudi! note:yahudi=Dua_kali_ditanya,_dua_kali_berdusta
yh- yahudi- bisyr@800,540 bisyr~ bisyr! cam:800,490,2
bisyr- zainab@800,540 zainab%tali G:jg:m:org:6:6@800,600 nabi-
~~ zainab%-tali jg- zainab! card:Az-Zuhri=*
zainab- jg- nabi@790,470 shb@830,470 dekat:nabi,shb@800,470 note:shb=Membekam
#nabawi! cam:800,540,1.9 nabi@790,500 nabi! note:nabi=Masih_terasa_sampai_akhir_hayat
~~ card:Az-Zuhri

== 27
#utara! cam:640,440,1.6 G:M:m:inf:12:4@735,480>640,420>540,360 nabi@735,500>650,440>590,400 nabi! G:yh:y:org:12:6@480,300
#lembah! di:Wadil_Qura cam:800,490,1.7 nabi@690,460 G:un:m:cargo:1:1@900,460 midam@880,520 fx1:panah@1200,280>midam midam~
shb2@760,580 G:M:m:org:10:5@720,630 say:shb2
o:sl:cloth@960,530 fx1:fire@960,525 say:nabi
sl- un- midam- shb2- M- shb@560,600>790,480 o:sd:sandal@830,490 say:nabi
sd- shb- cam:800,500,1.6 G:M:m:inf:10:10@800,640 G:Q:y:inf:7:7@800,370 shb@780,500 shb%sword yahudi@830,500 yahudi%sword duel:shb,yahudi@800,500 yahudi~ nabi@800,580
~~ duel:shb,yahudi@800,500 nabi! note@1020,640=Mengajak_sisanya_kepada_Islam
#utara cam:520,340,1.9 M- yh- nabi@580,380 G:yh:y:org:12:6@500,370 yh*waver
~~ big:4_hari
cam:560,220,1.6 G:ty:y:org:8:4@590,110 fx1:coins@590,110>570,360 tag:Jizyah@640,230
~~ #utara! cam:660,360,1.1 umar@700,880 umar! G:yk:y:org:12:6@735,470>900,130 G:yf:y:org:8:4@1060,400>1010,110 G:yt:y:org:8:4@590,90 G:yw:y:org:8:4@500,330 tag:Tetap_tinggal@590,150 tag:Tetap_tinggal@500,390
#lembah! di:Khaibar cam:800,490,1.8 o:bi:bier@800,540 o:kl:kalung=Manik-manik@900,560 G:sh:m:org:20:10@800,610 nabi@640,450 nabi!

== 28
#lembah! di:Khaibar cam:800,490,1.8 hajjaj@850,500 dekat:nabi,hajjaj@800,480 hajjaj!
note:hajjaj=Minta_izin_mengambil_harta_di_Makkah fx1:glow@nabi
#makkah! cam:800,600,1.5 hajjaj@800,0>800,600 G:kab:q:org:30:56@800,600 kab*kumpul say:hajjaj
kab*bicara fx1:shout@800,560 G:ms:m:org:8:4@560,780 fx1:tears@560,770 cam:740,640,1.4
kab*kumpul ms- o:hr:harta@800,665 fx1:coins@690,600>hr fx1:coins@910,600>hr hajjaj! cam:800,620,1.8
#makkah! cam:800,660,1.8 abbas@760,700 budak@830,690 abbas! fx1:tears@abbas fx1:path@850,680>980,600
hajjaj@1000,580 budak@830,690>960,590 dekat:budak,hajjaj@980,590 abbas@800,690 say:hajjaj cam:890,640,1.8
budak- hajjaj@840,690 dekat:hajjaj,abbas@820,690 say:hajjaj cam:820,680,2
hajjaj- abbas@820,690>935,555 abbas! fx1:sparkle@abbas fx1:path@930,520>925,450>880,400>800,382>720,400>675,450>675,525>720,580>800,600>880,585 cam:800,520,1.6
G:kab:q:org:14:7@690,690 qr@740,650 abbas@860,630 say:qr:1 say:abbas:2 cam:800,630,1.8
qr- kab*flee fx1:tears@690,670 G:ms:m:org:14:7@940,720 fx1:sparkle@940,710 cam:810,660,1.6
~~ #makkah! cam:800,600,1.6 G:kab:q:org:30:56@800,600 kab*bicara qr@760,590 o:hr:harta@800,650 fx1:coins@760,600>hr fx1:coins@840,610>hr

== 29
#lembah! di:Perjalanan_pulang cuaca:malam cam:800,500,1.6 nabi@720,470 bilal@920,480 bilal! G:un:m:cargo:1:1@985,460 G:M:m:org:40:20@790,600 M*sit fx1:zzz@M
cuaca:- fx1:zzz@bilal bilal@950,480 fx1:glow@1250,300 cam:850,500,1.7
dekat:nabi,bilal@860,480 say:nabi:1 say:bilal:2
bilal@900,450 un- nabi@800,650 M@790,600>800,580 M*line fx1:water@620,480 cam:800,560,1.7
-
~~ nabi! note:nabi=Sunnah_Subuh_ikut_diqadha
say:nabi
nabi@800,470 M@800,620 fx1:shout@M say:nabi
-
M- abumusa@850,490 dekat:nabi,abumusa@800,480 say:nabi cam:800,480,2
#utara! cam:740,700,1.4 G:M:m:inf:12:4@735,480>730,590>718,740 nabi@735,500>730,620>708,860 nabi! big:Akhir_Shafar

== 30
#khaibar! cam:1150,480,1.5 o:q1:grave@1040,590 o:q2:grave@1090,605 o:q3:grave@1140,590 o:q4:grave@1190,605 o:q5:grave@1065,640 o:q6:grave@1115,650 o:q7:grave@1165,645 big:±_20_syahid
~~ big:15_atau_20_syahid
q1- q2- q3- q4- q5- q6- q7- cam:1080,480,1.7 amir@960,470 amir~ mahmud@1060,500 mahmud~ bisyr@1170,470 bisyr~ penggembala@1110,560 penggembala~ amir! mahmud! bisyr! tag:Penggembala@1110,580
#khaibar! cam:640,480,1.2 G:y1:y:org:16:8@960,460 y1*waver G:y2:y:org:14:7@560,640 y2*waver G:y3:y:org:12:6@330,540 y3*waver o:g1:kurma@620,650 o:g2:kurma@1030,470
~~ #khaibar! cam:560,660,1.8 absahl@560,680 absahl~ absahl! G:yh:y:org:8:4@430,620 nabi@700,760 fx1:coins@nabi>absahl note:nabi=Membayar_diyatnya_sendiri
#khaibar! cuaca:malam cam:560,660,1.8 ibnumar@560,680 yahudi@420,600>530,660 yahudi2@440,720>530,700 ibnumar%wounded fx1:hit@ibnumar ibnumar!
cuaca:- #khaibar! cam:900,430,1.1 G:un:y:cargo:8:4@900,420>1200,570>1340,540>1375,300 G:yh:y:org:24:8@820,520>1200,600>1340,570>1365,400 fx1:dust@1340,500 card:Rasulullah_ﷺ
~~ cuaca:- umar@900,700 umar! G:un:y:cargo:4:4@1080,640 fx1:coins@umar>un
`;
