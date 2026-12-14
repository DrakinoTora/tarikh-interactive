/* TOKOH — id|nama Arab|nama|pihak
   pihak: n=Nabi ﷺ, m=muslim, w=muslimah, r=Romawi, g=Arab Nasrani, y=Yahudi, x=lainnya */
/* Tokoh tanpa nama / rombongan: hanya titik kecil tanpa papan nama (balon ucapan tetap menyebut siapa yang berbicara). */
K('mutah').tanpaNama='shb yahudi sepupu yaman rumi rumi2 rumi3 lelaki pencukur miskin';
/* warna pasukan di legenda; tidak ada Quraisy di perang ini */
K('mutah').tanpaQuraisy=true;
K('mutah').legenda=[['r','Romawi'],['g','Arab Nasrani']];
/* tulisan di papan nama setelah meninggal, bila bukan "syahid": per tokoh atau per pihak */
K('mutah').mati={r:'tewas',g:'tewas'};
K('mutah').tokoh=String.raw`
nabi|محمد|Rasulullah ﷺ|n
zaid|زيد|Zaid bin Haritsah|m
jafar|جعفر|Ja'far bin Abi Thalib|m
ibnrawahah|ابن رواحة|'Abdullah bin Rawahah|m
khalid|خالد|Khalid bin al-Walid|m
zaidarqam|ابن أرقم|Zaid bin Arqam|m
quthbah|قطبة|Quthbah bin Qatadah|m
abayah|عباية|'Abayah bin Malik|m
abuhurairah|أبو هريرة|Abu Hurairah|m
tsabit|ثابت|Tsabit bin Aqram|m
ibnumar|ابن عمر|'Abdullah bin 'Umar|m
auf|عوف|'Auf bin Malik|m
asma|أسماء|Asma' binti 'Umais|w
aisyah|عائشة|'A'isyah|w
abdjafar|عبد الله|'Abdullah bin Ja'far|m
muhammadjafar|محمد|Muhammad bin Ja'far|m
abubakr|أبو بكر|Abu Bakr|m
ali|علي|'Ali bin Abi Thalib|m
masud|مسعود|Mas'ud bin al-Aswad|m
wahb|وهب|Wahb bin Sa'd|m
abbad|عباد|'Abbad bin Qais|m
harits|الحارث|al-Harits bin an-Nu'man|m
suraqah|سراقة|Suraqah bin 'Amr|m
khadijah|خديجة|Khadijah|w
haritsah|حارثة|Haritsah, ayah Zaid|x
usamah|أسامة|Usamah bin Zaid|m
abudarda|أبو الدرداء|Abud Darda'|m
heraklius|هرقل|Heraklius|r
malik|مالك|Malik bin Zafilah|g
shb|صحابة|Para sahabat|m
yahudi|يهودي|Seorang Yahudi|y
sepupu|ابن عم|Sepupu Ibnu Rawahah|m
yaman|مددي|Prajurit dari Yaman|m
rumi|رومي|Seorang Romawi|r
rumi2|رومي|Seorang Romawi|r
rumi3|رومي|Seorang Romawi|r
lelaki|رجل|Seorang lelaki|m
pencukur|الحلاق|Tukang cukur|m
miskin|مساكين|Orang-orang miskin|m
haritsumair|الحارث|al-Harits bin 'Umair|m
syurahbil|شرحبيل|Syurahbil bin 'Amr|g
yala|يعلى|Ya'la bin Munyah|m
`;
