setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${c==="#1d1a16"?"#fff":K}" stroke-width="${c==="#1d1a16"?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function rain(t,n=40){let s='';for(let i=0;i<n;i++){const y=(t*900+rnd(i)*VH)%VH;s+=`<path d="M${rnd(i+5)*VW},${y} l-10,40" stroke="#bfe6ff" stroke-width="4" opacity=".7"/>`;}return s;}
function soil(t){let s=`<rect width="${VW}" height="${VH}" fill="#bfe6ff"/><path d="M0,330 Q960,300 1920,330 L1920,${VH} L0,${VH}Z" fill="#7cc456"/><rect y="360" width="${VW}" height="${VH}" fill="#6a4a2e"/>`;for(let i=0;i<70;i++)s+=`<circle cx="${rnd(i)*VW}" cy="${380+rnd(i+1)*700}" r="${4+rnd(i+2)*8}" fill="#5a3c22"/>`;s+=rock(1500,470,0.6);return s;}
const SN=(x,y,s,o={})=>snail(x,y,s,o);
// 0-11 toprak yuva
function sNest(t){let s=soil(t);s+=`<ellipse cx="900" cy="760" rx="320" ry="170" fill="#4a3018"/>`;
  const n=t<ST[5]?0:Math.min(30,Math.floor((t-ST[5])*8));for(let i=0;i<n;i++)s+=snailEgg(700+(i%10)*44,700+Math.floor(i/10)*44,1.2);
  if(t<ST[7]){const mx=t<ST[3]?lerp(-300,600,ph(t,0,ST[3])):600;s+=SN(mx,330,0.9,{t,mouth:t>=ST[3]&&t<ST[5]});}else if(t<E(7))s+=SN(lerp(600,2100,ph(t,ST[7],E(7))),330,0.9,{t});
  if(t>=ST[9]&&t<ST[11]){const g=EZ(ph(t,ST[9],E(10)));s+=`<g transform="translate(1250,700) scale(${2+g})"><circle r="40" fill="#fffaf0" stroke="${K}" stroke-width="3"/><g opacity="${g}">${snail(0,14,0.18,{t,baby:1})}</g></g>`;}
  if(t>=ST[11])s+=`<g transform="translate(1250,700)">${SN(0,30,0.6,{t,baby:1,mouth:1})}</g>`+bigText('HOP!',1250,520,90,t,Wf(11,'Hop'),{col:'#ffd23f',until:E(11)});
  if(t<ST[1])s+=bigText('SALYANGOZ',960,230,150,t,0.5,{col:'#ffd23f',until:E(0)+0.3})+bigText('evini sırtında taşıyan yavaş kâşif',960,330,54,t,1.1,{col:'#fff',until:E(0)+0.3});
  else s+=pillSeq(t,[[1,'TOPRAKTA BİR YUMURTA'],[2,'BAHÇE • TAŞIN DİBİ'],[3,'BACAK YOK: KOCAMAN BİR AYAK!',null,{bg:'#fff'}],[4,'2-3 SANTİM ÇUKUR'],[5,'ONLARCA YUMURTA!',null,{bg:'#ff9fb3'}],[6,'~3 MİLİMETRE: BEZELYEDEN KÜÇÜK'],[7,'ANNE BEKLEMEZ',null,{bg:'#fff'}],[8,'KARANLIK • SERİN • GÜVENLİ'],[9,'İÇERİDE BİR SALYANGOZ'],[10,'2-3 HAFTA',null,{bg:'#7ee0ff'}],[11,'1 GÜNLÜK!',null,{bg:'#b8f08a'}]]);return s;}
// 12-17 kabuk
function sShell(t){let s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;s+=chapter('KABUK',t,ST[12],'#f2dcb8');
  if(t<ST[15]){s+=SN(960,800,1.8,{t,baby:t<ST[14]+2,mouth:1});if(t>=ST[13]&&t<ST[14])s+=lbl('KABUK = VÜCUDUN PARÇASI',960,960,52,'#1d1a16');}
  else{const k=EZ(ph(t,ST[15],E(16)));s+=`<g transform="translate(960,560)">`;let d='';const R=280;for(let a=0;a<4.2*Math.PI*Math.max(0.15,k);a+=0.12){const r=R*(0.08+a/(4.2*Math.PI))*0.95;d+=(d?'L':'M')+(Math.cos(-a)*r).toFixed(1)+','+(Math.sin(-a)*r).toFixed(1);}s+=`<path d="${d}" stroke="#c98a4a" stroke-width="44" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#7a4a1e" stroke-width="8" fill="none"/></g>`;if(t>=ST[16])s+=lbl('ORTASI: EN ESKİ',960,560,40)+lbl('KENAR: EN YENİ',1400,900,44,'#1d1a16');if(t>=ST[17])s+=`<g transform="translate(1550,400)"><rect x="-90" y="-90" width="180" height="180" rx="30" fill="#fff" stroke="${K}" stroke-width="7"/>${lbl('Ca',0,24,80,'#7ee0ff')}</g>`;}
  s+=pillSeq(t,[[12,'KÜÇÜK, İNCE, SAYDAM KABUK'],[13,'KABUKLA DOĞARSIN',null,{bg:'#fff'}],[14,'İNCE VE KIRILGAN'],[15,'KABUK KENARDAN BÜYÜR!',null,{bg:'#b8f08a'}],[16,'SPİRAL: İÇTEN DIŞA'],[17,'KALSİYUM: KABUK TUĞLASI',null,{bg:'#7ee0ff'}]]);return s;}
// 18-24 gece, mukus
function sMucus(t){let s=gardenL(t,{night:1})+rain(t,t<ST[20]?40:10);s+=chapter('İLK GECE',t,ST[18],'#c9a0ff');
  if(t<ST[23]){const x=t<ST[20]?lerp(500,800,ph(t,ST[18],E(19))):lerp(500,1300,ph(t,ST[20],E(22)));s+=leaf(960,960,2.4,0);s+=SN(x,880,0.9,{t,trail:t>=ST[20]});if(t>=ST[22])for(let i=0;i<5;i++){const xx=x-120+((t*80+i*40)%200);s+=`<path d="M${xx},${880} l0,-12" stroke="#fff" stroke-width="6" opacity=".7"/>`;}
    s+=pillSeq(t,[[18,'1 HAFTALIK: YUKARI!'],[19,'ISLAK GECE = SENİN GECEN',null,{bg:'#7ee0ff'}],[20,'PARLAK İZ: MUKUS',Wf(20,'mukus')],[21,'YAPIŞKAN + KAYGAN!',null,{bg:'#fff'}],[22,'DALGA DALGA KASLAR: KAY KAY!']]);return s;}
  s+=`<g transform="translate(960,420) rotate(180)">${leaf(0,0,2.4,0)}</g>`+`<g transform="translate(960,520) scale(1,-1)">${SN(0,0,0.9,{t})}</g>`;s+=pillSeq(t,[[23,'BAŞ AŞAĞI BİLE YÜRÜRSÜN!',null,{bg:'#b8f08a'}],[24,'MUKUS: KORUR, NEMLİ TUTAR']]);return s;}
// 25-34 dokunaçlar, radula
function sHead(t){let s=`<rect width="${VW}" height="${VH}" fill="#eaf8e0"/>`;s+=chapter('DOKUNAÇLAR',t,ST[25],'#b8f08a');
  if(t<ST[30]){s+=SN(800,950,2.2,{t,eyesIn:t>=ST[29]&&Math.sin((t-ST[29])*2)>0});if(t>=ST[25])s+=lbl('ÜSTTE: 2 UZUN',1450,380,52,'#1d1a16');if(t>=ST[25])s+=lbl('ALTTA: 2 KISA',1500,760,52,'#1d1a16');if(t>=ST[26]&&t<ST[28])s+=`<circle cx="1180" cy="520" r="70" fill="none" stroke="#ff7a59" stroke-width="8"/>`+lbl('GÖZLER',1180,420,44,'#ff7a59');
    if(t>=ST[27]&&t<ST[28]&&Math.sin(t*2)>0)s+=`<rect width="${VW}" height="${VH}" fill="#000" opacity=".25"/>`;
    s+=pillSeq(t,[[25,'4 DOKUNAÇ'],[26,'GÖZLER UZUN DOKUNAÇLARIN UCUNDA!',null,{bg:'#fff'}],[27,'IŞIK, KARANLIK, GÖLGE'],[28,'ALTTAKİLER: DOKUN VE KOKLA',null,{bg:'#ff9fb3'}],[29,'HOP, İÇERİ! TIK TIK']]);return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;s+=chapter('DİŞ ŞERİDİ',t,ST[30],'#fff');s+=`<g transform="translate(960,600)"><rect x="-600" y="-110" width="1200" height="220" rx="110" fill="#ff9fb3" stroke="${K}" stroke-width="9"/>${Array.from({length:22},(_,i)=>Array.from({length:4},(_,j)=>`<path d="M${-540+i*50+((t*60)%50)},${-70+j*45} l20,10 l-20,10" fill="#fffdf0" stroke="${K}" stroke-width="2"/>`).join('')).join('')}</g>`;if(t>=ST[33])s+=leaf(400,960,1,0,cl((t-ST[33])/3));
  s+=pillSeq(t,[[30,'DİŞLERİN NEREDE?'],[31,'RADULA: DİL GİBİ BİR ŞERİT',Wf(31,'radula')],[32,'BİNLERCE MİNİK DİŞ!',null,{bg:'#ff7a59',col:'#fff'}],[33,'TÖRPÜ GİBİ: KIS KIS KIS'],[34,'YAPRAK • MEYVE • ÇÜRÜK BİTKİ']]);return s;}
// 35-46 gece, düşmanlar, hız
function sDanger(t){let s=gardenL(t,{night:t>=ST[37]&&t<ST[44]});s+=chapter('GECE VE GÜNDÜZ',t,ST[35],'#ffd23f');
  if(t<ST[38]){s+=SN(t<ST[36]?900:t<ST[37]?lerp(900,500,ph(t,ST[36],ST[36]+2)):lerp(500,1100,ph(t,ST[37],E(37))),950,0.8,{t,hide:t>=ST[36]&&t<ST[37]?1:0});if(t>=ST[36]&&t<ST[37])s+=`<circle cx="1650" cy="160" r="110" fill="#ffd23f"/>`;s+=pillSeq(t,[[35,'3 HAFTALIK'],[36,'GÜNDÜZ: KURU HAVA = TEHLİKE',null,{bg:'#ff7a59',col:'#fff'}],[37,'GECE: BAHÇE SOFRAN',null,{bg:'#c9a0ff'}]]);return s;}
  if(t<ST[44]){const hid=t>=ST[39];s+=SN(900,950,0.8,{t,hide:hid?1:0});if(t<ST[41])s+=frog(1400,980,0.9)+birdS(400,500,0.8,t);if(t>=ST[40]&&t<ST[41])for(let i=0;i<8;i++)s+=`<circle cx="${1000+rnd(i)*60}" cy="${880+rnd(i+2)*40}" r="${10+rnd(i)*12}" fill="#fff" stroke="#ddd" stroke-width="2"/>`;
    if(t>=ST[41]&&t<ST[43]){s+=rock(1450,1000,0.5)+birdS(1300,820,0.7,t);for(let i=0;i<4;i++)s+=`<path d="M${1550+i*40},990 l20,-30 l20,30Z" fill="#c98a4a" stroke="${K}" stroke-width="3"/>`;}if(t>=ST[43])s+=leaf(900,900,1.4,-10);
    s+=pillSeq(t,[[38,'KUŞ • KURBAĞA • KERTENKELE'],[39,'KABUĞUNA GİR!',null,{bg:'#fff'}],[40,'KÖPÜKLÜ MUKUS: PİS TAT!'],[41,'ARDIÇ KUŞU: TAŞA VURUR',null,{bg:'#ff7a59',col:'#fff'}],[42,'TAŞIN YANINDA KIRIK KABUKLAR'],[43,'YAPRAK ALTINDA GÜVENDESİN',null,{bg:'#b8f08a'}]]);return s;}
  s+=SN(lerp(300,700,ph(t,ST[44],E(46))),950,1.1,{t,trail:1});s+=`<path d="M300,1020 L1700,1020" stroke="#1d1a16" stroke-width="6" stroke-dasharray="20 14"/>`+lbl('1 SAAT ≈ 1-BİRKAÇ METRE',1250,900,50,'#1d1a16');s+=pillSeq(t,[[44,'2 AYLIK: KABUKTA ÇİZGİLER'],[45,'YAVAŞ AMA KARARLI',null,{bg:'#fff'}],[46,'YEMEK KAÇMAZ!']]);return s;}
// 47-57 yaz uykusu, yetişkin
function sSummer(t){if(t<ST[52]){const hot=t<ST[51];let s=gardenL(t,{noFlowers:hot});if(hot)s+=`<rect width="${VW}" height="${VH}" fill="#ffb84a" opacity=".18"/><circle cx="1650" cy="160" r="120" fill="#ffd23f"/>`;else s+=rain(t,50);
    s+=`<rect x="700" y="300" width="520" height="700" fill="#c9b8a0" stroke="${K}" stroke-width="7"/>`;s+=`<g transform="translate(960,640) rotate(-90)">${SN(0,0,1.1,{t,hide:t>=ST[48]&&t<Wf(51,'Çıt')?1:0,epi:t>=ST[48]&&t<Wf(51,'Çıt')})}</g>`;s+=chapter('YAZ UYKUSU',t,ST[47],'#ff7a59');if(t>=ST[49]&&t<ST[51])s+=lbl('EPİFRAGMA',1350,560,56,'#fff');
    s+=pillSeq(t,[[47,'KAVURUCU YAZ!',null,{bg:'#ff7a59',col:'#fff'}],[48,'DUVARA YAPIŞ, KAPAĞI KAPAT'],[49,'KURUMUŞ MUKUS KAPI',Wf(49,'epifragma')],[50,'İÇERİDE NEM • YAZ UYKUSU',null,{bg:'#fff'}],[51,'YAĞMUR: ÇIT! KAPI AÇILDI',null,{bg:'#7ee0ff'}]]);return s;}
  let s=gardenL(t);s+=chapter('YETİŞKİN',t,ST[52],'#b8f08a');
  if(t<ST[55]){s+=SN(800,950,1.3,{t});s+=`<path d="M560,520 L560,780" stroke="#1d1a16" stroke-width="6"/>`+lbl('2,5-4 cm',420,660,48,'#1d1a16');s+=pillSeq(t,[[52,'1-2 YILDA YETİŞKİN'],[53,'KABUK: 2,5-4 SANTİM'],[54,'KIVRIK DUDAK: BÜYÜME BİTTİ',null,{bg:'#fff'}]]);return s;}
  s+=SN(700,950,1,{t,mouth:1})+SN(1250,950,1,{t,flip:1,mouth:1,shell:'#b5762c'});if(t>=ST[57])for(let i=0;i<8;i++)s+=snailEgg(860+i*30,1040,1);s+=pillSeq(t,[[55,'HEM ANNE HEM BABA!',null,{bg:'#ff9fb3'}],[56,'İKİSİ DE YUMURTA YAPABİLİR'],[57,'YAVAŞ VE SABIRLI']]);return s;}
// 58-65 kış uykusu
function sWinter(t){const win=t>=ST[61]&&t<ST[63];let s=win?`<rect width="${VW}" height="${VH}" fill="#c8dcf0"/><path d="M0,330 Q960,300 1920,330 L1920,${VH} L0,${VH}Z" fill="#fff"/>`:gardenL(t,{noFlowers:t<ST[63]});if(win)for(let i=0;i<50;i++){const y=(t*60+rnd(i)*VH)%VH;s+=`<circle cx="${rnd(i+2)*VW}" cy="${y}" r="5" fill="#fff"/>`;}
  if(t<ST[61])for(let i=0;i<10;i++){const y=(t*80+rnd(i)*900)%900;s+=`<ellipse cx="${rnd(i+4)*VW}" cy="${y}" rx="18" ry="10" fill="${['#e08a2a','#c9502a','#e0b02a'][i%3]}"/>`;}
  s+=chapter('KIŞ UYKUSU',t,ST[58],'#7ee0ff');s+=`<rect y="${win?360:780}" width="${VW}" height="${VH}" fill="#6a4a2e" opacity="${t>=ST[60]?1:0}"/>`;
  const sleep=t>=ST[60]&&t<Wf(63,'Uyan');s+=SN(900,t>=ST[60]?900:950,1,{t,hide:sleep?1:0,epi:sleep});if(sleep)s+=lbl('Z z z',1050,700,64);if(t>=ST[62]&&t<ST[63]){const b=1+0.1*Math.abs(Math.sin(t*1.2));s+=`<g transform="translate(1400,500) scale(${b})"><path d="M0,40 C-80,-20 -60,-90 0,-50 C60,-90 80,-20 0,40Z" fill="#ff3b5c" stroke="${K}" stroke-width="6"/></g>`;}
  s+=pillSeq(t,[[58,'SONBAHAR: DAHA AZ YEMEK'],[59,'KIŞ İÇİN KÖŞE SEÇ'],[60,'TOPRAK + KAPAK',null,{bg:'#fff'}],[61,'KAR YAĞIYOR, SEN UYUYORSUN'],[62,'KALP YAVAŞ • -5 DERECEYE DAYANIR',null,{bg:'#7ee0ff'}],[63,'EKİM → NİSAN • UYAN!',null,{bg:'#b8f08a'}],[64,'AKCİĞERİN VAR: HAVA SOLURSUN!'],[65,'2-3 YIL YAŞAR']]);return s;}
// 66-69 Türkiye, doğa
function sTR(t){let s=gardenL(t);s+=chapter('TÜRKİYE',t,ST[66],'#ff7a59');
  if(t<ST[68]){s+=SN(650,950,0.9,{t})+(t>=ST[67]?SN(1250,950,1.4,{t,shell:'#d8b890',body:'#bca88a'}):'');if(t>=ST[67])s+=lbl('TÜRK SALYANGOZU',1250,600,48,'#1d1a16');s+=pillSeq(t,[[66,'BAHÇE SALYANGOZU: ANADOLU\'DA DA'],[67,'TÜRK SALYANGOZU: 3-6 CM',null,{bg:'#ff7a59',col:'#fff'}]]);return s;}
  s+=SN(800,950,1,{t})+leaf(1300,990,0.7,10,0.6);s+=pillSeq(t,[[68,'BAHÇIVAN BAZEN KIZAR'],[69,'ÇÜRÜK YAPRAK → TOPRAK',null,{bg:'#b8f08a'}]]);return s;}
// 70-75 özet, final
function sEnd(t){let s=gardenL(t);
  if(t<ST[73]){s+=SN(1500,950,0.9,{t});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[70],{col:'#fff'});
    [['TOPRAKTA YUMURTA',Wf(71,'yumurtadan')],['İNCE KABUK',Wf(71,'kabu')],['MUKUSLA KAY',Wf(72,'Mukus')],['DOKUNAÇLA KOKLA',Wf(72,'dokunaç')],['DİŞ ŞERİDİ',Wf(72,'şerid')],['KAPAKLA UYU',Wf(72,'kapa')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*140,t,tt,{bg:['#fff','#f2dcb8','#7ee0ff','#b8f08a','#ff9fb3','#c9a0ff'][i],size:40}));return s;}
  if(t<ST[75]){s+=rain(t,20)+SN(1200,950,1.1,{t,trail:1});s+=pill('YAVAŞÇA BAK, İZLE',600,300,t,ST[73]+0.2,{bg:'#b8f08a',size:44});if(t>=ST[74])s+=pill('YOL TEHLİKELİYSE: BÜYÜĞÜNE SÖYLE',600,440,t,ST[74]+0.2,{bg:'#fff',size:38})+pill('SONRA ELLERİNİ YIKA',600,580,t,ST[74]+1.5,{bg:'#7ee0ff',size:42});s+=chapter('NE YAPABİLİRİZ?',t,ST[73],'#b8f08a');return s;}
  s+=SN(((t-ST[75])*200)%2200-100,950,1,{t,mouth:1,trail:1})+conf(t)+bigText('SALYANGOZ!',960,220,150,t,ST[75]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,sNest],[ST[12]-0.3,sShell],[ST[18]-0.3,sMucus],[ST[25]-0.3,sHead],[ST[35]-0.3,sDanger],[ST[47]-0.3,sSummer],[ST[58]-0.3,sWinter],[ST[66]-0.3,sTR],[ST[70]-0.3,sEnd]],'SALYANGOZ');
