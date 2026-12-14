/* TOKOH — id|nama Arab|nama|pihak
   pihak: n=Nabi ﷺ, m=muslim, w=muslimah, q=Quraisy, g=Ghathafan, y=Yahudi, x=lainnya */
/* Tokoh tanpa nama / rombongan: hanya titik kecil tanpa papan nama (balon ucapan tetap menyebut siapa yang berbicara). */
K('khaibar').tanpaNama='shb shb2 yahudi yahudi2 orang penggembala badui penyeru aslam paman fadak qr budak gadis tawanan';
/* warna pasukan tambahan di legenda */
K('khaibar').legenda=[['y','Yahudi'],['g','Ghathafan']];
/* tulisan di papan nama setelah meninggal, bila bukan "syahid": per tokoh atau per pihak */
K('khaibar').mati={y:'tewas',midam:'terbunuh',bisyr:'wafat karena racun'};
K('khaibar').tokoh=String.raw`
nabi|محمد|Rasulullah ﷺ|n
abubakr|أبو بكر|Abu Bakr|m
umar|عمر|'Umar|m
ali|علي|'Ali bin Abi Thalib|m
amir|عامر|'Amir bin al-Akwa'|m
salamah|سلمة|Salamah bin al-Akwa'|m
siba|سباع|Siba' bin 'Urfuthah|m
numailah|نميلة|Numailah bin 'Abdillah|m
mahmud|محمود|Mahmud bin Maslamah|m
ibnmaslamah|ابن مسلمة|Muhammad bin Maslamah|m
zubair|الزبير|az-Zubair|m
ibuzubair|صفية|Shafiyyah, ibu az-Zubair|w
abuyasar|أبو اليسر|Abul Yasar|m
ibnmughaffal|ابن مغفل|'Abdullah bin Mughaffal|m
hubab|الحباب|al-Hubab bin al-Mundzir|m
abudujanah|أبو دجانة|Abu Dujanah|m
ibnrawahah|ابن رواحة|'Abdullah bin Rawahah|m
muhayyishah|محيصة|Muhayyishah bin Mas'ud|m
jabir|جابر|Jabir|m
aisyah|عائشة|'A'isyah|w
shafiyyah|صفية|Shafiyyah binti Huyay|w
dihyah|دحية|Dihyah al-Kalbi|m
abuayyub|أبو أيوب|Abu Ayyub|m
jafar|جعفر|Ja'far bin Abi Thalib|m
abumusa|أبو موسى|Abu Musa al-Asy'ari|m
asma|أسماء|Asma' binti 'Umais|w
hafshah|حفصة|Hafshah|w
abuhurairah|أبو هريرة|Abu Hurairah|m
bisyr|بشر|Bisyr bin al-Bara'|m
midam|مدعم|Mid'am|m
hajjaj|الحجاج|al-Hajjaj bin 'Ilath|m
abbas|العباس|al-'Abbas|m
bilal|بلال|Bilal|m
ibnumar|ابن عمر|'Abdullah bin 'Umar|m
marhab|مرحب|Marhab|y
yasir|ياسر|Yasir|y
kinanah|كنانة|Kinanah bin ar-Rabi'|y
zainab|زينب|Zainab binti al-Harits|y
shb|صحابي|Seorang sahabat|m
shb2|صحابة|Para sahabat|m
yahudi|يهودي|Yahudi Khaibar|y
yahudi2|يهودي|Yahudi Khaibar|y
orang|رجل|Seorang yang mengaku Islam|x
penggembala|الراعي|Penggembala|m
badui|أعرابي|Orang badui|m
penyeru|المنادي|Penyeru|m
aslam|بنو سهم|Bani Sahm|m
paman|عم حيي|Paman Huyay|y
fadak|أهل فدك|Penduduk Fadak|y
qr|قريش|Quraisy|q
budak|غلام|Budak al-'Abbas|m
gadis|جارية|Gadis Bani Ghifar|w
tawanan|سبي|Tawanan lain|y
absahl|ابن سهل|'Abdullah bin Sahl|m
`;
