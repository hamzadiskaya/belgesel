setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,140,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
function okm(x,y,t,t0){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k})"><path d="M-60,0 L-15,45 L70,-50" stroke="#3ac83a" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
function wX(t,t0,sp,a,b){return a+((t-t0)*sp)%(b-a);}
const L=leopard;
function den(t){return `<rect width="${VW}" height="${VH}" fill="#3a2a1c"/><path d="M0,0 L${VW},0 L${VW},300 Q960,120 0,300Z" fill="#6a5a4a" stroke="${K}" stroke-width="8"/><ellipse cx="1600" cy="520" rx="200" ry="260" fill="#c8e0a0" stroke="${K}" stroke-width="8"/>${[0,1,2,3].map(i=>`<path d="M${1480+i*60},300 q${Math.sin(t+i)*20},140 0,${460}" stroke="#4a8a3a" stroke-width="20" fill="none"/>`).join('')}<path d="M0,820 Q960,780 ${VW},820 L${VW},${VH} L0,${VH}Z" fill="#5a4630"/>`;}
function bigTree(t){return `<path d="M1300,1080 L1320,300 M1320,420 L1000,380 M1320,520 L1700,470" stroke="#6a4a2a" stroke-width="60" stroke-linecap="round" fill="none"/><ellipse cx="1320" cy="250" rx="420" ry="110" fill="#8aa040" stroke="${K}" stroke-width="6"/><ellipse cx="1050" cy="340" rx="200" ry="60" fill="#9ab048" stroke="${K}" stroke-width="5"/>`;}
// 0-10 sığınak
function lpDen(t){let s;
  if(t<ST[1]){s=savannaN(t,{treeX:1600});const k=EZ(t/(ST[1]-0.2));s+=L(lerp(-400,900,k),820,1,{t,run:k<0.95});s+=bigText('LEOPAR',960,330,160,t,0.6,{col:'#fff',until:E(0)+0.3})+bigText('benekli gölge',960,450,56,t,1.2,{col:'#ffd23f',until:E(0)+0.3});return s;}
  s=den(t);const mom=t<ST[7]||t>=ST[10];
  if(t>=ST[3])s+=L(700,820,0.6,{t,cub:1,eyes:0,sleep:t<ST[6]})+(t>=ST[5]?L(950,840,0.55,{t:t+1,cub:1,eyes:0,sleep:1}):'');
  if(mom&&t>=ST[2])s+=L(t<ST[7]?1150:lerp(1900,1150,EZ(ph(t,ST[10],ST[10]+2))),780,1,{t,walk:t>=ST[10]&&t<ST[10]+2,flip:t>=ST[10]});
  if(t>=ST[7]&&t<ST[10])s+=L(lerp(1150,1900,EZ(ph(t,ST[7],ST[7]+2))),780,1,{t,walk:1});
  if(t>=ST[9]&&t<ST[10])s+=lbl('HIŞIRTI...',1600,300,56,'#ff7a59');if(t>=ST[10])s+=heartIcon(950,560,pop(t,ST[10]+1,0.4),t);
  s+=pillSeq(t,[[1,'KAYALIK, SIK ÇALILIK',null,{bg:'#fff'}],[2,'GİZLİ BİR SIĞINAK'],[3,'YARIM KİLO, MİNİCİK!',null,{bg:'#ff9fb3'}],[4,'GÖZLER KAPALI',null,{bg:'#fff'}],[5,'2-3 YAVRU'],[6,'SICACIK SÜT',null,{bg:'#fff'}],[7,'ANNE YİYECEK ARIYOR'],[8,'SESSİZ OL!',null,{bg:'#ff7a59',col:'#fff'}],[10,'ANNEN GELDİ!',null,{bg:'#b8f08a'}]]);return s;}
