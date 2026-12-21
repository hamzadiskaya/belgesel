setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
function wX(t,t0,sp,a,b){return a+((t-t0)*sp)%(b-a);}
const T=toucan;
function hollow(t){let s=`<rect width="${VW}" height="${VH}" fill="#3a2414"/><ellipse cx="960" cy="560" rx="760" ry="460" fill="#5a3a20"/><ellipse cx="960" cy="600" rx="660" ry="380" fill="#6a4628"/>`;for(let i=0;i<40;i++)s+=`<path d="M${400+rnd(i)*1100},${820+rnd(i+1)*120} l${20+rnd(i+2)*20},${(rnd(i+3)-0.5)*16}" stroke="#a8784a" stroke-width="6"/>`;s+=`<ellipse cx="1500" cy="300" rx="110" ry="140" fill="#cfeaa0" opacity=".5"/>`;return s;}
// 0-17 kovuk, yumurta, yavru
function tNest(t){let s;
  if(t<ST[1]){s=jungleL(t);const k=EZ(t/(ST[1]-0.2));s+=branch(200,760,1700,700);const x=lerp(-400,1000,k),y=lerp(300,620,k)+Math.sin(t*3)*20;s+=T(x,y,1.1,{t,fly:k<0.97});s+=bigText('TUKAN',960,330,180,t,0.6,{col:'#fff',until:E(0)+0.3})+bigText('gagası kocaman orman kuşu',960,440,52,t,1.2,{col:'#ffd23f',until:E(0)+0.3});return s;}
  if(t<ST[5]){s=jungleL(t);s+=bigTree(960,1080,1.2,{hole:1});if(t>=ST[2])s+=`<g transform="translate(960,840)">${T(0,0,0.5,{t,hop:1})}</g>`;if(t>=ST[3])s+=`<g transform="translate(1500,300)"><path d="M-120,-140 L60,-160 L140,40 L60,160 L-40,200 L-140,40Z" fill="#b8f08a" stroke="${K}" stroke-width="6"/><circle cx="20" cy="-20" r="16" fill="#ff3b3b"/></g>`+lbl('GÜNEY AMERİKA',1500,500,44,'#fff');if(t>=ST[4])s+=T(400,500,0.7,{t,fly:1})+T(1350,780,0.6,{t,flip:1});
    s+=pillSeq(t,[[1,'ÖNCE BEYAZ BİR YUMURTA'],[2,'YUVA: AĞAÇ KOVUĞU',null,{bg:'#fff'}],[3,'BREZİLYA, BOLİVYA, ARJANTİN...',null,{bg:'#b8f08a',size:42}],[4,'ANNE BABA SIRAYLA KULUÇKA']]);return s;}
  s=hollow(t);const hatch=t>=ST[5];
  if(!hatch||t<ST[6]){[[-120,0],[0,0],[120,0]].forEach(([dx],i)=>s+=tEgg(960+dx,800,1.4,hatch?Math.sin(t*12+i)*12:0));if(hatch)s+=lbl('ÇIT ÇIT!',960,620,64,'#ffd23f');}
  else{const op=t>=ST[13];s+=T(820,780,0.9,{t,chick:1,eyes:op,open:t>=ST[9]&&t<ST[10]})+T(1110,800,0.8,{t:t+1,chick:1,eyes:op,flip:1});
    if(t>=ST[9]&&t<ST[10])s+=`<g transform="translate(${lerp(1500,1060,EZ(ph(t,ST[9],ST[9]+1.2)))},460)">${T(0,0,0.8,{t,flip:1})}${fruit(-230,-80,1.2)}</g>`;
    if(t>=ST[10]&&t<ST[12])s+=`<circle cx="740" cy="900" r="60" fill="none" stroke="#ffd23f" stroke-width="9"/>`+lbl('TOPUK YASTIĞI',740,1010,44,'#ffd23f');
    if(t>=ST[15])s+=`<g transform="translate(960,560) scale(${EZ(ph(t,ST[15],ST[16]))})"></g>`+T(1400,420,0.5,{t});}
  s+=pillSeq(t,[[5,'~2,5 HAFTA SONRA: ÇIT!',null,{bg:'#ffd23f'}],[6,'ÇIPLAK, GÖZLER KAPALI',null,{bg:'#ff9fb3'}],[7,'GAGA DAHA MİNİCİK'],[8,'SESLERİ DUYUYORSUN'],[9,'MEYVE SERVİSİ!',null,{bg:'#fff'}],[10,'TOPUKTA SERT YASTIKLAR'],[11,'MİNİK MİNDER',null,{bg:'#b8f08a'}],[12,'1 HAFTA: SICACIK YUMAK'],[13,'3 HAFTA: GÖZLER AÇILIYOR',null,{bg:'#7ee0ff'}],[14,'İLK GÖRDÜĞÜN: KARDEŞİN'],[15,'TÜYLER ÇIKIYOR'],[16,'6 HAFTA: KAPIDAN BAK!',null,{bg:'#b8f08a'}],[17,'MEYVEYİ KENDİN YAKALA']]);return s;}
