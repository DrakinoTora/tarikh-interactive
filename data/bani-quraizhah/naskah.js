/*
NASKAH ADEGAN — PERANG BANI QURAIZHAH.  Panduan lengkap penulisannya ada di kepala data/uhud/naskah.js.
Setiap blok "== N" = bagian N di ../kisah-bani-quraizhah.md; satu baris = satu butir (urut). "." = tanpa perubahan.
Pihak y = Bani Quraizhah dan Yahudi lain. Hukuman tidak diperagakan: tokoh cukup menjadi abu-abu.
Jibril digambar sebagai cahaya (o:…:angel=Jibril).
Latar: #quraizhah (Masjid Nabawi – perkampungan Bani Quraizhah) · #benteng · #pasar (pasar Madinah dengan parit) · #nabawi · #rumah (beri di:Nama) · #madinah · #khandaq · #najd
Titik #quraizhah: Masjid Nabawi 430,180 · Bani Ghanm 640,330 · jalan 690,380 dan 880,525 · Bi'r Anna 880,640 · perkemahan 900,580 · benteng sekitar 1190,580
Titik lain: #benteng atap y 295, pintu 800,440 · #pasar parit x 600–990, y 390, 480, 570 · #nabawi tiang Abu Lubabah 600,682, kemah Sa'd 720,500
*/
K('bani-quraizhah').makro={
KEMAHSAD:'o:kt:kemah@720,470 o:kt2:kemah@900,430 o:kt3:kemah@580,420',
KOTA:'G:kz:y:org:24:8@1190,580'};
K('bani-quraizhah').naskah=String.raw`
== intro
#quraizhah! cam:860,460,1 nabi@860,600 G:M:m:inf:24:8@940,700 G:kz:y:org:24:8@1190,580 cover

== 1
#quraizhah! cam:840,430,1.1 nabi@430,215 $KOTA kab@1110,600 kz! kab! nabi! fx1:path@470,200>620,300>880,525>1080,600 tag:Terikat_perjanjian@760,400
#khandaq! cam:860,560,1 G:Q:q:inf:30:10@440,255 G:GH:g:inf:20:10@1130,265 G:M:m:inf:16:8@800,470 nabi@800,540 G:kz:y:org:14:7@1390,890 kz! o:jj:sobek@1290,860 jj!
#benteng! di:Benteng_Bani_Quraizhah cam:800,460,1.7 dekat:huyay,kab@800,500 huyay! note:huyay=Janji:_kalau_mereka_gagal,_aku_masuk_ke_bentengmu
-
#benteng! di:Benteng_Bani_Quraizhah cam:800,470,1.4 G:kz:y:org:18:9@790,300 huyay@1300,900>1000,700>800,470 huyay! fx1:path@1050,740>860,600>805,500
~~ big:5_H

== 2
#madinah! cam:800,400,1.3 nabi@800,0>800,440 G:M:m:org:40:10@800,-60>800,320 nabi! o:sj:senjata@950,430 sj! fx1:dust@800,180
#rumah! di:Rumah_Nabi_ﷺ cam:800,520,1.7 nabi@800,500 o:bj:bejana@870,540 bj! fx1:water@870,520
bj- o:jb:angel=Jibril@920,450 nabi@760,510 say@920,450/Jibril fx1:glow@920,450
say:nabi fx1:path@930,500>1010,600>1080,700
aisyah@660,620 aisyah! o:tr:tirai@720,600 fx1:dust@920,460
#quraizhah! cam:860,440,1.1 nabi@430,215 o:jb:angel=Jibril@560,250>980,480 say@980,480/Jibril $KOTA kz*waver fx1:dust@1160,600 fx1:dust@1260,640 tag:Waktu_Zhuhur@480,330
jb- kz- cam:680,330,1.8 anas@800,250 nabi@430,215>620,320 say:anas fx1:dust@720,370 fx1:dust@780,430 fx1:dust@850,480
~~ jb- nabi@620,320 G:mh:m:inf:8:4@560,270 G:an:m:inf:8:4@660,245 nabi! mh! an! tag:Muhajirin_dan_Anshar@600,200 fx1:nur@850,480 fx1:dust@850,480

== 3
#nabawi! cam:800,560,1.6 nabi@800,560 G:sh:m:org:40:80@800,560 sh*kumpul say:nabi fx1:shout@nabi
~~ card:Riwayat_Muslim=*
~~ G:z1:m:org:14:7@610,660 G:z2:m:org:14:7@990,660 sh- tag:Belum_Zhuhur:_pesannya_Zhuhur@610,720 tag:Sudah_Zhuhur:_pesannya_'Ashar@990,720
#nabawi! cam:800,560,1.9 dekat:nabi,ibnumaktum@800,560 ibnumaktum! note:ibnumaktum=Penjaga_Madinah
#quraizhah! cam:760,420,1.4 G:A:m:inf:9:3@480,210>620,310>790,470 G:B:m:inf:9:3@430,200>560,260>660,360 A! B! tag:Waktu_'Ashar@700,260
shb@820,500 say:shb A!
G:B:m:org:18:6@650,370 shb2@650,425 say:shb2 B! A@790,470>860,510
B- shb- shb2- cuaca:senja G:A:m:org:18:6@860,510>980,600 A! cam:940,560,1.6 tag:Setelah_matahari_terbenam@980,520
#quraizhah! cam:900,580,1.7 nabi@900,600 G:A:m:org:14:7@760,600 G:B:m:org:14:7@1040,600 nabi! tag:Shalat_di_jalan@760,545 tag:Shalat_setelah_tiba@1040,545
card:Ibnu_Katsir=*
~~ A! card:Ibnul_Qayyim=*

== 4
#quraizhah! cam:640,350,1.9 G:bg:m:org:12:6@700,350 nabi@470,200>580,350 nabi! bg!
say:nabi
ghanm@700,330 say:ghanm
say:nabi fx1:glow@790,420

== 5
#quraizhah! cam:880,480,1.3 nabi@640,350 ali@660,360>780,450>1000,580 ali%flagm ali! $KOTA fx1:path@690,390>780,460>960,555
~~ G:M:m:inf:30:10@760,370 M! tag:3.000_orang@760,290 tag:36_kuda@760,450
#benteng! di:Benteng_Bani_Quraizhah cam:800,430,1.5 G:kz:y:org:18:9@790,300 ali@640,540 ali%flagm kz! fx1:shout@720,300 fx1:shout@880,300
#quraizhah ali@1000,580>830,480 dekat:ali,nabi@780,470 cam:800,480,1.8 say:ali
say:nabi
#benteng di:Benteng_Bani_Quraizhah nabi@800,540 ali@700,570 G:M:m:inf:16:8@800,700 say:nabi cam:800,460,1.5
#quraizhah! cam:940,620,1.6 nabi@850,600 o:sm:sumur@930,640 o:k1:kemah@750,610 o:k2:kemah@730,700 $KOTA G:M:m:inf:12:6@960,740 sm! nabi!
cam:1060,600,1.2 M- G:M:m:inf:30:10@1190,590 M*kepung kz! tag:25_malam@1190,460 tag:atau_belasan_malam@1190,835
~~ kz! big:25_malam
kz%ragu kz*waver kz! cam:1140,600,1.5

== 6
#benteng! di:Di_dalam_benteng cam:800,390,1.7 G:kz:y:org:20:52@800,305 kz*kumpul kab@800,305 kab!
say:kab
qz@630,335 say:qz
say:kab
say:qz
say:kab
say:qz
say:kab

== 7
#quraizhah! cam:980,580,1.5 $KOTA nabi@840,590 abulubabah@760,640 note@1190,840=Kirimkan_Abu_Lubabah_kepada_kami kz!
#benteng! di:Benteng_Bani_Quraizhah cam:800,540,1.6 abulubabah@800,900>800,560 G:kz:y:org:10:5@680,520 G:wn:y:org:14:7@930,540 fx1:tears@900,520 fx1:tears@960,530 abulubabah! wn!
qz@680,510 say:qz
say:abulubabah abulubabah!
say:abulubabah fx1:tears@abulubabah cam:800,560,1.9
#nabawi! cam:700,600,1.7 abulubabah@790,250>640,700 abulubabah%tali abulubabah! fx1:path@790,330>760,520>670,660
say:abulubabah cam:680,640,1.9
#quraizhah! cam:900,600,1.8 nabi@880,600 G:sh:m:org:16:8@880,690 say:nabi
#nabawi card cam:700,600,1.6
istriabl@480,560>590,690 istriabl! abulubabah! cam:680,640,1.9 tag:6_malam@740,600 tag:atau_±_20_malam@740,640
#rumah! di:Rumah_Ummu_Salamah cuaca:malam cam:800,520,1.9 dekat:nabi,ummusalamah@800,510 nabi! fx1:glow@nabi
card
#nabawi istriabl- cuaca:malam ummusalamah@1100,600>900,600 ummusalamah! G:sh:m:org:24:8@800,300>760,560 sh*serbu fx1:dust@770,480 cam:780,600,1.6
say:abulubabah cuaca:malam cam:700,640,1.9
cuaca:senja ummusalamah- sh*line nabi@1100,640>800,680 dekat:abulubabah,nabi@690,690 abulubabah%-tali nabi! abulubabah! cam:720,660,2

== 8
#benteng! di:Benteng_Bani_Quraizhah cuaca:malam cam:800,540,1.6 tsalabah@800,430>660,620 usaid@800,430>800,640 asad@800,430>940,620 tsalabah! usaid! asad!
tsalabah- usaid- asad- amrsuda@800,430>800,580 say:amrsuda
#quraizhah! cuaca:malam cam:960,560,1.8 ibnmaslamah@900,540 G:jg:m:inf:4:2@850,580 amrsuda@1120,610>1000,570 ibnmaslamah! amrsuda! fx1:path@990,560>920,500>800,440
#nabawi! cuaca:malam cam:800,560,1.7 amrsuda@790,250>800,560 amrsuda! fx1:path@820,540>1000,450>1180,330 o:q:question@1200,330
#nabawi! cam:800,560,1.8 nabi@800,560 G:sh:m:org:28:80@800,560 sh*kumpul say:nabi

== 9
#quraizhah! cam:980,590,1.5 nabi@850,600 G:M:m:inf:12:3@780,690 G:kz:y:org:24:8@1190,580>1020,610 kz! fx1:path@1180,540>1100,590>1040,605
kz@1080,620 G:as:m:org:12:6@970,800 aus@970,790 say:aus nabi! cam:940,620,1.8
say:nabi:1 say:aus:2
say:nabi
qz@1070,610 qz! note:qz=Kami_meminta_keputusan_Sa'd tag:Riwayat_lain@1080,540
~~ aus! note:aus=Dahulu_bersekutu_dengan_Bani_Quraizhah
#nabawi! cam:740,500,1.8 $KEMAHSAD sadmuadz@700,540 sadmuadz%wounded rufaidah@800,540 sadmuadz! rufaidah!

== 10
#quraizhah! cam:620,330,1.6 sadmuadz@450,210>580,310 sadmuadz%wounded o:bn:bantal@sadmuadz+0,44 G:as:m:org:10:5@430,240>600,390 sadmuadz! bn!
sadmuadz@580,310>720,410 as@600,390>880,510 aus@930,500 say:aus cam:740,430,1.9
say:sadmuadz
G:pl:m:org:4:2@740,490>600,390>520,300 as@740,490 as#6 aus- pl! fx1:path@700,480>600,380>500,280 cam:680,400,1.5
pl- sadmuadz@720,410>1000,570 as@740,490>860,680 nabi@820,590 G:kz:y:org:24:8@1150,640 G:M:m:org:16:8@760,680 say:nabi cam:920,600,1.6
bn- dekat:nabi,sadmuadz@860,590 sadmuadz! say:nabi cam:880,600,1.9

== 11
nabi@760,580 sadmuadz@920,590 as@1040,680 aus@1040,670 kz@1150,600 say:sadmuadz:1 say:aus:2 cam:920,600,1.7
say:sadmuadz:1 say:nabi:2
say:sadmuadz
say:nabi fx1:glow@sadmuadz
say:nabi
~~ sadmuadz! note:sadmuadz=Berlepas_diri_dari_persekutuan_lamanya aus!
~~ ibnubay@860,690 ibnubay! say:sadmuadz

== 12
#rumah! di:Rumah_putri_al-Harits cam:800,530,1.6 G:kz:y:org:40:10@800,540 kz! G:jg:m:inf:4:4@800,760
#pasar! cam:800,490,1.4 nabi@800,680 fx:gali@640,385>860,385>730,475>930,475>680,565>880,565 G:gl:m:org:14:7@800,620 nabi!
nofx gl- G:k1:y:org:6:6@1180,760>1000,690 G:jg:m:inf:4:4@1000,750 k1! nabi@700,690
k1- jg- tag:600_atau_700@800,390 tag:atau_800–900@800,480 tag:atau_400@800,570
~~ big:400_/_600–700
athiyyah@900,680 G:ank:y:org:8:4@960,720 say:athiyyah cam:840,600,1.7
#rumah di:Rumah_putri_al-Harits kab@800,480 qz@640,560 jg- say:qz cam:800,540,1.8
say:kab
~~ #khandaq! cam:1000,600,1.1 G:Q:q:inf:30:10@440,255 G:GH:g:inf:20:10@1130,265 G:M:m:inf:16:8@800,470 nabi@800,540 G:kz:y:org:14:7@1390,890 kz! o:jj:sobek@1290,860 jj! note@1250,740=Berkhianat_saat_Madinah_terjepit
-

== 13
#pasar! cam:800,600,1.6 nabi@700,680 G:sh:m:org:16:8@640,760 huyay@1180,760>900,690 huyay%tali huyay! o:bj:sobek@900,750
say:huyay cam:800,660,1.8
say:huyay sh!
huyay~ huyay!

== 14
#lembah! di:Bu'ats,_masa_jahiliyah cam:800,520,1.9 dekat:zabir,tsabit@800,520 tsabit%tali zabir! tsabit!
#pasar! cam:780,650,1.8 dekat:nabi,tsabit@720,680 tsabit! zabir@960,690 zabir%tali note:tsabit=Meminta_az-Zabir_dilepaskan
zabir%-tali nabi@600,680 dekat:tsabit,zabir@820,690 say:zabir
say:zabir
say:tsabit zabir!
say:zabir
zabir~ zabir! cam:780,660,1.6
tsabit- dekat:nabi,abubakr@660,680 say:abubakr cam:720,650,1.9

== 15
#rumah! di:Rumah_Ummul_Mundzir cam:800,530,1.8 rifaah@800,900>860,540 ummumundzir@760,500 rifaah! ummumundzir!
rifaah@940,600 dekat:nabi,ummumundzir@780,520 say:ummumundzir
nabi! rifaah! fx1:glow@rifaah

== 16
#rumah! di:Rumah_'A'isyah cam:800,520,1.9 aisyah@760,500 say:aisyah
aisyah@740,500 wanitaq@860,510 wanitaq! aisyah! fx1:shout@800,720
aisyah@640,490 wanitaq@960,510 say:aisyah:1 say:wanitaq:2 say:wanitaq:4 cam:800,520,1.8
#benteng! di:Saat_pengepungan cam:800,420,1.7 wanitaq@790,300 khallad@800,530 o:gl:gilingan@790,310>800,470 wanitaq! gl! fx1:hit@khallad khallad~
#rumah di:Rumah_'A'isyah wanitaq- aisyah@800,500 say:aisyah cam:800,520,1.9

== 17
#benteng! di:Benteng_Bani_Quraizhah cam:800,560,1.5 nabi@800,530 o:h1:harta@640,640 o:h2:senjata@760,650 o:h3:harta@880,640 o:h4:harta=Seperlima@1060,600 G:M:m:org:30:15@780,780 nabi!
~~ di:Benteng card:Ibnu_'Umar=*
h1- h2- h3- h4- M- nabi- cam:800,560,1.8 G:c1:m:cav:1:1@660,560 G:i1:m:inf:1:1@960,560 o:b1:harta@600,640 o:b2:harta@665,640 o:b3:harta@730,640 o:b4:harta@960,640 tag:3_bagian@665,690 tag:1_bagian@960,690
#benteng! di:Benteng_Bani_Quraizhah cam:800,620,1.5 G:c1:m:cav:36:12@800,640 c1! tag:36_kuda@800,540
#najd! cam:860,500,1.2 sadzaid@430,580>650,545>900,465>1150,400 G:tw:y:org:8:4@420,620>650,590>890,515>1140,455 sadzaid! fx1:path@430,585>650,550>900,470>1130,405
sadzaid- tw- #quraizhah! cam:1100,570,1.5 $KOTA card
kz- G:M:m:org:20:10@1190,580 card

== 18
#rumah! di:Rumah_Nabi_ﷺ cam:800,520,1.8 nabi@700,500 raihanah@880,510 raihanah! nabi!
raihanah- raihanah2@880,510 raihanah2! nabi! fx1:glow@raihanah2
raihanah2! note:nabi=Menawarkan_merdeka_dan_menikah note:raihanah2=Memilih_tetap_sebagai_budak
dekat:nabi,raihanah2@800,510 raihanah2!
-

== 19
#benteng! di:Saat_pengepungan cam:800,480,1.7 khallad@800,530 khallad~ khallad! o:gl:gilingan@860,500
nabi@700,540 say:nabi
#quraizhah! cam:960,640,1.7 abusinan@940,580 abusinan~ abusinan! o:kb:grave@1010,680 G:sh:m:org:10:5@900,680 tag:Pekuburan_Bani_Quraizhah@1030,730

== 20
#nabawi! cam:740,500,1.8 $KEMAHSAD dekat:nabi,sadmuadz@720,540 sadmuadz%wounded o:bs:besi@760,610 bs! nabi! sadmuadz!
bs- nabi- sadmuadz@790,700>720,540 sadmuadz!
cuaca:malam say:sadmuadz
cuaca:malam G:sh:m:org:10:5@900,490 sh*waver fx1:shout@900,470 sh! sadmuadz! cam:780,490,1.7
cuaca:malam sadmuadz~ sadmuadz! cam:740,520,1.9
cuaca:malam sh- nabi@640,560 abubakr@800,560 umar@880,560 aisyah@1180,540 say:aisyah fx1:tears@abubakr fx1:tears@umar nabi! cam:900,540,1.5
cuaca:malam big:Akhir_Dzulqa'dah_atau_awal_Dzulhijjah,_5_H

== 21
#rumah! di:Rumah_Nabi_ﷺ cuaca:malam cam:800,500,1.8 nabi@720,510 o:jb:angel=Jibril@900,450 say@900,450/Jibril fx1:glow@900,450
#nabawi! cuaca:malam cam:800,520,1.6 $KEMAHSAD sadmuadz@720,540 sadmuadz~ nabi@1120,600>800,550 nabi!
cuaca:malam say:nabi fx1:nur@760,430
card:Ibnu_'Abdil_Barr=*
#madinah! cam:960,570,1.8 o:bi:bier@950,570 nabi@820,560 G:sh:m:org:16:8@950,620 mnf@1130,540 G:hm:h:org:5:5@1140,580 say:mnf:1 say:nabi:2
mnf- hm- say:nabi fx1:nur@950,520 bi!
bi- sh- o:kb:grave@960,600 G:sh:m:org:34:60@960,600 sh*kumpul nabi@870,590 nabi! kb! fx1:shout@nabi
say:nabi
say:nabi
#nabawi! cam:800,560,1.8 nabi@720,540 o:st:sutra@860,570 G:sh:m:org:26:86@800,570 sh*kumpul say:nabi st!
== 22
~~ #quraizhah! cam:860,460,1 nabi@430,215 card:Tiga_pengusiran=*
~~ #quraizhah! cam:1100,570,1.5 $KOTA kz! o:jj:sobek@1000,600 jj! card:Pelanggaran_perjanjian=*
~~ #quraizhah! cuaca:malam cam:1000,570,1.5 $KOTA amrsuda@1150,600>950,640>800,700 amrsuda! note:amrsuda=Menolak_ikut_berkhianat,_ia_selamat
~~ #quraizhah! cam:900,580,1.7 nabi@900,600 G:A:m:org:14:7@760,600 G:B:m:org:14:7@1040,600 nabi! tag:Shalat_di_jalan@760,545 tag:Shalat_setelah_tiba@1040,545

`;