// 11-20 göz, taşınma, oyun
function lpCub(t){let s;
  if(t<ST[13]){s=den(t);s+=`<g transform="translate(960,680)">${L(0,0,1.4,{t:t*0.3,cub:1,eyes:t>=Wf(11,'açılıyor')?1:0})}</g>`;if(t>=ST[12])s+=`<rect width="${VW}" height="${VH}" fill="#fff" opacity="${0.4*(1-cl((t-ST[12])/3))}"/>`;return s+pillSeq(t,[[11,'1 HAFTA: GÖZLER AÇILIYOR',null,{bg:'#7ee0ff'}],[12,'İLK GÖRÜNTÜ: ANNEN',null,{bg:'#fff'}]]);}
  if(t<ST[16]){s=savannaN(t,{treeX:300});s+=L(wX(t,ST[13],140,300,1700),820,1,{t,walk:1,carry:1});s+=`<g transform="translate(1700,820)"><path d="M-160,0 Q-120,-200 0,-220 Q140,-200 160,0Z" fill="#7a6a5a" stroke="${K}" stroke-width="7"/><ellipse cx="0" cy="-30" rx="60" ry="60" fill="#2a1a10"/></g>`;
    return s+chapter('TAŞINMA',t,ST[13],'#ffc89a')+pillSeq(t,[[13,'ANNE AĞZINDA TAŞIYOR',null,{bg:'#ffd23f'}],[14,'KOKU YAYILMASIN!',null,{bg:'#fff'}],[15,'HER SEFERİNDE YENİ EV']]);}
  s=savannaN(t,{treeX:1650});const pl=t>=ST[19];s+=L(pl?600+Math.sin(t*2)*200:700,820-(pl?Math.abs(Math.sin(t*3))*80:0),0.7,{t,cub:1,run:pl,leap:pl&&Math.sin(t*3)>0.5})+L(pl?1000-Math.sin(t*2)*200:1000,840,0.65,{t:t+1,cub:1,crouch:pl,flip:1});if(t>=ST[18])s+=L(1350,800,1,{t:t*0.5});
  if(t>=ST[17]&&t<ST[18])s+=lbl('İLK BENEKLER!',700,560,52,'#ffd23f');if(t>=ST[20])s+=lbl('OYUN = OKUL',960,400,64,'#fff');
  return s+chapter('OYUN ZAMANI',t,ST[16],'#b8f08a')+pillSeq(t,[[16,'6 HAFTA: DIŞARI BAK',null,{bg:'#fff'}],[17,'GRİ, KABARIK TÜYLER'],[18,'3 AY: ANNENİN PEŞİNDE',null,{bg:'#ffd23f'}],[19,'PUSU, KOVALAMACA!',null,{bg:'#b8f08a'}],[20,'SİNSİCE YÜRÜMEYİ ÖĞREN']]);}
// 21-29 beden
function lpBody(t){let s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;
  if(t<ST[25]){s+=`<g transform="translate(900,640)">${L(0,0,2,{t:t*0.3})}</g>`;if(t>=ST[22])s+=`<g transform="translate(1600,360)"><circle r="120" fill="#f0c060" stroke="${K}" stroke-width="7"/><circle r="70" fill="none" stroke="#2a1d14" stroke-width="18" stroke-dasharray="40 14"/></g>`+lbl('ROZET',1600,540,52,'#1d1a16');if(t>=ST[23]&&t<ST[24])s+=lbl('PARMAK İZİ GİBİ!',1600,620,48,'#ff7a59');if(t>=ST[24]){s=savannaN(t);for(let i=0;i<30;i++)s+=`<circle cx="${rnd(i)*VW}" cy="${640+rnd(i+1)*400}" r="${30+rnd(i+2)*30}" fill="#5a4a2a" opacity=".25"/>`;s+=L(900,860,1,{t:0,crouch:1});s+=lbl('SAKLANDI!',960,500,64,'#fff');}
    return s+chapter('BEDENİN',t,ST[21],'#ffd23f')+pillSeq(t,[[21,'ÖZEL BİR BEDEN'],[22,'ALTIN TÜY, SİYAH ROZET',null,{bg:'#fff'}],[23,'HER LEOPAR FARKLI!',null,{bg:'#ff9fb3'}],[24,'GÖLGEDE KAMUFLAJ',null,{bg:'#b8f08a'}]]);}
  if(t<ST[27]){s=`<rect width="${VW}" height="${VH}" fill="#141a2a"/>`;s+=`<g transform="translate(960,560)"><ellipse rx="300" ry="190" fill="#e8d040" stroke="${K}" stroke-width="10"/><ellipse rx="${t>=ST[26]?110:60}" ry="170" fill="#111"/><circle cx="-120" cy="-80" r="${30+Math.sin(t*4)*8}" fill="#d8ff70" opacity=".7"/></g>`+lbl('IŞIĞI YANSITAN AYNA',960,900,52,'#d8ff70');return s+pillSeq(t,[[25,'GECE GÖZLERİ!',null,{bg:'#d8ff70'}],[26,'AZ IŞIKTA BİLE GÖRÜR',null,{bg:'#fff'}]]);}
  s+=`<path d="M200,700 L1720,640" stroke="#6a4a2a" stroke-width="40" stroke-linecap="round"/>`+L(wX(t,ST[27],50,600,1200),560,1,{t,walk:1});if(t>=ST[28])s+=`<g transform="translate(1650,980)">${personL(0,0,1.3,{t,shirt:'#3a6ab0'})}</g>`+lbl('BAZEN İNSAN KADAR AĞIR',1500,500,44,'#1d1a16');if(t>=ST[29])s+=lbl('KÜÇÜK AMA ÇOK GÜÇLÜ!',700,900,56,'#ff7a59');
  return s+pillSeq(t,[[27,'KUYRUK = DENGE',null,{bg:'#ffd23f'}],[28,'BÜYÜK KÖPEK KADAR',null,{bg:'#fff'}],[29,'GÜÇLÜ KASLAR',null,{bg:'#ff7a59',col:'#fff'}]]);}
