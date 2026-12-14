/*
NASKAH ADEGAN — PERJANJIAN HUDAIBIYAH.  Panduan lengkap penulisannya ada di kepala data/uhud/naskah.js.
Setiap blok "== N" = bagian N di ../kisah-hudaibiyah.md; satu baris = satu butir (urut). "." = tanpa perubahan, "-" = hanya di panel, "~~" = sisipan.
Satu bingkai pasukan muslim ~ 125 orang. Unta = bingkai "cargo". 'Urwah, Suhail, Khalid, dan Mikraz digambar merah karena saat itu masih di pihak Quraisy.
Latar: #hudaibiyah · #tsaniyah (Tsaniyyatul Murar) · #jalanhud (Madinah–Makkah) · #fath (Makkah) · #kabah · #nabawi · #madinah · #utara · #samur · #lembah, #rumah (beri di:Nama)
Titik #hudaibiyah: perkemahan 450,520 · sumur 700,740 · pohon samurah 960,400 · tempat berunding 800,560 · batas tanah haram x 1370 · utusan Quraisy datang dari timur 1300,600
Titik #tsaniyah: 'Usfan di utara · jalan 900,-120 > 700,90 > 720,250 > 860,450 > 820,650 · tanah datar 800,800
Titik #jalanhud: Madinah 960,60 · Dzul Hulaifah 925,108 · Ghaiqah 618,440 · 'Usfan 826,740 · Kura'ul Ghamim 852,785 · Marr 886,828 · Hudaibiyah 868,884 · Makkah 930,880
*/
K('hudaibiyah').makro={
KMQ:'o:k1:kemah@560,360 o:k2:kemah@700,300 o:k3:kemah@900,300 o:k4:kemah@1040,360 G:Q:q:org:34:60@800,500 Q*kumpul'};
K('hudaibiyah').naskah=String.raw`
== intro
#hudaibiyah! cam:840,480,1 nabi@800,560 G:M:m:org:60:12@620,600 cover

== 1
#madinah! cam:800,700,1.2 nabi@800,640>790,840 nabi! G:M:m:org:56:8@800,460>800,690 fx1:path@800,860>780,960>740,1060
nabi! note:nabi=Umrah,_bukan_perang
#madinah! cam:800,560,1.8 numailah@800,600 numailah!
#lembah! di:Kampung_Badui cam:800,500,1.5 o:k1:kemah@900,330 o:k2:kemah@1030,400 o:k3:kemah@1040,540 G:bd:x:org:18:6@920,500 shb@800,900>720,520 shb! bd*waver bd! note@930,560=Berlambat-lambat
card bd!
#kabah! di:Mimpi_Nabi_ﷺ cuaca:malam cam:800,520,1.4 nabi@800,600 G:M:m:org:24:12@800,540 G:Tb:m:org:16:2@660,440 G:Tt:m:org:16:2@955,440 fx1:glow@800,480 nabi!
#lembah! di:Dzulhulaifah cam:800,500,1.6 nabi@720,480 G:hd:m:cargo:12:4@900,480 o:kl:kalung@800,560 nabi! kl! hd! G:M:m:org:30:10@700,640
hd! tag:70_unta_kurban@900,420
o:sj:senjata@600,500 sj!
#jalanhud! cam:870,860,2 fx1:glow@868,884 tag:±_22_km@900,935

== 2
#lembah! di:Dalam_perjalanan cam:800,500,1.5 nabi@800,700 G:M:m:org:80:10@800,420 jabir@980,560 jabir! note:jabir=1.400_orang;_dalam_riwayat_lain_1.500
jabir- ibnabiaufa@980,560 ibnabiaufa! note:ibnabiaufa=1.300_orang
-
#lembah! di:Unta_kurban cam:800,510,1.9 G:hd:m:cargo:1:1@800,430 G:tj:m:org:7:7@800,540 hd! tj! tag:1_unta@800,385 tag:7_orang@800,590
-
#lembah! di:Dalam_perjalanan cam:800,500,1.5 nabi@800,700 G:M:m:org:80:10@800,420 M! big:1.400_orang

== 3
#lembah! di:Setelah_shalat_Subuh cuaca:senja cam:800,540,1.6 nabi@800,640 G:M:m:org:66:33@800,470 say:nabi
cuaca:hujan o:aw:awan@690,330 say:nabi
cuaca:senja aw- say:nabi
#jalanhud! cam:740,330,1.6 abuqatadah@825,203>745,250>680,340>690,420 G:kw:m:org:4:2@850,215>760,255>705,350>745,430 abuqatadah! fx1:path@820,210>745,250>665,345>628,430
#lembah! di:Ghaiqah,_dekat_pesisir cam:800,520,1.8 abuqatadah@760,500 abuqatadah%spear o:dg:daging@820,580 G:kw:m:org:5:3@900,540 abuqatadah! dg!
#lembah! di:Dalam_perjalanan cam:800,530,1.8 nabi@700,520 abuqatadah@920,470 abuqatadah%spear rmb@920,620 o:dg:daging@810,600 say:nabi:1 say:rmb:2

== 4
#jalanhud! cam:880,470,1.1 khz@930,115>862,165>712,288>650,335>760,590>820,735 khz! fx1:path@920,120>862,165>745,240>655,330>690,470>760,590>820,735
#lembah! di:Ghadir_al-Asythath cam:800,520,1.7 o:tl:telaga@800,640 nabi@700,480 khz@940,490 G:M:m:org:24:8@640,360 say:khz
~~ #lembah! di:'Usfan cam:800,520,1.8 dekat:nabi,bisyr@800,510 bisyr! G:M:m:org:24:8@760,340
#fath! cam:470,320,1.5 G:Q:q:inf:40:10@390,235 o:k1:kemah@250,170 o:k2:kemah@320,130 o:k3:kemah@470,140 Q! note@640,270=Bersumpah:_beliau_tidak_akan_masuk
#jalanhud! cam:880,800,1.9 khalid@930,880>886,828>800,800 khalid%kuda G:kv:q:cav:10:5@960,890>915,845>785,750 khalid! fx1:path@920,872>886,828>860,792 tag:±_64_km@905,735
#lembah! di:Ghadir_al-Asythath cam:800,540,1.7 nabi@800,520 G:sh:m:org:40:70@800,520 sh*kumpul say:nabi
abubakr@880,500 say:abubakr
say:nabi
say:nabi

== 5
#lembah! di:'Usfan cam:800,500,1.3 nabi@800,400 G:M:m:inf:22:11@800,300 khalid@800,760 khalid%kuda G:Q:q:cav:24:12@800,690 khalid! Q!
G:M:m:org:48:24@800,320 nabi@800,400 qr@880,660 say:qr M! Q!
nabi! fx1:nur@800,370 M! tag:Turun_ayat_shalat_khauf@800,240
G:M:m:org:24:24@800,290 G:s1:m:org:24:24@800,350 s1*sit tag:Berjaga@470,290 tag:Sujud@470,350 M! s1! cam:800,480,1.5
-

== 6
#lembah! di:'Usfan cam:800,520,1.8 nabi@740,500 aslam@880,510 G:M:m:org:24:6@580,560 say:nabi aslam!
-
#tsaniyah! cam:780,180,1.3 nabi@860,-160>760,60 G:M:m:org:60:5@920,-420>790,-60 nabi! fx1:path@740,110>715,240>810,390
#tsaniyah! cam:800,720,1.5 nabi@850,470>800,700 G:M:m:org:60:6@820,300>800,560 say:nabi
#tsaniyah! cam:790,80,1.5 nabi@850,-60 G:M:m:org:40:5@900,-220 say:nabi
G:kh:m:cav:10:2@880,-100>735,190 kh! fx1:dust@750,130 cam:790,90,1.5 tag:Bani_al-Khazraj@735,290
#tsaniyah! cam:800,760,1.6 nabi@740,720 G:M:m:org:40:8@680,830 badui@1010,780 G:un:x:cargo:1:1@1120,740 say:nabi un!
shb@950,770 say:badui cam:900,760,1.8
#jalanhud! cam:880,830,2 khalid@852,785>886,828>930,868>940,905 khalid%kuda G:kv:q:cav:8:4@835,765>870,810>930,870>960,955 khalid! fx1:dust@862,800 fx1:path@862,795>886,828>920,868
#tsaniyah! cam:780,160,1.7 nabi@860,-60>750,130 o:pl:pelana=al-Qashwa'@752,240 G:M:m:org:36:5@900,-200 pl! nabi!
shb@850,60 kata@850,60/Orang-orang
shb- say:nabi
say:nabi
pl- G:un:m:cargo:1:1@750,190>730,290 un! nabi@750,130>735,240 nabi! cam:780,220,1.7

== 7
#hudaibiyah! cam:660,620,1.5 nabi@760,40>780,400>760,640 G:M:m:org:60:12@800,20>760,330>620,600 nabi! fx1:path@790,180>760,400>720,690
nabi@620,690 o:ph:panah1@700,730 fx1:water@700,715 nabi! ph! cam:680,690,1.9 M@500,600
ph- najiyah@700,730 najiyah%arrows najiyah! fx1:water@715,745 tag:atau_al-Bara'@700,690
najiyah- o:bj:bejana@700,690 bara@810,690 nabi! bara! fx1:water@700,735
-
#hudaibiyah! cam:800,570,1.9 nabi@800,540 o:bj:bejana@800,600 jabir@930,540 G:sh:m:org:40:96@800,560 sh*kumpul fx1:water@800,575 nabi! bj!
-
say:jabir

== 8
~~ card:Urutan_dalam_Zad_al-Ma'ad=Para_utusan_ini_datang_setelah_Bai'at_Ridhwan.
#hudaibiyah! cam:860,560,1.6 nabi@720,540 G:M:m:org:30:6@560,560 budail@1300,600>930,550 G:kz:x:org:5:3@1360,620>1010,590 budail! kz! fx1:path@1200,595>1080,575>980,560
say:budail cam:820,560,1.8
say:nabi
say:nabi
say:nabi
#lembah! di:Perkemahan_Quraisy cam:800,470,1.6 $KMQ budail@800,500 qr@920,540 budail! say:qr

== 9
#lembah! di:Perkemahan_Quraisy cam:800,470,1.6 $KMQ urwah@800,500 say:urwah
#hudaibiyah! cam:800,550,1.8 urwah@1300,600>990,570 nabi@740,560 abubakr@600,520 mughirah@740,470 mughirah%sword mughirah%shield G:M:m:org:24:6@560,610 say:urwah
say:abubakr
say:urwah
mughirah@700,480 dekat:nabi,urwah@790,560 urwah! cam:780,540,2
mughirah@860,490 mughirah%-sword o:sr:sarung@835,545 fx1:hit@urwah say:mughirah
sr- mughirah@720,470 mughirah%sword nabi@740,560 urwah@990,570 say:urwah:1 cam:820,540,1.8
#lembah! di:Sebelum_masuk_Islam cuaca:senja cam:800,520,1.8 mughirah1@700,520 o:hr:harta@770,580 urwah@960,520 o:ky:kantong@950,600 G:kl:x:org:4:2@1060,540 mughirah1! urwah! note:urwah=Membayar_diyatnya
#nabawi! cam:800,560,1.9 dekat:nabi,mughirah@800,540 o:hr:harta@920,620 say:nabi

== 10
#hudaibiyah! cam:790,560,1.8 nabi@720,540 G:sh:m:org:40:74@720,540 sh*kumpul urwah@960,560 urwah! fx1:path@930,555>850,550
o:bj:bejana@720,610 fx1:water@720,590 sh*bicara nabi! sh!
bj- sh*kumpul sh*sit nabi! urwah!
#lembah! di:Perkemahan_Quraisy cam:800,470,1.6 $KMQ urwah@800,500 say:urwah
say:urwah

== 11
#lembah! di:Perkemahan_Quraisy cam:800,470,1.6 $KMQ hulais@800,500 hulais! note:hulais=Biarkan_aku_mendatanginya
#hudaibiyah! cam:850,560,1.6 nabi@640,560 hulais@1320,600>1060,570 G:hd:m:cargo:18:6@640,680>860,640 say:nabi hd!
G:sh:m:org:30:6@740,510 hulais@1000,580 say:hulais sh! cam:880,560,1.7
#lembah! di:Perkemahan_Quraisy cam:800,470,1.7 $KMQ hulais@760,500 qr@930,530 say:qr hulais!
G:ah:x:org:24:8@1180,900>800,640 say:hulais ah! cam:800,510,1.6
#hudaibiyah! cam:830,560,1.8 nabi@720,550 G:M:m:org:24:6@560,600 mikraz@1320,600>950,560 say:nabi mikraz!

== 12
#hudaibiyah! cam:900,570,1.5 nabi@720,550 G:M:m:org:24:6@560,600 khirasy@790,560>1100,590 khirasy%kuda khirasy! fx1:path@820,565>1000,590>1200,590
#fath! cam:760,470,1.9 khirasy@760,460 G:q1:q:org:16:8@920,470 G:ah:x:org:18:26@760,460 ah*kumpul khirasy! ah! tag:Ahabisy@760,385
#hudaibiyah! cam:700,540,1.4 nabi@760,540 G:M:m:org:20:5@640,560 G:pk:q:inf:8:4@1180,760>850,820>400,810 fx1:path@1150,770>860,830>420,820>220,620 pk!
-
#hudaibiyah! cam:800,550,1.9 nabi@720,540 umar@890,540 say:umar utsman@960,620 utsman!
umar- dekat:nabi,utsman@800,540 utsman! note:nabi=Kabar_gembira_untuk_orang_beriman_di_Makkah
#fath! cam:640,330,1.6 utsman@330,250>600,260 aban@720,330>670,270 dekat:utsman,aban@640,290 utsman! aban! fx1:path@400,225>600,240 fx1:path@690,330>740,430>760,520
#kabah! cam:830,600,1.8 utsman@720,600 qr@970,620 G:q1:q:org:10:5@1060,650 say:qr:1 say:utsman:2
#hudaibiyah! cam:780,560,1.8 nabi@780,540 G:sh:m:org:34:80@780,560 sh*kumpul say:nabi
#fath! cam:800,430,1.8 utsman@800,430 utsman! G:q1:q:org:20:40@800,430 q1*kumpul note@940,380=Kabar:_'Utsman_dibunuh fx1:path@760,400>660,290>560,230

== 13
#hudaibiyah! cam:900,480,1.6 nabi@930,480 G:sh:m:org:60:90@930,490 sh*kumpul say:nabi fx1:shout@nabi
dekat:nabi,salamah@930,480 salamah! note:salamah=Bai'at_untuk_mati cam:920,470,1.8
salamah- nabi@930,480 dekat:nabi,jabir@930,480 jabir! note:jabir=Untuk_tidak_lari,_bukan_untuk_mati
jabir- nabi@930,480 card:Maksudnya=*
dekat:nabi,abusinan@930,480 abusinan! cam:930,470,1.9
dekat:nabi,salamah@930,480 salamah! big:3_kali_bai'at abusinan-
salamah- nabi@930,480 maqil@1000,450 o:rt:ranting@970,420 maqil! rt!
maqil- rt- dekat:nabi,ibnumar@930,480 umar@700,640 umar%armor G:kd:m:cav:1:1@1130,600 ibnumar! cam:900,520,1.7
ibnumar- umar- kd- nabi@930,480 nabi! say:nabi cam:930,470,1.9
dekat:nabi,umar@930,480 umar!
umar- nabi@930,480 G:un:h:cargo:1:1@690,590 jadd@650,610 jadd! cam:820,520,1.7
jadd- un- shb@1150,560>1030,500 shb! note:shb='Utsman_tidak_dibunuh sh! cam:930,480,1.7

== 14
#hudaibiyah! cam:930,480,1.5 nabi@930,480 G:sh:m:org:60:90@930,490 sh*kumpul card fx1:glow@nabi
say:nabi sh! cam:930,480,1.8
say:nabi
#rumah! di:Rumah_Nabi_ﷺ cam:800,540,1.9 dekat:nabi,hafshah@800,540 hafshah! nabi! card:Al-Qur'an=Dan_tidak_seorang_pun_di_antara_kalian_melainkan_akan_mendatanginya_…_Kemudian_Kami_selamatkan_orang-orang_yang_bertakwa_(71–72)
#samur! di:Hudaibiyah,_tahun_berikutnya cam:800,520,1.4 G:sh:m:org:16:8@800,520 sh*chaos sh! o:q1:question@620,420 o:q2:question@1010,600
#samur! di:Hudaibiyah,_masa_tabi'in cam:800,520,1.8 ibnmusayyab@720,510 orang@930,540 say:ibnmusayyab

== 15
#hudaibiyah! cam:840,560,1.6 nabi@740,550 G:M:m:org:24:6@580,600 G:bd:m:org:6:3@1300,620>900,580 bd! fx1:path@1200,600>1060,590>950,580
bd@620,480 utusan@960,570 utusan! say:nabi cam:820,550,1.8
#lembah! di:Perkemahan_Quraisy cam:800,470,1.6 $KMQ suhail@730,500 qr@940,530 suhail! say:qr
#hudaibiyah! cam:840,560,1.7 nabi@720,550 G:M:m:org:30:6@570,600 suhail@1320,600>950,560 G:q1:q:org:3:3@1370,620>1030,600 suhail! say:nabi
dekat:nabi,suhail@800,560 nabi! suhail! cam:800,550,1.9

== 16
#hudaibiyah! cam:810,600,1.8 nabi@670,530 ali@815,690 suhail@965,530 o:su:surat@900,710 G:M:m:org:30:6@560,600 G:q1:q:org:3:3@1060,600 ali! su!
say:nabi:1 say:suhail:2
shb@500,680 say:shb:1 say:nabi:2
shb- say:nabi:1 say:suhail:2
say:nabi
say:ali:2
-

== 17
#hudaibiyah! cam:800,560,1.8 nabi@720,550 suhail@890,550 ali@800,480 o:su:surat@800,610 G:M:m:org:30:6@570,600 G:q1:q:org:3:3@990,590 big:10_tahun su!
#jalanhud! cam:880,470,1.1 G:a:m:org:3:3@920,860>820,740>760,590>650,335>862,165>950,75 a! fx1:path@930,100>862,165>712,288>655,340>760,590>826,740>920,865 tag:Dikembalikan_ke_Makkah@1010,420
#jalanhud! cam:880,470,1.1 G:a:x:org:3:3@950,75>862,165>712,288>650,335>760,590>820,740>920,860 a! tag:Tidak_dikembalikan@1010,420 fx1:path@930,100>862,165>712,288>655,340>760,590>826,740>920,865
#hudaibiyah cam:800,560,1.8 card:Isi_perjanjian=*
card:Isi_perjanjian=*
G:KH:x:org:14:7@760,840>560,710 G:BB:g:org:14:7@840,820>960,690 KH! BB! tag:Khuza'ah@560,760 tag:Bani_Bakr@960,740 cam:800,590,1.6
KH- BB- #kabah! di:Tahun_depan cam:800,560,1.5 nabi@800,600 G:M:m:org:30:10@800,700 o:sr:sarung@920,600 big:3_hari sr!
#hudaibiyah! cam:800,570,1.8 abubakr@640,520 umar@760,500 ibnauf@880,500 saad@990,520 o:su:surat@800,620 abubakr! umar! ibnauf! saad! G:M:m:org:24:8@800,700
abubakr- umar- ibnauf- saad- nabi@800,520 M- G:M:m:org:30:100@800,580 M*kumpul shb@600,640 say:shb
say:shb:1 say:nabi:2

== 18
#hudaibiyah! cam:860,570,1.6 nabi@680,540 ali@815,650 suhail@960,540 o:su:surat@900,670 G:M:m:org:30:6@560,610 abujandal@1320,640>1090,640 abujandal%tali o:rt:rantai@abujandal+0,52 abujandal! rt! fx1:path@1260,630>1190,635>1135,640
say:suhail cam:840,590,1.8
say:nabi:1 say:suhail:2
say:nabi
mikraz@1060,480 say:mikraz suhail!
mikraz- abujandal@1060,750 say:abujandal cam:870,620,1.7
~~ #rumah! di:Di_Makkah cuaca:malam cam:800,540,1.9 abujandal@800,540 abujandal%tali o:rt:rantai@800,610 abujandal!
ali- su- M@470,570 dekat:nabi,abujandal@680,640 say:nabi cam:760,590,1.8
nabi@640,540 suhail@1100,580 dekat:umar,abujandal@940,610 o:pd:sword@910,680 umar! abujandal! cam:920,590,1.8

== 19
#hudaibiyah! cam:800,560,1.9 nabi@680,550 umar@930,550 G:M:m:org:24:6@540,620 say:umar:1 say:nabi:2
say:umar:1 say:nabi:2
say:umar
say:nabi
say:umar:1 say:nabi:2
nabi@580,520 abubakr@740,570 umar@900,570 say:abubakr cam:800,560,1.8
#madinah! cam:800,620,1.8 umar@800,620 o:gd:gandum@880,680 o:hr:kantong@720,680 umar! note:umar=Puasa,_sedekah,_shalat,_memerdekakan_budak
-
~~ #hudaibiyah! cam:800,560,1.8 nabi@620,540 abubakr@760,570 umar@920,570 card:Ibnul_Qayyim=* abubakr!
#lembah! di:Bertahun-tahun_kemudian cam:800,530,1.8 sahl@800,480 G:sh:m:org:24:8@800,620 say:sahl

== 20
#hudaibiyah! cam:960,430,1.2 nabi@740,560 G:M:m:org:30:6@580,600 G:pk:q:inf:14:7@1330,120>1200,200>990,420 pk! fx1:path@1320,140>1200,210>1030,380 tag:Dari_arah_Tan'im@1330,270
#hudaibiyah! cam:820,560,1.7 nabi@700,540 suhail@860,530 ali@780,480 o:su:surat@780,610 G:pk:q:org:12:6@1200,800>1020,700 nabi! pk*waver pk! fx1:dust@1020,690
su- ali- suhail- pk*line pk@960,580 p1@910,550 say:nabi:1 say:p1:2 cam:800,560,1.8
#hudaibiyah! cam:900,520,1.8 salamah@960,460 salamah! p1@1040,430 p2@1060,470 p3@1050,510 p4@1030,540 fx1:path@930,470>830,540>740,600
p1@770,530 p2@810,530 p3@850,530 p4@890,530 salamah@930,570 salamah%sword o:sj:senjata@970,640 nabi@640,560 salamah! fx1:path@760,550>700,560 cam:800,560,1.7
p1- p2- p3- p4- sj- salamah@780,610 amir@1180,600>900,540 mikraz@1230,620>980,560 G:pk:q:org:18:6@1330,640>1080,610 amir! mikraz! cam:860,560,1.6
say:nabi pk!
card pk@1080,610>1450,640 mikraz@980,560>1380,600 cam:820,540,1.4

== 21
#hudaibiyah! cam:800,560,1.9 dekat:nabi,kab@800,560 kab! note:kab=Kutu_berjatuhan_dari_kepalanya
nabi@690,550 kab@940,560 say:nabi:1 say:kab:2
o:ck:cukur@940,640 card kab!
card:Pilihan_fidyah=Puasa_tiga_hari,_atau_memberi_makan_enam_orang_miskin,_atau_menyembelih_kurban. o:gd:gandum@740,650 G:hd:m:cargo:1:1@820,650
#hudaibiyah! cuaca:hujan cam:680,580,1.5 G:a:m:org:20:5@520,600 G:b:m:org:20:5@760,660 penyeru@700,540 say:penyeru fx1:shout@penyeru

== 22
#hudaibiyah! cam:800,570,1.7 nabi@800,480 G:sh:m:org:50:17@800,620 say:nabi
sh*sit big:3_kali nabi! sh!
#hudaibiyah! di:Kemah_Nabi_ﷺ cam:660,540,1.9 o:km:kemah@660,450 dekat:nabi,ummusalamah@660,550 ummusalamah! nabi!
say:ummusalamah
#hudaibiyah! cam:800,590,1.5 nabi@760,520 G:hd:m:cargo:16:8@940,540 G:a:m:org:24:8@660,680 G:b:m:org:24:8@930,690 a*waver b*waver nabi! fx1:shout@a fx1:shout@b
dekat:nabi,khirasy@760,520 o:ck:cukur@760,590 khirasy! ck! cam:780,540,1.9
khirasy- ck- nabi@700,520 G:hd:m:cargo:1:1@840,530 o:an:anting=Anting_perak@870,590 hd! an!
an- G:hd:m:cargo:24:8@820,600 nabi@680,500 hd! cam:1000,560,1.2 tag:Di_luar_tanah_haram@1040,600
najiyah@900,560>1420,720 G:u2:m:cargo:6:3@880,620>1510,750 najiyah! u2! cam:1180,560,1.3 fx1:path@950,600>1180,690>1350,725
#hudaibiyah! cam:800,570,1.8 nabi@800,480 G:sh:m:org:50:17@800,620 o:ck:cukur@920,500 say:nabi:1
say:nabi

== 23
#hudaibiyah! cam:680,560,1.3 nabi@720,540 G:M:m:org:40:8@560,600 big:Belasan_hari
#lembah! di:Perjalanan_pulang cam:800,520,1.6 nabi@800,360 G:M:m:org:60:8@800,900>800,560 G:un:m:cargo:6:3@960,500 o:kt:kosong@700,480 kt! un!
dekat:nabi,umar@800,430 umar! note:umar=Jangan_sembelih_untanya kt- M@800,620 cam:800,500,1.8
umar- nabi@800,430 o:hm:hamparan@800,530 o:kr:kurma@790,525 o:gd:gandum@820,535 nabi! hm! kr!
M*kumpul G:M:m:org:80:90@800,540 M! big:1.400_orang cam:800,540,1.5
G:M:m:org:60:90@800,540 M*kumpul hm- kr- gd- o:bj:bejana@800,540 bj! fx1:water@800,515 cam:800,530,1.8
#lembah! di:Perjalanan_pulang cuaca:malam cam:800,520,1.8 nabi@680,480 bilal@930,500 G:M:m:org:36:9@800,640 say:nabi:1 say:bilal:2
cuaca:- M*sit nabi! bilal! fx1:zzz@680,450 fx1:zzz@930,470 fx1:zzz@800,610 fx1:glow@1120,180 cam:800,480,1.4
M*line G:M:m:org:54:18@800,440 bilal- nabi@800,560 say:nabi cam:800,500,1.7
-

== 24
#lembah! di:Perjalanan_malam cuaca:malam cam:800,520,1.8 nabi@760,540 umar@880,560 G:M:m:org:30:6@800,700 umar! note:umar=Bertanya_tiga_kali,_tidak_dijawab
umar@880,560>830,260 umar%kuda fx1:dust@840,330 umar! cam:800,430,1.6
umar%-kuda umar@900,540 nabi@740,540 say:nabi cam:800,520,1.8
card fx1:glow@nabi
umar- G:M:m:org:54:80@740,560 M*kumpul say:nabi cam:760,540,1.7
orang@990,580 say:orang:1 say:nabi:2
orang- shb@890,590 card:Al-Qur'an=Agar_Dia_memasukkan_orang-orang_mukmin_laki-laki_dan_perempuan_ke_dalam_surga… M!
~~ #nabawi! di:Beberapa_tahun_kemudian cam:800,560,1.8 bara@800,540 G:sh:m:org:24:80@800,560 sh*kumpul say:bara
~~ #nabawi! di:Masa_tabi'in cam:800,560,1.8 zuhri@800,540 G:sh:m:org:24:80@800,560 sh*kumpul say:zuhri
#jalanhud! cam:900,460,1.1 nabi@950,90 G:a:m:org:10:5@1150,250>1010,120 G:b:m:org:10:5@1180,560>1000,170 G:c:m:org:8:4@940,840>880,150 nabi! fx1:path@1130,240>1010,130 fx1:path@1160,540>1010,190
#lembah! di:Dua_tahun cam:800,500,1.3 G:a:m:org:14:7@560,480 G:b:m:org:100:20@920,480 a! b! tag:Hudaibiyah:_1.400@560,560 tag:Fathu_Makkah:_10.000@920,620

== 25
#madinah! cam:800,600,1.7 nabi@740,560 G:wn:w:org:6:3@900,900>850,640 wn! card
wn- ummukultsum@860,570 ummukultsum! keluarga@1060,600 nabi! note:nabi=Tidak_dikembalikan cam:860,570,1.8
card:Hukumnya=*
-
card:Hukumnya=*
#rumah! di:Rumah_'Umar cam:800,540,1.8 umar@800,540 perempuan1@960,650 perempuan2@990,670 umar! fx1:path@980,680>900,740>810,800

== 26
#nabawi! cam:800,560,1.8 nabi@740,560 abubashir@800,220>890,570 abubashir!
note:abubashir='Utbah_bin_Asid_ats-Tsaqafi
p1@810,230>960,620 p2@790,230>1000,600 p1! p2! nabi! note:nabi=Menyerahkannya_sesuai_perjanjian
#lembah! di:Dzulhulaifah cam:800,530,1.9 abubashir@760,520 p1@830,530 p2@960,580 o:kr:kurma@790,590 abubashir%sword say:abubashir p1~ fx1:hit@p1
#nabawi! cam:800,520,1.8 nabi@760,600 G:sh:m:org:16:8@640,660 p2@800,200>860,420 p2! say:nabi fx1:dust@850,380
abubashir@800,220>960,580 abubashir%sword p2@1070,480 say:abubashir cam:820,560,1.8
say:nabi
#utara! cam:460,720,1.5 lbl:al-'Ish@250,690 abubashir@690,890>520,820>330,720 abubashir! fx1:path@680,890>520,825>345,725
abujandal@520,1150>330,900>270,760 abujandal! G:kl:m:org:8:4@480,1200>300,920>200,730 kl! cam:420,800,1.4 fx1:path@480,1120>340,930>285,790
kl- G:kl:m:org:16:8@220,740 kl! tag:±_60–70_orang@250,790 cam:330,740,1.8
G:kf:q:cargo:6:3@300,1200>190,900 G:kl:m:inf:5:5@220,740>215,830 kf! kl! fx1:clash@205,865 cam:280,820,1.7
#nabawi! cam:800,560,1.8 nabi@740,560 utusan@800,220>900,570 utusan! note:utusan=Siapa_yang_datang_kepadamu,_aman
~~ card:Akibatnya=*
-

== 27
#jalanhud! cam:890,470,1.1 nabi@950,80>862,165>712,288>655,340>760,590>826,740>890,830 G:M:m:org:24:4@975,50>880,150>725,275>665,325>745,560>810,700>865,790 nabi! fx1:path@935,100>862,165>712,288>655,340>760,590>826,740>920,868
-
#lembah! di:Ya'jaj cam:800,520,1.7 nabi@800,640 G:M:m:org:30:10@800,740 o:s1:senjata@680,450 o:s2:senjata@760,420 o:zr:zirah@860,450 o:sr:sarung@900,620 s1! s2! zr!
#kabah! cam:820,470,1.3 G:Q:q:org:24:12@560,190 qr@620,230 G:M:m:org:24:8@1180,800>900,640 nabi@1170,760>880,580 say:qr
nabi@800,610 G:M:m:org:24:12@800,540 G:Tb:m:org:16:2@660,440 G:Tt:m:org:16:2@955,440 M! Tb! Tt! nabi! qr- fx1:path@884,590>700,590>600,440 fx1:path@1000,330>1000,500>900,590 cam:800,460,1.3 tag:3_putaran_berlari_kecil@800,700
M- Tb- Tt- ibnrawahah@770,630 nabi@960,540 G:M:m:org:24:6@1080,480 ibnrawahah! note:ibnrawahah=Melantunkan_syair cam:920,560,1.8
#fath! cam:760,480,1.3 nabi@780,590 G:M:m:org:30:10@700,560 G:q1:q:org:8:4@860,470>1120,560 G:q2:q:org:6:3@800,420>700,200 q1! q2! fx1:path@870,470>980,520>1100,555
#kabah! cam:820,600,1.7 nabi@760,600 qr@960,610 G:M:m:org:30:10@720,710 qr! note:qr=Tiga_hari_sudah_lewat
#kabah! cam:800,560,1.4 nabi@800,610 G:M:m:org:24:12@800,540 G:Tb:m:org:16:2@660,440 G:Tt:m:org:16:2@955,440 card fx1:glow@800,470

== 28
#fath! cam:560,290,1.8 nabi@600,240>470,260 G:M:m:org:30:10@360,240 putrihamzah@740,400>620,290 putrihamzah! say:putrihamzah silsilah:hamzah
silsilah:hamzah fathimah@430,340 dekat:ali,putrihamzah@540,310 ali! fathimah! cam:500,300,1.9
#madinah! cam:800,600,1.8 ali@680,580 zaid@800,540 jafar@920,580 putrihamzah@800,650 ali! zaid! jafar!
nabi@800,510 zaid@1010,530 dekat:bibi,putrihamzah@880,640 bibi! say:nabi cam:820,580,1.8
card:Sabda_Nabi_ﷺ=Kepada_'Ali:_"Engkau_dariku_dan_aku_darimu."_Kepada_Ja'far:_"Engkau_menyerupai_rupa_dan_akhlakku."_Kepada_Zaid:_"Engkau_saudara_dan_maula_kami." ali! jafar! zaid!

== 29
#hudaibiyah! cam:800,540,1.4 nabi@720,540 suhail@900,550 o:su:surat@810,600 G:M:m:org:40:8@540,600 card:Pelajaran=*
~~ suhail- su- G:hd:m:cargo:16:8@880,650 card:Pelajaran=*
#jalanhud! cam:880,700,1.4 G:M:m:org:30:5@950,70>862,165>712,288>690,470>760,590>826,740>890,830 M! fx1:path@690,470>760,590>826,740>920,868
#jalanhud! cam:880,470,1.1 G:a:m:org:8:4@920,130 G:b:x:org:8:4@1080,300 G:c:m:org:8:4@800,400 G:d:q:org:8:4@920,820 G:e:m:org:6:3@860,700 fx1:path@930,150>1060,290 fx1:path@860,180>790,380>840,680 note@1080,380=Al-Qur'an_dibacakan_terang-terangan
~~ card:Pelajaran=*
~~ card:Khusus_untuk_Nabi_ﷺ=*
~~ big:17–18_bulan
#lembah! di:al-Watir cuaca:malam cam:800,560,1.5 o:tl:telaga@800,420 G:M:x:org:26:8@800,530 G:Q:g:inf:16:8@800,1000>780,720 G:q2:q:org:6:3@1120,900>980,740 Q! M! q2! tag:Khuza'ah@800,600 tag:Bani_Bakr@780,790
`;