// 18-31 ilk uçuş, gaga yapısı, radyatör
function tBeak(t){let s;
  if(t<ST[21]){s=jungleL(t);s+=bigTree(300,1080,1.1,{hole:1})+branch(900,640,1800,600);const k=t<ST[19]?0:EZ(ph(t,ST[19],ST[20]));const x=lerp(330,1300,k),y=lerp(860,560,k)-Math.sin(k*Math.PI)*200;s+=T(x,y,0.7,{t,fly:k>0&&k<1,hop:k>=1});if(t>=ST[20])s+=`<path d="M300,400 Q700,${300+Math.sin(t)*10} 1100,420" stroke="#fff" stroke-width="6" stroke-dasharray="20 20" fill="none"/>`+lbl('KISA SÜZÜLMELER',700,300,48,'#fff');
    s+=pillSeq(t,[[18,'8 HAFTA: İLK UÇUŞ!',null,{bg:'#ffd23f'}],[19,'ÇIRP, ÇIRP... KONDUN!',null,{bg:'#b8f08a'}],[20,'KISA, YUVARLAK KANATLAR',null,{bg:'#fff'}]]);s+=chapter('İLK UÇUŞ',t,ST[18],'#b8f08a');return s;}
  if(t<ST[27]){s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;const cut=t>=ST[24];s+=`<g transform="translate(${cut?380:500},${cut?700:640}) scale(${cut?1.1:1.4})">${T(0,0,1,{t:t*0.3})}</g>`;
    if(t>=ST[22]&&t<ST[24])s+=ruler(560,880,1220,t,ST[22]+0.3)+lbl('~20 CM GAGA',1250,820,48,'#1d1a16');
    if(t>=ST[23]&&t<ST[24])s+=`<g transform="translate(1500,520)"><rect x="-120" y="-60" width="240" height="120" rx="10" fill="#ffd23f" stroke="${K}" stroke-width="6"/>${lbl('MAKARNA',0,14,40,'#1d1a16')}</g>`+lbl('= ~600 G',1500,660,48,'#1d1a16');
    if(cut){s+=`<g transform="translate(1340,580)"><path d="M-300,-90 Q100,-140 380,-20 Q100,60 -300,90Z" fill="#f08a2a" stroke="${K}" stroke-width="8"/>`;for(let i=0;i<40;i++)s+=`<circle cx="${-260+rnd(i)*560}" cy="${-60+rnd(i+1)*110}" r="${8+rnd(i+2)*10}" fill="#fff3d8" stroke="#c87a3a" stroke-width="3"/>`;for(let i=0;i<10;i++)s+=`<path d="M${-260+i*55},-70 L${-230+i*55},70" stroke="#c87a3a" stroke-width="4"/>`;s+=`</g>`+lbl('İÇİ SÜNGER GİBİ!',1280,400,56,'#1d1a16');if(t>=ST[26])s+=lbl('DIŞI: KERATİN (TIRNAK GİBİ)',1280,740,44,'#ff7a59');}
    s+=pillSeq(t,[[21,'İŞTE GAGAN!',null,{bg:'#ffd23f'}],[22,'TUKANLARIN EN BÜYÜĞÜ'],[23,'BİR KEDİ BOYU, ÇOK HAFİF',null,{bg:'#fff'}],[24,'GAGA AĞIR MI? HAYIR!',null,{bg:'#ff9fb3'}],[25,'KEMİK DİKMELER, BOŞLUKLAR'],[26,'HAFİF VE SAĞLAM',null,{bg:'#b8f08a'}]]);s+=chapter('SÜPER GAGA',t,ST[21],'#ffd23f');return s;}
  s=jungleL(t);const hot=t<ST[31];s+=`<rect width="${VW}" height="${VH}" fill="${hot?'#ff7a3a':'#3a7ab0'}" opacity=".18"/>`;s+=branch(300,820,1600,780)+T(900,650,1.3,{t:t*0.4});
  if(t>=ST[28]){const k=Math.abs(Math.sin(t*2));s+=`<g transform="translate(1290,530)"><path d="M-30,-40 Q160,-80 300,-20 Q160,20 -30,40Z" fill="${t>=ST[31]?'#5a7ab0':`rgb(255,${Math.round(80+k*80)},40)`}" opacity=".75"/></g>`;if(t<ST[31])for(let i=0;i<5;i++){const u=(t*0.8+i*0.2)%1;s+=`<path d="M${1350+i*50},${470-u*160} q10,-20 0,-40 q-10,-20 0,-40" stroke="#ff7a59" stroke-width="6" fill="none" opacity="${1-u}"/>`;}}
  if(t>=ST[30]&&t<ST[31])s+=`<g transform="translate(1600,300)"><rect x="-130" y="-90" width="260" height="180" rx="20" fill="#333" stroke="${K}" stroke-width="6"/><circle r="56" fill="#ff7a3a" stroke="#ffd23f" stroke-width="8"/></g>`+lbl('ISI KAMERASI',1600,470,40,'#fff');
  if(t<ST[28])s+=lbl('KUŞLAR TERLEMEZ!',960,330,64,'#fff');
  s+=pillSeq(t,[[27,'ÇOK SICAK!',null,{bg:'#ff7a59',col:'#fff'}],[28,'SIR: GAGA = RADYATÖR',null,{bg:'#ffd23f'}],[29,'KAN GAGAYA, ISI DIŞARI'],[30,'2009: ISI KAMERASIYLA GÖRÜLDÜ',null,{bg:'#fff',size:42}],[31,'SERİN GECE: ISI İÇERİDE',null,{bg:'#7ee0ff'}]]);return s;}