// 30-38 tırmanma, ağaç, yüzme
function lpTree(t){let s;
  if(t<ST[37]){s=savannaN(t,{noTree:1})+bigTree(t);const cl2=EZ(ph(t,ST[31],ST[31]+3));
    if(t<ST[31])s+=L(1000,860,0.9,{t,walk:0});else if(t<ST[33])s+=L(lerp(1180,1240,cl2),lerp(860,440,cl2),0.8,{t,climb:cl2<1});else if(t<ST[34])s+=L(1240,lerp(440,860,EZ(ph(t,ST[33],ST[33]+3))),0.8,{t,climb:1,flip:1});else s+=L(1500,420,0.8,{t,sleep:t>=ST[35]});
    if(t>=ST[32]&&t<ST[33])s+=L(1500,420,0.8,{t,sleep:1});if(t>=ST[35])s+=`<g transform="translate(500,860)">${lion(0,0,0.7,{t,walk:1})}</g>`+xm(500,700,t,ST[35]+2,0.6);if(t>=ST[36])s+=lbl('KENDİNDEN AĞIR YÜK!',960,980,56,'#fff');
    return s+chapter('AĞAÇ USTASI',t,ST[30],'#b8f08a')+pillSeq(t,[[30,'1 YAŞ: TIRMANMA DERSİ'],[31,'HOP, HOP, HOP!',null,{bg:'#b8f08a'}],[32,'AĞAÇTA SAATLERCE DİNLEN',null,{bg:'#fff'}],[33,'AŞAĞI İN'],[34,'YEMEĞİ AĞACA SAKLA!',null,{bg:'#ffd23f'}],[35,'ASLAN, SIRTLAN ALAMAZ'],[36,'GÜÇLÜ TAŞIYICI',null,{bg:'#fff'}]]);}
  s=savannaN(t,{treeX:300})+`<path d="M0,780 Q960,740 ${VW},780 L${VW},960 Q960,920 0,960Z" fill="#4a8ab0"/>`;s+=L(lerp(400,1500,cl((t-ST[37])/6)),830,0.9,{t,swim:1});
  return s+pillSeq(t,[[37,'SUDAN KORKMAZ!',null,{bg:'#7ee0ff'}],[38,'GEREKİRSE YÜZER',null,{bg:'#fff'}]]);}
