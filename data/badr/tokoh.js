/* TOKOH — id|nama Arab|nama|pihak
   pihak: n=Nabi ﷺ, m=muslim, w=muslimah, q=Quraisy, h=munafiq, y=Yahudi, x=lainnya, k=Iblis */
/* Tokoh tanpa nama / rombongan: hanya titik kecil tanpa papan nama (balon ucapan tetap menyebut siapa yang berbicara). */
K('badr').tanpaNama='shb shb2 shb3 anshar a1 a2 a3 musy musy2 wanita gadis gadis2 budak munafiq yahudi juruseru orang putra putra2 ansharp';
K('badr').tokoh=String.raw`
nabi|محمد|Rasulullah ﷺ|n
abubakr|أبو بكر|Abu Bakr|m
umar|عمر|'Umar|m
utsman|عثمان|'Utsman bin 'Affan|m
ali|علي|'Ali bin Abi Thalib|m
hamzah|حمزة|Hamzah|m
ubaidah|عبيدة|'Ubaidah bin al-Harits|m
zubair|الزبير|az-Zubair|m
miqdad|المقداد|al-Miqdad|m
mushab|مصعب|Mush'ab bin 'Umair|m
sad|سعد|Sa'd bin Abi Waqqash|m
abdurrahman|عبد الرحمن|'Abdurrahman bin 'Auf|m
bilal|بلال|Bilal|m
ibnmasud|ابن مسعود|Ibnu Mas'ud|m
abdjahsy|عبد الله بن جحش|'Abdullah bin Jahsy|m
utbahg|عتبة بن غزوان|'Utbah bin Ghazwan|m
waqid|واقد|Waqid bin 'Abdillah|m
ibnumaktum|ابن أم مكتوم|Ibnu Ummi Maktum|m
lubabah|أبو لبابة|Abu Lubabah|m
martsad|مرثد|Martsad bin Abi Martsad|m
qaiss|قيس|Qais bin Abi Sha'sha'ah|m
kab|كعب|Ka'b bin Malik|m
bara|البراء|al-Bara' bin 'Azib|m
ibnumar|ابن عمر|Ibnu 'Umar|m
umairaw|عمير|'Umair bin Abi Waqqash|m
salamah|سلمة|Salamah bin Salamah|m
basbas|بسبس|Basbas bin 'Amr|m
adi|عدي|'Adi bin Abiz Zaghba'|m
sadmuadz|سعد بن معاذ|Sa'd bin Mu'adz|m
hubab|الحباب|al-Hubab bin al-Mundzir|m
sawad|سواد|Sawad bin Ghaziyyah|m
auf|عوف|'Auf bin al-Harits|m
muawwidz|معوذ|Mu'awwidz bin 'Afra'|m
ibnrawahah|ابن رواحة|'Abdullah bin Rawahah|m
mihja|مهجع|Mihja'|m
haritsah|حارثة|Haritsah bin Suraqah|m
ibuharitsah|أم حارثة|Ibu Haritsah|w
humam|عمير بن الحمام|'Umair bin al-Humam|m
abuhudzaifah|أبو حذيفة|Abu Hudzaifah|m
mujadzdzar|المجذر|al-Mujadzdzar bin Dziyad|m
muadzamr|معاذ بن عمرو|Mu'adz bin 'Amr|m
muadzafra|معاذ بن عفراء|Mu'adz bin 'Afra'|m
ukkasyah|عكاشة|'Ukkasyah bin Mihshan|m
rifaah|رفاعة|Rifa'ah bin Rafi'|m
qatadah|قتادة|Qatadah bin an-Nu'man|m
abuwaqid|أبو واقد|Abu Waqid al-Laitsi|m
ubadah|عبادة|'Ubadah bin ash-Shamit|m
zaid|زيد|Zaid bin Haritsah|m
usamah|أسامة|Usamah bin Zaid|m
usaid|أسيد|Usaid bin al-Hudhair|m
ashim|عاصم|'Ashim bin Tsabit|m
saudah|سودة|Saudah binti Zam'ah|w
jafar|جعفر|Ja'far bin Abi Thalib|m
najasyi|النجاشي|Najasyi|m
sadnuman|سعد بن النعمان|Sa'd bin an-Nu'man|m
zainab|زينب|Zainab binti Rasulillah ﷺ|w
hathib|حاطب|Hathib bin Abi Balta'ah|m
aburafi|أبو رافع|Abu Rafi'|m
ummfadhl|أم الفضل|Ummul Fadhl|w
atikah|عاتكة|'Atikah|x
abbas|العباس|al-'Abbas|q
aqil|عقيل|'Aqil bin Abi Thalib|q
naufalh|نوفل|Naufal bin al-Harits|q
abusufyan|أبو سفيان|Abu Sufyan bin Harb|q
abujahl|أبو جهل|Abu Jahl|q
utbah|عتبة|'Utbah bin Rabi'ah|q
syaibah|شيبة|Syaibah bin Rabi'ah|q
walid|الوليد|al-Walid bin 'Utbah|q
umayyah|أمية|Umayyah bin Khalaf|q
aliumayyah|علي بن أمية|'Ali bin Umayyah|q
istriumayyah|امرأته|Istri Umayyah|q
uqbah|عقبة|'Uqbah bin Abi Mu'aith|q
nadhr|النضر|an-Nadhr bin al-Harits|q
abulbakhtari|أبو البختري|Abul Bakhtari|q
junadah|جنادة|Junadah bin Mulaihah|q
hakim|حكيم|Hakim bin Hizam|q
abulahab|أبو لهب|Abu Lahab|q
ash|العاص|al-'Ash bin Hisyam|q
dhamdham|ضمضم|Dhamdham bin 'Amr|x
iblis|إبليس|Iblis, dalam rupa Suraqah|k
amrh|عمرو بن الحضرمي|'Amr bin al-Hadhrami|q
amirh|عامر بن الحضرمي|'Amir bin al-Hadhrami|q
utsmanabd|عثمان بن عبد الله|'Utsman bin 'Abdillah|q
hakam|الحكم|al-Hakam bin Kaisan|q
naufal|نوفل|Naufal bin 'Abdillah|q
makhramah|مخرمة|Makhramah bin Naufal|q
amrash|عمرو|'Amr bin al-'Ash|q
umairwahb|عمير بن وهب|'Umair bin Wahb|q
umairm|عمير بن وهب|'Umair bin Wahb|m
wahb|وهب|Wahb bin 'Umair|q
juhaim|جهيم|Juhaim bin ash-Shalt|q
akhnas|الأخنس|al-Akhnas bin Syariq|q
thalib|طالب|Thalib bin Abi Thalib|q
aswad|الأسود|al-Aswad bin 'Abdil Asad|q
hindun|هند|Hindun binti 'Utbah|q
ikrimah|عكرمة|'Ikrimah bin Abi Jahl|q
ubaidahs|عبيدة بن سعيد|'Ubaidah bin Sa'id|q
abdurrahmanab|عبد الرحمن|'Abdurrahman bin Abi Bakr|q
abuaziz|أبو عزيز|Abu 'Aziz bin 'Umair|q
suhail|سهيل|Suhail bin 'Amr|q
haisuman|الحيسمان|al-Haisuman|x
shafwan|صفوان|Shafwan bin Umayyah|q
aswadm|الأسود|al-Aswad bin al-Muththalib|q
abusufyanh|أبو سفيان|Abu Sufyan bin al-Harits|q
muththalib|المطلب|al-Muththalib bin Abi Wada'ah|q
abuwadaah|أبو وداعة|Abu Wada'ah|q
mikraz|مكرز|Mikraz bin Hafsh|q
amrsufyan|عمرو|'Amr bin Abi Sufyan|q
abulash|أبو العاص|Abul 'Ash bin ar-Rabi'|q
abulashm|أبو العاص|Abul 'Ash bin ar-Rabi'|m
kinanah|كنانة|Kinanah bin ar-Rabi'|q
habbar|هبار|Habbar bin al-Aswad|q
abuazzah|أبو عزة|Abu 'Azzah|q
majdi|مجدي|Majdi bin 'Amr al-Juhani|x
aslam|أسلم|Aslam|q
aridh|عريض|'Aridh Abu Yasar|q
syaikh|شيخ|Seorang tua Arab|x
badui|أعرابي|Seorang Arab badui|x
ghifari|الغفاري|Seorang Ghifar|x
fathimah|فاطمة|Fathimah|w
qutailah|قتيلة|Qutailah binti al-Harits|q
shb|صحابي|Seorang sahabat|m
shb2|صحابي|Seorang sahabat|m
shb3|صحابي|Seorang sahabat|m
anshar|أنصاري|Seorang Anshar|m
ansharp|أنصاري|Seorang Anshar yang pendek|m
a1|صحابي|Yang mengumpulkan ghanimah|m
a2|صحابي|Yang mengejar musuh|m
a3|صحابي|Yang menjaga Nabi ﷺ|m
musy|مشرك|Seorang musyrik|q
musy2|قريش|Orang-orang Quraisy|q
penunggang|راكب|Penunggang unta|x
wanita|نساء|Para wanita|x
gadis|جارية|Seorang gadis|x
gadis2|جارية|Seorang gadis|x
budak|غلام|Budaknya|x
munafiq|منافق|Seorang munafiq|h
yahudi|يهود|Kaum Yahudi|y
juruseru|منادي|Juru seru mereka|q
orang|رجل|Seseorang|q
putra|ابن|Putranya|q
putra2|ابن|Putranya|q
hudzaifah|حذيفة|Hudzaifah|m
yaman|اليمان|al-Yaman, ayahnya|m
ibnubay|ابن أبي|'Abdullah bin Ubay|h
`;