// 32-42 meyve, fırlat-yakala, tohum
function tFood(t){let s=jungleL(t);
  if(t<ST[38]){s+=branch(100,760,1000,720)+branch(1000,560,1800,520,14);const tossed=t>=ST[35];s+=T(700,560,1.1,{t,toss:tossed&&t<ST[36]+0.6,open:t>=ST[36]&&t<ST[36]+1});
    if(t>=ST[33]&&!tossed)s+=fruit(1180+(t<ST[34]?120:0),480,1.6);
    if(tossed&&t<ST[37]){const u=cl((t-ST[35])/Math.max(0.5,ST[36]+0.6-ST[35]));s+=fruit(lerp(1000,990,u),620-Math.sin(u*Math.PI)*380,1.6);if(t>=ST[36])s+=lbl('HOP!',1100,300,80,'#ffd23f');}
    if(t>=ST[37]){s+=`<g transform="translate(1450,880)"><ellipse rx="40" ry="16" fill="#6ab04a" stroke="${K}" stroke-width="4"/><circle cx="36" cy="-8" r="9" fill="#6ab04a"/></g><g transform="translate(1700,860)">${[0,1,2,3].map(i=>`<circle cx="${i*16}" cy="0" r="8" fill="#fff" stroke="${K}" stroke-width="3"/>`).join('')}</g>`+lbl('KERTENKELE, YUMURTA',1550,760,40,'#fff');}
    s+=chapter('MEYVE ZAMANI',t,ST[32],'#ff9fb3');s+=pillSeq(t,[[32,'ÖĞLE: KARIN GURULDUYOR'],[33,'GAGA = UZUN MAŞA',null,{bg:'#fff'}],[34,'İNCE DALA ÇIKMADAN AL'],[35,'ŞİMDİ ASIL NUMARA...',null,{bg:'#ff9fb3'}],[36,'FIRLAT VE YAKALA!',null,{bg:'#ffd23f'}],[37,'BAZEN BÖCEK, KERTENKELE']]);return s;}
  const u=cl((t-ST[39])/Math.max(1,ST[42]-ST[39]));s+=T(lerp(300,1400,u),300+Math.sin(t*3)*20,0.6,{t,fly:u<1&&t>=ST[39]});
  if(t>=ST[40]){s+=`<circle cx="1000" cy="${lerp(360,880,cl((t-ST[40])/1.2))}" r="10" fill="#6a4a2a"/>`;const g=cl((t-ST[40]-1)/2);s+=`<g transform="translate(1000,900) scale(${g})"><path d="M0,0 L0,-90" stroke="#4a9a3a" stroke-width="10"/><ellipse cx="-28" cy="-90" rx="30" ry="14" fill="#6ab04a"/><ellipse cx="28" cy="-100" rx="30" ry="14" fill="#6ab04a"/></g>`;}
  if(t>=ST[42])for(let i=0;i<5;i++)s+=`<g transform="translate(${200+i*360},900) scale(${0.4+EZ(ph(t,ST[42]+i*0.2,ST[42]+i*0.2+1))*0.4})"><rect x="-12" y="-200" width="24" height="200" fill="#6a4a2a"/><ellipse cy="-220" rx="90" ry="70" fill="#4a9a3a" stroke="${K}" stroke-width="5"/></g>`;
  s+=pillSeq(t,[[38,'DOĞADA HERKESİN YERİ VAR'],[39,'ÇEKİRDEĞİ DE YUTARSIN'],[40,'BAŞKA YERDE DÜŞER...',null,{bg:'#fff'}],[41,'VE FİLİZLENİR!',null,{bg:'#b8f08a'}],[42,'ORMANIN BAHÇIVANI!',null,{bg:'#ffd23f'}]]);return s;}