// 39-51 bir gün
function lpDay(t){const dusk=t>=ST[44]&&t<ST[48],night=t>=ST[48];let s=savannaN(t,{noTree:1,dusk,night})+bigTree(t);
  if(t<ST[45])s+=L(1500,420,0.8,{t,sleep:t<ST[43],eyes:t>=ST[42]&&t<ST[43]?1:undefined});else if(t<ST[46])s+=L(1240,lerp(440,860,EZ(ph(t,ST[45],ST[45]+3))),0.8,{t,climb:1,flip:1});
  else if(t<ST[48])s+=L(lerp(1100,700,cl((t-ST[46])/6)),860,0.9,{t,crouch:t>=ST[47],walk:1,flip:1,night:night});
  if(t>=ST[42]&&t<ST[43])for(let i=0;i<3;i++)s+=`<g transform="translate(${300+i*220},${880})">${gazelle(0,0,0.5,t+i)}</g>`;
  if(t>=ST[48]&&t<ST[51]){const k=t<ST[49]?1:0;s+=L(t<ST[49]?wX(t,ST[48],500,200,1700):900,t<ST[49]?860:t<ST[50]?560:780,0.8,{t,run:t<ST[49],leap:t>=ST[49],night:1});if(t>=ST[49]&&t<ST[50])s+=`<path d="M780,860 L780,560" stroke="#ffd23f" stroke-width="6" stroke-dasharray="20 12"/>`+lbl('3 METRE!',600,700,56,'#ffd23f');if(t>=ST[50])s+=`<path d="M500,860 L1300,860" stroke="#ffd23f" stroke-width="6" stroke-dasharray="20 12"/>`+lbl('6 METRE!',900,960,56,'#ffd23f');}
  if(t>=ST[51])s+=L(900,860,1,{t:t*0.5,night:1});
  return s+chapter('BİR LEOPAR GÜNÜ',t,ST[39],'#ffc89a')+pillSeq(t,[[39,'HAZIR MISIN?',null,{bg:'#fff'}],[40,'ŞAFAK: AĞAÇTA UYKU',null,{bg:'#ffc89a'}],[41,'SICAK: GÖLGEDE DİNLEN'],[42,'AŞAĞIDA ANTİLOPLAR',null,{bg:'#fff'}],[43,'GERİN, ESNE!'],[44,'AKŞAM: LEOPAR SAATİ!',null,{bg:'#ff7a59',col:'#fff'}],[45,'SESSİZCE İN'],[46,'KOKLA, DİNLE',null,{bg:'#fff'}],[47,'BİR GÖLGE GİBİ'],[48,'50 KM/S\'DEN HIZLI!',null,{bg:'#ffd23f'}],[49,'3 METRE ZIPLA!',null,{bg:'#b8f08a'}],[50,'6 METRE SIÇRA!',null,{bg:'#7ee0ff'}],[51,'KARANLIK SENİN DOSTUN',null,{bg:'#fff'}]]);}
// 52-58 yalnız, ayrılık
function lpAlone(t){let s=savannaN(t,{treeX:1650});
  if(t<ST[55]){s+=L(800,860,1,{t,walk:t<ST[53]||t>=ST[54]?0:1});if(t>=ST[53]&&t<ST[54])s+=`<g transform="translate(1560,560)">${[0,1,2].map(i=>`<path d="M${-30+i*30},-40 l${10},90" stroke="#fff" stroke-width="10"/>`).join('')}</g>`+lbl('BURASI BENİM',1550,400,48,'#fff');if(t>=ST[54])s+=lbl('HIRRR, HIRRR!',1100,560,64,'#ffd23f');
    return s+chapter('YALNIZ GEZGİN',t,ST[52],'#ffc89a')+pillSeq(t,[[52,'LEOPARLAR YALNIZ YAŞAR',null,{bg:'#fff'}],[53,'PENÇE İZİ VE KOKU'],[54,'TESTERE GİBİ SES!',null,{bg:'#ffd23f'}]]);}
  const k=EZ(ph(t,ST[57],ST[57]+5));s+=L(lerp(900,2200,k),860,1,{t,walk:t>=ST[57]})+L(t<ST[58]?650:wX(t,ST[58],120,300,1600),880,0.85,{t:t+1,walk:t>=ST[58],flip:t>=ST[58]?0:0});if(t>=ST[57]&&t<ST[58])s+=heartIcon(780,600,pop(t,ST[57],0.4),t);
  return s+pillSeq(t,[[55,'1,5 YAŞ: SON YÜRÜYÜŞLER'],[56,'ANNEYLE 2 YIL',null,{bg:'#fff'}],[57,'HOŞÇA KAL, ANNE',null,{bg:'#ff9fb3'}],[58,'KENDİ YOLUNA!',null,{bg:'#b8f08a'}]]);}
