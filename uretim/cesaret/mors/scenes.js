setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
const W_=(x,y,s,o={})=>walrus(x,y,s,o);
function herdW(t,n,y,sc){let s='';for(let i=0;i<n;i++)s+=W_(150+i*(1700/n)+(i%2)*40,y+(i%3)*40,sc,{t:t+i,flip:i%2,calf:i%5==3});return s;}
function under(t){let s=oceanL(t,{deep:1});s+=`<path d="M0,900 Q960,860 1920,900 L1920,${VH} L0,${VH}Z" fill="#5a5a50"/>`;for(let i=0;i<30;i++)s+=clam(rnd(i)*VW,930+rnd(i+1)*120,0.6);return s;}
// 0-18 doğum, ilk yüzme, ses
function mBirth(t){let s=arcticL(t);
  if(t<ST[8]){s+=W_(820,620,0.9,{t})+(t>=ST[3]?W_(1250,660,0.5,{t,calf:1}):'');if(t>=ST[7])s+=lbl('SÜT',1250,450,48);
    if(t<ST[1])s+=bigText('MORS',960,230,170,t,0.5,{col:'#ffd23f',until:E(0)+0.3})+bigText('dişli, bıyıklı buz bebeği',960,330,56,t,1.1,{col:'#fff',until:E(0)+0.3});
    else s+=pillSeq(t,[[1,'KUZEY KUTBU: EN SOĞUK YER',null,{bg:'#fff'}],[2,'AĞAÇ YOK, EV YOK: BUZ!'],[3,'BAHAR: BUZDA DOĞUM'],[4,'1 GÜNLÜK: KOCAMAN BEBEK!',null,{bg:'#ffd23f'}],[5,'KISA KOYU TÜY, BIYIKLAR'],[6,'HMM HMM: ANNE SESİ'],[7,'SÜT ZAMANI',null,{bg:'#fff'}]]);return s;}
  if(t<ST[16]){const inW=t>=ST[10];s+=W_(800,inW?700:620,0.9,{t});s+=W_(inW&&t>=ST[12]?800:1250,inW?(t>=ST[12]?560:720):660,0.5,{t,calf:1});if(t>=ST[10]&&t<ST[11])s+=bigText('ŞIP!',1300,480,90,t,Wf(10,'Şıp'),{col:'#7ee0ff'});
    s+=pillSeq(t,[[8,'İLK GÜNDEN YÜZEBİLİR',null,{bg:'#7ee0ff'}],[9,'AMA SU KAPKARA, SOĞUK!'],[10,'ŞIP! BİR AYAK'],[11,'SALLANA SALLANA YÜZ'],[12,'YORULDUN: ANNENİN SIRTINA!',null,{bg:'#ffd23f'}],[13,'SIRTTA TAŞINMAK'],[14,'1,5-2 YIL ANNEYLE',null,{bg:'#ff9fb3'}],[15,'SUDA BİLE SÜT']]);return s;}
  s+=W_(800,620,0.9,{t,flip:0})+W_(1250,660,0.5,{t,calf:1,flip:1});const n=['HIRR','HAV','HMM'];for(let i=0;i<3;i++){const u=(t*0.5+i/3)%1;s+=lbl(n[i],700+i*300,500-u*200,60,'#ffd23f');}
  s+=pillSeq(t,[[16,'BURUNLA İTİŞ, HIRILTI'],[17,'HIRLA • HAVLA • HOMURDAN',null,{bg:'#fff'}],[18,'ANNE-YAVRU SESLE ANLAŞIR']]);return s;}
