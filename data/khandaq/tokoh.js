/* TOKOH — id|nama Arab|nama|pihak
   pihak: n=Nabi ﷺ, m=muslim, w=muslimah, q=Quraisy, g=Ghathafan, y=Yahudi, h=munafiq, x=lainnya */
/* Tokoh tanpa nama / rombongan: hanya titik kecil tanpa papan nama (balon ucapan tetap menyebut siapa yang berbicara). */
K('khandaq').tanpaNama='shb shb2 qr yahudi qz utusan pengintai putri';
/* warna pasukan tambahan di legenda */
K('khandaq').legenda=[['g','Ghathafan'],['y','Yahudi']];
K('khandaq').tokoh=String.raw`
nabi|محمد|Rasulullah ﷺ|n
salman|سلمان|Salman al-Farisi|m
jabir|جابر|Jabir|m
istrijabir|امرأة جابر|Istri Jabir|w
bara|البراء|al-Bara' bin 'Azib|m
ibnrawahah|ابن رواحة|'Abdullah bin Rawahah|m
abuhurairah|أبو هريرة|Abu Hurairah|m
ibnumar|ابن عمر|'Abdullah bin 'Umar|m
umar|عمر|'Umar|m
ali|علي|'Ali bin Abi Thalib|m
zubair|الزبير|az-Zubair|m
ibnzubair|ابن الزبير|'Abdullah bin az-Zubair|m
umarsalamah|عمر|'Umar bin Abi Salamah|m
sadmuadz|سعد بن معاذ|Sa'd bin Mu'adz|m
sadubadah|سعد بن عبادة|Sa'd bin 'Ubadah|m
khawwat|خوات|Khawwat bin Jubair|m
ibnumaktum|ابن أم مكتوم|Ibnu Ummi Maktum|m
hudzaifah|حذيفة|Hudzaifah|m
nuaim|نعيم|Nu'aim bin Mas'ud|m
hassan|حسان|Hassan bin Tsabit|m
shafiyyah|صفية|Shafiyyah|w
aisyah|عائشة|'A'isyah|w
ummusad|أم سعد|Ibu Sa'd|w
anasaus|أنس بن أوس|Anas bin Aus|m
absahl|عبد الله بن سهل|'Abdullah bin Sahl|m
thufail|الطفيل|ath-Thufail bin an-Nu'man|m
tsalabah|ثعلبة|Tsa'labah bin Ghanamah|m
kabzaid|كعب بن زيد|Ka'b bin Zaid|m
putri|بنت بشير|Putri Basyir|w
shb|صحابة|Para sahabat|m
shb2|صحابي|Seorang sahabat|m
utusan|الوفد|Para utusan|m
abusufyan|أبو سفيان|Abu Sufyan|q
amrwudd|عمرو|'Amr bin 'Abdi Wudd|q
ikrimah|عكرمة|'Ikrimah bin Abi Jahl|q
hubairah|هبيرة|Hubairah bin Abi Wahb|q
dhirar|ضرار|Dhirar bin al-Khaththab|q
naufal|نوفل|Naufal bin 'Abdillah|q
munabbih|منبه|Munabbih bin 'Utsman|q
hibban|حبان|Hibban bin al-'Ariqah|q
qr|قريش|Quraisy|q
uyainah|عيينة|'Uyainah bin Hishn|g
haritsauf|الحارث|al-Harits bin 'Auf|g
misar|مسعر|Mis'ar bin Rukhailah|g
sallam|سلام|Sallam bin Abil Huqaiq|y
huyay|حيي|Huyay bin Akhthab|y
kinanah|كنانة|Kinanah bin ar-Rabi'|y
haudzah|هوذة|Haudzah bin Qais|y
abuammar|أبو عمار|Abu 'Ammar|y
kab|كعب بن أسد|Ka'b bin Asad|y
amrsuda|عمرو|'Amr bin Su'da|y
yahudi|يهود|Tokoh-tokoh Yahudi|y
qz|بنو قريظة|Bani Quraizhah|y
pengintai|يهودي|Seorang Yahudi|y
muattib|معتب|Mu'attib bin Qusyair|h
aus|أوس|Aus bin Qaizhi|h
ammar|عمار|'Ammar bin Yasir|m
`;