// 59-67 kara panter, yayılım, Anadolu
function lpWorld(t){let s;
  if(t<ST[63]){s=`<rect width="${VW}" height="${VH}" fill="#1a2a1a"/>`+[0,1,2,3,4].map(i=>`<ellipse cx="${200+i*380}" cy="200" rx="220" ry="160" fill="#2a4a2a"/>`).join('')+`<path d="M0,820 L${VW},820 L${VW},${VH} L0,${VH}Z" fill="#2a3a22"/>`;s+=L(wX(t,ST[59],60,500,1300),800,1.3,{t,walk:1,black:1});if(t>=ST[61]&&t<ST[62])s+=`<circle cx="${wX(t,ST[59],60,500,1300)}" cy="770" r="${140+Math.sin(t*4)*10}" fill="none" stroke="#ffd23f" stroke-width="8"/>`+lbl('ROZETLER HÂLÂ ORADA!',960,420,56,'#ffd23f');if(t>=ST[62])s+=L(500,880,0.7,{t,cub:1})+L(800,880,0.7,{t:t+1,cub:1,black:1});
    return s+chapter('KARA PANTER',t,ST[59],'#c88aff')+pillSeq(t,[[59,'BAZI LEOPARLAR SİMSİYAH!',null,{bg:'#fff'}],[60,'KARA PANTER = LEOPAR',null,{bg:'#c88aff'}],[61,'IŞIKTA ROZETLER GÖRÜNÜR'],[62,'ANNE BABADAN GEÇER',null,{bg:'#b8f08a'}]]);}
  s=`<rect width="${VW}" height="${VH}" fill="#cfeaff"/><g transform="translate(960,560)"><circle r="420" fill="#5aa0d0" stroke="${K}" stroke-width="6"/><path d="M-260,-120 Q-140,-220 60,-200 Q300,-180 340,-40 Q200,40 80,0 Q0,60 -40,220 Q-180,260 -200,80 Q-300,0 -260,-120Z" fill="#c8b070" stroke="${K}" stroke-width="5"/></g>`;
  if(t<ST[65]){[[-140,80],[-100,180],[80,-60],[200,-20],[260,-120],[-40,-140]].forEach(([a,b],i)=>s+=`<circle cx="${960+a}" cy="${560+b}" r="${20*pop(t,ST[63]+0.3*i,0.3)}" fill="#ff7a59" stroke="${K}" stroke-width="4"/>`);s+=lbl('AFRİKA',800,800,44,'#1d1a16')+lbl('ASYA',1200,420,44,'#1d1a16');}
  else{s+=`<circle cx="960" cy="420" r="${40+Math.sin(t*3)*6}" fill="none" stroke="#ff3b3b" stroke-width="8"/>`+lbl('ANADOLU',960,340,52,'#ff3b3b');if(t>=ST[67])s+=`<g transform="translate(1550,600)"><rect x="-120" y="-80" width="240" height="160" rx="16" fill="#3a3a3a" stroke="${K}" stroke-width="6"/><circle r="50" fill="#111" stroke="#888" stroke-width="6"/><circle cx="90" cy="-56" r="10" fill="${Math.sin(t*6)>0?'#ff3b3b':'#5a1a1a'}"/></g>`+lbl('FOTOKAPAN',1550,740,44,'#1d1a16');}
  return s+chapter('NEREDE YAŞAR?',t,ST[63],'#7ee0ff')+pillSeq(t,[[63,'AFRİKA VE ASYA',null,{bg:'#ffd23f'}],[64,'KARLI DAĞ, SICAK ÇÖL',null,{bg:'#fff'}],[65,'ANADOLU LEOPARI',null,{bg:'#ff7a59',col:'#fff'}],[66,'TÜKENDİ SANILDI...'],[67,'GİZLİ KAMERALAR BULDU!',null,{bg:'#b8f08a'}]]);}
