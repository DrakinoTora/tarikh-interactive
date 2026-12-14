/* TOKOH — id|nama Arab|nama|pihak
   pihak: n=Nabi ﷺ, m=muslim, w=muslimah, g=Ghathafan dan Muharib, y=Yahudi, x=lainnya */
/* Tokoh tanpa nama / rombongan: hanya titik kecil tanpa papan nama (balon ucapan tetap menyebut siapa yang berbicara). */
K('dzatur-riqa').tanpaNama='shb gtf istrimsy suami teman';
/* warna pasukan di legenda; tidak ada Quraisy di perang ini */
K('dzatur-riqa').tanpaQuraisy=true;
K('dzatur-riqa').legenda=[['g','Ghathafan dan Muharib']];
K('dzatur-riqa').tokoh=String.raw`
nabi|محمد|Rasulullah ﷺ|n
abudzar|أبو ذر|Abu Dzar|m
utsman|عثمان|'Utsman bin 'Affan|m
abumusa|أبو موسى|Abu Musa al-Asy'ari|m
jafar|جعفر|Ja'far bin Abi Thalib|m
abuhurairah|أبو هريرة|Abu Hurairah|m
ibnumar|ابن عمر|'Abdullah bin 'Umar|m
ammar|عمار|'Ammar bin Yasir|m
abbad|عباد|'Abbad bin Bisyr|m
jabir|جابر|Jabir bin 'Abdillah|m
bilal|بلال|Bilal|m
ghaurats|غورث|Ghaurats bin al-Harits|g
amrjihasy|عمرو|'Amr bin Jihasy|y
shb|صحابي|Para sahabat|m
teman|صحابي|Seorang sahabat|m
gtf|غطفان|Ghathafan dan Muharib|g
istrimsy|امرأة|Istri seorang musyrik|g
suami|مشرك|Seorang musyrik|g
`;