// 19-25 sürü
function mHerd(t){let s=arcticL(t,{big:1});s+=chapter('SÜRÜ',t,ST[19],'#ffd23f');s+=herdW(t,t<ST[20]?3:8,560,t<ST[20]?0.35:0.3);if(t>=ST[23])s+=W_(820,780,0.6,{t})+W_(1150,820,0.35,{t,calf:1});
  if(t>=ST[24]&&t<ST[25])s+=`<g transform="translate(1600,850)"><rect x="-150" y="-60" width="300" height="80" rx="20" fill="#ff7a59" stroke="${K}" stroke-width="6"/><circle cx="-90" cy="30" r="30" fill="#333"/><circle cx="90" cy="30" r="30" fill="#333"/></g>`+lbl('= 1 MORS!',1600,720,52,'#1d1a16');
  s+=pillSeq(t,[[19,'BUZUN KENARINDA BEYAZ BİR ŞEY...'],[20,'BİNLERCE MORS!',null,{bg:'#ffd23f'}],[21,'SICAK BATTANİYE GİBİ'],[22,'ON BİNLERCE BİR ARADA!',null,{bg:'#fff'}],[23,'KENARDA DUR: DİKKAT!',null,{bg:'#ff7a59',col:'#fff'}],[24,'KÜÇÜK BİR ARABA KADAR AĞIR'],[25,'DİŞİLER DAHA HAFİF']]);return s;}
// 26-35 dişler
function mTusk(t){let s=arcticL(t);s+=chapter('DİŞLER',t,ST[26],'#fffbe8');
  if(t<ST[30]){s+=W_(800,600,1.3,{t});if(t>=ST[27]&&t<ST[28])s+=`<g transform="translate(1550,450)"><ellipse rx="150" ry="100" fill="#9aa0a8" stroke="${K}" stroke-width="6"/><path d="M120,40 Q200,100 260,60" stroke="#fffbe8" stroke-width="20" fill="none" stroke-linecap="round"/></g>`+lbl('FİL',1550,620,48);if(t>=ST[28]&&t<ST[29])s+=`<path d="M1200,700 L1200,930" stroke="#ffd23f" stroke-width="8"/>`+lbl('~1 M',1320,830,56,'#ffd23f');if(t>=ST[29])s+=W_(1500,700,0.5,{t,calf:1,tusk:0.2});
    s+=pillSeq(t,[[26,'AĞZIN İKİ YANINDA...'],[27,'FİL DİŞİ GİBİ!',null,{bg:'#fffbe8'}],[28,'HEM ERKEKTE HEM DİŞİDE • ~1 METRE',null,{bg:'#fff',size:42}],[29,'SENİNKİLER HENÜZ KÜÇÜK']]);return s;}
  const climb=t>=ST[31]&&t<ST[33];s+=W_(climb?lerp(700,900,ph(t,ST[31],E(32))):800,climb?lerp(760,620,ph(t,ST[31],E(32))):600,1.1,{t,flip:t>=ST[34]});if(t>=ST[34])s+=W_(1400,600,1.1,{t});if(t>=ST[33]&&t<ST[34])s+=`<ellipse cx="1350" cy="700" rx="70" ry="24" fill="#2a5a8a" stroke="${K}" stroke-width="5"/>`;
  s+=pillSeq(t,[[30,'BU DİŞLER NE İŞE YARAR?'],[31,'BUZA TUTUN, ÇIK!',null,{bg:'#ffd23f'}],[32,'BUZ KANCASI GİBİ'],[33,'NEFES DELİĞİ AÇ',null,{bg:'#7ee0ff'}],[34,'ERKEKLER DİŞ GÖSTERİR'],[35,'SEN DE BİR GÜN!',null,{bg:'#b8f08a'}]]);return s;}
