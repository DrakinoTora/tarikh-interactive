/*
NASKAH ADEGAN — PERANG BADR.  Panduan lengkap penulisannya ada di kepala data/uhud/naskah.js.
Setiap blok "== N" = bagian N di ../kisah-badr.md; satu baris = satu butir (urut). "." = tanpa perubahan.
Satu bingkai infanteri di medan Badr ~ 30 orang. Di medan: utara = muslimin, selatan = Quraisy (di balik bukit pasir al-'Aqanqal), barat = pantai.
Titik penting #badr: 'arisy 590,262 · sumur pertama 760,330 · sumur terdekat musuh 870,462 · telaga 925,468 · barisan M 800,455 · barisan Q 800,650 · sumur tua 1040,520
*/
K('badr').naskah=String.raw`
== intro
#badr cam:800,500,1 cover

== 1
#hijaz cam:900,480,1 fx1:glow@650,335
#nabawi! cam:800,560,1.5 nabi@800,540 abdjahsy@800,610 G:sar:m:org:8:4@800,680 sar!
o:surat:news@nabi>abdjahsy+44,0 note:nabi=Jangan_dibuka_sebelum_berjalan_dua_hari
#lembah! di:Perjalanan cam:800,480,1.5 G:sar:m:org:8:4@800,540 abdjahsy@800,470 o:surat:news@abdjahsy+44,0 card:Isi_surat_Nabi_ﷺ
say:abdjahsy
surat- abdjahsy! sar! note:abdjahsy=Tidak_memaksa_siapa_pun;_semuanya_tetap_ikut
#hijaz! cam:900,640,1.6 sar- G:sar:m:org:6:3@960,90>945,560 sad@905,520 utbahg@985,515 sad! utbahg!
#lembah! di:Nakhlah cam:800,430,1.4 G:kf:q:cargo:4:4@820,-120>810,360 G:sar:m:org:6:3@560,620 abdjahsy@560,560 waqid@640,590
amrh@700,360 utsmanabd@760,290 naufal@880,290 hakam@930,360
amrh! card
G:sar:m:org:6:0@590,590 sar*bicara abdjahsy@590,590 note:abdjahsy=Dibiarkan:_mereka_masuk_tanah_haram._Diserang:_ini_bulan_haram.
sar*line G:sar:m:inf:2:2@590,590>640,470 abdjahsy@580,500 abdjahsy!
waqid@640,430 waqid%bow fx1:arrows@waqid>amrh amrh~
amrh- utsmanabd%tali hakam%tali dekat:utsmanabd,hakam@740,470 naufal@880,290>830,-60 fx1:dust@840,100
#hijaz! cam:900,480,1.2 G:kf:q:cargo:3:3@1015,835>945,560>960,130 abdjahsy@1000,800>915,530>925,90 G:tw:q:org:2:2@1030,850>965,590>985,160
#nabawi! cam:860,560,1.5 nabi@800,560 abdjahsy@900,600 G:kf:q:cargo:3:3@790,170 dekat:utsmanabd,hakam@1000,640 utsmanabd%tali hakam%tali say:nabi
#makkah! cam:800,470,1.4 G:kab:q:org:40:80@800,470 kab*bicara musy2@800,410 say:musy2
#nabawi cam:800,560,1.5 nabi! card
kf@790,170>800,480 nabi!
G:ut:q:org:3:3@790,60>700,640 note:nabi=Menunggu_Sa'd_dan_'Utbah_pulang_dengan_selamat kf-
ut- sad@790,60>850,470 utbahg@800,90>770,470 hakam%-tali hakam! utsmanabd%-tali utsmanabd@1000,640>790,120
#lembah di:Nakhlah cam:700,430,1.6 sar- abdjahsy- waqid- utsmanabd- hakam- naufal- kf@700,470 amrh@700,360 amrh~ amrh!
silsilah:hadhrami amrh!

== 2
#hijaz! cam:640,250,1.5 G:kf:q:cargo:8:4@440,-200>520,90 abusufyan@450,-220>555,30 abusufyan!
makhramah@470,60 amrash@590,100 makhramah! amrash! cam:540,130,2.2
kf! tag:1.000_unta@520,160
#nabawi! cam:800,540,1.4 nabi@800,540 G:para:m:org:90:70@800,540 para*bicara say:nabi
~~ say:nabi
G:para:m:org:45:9@800,560>790,330 para*line G:diam:m:org:40:10@800,690
#hijaz makhramah- amrash- cam:600,230,2 abusufyan@555,30>580,220 kf@520,90>560,170 abusufyan!
orang@640,260>600,250 fx1:shout@abusufyan note:abusufyan=Mendapat_kabar:_Muhammad_mengerahkan_sahabatnya_menghadang_kafilah
orang- dhamdham@620,225 dhamdham! fx1:coins@abusufyan>dhamdham
dhamdham@620,225>690,470>925,860 fx1:dust@760,590 cam:760,540,1

== 3
#makkah! cam:560,560,1.7 cuaca:malam di:Rumah_'Atikah atikah@560,560 fx1:zzz@atikah
dekat:atikah,abbas@560,560 silsilah:atikah note:atikah=Meminta_mimpinya_dirahasiakan
di:Mimpi_'Atikah atikah- abbas- cam:830,200,1.6 penunggang@860,-120>850,180 say:penunggang fx1:shout@penunggang
penunggang@850,180>800,430>1330,545 cam:1050,430,1.2 fx1:shout@penunggang
o:batu:rock@1330,545>1235,650 fx1:stones@1235,650>1080,560 fx1:stones@1235,650>1010,330 fx1:stones@1235,650>1120,800 fx1:stones@1235,650>620,330 cam:1000,540,1.2
batu- penunggang- di:Rumah_'Atikah dekat:atikah,abbas@560,560 cam:560,560,1.9 say:abbas
cuaca:- di:Makkah atikah- dekat:abbas,walid@640,600 utbah@760,640 G:kab:q:org:34:80@800,470 kab*bicara fx1:path@660,600>745,635 fx1:path@775,630>840,540 cam:740,560,1.5
utbah- walid- dekat:abujahl,abbas@900,410 say:abujahl cam:840,460,1.7
say:abujahl
abbas! note:abbas=Hanya_menyangkal,_tidak_membalas
kab- abujahl- cuaca:malam abbas@560,560 G:wn:x:org:14:60@560,560 wn*bicara cam:560,560,1.8
wn- cuaca:- abbas@560,560>760,440 abujahl@810,420 abujahl@810,420>1000,330 cam:800,450,1.5
abujahl! fx1:shout@850,170 cam:850,330,1.3
-

== 4
abbas- abujahl- cam:830,250,1.6 dhamdham@860,-120>850,200 dhamdham!
say:dhamdham fx1:shout@dhamdham
G:kab:q:org:46:60@850,200 kab*kumpul say@850,300/Orang-orang_Quraisy
kab%ragu kab!
kab- dhamdham- cam:800,640,1.1 G:QA:q:inf:20:10@800,760 abulahab@1010,580 abulahab!
dekat:abulahab,ash@1010,580 ash! fx1:coins@abulahab>ash tag:piutang_4.000_dirham@1010,650

== 5
#hijaz! cam:900,470,1 sadmuadz@960,80 umayyah@930,860 fx1:path@950,110>905,480>930,840 umayyah! sadmuadz!
#makkah! cam:560,560,1.7 sadmuadz@860,-80>560,560 dekat:sadmuadz,umayyah@560,560
dekat:umayyah,sadmuadz@740,440 abujahl@860,420 say:abujahl cam:800,460,1.8
say:sadmuadz
say:sadmuadz
say:umayyah:1 say:sadmuadz:2
umayyah! sadmuadz@860,560 note:umayyah=Bersumpah_tidak_akan_keluar_dari_Makkah
sadmuadz- G:QA:q:inf:20:10@800,760 umayyah@600,600 abujahl@800,660 cam:760,640,1.3 umayyah!
dekat:abujahl,umayyah@620,600 say:abujahl cam:660,620,1.7
abujahl- dekat:uqbah,umayyah@620,600 fx1:fire@690,625 say:uqbah
uqbah- umayyah@700,660 umayyah! note:umayyah=Membeli_unta_terbaik_di_Makkah
dekat:istriumayyah,umayyah@600,600 say:istriumayyah
say:umayyah
#badr! cam:860,700,1.2 G:Q:q:inf:30:10@960,920 umayyah@1190,900 umayyah!

== 6
#makkah! cam:800,660,1.2 G:QA:q:inf:30:10@800,760 G:QC:q:cav:6:6@800,850 abujahl@700,640 utbah@800,640 umayyah@900,640 QA*waver
QA%ragu abujahl! utbah!
iblis@960,960>830,680 iblis! cam:800,700,1.6
say:iblis
iblis@1010,690 QA%-ragu QA*line QA@800,760>790,1000 QC@800,850>800,1080 abujahl@700,640>740,920 utbah@800,640>810,920 umayyah@900,640>890,920 fx1:dust@800,900 cam:800,820,1.1
card
#hijaz! cam:900,700,1.4 G:QA:q:inf:15:5@930,870>810,720 G:QC:q:cav:4:4@930,890>835,780 fx1:dust@860,780 QA! QC!
~~ QA! tag:1.000_orang@820,655
#lembah! di:Perjalanan_Quraisy cam:800,520,1.1 G:QA:q:inf:30:5@820,1000>810,360 G:QC:q:cav:6:3@820,1100>810,560 G:WN:q:howdah:5:5@820,1150>810,690 fx:drum@WN WN!
QC! tag:60_kuda@930,560
nofx QA@700,400 QC@700,560 WN@700,690 abujahl@900,470 abujahl! fx1:fire@960,520 tag:9_atau_10_unta_sehari@930,570
QA! note@800,300=Bani_'Adi_tidak_berangkat_seorang_pun

== 7
#nabawi! cam:800,500,1.2 big:Ramadhan_2_H nabi@800,540 G:para:m:org:100:70@800,540 para*kumpul
dekat:nabi,ibnumaktum@800,560 ibnumaktum! para- note:ibnumaktum=Mengimami_shalat_di_Madinah
#hijaz! cam:870,150,2.2 G:M:m:inf:5:5@940,80>825,235 nabi@930,70>800,195 lubabah@825,203>930,85 lubabah!
#madinah! cam:860,560,1.9 utsman@880,545 utsman! silsilah:ruqayyah
#lembah! di:Keluar_dari_Madinah cam:800,470,1.4 G:M:m:inf:10:4@810,420 nabi@800,560 mushab@880,620 mushab%flagm mushab!
ali@730,630 ali%flagh anshar@670,600 anshar%flagh ali! cam:790,540,1.7
qaiss@820,300 qaiss! cam:800,430,1.4
zubair@690,500 zubair%kuda miqdad@910,500 miqdad%kuda zubair! miqdad!
zubair- miqdad- G:unta:m:cargo:4:4@830,700 unta! tag:70_unta,_dinaiki_bergantian@830,750 cam:810,560,1.4
qaiss- anshar- mushab- ali%-flagh dekat:ali,nabi,martsad@800,570 unta@950,460 cam:800,540,2
martsad- dekat:lubabah,nabi,ali@800,570 say@800,545/Abu_Lubabah_dan_'Ali
say:nabi
unta! note:nabi=Potonglah_lonceng_di_leher_unta-unta
lubabah- #madinah! cam:800,640,1.6 kab@760,690 kab! note:kab=Tidak_ada_yang_dicela,_karena_beliau_keluar_hanya_untuk_mencegat_kafilah
dekat:bara,ibnumar@800,690 bara! ibnumar! kab-
~~ #madinah! cam:800,590,1.9 dekat:hudzaifah,nabi,yaman@800,590 hudzaifah! yaman! say:nabi
~~ #madinah! cam:880,640,1 G:kz:m:org:40:12@760,500 G:au:m:org:18:9@1080,820 tag:Khazraj@760,580 tag:Aus@1080,875 au!
#lembah cam:800,540,1.8 dekat:umairaw,nabi@800,570 ali@690,640 umairaw! fx1:tears@umairaw

== 8
#hijaz! cam:850,170,2.2 G:M:m:inf:5:5@945,90>925,125>815,235 nabi@940,70>915,95>800,195
#lembah! di:'Irqu_azh-Zhabyah cam:800,470,1.7 G:M:m:inf:10:5@800,330 nabi@800,450 badui@960,620>860,480 badui!
say:badui
salamah@750,510 salamah! note:salamah=Menjawabnya_dengan_ucapan_yang_kasar
say:nabi
~~ #lembah! di:Perjalanan_ke_Badr cam:800,470,1.7 G:M:m:inf:10:5@800,330 nabi@800,450 musy@1000,640>880,510 say:nabi
~~ #lembah! di:Perjalanan_ke_Badr cam:800,470,1.7 G:M:m:inf:10:5@800,330 nabi@800,450 musy@880,510 fx1:glow@musy note:musy=Akhirnya_beriman,_lalu_diizinkan_ikut
#hijaz cam:770,240,2.4 M@815,235>745,272 nabi@800,195>752,215 fx1:path@820,203>745,236
basbas@735,255>665,325 adi@745,262>690,335 basbas! adi!
basbas- adi- M@745,272>735,318 nabi@752,215>712,268 nabi!
#lembah! di:Lembah_Dzafiran cam:800,500,1.5 G:M:m:inf:10:5@800,600 nabi@800,490 shb@830,200>840,450 note:shb=Quraisy_telah_berangkat_melindungi_kafilah_mereka

== 9
shb- M- G:para:m:org:90:75@800,500 para*bicara nabi@800,500 nabi! note:nabi=Meminta_pendapat_para_sahabat cam:800,500,1.6
abubakr@690,470 abubakr!
umar@910,470 umar!
miqdad@700,560 say:miqdad
say:miqdad
nabi! fx1:glow@nabi
para%ragu para!
card para%-ragu
say:nabi
card:Bai'at_'Aqabah
sadmuadz@900,570 say:sadmuadz:1 say:nabi:2
say:sadmuadz
say:sadmuadz
nabi! fx1:glow@nabi
say:nabi
#hijaz! cam:640,400,1.5 G:kf:q:cargo:4:4@520,90>545,240 G:QA:q:inf:6:3@790,640>715,500 tag:kafilah@545,285 tag:pasukan_Quraisy@715,555 G:M:m:inf:4:4@712,288
card kf!
card
~~ card:Ibnul_Qayyim=*

== 10
#lembah! di:Dekat_Badr cam:800,480,1.7 nabi@790,160>780,450 abubakr@820,150>840,460 nabi!
syaikh@870,620>830,530 dekat:nabi,syaikh@800,490 syaikh!
say:syaikh:1 say:nabi:2
syaikh! fx1:sparkle@syaikh
say:syaikh:1 say:nabi:2
#badr! cam:850,400,1.3 o:s1:sumur@760,330 o:s2:sumur@655,392 o:s3:sumur@965,350 o:s4:sumur@870,462 ali@760,130>780,380 zubair@850,120>830,370 sad@800,100>820,420
aslam@900,740>890,520 aridh@940,745>930,520 ali@830,430 zubair@960,470 sad@880,420 aslam! aridh!
#lembah! di:Perkemahan_muslimin cam:800,490,1.7 nabi@800,600 nabi*sit dekat:aslam,aridh@800,430 aslam%tali aridh%tali G:para:m:org:26:60@800,430 para*bicara say:aslam
say:aslam aslam%-tali aridh%-tali
nabi@800,600>800,520 say:nabi
para- dekat:nabi,aslam,aridh@800,480 say:aslam
say:aslam
say:nabi:1 say:aslam:2
say:nabi
aslam! card:Pembesar_Quraisy_yang_ikut=*
G:para:m:org:40:70@800,480 para*bicara say:nabi
#badr aslam- aridh- ali- zubair- sad- nabi@860,520 G:para:m:org:24:60@860,520 para*bicara cam:860,530,1.6 say:nabi

== 11
nabi- para- basbas@790,90>820,300 adi@800,60>730,290 cam:800,340,1.7 basbas!
gadis@880,440 gadis2@930,440 say:gadis cam:850,380,1.7
majdi@950,400 majdi!
basbas@820,300>850,170>1300,170 adi@730,290>800,150>1270,200 fx1:dust@1000,200 cam:930,330,1.2
basbas- adi- gadis- gadis2- abusufyan@240,160>880,390 dekat:abusufyan,majdi@900,400 say:abusufyan cam:820,340,1.5
say:majdi
abusufyan@770,290 abusufyan! cam:790,320,2
say:abusufyan
#hijaz! cam:600,340,2.2 abusufyan@640,320>565,235 G:kf:q:cargo:6:3@550,200>558,345>610,480
kf@610,480>700,610>800,740 abusufyan@565,235>600,440>760,690 cam:680,500,1.4
orang@780,690>735,540 G:QA:q:inf:8:4@760,540 say@735,470/Pesan_Abu_Sufyan_kepada_Quraisy cam:740,560,1.7

== 12
#lembah! di:al-Juhfah cuaca:malam cam:800,500,1.4 G:QA:q:org:80:12@800,600 QA*sit juhaim@800,440 fx1:zzz@juhaim juhaim!
QA! fx1:hit@800,600
cuaca:- abujahl@880,440 say:abujahl
juhaim- orang@760,180>820,420 say:abujahl
say:abujahl
#badr! cam:560,430,1.2 G:pasar:x:org:60:40@430,480 pasar*kumpul G:dg:x:cargo:5:5@560,440 tag:pasar_tahunan_bangsa_Arab@450,600
#lembah cam:760,540,1.5 orang- akhnas@640,620 G:zh:q:org:16:8@640,690 say:akhnas
zh@640,690>800,820>830,1150 akhnas@640,620>800,760>830,1090 cam:800,700,1.2
zh- akhnas- thalib@720,650>800,800>830,1100 thalib!

== 13
#badr! cam:860,620,1 G:Q:q:inf:30:10@1100,1130>960,935 G:QC:q:cav:5:5@1130,1170>1165,900 abujahl@900,1130>880,890 utbah@1000,1140>1030,890 Q!
G:M:m:inf:10:5@1260,180>800,275 nabi@1230,160>800,215 M! G:kf:q:cargo:3:3@60,180>20,880 tag:kafilah@60,700 cam:720,520,1
card kf-
cuaca:malam,hujan cam:800,520,1
M! Q%ragu
card Q%-ragu
G:M:m:org:60:12@800,290 M*sit cam:800,300,1.8
fx1:zzz@M nabi@930,300 nabi! o:pohon:pohon@930,262 fx1:tears@nabi
say:nabi
cuaca:malam big:Malam_Jumat,_17_Ramadhan_2_H
~~ cuaca:senja nabi@930,300>800,350 M@800,270 M*line nabi! say:nabi cam:800,290,1.7

== 14
pohon- cuaca:malam G:M:m:inf:10:5@800,290>760,280 M*line o:s1:sumur@760,330 o:s2:sumur@655,392 o:s3:sumur@965,350 o:s4:sumur@870,462 nabi@790,235 cam:800,330,1.6
hubab@870,290 dekat:nabi,hubab@800,235 say:hubab
say:nabi
say:hubab s4!
say:hubab
say:nabi
M@760,280>775,415 dekat:nabi,hubab@800,370 o:s1:timbun@760,330 o:s2:timbun@655,392 o:s3:timbun@965,350 o:telaga:telaga@930,478 cam:820,400,1.5
hubab- cuaca:- nabi@800,355 telaga! fx1:water@telaga Q!
-

== 15
sadmuadz@860,350 dekat:nabi,sadmuadz@790,350 say:sadmuadz cam:780,350,1.7
say:sadmuadz
say:sadmuadz
nabi! note:nabi=Memuji_Sa'd_dan_mendoakan_kebaikan_untuknya
G:para:m:org:14:7@590,320 para*kumpul o:arisy:arisy@590,275 sadmuadz@690,300 cam:680,310,1.8
para- dekat:nabi,abubakr@590,262 arisy! abubakr!
sadmuadz@670,290 sadmuadz%sword G:jaga:m:org:5:5@665,325 sadmuadz!

== 16
cam:860,620,1.1 Q@960,935>960,790>800,655 QC@1165,900>1150,720>1080,650 abujahl@880,890>880,790>740,700 utbah@1030,890>1010,790>860,710 fx1:dust@960,760
say:nabi cam:740,440,1.2
utbah! say:nabi
ghifari@1240,690>1010,700 G:unta:x:cargo:3:3@1290,700>1080,715 ghifari! cam:900,640,1.4
say@840,690/Jawaban_Quraisy
ghifari- unta- G:minum:q:org:6:6@930,640>930,535 hakim@1000,640>1000,520 hakim! cam:900,500,1.6
say:nabi
minum! hakim!
minum- say:hakim
hakim@1000,520>900,700 M! cam:800,460,1.3
Q#12 card
Q#12 M#5 fx1:glow@M fx1:glow@Q cam:800,540,1.2
card
ibnmasud@655,430 shb@705,434 Q#30 M#10 say:ibnmasud:1 say:shb:2 cam:780,500,1.6
~~ card
~~ M! fx1:glow@M cam:780,470,1.5

== 17
ibnmasud- shb- M@800,455 umairwahb@900,620 umairwahb%kuda umairwahb! cam:820,540,1.3
umairwahb@900,620>1100,480>980,300>700,330>760,570 say:umairwahb
umairwahb@760,570>1240,480>1180,230>420,360>760,570 cam:800,470,1
dekat:umairwahb,utbah@800,615 say:umairwahb cam:810,610,1.7
say:umairwahb
umairwahb- dekat:hakim,utbah@860,720 say:hakim
say:hakim silsilah:hadhrami
hakim@940,725 say:utbah
say:utbah
dekat:hakim,abujahl@700,725 o:baju:armor@abujahl+44,10 abujahl! cam:760,690,1.7
say:abujahl
hakim- utbah! silsilah:utbah
baju- dekat:abujahl,amirh@720,725 say:abujahl
amirh@790,610 say:amirh fx1:shout@amirh
Q*waver Q!
say:utbah
Q*line amirh- utbah! note:utbah=Tidak_ada_topi_besi_yang_muat;_kepalanya_dililit_kain_burdah

== 18
G:M:m:inf:10:10@735,470 nabi@640,420>850,420 nabi%spear nabi%-spear nabi! cam:800,450,1.8
sawad@790,520 sawad!
dekat:nabi,sawad@790,515 say:nabi
say:sawad
say:nabi
sawad! fx1:sparkle@790,515
say:nabi
say:sawad
nabi! note:nabi=Mendoakan_kebaikan_untuk_Sawad
sawad- nabi@800,410 say:nabi cam:800,520,1.4
say:nabi M! Q!
say@800,450/Para_sahabat fx1:shout@M
nabi@800,410>670,320>590,262 dekat:nabi,abubakr@590,262 cam:720,400,1.4
~~ M! Q*waver cam:800,540,1.1 fx1:dust@800,700

== 19
M! Q! cam:760,460,1.1
say:nabi cam:610,280,2
nabi! o:kain:cloth@nabi+-34,30
kain- say:abubakr
card
ali@740,400>660,290 ali! nabi! note:nabi=Ya_Hayyu,_ya_Qayyum
ali- ibnmasud@690,250 say:ibnmasud
ibnmasud- say:nabi fx1:nur@620,250
nabi@590,262>700,370 nabi%armor card cam:690,360,1.6
card umar@740,330 umar!

== 20
umar- dekat:nabi,abubakr@590,262 M@775,455 M*line G:M:m:inf:10:5@775,455 aswad@860,640 aswad%sword say:aswad cam:880,540,1.7
hamzah@840,420>900,520 hamzah%sword aswad@910,580 hamzah!
duel:hamzah,aswad@910,550 fx1:hit@aswad
aswad@975,505 hamzah@890,520 aswad!
dekat:hamzah,aswad@930,490 fx1:clash@aswad aswad~

== 21
aswad- hamzah@800,410 utbah@800,600 syaibah@740,605 walid@860,605 utbah%sword syaibah%sword walid%sword utbah! cam:800,540,1.8
auf@740,500 muawwidz@800,495 ibnrawahah@860,500 auf! muawwidz! ibnrawahah!
say:utbah
juruseru@900,620 say:juruseru
auf- muawwidz- ibnrawahah- juruseru- nabi@720,400 ubaidah@800,495 hamzah@740,500 ali@860,500 say:nabi
ubaidah%sword hamzah%sword ali%sword say:utbah
say@800,480/Mereka
duel:ubaidah,utbah@800,560 duel:hamzah,syaibah@640,545 duel:ali,walid@960,545
duel:hamzah,syaibah@640,545 syaibah~
duel:ali,walid@960,545 walid~
duel:ubaidah,utbah@800,560 ubaidah%wounded utbah%wounded fx1:hit@800,560
hamzah@740,530 ali@880,530 fx1:clash@utbah utbah~ ubaidah@800,470 ubaidah!
~~ #badr! cam:800,520,1.7 duel:hamzah,utbah@630,545 duel:ali,syaibah@970,545 duel:ubaidah,walid@800,560 tag:Riwayat_lain@800,430
card hamzah! ali! ubaidah!
utbah- syaibah- walid- hamzah@780,420 ali@880,420 nabi@690,390 dekat:nabi,ubaidah@680,390 ubaidah! cam:700,390,2
say:ubaidah
say:nabi
#hijaz! cam:740,250,2.4 ubaidah@745,225 ubaidah~ ubaidah!
#makkah! cam:800,560,1.6 hindun@800,620 hindun! silsilah:hindun

== 22
#badr ubaidah- dekat:nabi,abubakr@590,262 hamzah@850,405 ali@730,400 mihja@760,510 fx1:arrows@800,640>mihja mihja~ mihja! cam:800,530,1.6
haritsah@890,400 fx1:arrows@930,650>haritsah fx1:hit@haritsah haritsah~ cam:900,510,1.7
haritsah!
#nabawi! cam:1040,590,1.8 nabi@1010,590 ibuharitsah@1130,360>1080,590 say:ibuharitsah
say:nabi

== 23
#badr mihja- haritsah- nabi@800,405 nabi! cam:800,480,1.6
~~ say:nabi
say:nabi
Q@800,655>800,630 say:nabi
dekat:humam,nabi@800,405 say:humam:1 say:nabi:2
say:humam
say:nabi:1 say:humam:2
say:nabi
humam@800,500 o:krm:kurma@humam+40,8 say:humam
krm@890,520 humam%sword G:HQ:q:inf:4:4@800,590 HQ*serbu fx1:clash@humam+34,10 humam~
humam- krm- HQ- dekat:auf,nabi@800,405 say:auf
say:nabi
auf@790,510 auf%sword o:baju:armor@720,500 G:HQ:q:inf:4:4@790,600 HQ*serbu fx1:clash@auf+34,10 auf~

== 24
auf- HQ- baju- nabi@800,400 fx1:zzz@M fx1:glow@M cam:800,500,1.3
abujahl@800,600 say:abujahl
card
abujahl@860,720 nabi@800,490 say:nabi fx1:dustthrow@nabi>800,640 fx1:stones@nabi>800,640 cam:800,560,1.6
Q*waver fx1:dust@760,640 fx1:dust@860,640
card
~~ card:Ibnul_Qayyim=*
-
M@800,540 Q@800,540 QC*serbu QC@1060,600 $BF nabi@800,420 fx1:shout@nabi say:nabi cam:800,540,1.3
fx1:dust@900,650 fx1:clash@900,600
nabi@800,480 nabi! ali@720,500 fx1:clash@800,520
fx1:shout@950,650 Q!

== 25
card cam:800,520,1.2 nabi@800,410 fx1:nur@800,470
o:ang1:angel=Jibril@560,420 o:ang2:angel=Mika'il@1050,420 fx1:nur@800,470
~~ card:Perbedaan_pendapat=*
~~ card:Ibnul_Qayyim=*
ang2- say:nabi ang1!
ang1- musy@900,545 shb@820,530 shb! fx1:shout@950,420 note@950,400=Maju,_Haizum! cam:900,470,1.8
musy~ fx1:nur@900,545
shb@840,425 say:nabi
musy- shb- abuwaqid@840,540 abuwaqid%sword musy2@910,550 musy2~ say:abuwaqid fx1:nur@910,550
musy2- abuwaqid- card:ar-Rabi'_bin_Anas=*
card:Ibnu_'Abbas=* fx1:nur@800,470 cam:800,500,1.3
card:Ibnu_'Abbas=*
card:Abu_Usaid
o:ang1:angel=Jibril@870,395 say@870,395/Jibril say:nabi:2 cam:820,420,1.8

== 26
ang1- iblis@820,680 iblis! cam:830,640,1.5
fx1:nur@800,470 iblis@820,680>950,760 iblis!
dekat:musy,iblis@900,690 iblis!
iblis@1040,740 say:musy
card:Iblis iblis@1040,740>1160,820
iblis@1160,820>1330,1150 fx1:dust@1230,900 cam:950,740,1.1
~~ card:Ibnul_Qayyim=*
iblis- musy- abujahl@850,680 say:abujahl cam:820,610,1.5
say:abujahl fx1:shout@abujahl

== 27
Q#22 G:tw:q:org:8:4@640,420 sadmuadz@700,370 nabi@790,385 sadmuadz! cam:740,420,1.7 sadmuadz%-sword jaga-
dekat:sadmuadz,nabi@760,385 say:sadmuadz
say:nabi
sadmuadz@640,330 abuhudzaifah@900,390 say:abuhudzaifah
abuhudzaifah@930,400 dekat:umar,nabi@780,385 say:nabi
say:umar
abuhudzaifah! say:abuhudzaifah
#hijaz! cam:1100,500,1 abuhudzaifah@1250,620 abuhudzaifah~ abuhudzaifah! tag:perang_Yamamah@1250,680

== 28
#badr abuhudzaifah- umar- abulbakhtari@1010,600 abulbakhtari! cam:960,560,1.6 note:nabi=Jangan_membunuh_Abul_Bakhtari
mujadzdzar@930,570 dekat:mujadzdzar,abulbakhtari@980,600 say:mujadzdzar
junadah@1070,630 say:abulbakhtari
say:mujadzdzar
say:abulbakhtari
duel:mujadzdzar,abulbakhtari@980,600 junadah~ abulbakhtari~
abulbakhtari- junadah- dekat:mujadzdzar,nabi@800,385 say:mujadzdzar cam:800,450,1.6

== 29
#makkah! cam:800,560,1.6 dekat:abdurrahman,umayyah@800,620
say:umayyah:2
#badr mujadzdzar- Q#18 umayyah@1010,610 aliumayyah@1060,610 dekat:umayyah,aliumayyah@1030,610 abdurrahman@900,560 o:zirah:armor@abdurrahman+40,14 umayyah! silsilah:umayyah cam:960,570,1.7
say:umayyah
o:zirah:armor@880,620 dekat:abdurrahman,umayyah,aliumayyah@1010,610
say:umayyah:1 say:abdurrahman:2 hamzah@780,520 hamzah!
say:umayyah
bilal@880,545 bilal! note:bilal=Dahulu_Umayyah_menyiksanya_di_Makkah_karena_Islam
say:bilal fx1:shout@bilal
say:abdurrahman
G:ans:m:inf:6:0@1010,600 ans*kepung bilal@930,560 fx1:shout@bilal
fx1:hit@aliumayyah fx1:shout@umayyah
fx1:clash@umayyah fx1:clash@aliumayyah umayyah~ aliumayyah~
ans- umayyah- aliumayyah- bilal@800,480 say:abdurrahman
card=*

== 30
zirah- abdurrahman- bilal- abujahl@920,620 abujahl%sword abujahl! Q#16 cam:900,560,1.6
G:kawal:q:inf:8:0@920,620 kawal*kepung kawal! say@920,540/Orang-orang
dekat:muadzamr,abdurrahman,muadzafra@780,470 muadzamr! muadzafra! cam:820,520,1.8
say:muadzamr
muadzafra!
say:abdurrahman abujahl!
muadzamr%sword muadzafra%sword kawal- muadzamr@780,470>880,600 muadzafra@820,470>965,600 fx1:clash@abujahl abdurrahman@740,440
abujahl- abdurrahman- dekat:muadzamr,nabi,muadzafra@800,395 say@800,380/Masing-masing cam:800,430,1.8
say:nabi
muadzamr! fx1:coins@nabi>muadzamr
muadzafra- nabi@800,395 abujahl@930,600 muadzamr@860,570 duel:muadzamr,abujahl@910,600 abujahl%wounded fx1:hit@abujahl cam:910,570,1.7
ikrimah@800,620 ikrimah%sword muadzamr@850,600 duel:ikrimah,muadzamr@830,600 muadzamr%wounded silsilah:jahl
ikrimah@740,660 muadzamr@830,540 fx1:clash@muadzamr+34,8 muadzamr!
muadzamr- muawwidz@900,560 muawwidz%sword duel:muawwidz,abujahl@930,600
muawwidz@840,570 fx1:clash@muawwidz+34,8 muawwidz~

== 31
nofx M*line G:M:m:inf:9:9@735,470 Q- QC- kawal- ikrimah- muawwidz- hamzah- ali- nabi@800,400 say:nabi cam:820,490,1.4
nabi! card
ibnmasud@820,480>915,570 dekat:ibnmasud,abujahl@930,600 ibnmasud! cam:910,570,1.9
say:ibnmasud
say:abujahl
say:ibnmasud
say:abujahl
abujahl~ ibnmasud@930,570>860,420 cam:860,480,1.6
dekat:nabi,ibnmasud@810,400 say:nabi
nabi@810,400>890,570 dekat:nabi,abujahl@920,590 ibnmasud@820,540 say:nabi
~~ say:nabi
dekat:nabi,ibnmasud@850,540 ibnmasud%sword ibnmasud!

== 32
abujahl- ibnmasud- G:M:m:inf:10:5@800,540 G:Q:q:inf:30:10@800,540 $BF nabi@800,410 cam:820,520,1.6 zubair@900,560 zubair!
ubaidahs@1010,500 ubaidahs%armor ubaidahs!
say:ubaidahs
zubair%spear duel:zubair,ubaidahs@930,570 zubair%-spear fx1:spear@zubair>ubaidahs ubaidahs~
o:tombak:spear@ubaidahs+0,-6 zubair!
ubaidahs- tombak- zubair%spear dekat:zubair,nabi@810,400 zubair! note:zubair=Tombaknya_disimpan_para_khalifah_setelah_Nabi_ﷺ
zubair- umar@930,520 umar%sword umar!
duel:umar,ash@970,520 ash~ silsilah:umar
umar- ash- ukkasyah@680,500 ukkasyah! cam:740,480,1.8
o:patah:sword@ukkasyah+40,20 ukkasyah!
patah- dekat:ukkasyah,nabi@770,410 o:kayu:kayu@790,450 say:nabi
kayu- ukkasyah%sword fx1:sparkle@ukkasyah ukkasyah!
ukkasyah@690,510 fx1:clash@ukkasyah+34,8 tag:pedang_al-'Aun@690,570
ukkasyah- rifaah@740,500 rifaah! cam:780,460,1.8
fx1:arrows@820,620>rifaah dekat:rifaah,nabi@790,405 fx1:sparkle@rifaah
rifaah- abubakr@850,480 abubakr! silsilah:abubakr cam:870,520,1.7
abdurrahmanab@940,580 say:abubakr
abdurrahmanab!
abdurrahmanab- qatadah@760,490 qatadah! dekat:nabi,abubakr@800,400 cam:780,450,1.8
dekat:qatadah,nabi@790,400 abubakr@880,400 fx1:glow@qatadah

== 33
nofx qatadah- G:M:m:inf:9:9@735,470 M*line Q- nabi@800,390 ansharp@990,560>850,400 abbas@1010,570>895,410 abbas%tali abbas! cam:820,430,1.8
say:abbas
say:nabi fx1:nur@850,380
aqil@950,430 naufalh@1010,410 aqil%tali naufalh%tali aqil! naufalh! silsilah:abbas
ansharp- cuaca:malam nabi@700,360 nabi! cam:800,400,1.6
say:nabi fx1:tears@abbas
abbas%-tali aqil%-tali naufalh%-tali fx1:zzz@nabi
cuaca:- shb@740,420 note:shb=Mengusulkan_mengejar_kafilah_Abu_Sufyan
abbas%tali say:abbas

== 34
shb- aqil- naufalh- abbas- cam:960,480,1.5 o:qalib:sumur=Sumur_tua@1040,520 G:ang:m:org:8:4@930,570>990,540 nabi@950,545 note:nabi=Memerintahkan_jenazah_para_pembesar_Quraisy_dilempar_ke_sumur_tua
qalib! big:24_orang
ang@1120,600 o:kubur:grave@1160,620 kubur! cam:1060,560,1.6
ang- big:3_hari_di_Badr kubur- cam:860,470,1.3
~~ nabi@850,620 nabi! o:gs1:grave@600,570 o:gs2:grave@670,570 o:gs3:grave@740,570 o:gs4:grave@600,630 o:gs5:grave@670,630 o:gs6:grave@740,630 cam:730,590,1.7
nabi@970,550 umar@905,555 G:para:m:org:18:9@900,420 nabi! cam:980,480,1.9
say:nabi
say:umar
say:nabi
card
card:Qatadah=*
card:'A'isyah_dan_jumhur_sahabat=*

== 35
para- umar- G:ang:m:org:4:2@1180,600>1070,545 utbah@1190,580>1075,525 utbah~ cam:1010,500,1.8
abuhudzaifah@900,540 abuhudzaifah! silsilah:hudzaifah
dekat:nabi,abuhudzaifah@955,550 say:nabi
say:abuhudzaifah
utbah- ang- say:abuhudzaifah
nabi! note:nabi=Mendoakan_kebaikan_untuknya

== 36
abuhudzaifah- G:lima:q:org:5:5@820,620 lima! cam:840,560,1.6
card:Di_antara_mereka=*
card

== 37
#lembah! di:Musyawarah cam:800,500,1.6 nabi@800,480 G:tw:q:org:70:14@800,690 G:para:m:org:40:80@800,480 para*bicara nabi! tw!
abubakr@690,490 say:abubakr
umar@890,550 say:umar
dekat:abubakr,nabi@770,480 nabi!
ibnrawahah@860,580 ibnrawahah! note:ibnrawahah=Mengusulkan_tawanan_dibakar_di_lembah_yang_banyak_kayunya
ibnrawahah- dekat:abubakr,nabi,umar@800,480 tag:seperti_Ibrahim_dan_'Isa@650,420 tag:seperti_Nuh_dan_Musa@950,420
para- umar@960,380>880,415 dekat:abubakr,nabi@770,480 fx1:tears@nabi fx1:tears@abubakr
say:umar
o:pohon:pohon@910,590 nabi! note:nabi=Diperlihatkan_kepadaku_azab_mereka,_lebih_dekat_daripada_pohon_ini
card
pohon- o:gh:harta@930,590 card
~~ card:Hukum_tawanan=*
~~ say:nabi

== 38
#badr lima- nabi@800,390 G:M:m:inf:10:10@735,470 M! cam:800,470,1.3 big:314
G:Q:q:inf:30:10@800,650 Q! big:900_–_1.000
Q- big:70_tewas_·_70_tertawan
card:Musa_bin_'Uqbah=*
o:g1:grave@600,475 o:g2:grave@640,475 o:g3:grave@680,475 o:g4:grave@600,505 o:g5:grave@640,505 o:g6:grave@680,505 o:g7:grave@600,535 o:g8:grave@640,535 o:g9:grave@680,535 o:ga:grave@560,475 o:gb:grave@560,505 o:gc:grave@560,535 o:gd:grave@520,490 o:ge:grave@520,520 M@800,540 big:14_syahid cam:640,460,1.7
card:6_syuhada_Muhajirin=*
card:8_syuhada_Anshar=*
utsman@760,390 lubabah@840,390 nabi@800,360 fx1:coins@nabi>utsman fx1:coins@nabi>lubabah cam:760,410,1.6

== 39
utsman- lubabah- M- o:gh:harta@860,560 G:ga3:m:org:14:30@nabi+0,0 ga3*bicara G:ga2:m:org:14:7@1120,640 G:ga1:m:org:14:7@860,520 nabi@700,370 cam:880,490,1.3
cuaca:malam a1@840,500 say:a1
a2@1000,580 say:a2
a3@760,420 say:a3
card
ubadah@800,470 say:ubadah
cuaca:- ga1- ga2- ga3- a1- a2- a3- ubadah- gh@780,430 nabi%sword nabi! tag:Dzul_Fiqar@700,300 cam:740,400,1.8
nabi%-sword fx1:coins@gh>640,480 fx1:coins@gh>900,480 fx1:coins@gh>780,540 gh!
~~ card

== 40
#hijaz! cam:740,230,2 G:M:m:inf:5:5@650,335>712,288 nabi@650,320>712,255 G:tw:q:org:8:4@640,350>670,345 G:gh:q:cargo:2:2@640,370>640,385
ibnrawahah@712,270>825,203>945,95 zaid@712,280>840,215>965,40 ibnrawahah! zaid! cam:830,170,2
#madinah! cam:960,600,1.8 o:kubur:grave@960,600 usamah@910,590 G:para:m:org:10:5@960,650 usamah! utsman@1010,590
#madinah! cam:660,600,1.7 zaid@350,620>640,580 G:para:m:org:26:13@660,650 fx1:shout@zaid zaid!
usamah@720,590 dekat:usamah,zaid@660,580 say:usamah:1 say:zaid:2
usamah- zaid- para- ibnrawahah@620,790>720,830>820,860 G:anak:m:org:8:4@620,830>820,900 say@770,860/Anak-anak cam:760,830,1.7
G:para:m:org:20:10@660,650 zaid@660,580 munafiq@760,640 say:munafiq cam:680,610,1.7
munafiq- yahudi@760,600 say:yahudi
yahudi- usamah@600,590 usamah! G:tw:q:org:16:4@330,660>480,640 cam:580,620,1.5
#nabawi! cam:860,560,1.6 dekat:nabi,utsman@860,560 fx1:coins@nabi>utsman utsman!

== 41
#lembah! di:Sayar cam:800,520,1.4 nabi@800,470 G:para:m:org:50:80@800,480 para*bicara o:gh:harta@800,560 fx1:coins@gh>690,430 fx1:coins@gh>920,430
#lembah! di:ar-Rauha' cam:800,400,1.5 nabi@800,470 G:M:m:inf:8:4@800,580 G:smb:m:org:24:12@810,0>810,330 smb!
salamah@860,410 say:salamah
say:nabi
salamah- usaid@850,380 dekat:usaid,nabi@800,460 say:usaid:1 say:nabi:2
#lembah! di:ash-Shafra' cam:780,500,1.6 nabi@800,400 ali@740,510 ali%sword dekat:ali,nadhr@760,530 nadhr%tali nadhr~
#lembah! di:'Irqu_azh-Zhabyah cam:800,470,1.7 nabi@800,400 uqbah@800,520 uqbah%tali uqbah!
dekat:nabi,uqbah@800,460 say:uqbah:1 say:nabi:2
nabi@800,400 ashim@730,530 ashim%sword dekat:ashim,uqbah@790,530 uqbah~
#makkah! cam:800,430,1.9 nabi@800,395 uqbah@800,330 uqbah! G:kab:q:org:10:5@860,350 fathimah@720,350>760,390
#makkah! cam:600,560,1.7 qutailah@600,580 qutailah! fx1:tears@qutailah
#madinah! cam:800,560,1.5 nabi@350,620>800,610 G:para:m:org:20:10@800,670 para!
~~ G:isl:m:org:34:74@800,610 isl*kumpul para- isl! ibnubay@1010,680 ibnubay! note:ibnubay=Masuk_Islam_secara_lahir_saja

== 42
#nabawi! cam:800,560,1.5 nabi@800,470 G:para:m:org:30:10@800,400 G:tw:q:org:30:10@800,640 tw! say:nabi
tw- para- dekat:anshar,abuaziz@800,600 abuaziz%tali abuaziz! silsilah:mushab
mushab@700,540 say:mushab
say:abuaziz:1 say:mushab:2
mushab- abuaziz%-tali G:mkn:m:org:5:5@800,650 o:krm:kurma@760,660 say:abuaziz cam:800,610,1.9
krm- mkn- anshar- abuaziz- cam:1160,600,1.9 suhail@1120,650 suhail%tali saudah@1150,560 saudah!
say:saudah
nabi@1230,600 say:nabi
say:saudah

== 43
#makkah! cam:840,250,1.5 haisuman@860,-120>850,200 G:kab:q:org:40:60@850,200 kab*bicara haisuman!
card:al-Haisuman=*
kab- haisuman@800,400 shafwan@760,440 G:kab:q:org:16:60@800,400 kab*bicara say:shafwan cam:800,430,1.9
say:haisuman silsilah:shafwan
haisuman- kab- shafwan- G:wn:x:org:30:40@560,560 wn*bicara fx1:tears@wn G:hw:q:cargo:4:4@620,700 cam:600,600,1.5
wn- hw- G:kab:q:org:30:50@800,430 kab*bicara musy2@800,400 say:musy2 cam:800,450,1.6
kab- musy2- cuaca:malam aswadm@560,600 aswadm! fx1:tears@aswadm cam:600,600,1.7
budak@600,610 fx1:shout@850,700 note:aswadm=Adakah_yang_menangis?_Sudahkah_meratap_diizinkan?
budak@850,700>620,610 say:budak
say:aswadm

== 44
#makkah! cam:860,520,2 di:Bilik_Zamzam dekat:aburafi,ummfadhl@880,520 o:anak:spear@880,570 aburafi!
abulahab@1010,470>960,500 abulahab! anak-
abusufyanh@860,20>900,440 dekat:abulahab,abusufyanh@950,470 abusufyanh!
say:abusufyanh
say:abusufyanh
say:aburafi
abusufyanh- dekat:abulahab,aburafi@920,510 fx1:hit@aburafi ummfadhl@850,540
o:tiang:spear@ummfadhl+30,0 dekat:ummfadhl,abulahab@930,500 aburafi@840,560 say:ummfadhl fx1:hit@abulahab
tiang- aburafi- ummfadhl- di:Rumah_Abu_Lahab abulahab@930,500>1080,560 abulahab~ cam:1060,560,1.7
putra@980,600 putra2@1010,630 abulahab! big:3_hari
fx1:water@abulahab fx1:stones@1000,600>abulahab abulahab!

== 45
#habasyah cam:800,500,1.5 najasyi@800,430 jafar@800,900>800,570 G:mh:m:org:10:5@800,930>800,640 jafar!
najasyi! najasyi*sit tag:duduk_di_tanah@800,480
say:najasyi
say:jafar=Mengapa_engkau_duduk_di_tanah?
say:najasyi

== 46
#nabawi! cam:840,560,1.5 nabi@800,540 abuwadaah@900,640 abuwadaah%tali abuwadaah! G:para:m:org:20:60@800,540 para*bicara
nabi! note:nabi=Putranya_pedagang_yang_cerdas_dan_kaya;_seakan-akan_ia_sudah_datang
#makkah! cam:800,560,1.5 G:kab:q:org:24:50@800,440 kab*bicara muththalib@720,560 cuaca:malam muththalib@720,560>840,200>850,-120 say:muththalib
#nabawi para- muththalib@790,170>860,600 dekat:muththalib,abuwadaah@880,620 abuwadaah%-tali fx1:coins@muththalib>nabi tag:4.000_dirham@880,690
abuwadaah- muththalib- suhail@900,620 suhail%tali suhail!
umar@860,540 say:umar
dekat:nabi,umar@820,540 say:nabi
say:nabi
#makkah! cam:800,470,1.6 suhail@800,420 G:kab:q:org:40:70@800,420 kab*bicara fx1:shout@suhail suhail!
#nabawi umar- dekat:mikraz,suhail@900,620 mikraz! mikraz%tali suhail%-tali
suhail- mikraz- amrsufyan@900,620 amrsufyan%tali amrsufyan! silsilah:sufyan
#makkah! cam:800,560,1.6 abusufyan@800,600 say:abusufyan
sadnuman@840,120>830,520 dekat:abusufyan,sadnuman@810,590 sadnuman%tali sadnuman!
#hijaz! cam:930,470,1 amrsufyan@960,100>905,480>925,850 sadnuman@930,850>960,480>970,90 amrsufyan! sadnuman!
#nabawi amrsufyan- abulash@900,620 abulash%tali abulash! silsilah:zainab
abulash! cam:860,580,1.8
#makkah! cam:600,580,1.7 zainab@600,580 zainab! note:abulash=Menolak_menceraikan_Zainab,_walau_dijanjikan_wanita_mana_pun abulash@680,560
zainab! o:klg:kalung@zainab+46,6 o:dn:harta@540,660 abulash-
#nabawi nabi@820,540 o:klg:kalung@820,600 say:nabi
abulash%-tali klg@abulash+40,10 abulash! note:abulash=Janjinya:_membiarkan_Zainab_hijrah
klg- abulash- abbas@900,610 abbas%tali abbas! silsilah:abbas
dekat:nabi,abbas@860,560 say:nabi
say:nabi
say:abbas
anshar@760,620 note:anshar=Meminta_izin_membebaskan_tebusan_al-'Abbas say:nabi
anshar- abbas%-tali aqil@950,620 naufalh@1010,600 fx1:coins@abbas>nabi tag:100_uqiyah_emas@900,680
~~ abbas! aqil! tag:80_uqiyah@860,700
abbas- aqil- naufalh- card
G:tw:q:org:20:10@820,650 tw! tag:tebusan:_400_sampai_4.000_dirham@820,700
abuazzah@800,600 abuazzah! note:abuazzah=Janjinya:_tidak_membantu_siapa_pun_melawan_Nabi_ﷺ tw#12
tw- abuazzah@900,620
abuazzah~ abuazzah!
abuazzah- G:gr:q:org:4:4@800,470 G:an:m:org:20:10@800,570 gr! an!
-

== 47
#makkah! cam:800,450,1.9 dekat:umairwahb,shafwan@800,420 umairwahb! shafwan!
umairwahb!
say:shafwan
say:umairwahb
say:shafwan
dekat:umairwahb,shafwan@800,420 umairwahb! shafwan! tag:rahasia_berdua@800,480
shafwan- umairwahb%sword umairwahb@800,420>850,200>860,-120 fx1:sparkle@umairwahb cam:830,300,1.2
#nabawi! cam:800,420,1.5 nabi@800,580 umairwahb@790,-40>790,200 umairwahb%sword umar@860,300 say:umar
dekat:umar,umairwahb@800,480 umar! cam:800,520,1.8
say:nabi
umar@690,540 dekat:umairwahb,nabi@800,570 say:nabi
say:nabi:1 say:umairwahb:2
say:nabi:1 say:umairwahb:2
say:nabi:1 say:umairwahb:2
say:nabi
umairwahb- umairm@777,570 dekat:umairm,nabi@800,570 say:umairm
wahb@930,640 wahb! shb@740,650 say:nabi
#makkah! cam:800,450,1.7 shafwan@800,420 G:kab:q:org:26:60@800,420 kab*bicara say:shafwan
shafwan! kab- note:shafwan=Bersumpah_tidak_akan_berbicara_dengannya_selamanya
umairm@860,-120>850,200 umairm! G:isl:m:org:14:50@850,200 isl*bicara cam:840,300,1.5
-

== 48
#hijaz! cam:930,820,2 zaid@960,130>945,560>900,830 anshar@930,120>925,560>880,815 tag:Bathn_Ya'jaj@890,865 zaid!
#makkah! cam:600,580,1.7 abulash@860,-80>640,560 zainab@560,590 dekat:abulash,zainab@600,580 abulash!
abulash- hindun@680,600 zainab@580,580 hindun! note:zainab=Takut,_dan_merahasiakan_rencananya
hindun- zainab- kinanah@700,640>800,900 kinanah%bow G:skd:w:howdah:1:1@690,690>800,960 skd! silsilah:kinanah cam:760,780,1.3
#lembah! di:Dzu_Thuwa cam:800,480,1.5 G:skd:w:howdah:1:1@800,420 kinanah@870,400 kinanah%bow G:kj:q:cav:4:4@820,1050>800,620 fx1:dust@810,760
habbar@790,540 habbar%spear habbar! skd!
skd@800,330 kinanah@800,420 say:kinanah fx1:shout@kinanah habbar@790,600
abusufyan@850,1000>840,500 dekat:kinanah,abusufyan@820,450 say:abusufyan
kinanah! habbar- kj@800,620>820,1100 abusufyan-
cuaca:malam zaid@870,320 skd@830,390 dekat:kinanah,zaid@800,310 kinanah! zaid!
#nabawi! cam:900,560,1.5 zaid@790,60>820,500 zainab@800,40>900,540 nabi@960,560 zainab! dekat:nabi,zainab@950,560
#makkah! cam:680,560,1.6 abulash@680,580 abulash!
#nabawi! cuaca:malam cam:1100,480,1.5 zainab@1180,600 abulash@1140,60>1140,560 dekat:zainab,abulash@1150,570 abulash! G:kf:x:cargo:3:3@790,180
cuaca:- abulash- nabi@800,735 G:jamaah:m:org:75:15@800,560 zainab@1160,600 fx1:shout@zainab note:zainab=Mengumumkan_perlindungannya_untuk_Abul_'Ash say:nabi cam:940,620,1.3
jamaah- zainab- nabi@800,560 abulash@900,560 kf@790,180>910,480 abulash! cam:850,520,1.6
#makkah! cam:800,480,1.5 abulashm@800,420 G:kab:q:org:26:60@800,420 kab*bicara fx1:coins@abulashm>700,480 fx1:coins@abulashm>900,480 abulashm!
say:abulashm
#nabawi! cam:860,560,1.7 nabi@820,560 abulashm@790,60>900,560 zainab@990,580 dekat:abulashm,zainab@940,560 zainab! note:nabi=Dengan_nikah_yang_pertama

== 49
#nabawi! cam:800,560,1.7 nabi@800,540 hathib@900,600 umar@720,580 umar%sword hathib! umar!
say:nabi
umar%-sword fx1:tears@umar say:umar
budak@860,470 hathib- say:budak:1 say:nabi:2
#badr! cam:800,480,1 G:M:m:inf:10:10@800,455 nabi@800,395 fx1:nur@800,420 card
~~ #nabawi! cam:800,560,1.6 umar@800,540 G:bd:m:org:26:64@800,540 bd*kumpul o:hr:harta@800,650 say:umar fx1:coins@hr>680,500 fx1:coins@hr>920,500
`;
