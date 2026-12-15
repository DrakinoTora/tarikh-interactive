/* DAFTAR KISAH — urut seperti tampil di panel. Tambah kisah baru: tambah satu baris di sini, buat folder data/<key>/
   (tokoh, ayat, silsilah, naskah), daftarkan filenya di index.html, lalu jalankan  python perbarui-kisah.py
   key = nama folder data dan nama file md (../kisah-<key>.md)
   zaman = kelompok di panel (ZAMAN di bawah); tanpa zaman = 'nabi'. khalifah = judul kecil di dalam kelompok Khulafaur Rasyidin. */
window.ZAMAN=[
{key:'nabi',judul:'Zaman Nabi ﷺ',ar:'المغازي النبوية',waktu:'tahun 2–9 Hijriyah'},
{key:'khulafa',judul:'Khulafaur Rasyidin',ar:'الخلافة الراشدة',waktu:'tahun 11–40 Hijriyah'}];
window.KHALIFAH={abubakr:'Abu Bakr ash-Shiddiq · 11–13 H',umar:"'Umar bin al-Khaththab · 13–23 H",utsman:"'Utsman bin 'Affan · 23–35 H",ali:"'Ali bin Abi Thalib · 35–40 H"};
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
{key:'tabuk',judul:'Perang Tabuk',ar:'غزوة تبوك',waktu:'Rajab tahun 9 Hijriyah'},
{key:'khalid-iraq',judul:'Khalid bin al-Walid di Iraq',ar:'فتوح خالد في العراق',waktu:'Muharram–Dzulhijjah tahun 12 Hijriyah',zaman:'khulafa',khalifah:'abubakr'}
];
window.K=key=>window.KISAH.find(k=>k.key===key);
