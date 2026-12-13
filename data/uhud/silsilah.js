/* SILSILAH — bagan keluarga kecil. Dipanggil dari naskah dengan  silsilah:kunci
   n: [id, nama, keterangan, pihak(q/m/w/n/h/x), kolom, baris, status]   status: '' | 'badr' (tewas di Badr) | 'syahid' | 'tewas'
   e: [induk, anak]            garis orang tua -> anak
   s: [a, b, 'teks']           garis putus-putus mendatar (nikah / susuan) */
K('uhud').silsilah={
badr:{t:'Keluarga mereka yang tewas di Badr',n:[
  ['asma',"Asma' binti Mukharribah",'','x',1,0,''],
  ['jahl','Abu Jahl',"ayah 'Ikrimah",'q',0,1,'badr'],['rab',"'Abdullah bin Abi Rabi'ah",'saudara seibu Abu Jahl','q',2,1,''],
  ['ikr',"'Ikrimah",'','q',0,2,''],
  ['um','Umayyah bin Khalaf','ayah Shafwan','q',3.5,0,'badr'],
  ['ali',"'Ali bin Umayyah",'saudara Shafwan','q',3,1,'badr'],['shaf','Shafwan','','q',4,1,'']],
  e:[['asma','jahl'],['asma','rab'],['jahl','ikr'],['um','ali'],['um','shaf']]},
jubair:{t:"Dendam Jubair: pamannya, Thu'aimah",n:[
  ['adi',"'Adi",'','q',.5,0,''],['mut',"Muth'im",'ayah Jubair','q',0,1,''],['thu',"Thu'aimah",'paman Jubair','q',1,1,'badr'],['jub','Jubair','','q',0,2,'']],
  e:[['adi','mut'],['adi','thu'],['mut','jub']]},
hindun:{t:'Keluarga Hindun yang tewas di Badr',n:[
  ['rab',"Rabi'ah",'','q',1,0,''],['utb',"'Utbah",'ayah Hindun','q',.5,1,'badr'],['sya','Syaibah','paman Hindun','q',2,1,'badr'],
  ['wal','al-Walid','saudara Hindun','q',0,2,'badr'],['hin','Hindun','','q',1,2,'']],
  e:[['rab','utb'],['rab','sya'],['utb','wal'],['utb','hin']]},
hanzhalah:{t:'Hanzhalah dan istrinya',n:[
  ['am',"Abu 'Amir",'"al-Fasiq"','q',0,0,''],['ub',"'Abdullah bin Ubay",'tokoh munafiq','h',1.4,0,''],['hz','Hanzhalah','','m',0,1,''],['jm','Jamilah','','w',1.4,1,'']],
  e:[['am','hz'],['ub','jm']],s:[['hz','jm','menikah']]},
sulafah:{t:'Sulafah dan putra-putranya',n:[['su','Sulafah','','q',.6,0,''],['mu',"Musafi'",'','q',0,1,'tewas'],['ju','al-Julas','','q',1.2,1,'tewas']],e:[['su','mu'],['su','ju']]},
yaman:{t:'Ayah dan anak',n:[['ya','al-Yaman','terbunuh karena salah sasaran','m',0,0,'syahid'],['hu','Hudzaifah','','m',0,1,'']],e:[['ya','hu']]},
waqqash:{t:'Dua bersaudara di dua barisan',n:[['aw','Abu Waqqash','','x',.6,0,''],['sa',"Sa'd",'muslim','m',0,1,''],['ut',"'Utbah",'musyrik','q',1.2,1,'']],e:[['aw','sa'],['aw','ut']]},
susuan:{t:'Saudara sepersusuan',n:[['ts','Tsuwaibah',"budak Abu Lahab",'x',1,0,''],['nb','Rasulullah ﷺ','','n',0,1,''],['hm','Hamzah','','m',1,1,'syahid'],['sl','Abu Salamah','','m',2,1,'']],e:[['ts','nb'],['ts','hm'],['ts','sl']],p:1},
shafiyyah:{t:'Keluarga Hamzah',n:[['mt',"'Abdul Muththalib",'','x',.6,0,''],['hm','Hamzah','','m',0,1,'syahid'],['sh','Shafiyyah','saudari kandung Hamzah','w',1.2,1,''],['zb','az-Zubair','putra Shafiyyah','m',1.2,2,'']],e:[['mt','hm'],['mt','sh'],['sh','zb']]},
hamnah1:{t:'Keluarga Hamnah',k:'hamnah',d:['ab']},
hamnah2:{t:'Keluarga Hamnah',k:'hamnah',d:['ab','hm']},
hamnah3:{t:'Keluarga Hamnah',k:'hamnah',d:['ab','hm','mu']},
hamnah:{t:'Keluarga Hamnah',n:[['mt',"'Abdul Muththalib",'','x',.6,0,''],['hm','Hamzah','paman','m',0,1,''],['um','Umaimah','ibu Hamnah','w',1.2,1,''],['ab',"'Abdullah bin Jahsy",'saudara','m',.5,2,''],['ha','Hamnah','','w',1.9,2,''],['mu',"Mush'ab",'suami','m',3.1,2,'']],
  e:[['mt','hm'],['mt','um'],['um','ab'],['um','ha']],s:[['ha','mu','menikah']]},
dinar:{t:'Keluarganya yang gugur di Uhud',n:[['ay','Ayahnya','','m',.6,0,'syahid'],['sd','Saudaranya','','m',0,1,'syahid'],['wd','Wanita Bani Dinar','','w',1.2,1,''],['sm','Suaminya','','m',2.5,1,'syahid']],e:[['ay','sd'],['ay','wd']],s:[['wd','sm','menikah']]}
};