// 43-54 dalda hayat, ses, grup, tehlike
function tLife(t){let s=jungleL(t);
  if(t<ST[51]){s+=branch(100,760,1820,700);const hop=t<ST[46];s+=T(hop?wX(t,ST[43],180,300,1500):800,hop?660:640,0.9,{t,hop,open:t>=ST[47]&&t<ST[49]});
    if(t>=ST[44]&&t<ST[46])s+=`<g transform="translate(1500,330)"><circle r="150" fill="#fff" stroke="${K}" stroke-width="6"/><path d="M-90,30 L90,30" stroke="#6a4a2a" stroke-width="30"/><path d="M-10,-60 L-60,20 M10,-60 L60,20 M-10,-40 L-40,60 M10,-40 L40,60" stroke="#5a8ac8" stroke-width="14" stroke-linecap="round"/></g>`+lbl('2 ÖNDE, 2 ARKADA',1500,540,40,'#fff');
    if(t>=ST[47]&&t<ST[49])s+=lbl('RRRR! RRRR!',1150,420,64,'#ffd23f');if(t>=ST[49]&&t<ST[50])s+=lbl('TIK TIK!',1100,560,56,'#fff');
    if(t>=ST[50])s+=T(1250,640,0.8,{t:t+1,flip:1,open:Math.sin(t*2)>0})+fruit(1050,480+Math.sin(t*3)*30,1.2)+lbl('♥',1030,380,70,'#ff9fb3');
    s+=chapter('DALDA HAYAT',t,ST[43],'#7ee0ff');s+=pillSeq(t,[[43,'HAREKETLİ BİR GÜN'],[44,'YÜRÜME, SEK!',null,{bg:'#b8f08a'}],[45,'HOP, HOP: AKROBAT'],[46,'ÖĞLEDEN SONRA DİNLEN'],[47,'SESİN: KURBAĞA GİBİ!',null,{bg:'#ff9fb3'}],[48,'"BEN BURADAYIM!"',null,{bg:'#fff'}],[49,'GAGAYI TIKIRDAT'],[50,'ÇİFTLER MEYVE İKRAM EDER',null,{bg:'#ffd23f'}]]);return s;}
  const hid=t>=ST[53];s+=branch(100,760,1820,700);s+=hawk(lerp(-200,1100,cl((t-ST[51])/3))+Math.sin(t)*100,220+Math.sin(t*1.5)*30,1.1,t);
  if(!hid)s+=T(700,640,0.8,{t,open:t>=ST[53]-1})+T(1100,620,0.7,{t:t+1,flip:1});
  else{s+=T(700+lerp(0,300,cl((t-ST[53])/0.8)),650,0.7,{t,hop:t<ST[53]+0.8});}
  for(let i=0;i<8;i++)s+=`<ellipse cx="${900+(i%4)*120}" cy="${560+Math.floor(i/4)*120+Math.sin(t+i)*6}" rx="${hid?110:0}" ry="${hid?60:0}" fill="${['#3a8a3a','#4a9a3a'][i%2]}" stroke="${K}" stroke-width="4"/>`;
  if(t>=ST[52]&&t<ST[53])s+=lbl('DİKKAT!',960,420,72,'#ff7a59');
  s+=pillSeq(t,[[51,'TEHLİKE: ŞAHİN, YILAN, KEDİ',null,{bg:'#ff7a59',col:'#fff',size:42}],[52,'GRUP UYARIYOR!',null,{bg:'#fff'}],[53,'YAPRAKLARA SAKLAN',null,{bg:'#b8f08a'}],[54,'TEHLİKE GEÇTİ']]);return s;}
