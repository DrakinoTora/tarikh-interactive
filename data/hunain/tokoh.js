/* TOKOH — id|nama Arab|nama|pihak
   pihak: n=Nabi ﷺ, m=muslim, w=muslimah, g=Hawazin dan Tsaqif, q=Quraisy yang belum masuk Islam, x=lainnya
   Yang masuk Islam di tengah kisah punya dua id: sebelum (…) dan sesudah (…2), agar warnanya berganti. */
/* Tokoh tanpa nama / rombongan: hanya titik kecil tanpa papan nama (balon ucapan tetap menyebut siapa yang berbicara). */
K('hunain').tanpaNama='shb shb2 mata baru penunggang anshar lari bendera benderam musyrik wanita saudara saudara10 jusyami tw1 tw2 tw3 tw4 pemuda anshar2 badui munafik khawarij';
/* warna pasukan di legenda */
K('hunain').tanpaQuraisy=true;
K('hunain').legenda=[['g','Hawazin dan Tsaqif']];
/* tulisan di papan nama setelah meninggal, bila bukan "syahid": per tokoh atau per pihak */
K('hunain').mati={g:'tewas',q:'tewas',x:'terbunuh'};
K('hunain').tokoh=String.raw`
nabi|محمد|Rasulullah ﷺ|n
abubakr|أبو بكر|Abu Bakr|m
umar|عمر|'Umar|m
ali|علي|'Ali bin Abi Thalib|m
abbas|العباس|al-'Abbas|m
fadhl|الفضل|al-Fadhl bin al-'Abbas|m
harits2|أبو سفيان|Abu Sufyan bin al-Harits|m
rabiah|ربيعة|Rabi'ah bin al-Harits|m
aiman|أيمن|Aiman bin 'Ubaid|m
usamah|أسامة|Usamah bin Zaid|m
bara|البراء|al-Bara' bin 'Azib|m
zubair|الزبير|az-Zubair bin al-'Awwam|m
khalid|خالد|Khalid bin al-Walid|m
attab|عتاب|'Attab bin Asid|m
muadz|معاذ|Mu'adz bin Jabal|m
anas|أنس|Anas bin Abi Martsad|m
ibnabihadrad|ابن أبي حدرد|'Abdullah bin Abi Hadrad|m
jubairmuthim|جبير|Jubair bin Muth'im|m
abusufyan|أبو سفيان|Abu Sufyan bin Harb|m
kaladah|كلدة|Kaladah bin al-Hanbal|q
shafwan|صفوان|Shafwan bin Umayyah|q
shafwan2|صفوان|Shafwan bin Umayyah|m
syaibah|شيبة|Syaibah bin 'Utsman|q
syaibah2|شيبة|Syaibah bin 'Utsman|m
abuthalhah|أبو طلحة|Abu Thalhah|m
ummusulaim|أم سليم|Ummu Sulaim|w
ummusalamah|أم سلمة|Ummu Salamah|w
abuqatadah|أبو قتادة|Abu Qatadah|m
masud|مسعود|Mas'ud bin 'Amr al-Ghifari|m
abuamir|أبو عامر|Abu 'Amir al-Asy'ari|m
abumusa|أبو موسى|Abu Musa al-Asy'ari|m
yazid|يزيد|Yazid bin Zam'ah|m
suraqah|سراقة|Suraqah bin Malik|m
abubakrah|أبو بكرة|Abu Bakrah|m
amrabasah|عمرو|'Amr bin 'Abasah|m
naufal|نوفل|Naufal bin Mu'awiyah|m
abdabubakr|عبد الله|'Abdullah bin Abi Bakr|m
malik|مالك|Malik bin 'Auf|g
malik2|مالك|Malik bin 'Auf|m
duraid|دريد|Duraid bin ash-Shimmah|g
rabiahr|ربيعة|Rabi'ah bin Rufai'|m
zuhair|زهير|Zuhair bin Shurad|m
aqra|الأقرع|al-Aqra' bin Habis|m
uyainah|عيينة|'Uyainah bin Hishn|m
abbasmirdas|العباس|al-'Abbas bin Mirdas|m
hakim|حكيم|Hakim bin Hizam|m
juail|جعيل|Ju'ail bin Suraqah|m
syaima|الشيماء|asy-Syaima' binti al-Harits|w
saadub|سعد|Sa'd bin 'Ubadah|m
ibnmasud|ابن مسعود|'Abdullah bin Mas'ud|m
khuwaishirah|ذو الخويصرة|Dzul Khuwaishirah|h
abusaid|أبو سعيد|Abu Sa'id al-Khudri|m
ibnumar|ابن عمر|'Abdullah bin 'Umar|m
nafi|نافع|Nafi'|m
shb|صحابي|Seorang sahabat|m
shb2|رجل|Seseorang|m
mata|عين|Mata-mata Malik|g
baru|حديث عهد|Orang yang baru masuk Islam|m
penunggang|فارس|Seorang penunggang kuda|m
anshar|الأنصار|Anshar|m
anshar2|الأنصار|Pemuda Anshar|m
lari|صحابي|Yang kembali|m
bendera|صاحب الراية|Pembawa bendera Hawazin|g
benderam|صاحب الراية|Pembawa bendera Bani Malik|g
musyrik|مشرك|Seorang musyrik|g
wanita|امرأة|Wanita yang terbunuh|g
saudara|أحد الإخوة|Salah satu dari sepuluh bersaudara|g
saudara10|العاشر|Yang kesepuluh|g
jusyami|جشمي|Seorang Jusyami|g
tw1|أسير|Tawanan|g
tw2|أسير|Tawanan|g
tw3|أسير|Tawanan|g
tw4|أسير|Tawanan|g
pemuda|شاب|Pemuda|m
badui|أعرابي|Seorang Badui|m
munafik|رجل|Seseorang|h
khawarij|رجل|Lelaki dengan ciri itu|x
thufail|الطفيل|ath-Thufail bin 'Amr|m
yazids|يزيد|Yazid bin Abi Sufyan|m
muawiyah|معاوية|Mu'awiyah|m
anas2|أنس|Anas bin Malik|m
`;