// 36-51 dalış, bıyık, midye
function mDive(t){let s;if(t<ST[38]){s=arcticL(t);s+=chapter('DALIŞ',t,ST[36],'#7ee0ff');s+=W_(800,680,0.9,{t})+W_(1200,720,0.5,{t,calf:1});s+=pillSeq(t,[[36,'3 AYLIK: DAHA CESUR'],[37,'DERİN NEFES... DAL!',null,{bg:'#7ee0ff'}]]);return s;}
  s=under(t);s+=chapter('BIYIKLAR',t,ST[39],'#ffd23f');
  if(t<ST[45]){s+=W_(900,700,1.4,{t,rot:20});if(t>=ST[40]&&t<ST[42])s+=`<circle cx="1230" cy="700" r="110" fill="none" stroke="#ffd23f" stroke-width="8"/>`;if(t>=ST[43])for(let i=0;i<3;i++){const r=(t*120+i*60)%200;s+=`<circle cx="1260" cy="900" r="${r}" fill="none" stroke="#ffd23f" stroke-width="5" opacity="${1-r/200}"/>`;}
    s+=pillSeq(t,[[38,'AŞAĞISI SERİN VE LOŞ'],[39,'KARANLIKTA YEMEK NASIL?'],[40,'400-700 BIYIK!',null,{bg:'#ffd23f'}],[41,'KALIN, SERT, 30 SANTİM'],[42,'BIYIKLA DİBİ TARA',null,{bg:'#fff'}],[43,'3 MİLİMETRE FARKI HİSSEDER!',null,{bg:'#7ee0ff'}],[44,'BULDU: HEMEN ORAYA!']]);return s;}
  s+=W_(800,760,1.1,{t,rot:15,mouth:1});if(t>=ST[46])s+=bigText('ŞLURP!',1300,500,90,t,ST[46]+0.4,{col:'#ffd23f'});if(t>=ST[48]&&t<ST[49])s+=lbl('60 MİDYE!',1400,400,70,'#ffd23f');
  s+=pillSeq(t,[[45,'BURUNLA DİBİ KAZ'],[46,'MİDYEYİ EMEREK ÇIKAR!',null,{bg:'#ffd23f'}],[47,'BOŞ KABUKLAR KALIR'],[48,'BİR DALIŞTA ~60 MİDYE',null,{bg:'#fff'}],[49,'ÇOK ÇALIŞMAK GEREK'],[50,'DALIŞ: 5-20 DAKİKA'],[51,'NEFES İÇİN YÜZEYE!',null,{bg:'#7ee0ff'}]]);return s;}
// 52-58 yağ, renk, uyku
function mBody(t){let s=arcticL(t);s+=chapter('SICAK KAL',t,ST[52],'#ff9a3a');
  if(t<ST[57]){s+=W_(960,620,1.3,{t,calf:t<ST[56]});if(t>=ST[53]&&t<ST[55])s+=`<path d="M560,560 Q960,300 1360,560" stroke="#ffd23f" stroke-width="30" fill="none" opacity=".5"/>`+lbl('KALIN YAĞ',960,330,60,'#ffd23f');if(t>=ST[56])s=arcticL(t)+W_(600,620,0.8,{t,calf:1})+W_(1300,620,0.9,{t})+lbl('KAHVERENGİ',600,400,44)+lbl('TARÇIN',1300,380,44);
    s+=pillSeq(t,[[52,'6 AYLIK: KENDİN ARA'],[53,'DERİ ALTI: KALIN YAĞ',null,{bg:'#ff9a3a'}],[54,'SICAK BİR MONT GİBİ'],[55,'SOĞUKTA DAMARLAR DARALIR',null,{bg:'#fff'}],[56,'YAŞLANDIKÇA TARÇIN RENGİ']]);return s;}
  s=oceanL(t,{surf:1,cold:1});s+=`<g transform="translate(960,560) rotate(-80)">${walrus(0,0,0.9,{t})}</g>`;s+=`<circle cx="1040" cy="500" r="60" fill="#d8a888" opacity=".7" stroke="${K}" stroke-width="4"/>`+lbl('Z z',1150,300,60);
  s+=pillSeq(t,[[57,'BOĞAZDA HAVA KESESİ!',null,{bg:'#ffd23f'}],[58,'DİK DUR VE UYU',null,{bg:'#c9a0ff'}]]);return s;}
