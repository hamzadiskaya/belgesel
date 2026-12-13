setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const AX=(x,y,s,o={})=>axolotl(x,y,s,o);
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd166','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function xmarkL(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-90,-90 L90,90 M90,-90 L-90,90" stroke="#ff3b3b" stroke-width="26" stroke-linecap="round"/></g>`;}
function tickL(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><circle r="80" fill="#7ac74f" stroke="${K}" stroke-width="7"/><path d="M-40,0 l28,30 l52,-60" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
function circ(x,y,r,t,t0,inner,lab){const k=pop(t,t0,0.45);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k})"><circle r="${r}" fill="#0f2f28" stroke="#fff" stroke-width="10"/>${inner}${lab?`<text y="${r+60}" text-anchor="middle" font-size="40" fill="#fff" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">${lab}</text>`:''}</g>`;}
const surfLine=(t,y=110)=>{let d=`M0,${y}`;for(let i=0;i<=24;i++)d+=` L${i*80},${y+Math.sin(t*2+i*0.8)*8}`;return `<path d="${d} L${VW},0 L0,0Z" fill="#a8d8c0" opacity=".55"/><path d="${d}" stroke="#eaffef" stroke-width="5" fill="none"/>`;};
// 0 giriş
function aIntro(t){let s=canalL(t);
  const u=ease(ph(t,0.2,3.2));s+=AX(lerp(-500,900,u),560,0.95,{t,swim:u<1?1:0,look:[0.6,0.2]});
  s+=bigText('AKSOLOTL',960,230,170,t,0.6,{col:'#ff9fb3',until:E(0)+0.2});
  s+=bigText('gülümseyen su dostu',960,330,64,t,1.3,{col:'#e9ffd9',until:E(0)+0.2});
  return s;}
// 1-2 yer
function aPlace(t){let s=xochiL(t);
  s+=trajinera(lerp(-300,2200,ph(t,ST[1],E(2)+1)),760,0.75,t);
  s+=chapter('NEREDE YAŞAR?',t,ST[1],'#b8f08a');
  if(t<ST[2]){s+=`<g>${t>Wf(1,'Meksika')?'':''}</g>`;const k=pop(t,Wf(1,'Meksika'),0.45);if(k>0)s+=`<g transform="translate(1560,380) scale(${k})">${mexicoMap(0,0,0.85,t)}</g>`;
    s+=pill('XOCHIMILCO',700,420,t,Wf(1,'Soçimilko'),{bg:'#ffd166',size:64});s+=bigText('(okunuşu: Soçimilko)',700,520,40,t,Wf(1,'Soçimilko')+0.2,{col:'#fff'});}
  else{s+=pill('SERİN VE SAKİN SU',960,180,t,ST[2]+0.2,{bg:'#7ee0ff',size:54});s+=pill('ÇİÇEK VE SEBZE ADALARI',960,300,t,Wf(2,'çiçek'),{bg:'#b8f08a',size:54});}
  return s;}
// 3-6 yumurta ve yavru
function aEggs(t){let s=canalL(t);
  s+=eggLeaf(560,560,1.25,t);s+=eggLeaf(1350,600,1.05,t+1);
  s+=chapter('YUMURTA',t,ST[3]);
  if(t<ST[4])s+=pill('YÜZLERCE YUMURTA!',960,150,t,Wf(3,'Yüzlerce'),{bg:'#ffd166',size:60});
  if(t>=ST[4]&&t<ST[5]){s+=pill('~2 HAFTA SONRA',960,150,t,ST[4]+0.1,{bg:'#ffd166',size:56});const c=Wf(4,'çıt');s+=bigText('ÇIT!',960,330,130,t,c,{col:'#ffd166'});
    if(t>c+0.3)s+=AX(lerp(660,900,ph(t,c,E(4))),lerp(520,600,ph(t,c,E(4))),0.22,{t,swim:1,pink:0,look:[0.4,0.3]});}
  if(t>=ST[5]&&t<ST[6]){const cx=lerp(2300,1300,ease(ph(t,ST[5],ST[5]+2.5)));s+=carp(cx,330,0.7,t,1);s+=AX(560+60,620,0.22,{t,look:[-0.4,-0.6]});s+=`<g opacity=".6">`+eggLeaf(560,560,1.25,t)+`</g>`;
    s+=pill('SAKLAN!',960,150,t,ST[5]+0.3,{bg:'#ff7a59',col:'#fff',size:62});}
  if(t>=ST[6]){s+=plankton(t,40,[200,150,1500,600]);const bx=900+Math.sin(t*0.9)*160;s+=AX(bx,520,0.3,{t,swim:1,mouth:Math.max(0,Math.sin(t*3)),look:[0.6,0]});s+=pill('BİRKAÇ GÜNLÜK',960,150,t,ST[6]+0.1,{bg:'#b8f08a',size:56});}
  return s;}
// 7-12 vücut
function aBody(t){
  if(t>=ST[12]){let s=canalL(t,{plants:0});s+=tank(1340,880,700,520,t,AX(1340,620,0.55,{t,pink:1}));s+=AX(520,640,0.6,{t});
    s+=pill('DOĞADA: KOYU',520,260,t,ST[12]+0.1,{bg:'#b8a35a',size:50});s+=pill('EVDE: PEMBE',1340,260,t,Wf(12,'pembe'),{bg:'#ff9fb3',size:50});return s;}
  let s=canalL(t);s+=chapter('YAKINDAN BAK',t,ST[7],'#ff9fb3');
  let ax=960,ay=560,sc=1.15,o={t,look:[0.4,0]};
  if(t>=ST[9]&&t<ST[10]){const u=ph(t,ST[9]+0.3,ST[9]+2.2),d=ph(t,E(9)-0.6,E(9));ay=lerp(560,240,ease(u)-ease(d)*0.0);ax=960;o.swim=u<1?1:0;s+=surfLine(t,120);
    if(u>0.95){for(let i=0;i<5;i++){const b=((t*1.5+i/5)%1);s+=`<circle cx="${ax+sc*370}" cy="${200-b*120}" r="${10+i*3}" fill="none" stroke="#fff" stroke-width="4" opacity="${1-b}"/>`;}}
    s+=pill('AKCİĞER DE VAR!',1500,380,t,Wf(9,'akciğerlerin'),{bg:'#7ee0ff',size:52});s+=bigText('HAVA!',1520,520,80,t,Wf(9,'yudum'),{col:'#fff'});}
  let z=1,zx=960,zy=540;if(t>=ST[10]&&t<ST[11]){const u=ease(ph(t,ST[10],ST[10]+0.8));z=lerp(1,2.6,u);zx=lerp(960,960+288*sc,u);zy=lerp(540,560-34*sc,u);}
  if(t>=ST[11]){ay=680;o.look=[0,0.5];}
  let a=AX(ax,ay,sc,o);
  if(t>=ST[11]){const k=ph(t,Wf(11,'Böylece'),Wf(11,'Böylece')+1);s+=a+`<rect width="${VW}" height="${VH}" fill="#4a3c28" opacity="${0.35*k}"/>`;
    s+=pill('KAHVERENGİ • GRİ • ALTIN BENEK',960,170,t,Wf(11,'Kahverengi'),{bg:'#d9b54a',size:48});s+=bigText('KAMUFLAJ!',960,300,80,t,Wf(11,'Böylece'),{col:'#fff'});return s;}
  s+=camL(a,z,zx,zy);
  if(t<ST[9]&&t>=ST[8]){const gk=pop(t,Wf(8,'tüy'),0.4);if(gk>0)s+=`<circle cx="${ax+150*sc-40}" cy="${ay-60*sc-30}" r="${150*gk}" fill="none" stroke="#ffd166" stroke-width="10" stroke-dasharray="20 14"/>`;
    s+=pill('6 SOLUNGAÇ',700,170,t,Wf(8,'altı'),{bg:'#ff9fb3',size:58});s+=pill('SUDAN OKSİJEN',1300,170,t,Wf(8,'oksijeni'),{bg:'#7ee0ff',size:52});}
  if(t>=ST[10]&&t<ST[11]){s+=pill('GÖZ KAPAĞI YOK',960,170,t,ST[10]+0.4,{bg:'#ffd166',size:58});s+=bigText('HİÇ KIRPMAZ!',960,860,70,t,Wf(10,'kırpmıyorsun'),{col:'#fff'});}
  return s;}
// 13-17 özel
function aSpecial(t){
  if(t<ST[15]){let s=`<rect width="${VW}" height="${VH}" fill="url(#gSkyMx)"/><path d="M0,430 L700,430 Q760,380 900,400 L900,${VH} L0,${VH}Z" fill="#8a7a5a"/><rect x="0" y="470" width="${VW}" height="${VH-470}" fill="url(#gCanal)" opacity=".95"/>`;
    s+=`<path d="M0,470 Q500,440 900,470 L900,330 Q700,300 0,330Z" fill="#9b8a63" stroke="${K}" stroke-width="6"/>`;
    s+=chapter('SENİ ÖZEL YAPAN NE?',t,ST[13],'#d8b4ff');
    if(t<ST[14])s+=bigText('?',960,300,220,t,ST[13]+0.2,{col:'#ffd166'});
    if(t>=ST[14]){s+=salamander(420,300,0.9,t);s+=pill('ÇOĞU SEMENDER: KARADA',420,150,t,ST[14]+0.2,{bg:'#f2c94c',size:44});
      s+=AX(1350,780,0.75,{t,swim:1});s+=pill('SEN: ÖMÜR BOYU SUDA',1350,560,t,Wf(14,'Ama'),{bg:'#7ee0ff',size:44});}
    return s;}
  let s=canalL(t);
  if(t<ST[16]){s+=chapter('HEP YAVRU GİBİ',t,ST[15],'#ff9fb3');s+=AX(520,560,0.35,{t,swim:1});s+=AX(1250,560,0.85,{t});
    s+=bigText('➜',840,560,120,t,ST[15]+0.4,{col:'#fff'});s+=pill('SOLUNGAÇLAR KALIR',960,170,t,Wf(15,'solungaçların'),{bg:'#ff9fb3',size:52});s+=pill('YÜZGEÇLİ KUYRUK KALIR',960,290,t,Wf(15,'yüzgeçli'),{bg:'#ffd166',size:52});return s;}
  const x=lerp(300,1500,ph(t,ST[16],E(17)+0.5));s+=AX(x,780,0.7,{t,walk:1});
  if(t<ST[17])s+=bigText('YÜRÜYOR!',960,250,100,t,Wf(16,'yürüyerek'),{col:'#ffd166'});
  else{s+=pill('"YÜRÜYEN BALIK"',700,200,t,ST[17]+0.1,{bg:'#7ee0ff',size:52});s+=fish(700,380,1,t)+xmarkL(700,380,t,Wf(17,'balık değilsin'));s+=pill('SEMENDER ✓',1300,250,t,Wf(17,'semendersin'),{bg:'#b8f08a',size:60});}
  return s;}
// 18-22 beslenme
function aFood(t){let s=canalL(t);s+=chapter('NE YER?',t,ST[18],'#b8f08a');
  if(t<ST[20]){s+=AX(960,640,0.75,{t,look:[0.2,0.4]});
    const it=[['SOLUCAN','solucan',worm(0,0,1,t)],['LARVA','larva',larva(0,0,1.2,t)],['KABUKLU','kabuklu',shrimp(0,0,1.3,t)],['SALYANGOZ','salyangoz',snail(0,0,1,t)],['KÜÇÜK BALIK','balık',fish(0,0,0.8,t,'#b9c9a8')]];
    if(t>=ST[19])it.forEach(([lab,w,g],i)=>{const x=260+i*350,y=230;s+=circ(x,y,100,t,Wf(19,w),g,lab);});
    else s+=bigText('?',960,260,200,t,ST[18]+0.1,{col:'#ffd166'});
    return s;}
  if(t<ST[21]){const c=Wf(20,'hop');const u=ease(ph(t,c-0.2,c+0.25));const m=t>Wf(20,'ağzını')?(u<1?1:Math.max(0,1-(t-c-0.25)*3)):0;
    s+=AX(760,600,0.95,{t,mouth:m,look:[1,0.2]});if(u<1)s+=worm(lerp(1400,1110,u),lerp(600,612,u),lerp(1,0.4,u),t);
    for(let i=0;i<10;i++){const k=(t*2+i/10)%1;if(m>0.3)s+=`<path d="M${1300-k*180},${560+Math.sin(i*2)*80*(1-k)} l-30,0" stroke="#eaffef" stroke-width="5" opacity="${1-k}" stroke-linecap="round"/>`;}
    s+=bigText('HOP!',1200,330,120,t,c,{col:'#ffd166'});return s;}
  if(t<ST[22]){s+=AX(760,600,0.95,{t,look:[0.5,0.2]});s+=pill('MİNİK DİŞLER',1400,300,t,ST[21]+0.2,{bg:'#fff',size:50});s+=pill('ÇİĞNEMEZ, BÜTÜN YUTAR',1400,430,t,Wf(21,'bütün'),{bg:'#ffd166',size:48});return s;}
  const c=Wf(22,'çakıl');const u=ease(ph(t,c,c+0.6));s+=AX(760,600,0.95,{t,mouth:u>0&&u<1?1:0,look:[1,0.3]});
  [[1350,640],[1420,600],[1390,690]].forEach(([x,y],i)=>{if(u<1)s+=pebble(lerp(x,1105,u),lerp(y,620,u),16*(1-u*0.6),['#8a7a5a','#a39270','#6e6048'][i]);});
  s+=pill('ÇAKIL TAŞLARI DA!',1400,300,t,c,{bg:'#d9c08a',size:50});return s;}
// 23-30 yenilenme
function aRegen(t){let s=canalL(t);s+=chapter('İYİLEŞME',t,ST[23],'#ffd166');
  if(t<ST[24]){s+=AX(960,600,1.0,{t});s+=bigText('EN ŞAŞIRTICI YETENEK!',960,230,80,t,ST[23]+0.2,{col:'#ffd166'});return s;}
  if(t<ST[26]){const bite=Wf(24,'ısırıp');let g=t<bite+0.2?1:0;if(t>=ST[25]){g=ease(ph(t,Wf(25,'yepyeni')-0.5,E(25)-0.5));}
    s+=AX(860,600,1.15,{t,legGrow:g,look:t<ST[25]?[0.6,0.6]:[0.3,0.4]});
    if(t<ST[25]){const cu=ph(t,ST[24],bite+0.2),cb=ph(t,bite+0.2,E(24));const cx=t<bite+0.2?lerp(1900,1150,ease(cu)):lerp(1150,2100,ease(cb));s+=carp(cx,700,0.6,t,1);if(t>bite+0.2)s+=bigText('ÇAT!',1000,400,90,t,bite,{col:'#ff7a59'})+bigText('NE OLUR?',960,200,70,t,Wf(24,'Ne olur'),{col:'#fff'});}
    else{for(let i=0;i<6;i++)s+=spark(860+118*1.15+Math.cos(t*2+i)*70,600+90+Math.sin(t*3+i)*50,40,t,i);
      s+=pill('YENİ BACAK!',960,170,t,Wf(25,'yepyeni'),{bg:'#b8f08a',size:60});s+=pill('KEMİK • KAS • PARMAK',960,290,t,Wf(25,'Kemikleriyle'),{bg:'#ffd166',size:50});s+=pill('HAFTALAR - AYLAR',1500,420,t,Wf(25,'Birkaç'),{bg:'#7ee0ff',size:40});}
    return s;}
  if(t<ST[27]){s+=AX(1100,600,1.05,{t});for(let i=0;i<8;i++)s+=spark(1100-1.05*(120+i*40),600+Math.sin(t*3+i)*30,34,t,i);s+=pill('KUYRUK ✓',800,200,t,ST[26]+0.2,{bg:'#b8f08a',size:60});s+=pill('SİNİRLERİYLE BİRLİKTE',800,320,t,Wf(26,'sinirleriyle'),{bg:'#ffd166',size:46});return s;}
  if(t<ST[29]){const lens=t>=ST[28];s+=eyeDiagram(700,500,1.2,t,lens);
    if(!lens){s+=pill('GÖRMENİ SAĞLAYAN İNCE TABAKA',1300,250,t,Wf(27,'görmeni'),{bg:'#ff9fb3',size:42});s+=tickL(1350,500,t,Wf(27,'yeniden'));}
    else{s+=AX(1450,420,0.3,{t,swim:1});s+=pill('YAVRUYKEN: MİNİK MERCEK',1300,250,t,Wf(28,'merceği'),{bg:'#7ee0ff',size:42});s+=tickL(1350,600,t,Wf(28,'baştan'));}
    return s;}
  if(t<ST[30]){s+=heartIcon(700,450,2.2,t,'#ff5b7a','KALP')+brainIcon(1250,450,1.5)+tickL(900,700,t,Wf(29,'onarabilirsin'),0.8)+tickL(1450,700,t,Wf(29,'onarabilirsin')+0.2,0.8);
    s+=`<text x="1250" y="620" text-anchor="middle" font-size="34" fill="#fff" stroke="${K}" stroke-width="5" paint-order="stroke" font-family="B" font-weight="800">BEYİN</text>`;return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#e8eef2"/><rect y="760" width="${VW}" height="320" fill="#c9d3da"/><rect x="0" y="740" width="${VW}" height="30" fill="#9aa8b4"/>`;
  s+=tank(700,760,640,420,t,AX(700,560,0.5,{t,pink:1}));s+=personL(1300,1000,1.4,{t,shirt:'#ffffff',arm:0.5+0.2*Math.sin(t*2)});
  s+=chapter('BİLİM İNSANLARI',t,ST[30],'#7ee0ff');s+=pill('BELKİ BİR GÜN İNSANLARA DA',960,150,t,Wf(30,'insanlara'),{bg:'#b8f08a',size:50});
  return s;}
// 31-33 büyüme
function aGrow(t){let s=canalL(t);s+=chapter('YETİŞKİN',t,ST[31],'#ffd166');
  const sc=lerp(0.4,0.95,ease(ph(t,ST[31],ST[31]+2)));s+=AX(960,560,sc,{t});
  if(t<ST[32])s+=pill('1,5 YAŞINDA',960,180,t,Wf(31,'Bir buçuk'),{bg:'#ffd166',size:60});
  else if(t<ST[33]){s+=pencil(960-30,800,1.57*0.95*0.98);s+=pill('~23 cm',960,180,t,Wf(32,'yirmi'),{bg:'#b8f08a',size:60});s+=bigText('KALEMDEN UZUN!',960,300,64,t,Wf(32,'kurşun'),{col:'#fff'});}
  else s+=pill('DOĞADA 10-15 YIL',960,180,t,ST[33]+0.2,{bg:'#7ee0ff',size:60});
  return s;}
// 34-38 tehlikeler
function aDanger(t){
  if(t<ST[35]){let s=canalL(t)+`<rect width="${VW}" height="${VH}" fill="#0b1a16" opacity=".35"/>`;s+=AX(960,600,0.8,{t,look:[-0.5,-0.4]});s+=chapter('ZOR HAYAT',t,ST[34],'#ff7a59');return s;}
  if(t<ST[36]){let s=`<rect width="${VW}" height="${VH}" fill="url(#gSkyMx)"/><rect y="420" width="${VW}" height="${VH-420}" fill="url(#gCanal)"/>`+surfLine(t,420).replace('fill="#a8d8c0"','fill="url(#gSkyMx)"');
    const st=ph(t,Wf(35,'avlayabilirdi')-0.3,Wf(35,'avlayabilirdi')+0.3);s+=heron(1100,330,1.0,t,st<1?ease(st)*0.9:Math.max(0,0.9-(t-Wf(35,'avlayabilirdi')-0.3)*2));
    s+=AX(lerp(1150,600,ph(t,Wf(35,'avlayabilirdi')-0.1,E(35))),760,0.55,{t,swim:1,flip:1,look:[0.5,-0.6]});
    s+=chapter('DOĞAL DÜŞMAN',t,ST[35],'#b8f08a');s+=pill('BALIKÇIL',600,200,t,Wf(35,'balıkçıl'),{bg:'#c9d3de',size:56});return s;}
  if(t<ST[37]){let s=xochiL(t);s+=personL(900,700,0.9,{t,hat:1,arm:ph(t,ST[36],E(36))});s+=bucket(1000,620,0.6,'');
    for(let i=0;i<4;i++){const u=ph(t,ST[36]+1+i*0.6,ST[36]+2+i*0.6);if(u>0)s+=(i%2?carp:tilapia)(lerp(1040,1250+i*80,u),lerp(560,700,u)-Math.sin(u*Math.PI)*120,0.25,t,0);}
    s+=pill('SAZAN',700,200,t,Wf(36,'sazan'),{bg:'#d99a48',size:54})+pill('TİLAPYA',1200,200,t,Wf(36,'tilapya'),{bg:'#8a9aa5',size:54});return s;}
  if(t<ST[38]){let s=canalL(t)+`<rect width="${VW}" height="${VH}" fill="#2a2a10" opacity=".15"/>`;
    for(let i=0;i<5;i++){const x=((t*120*(i%2?1:-1)+i*500)%2400+2400)%2400-240;s+=(i%2?carp:tilapia)(x,200+i*120,0.55,t+i,i%2?0:1);}
    s+=eggLeaf(400,640,0.9,t);if(t<Wf(37,'yiyorlar')+0.8)s+=xmarkL(400,560,t,Wf(37,'yiyorlar'));
    s+=pill('ÇOK ÇOĞALDILAR',960,140,t,Wf(37,'çoğaldı'),{bg:'#ff7a59',col:'#fff',size:52});s+=AX(1300,820,0.5,{t,look:[-0.6,-0.6]});s+=pill('YEMEĞİNİ KAPIYORLAR',1300,600,t,Wf(37,'kapıyorlar'),{bg:'#ffd166',size:44});return s;}
  let s=xochiL(t,{grey:1,noSun:1})+`<rect y="520" width="${VW}" height="560" fill="#6b6a50" opacity=".55"/>`;s+=pipe(260,640,1.2,t);
  for(let i=0;i<6;i++)s+=bag(400+i*230,720+Math.sin(t+i)*14,0.6,t+i);s+=pill('SU AZALDI',800,200,t,Wf(38,'azaldı'),{bg:'#7ee0ff',size:56})+pill('KİRLENDİ',1300,200,t,Wf(38,'kirlendi'),{bg:'#9a9a6a',size:56});return s;}
// 39-41 insanlar
function aHumans(t){
  if(t<ST[40]){let s=xochiL(t);const u=ph(t,ST[39]+0.6,E(39));s+=`<path d="M560,720 L1260,720 L1220,770 L600,770Z" fill="#3b82c4" stroke="${K}" stroke-width="6"/>`+personL(800,722,0.8,{t,hat:1,arm:0.8})+net(1050,720-Math.sin(u*Math.PI)*120,0.8,t);
    s+=chapter('İNSANLAR',t,ST[39],'#ff7a59');s+=pill('YAKALANDILAR',1300,200,t,Wf(39,'yakalandı'),{bg:'#ff7a59',col:'#fff',size:54});return s;}
  if(t<ST[41]){let s=`<rect width="${VW}" height="${VH}" fill="#f6e3b8"/>`;for(let i=0;i<8;i++)s+=`<rect x="${i*240}" y="0" width="120" height="260" fill="${['#ff5b7a','#ffd166','#7ee0ff','#b8f08a'][i%4]}" opacity=".7"/>`;
    s+=`<rect x="200" y="620" width="1520" height="60" fill="#a8743c" stroke="${K}" stroke-width="6"/><rect x="230" y="680" width="40" height="300" fill="#7a5230"/><rect x="1650" y="680" width="40" height="300" fill="#7a5230"/>`;
    [[500,'YEMEK','#ffd166','pazarlarda'],[960,'İLAÇ','#7ee0ff','ilaç'],[1420,'EVCİL HAYVAN','#ff9fb3','evde']].forEach(([x,l,c,w])=>{s+=bucket(x,610,0.8,`<g transform="translate(0,-110) scale(0.22)">${AX(0,0,1,{t,look:[0,0.6]})}</g>`)+pill(l,x,380,t,Wf(40,w),{bg:c,size:48});});
    s+=chapter('PAZARDA SATILDI',t,ST[40],'#ffd166');return s;}
  let s=`<rect width="${VW}" height="${VH}" fill="#eef3f6"/><rect y="760" width="${VW}" height="320" fill="#d8dfe4"/>`;
  [[420,0],[960,1],[1500,2]].forEach(([x,i])=>{s+=tank(x,760,420,320,t,AX(x+Math.sin(t+i)*20,600,0.32,{t:t+i,pink:1}));});
  s+=pill('EVLERDE VE LABORATUVARLARDA',960,170,t,ST[41]+0.2,{bg:'#ff9fb3',size:48});s+=pill('HEPSİ YETİŞTİRİLMİŞ',960,290,t,Wf(41,'hepsi'),{bg:'#b8f08a',size:48});return s;}
// 42-45 nadir ve umut
function aRare(t){
  if(t<ST[44]){let s=canalL(t)+`<rect width="${VW}" height="${VH}" fill="#0b1a16" opacity=".3"/>`;s+=AX(960,640,0.6,{t,look:[0,0.3]});
    if(t<ST[43]){s+=chapter('ÇOK AZ KALDI',t,ST[42],'#ff7a59');s+=bigText('1000’DEN AZ?',960,280,110,t,Wf(42,'bin'),{col:'#ffd166'});}
    else{const k=pop(t,ST[43]+0.3,0.45);if(k>0)s+=`<g transform="translate(960,300) scale(${k})"><path d="M0,-150 L130,-100 Q130,60 0,150 Q-130,60 -130,-100Z" fill="#7ac74f" stroke="${K}" stroke-width="9"/><path d="M-50,0 l35,40 l70,-80" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      s+=pill('NESLİ TÜKENMEK ÜZERE',560,560,t,Wf(43,'nesli'),{bg:'#ff7a59',col:'#fff',size:46})+pill('KORUMA ALTINDA',1380,560,t,Wf(43,'koruma'),{bg:'#b8f08a',size:46});}
    return s;}
  if(t<ST[45]){let s=xochiL(t);s+=personL(500,600,0.85,{t,hat:1,shirt:'#7ac74f',arm:0.4});
    s+=`<g transform="translate(1250,880)"><rect x="-330" y="-170" width="660" height="230" rx="30" fill="#7fd0e8" opacity=".85" stroke="${K}" stroke-width="7"/>${Array.from({length:12},(_,i)=>`<path d="M${-320+i*58},-170 l0,-60" stroke="#5f9e3e" stroke-width="10" stroke-linecap="round"/>`).join('')}</g>`+AX(1250,810,0.38,{t,swim:1});
    s+=pill('UMUT VAR!',960,160,t,ST[44]+0.1,{bg:'#b8f08a',size:64});s+=pill('GÜVENLİ SIĞINAK',1250,560,t,Wf(44,'sığınaklar'),{bg:'#7ee0ff',size:46});return s;}
  let s=xochiL(t);s+=`<path d="M560,720 L1260,720 L1220,770 L600,770Z" fill="#3b82c4" stroke="${K}" stroke-width="6"/>`+personL(800,722,0.8,{t,shirt:'#fff',arm:0.8})+net(1050,640,0.8,t);
  s+=`<g transform="translate(1050,800) scale(.25)">${tilapia(0,0,1,t)}</g>`;s+=pill('YABANCI BALIKLARI AZALTMAK',960,170,t,Wf(45,'yabancı'),{bg:'#ffd166',size:48});return s;}
// 46-48 özet
function aSum(t){let s=canalL(t);s+=AX(1450,700,0.55,{t});
  s+=bigText('HADİ TOPARLAYALIM!',700,160,80,t,ST[46],{col:'#fff'});
  [['MEKSİKA KANALLARI',Wf(47,'Meksika')],['ÖMÜR BOYU SUDA',Wf(47,'Ömür')],['TÜY GİBİ SOLUNGAÇ',Wf(47,'tüy')],['YÜRÜYEN BACAKLAR',Wf(47,'yürüyen')],['YENİDEN YAPAR',Wf(48,'yeniden')],['DOĞADA ÇOK AZ',Wf(48,'doğada')]].forEach(([tx,tt],i)=>{s+=pill(tx,i%2?1000:440,320+Math.floor(i/2)*150,t,tt,{bg:['#b8f08a','#7ee0ff','#ff9fb3','#ffd166','#d8b4ff','#ff7a59'][i],size:42});});
  return s;}
// 49-52 ne yapabiliriz
function aHelp(t){
  if(t<ST[51]){let s=`<rect width="${VW}" height="${VH}" fill="#eef3f6"/><rect y="760" width="${VW}" height="320" fill="#d8dfe4"/>`;s+=chapter('NE YAPABİLİRİZ?',t,ST[49],'#b8f08a');
    if(t<ST[50])s+=bigText('?',960,420,240,t,ST[49]+0.1,{col:'#ffd166'});
    else{s+=tank(560,760,520,380,t,AX(560,560,0.38,{t,pink:1}))+pill('YETİŞTİRİLMİŞ',560,250,t,Wf(50,'yetiştirilmiş'),{bg:'#b8f08a',size:48})+tickL(860,380,t,Wf(50,'yetiştirilmiş')+0.3,0.7);
      s+=`<g transform="translate(1380,620)"><ellipse rx="300" ry="110" fill="#5e9c86" stroke="${K}" stroke-width="6"/></g>`+bucket(1300,520,0.6,'')+pill('DOĞAYA BIRAKMA!',1380,250,t,Wf(50,'doğaya'),{bg:'#ff7a59',col:'#fff',size:48})+xmarkL(1380,560,t,Wf(50,'asla'),0.9);}
    return s;}
  if(t<ST[52]){let s=xochiL(t);s+=binIcon(1400,700,1.3);s+=`<g transform="translate(500,620)"><rect x="-20" y="-140" width="40" height="120" fill="#9aa8b4" stroke="${K}" stroke-width="6"/><path d="M-20,-140 L80,-140 L80,-110 L20,-110" fill="#9aa8b4" stroke="${K}" stroke-width="6"/><circle cx="70" cy="-60" r="${10+Math.sin(t*4)*2}" fill="#7ee0ff" stroke="${K}" stroke-width="4"/></g>`+xmarkL(560,500,t,Wf(51,'boşa'),0.6);
    s+=pill('SUYU BOŞA HARCAMA',560,220,t,Wf(51,'Suyu'),{bg:'#7ee0ff',size:48})+pill('ÇÖP ÇÖPE',1400,220,t,Wf(51,'çöpleri'),{bg:'#b8f08a',size:48});return s;}
  let s=canalL(t);s+=personL(560,900,1.1,{t,shirt:'#ffffff',arm:0.6});s+=AX(1250,600,0.6,{t,look:[-0.6,0]});s+=pill('BELKİ SEN DE BİR GÜN!',960,170,t,ST[52]+0.2,{bg:'#ffd166',size:58});return s;}
// 53-54 final
function aEnd(t){let s=canalL(t);
  s+=AX(960,560,1.05,{t,swim:0,look:[0,0.3]});for(let i=0;i<6;i++)s+=spark(400+i*230,300+Math.sin(t+i)*60,30,t,i);
  if(t<ST[54])s+=bigText('KÜÇÜK SU DOSTU',960,180,80,t,Wf(53,'gülümseyen'),{col:'#e9ffd9'});
  else s+=conf(t)+bigText('AKSOLOTL!',960,180,140,t,ST[54]+0.1,{col:'#ff9fb3'});
  return s;}
runFramesL([[0,aIntro],[ST[1]-0.3,aPlace],[ST[3]-0.3,aEggs],[ST[7]-0.3,aBody],[ST[13]-0.3,aSpecial],[ST[18]-0.3,aFood],[ST[23]-0.3,aRegen],[ST[31]-0.3,aGrow],[ST[34]-0.3,aDanger],[ST[39]-0.3,aHumans],[ST[42]-0.3,aRare],[ST[46]-0.3,aSum],[ST[49]-0.3,aHelp],[ST[53]-0.3,aEnd]],'AKSOLOTL');