// 68-74 tehlike, umut
function lpThreat(t){let s=savannaN(t,{treeX:1650});
  if(t<ST[73]){if(t>=ST[69])s+=`<rect x="0" y="900" width="${VW}" height="80" fill="#5a5a5a"/><path d="M0,940 L${VW},940" stroke="#fff" stroke-width="8" stroke-dasharray="60 40"/>`;s+=L(900,840,0.9,{t,walk:0});if(t>=ST[68]&&t<ST[69])s+=xm(1650,400,t,ST[68]+1,0.6);
    if(t>=ST[71])s+=xm(500,500,t,ST[71]+0.5,0.6)+lbl('TÜYÜ ALMA!',500,680,48,'#ff3b3b');if(t>=ST[72])s+=pill('IUCN: SAVUNMASIZ',960,330,t,ST[72]+0.3,{bg:'#ff7a59',col:'#fff',size:46});
    return s+chapter('TEHLİKELER',t,ST[68],'#ff7a59')+pillSeq(t,[[68,'ORMANLAR AZALIYOR',null,{bg:'#ff7a59',col:'#fff'}],[69,'YOLLAR, TARLALAR, ŞEHİRLER'],[70,'ÇİFTLİKLERLE ÇATIŞMA',null,{bg:'#fff'}],[71,'YASADIŞI AVCILIK',null,{bg:'#ff7a59',col:'#fff'}],[72,'SAYILARI AZALIYOR']]);}
  s+=L(wX(t,ST[73],100,300,1500),840,0.9,{t,walk:1})+L(wX(t,ST[73],100,300,1500)-260,860,0.5,{t,cub:1,walk:1});s+=okm(1600,380,t,ST[73]+0.5);
  return s+pillSeq(t,[[73,'İYİ HABER!',null,{bg:'#b8f08a'}],[74,'MİLLÎ PARKLAR, KORUMA',null,{bg:'#fff'}]]);}
// 75-81
function lpEnd(t){let s=savannaN(t,{dusk:1,treeX:1650});
  if(t<ST[77]){s+=L(1450,860,0.8,{t,walk:0});s+=bigText('HADİ TOPARLAYALIM!',760,300,76,t,ST[75],{col:'#fff'});[['KÖR, MİNİCİK YAVRU',ST[75]+2],['ROZETLER',Wf(76,'rozet')],['GECE GÖZLERİ',Wf(76,'gece')],['GÜÇLÜ BEDEN',Wf(76,'güçlü')],['TIRMANDIN',Wf(76,'Tırmandın')],['YÜZDÜN',Wf(76,'yüzdün')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1000:480,440+Math.floor(i/2)*110,t,tt,{bg:['#ff9fb3','#ffd23f','#d8ff70','#ff7a59','#b8f08a','#7ee0ff'][i],size:38}));return s;}
  if(t<ST[81]){s+=L(wX(t,ST[77],100,300,1500),860,0.9,{t,walk:1});s+=chapter('NE YAPABİLİRİZ?',t,ST[77],'#b8f08a');s+=pill('DOĞAYI SEV, KORU',960,400,t,ST[77]+0.2,{bg:'#fff',size:42})+pill('POSTTAN YAPILAN ŞEY ALMA',960,520,t,ST[78]+0.2,{bg:'#ffd23f',size:42})+pill('KORUYANLARA DESTEK OL',960,640,t,ST[79]+0.2,{bg:'#b8f08a',size:42});return s;}
  s+=L(500,860,0.9,{t,run:1})+L(1000,860,0.9,{t:t+1,black:1,walk:1})+L(1450,880,0.5,{t:t+2,cub:1,run:1});s+=conf(t)+bigText('LEOPAR!',960,330,160,t,ST[81]+0.1,{col:'#fff'});return s;}
runFramesL([[0,lpDen],[ST[11]-0.3,lpCub],[ST[21]-0.3,lpBody],[ST[30]-0.3,lpTree],[ST[39]-0.3,lpDay],[ST[52]-0.3,lpAlone],[ST[59]-0.3,lpWorld],[ST[68]-0.3,lpThreat],[ST[75]-0.3,lpEnd]],'LEOPAR');