// 59-67 tehlike, büyüme
function mDanger(t){let s=arcticL(t);s+=chapter('TEHLİKE',t,ST[60],'#ff7a59');
  if(t<ST[64]){s+=herdW(t,t>=ST[62]?6:2,600,0.35);if(t>=ST[60]&&t<ST[61])s+=bearW(1600,780,0.6,t);if(t>=ST[61]&&t<ST[62])s+=orca(lerp(-300,2200,ph(t,ST[61],E(61))),900,0.5,{t});
    s+=pillSeq(t,[[59,'1 YAŞ: HÂLÂ ANNEYLE'],[60,'BEYAZ AYI!',null,{bg:'#ff7a59',col:'#fff'}],[61,'ORKALAR!',null,{bg:'#ff7a59',col:'#fff'}],[62,'SÜRÜ BİRBİRİNİ KORUR',null,{bg:'#b8f08a'}],[63,'BAZI ERKEKLER YARDIM EDER']]);return s;}
  s+=W_(700,620,0.8,{t})+W_(1250,640,1,{t,flip:1});s+=pillSeq(t,[[64,'2 YAŞ: ANNE YENİ YAVRU BEKLİYOR'],[65,'ARTIK BÜYÜK BİR MORSSUN',null,{bg:'#fff'}],[66,'ERKEKLER AYRI SÜRÜDE'],[67,'20-30 YIL YAŞAR',null,{bg:'#ffd23f'}]]);return s;}
// 68-73 buzlar eriyor
function mMelt(t){let s=arcticL(t,{melt:t>=ST[68]});s+=chapter('BUZLAR ERİYOR',t,ST[68],'#ff7a59');
  if(t<ST[70]){s+=W_(500,640,0.5,{t})+`<circle cx="1650" cy="160" r="${110+Math.sin(t*2)*10}" fill="#ffb84a"/>`;s+=pillSeq(t,[[68,'DÜNYA ISINIYOR',null,{bg:'#ff7a59',col:'#fff'}],[69,'ANNELER BUZA MUHTAÇ']]);return s;}
  if(t<ST[72]){s=beachL(t)+herdW(t,7,820,0.3);s+=pillSeq(t,[[70,'KIYIDA KALABALIK: ZOR',null,{bg:'#fff'}],[71,'BÜYÜK BİR TEHLİKE']]);return s;}
  s+=W_(900,640,0.8,{t});s+=pillSeq(t,[[72,'ESKİDEN ÇOK AVLANDI'],[73,'ŞİMDİ AV YASAK',null,{bg:'#b8f08a'}]]);return s;}
// 74-81 özet
function mEnd(t){let s=arcticL(t);
  if(t<ST[77]){s+=W_(1500,620,0.6,{t});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[74],{col:'#fff'});
    [['BUZDA DOĞUM',Wf(75,'buz')],['ANNENİN SIRTI',Wf(75,'sırt')],['DİŞLERLE TUTUN',Wf(75,'diş')],['BIYIKLA ARA',Wf(75,'bıyık')],['KOCA SÜRÜ',Wf(76,'sürü')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*140,t,tt,{bg:['#fff','#ff9fb3','#fffbe8','#ffd23f','#7ee0ff'][i],size:40}));return s;}
  if(t<ST[79]){s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/><g transform="translate(960,560)"><circle r="160" fill="#ffd23f" stroke="${K}" stroke-width="9"/><path d="M-60,160 L60,160 L50,240 L-50,240Z" fill="#ccc" stroke="${K}" stroke-width="7"/></g>`+lbl('IŞIĞI KAPAT!',960,900,70,'#1d1a16');s+=pill('ENERJİYİ BOŞA HARCAMA',960,170,t,ST[77]+0.2,{bg:'#b8f08a',size:46});return s;}
  if(t<ST[81]){s=`<rect width="${VW}" height="${VH}" fill="#0e1a36"/>`;for(let i=0;i<60;i++)s+=`<circle cx="${rnd(i)*VW}" cy="${rnd(i+3)*560}" r="${1.5+rnd(i+1)*2}" fill="#fff"/>`;s+=`<rect y="560" width="${VW}" height="${VH}" fill="#1a3a5a"/><path d="M-50,700 L1970,680 L1970,${VH} L-50,${VH}Z" fill="#c8dcf0"/>`+W_(800,640,0.8,{t})+W_(1150,680,0.45,{t,calf:1});return s;}
  s+=W_(960,620,1,{t})+conf(t)+bigText('MORS!',960,220,170,t,ST[81]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,mBirth],[ST[19]-0.3,mHerd],[ST[26]-0.3,mTusk],[ST[36]-0.3,mDive],[ST[52]-0.3,mBody],[ST[59]-0.3,mDanger],[ST[68]-0.3,mMelt],[ST[74]-0.3,mEnd]],'MORS');