// 55-67 uyku, büyüme, sırlar
function tNight(t){let s;
  if(t<ST[60]){s=t<ST[59]?jungleL(t,{dusk:1}):jungleL(t,{night:1});s+=bigTree(960,1080,1.3,{hole:1});const sl=t>=ST[57];if(t<ST[56])s+=`<g transform="translate(960,800)">${T(0,0,0.5,{t,hop:1})}</g>`;else s+=`<g transform="translate(960,${sl?800:810})">${T(0,0,0.5,{t,toss:!sl&&t>=ST[56]+0.6,sleep:sl})}</g>`;if(t>=ST[57])s+=`<g transform="translate(1500,500)"><circle r="190" fill="#fff" stroke="${K}" stroke-width="6"/>${T(0,30,0.9,{t,sleep:1})}</g>`+lbl('TÜYLÜ TOP!',1500,760,48,'#fff');
    s+=chapter('İYİ GECELER',t,ST[55],'#7ee0ff');s+=pillSeq(t,[[55,'TUKAN NASIL UYUR?'],[56,'GAGAYI SIRTINA YATIR!',null,{bg:'#ffd23f'}],[57,'KUYRUĞU ÜSTE KATLA'],[58,'SICAK BATTANİYE',null,{bg:'#fff'}],[59,'CIRCIR BÖCEKLERİ...']]);return s;}
  if(t<ST[64]){s=jungleL(t);s+=bigTree(500,1080,1.1,{hole:1});s+=T(900,600,1,{t,hop:t<ST[61]});if(t>=ST[61])s+=T(1300,620,0.95,{t:t+1,flip:1});if(t>=ST[62])s+=`<g transform="translate(500,820)">${T(0,0,0.35,{t,chick:1,open:1})}</g>`;if(t>=ST[63])s+=lbl('~20 YIL!',1500,380,80,'#ffd23f');
    s+=pillSeq(t,[[60,'1 YAŞ: RENKLER CANLI'],[61,'3-4 YAŞ: EŞ VE KOVUK',null,{bg:'#ff9fb3'}],[62,'ŞİMDİ YAVRUYU SEN BESLE'],[63,'20 YILA YAKIN YAŞAR',null,{bg:'#b8f08a'}]]);return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/><g transform="translate(700,640) scale(2.3)">${T(0,0,1,{t:t*0.3})}</g>`;if(t>=ST[65])s+=`<circle cx="893" cy="456" r="70" fill="none" stroke="#5ab0e8" stroke-width="10"/>`+lbl('MAVİ GÖZ HALKASI',900,330,48,'#1d1a16');if(t>=ST[67])s+=qmark(1600,400,t,ST[67]+0.2)+lbl('EŞ İÇİN Mİ?',1600,600,44,'#1d1a16');
  s+=chapter('SIRLAR',t,ST[64],'#ffd23f');s+=pillSeq(t,[[64,'KOCAMAN AMA HAFİF',null,{bg:'#b8f08a'}],[65,'GÖZDE RENKLİ HALKA',null,{bg:'#7ee0ff'}],[66,'SERT AMA ESNEK'],[67,'RENKLER NEDEN? ARAŞTIRILIYOR',null,{bg:'#fff',size:42}]]);return s;}
// 68-74 tehditler, koruma
function tThreat(t){let s;
  if(t<ST[71]){s=`<rect width="${VW}" height="${VH}" fill="#e8dcc0"/><path d="M0,820 L${VW},820 L${VW},${VH} L0,${VH}Z" fill="#c8a870"/>`;const cut=EZ(ph(t,ST[69],ST[70]));for(let i=0;i<6;i++){const gone=i<cut*6;s+=gone?`<g transform="translate(${180+i*300},840)"><rect x="-40" y="-40" width="80" height="40" fill="#8a6a4a" stroke="${K}" stroke-width="5"/></g>`:`<g transform="translate(${180+i*300},840)"><rect x="-20" y="-360" width="40" height="360" fill="#6a4a2a"/><ellipse cy="-400" rx="130" ry="100" fill="#4a8a3a" stroke="${K}" stroke-width="5"/></g>`;}if(t>=ST[70])s+=T(960,500,0.8,{t,fly:1})+qmark(1300,360,t,ST[70]+0.3);
    s+=pillSeq(t,[[68,'AMA KÖTÜ BİR HABER...',null,{bg:'#fff'}],[69,'ORMANLAR AZALIYOR',null,{bg:'#ff7a59',col:'#fff'}],[70,'KOVUK YOK, MEYVE YOK']]);return s;}
  s=jungleL(t);if(t<ST[73]){s+=`<g transform="translate(960,620)"><rect x="-240" y="-200" width="480" height="400" fill="none" stroke="#5a5a5a" stroke-width="10"/>${[...Array(7)].map((_,i)=>`<path d="M${-180+i*60},-200 L${-180+i*60},200" stroke="#5a5a5a" stroke-width="8"/>`).join('')}${T(0,60,0.7,{t:t*0.2})}</g>`;if(t>=ST[72])s+=xm(960,620,t,ST[72]+0.3,1.4);}
  else{s+=branch(200,760,1700,720)+T(700,640,0.9,{t,hop:1})+T(1200,630,0.8,{t:t+1,flip:1});if(t>=ST[73])s+=tick(1600,300,t,ST[73]+0.3);}
  s+=pillSeq(t,[[71,'YAKALANIP SATILMAK',null,{bg:'#ff7a59',col:'#fff'}],[72,'TUKAN KAFES İÇİN DOĞMADI',null,{bg:'#fff'}],[73,'ŞİMDİLİK TEHLİKEDE DEĞİL',null,{bg:'#b8f08a'}],[74,'ORMANI KORU, TİCARETİ DURDUR',null,{bg:'#ffd23f',size:42}]]);return s;}
// 75-81
function tEnd(t){let s=jungleL(t);s+=branch(100,780,1820,740);
  if(t<ST[77]){s+=T(1450,660,0.8,{t,hop:1});s+=bigText('HADİ TOPARLAYALIM!',760,330,76,t,ST[75],{col:'#fff'});[['ÇIPLAK YAVRU',Wf(75,'yavru')],['TOPUK YASTIĞI',Wf(75,'Topuk')],['SÜNGER GAGA',Wf(76,'gagan')],['FIRLAT-YAKALA',Wf(76,'fırlatıp')],['RADYATÖR',Wf(76,'serinledin')],['ORMAN BAHÇIVANI',Wf(76,'orman')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1000:480,470+Math.floor(i/2)*110,t,tt,{bg:['#ff9fb3','#fff','#ffd23f','#b8f08a','#7ee0ff','#ffd23f'][i],size:38}));return s;}
  if(t<ST[80]){s+=T(wX(t,ST[77],120,200,1500),300+Math.sin(t*3)*20,0.6,{t,fly:1});s+=chapter('NE YAPABİLİRİZ?',t,ST[77],'#b8f08a');s+=pill('ORMANI VE AĞAÇLARI SEV',960,420,t,ST[77]+0.2,{bg:'#fff',size:42})+pill('KUŞU KAFESTE DEĞİL, DOĞADA İZLE',960,540,t,ST[78]+0.2,{bg:'#ffd23f',size:40})+pill('BİR AĞAÇ DİK!',960,660,t,ST[79]+0.2,{bg:'#b8f08a',size:42});return s;}
  for(let i=0;i<4;i++)s+=T(300+i*430,650,0.7,{t:t+i,hop:1,flip:i%2,open:i==1});s+=conf(t)+bigText('TUKAN!',960,330,180,t,ST[81]+0.1,{col:'#fff'});return s;}
runFramesL([[0,tNest],[ST[18]-0.3,tBeak],[ST[32]-0.3,tFood],[ST[43]-0.3,tLife],[ST[55]-0.3,tNight],[ST[68]-0.3,tThreat],[ST[75]-0.3,tEnd]],'TUKAN');
