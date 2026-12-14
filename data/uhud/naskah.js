/*
===================== NASKAH ADEGAN =====================
Setiap blok "== N" = bagian N di md; satu baris = satu butir (urut). "." = tanpa perubahan.
"-" = butir yang hanya keterangan sumber: tidak menjadi slide, ditempel di bawah butir sebelumnya di panel.
"~~ …" = sisipan: mulai dari keadaan slide sebelumnya, perubahannya tidak dibawa ke slide berikutnya ("~~" saja = tanpa perubahan).

LATAR & KAMERA
  #scene / #scene!     ganti latar (makkah, peta, hijaz, madinah, nabawi, mimpi, jalan, uhud, badr, lembah, habasyah); "!" = mulai kosong
  di:Nama              nama tempat di pojok kiri atas (pengganti nama latar)      cuaca:malam,hujan  /  cuaca:-
  cam:x,y,z            kamera (pusat x,y; zoom z) — dunia 1600x1000, atas = UTARA
POSISI
  "x,y"  atau menempel ke tokoh/objek:  id  /  id+dx,dy      jalur bertahap:  a>b>c
TOKOH, PASUKAN, OBJEK
  id@pos                       taruh/gerakkan
  duel:a,b@x,y                 dua tokoh berhadapan rapat + adu pedang di antara keduanya
  dekat:a,b[,c]@x,y            bersebelahan rapat            susun:a,b@x,y   a di belakang (atas), b di depan (bawah)
  G:id:pihak:jenis:jumlah:kolom@pos    pasukan: inf, bow, cav, howdah, cargo (bingkai bergambar) · org = orang biasa (titik, tanpa lambang)
                               (1 bingkai infanteri ~ 60 orang, kavaleri ~ 20-40, pemanah ~ 12)
  id*mode                      line, melee (bercampur), serbu, kepung, kumpul, bicara (kolom = jari-jari tengah yang kosong), chaos, flee, waver, sit
  id#n jumlah · id-  hapus · id!  sorot · id~  gugur/tewas
  id%badge / id%-badge         sword spear bow shield flagm flagq flagh kuda (dipegang/menempel) · tali armor wounded redband arrows · ragu (untuk pasukan) · fallen up (bendera)
  o:id:jenis(=Label)@pos       flagm flagq sword armor spear rock pit bier shield angel cloth grave news question garden harta senjata cows ram dsword darmor
                               sumur timbun telaga arisy pohon kayu kurma kalung
TEKS
  say:id(:n)(=teks)   balon ucapan (default: kutipan ke-n di baris itu) · say@x,y/Label
  note:id=teks · note@x,y=teks    catatan tanpa balon (janji, perintah, nadzar, doa)
  lbl:teks@x,y (lbl-) · tag:teks@x,y · card(:Siapa)(=teks|=*) · big:teks · silsilah:kunci (data/silsilah.js) · cover     (spasi ditulis "_")
EFEK
  fx:jenis@pos…  menetap · fx1:jenis@pos…  baris ini saja · nofx
  $BF = pasukan M dan Q bercampur bertempur
*/
K('uhud').naskah=String.raw`
== intro
#makkah cam:800,500,1 cover

== 1
#makkah cam:800,430,1.05 lbl:dari_Badr_↑@800,45 G:sisa:q:org:24:4@800,-80>800,330 fx1:dust@800,170
G:kafilah:q:cargo:6:3@800,-60>1010,330 abusufyan@800,-20>1100,270 fx1:dust@900,170
sisa- lbl- ibnrabiah@690,650 ikrimah@800,690 shafwan@910,650 cam:800,500,1.25 silsilah:badr
ibnrabiah@890,400 ikrimah@950,450 shafwan@1020,470 abusufyan! kafilah!
say:ikrimah
o:harta:harta@870,610 o:senjata:senjata@720,650 fx1:coins@kafilah>harta fx1:coins@harta>senjata cam:880,500,1.5
card
~~ #peta! cam:600,500,1.1 G:kf:q:cargo:4:4@600,850>480,640>560,130 kf! fx1:path@590,850>480,620>550,110

== 2
harta- senjata- kafilah- cam:800,400,1.5 G:rapat:q:org:40:70@800,370 rapat*bicara abusufyan@800,365 ikrimah@700,420 shafwan@900,420 ibnrabiah@800,300 lbl:Darun_Nadwah@670,300
#peta cam:540,830,1.7 G:ahb:q:org:9:3@430,690>545,775 G:kin:q:org:9:3@480,1010>530,925 G:tih:q:org:9:3@400,850>500,850 tag:Ahabisy@545,745 tag:Kinanah@530,955 tag:Tihamah@455,868
#makkah! cam:740,620,1.6 abuazzah@720,640
dekat:shafwan,abuazzah@720,640 note:shafwan=Shafwan_meminta:_bantulah_Quraisy_dengan_syairmu
say:abuazzah
note:shafwan=Janji_Shafwan:_jika_engkau_pulang,_hidupmu_kutanggung;_jika_engkau_terbunuh,_putri-putrimu_diasuh_bersama_putri-putriku
#peta cam:500,800,1.7 ahb- kin- tih- G:pend:q:org:16:26@490,745 pend*kumpul abuazzah@600,870>490,745 fx1:shout@abuazzah
G:pend2:q:org:16:26@500,900 pend2*kumpul musafi@600,880>500,900 fx1:shout@musafi
#makkah! cam:780,600,1.6 jubairmuthim@740,600 wahsyi@1080,960>960,760>840,610 wahsyi%spear
say:jubairmuthim silsilah:jubair
jubairmuthim- cam:800,640,1 G:QA:q:inf:46:12@800,790 G:QC:q:cav:6:6@800,885 wahsyi@1090,770 ikrimah@930,650 shafwan@1020,670 abusufyan@640,650
G:QW:q:howdah:5:5@800,935 QW!
dekat:abusufyan,hindun@660,640 hindun! QW!
ikrimah@920,640 shafwan@1010,670 amrash@1100,650 amrash!
dekat:hindun,wahsyi@1080,770 say:hindun silsilah:hindun cam:980,700,1.4
#peta! cam:610,640,1.1 G:QA:q:inf:18:6@600,860>545,560 abusufyan@600,870>540,470 fx1:dust@600,720
G:QC:q:cav:4:4@600,880>640,620 QC!
cam:620,410,2.4 QA@585,392 QC@580,352 abusufyan@580,318 lbl:'Ainain@640,388
~~ #uhud! cam:960,500,1.2 tag:Bukit_'Ainain,_kelak_Jabal_ar-Rumah@1010,620
#madinah cam:820,190,1.5 G:graze:q:cav:6:3@1000,-60>830,150 graze*waver fx1:dust@graze

== 3
#nabawi! cam:800,540,1.35 nabi@800,560 o:kabar:news@790,20>835,480
#mimpi cam:800,500,1 nabi@800,820 o:d1:cows@320,360 o:d2:dsword@620,330 o:d3:darmor@980,330 say:nabi
o:d4:ram@1280,360 d4!
d3! lbl:=_kota_Madinah@980,500
d1! lbl:=_para_sahabat_yang_terbunuh@320,530
d2! lbl:=_seorang_keluarga_beliau_(Hamzah)@620,500
d4! lbl:=_pemimpin_pasukan_musuh@1280,530
d2! fx1:sparkle@620,330 tag:pedang_patah_lalu_utuh:_musibah,_lalu_kemenangan@620,640

== 4
#nabawi! cam:810,530,1.75 nabi@800,530 G:para:m:org:130:70@800,530 para*bicara note:nabi=Pendapat_Nabi_ﷺ:_tetap_di_Madinah,_bertempur_dari_dalam_kota
#madinah! cam:800,660,1.2 G:lelaki:m:inf:8:4@640,740 lelaki*serbu G:musuh:q:inf:6:3@800,1050>800,790 musuh*serbu G:wanita:w:org:12:4@1000,730 fx1:stones@wanita>musuh
musuh@800,1020 fx1:ring@800,620,330 lelaki! wanita!
#nabawi cam:810,530,1.75 ibnubay@655,540 ibnubay! note:ibnubay=Sependapat_dengan_Nabi_ﷺ:_tidak_keluar
say:ibnubay
G:muda:m:org:34:0@985,470 muda*bicara muda!
shb@975,455 say:shb
anshar@965,610 say:anshar
hamzah@905,430 say:hamzah
numan@930,640 say:numan
say:nabi
say:numan
say:nabi numan!
muda! fx1:shout@muda note@985,400=Mayoritas_bersikeras:_keluar_menghadapi_musuh

== 5
ibnubay- shb- anshar- numan- hamzah- muda- para- cam:800,540,1.1 big:Hari_Jumat
nabi@800,735 G:jamaah:m:org:105:15@800,540 cam:800,580,1.35 note:nabi=Nasihat_Nabi_ﷺ:_bersungguh-sungguhlah_dalam_jihad
nabi@800,715 o:jenazah:bier@800,775 nabi! jenazah!
jenazah- nabi@1060,640>1185,600 o:baju:armor@nabi+44,-12 cam:960,600,1.4
jamaah@800,540 jamaah*waver shb@905,600 say:shb
~~ shb- hamzah@905,600>1120,640 hamzah! say:hamzah
baju- nabi@1050,610 nabi%armor say:shb
say:nabi
dekat:nabi,ibnumaktum@1030,620 shb- ibnumaktum! note:ibnumaktum=Pengganti_Nabi_ﷺ_di_Madinah

== 6
#jalan cam:800,720,1 G:M:m:inf:16:4@800,1080>800,800 nabi@800,1010>800,735 fx1:dust@800,920
M!
~~ G:kd:m:cav:2:2@960,840 kd! tag:Jumlahnya_diperselisihkan@960,900
G:yhd:y:inf:4:4@1150,860 say:nabi
yhd@1320,1000 ibnumar@730,800>560,880 usamah@740,830>670,915 zaidtsabit@860,830>930,915 bara@870,800>1050,880
~~ ibnumar! note:ibnumar=Umurnya_14_tahun;_baru_diizinkan_saat_Khandaq,_15_tahun
yhd- ibnumar- usamah- zaidtsabit- bara- rafi@930,770 rafi%bow rafi! note:rafi=Diizinkan_karena_pandai_memanah
dekat:samurah,rafi@950,770 shb@1060,730 say:shb

== 7
shb- rafi- samurah- cam:800,560,1.3 M@790,530 nabi@790,460 M#11 G:MN:h:inf:5:3@790,600>1010,680 ibnubay@790,620>1010,610 lbl:asy-Syauth@620,540
say:ibnubay
abdamr@830,560>930,600 dekat:abdamr,ibnubay@970,610
say:abdamr
say:ibnubay
say:abdamr
~~ di:asy-Syauth card
card
M%ragu tag:Bani_Salimah_&_Bani_Haritsah_hampir_mundur@790,650
card M%-ragu
jabir@690,480 say:jabir
jabir- abdamr@850,480 M! MN@1350,1000 ibnubay@1290,950

== 8
MN- ibnubay- lbl- cam:800,420,1.3 M@800,430 nabi@800,355 abdamr- o:pdg:sword@880,455 fx1:sparkle@pdg
pdg- say:nabi
say:nabi
dekat:nabi,khaitsamah@815,355 fx1:path@800,355>980,330>960,200>820,110
M@970,370 nabi@985,300 khaitsamah@1040,250 mirba@1175,330 cam:1060,330,1.7
mirba@1120,320 say:mirba fx1:dustthrow@mirba>nabi
say:mirba fx1:dustthrow@mirba>mirba+-20,-30
shb@1000,360>1090,360 sadzaid@1010,390>1110,400 shb! sadzaid%bow
say:nabi
dekat:sadzaid,mirba@1130,330 sadzaid%bow fx1:hit@mirba

== 9
#uhud! cam:800,470,1 G:M:m:inf:11:6@1460,900>1340,330>800,330 nabi@1440,860>1300,290>800,255 G:Q:q:inf:50:13@780,745 G:KH:q:cav:5:5@1290,700 G:IK:q:cav:5:5@330,700 G:WN:q:howdah:4:4@800,935 abusufyan@790,855
say:nabi
anshar@930,330 say:anshar
anshar- M#10 G:ARC:m:bow:4:4@800,330>1010,533 ibnjubair@800,330>1010,475 cam:1000,400,1.4
say:nabi
say:nabi
nabi%armor nabi! cam:800,290,2
mushab@900,290 mushab%flagm mushab! cam:850,300,2
cam:800,560,1 khalid@1290,640 khalid%kuda ikrimah@330,640 ikrimah%kuda o:flagQ:flagq@1000,700 KH! IK!

== 10
cam:820,300,2.2 G:hadir:m:org:22:75@800,262 hadir*kumpul nabi%sword mushab@950,300 say:nabi
shb@745,290 shb2@860,295
shb- shb2- umar@735,300 zubair@880,320 umar! zubair!
dekat:dujanah,nabi@790,262 say:dujanah
say:nabi
nabi%-sword dujanah%sword say:dujanah
dujanah%redband dujanah!
anshar@700,330 say:anshar
anshar- umar- hadir- dujanah@800,330>800,470 cam:800,420,1.4 nabi@800,255
say:nabi

== 11
cam:980,700,1.6 flagQ- dekat:utsmant,thalhaht,abusad@1120,690 thalhaht%flagq abusufyan@880,720
say:abusufyan
say:abusufyan
say:thalhaht
WN@800,915 hindun@720,870 fx:drum@WN cam:830,800,1.5
say:hindun

== 12
abuamir@560,610 G:AUSQ:q:inf:1:1@560,670 cam:640,600,1.5
abuamir! tag:"al-Fasiq"@560,545
AUSQ! note:abuamir=Janjinya_kepada_Quraisy:_kaumku,_Aus,_akan_berpihak_kepadaku
abuamir@640,500 AUSQ@640,560 say:abuamir
aus@700,385 say:aus
say:abuamir
duel:abuamir,aus@690,420 fx1:stones@abuamir>780,335

== 13
aus- abuamir@590,500 AUSQ- cam:860,480,1 abusufyan@790,855 thalhaht@960,440 utsmant@880,480 abusad@1010,400 dujanah@760,380 zubair@880,290 mushab@910,270 M@820,380 Q@820,380 $BF KH*serbu KH@1185,605 khalid@1185,548 fx1:dust@1250,650
zubair@880,300 say:zubair cam:840,400,1.3 KH*waver fx1:arrows@ARC>KH fx1:arrows@ARC>khalid
say:zubair KH*line KH@1290,700 khalid@1290,640 fx1:dust@1230,640
dujanah@760,400 say:dujanah cam:780,420,1.6
duel:dujanah,musyrik2@720,430 musyrik2~
musyrik2- duel:musyrik,shb@600,450 shb~
shb- zubair@680,360 dekat:musyrik,dujanah@620,440 note:zubair=Doa_az-Zubair:_pertemukanlah_keduanya
musyrik%sword dujanah%shield duel:musyrik,dujanah@620,440
duel:musyrik,dujanah@620,440 musyrik~ fx1:hit@musyrik
musyrik- dujanah%-shield dekat:dujanah,hindun@740,470 zubair@640,410 cam:720,450,1.8
say:zubair
say:dujanah
hindun@720,870 dujanah@700,400 kab@1000,350 musyrik2@950,430 say:musyrik2 cam:910,420,1.6
dekat:mb,musyrik2@930,420 mb! musyrik2%sword KH*serbu KH@1185,605 khalid@1185,548 fx1:dust@1250,650
duel:mb,musyrik2@930,420 musyrik2~ KH*waver fx1:arrows@ARC>KH fx1:arrows@ARC>khalid
mb- dujanah@940,440 say:dujanah KH*line KH@1290,700 khalid@1290,640 fx1:dust@1230,640

== 14
musyrik2- utsmant- thalhaht- abusad- abuamir- kab@1010,330 cam:800,420,1.6 hamzah%sword duel:hamzah,arthah@760,430 arthah%flagq arthah~
arthah%-flagq utsmant@880,440 utsmant%flagq say:utsmant
arthah- duel:hamzah,utsmant@860,430 utsmant~
utsmant%-flagq mushab%-flagm ali@760,350 ali%flagm note:nabi=Perintah_Nabi_ﷺ_kepada_'Ali:_majukan_bendera
-
ali@790,390 say:ali
utsmant- hamzah@640,420 abusad@890,430 abusad%flagq say:abusad
duel:ali,abusad@840,420 abusad~
ali@770,370 ali!
shb@720,390 say:shb
say:ali
sad@720,450 sad%bow sad! fx1:arrows@sad>abusad
abusad- shb- sad- thalhaht@900,430 thalhaht%flagq thalhaht! fx1:shout@thalhaht
duel:zubair,thalhaht@880,420 thalhaht~
say:nabi
say:nabi
thalhaht- ashim@690,350 ashim%bow musafit@790,470 julas@890,450 fx1:arrows@ashim>musafit fx1:arrows@ashim>julas musafit~ julas~
dekat:musafit,sulafah,julas@700,860 say:musafit silsilah:sulafah cam:720,790,1.6
note:sulafah=Nadzar_Sulafah:_akan_minum_khamr_dari_tengkorak_'Ashim
cam:760,430,1.5 ashim! note:ashim=Janji_'Ashim_kepada_Allah:_tidak_menyentuh_orang_musyrik_dan_tidak_disentuh_orang_musyrik
o:flagQ:flagq@870,440 flagQ%fallen tag:7_atau_9_pembawa_bendera_terbunuh@870,500 KH*serbu KH@1185,605 khalid@1185,548 fx1:dust@1250,650
flagQ- shuab@880,430 shuab%flagq KH*waver fx1:arrows@ARC>KH fx1:arrows@ARC>khalid
fx1:clash@shuab+36,0 shuab~ KH*line KH@1290,700 khalid@1290,640 fx1:dust@1230,640
shuab- amrah@880,440 amrah%flagq amrah!
ali! zubair! sad@720,440 sad!

== 15
musafit- julas- sulafah- ashim- sad- kab- amrah- mushab%flagm ali%-flagm hamzah@570,430 ali@770,320 zubair@980,310 dujanah@930,400 cam:700,450,1.5 hanzhalah@680,400 abuamir@600,480 silsilah:hanzhalah
hanzhalah! note:hanzhalah=Malam_itu_malam_pengantinnya
hanzhalah@1470,980>1340,380>690,400 hanzhalah%sword fx1:dust@hanzhalah
susun:hanzhalah,abusufyan@690,440 fx1:clash@hanzhalah+34,0
syaddad@780,400>750,430 syaddad%sword fx1:hit@hanzhalah hanzhalah~
abusufyan@790,855 hanzhalah@690,430 cam:750,390,1.4 say:nabi
card:Istrinya
say:nabi fx1:glow@hanzhalah fx1:water@hanzhalah
dekat:abuamir,hanzhalah@680,430 say:abuamir

== 16
syaddad- hanzhalah- abuamir- hamzah@570,430 hamzah%sword G:HQ:q:inf:7:0@570,425 HQ*kepung fx1:clash@hamzah+38,0 cam:560,500,1.5
wahsyi@330,600>390,640 wahsyi%spear say:wahsyi
o:rockW:rock@420,590 wahsyi@432,628 note:wahsyi=bersembunyi,_menunggu_Hamzah_mendekat
~~ wahsyi! silsilah:jubair
HQ- siba@680,440>640,435 siba%sword say:siba
say:hamzah
duel:hamzah,siba@590,430 siba~
wahsyi! fx1:shout@wahsyi
wahsyi%-spear fx1:spear@wahsyi>hamzah hamzah!
hamzah@540,500 fx1:hit@hamzah
siba- hamzah%-sword hamzah~ dekat:wahsyi,hamzah@540,520 wahsyi%spear
hamzah@540,520 wahsyi@500,540>800,960 say:wahsyi cam:660,740,1.2
hamzah! tag:Asadullah_–_singa_Allah@540,450 cam:540,520,1.8

== 17
#peta! cam:640,820,1.8 wahsyi@600,870 wahsyi! fx1:sparkle@wahsyi
wahsyi@600,880>740,905 tag:Fathu_Makkah@600,835
cam:720,620,1 fx1:path@740,905>560,70 fx1:path@740,905>850,1090 o:q1:question@740,845
q1- dekat:shb3,wahsyi@745,900 say:shb3 cam:740,880,1.6
#nabawi! cam:800,540,1.5 nabi@860,590 wahsyi@790,60>690,590 note:wahsyi=mengucapkan_dua_kalimat_syahadat
say:nabi:1 say:wahsyi:2
say:nabi
say:nabi
wahsyi@560,330 nabi!
#peta! cam:1250,480,2 wahsyi@1185,480 musailamah@1290,480 wahsyi%spear wahsyi%-spear fx1:spear@wahsyi>musailamah
duel:anshar,musailamah@1295,480 musailamah~
wahsyi%spear say:wahsyi
musailamah- anshar- wahsyi%-spear wahsyi@1185,480>560,80 cam:800,400,1

== 18
#uhud rockW- cam:870,380,1.5 mushab@880,320 mushab%sword G:MQ:q:inf:4:4@880,390 MQ*serbu fx1:clash@mushab+34,6
MQ- duel:mushab,ibnuqamiah@890,335 ibnuqamiah%sword mushab~
ibnuqamiah@900,340>820,760 say:ibnuqamiah cam:840,540,1.2
dekat:ubay,mushab@890,335 ubay%kuda ubay! cam:860,420,1.4
ubay- mushab%-flagm mushab%-sword mushab@950,290 ali@700,320 ali%flagm ali!

== 19
fx1:glow@M M@670,610 Q@670,610 cam:820,520,1
nofx M@800,760 M*chaos Q@800,905 Q*flee ibnuqamiah@700,930 KH@1420,900 KH*flee khalid@1420,840 IK@230,900 IK*flee ikrimah@230,840 WN@620,940 WN*flee abusufyan@930,940 hindun@600,880 fx1:dust@800,840 cam:820,760,1.12
Q@800,950 fx1:dust@820,880 Q!
dekat:zubair,hindun@690,860 zubair@740,800 hindun@600,930 say:zubair
WN@620,940>430,420>400,250 hindun@560,900 card:al-Bara'

== 20
o:gh:harta@830,880 cam:1010,650,1.4 ARC! ibnjubair!
pemanah@1060,515 say:pemanah
say:ibnjubair
say:pemanah
ARC#1 G:ARC2:m:bow:3:3@1010,533>920,760 pemanah@1010,533>980,740 cam:1010,640,1.25
ibnjubair! ARC! note:ibnjubair=Tetap_di_tempatnya_bersama_sedikit_orang
card:Ibnu_'Abbas M*chaos ARC2*chaos
card

== 21
pemanah- cam:1200,520,1.2 khalid@1400,600 KH*line KH@1400,660 khalid!
KH*serbu KH@1400,660>1210,480>1020,400 khalid@1400,600>1210,420>1020,340 fx1:clash@ibnjubair ARC- ibnjubair~ fx1:dust@1200,470
gh- ARC2- KH@860,590 khalid@860,525 Q@800,750 M@800,750 $BF IK*serbu IK@470,720 ikrimah@470,660 abusufyan@800,960 WN@800,985 WN*line hindun@690,960 ibnuqamiah@820,700 cam:820,680,1
G:SM:m:inf:6:3@620,620 SM*serbu fx1:clash@SM SM!
say@1010,515/Teriakan_Iblis fx1:shout@1010,525 cam:900,620,1
fx1:clash@SM fx1:clash@SM+40,20 SM!
yaman@640,600 SM@yaman+0,-48 hudzaifah@500,590 say:hudzaifah cam:600,600,1.8
fx1:clash@yaman+26,-20 yaman~ silsilah:yaman
say:hudzaifah
SM- tsabit@760,660 tsabit~ tsabit! cam:680,640,1.5
dekat:hudzaifah,yaman@620,600 note:hudzaifah=Menyedekahkan_diyat_ayahnya_kepada_kaum_muslimin
~~ card:Ibnul_Qayyim=*

== 22
hudzaifah- yaman- tsabit- nabi@1000,275 ali@870,320 cam:860,600,1.05 say@1010,515/Teriakan_setan fx1:shout@1010,525
fx1:shout@1010,525
M! fx1:shout@M
M#4 G:F1:m:inf:2:2@800,740>560,240 F1*flee G:F2:m:inf:2:2@800,740>1420,950 F2*flee G:F3:m:inf:2:2@800,740>960,130 F3*flee cam:860,540,1
utsman@800,740>1120,680>1510,420 tag:ke_timur,_al-Jal'ab_→@1480,355
say:nabi utsman!
card
card:Ibnu_'Umar
F1- F2- F3- utsman- G:duduk:m:inf:3:3@620,400 duduk*sit umar@575,350 thalhah@670,350 cam:640,400,1.8
anas@800,520>700,430 anas%sword say:anas
say:umar
say:anas
card
~~ shb@610,500 anshar@760,540 anshar%wounded say:shb:1 say:anshar:2 cam:680,460,1.8

== 23
anas! cam:680,420,2
say:anas
say:anas
dekat:sadmuadz,anas@740,440
say:anas
anas@780,600 G:AQ:q:inf:5:5@anas+0,45 AQ*serbu fx1:clash@anas+34,6 cam:760,570,1.6
anas~ fx1:hit@anas
AQ- dekat:rubayyi,anas@780,600 rubayyi!
card

== 24
duduk- umar- thalhah- sadmuadz- rubayyi- anas- ali- cam:850,400,1.6 nabi@840,335 G:EN:q:inf:9:0@840,660>840,330 EN*kepung utbah@750,400 ibnsyihab@930,420 ibnuqamiah@1000,370 khalid@1260,640 KH@1260,700
fx1:stones@utbah>nabi nabi!
nabi%wounded
utbah! ibnsyihab! ibnuqamiah!
utbah! fx1:stones@utbah>nabi
dekat:nabi,ibnsyihab@840,335 ibnsyihab%sword fx1:hit@nabi
ibnsyihab@930,420 dekat:nabi,ibnuqamiah@840,335 ibnuqamiah%sword fx1:hit@nabi
fx1:hit@nabi
ibnuqamiah@980,400 nabi@840,345 o:pit:pit@840,358
dekat:ali,nabi,thalhah@840,325
ali@740,300 thalhah@930,310 dekat:maliksinan,nabi@830,335
say:nabi
card
-
say:nabi
maliksinan- sad@700,340 say:sad silsilah:waqqash
say:nabi
utbah!
dekat:nabi,ibnsyihab@840,335 say:ibnsyihab
dekat:ibnsyihab,shafwan@970,440 say:ibnsyihab

== 25
shafwan- sad- abubakr@470,330>620,330 say:abubakr cam:820,360,1.5 nabi@840,335 thalhah@880,400 thalhah%sword fx1:clash@thalhah+34,4
say:abubakr
ubaidah@1380,330>1000,330
dekat:abubakr,nabi,ubaidah@840,335 ali@700,280
say:nabi
abubakr!
say:ubaidah
abubakr@740,320 dekat:nabi,ubaidah@840,335 ubaidah!
fx1:sparkle@nabi
fx1:sparkle@nabi ubaidah!
ubaidah! tag:"orang_ompong_yang_paling_tampan"@860,270
o:pit2:pit@960,412 thalhah%-sword thalhah%wounded dekat:abubakr,thalhah,ubaidah@960,395 thalhah!
-
say:abubakr

== 26
pit- pit2- cam:840,390,1.5 abubakr@600,290 ubaidah@1080,290 ali- utbah- ibnsyihab- ibnuqamiah@1040,430 EN@840,370 a1@770,395 a2@810,412 a3@855,415 a4@900,400 a5@765,335 a6@915,340 a7@840,275 thalhah@910,285 sad@770,290 nabi@840,335
EN! say:nabi
a1@775,455 fx1:clash@a1+18,4 a1~
nabi! a2@835,465 fx1:clash@a2+18,4 a2~
a3@880,455 a4@920,430 a5@730,400 a6@945,385 a7@800,440 fx1:clash@a3+18,4 fx1:clash@a5+-18,4 a3~ a4~ a5~ a6~ a7~
say:nabi thalhah! sad!
~~ card:Dua_cara_membaca=*
say:thalhah
say:nabi
thalhah%sword susun:nabi,thalhah@840,350 fx1:clash@thalhah+38,8
say:thalhah thalhah%wounded
say:nabi
card:Qais_bin_Abi_Hazim
say:nabi
thalhah@930,350 sad%bow dekat:sad,nabi@825,335 fx1:arrows@sad>800,495 say:nabi
card:'Ali
fx1:arrows@sad>790,495 sad!
sad@740,400 o:ang1:angel=Jibril@nabi+-80,0 o:ang2:angel=Mika'il@nabi+80,0
~~ ang1! ang2!
ang1- ang2- abuthalhah%bow susun:nabi,abuthalhah@840,355 abuthalhah%bow abuthalhah%shield fx1:arrows@abuthalhah>860,505 fx1:arrows@810,505>abuthalhah
say:abuthalhah
abuthalhah! note:abuthalhah=dua_atau_tiga_busur_patah_hari_itu
say:nabi
abuthalhah@760,400 susun:nabi,dujanah@840,355 dujanah%arrows fx1:arrows@830,510>dujanah
nabi%bow dujanah@920,410 dekat:nabi,qatadah@845,335 fx1:arrows@nabi>850,500 qatadah!
nabi%-bow ummuumarah@480,330>640,440 fx1:water@ummuumarah
ummuumarah%sword ummuumarah@775,420 fx1:clash@ummuumarah+-38,6
ibnuqamiah@1000,430>910,440 say:ibnuqamiah
duel:ummuumarah,ibnuqamiah@850,440
fx1:hit@ummuumarah ummuumarah%wounded
duel:ummuumarah,ibnuqamiah@850,440 ibnuqamiah%armor
abdurrahman@700,430 abdurrahman%wounded abdurrahman!
G:luka:m:org:8:4@600,440 luka*sit dekat:aisyah,ummusulaim@600,390 fx:water@luka cam:760,390,1.5
~~ ummusalith@690,360 ummusalith! fx1:water@luka
~~ hamnah@690,380 hamnah! fx1:water@luka
dekat:pemuda,nabi@830,335 say:pemuda:1 say:nabi:2
pemuda@800,470 fx1:clash@pemuda+20,4 pemuda~

== 27
fx1:zzz@nabi+-60,-20 fx1:zzz@abuthalhah fx1:zzz@sad fx1:zzz@luka cam:800,390,1.5
say:abuthalhah fx1:zzz@abuthalhah
card
card:Ibnu_Mas'ud

== 28
luka- aisyah- ummusulaim- qatadah@770,400 fx1:arrows@760,520>qatadah fx1:hit@qatadah cam:830,370,2.1
dekat:nabi,qatadah@840,335 fx1:glow@qatadah nabi!
fx1:sparkle@qatadah
qatadah!
card:Putra_Qatadah
-

== 29
kab@720,320 cam:800,370,1.6
dekat:kab,nabi@820,335 kab! fx1:sparkle@nabi
say:kab
nabi! note:nabi=Isyarat_Nabi_ﷺ:_diam
nofx EN- a1- a2- a3- a4- a5- a6- a7- pemuda- ibnjubair- ibnuqamiah- Q*chaos Q@800,800 M#9 M*line M@820,340 KH*line IK*line nabi@820,150 abubakr@740,190 umar@880,195 ali@700,240 thalhah@920,240 zubair@810,235 harits@960,200 harits%spear kab@640,250 sad@740,290 abuthalhah@850,290 dujanah@910,290 qatadah@660,300 ummuumarah@600,290 abdurrahman@990,290 ubaidah@1010,240 cam:820,260,1.5
abubakr! umar! ali! thalhah! zubair! harits!
sad! sadmuadz@690,190 dekat:sadmuadz,nabi,sad@820,155
fx1:glow@nabi
sadmuadz@690,190 sad@740,290 nabi@820,150 say:nabi

== 30
#makkah! cam:800,640,1.8 dekat:nabi,ubay@800,640 say:ubay
say:nabi
#uhud cam:860,360,1.3 M@640,370 ubay@1040,620>1000,480 ubay%kuda ubay%armor say:ubay
ubay@930,330
shb@860,230 say:shb
say:nabi
dekat:harits,nabi@820,155 harits%-spear nabi%spear
nabi! fx1:shout@nabi
ubay! note:ubay=Ada_celah_di_antara_baju_besi_dan_topi_besinya
dekat:nabi,ubay@840,190 nabi%spear fx1:hit@ubay ubay!
nabi%-spear nabi@820,150 ubay@950,400 ubay%-kuda fx1:shout@ubay cam:880,330,1.4
dekat:qfriend,ubay@980,430 say:qfriend
say:ubay
say:ubay
#peta! cam:540,700,1.5 ubay@640,410>560,600>470,740 ubay~
#uhud ubay- qfriend- cam:820,260,1.4 say:nabi

== 31
shb- cam:815,180,2 ali@740,110 ali%shield note:ali=Perisai_diisi_air_dari_Mihras
dekat:ali,nabi@810,160 nabi! note:nabi=Airnya_berbau,_beliau_tidak_meminumnya
fx1:water@nabi
dekat:ali,nabi,fathimah@815,165 fx1:water@nabi
nabi!
fathimah! fx1:fire@fathimah+34,20 fx1:sparkle@nabi note:fathimah=Abu_tikar_yang_dibakar_ditempelkan_ke_luka
ali@740,230 ali%-shield nabi@820,150 fathimah@730,170 khalid%kuda khalid@1330,200>1170,70 G:KH2:q:cav:4:4@1330,250>1180,115 cam:980,170,1.4
say:nabi
umar%sword umar@1070,110 G:MJ:m:inf:3:3@1060,150 MJ*serbu fx1:clash@umar+38,0 KH2@1180,115>1330,260 khalid@1170,70>1370,200
~~ KH2@1180,115 khalid@1170,70 sad@1010,160 sad%bow sad! fx1:arrows@sad>KH2
KH2- MJ- umar@900,230 umar%-sword khalid@1290,640 o:batu:rock@900,112 nabi@850,155 note:nabi=Hendak_naik,_tetapi_lemas_dan_berat_oleh_dua_baju_besi cam:850,190,1.9
susun:nabi,thalhah@885,125
say:nabi
batu- zubair- harits- kab- sad- abuthalhah- dujanah- qatadah- ummuumarah- abdurrahman- ubaidah- sadmuadz- fathimah- thalhah- umar- ali- abubakr- M- nabi@820,330 nabi*sit G:shalat:m:org:60:12@820,235 shalat*sit cam:820,290,1.6
say:nabi

== 32
shalat- nabi@820,150 G:M:m:inf:9:6@820,390 G:Q:q:inf:34:13@820,390 $BF cam:700,470,1.4 quzman@560,480 quzman!
card:Rasulullah_ﷺ
quzman%sword G:QZ:q:inf:7:0@560,475 QZ*kepung fx1:clash@quzman+36,4 quzman!
QZ- quzman%-sword quzman@560,480>900,680>1380,900 quzman%wounded cam:1200,780,1.3
dekat:shb,quzman@1380,900 say:shb
say:quzman
quzman~
~~ card:Pelajarannya=*
#madinah! cam:1150,700,1.6 mukhairiq@1130,700 mukhairiq!
G:yhd:y:org:14:4@1230,730 yahudi@1200,700 mukhairiq!
say:mukhairiq
say:yahudi
mukhairiq%sword say:mukhairiq
say:mukhairiq
#uhud quzman- shb- cam:640,470,1.6 mukhairiq@640,450 mukhairiq%sword G:QZ:q:inf:5:5@640,500 QZ*serbu fx1:clash@mukhairiq+36,4 mukhairiq~
QZ- card:Rasulullah_ﷺ
#madinah yahudi- yhd- mukhairiq- o:kebun:garden@1150,380 kebun! cam:1150,500,1.4
-
#uhud mukhairiq- cam:880,450,1.6 ushairim@860,440
card:Abu_Hurairah
ushairim!
ushairim%sword G:QZ:q:inf:5:5@860,490 QZ*serbu fx1:clash@ushairim+36,4 ushairim%wounded
QZ- M- Q- ushairim%-sword G:cari:m:org:7:4@940,480 dekat:asyhal,ushairim@870,440 say:asyhal
say:asyhal
say:ushairim
ushairim~
card:Rasulullah_ﷺ
#madinah! cam:620,640,1.8 amrjamuh@600,640
G:ptr:m:org:4:4@690,660 putra@670,630 putra!
dekat:putra,amrjamuh@620,640 say:putra
#nabawi! cam:800,560,1.5 nabi@800,580 amrjamuh@790,80>760,470 say:amrjamuh
say:nabi
putra@790,60>860,470 say:nabi
#uhud ushairim- asyhal- cari- G:M:m:inf:9:6@820,390 G:Q:q:inf:34:13@820,390 $BF cam:740,480,1.6 amrjamuh@740,460 amrjamuh%sword G:QZ:q:inf:5:5@740,510 QZ*serbu fx1:clash@amrjamuh+36,4 amrjamuh~
~~ #madinah! cam:620,640,1.8 khaitsamahs@600,640 khaitsamahs!
~~ #madinah! cam:620,640,1.8 dekat:khaitsamahs,sadkh@620,640 note:sadkh=Undian_jatuh_kepadanya,_dan_ia_gugur_di_Badr
~~ #mimpis! cam:800,500,1.3 di:Mimpi_Khaitsamah o:kb:garden@960,420 sadkh@900,460 khaitsamahs@660,620 fx1:zzz@khaitsamahs fx1:glow@sadkh say:sadkh
~~ #uhud! cam:760,440,1.5 G:M:m:inf:9:6@820,390 G:Q:q:inf:34:13@820,390 $BF khaitsamahs@670,470 khaitsamahs%sword fx1:clash@khaitsamahs+36,4 khaitsamahs~
QZ- amrjamuh- pemuda@800,470 pemuda~ pemuda! cam:800,470,1.8
pemuda! fx1:sparkle@pemuda

== 33
pemuda- M- Q- cam:570,540,1.5 hindun@700,760>560,540 dekat:hindun,hamzah@550,520 G:WN2:q:org:6:3@680,590 hamzah!
hindun!
wahsyi%spear wahsyi@760,640>640,500 dekat:hindun,wahsyi@620,470 hamzah@540,540 wahsyi!
wahsyi@690,440 dekat:hindun,hamzah@545,530 hamzah!
dekat:wahsyi,hamzah@545,530 hindun@660,520 hamzah!
wahsyi@720,480 o:rockH:rock@640,660 hindun@640,632 hamzah@540,530 say:hindun cam:600,600,1.5
note@790,600=Hindun_binti_Utsatsah_membalas_syairnya
WN2- wahsyi- rockH- hindun- dekat:abusufyan,hamzah@545,530 abusufyan%spear hulais@420,570 say:abusufyan
say:hulais
say:abusufyan

== 34
hulais- abusufyan%-spear hamzah@540,520 abubakr@745,185 umar@890,190 abusufyan@1120,700>1010,500 cam:980,310,1.4
say:abusufyan
nabi! note:nabi=Nabi_ﷺ_melarang_menjawab
say:abusufyan
say:abusufyan
say:abusufyan
umar@930,240 say:umar
say:abusufyan
say:abusufyan
say:abusufyan
say:nabi
shb@760,250 say:shb
say:nabi
say:abusufyan
say:nabi
say:umar
say:abusufyan
say:nabi
dekat:umar,abusufyan@990,500 say:abusufyan
say:umar
say:abusufyan
umar@900,230 abusufyan@1010,500>1000,860 say:abusufyan cam:900,480,1.1
say:shb

== 35
ali@860,260 cam:840,330,1.5 say:nabi
say:nabi
say:nabi
#peta! cam:600,560,2.2 G:QR:q:cav:4:4@600,490>560,600 ali@640,480>600,535 tag:menuju_Makkah_↓@520,650

== 36
#uhud KH- IK- WN- abusufyan- ikrimah- khalid- shb- ali- abubakr- umar- G:saf:m:org:75:15@820,235 nabi@820,330 cam:820,290,1.6 say:nabi
saf!
say:nabi
say:nabi
say:nabi

== 37
saf*kumpul saf#24 saf@820,320 cam:780,400,1.2 say:nabi
pencari@860,350 pencari!
sadrabi@640,480 sadrabi%wounded saf- pencari@840,350>700,460 cam:670,470,1.8
dekat:pencari,sadrabi@660,480 say:pencari
say:sadrabi
~~ say:sadrabi
say:sadrabi
say:sadrabi
sadrabi~
sadrabi!

== 38
pencari- sadrabi- nabi@760,380>580,500 dekat:nabi,hamzah@555,520 cam:555,510,1.9
hamzah!
say:nabi
say:nabi
shb@650,500 G:hdr:m:org:16:4@690,520 say:shb
card
nabi! note:nabi=Memaafkan,_bersabar,_dan_melarang_mutilasi
.
nabi! note:nabi=Di_setiap_khutbah:_perintah_bersedekah,_larangan_mutilasi
say:nabi
say:nabi
silsilah:susuan

== 39
shb- hdr- shafiyyah@1460,960>1000,640>760,600 cam:640,560,1.4
say:nabi
zubair@640,540 zubair! silsilah:shafiyyah
dekat:zubair,shafiyyah@730,590
say:shafiyyah
say:zubair
say:shafiyyah
nabi@470,470 zubair@680,570 dekat:hamzah,shafiyyah@560,520 say:nabi
o:kain:cloth@shafiyyah+38,24 say:shafiyyah
ansharm@560,590 ansharm~ ansharm!
ansharm!
o:kain2:cloth@ansharm+40,0 kain@hamzah+-30,24
tag:kedua_kain_diundi@550,650
kain@hamzah+0,14 kain2@ansharm+0,10
zubair- shafiyyah- nabi@880,310 dekat:nabi,mushab@930,300 mushab! cam:930,330,1.8
say:nabi
card:'Abdurrahman_bin_'Auf

== 40
hamzah! cam:560,520,1.6
nabi@720,470 nabi! cam:700,510,1.5 note:nabi=Perintah:_lepaskan_besi_dan_kulit_dari_para_syuhada
say:nabi
say:nabi
~~ say:nabi
-
~~ hamzah- o:gk1:grave@560,600 o:gk2:grave@620,600 o:gk3:grave@680,600 nabi@620,500 nabi! note:nabi=Mendoakan_ahli_Uhud_menjelang_wafat cam:640,540,1.7
o:g1:grave@650,580 o:g2:grave@700,580 o:g3:grave@750,580 nabi!
say:nabi
o:g4:grave@800,580 nabi! note:nabi=Dua_sahabat_yang_bersahabat_erat:_satu_liang
G:carry:m:org:5:3@830,540>1250,800 cam:880,580,1.2
say:nabi carry@850,530
penyeru@790,500 say:penyeru
carry- abdamr@860,450 abdamr~ dekat:jabir,abdamr@860,450 jabir! cam:790,520,1.5
say:nabi
dekat:sad,abdjahsy@900,430 note@900,370=Keduanya_berdoa_sebelum_perang,_dan_doa_keduanya_dikabulkan
abdjahsy@1000,400 sad%sword duel:sad,musyrik@900,430 musyrik%kuda musyrik~ note:sad=Doanya:_bertemu_penunggang_kuda_musyrik_dan_mengalahkannya
musyrik- abdjahsy~ abdjahsy! sad@840,400 note:abdjahsy=Doanya:_terbunuh_di_jalan_Allah

== 41
#madinah! cam:560,640,2 dekat:abdamr,jabir@560,650
~~ #mimpis! cam:800,500,1.4 di:Mimpi_'Abdullah_bin_'Amr mubasysyir@920,440 abdamr@680,600 fx1:zzz@abdamr fx1:glow@mubasysyir say:mubasysyir
say:abdamr
say:abdamr
#uhud penyeru- kain- kain2- ansharm- abdjahsy- sad- jabir- abdamr@760,440 abdamr~ cam:760,460,1.5
abdamr- o:g5:grave@850,580 g5! cam:780,540,1.5
jabir@860,540 tag:enam_bulan_kemudian@850,635
g5!
jabir!
say:nabi
card:Allah_Ta'ala_kepada_ayah_Jabir
tag:40_tahun_lebih_kemudian_(masa_Mu'awiyah)@740,650 G:pekerja:x:org:8:4@690,620
g1! g2! g3! g4!
pekerja@580,570 hamzah! fx1:sparkle@hamzah note:hamzah=Sekop_mengenai_kakinya,_darah_pun_mengalir cam:600,540,1.6

== 42
pekerja- cam:800,660,1.2 big:49
big:70
big:65
big:65_+_5_=_70
card
big:22_·_16_·_19
big:1_tawanan

== 43
#jalan! cam:800,600,1 G:M:m:inf:9:4@800,-60>800,490 nabi@800,40>800,640
hamnah@640,880>730,690 hamnah!
dekat:nabi,hamnah@790,650 silsilah:hamnah1 cam:760,620,1.3
silsilah:hamnah2 hamnah!
silsilah:hamnah3 fx1:tears@hamnah hamnah!
say:nabi
hamnah- nabi@800,680 M@800,530 wanitadinar@960,860>900,740 wanitadinar! silsilah:dinar cam:800,660,1.2
say:wanitadinar
shb@850,720 say:shb
say:wanitadinar
shb- dekat:nabi,wanitadinar@830,690 say:wanitadinar
#nabawi! cam:1060,590,1.8 dekat:nabi,fathimah@1070,600 fathimah%sword say:nabi
dekat:ali,fathimah@1060,600 nabi@950,570 ali%sword say:ali
say:nabi
nabi! note:nabi=Beliau_juga_menyebut_'Ashim_bin_Tsabit_dan_al-Harits_bin_ash-Shimmah

== 44
#madinah! cam:1100,520,1.4 G:ratap:w:org:26:0@1190,470 ratap*bicara nabi@1000,560 fx1:tears@ratap
nabi! fx1:tears@nabi
say:nabi
sadmuadz@1080,520 usaid@1100,600 note:sadmuadz=Menyuruh_para_wanita:_menangisi_paman_Rasulullah_ﷺ
#nabawi! cam:800,330,1.5 G:ratap:w:org:24:8@790,170 nabi@790,290
say:nabi
say:nabi
say:nabi
-

== 45
#madinah! cam:800,600,1 G:mun:h:org:16:0@560,690 mun*bicara G:mun2:h:org:12:0@990,690 mun2*bicara G:dk:m:org:20:0@800,690 dk*sit
fx1:boil@800,560
G:yhd:y:org:14:0@1230,730 yhd*bicara yahudi@1225,700 say:yahudi
ibnubay@600,670 say:ibnubay
card
#nabawi! nabi@800,735 G:jamaah:m:org:105:15@800,540 ibnubay@860,650 cam:800,600,1.5
jamaah*waver shb@800,620 dekat:shb,ibnubay@840,640 say:shb
jamaah*line shb- ibnubay@860,640>600,560 say:ibnubay
anshar@530,590 say:anshar
say:ibnubay
~~ #peta! cam:760,640,1 G:as:x:org:10:5@960,470 G:hz:x:org:10:5@730,850 tag:Bani_Asad@960,530 tag:Hudzail@740,905 fx1:path@920,465>700,450 fx1:path@720,820>665,490

== 46
big:Sabtu,_pertengahan_Syawwal_3_H
cam:800,540,1.4 jamaah- anshar- ibnubay- nabi@800,560 G:MH:m:org:60:70@800,560 MH*kumpul fx1:shout@nabi note:nabi=Seruan:_kejar_musuh!
MH! note:nabi=Yang_boleh_berangkat_hanya_yang_ikut_perang_Uhud
dekat:nabi,ibnubay@800,560 say:ibnubay
ibnubay- dekat:nabi,jabir@800,560 jabir! note:jabir=Kemarin_ayahnya_menyuruhnya_menjaga_saudari-saudarinya
MH! jabir@920,560 nabi@800,560 note:nabi=Tujuannya:_agar_musuh_tahu_kaum_muslimin_masih_kuat
saudara@700,480 saudara! note:saudara=Dua_bersaudara_yang_terluka:_yang_lebih_ringan_lukanya_menggendong_saudaranya
#peta! cam:620,480,2.4 G:MH:m:inf:8:4@660,450>612,545 nabi@660,440>612,512
ibnumaktum@672,445 ibnumaktum!
mabad@720,600>660,545 mabad!
say:mabad
mabad@650,545>575,600 abusufyan@545,600 G:QR:q:cav:4:4@540,655 cam:590,570,2.2
say:abusufyan
dekat:abusufyan,mabad@560,600 say:abusufyan
say:mabad
say:mabad
say:mabad
fx1:shout@mabad mabad!
QR*waver abusufyan! note:abusufyan=Mengurungkan_niat
mabad- G:aq:x:cargo:3:3@430,560>485,625 qais@430,540>500,600
say:abusufyan
aq@485,625>660,560 qais@500,600>650,530 cam:620,520,2.3 QR@600,880 abusufyan@600,840
say:nabi
card:Ibnu_'Abbas
card
card:'A'isyah
~~ #nabawi! cam:800,560,1.5 nabi@800,540 G:sm:m:org:36:64@800,540 sm*kumpul sm! tag:70_orang@800,680
~~ #madinah! cam:800,560,1.3 nabi@800,540 G:sm:m:org:96:70@800,540 sm*kumpul sm! tag:630_orang@800,700
dekat:nabi,abuazzah@605,515 abuazzah!
say:abuazzah
say:nabi
say:nabi
nabi@612,512 abuazzah@555,530 abuazzah~
dekat:utsman,muawiyahm@700,500 note:utsman=Meminta_jaminan_aman_untuknya:_paling_lama_tiga_hari
utsman- dekat:zaidharitsah,muawiyahm,ammar@715,540 muawiyahm~
zaidharitsah- ammar- muawiyahm- abuazzah- aq- qais- MH@655,478 nabi@660,440 cam:660,440,2.4

== 47
~~ #uhud! cam:880,450,1.2 G:M:m:inf:12:6@800,360 G:AR:m:bow:8:8@1010,533>890,420 AR! fx1:path@1000,530>890,430
~~ #badr! cam:800,560,1.1 G:M:m:inf:10:10@735,470 G:Q:q:inf:18:9@800,650>800,800 Q*flee fx1:dust@800,700 M!
~~ card:Hikmahnya=*
~~ card
~~ #nabawi! cam:800,560,1.6 nabi@800,560 G:jm:m:org:44:70@800,560 jm*kumpul fx1:glow@nabi
~~ card:Hikmahnya=*
~~ #uhud! cam:700,560,1.8 o:g1:grave@620,560 o:g2:grave@690,560 o:g3:grave@760,560 o:g4:grave@655,620 o:g5:grave@725,620 fx1:glow@690,580
~~ #uhud! cam:700,560,1.8 hamzah@560,560 mushab@690,560 abdjahsy@820,560 hamzah~ mushab~ abdjahsy~ fx1:glow@690,560

`;
