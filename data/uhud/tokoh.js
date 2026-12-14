/* TOKOH — id|nama Arab|nama|pihak
   pihak: n=Nabi ﷺ, m=muslim, w=muslimah, q=Quraisy, h=munafiq, y=Yahudi, x=lainnya, k=nabi palsu */
/* Tokoh yang tidak diketahui namanya / rombongan: hanya digambar sebagai titik kecil tanpa papan nama.
   (Balon ucapan tetap menyebut siapa yang berbicara.) */
K('uhud').tanpaNama='shb shb2 shb3 anshar ansharm aus pemanah mb pemuda a1 a2 a3 a4 a5 a6 a7 asyhal putra pencari penyeru saudara musyrik musyrik2 qfriend yahudi qais';
K('uhud').tokoh=String.raw`
nabi|محمد|Rasulullah ﷺ|n
hamzah|حمزة|Hamzah|m
ali|علي|'Ali bin Abi Thalib|m
zubair|الزبير|az-Zubair|m
dujanah|أبو دجانة|Abu Dujanah|m
mushab|مصعب|Mush'ab bin 'Umair|m
ibnjubair|ابن جبير|'Abdullah bin Jubair|m
thalhah|طلحة|Thalhah bin 'Ubaidillah|m
sad|سعد|Sa'd bin Abi Waqqash|m
abubakr|أبو بكر|Abu Bakr|m
umar|عمر|'Umar|m
ubaidah|أبو عبيدة|Abu 'Ubaidah|m
abuthalhah|أبو طلحة|Abu Thalhah|m
ummuumarah|أم عمارة|Ummu 'Umarah|w
anas|أنس|Anas bin an-Nadhr|m
sadmuadz|سعد بن معاذ|Sa'd bin Mu'adz|m
hanzhalah|حنظلة|Hanzhalah|m
kab|كعب|Ka'b bin Malik|m
hudzaifah|حذيفة|Hudzaifah|m
yaman|اليمان|al-Yaman|m
tsabit|ثابت|Tsabit bin Waqsy|m
numan|النعمان|an-Nu'man bin Malik|m
abdamr|عبد الله بن عمرو|'Abdullah bin 'Amr|m
jabir|جابر|Jabir|m
ashim|عاصم|'Ashim bin Tsabit|m
qatadah|قتادة|Qatadah bin an-Nu'man|m
maliksinan|مالك بن سنان|Malik bin Sinan|m
harits|الحارث|al-Harits bin ash-Shimmah|m
abdurrahman|عبد الرحمن|'Abdurrahman bin 'Auf|m
aisyah|عائشة|'A'isyah|w
ummusulaim|أم سليم|Ummu Sulaim|w
fathimah|فاطمة|Fathimah|w
shafiyyah|صفية|Shafiyyah|w
hamnah|حمنة|Hamnah binti Jahsy|w
rubayyi|الربيع|ar-Rubayyi' binti an-Nadhr|w
wanitadinar|امرأة|Wanita Bani Dinar|w
mukhairiq|مخيريق|Mukhairiq|y
ushairim|الأصيرم|al-Ushairim|m
amrjamuh|عمرو بن الجموح|'Amr bin al-Jamuh|m
quzman|قزمان|Quzman|x
sadrabi|سعد بن الربيع|Sa'd bin ar-Rabi'|m
usaid|أسيد|Usaid bin Hudhair|m
rafi|رافع|Rafi' bin Khadij|m
samurah|سمرة|Samurah|m
ibnumaktum|ابن أم مكتوم|Ibnu Ummi Maktum|m
khaitsamah|أبو خيثمة|Abu Khaitsamah|m
sadzaid|سعد بن زيد|Sa'd bin Zaid|m
utsman|عثمان|'Utsman bin 'Affan|m
ibnumar|ابن عمر|'Abdullah bin 'Umar|m
usamah|أسامة|Usamah bin Zaid|m
zaidtsabit|زيد بن ثابت|Zaid bin Tsabit|m
bara|البراء|al-Bara' bin 'Azib|m
abdjahsy|عبد الله بن جحش|'Abdullah bin Jahsy|m
zaidharitsah|زيد بن حارثة|Zaid bin Haritsah|m
ammar|عمار|'Ammar bin Yasir|m
shb|صحابة|Para sahabat|m
shb2|صحابي|Seorang sahabat|m
shb3|رجل|Seseorang|x
anshar|أنصاري|Seorang Anshar|m
ansharm|أنصاري|Seorang Anshar|m
aus|الأوس|Kaum Aus|m
pemanah|الرماة|Para pemanah|m
mb|؟|Muslim berbaju besi|m
pemuda|صحابي|Pemuda dengan kurma|m
a1|أنصاري|Anshar|m
a2|أنصاري|Anshar|m
a3|أنصاري|Anshar|m
a4|أنصاري|Anshar|m
a5|أنصاري|Anshar|m
a6|أنصاري|Anshar|m
a7|أنصاري|Anshar|m
asyhal|بنو عبد الأشهل|Bani 'Abdil Asyhal|m
putra|أبناؤه|Putra-putranya|m
pencari|أنصاري|Utusan Nabi ﷺ|m
penyeru|منادي|Penyeru Nabi ﷺ|m
saudara|أخوان|Dua bersaudara|m
abusufyan|أبو سفيان|Abu Sufyan|q
hindun|هند|Hindun binti 'Utbah|q
wahsyi|وحشي|Wahsyi|q
jubairmuthim|جبير بن مطعم|Jubair bin Muth'im|q
ikrimah|عكرمة|'Ikrimah bin Abi Jahl|q
shafwan|صفوان|Shafwan bin Umayyah|q
ibnrabiah|ابن أبي ربيعة|'Abdullah bin Abi Rabi'ah|q
abuazzah|أبو عزة|Abu 'Azzah al-Jumahi|q
musafi|مسافع|Musafi' bin 'Abdi Manaf|q
khalid|خالد|Khalid bin al-Walid|q
amrash|عمرو|'Amr bin al-'Ash|q
abuamir|أبو عامر|Abu 'Amir|q
ibnuqamiah|ابن قمئة|Ibnu Qami'ah|q
ubay|أبي بن خلف|Ubay bin Khalaf|q
utbah|عتبة|'Utbah bin Abi Waqqash|q
ibnsyihab|ابن شهاب|'Abdullah bin Syihab|q
siba|سباع|Siba' bin 'Abdil 'Uzza|q
arthah|أرطاة|Arthah bin 'Abdi Syurahbil|q
utsmant|عثمان بن أبي طلحة|'Utsman bin Abi Thalhah|q
abusad|أبو سعد|Abu Sa'd bin Abi Thalhah|q
thalhaht|طلحة بن أبي طلحة|Thalhah bin Abi Thalhah|q
musafit|مسافع|Musafi' bin Abi Thalhah|q
julas|الجلاس|al-Julas|q
sulafah|سلافة|Sulafah|q
shuab|صؤاب|Shu'ab|q
amrah|عمرة|'Amrah binti 'Alqamah|q
syaddad|شداد|Syaddad bin al-Aswad|q
hulais|الحليس|al-Hulais bin Zabban|q
musyrik|مشرك|Seorang musyrik|q
musyrik2|مشرك|Musyrik berbaju besi|q
qfriend|قريش|Kawan-kawan Ubay|q
muawiyahm|معاوية بن المغيرة|Mu'awiyah bin al-Mughirah|q
musailamah|مسيلمة|Musailamah al-Kadzdzab|k
ibnubay|ابن أبي|'Abdullah bin Ubay|h
mirba|مربع|Mirba' bin Qaizhi|h
yahudi|يهود|Kaum Yahudi|y
mabad|معبد|Ma'bad al-Khuza'i|x
qais|عبد القيس|Rombongan 'Abdul Qais|x
ummusalith|أم سليط|Ummu Salith|w
khaitsamahs|خيثمة|Khaitsamah|m
sadkh|سعد بن خيثمة|Sa'd bin Khaitsamah|m
mubasysyir|مبشر|Mubasysyir bin 'Abdil Mundzir|m
`;
