/* TOKOH — id|nama Arab|nama|pihak
   pihak: n=Nabi ﷺ, m=muslim, w=muslimah, q=Quraisy, g=Bani Bakr, x=suku lain
   Yang masuk Islam di tengah kisah punya dua id: sebelum (…) dan sesudah (…2), agar warnanya berganti. */
/* Tokoh tanpa nama / rombongan: hanya titik kecil tanpa papan nama (balon ucapan tetap menyebut siapa yang berbicara). */
K('fathu-makkah').tanpaNama='shb shb2 qr qr2 bakr wanita anakbs putri pasukan istrihimas penyanyi penyanyi2 awak lelaki1 lelaki2 uzza pencuri kaum anshar jadzimah tawanan korban utusan penyeru sadin';
/* warna pasukan tambahan di legenda */
K('fathu-makkah').legenda=[['g','Bani Bakr'],['x','Suku lain']];
/* tulisan di papan nama setelah meninggal, bila bukan "syahid": per tokoh atau per pihak */
K('fathu-makkah').mati={q:'tewas',g:'tewas',x:'terbunuh',miqyas:'dibunuh',huwairits:'dibunuh',khathal:'dibunuh'};
K('fathu-makkah').tokoh=String.raw`
nabi|محمد|Rasulullah ﷺ|n
abubakr|أبو بكر|Abu Bakr|m
umar|عمر|'Umar|m
utsman|عثمان|'Utsman bin 'Affan|m
ali|علي|'Ali bin Abi Thalib|m
zubair|الزبير|az-Zubair|m
miqdad|المقداد|al-Miqdad|m
khalid|خالد|Khalid bin al-Walid|m
abuubaidah|أبو عبيدة|Abu 'Ubaidah|m
saad|سعد|Sa'd bin 'Ubadah|m
qais|قيس|Qais bin Sa'd|m
abbas|العباس|al-'Abbas|m
bilal|بلال|Bilal|m
usamah|أسامة|Usamah bin Zaid|m
ibnumar|ابن عمر|'Abdullah bin 'Umar|m
ibnabbas|ابن عباس|'Abdullah bin 'Abbas|m
aisyah|عائشة|'A'isyah|w
ummuhabibah|أم حبيبة|Ummu Habibah|w
ummusalamah|أم سلمة|Ummu Salamah|w
fathimah|فاطمة|Fathimah|w
hasan|الحسن|al-Hasan|m
ummuhani|أم هانئ|Ummu Hani'|w
hathib|حاطب|Hathib bin Abi Balta'ah|m
aburuhm|أبو رهم|Abu Ruhm|m
amrsalim|عمرو|'Amr bin Salim|x
budail|بديل|Budail bin Warqa'|x
naufal|نوفل|Naufal bin Mu'awiyah|g
suhail|سهيل|Suhail bin 'Amr|q
abusufyan|أبو سفيان|Abu Sufyan|q
abusufyan2|أبو سفيان|Abu Sufyan|m
hakim|حكيم|Hakim bin Hizam|q
hindun|هند|Hindun binti 'Utbah|q
hindun2|هند|Hindun binti 'Utbah|w
harits1|أبو سفيان|Abu Sufyan bin al-Harits|q
harits2|أبو سفيان|Abu Sufyan bin al-Harits|m
umayyah1|عبد الله|'Abdullah bin Abi Umayyah|q
umayyah2|عبد الله|'Abdullah bin Abi Umayyah|m
abuquhafah|أبو قحافة|Abu Quhafah|q
abuquhafah2|أبو قحافة|Abu Quhafah|m
shafwan|صفوان|Shafwan bin Umayyah|q
ikrimah|عكرمة|'Ikrimah bin Abi Jahl|q
ikrimah2|عكرمة|'Ikrimah bin Abi Jahl|m
ummuhakim|أم حكيم|Ummu Hakim|w
himas|حماس|Himas bin Qais|q
kurz|كرز|Kurz bin Jabir|m
khunais|خنيس|Khunais bin Khalid|m
khathal|ابن خطل|'Abdullah bin Khathal|q
miqyas|مقيس|Miqyas bin Shubabah|q
huwairits|الحويرث|al-Huwairits bin Nuqaidz|q
abisarh|ابن أبي سرح|'Abdullah bin Sa'd|q
abisarh2|ابن أبي سرح|'Abdullah bin Sa'd|m
sarah|سارة|Sarah|q
utsmanth|عثمان|'Utsman bin Thalhah|m
attab|عتاب|'Attab bin Asid|q
haritsh|الحارث|al-Harits bin Hisyam|q
fadhalah|فضالة|Fadhalah bin 'Umair|q
fadhalah2|فضالة|Fadhalah bin 'Umair|m
umair|عمير|'Umair bin Wahb|m
zibara|ابن الزبعرى|'Abdullah bin az-Ziba'ra|m
mujasyi|مجاشع|Mujasyi'|m
shb|صحابي|Seorang sahabat|m
shb2|صحابة|Para sahabat|m
qr|قريش|Quraisy|q
qr2|قريش|Quraisy|q
bakr|بنو بكر|Bani Bakr|g
wanita|امرأة|Wanita pembawa surat|q
anakbs|ابنه|Anak Abu Sufyan bin al-Harits|q
putri|ابنته|Putri Abu Quhafah|q
pasukan|رجل|Seseorang dari pasukan|m
istrihimas|امرأته|Istri Himas|q
penyanyi|قينة|Penyanyinya|q
penyanyi2|قينة|Penyanyinya|q
awak|أهل السفينة|Awak kapal|x
lelaki1|رجل|Kerabat suami|q
lelaki2|رجل|Kerabat suami|q
korban|قتيل|Musyrik yang dibunuh|q
uzza|العزى|al-'Uzza|x
pencuri|امرأة|Wanita yang mencuri|w
kaum|قومها|Kaumnya|m
anshar|الأنصار|Anshar|m
jadzimah|بنو جذيمة|Bani Jadzimah|x
tawanan|أسير|Tawanan Ibnu 'Umar|x
utusan|رسول|Utusan Nabi ﷺ|m
penyeru|مناد|Penyeru Nabi ﷺ|m
utsmanth1|عثمان بن طلحة|'Utsman bin Thalhah|q
tamim|تميم|Tamim bin Asad|m
ibnauf|ابن عوف|'Abdurrahman bin 'Auf|m
amrash|عمرو|'Amr bin al-'Ash|m
sadin|سادن|Penjaganya|x
sadzaid|سعد بن زيد|Sa'd bin Zaid|m
`;
