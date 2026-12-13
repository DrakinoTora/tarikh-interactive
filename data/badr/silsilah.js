/* SILSILAH — bagan keluarga kecil. Dipanggil dari naskah dengan  silsilah:kunci
   n: [id, nama, keterangan, pihak(q/m/w/n/h/x), kolom, baris, status]   status: '' | 'syahid' | 'tewas'
   e: [induk, anak]   ·   s: [a, b, 'teks'] garis putus-putus mendatar (nikah) */
K('badr').silsilah={
hadhrami:{t:'Dua bersaudara dari al-Hadhrami',n:[['h','al-Hadhrami','','q',.6,0,''],['am',"'Amr",'dibunuh di Nakhlah','q',0,1,'tewas'],['ai',"'Amir",'menuntut balas','q',1.2,1,'']],e:[['h','am'],['h','ai']]},
atikah:{t:"Dua bersaudara, bibi dan paman Nabi ﷺ",n:[['mt',"'Abdul Muththalib",'','x',.6,0,''],['ab',"al-'Abbas",'','q',0,1,''],['at',"'Atikah",'','x',1.2,1,'']],e:[['mt','ab'],['mt','at']]},
umayyah:{t:'Umayyah dan putra-putranya',n:[['um','Umayyah bin Khalaf','','q',.6,0,'tewas'],['al',"'Ali",'','q',0,1,'tewas'],['sh','Shafwan','','q',1.2,1,'']],e:[['um','al'],['um','sh']]},
ruqayyah:{t:"'Utsman dan Ruqayyah",n:[['nb','Rasulullah ﷺ','','n',0,0,''],['rq','Ruqayyah','sedang sakit','w',0,1,''],['ut',"'Utsman",'','m',1.4,1,'']],e:[['nb','rq']],s:[['rq','ut','menikah']]},
utbah:{t:"Keluarga 'Utbah di dua barisan",n:[['rb',"Rabi'ah",'','q',1.2,0,''],['ut',"'Utbah",'','q',.6,1,''],['sy','Syaibah','','q',2.3,1,''],['wl','al-Walid','','q',0,2,''],['hu','Abu Hudzaifah','di pihak muslimin','m',1.2,2,'']],
  e:[['rb','ut'],['rb','sy'],['ut','wl'],['ut','hu']]},
hindun:{t:'Keluarga Hindun yang tewas dalam duel',n:[['rb',"Rabi'ah",'','q',1.2,0,''],['ut',"'Utbah",'ayah Hindun','q',.6,1,'tewas'],['sy','Syaibah','paman Hindun','q',2.3,1,'tewas'],['wl','al-Walid','saudara Hindun','q',0,2,'tewas'],['hn','Hindun','','q',1.2,2,'']],
  e:[['rb','ut'],['rb','sy'],['ut','wl'],['ut','hn']]},
hudzaifah:{t:'Ayah dan anak',n:[['ut',"'Utbah bin Rabi'ah",'','q',0,0,'tewas'],['hu','Abu Hudzaifah','','m',0,1,'']],e:[['ut','hu']]},
jahl:{t:'Abu Jahl dan putranya',n:[['jh','Abu Jahl','','q',0,0,''],['ik',"'Ikrimah",'','q',0,1,'']],e:[['jh','ik']]},
umar:{t:"'Umar dan pamannya",n:[['ib',"Ibu 'Umar",'','x',0,0,''],['as',"al-'Ash bin Hisyam",'paman dari pihak ibu','q',1.4,0,'tewas'],['um',"'Umar",'','m',0,1,'']],e:[['ib','um']],s:[['ib','as','saudara']]},
abubakr:{t:'Abu Bakr dan putranya',n:[['ab','Abu Bakr','','m',0,0,''],['rh',"'Abdurrahman",'masih musyrik saat itu','q',0,1,'']],e:[['ab','rh']]},
abbas:{t:"Tawanan dari Bani 'Abdil Muththalib",n:[['mt',"'Abdul Muththalib",'','x',1.2,0,''],['th','Abu Thalib','','x',0,1,''],['hr','al-Harits','','x',1.2,1,''],['ab',"al-'Abbas",'tertawan','q',2.4,1,''],['aq',"'Aqil",'tertawan','q',0,2,''],['nf','Naufal','tertawan','q',1.2,2,'']],
  e:[['mt','th'],['mt','hr'],['mt','ab'],['th','aq'],['hr','nf']]},
mushab:{t:'Dua saudara kandung',n:[['um',"'Umair",'','x',.6,0,''],['ms',"Mush'ab",'muslim','m',0,1,''],['az',"Abu 'Aziz",'tawanan','q',1.2,1,'']],e:[['um','ms'],['um','az']]},
shafwan:{t:'Ayah dan saudara Shafwan',n:[['um','Umayyah bin Khalaf','','q',.6,0,'tewas'],['al',"'Ali",'','q',0,1,'tewas'],['sh','Shafwan','','q',1.2,1,'']],e:[['um','al'],['um','sh']]},
sufyan:{t:'Abu Sufyan dan putra-putranya',n:[['ss','Abu Sufyan','','q',.6,0,''],['hz','Hanzhalah','','q',0,1,'tewas'],['am',"'Amr",'tertawan','q',1.2,1,'']],e:[['ss','hz'],['ss','am']]},
zainab:{t:'Zainab dan suaminya',n:[['nb','Rasulullah ﷺ','','n',0,0,''],['kh','Khadijah','','w',1.4,0,''],['zn','Zainab','','w',.7,1,''],['as',"Abul 'Ash",'tertawan','q',2.1,1,'']],e:[['nb','zn'],['kh','zn']],s:[['nb','kh','menikah'],['zn','as','menikah']]},
kinanah:{t:"Kinanah, ipar Zainab",n:[['rb',"ar-Rabi'",'','x',.6,0,''],['kn','Kinanah','','q',0,1,''],['as',"Abul 'Ash",'','q',1.2,1,''],['zn','Zainab','','w',2.6,1,'']],e:[['rb','kn'],['rb','as']],s:[['as','zn','menikah']]}
};
