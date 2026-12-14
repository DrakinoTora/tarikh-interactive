/* TOKOH — id|nama Arab|nama|pihak
   pihak: n=Nabi ﷺ, m=muslim, w=muslimah, y=Yahudi, h=munafik, x=lainnya */
/* Tokoh tanpa nama / rombongan: hanya titik kecil tanpa papan nama (balon ucapan tetap menyebut siapa yang berbicara). */
K('bani-quraizhah').tanpaNama='shb shb2 qz aus ghanm wanitaq mnf istriabl athiyyah';
/* warna pasukan tambahan di legenda */
K('bani-quraizhah').legenda=[['y','Bani Quraizhah']];
K('bani-quraizhah').mati={abusinan:'wafat',y:'dihukum mati'};
K('bani-quraizhah').tokoh=String.raw`
nabi|محمد|Rasulullah ﷺ|n
abubakr|أبو بكر|Abu Bakr|m
umar|عمر|'Umar|m
ali|علي|'Ali bin Abi Thalib|m
anas|أنس|Anas bin Malik|m
ibnumaktum|ابن أم مكتوم|Ibnu Ummi Maktum|m
abulubabah|أبو لبابة|Abu Lubabah|m
sadmuadz|سعد بن معاذ|Sa'd bin Mu'adz|m
ibnmaslamah|ابن مسلمة|Muhammad bin Maslamah|m
tsalabah|ثعلبة|Tsa'labah bin Sa'yah|m
usaid|أسيد|Usaid bin Sa'yah|m
asad|أسد|Asad bin 'Ubaid|m
tsabit|ثابت|Tsabit bin Qais|m
khallad|خلاد|Khallad bin Suwaid|m
abusinan|أبو سنان|Abu Sinan bin Mihshan|m
sadzaid|سعد بن زيد|Sa'd bin Zaid|m
aisyah|عائشة|'A'isyah|w
ummusalamah|أم سلمة|Ummu Salamah|w
rufaidah|رفيدة|Rufaidah|w
ummumundzir|أم المنذر|Ummul Mundzir|w
raihanah2|ريحانة|Raihanah|w
raihanah|ريحانة|Raihanah|y
kab|كعب بن أسد|Ka'b bin Asad|y
huyay|حيي|Huyay bin Akhthab|y
amrsuda|عمرو|'Amr bin Su'da|y
zabir|الزبير|az-Zabir bin Batha|y
rifaah|رفاعة|Rifa'ah bin Samau'al|y
athiyyah|عطية|'Athiyyah al-Qurazhi|y
wanitaq|امرأة|Wanita itu|y
qz|بنو قريظة|Bani Quraizhah|y
shb|صحابي|Sebagian sahabat|m
shb2|صحابي|Sebagian yang lain|m
aus|الأوس|Orang-orang Aus|m
ghanm|بنو غنم|Bani Ghanm|m
istriabl|امرأة|Istri Abu Lubabah|w
mnf|منافقون|Orang-orang munafik|h
ibnubay|ابن أبي|'Abdullah bin Ubay|h
`;
