/* DAFTAR KISAH — urut seperti tampil di panel. Tambah kisah baru: tambah satu baris di sini, buat folder data/<key>/
   (tokoh, ayat, silsilah, naskah), daftarkan filenya di index.html, lalu jalankan  python perbarui-kisah.py
   key = nama folder data dan nama file md (../kisah-<key>.md) */
window.KISAH=[
{key:'badr',judul:'Perang Badr',ar:'غزوة بدر',waktu:'Ramadhan tahun 2 Hijriyah'},
{key:'uhud',judul:'Perang Uhud',ar:'غزوة أُحُد',waktu:'Syawwal tahun 3 Hijriyah'},
{key:'dzatur-riqa',judul:"Perang Dzatur Riqa'",ar:'غزوة ذات الرقاع',waktu:'Waktunya diperselisihkan: tahun 4, 5, atau setelah Khaibar'},
{key:'khandaq',judul:'Perang Khandaq (Ahzab)',ar:'غزوة الخندق',waktu:'Syawal tahun 5 Hijriyah'},
{key:'bani-quraizhah',judul:'Perang Bani Quraizhah',ar:'غزوة بني قريظة',waktu:"Dzulqa'dah tahun 5 Hijriyah"},
{key:'hudaibiyah',judul:'Perjanjian Hudaibiyah',ar:'صلح الحديبية',waktu:"Dzulqa'dah tahun 6 Hijriyah"},
{key:'khaibar',judul:'Perang Khaibar',ar:'غزوة خيبر',waktu:'Muharram tahun 7 Hijriyah'},
{key:'mutah',judul:"Perang Mu'tah",ar:'غزوة مؤتة',waktu:'Jumadal Ula tahun 8 Hijriyah'},
{key:'fathu-makkah',judul:'Fathu Makkah',ar:'فتح مكة',waktu:'Ramadhan tahun 8 Hijriyah'},
{key:'hunain',judul:"Perang Hunain dan Tha'if",ar:'غزوة حنين والطائف',waktu:'Syawal tahun 8 Hijriyah'},
{key:'tabuk',judul:'Perang Tabuk',ar:'غزوة تبوك',waktu:'Rajab tahun 9 Hijriyah'}
];
window.K=key=>window.KISAH.find(k=>k.key===key);
