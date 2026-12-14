/*
NASKAH ADEGAN — PERANG DZATUR RIQA'.  Panduan lengkap penulisannya ada di kepala data/uhud/naskah.js.
Setiap blok "== N" = bagian N di ../kisah-dzatur-riqa.md; satu baris = satu butir (urut). "." = tanpa perubahan.
Satu bingkai infanteri ~ 25 orang. Pihak g = Ghathafan dan Muharib. Tidak ada pertempuran di kisah ini.
Latar: #najd (Madinah–Najd) · #riqa (medan, gunung belang di utara) · #samur (lembah berpohon duri) · #lembah · #madinah · #nabawi
Titik #najd: Madinah 420,600 · Shirar 520,585 · Nakhl 1010,470 · Gunung Dzatur Riqa' 1098,346 · Ghathafan 1400,400
Titik #riqa: muslimin 640,560 · Ghathafan 1010,530 · gunung belang 830,100. Kiblat ke selatan: imam di selatan, makmum di utaranya.
Unta = satu bingkai cargo. Burung tidak digambar, diwakili sarang (o:…:sarang).
*/
K('dzatur-riqa').naskah=String.raw`
== intro
#riqa! cam:800,400,1 G:M:m:inf:16:8@600,560 nabi@600,660 G:GH:g:inf:20:10@1060,530 cover

== 1
#madinah! cam:800,520,1.3 nabi@800,560 nabi! G:sh:m:org:20:10@800,660 tag:±_3_bulan@800,480
#najd! cam:860,500,1.1 nabi@430,580>520,562>650,548>720,525 G:M:m:inf:8:4@420,620>520,600>640,590>700,575 nabi! G:GT:g:inf:16:8@1400,395 tag:Bani_Muharib@1330,340 tag:Bani_Tsa'labah@1480,340 fx1:path@520,570>790,510>1010,455>1300,385
#nabawi! cam:800,540,1.8 abudzar@700,560 utsman@900,560 abudzar! utsman! tag:atau@800,562
#madinah! cam:1120,560,1.5 nabi@1200,560 G:M:m:inf:16:8@1020,560 M! tag:400_orang@1020,480 tag:atau_700@1020,655
#najd! cam:900,490,1.4 nabi@720,525>790,505>900,470>1010,450 G:M:m:inf:8:4@690,575>790,545>900,520>985,520 nabi! fx1:dust@930,520
~~ big:2_hari
~~ #lembah! di:Menuju_Nakhl cam:800,520,1.8 G:un:m:cargo:1:1@820,480 G:en:m:org:6:6@800,560 un! en! tag:6_orang,_satu_unta@800,610

== 2
#riqa! cam:800,560,2.2 o:pb:perban@730,560 o:tm:tambal@880,580 pb! tm!
#riqa! cam:800,570,1.7 abumusa@800,520 G:M:m:org:24:12@800,610 o:pb:perban@660,540 o:pb2:perban@940,540 abumusa! M! pb! pb2!
~~ abumusa! say:abumusa pb! pb2!
#riqa! cam:800,560,1.6 o:t1:tambal@640,560 o:t2:tambal@730,580 o:ph:pohon=Dzatur_Riqa'@960,560 t1! t2! ph! tag:atau@845,570
#riqa! cam:830,170,1.2 tag:merah@470,235 tag:hitam@592,240 tag:putih@725,240

== 3
#najd! cam:800,500,1.1 nabi@1010,450 big:Tahun_4_H,_sebelum_Khandaq
#najd! cam:700,520,1.3 nabi@430,580>520,562>650,548 G:M:m:inf:8:4@420,620>510,602>620,592 big:10_Muharram_5_H
#najd! cam:800,500,1.1 nabi@1010,450 big:Setelah_Khaibar
#khaibar! cam:1120,600,1.5 nabi@1200,560 G:M:m:inf:12:4@1130,470 abumusa@900,960>960,760>1050,640 jafar@860,980>920,780>970,650 abumusa! jafar! fx1:dust@960,760
#riqa! cam:800,540,1.6 nabi@700,690 G:M:m:org:24:12@700,600 abuhurairah@960,560 say:abuhurairah
abuhurairah- ibnumar@960,560 ibnumar! note:ibnumar=Pertama_kali_ikut_perang:_Khandaq
card:Ibnu_Katsir=*
~~ card:Ibnul_Qayyim=*
~~ #khandaq! cuaca:senja cam:800,470,1.5 G:Q:q:inf:30:10@440,255 G:M:m:inf:18:9@800,460 nabi@800,540 nabi! note:nabi='Ashar_tertunda_sampai_matahari_terbenam
~~ #jalanfath! cam:860,700,1.6 G:M:m:org:14:7@830,790 nabi@830,735 nabi! tag:'Usfan:_shalat_khauf_pertama@850,850
-
~~ abuhurairah@960,560 abumusa@600,470 ibnumar- abuhurairah! abumusa! card:Al-'Umari=*

== 4
#riqa! cam:820,520,1.1 nabi@200,620>520,640 G:M:m:inf:16:8@140,570>520,550 G:GH:g:inf:24:12@1700,480>1200,520 GH! nabi! fx1:dust@420,600 fx1:dust@1330,540
M@520,550>640,560 nabi@520,640>640,660 GH@1200,520>1030,530 cam:820,540,1.4
M%ragu GH%ragu M! GH!
M- G:A:m:org:12:6@600,590 G:B:m:inf:8:2@790,560 nabi@600,680 nabi! cam:800,570,1.5
A! nabi! tag:2_rakaat@600,525
G:A:m:inf:8:2@600,590>790,560 G:B:m:org:12:6@790,560>600,590 B! nabi! tag:2_rakaat@600,525
A! B! nabi! tag:4_rakaat@600,755 tag:2_rakaat@600,525 tag:2_rakaat@790,475
-

== 5
#samur! cam:800,520,1.3 nabi@1250,290>1000,420>800,560 G:sh:m:org:36:12@1300,230>1050,400>800,500 nabi! fx1:dust@1000,420
sh- G:s1:m:org:6:3@800,500>568,525 G:s2:m:org:6:3@820,500>1110,475 G:s3:m:org:6:3@830,520>1185,670 G:s4:m:org:6:3@800,530>775,835 G:s5:m:org:6:3@780,520>595,795 G:s6:m:org:6:3@770,500>340,635
o:ph:pohon@800,440 shb@870,540 ph! shb! note:shb=Yang_ini_untuk_Nabi_ﷺ cam:800,520,1.6
shb- nabi@800,475 o:pd:sword@862,425 pd! fx1:zzz@nabi cam:800,480,2
fx1:zzz@568,510 fx1:zzz@1110,460 fx1:zzz@1185,655 fx1:zzz@775,820 fx1:zzz@595,780 cam:800,520,1.5
ghaurats@1330,230>1150,350>960,500 ghaurats! cam:880,460,1.6
#lembah! di:Perkampungan_Ghathafan_dan_Muharib cam:800,500,1.7 o:k1:kemah@620,380 o:k2:kemah@980,380 ghaurats@800,500 G:kg:g:org:26:80@800,500 kg*kumpul say:ghaurats
ghaurats@860,500 kg@860,500 gtf@560,520 say:gtf:1 say:ghaurats:2
#samur ghaurats@960,500>880,450 pd- ghaurats%sword ghaurats! cam:820,470,2
dekat:nabi,ghaurats@800,490 nabi! ghaurats%sword
say:ghaurats fx1:shout@ghaurats
say:nabi nabi! fx1:glow@nabi
say:ghaurats:1 say:nabi:2
ghaurats%-sword o:pd:sword@800,570 ghaurats! pd!
pd- nabi%sword nabi! fx1:dust@ghaurats+0,40
say:nabi
say:ghaurats
say:nabi
say:ghaurats
nabi%-sword ghaurats@930,540 nabi@800,490 ghaurats! cam:840,500,1.8
s1- s2- s3- s4- s5- s6- G:sh:m:org:36:84@800,500 sh*kumpul dekat:nabi,ghaurats@800,500 nabi! ph- o:ph:pohon@800,395 cam:800,490,1.6
-
#lembah di:Perkampungan_Ghathafan_dan_Muharib gtf- kg@800,500 ghaurats@800,900>800,500 say:ghaurats cam:800,500,1.7
#samur card cam:800,500,1.4
#benteng! di:Benteng_Bani_an-Nadhir cam:800,450,1.5 amrjihasy@800,300 amrjihasy! nabi@700,450 G:sh:m:org:5:5@640,540 tag:Riwayat_lain@960,480

== 6
#riqa! di:Perkampungan_musyrik cam:800,540,1.7 o:k1:kemah@700,500 o:k2:kemah@900,490 istrimsy@800,590 istrimsy! G:M:m:org:6:3@690,620
istrimsy- M- suami@1250,480>820,560 suami! note:suami=Sumpah:_tidak_berhenti_sebelum_menumpahkan_darah_sahabat_Muhammad
#lembah! di:Jejak_rombongan cam:800,480,1.2 suami@850,-80>810,330 suami! fx1:path@810,380>790,520>800,700 G:M:m:org:24:8@810,790 nabi@800,720
#lembah! di:Tempat_singgah cuaca:malam cam:800,600,1.6 nabi@800,600 G:sh:m:org:34:74@800,600 sh*kumpul say:nabi
ammar@720,590 abbad@880,590 ammar! abbad! tag:Muhajirin@690,520 tag:Anshar@910,520
ammar@720,590>760,330 abbad@880,590>850,330 ammar! abbad! fx1:path@780,520>790,390 tag:Mulut_celah@800,250 cam:800,450,1.4
dekat:abbad,ammar@800,340 say:abbad note:ammar=Memilih_tidur_lebih_dulu cam:800,380,1.9
ammar@720,380 fx:zzz@720,360 abbad@850,340 abbad!
sh- nabi- suami@900,-160>940,120 suami! tag:Laki-laki_musyrik@1060,110 cam:840,260,1.5
suami%bow fx1:panah@suami>abbad fx1:hit@abbad abbad%wounded abbad!
fx1:panah@suami>abbad fx1:hit@abbad abbad! tag:Panah_kedua@1040,110
fx1:panah@suami>abbad fx1:hit@abbad abbad! tag:Panah_ketiga@1040,110
nofx dekat:ammar,abbad@800,360 say:abbad cam:830,290,1.7
suami@940,120>1010,-200 suami! fx1:dust@960,60 cam:860,220,1.4
suami- say:ammar cam:800,360,2
say:abbad
say:abbad fx1:glow@abbad
-

== 7
#samur! cam:800,520,1.8 nabi@700,500 G:sh:m:org:16:8@800,620 teman@1080,440>850,510 o:sr:sarang@teman+0,36 teman! sr!
sr! fx1:tears@sr fx1:dust@sr
sh! o:q:question@800,580 o:q2:question@730,600
q- q2- say:nabi nabi!

== 8
#riqa! cam:800,560,1.7 jabir@760,540 G:un:m:cargo:1:1@840,590 jabir! un! G:M:m:inf:16:8@480,560
#lembah! di:Perjalanan_pulang cam:800,560,1.1 G:M:m:org:24:8@800,640>800,880 G:uk:m:cargo:6:3@800,560>790,790 jabir@800,180>800,300 G:un:m:cargo:1:1@870,200>890,340 jabir! un! fx1:dust@800,740
nabi@800,700>760,360 dekat:nabi,jabir@790,360 un@890,390 G:un2:m:cargo:1:1@690,390 say:nabi:1 say:jabir:2 cam:790,400,1.9
un! o:tk:tongkat@790,440 tk! note:nabi=Derumkan_untamu,_dan_berikan_tongkat
tk@870,420 un! fx1:hit@un say:nabi
tk- nabi@760,360>760,560 jabir@820,360>850,560 un2@690,390>690,600 un@890,390>960,600 un! un2! fx1:dust@690,520 fx1:dust@920,520 cam:800,560,1.5
M- uk- dekat:nabi,jabir@800,560 un@920,600 un2@680,600 say:nabi:1 say:jabir:2 cam:800,560,1.9
o:pr:perak@740,640 say:nabi tag:1_dirham@740,680
say:jabir pr! tag:2_dirham@740,680
pr! jabir! un! tag:1_uqiyah@740,680
pr- say:nabi:1 say:jabir:2
say:nabi
say:jabir silsilah:jabir
say:nabi
#lembah! di:Shirar cam:800,520,1.6 nabi@720,460 jabir@880,470 G:M:m:org:30:60@800,580 M*kumpul o:pk:periuk@770,590 o:dg:daging@840,590 pk! dg!
#madinah! cuaca:senja cam:1100,560,1.4 nabi@1560,560>1120,560 jabir@1580,610>1200,600 G:M:m:org:30:10@1700,570>1290,570 nabi! fx1:dust@1400,580
#nabawi! cam:960,560,1.6 G:un:m:cargo:1:1@1400,640>1070,640 jabir@1400,600>900,560 jabir! un!
nabi@1190,560>1060,580 un! G:sh:m:org:10:5@920,460 teman@930,460 say:teman jabir@860,600
dekat:nabi,jabir@960,560 say:nabi un! cam:980,570,1.8
nabi@1060,520 dekat:bilal,jabir@930,580 o:pr:perak@930,650 bilal! jabir! pr!
bilal- jabir@930,580 pr@900,660 un@1010,660 jabir! un! pr!
#rumah! di:Rumah_Jabir cam:800,530,1.8 jabir@800,500 o:ht:harta@800,600 say:jabir
~~ #lembah! di:Perjalanan_pulang cam:800,490,1.8 jabir@780,470 G:un:m:cargo:1:1@860,500 jabir! note:jabir=Segera_menikah_untuk_mengurus_saudari-saudarinya
`;
