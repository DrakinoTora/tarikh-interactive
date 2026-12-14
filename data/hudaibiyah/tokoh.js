/* TOKOH — id|nama Arab|nama|pihak
   pihak: n=Nabi ﷺ, m=muslim, w=muslimah, q=Quraisy, g=Bani Bakr, x=suku lain, h=munafik
   Yang masuk Islam di luar urutan kisah punya dua id: mughirah (muslim) dan mughirah1 (sebelum masuk Islam). */
/* Tokoh tanpa nama / rombongan: hanya titik kecil tanpa papan nama (balon ucapan tetap menyebut siapa yang berbicara). */
K('hudaibiyah').tanpaNama='shb shb2 rmb qr qr2 badui aslam khz kinanah budak p1 p2 p3 p4 wanita utusan orang penyeru keluarga perempuan1 perempuan2 saksi';
/* warna pasukan tambahan di legenda */
K('hudaibiyah').legenda=[['x','Suku lain'],['g','Bani Bakr']];
K('hudaibiyah').mati={q:'tewas',qr:'terbunuh'};
K('hudaibiyah').tokoh=String.raw`
nabi|محمد|Rasulullah ﷺ|n
abubakr|أبو بكر|Abu Bakr|m
umar|عمر|'Umar|m
utsman|عثمان|'Utsman bin 'Affan|m
ali|علي|'Ali bin Abi Thalib|m
ibnauf|ابن عوف|'Abdurrahman bin 'Auf|m
saad|سعد|Sa'd bin Abi Waqqash|m
numailah|نميلة|Numailah bin 'Abdillah|m
jabir|جابر|Jabir bin 'Abdillah|m
ibnabiaufa|ابن أبي أوفى|'Abdullah bin Abi Aufa|m
bara|البراء|al-Bara' bin 'Azib|m
salamah|سلمة|Salamah bin al-Akwa'|m
amir|عامر|'Amir|m
maqil|معقل|Ma'qil bin Yasar|m
abuqatadah|أبو قتادة|Abu Qatadah|m
bisyr|بسر|Bisyr bin Sufyan|m
najiyah|ناجية|Najiyah bin Jundub|m
khirasy|خراش|Khirasy bin Umayyah|m
mughirah|المغيرة|al-Mughirah bin Syu'bah|m
mughirah1|المغيرة|al-Mughirah bin Syu'bah|q
abusinan|أبو سنان|Abu Sinan bin Wahb|m
ibnumar|ابن عمر|'Abdullah bin 'Umar|m
sahl|سهل|Sahl bin Hunaif|m
kab|كعب|Ka'b bin 'Ujrah|m
bilal|بلال|Bilal|m
abujandal|أبو جندل|Abu Jandal|m
abubashir|أبو بصير|Abu Bashir|m
ibnrawahah|ابن رواحة|'Abdullah bin Rawahah|m
zaid|زيد|Zaid bin Haritsah|m
jafar|جعفر|Ja'far bin Abi Thalib|m
ibnmusayyab|ابن المسيب|Sa'id bin al-Musayyab|m
zuhri|الزهري|az-Zuhri|m
ummusalamah|أم سلمة|Ummu Salamah|w
hafshah|حفصة|Hafshah|w
fathimah|فاطمة|Fathimah|w
ummukultsum|أم كلثوم|Ummu Kultsum binti 'Uqbah|w
putrihamzah|ابنة حمزة|Putri Hamzah|w
bibi|زوجة جعفر|Istri Ja'far|w
jadd|الجد|al-Jadd bin Qais|h
budail|بديل|Budail bin Warqa'|x
hulais|الحليس|al-Hulais bin 'Alqamah|x
khalid|خالد|Khalid bin al-Walid|q
urwah|عروة|'Urwah bin Mas'ud|q
mikraz|مكرز|Mikraz bin Hafsh|q
suhail|سهيل|Suhail bin 'Amr|q
aban|أبان|Aban bin Sa'id|q
shb|صحابي|Para sahabat|m
shb2|صحابي|Seorang sahabat|m
rmb|أصحابه|Rombongannya|m
qr|قريش|Quraisy|q
qr2|قريش|Quraisy|q
badui|أعرابي|Orang Badui|x
aslam|رجل من أسلم|Seorang dari Aslam|m
khz|عين من خزاعة|Mata-mata dari Khuza'ah|x
kinanah|رجل|Seorang dari Bani Kinanah|x
budak|عبيد|Budak yang lari|m
p1|مشرك|Orang musyrik|q
p2|مشرك|Orang musyrik|q
p3|مشرك|Orang musyrik|q
p4|مشرك|Orang musyrik|q
wanita|مؤمنات|Wanita mukminah|w
utusan|رسول|Utusan Quraisy|q
orang|رجل|Seseorang|m
penyeru|مناد|Penyeru Nabi ﷺ|m
keluarga|أهلها|Keluarganya|q
perempuan1|امرأة|Istri|q
perempuan2|امرأة|Istri|q
saksi|شهود|Saksi|m
`;
