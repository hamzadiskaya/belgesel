setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function P(txt,i,o={}){return pill(txt,960,170,ST_now,o.at!=null?o.at:ST[i]+0.2,Object.assign({bg:'#ffd23f',size:48},o));}
let ST_now=0;
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function chicks(t,n,x0,y,sc,o={}){let s='';for(let i=0;i<n;i++)s+=chick(x0+i*70*sc*1.6,y+(i%2)*14,sc,Object.assign({t:t+i*0.7,flip:i%3==0},o));return s;}
function crack(x,y,s,k){if(k<=0)return'';const L=Math.min(1,k);return `<path d="M${x-150*s},${y-40*s} l${40*s},${30*s} l${30*s},-${40*s} l${40*s},${40*s} l${30*s},-${30*s} l${40*s},${20*s}" stroke="#1d1a16" stroke-width="${8*s}" fill="none" stroke-dasharray="${400*s}" stroke-dashoffset="${400*s*(1-L)}"/>`;}
// 0-6 kuluçka
function tKul(t){let s=coopL(t,{inside:1});s+=strawNest(960,960,1.4);
  if(t<ST[3]||(t>=ST[5]&&t<ST[6]&&Math.sin(t*2)>0)){[[-150,0],[-50,-20],[60,0],[160,-14],[0,20]].forEach(([dx,dy])=>s+=`<ellipse cx="${960+dx}" cy="${925+dy}" rx="44" ry="56" fill="#fff8ec" stroke="${K}" stroke-width="5"/>`);if(t>=ST[2])s+=hen(1350,960,1.1,{t,flip:1});}
  else s+=hen(960,980,1.7,{t,sit:1});
  if(t<ST[1])s+=bigText('TAVUK',960,250,170,t,0.5,{col:'#ffd23f',until:E(0)+0.3})+bigText('yumurtadan çıkan küçük kâşif',960,350,56,t,1.1,{col:'#fff',until:E(0)+0.3});
  else s+=pillSeq(t,[[1,'YUMURTANIN İÇİNDE BİR DÜNYA'],[2,'KÜMES • SAMAN YUVA'],[3,'7-8 YUMURTA: KULUÇKA',Wf(3,'kuluçka')],[4,'SICAKLIK = HAYAT',null,{bg:'#ff7a59',col:'#fff'}],[5,'HOP, ÇEVİR!'],[6,'İÇGÜDÜ: KİMSE ÖĞRETMEDİ',null,{bg:'#fff'}]]);return s;}
// 7-19 yumurtanın içi
function tEgg(t){let s=`<rect width="${VW}" height="${VH}" fill="#2a1f3a"/><circle cx="960" cy="560" r="560" fill="#ffb84a" opacity=".18"/>`;
  const dayMap=[[7,0],[8,1],[9,2],[11,6],[13,8],[14,9],[15,12],[16,14],[17,16],[18,19],[19,20]];let d=0;for(const [i,v] of dayMap)if(t>=ST[i])d=v;
  s+=eggX(960,590,1.55,d,t);if(t>=ST[9]&&t<ST[11]){const b=1+0.15*Math.abs(Math.sin(t*6));s+=`<g transform="translate(1480,560) scale(${b})"><path d="M0,40 C-80,-20 -60,-90 0,-50 C60,-90 80,-20 0,40Z" fill="#ff3b5c" stroke="${K}" stroke-width="6"/></g>`+lbl('TIK TIK',1480,700,50);}
  if(t>=ST[11]&&t<ST[13])s+=`<circle cx="1260" cy="460" r="70" fill="none" stroke="#ffd23f" stroke-width="8"/>`+lbl('YUMURTA DİŞİ',1320,380,40,'#ffd23f');
  if(t>=ST[13]&&t<ST[15])s+=lbl(t<ST[14]?'SARI = YEMEK':'BEYAZ = YASTIK + SU',960,1010,52,'#fff');
  s+=chapter('YUMURTANIN İÇİ',t,ST[7],'#ffd23f');
  s+=pillSeq(t,[[7,'HENÜZ TÜY YOK'],[8,'1. GÜN: GÖZLER'],[9,'2. GÜN: KALP ATIYOR!',null,{bg:'#ff7a59',col:'#fff'}],[10,'HİÇ DURMAYACAK'],[11,'6. GÜN: GAGA'],[12,'GERÇEK DİŞ DEĞİL, ALET!',null,{bg:'#fff'}],[13,'SARISI: YEMEĞİN'],[14,'AKI: SARSINTIYA KARŞI'],[15,'12. GÜN: İLK TÜYLER',null,{bg:'#b8f08a'}],[16,'İÇERİSİ DARALIYOR'],[17,'16. GÜN: TÜYLERLE KAPLI'],[18,'19-20. GÜN: AZIK KARNA'],[19,'HAVA BOŞLUĞU: İLK NEFES!',null,{bg:'#7ee0ff'}]]);return s;}
function lbl(s,x,y,sz=40,c='#fff'){return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
// 20-28 sesler ve çıkış
function tHatch(t){let s=coopL(t,{inside:1})+strawNest(960,980,1.4);
  if(t<ST[24]){s+=hen(960,1000,1.7,{t,sit:1,mouth:Math.sin(t*5)>0.3});for(let i=0;i<3;i++){const r=(t*100+i*70)%210;s+=`<circle cx="1180" cy="640" r="${r+30}" fill="none" stroke="#fff" stroke-width="5" opacity="${(1-r/210)*0.7}"/>`;}
    if(t>=ST[22])s+=lbl('cik cik!',600,760,60,'#ffe14a')+lbl('"Buradayım"',1350,520,52,'#fff');
    s+=pillSeq(t,[[20,'ANNE GIDAKLIYOR'],[21,'YUMURTADAN ÖNCE SOHBET!',null,{bg:'#7ee0ff'}],[22,'CİK CİK! • KORKMA'],[23,'KARDEŞLER DE HAZIR']]);return s;}
  const k=ph(t,ST[25],E(27));const open=t>=Wf(28,'çıt');s+=hen(1450,980,1.1,{t,flip:1});
  if(!open){const w=Math.sin(t*9)*(t>=ST[25]?4:1);s+=`<g transform="rotate(${w} 900 760)">${eggX(900,760,0.9,21,t).replace('fill="#fff8ec"','fill="#fffaf0"')}</g>`+crack(900,740,1.2,k);if(t>=ST[25]&&Math.sin(t*4)>0.6)s+=bigText('TAK!',1150,520,90,t,ST[25],{col:'#ffd23f'});}
  else{s+=`<path d="M720,800 Q900,900 1080,800 L1040,760 L980,790 L930,750 L870,790 L800,750Z" fill="#fff8ec" stroke="${K}" stroke-width="6"/>`+chick(900,830,1.6,{t})+bigText('ÇIT!',900,460,110,t,Wf(28,'çıt'),{col:'#ffd23f'});}
  s+=pillSeq(t,[[24,'ZOR İŞ: SIRT KABUĞA'],[25,'TAK! İLK ÇATLAK',null,{bg:'#ff7a59',col:'#fff'}],[26,'DÖN, TAK, DÖN, TAK!'],[27,'SAATLER SÜREBİLİR'],[28,'21. GÜN: DIŞARIDASIN!',Wf(28,'Yirmi'),{bg:'#b8f08a'}]]);return s;}
// 29-36 anne ve izlenim
function tMom(t){let s=coopL(t);s+=chapter('ANNE',t,ST[29],'#ff9fb3');
  if(t<ST[35]){s+=hen(800,960,1.2,{t,mouth:t>=ST[33]&&Math.sin(t*5)>0});const run=t>=ST[33]&&t<ST[34];s+=chick(run?lerp(1500,1050,ph(t,ST[33],E(33))):1150,980,1.1,{t,run});if(t>=ST[31]&&t<ST[33])s+=`<path d="M1110,880 Q960,780 900,820" stroke="#ff9fb3" stroke-width="8" fill="none" stroke-dasharray="14 12"/>`+`<g transform="translate(1000,760)"><path d="M0,30 C-40,0 -30,-40 0,-20 C30,-40 40,0 0,30Z" fill="#ff5c8a" stroke="${K}" stroke-width="5"/></g>`;
    s+=pillSeq(t,[[29,'1 GÜNLÜK • SARI TÜY TOPU'],[30,'İLK BAKIŞ: ANNE!'],[31,'SES • RENK • KOKU'],[32,'İZLENİM: İLK GÖRDÜĞÜNÜ İZLE',null,{bg:'#7ee0ff'}],[33,'PIT PIT PIT!'],[34,'"GEL" SESİ']]);return s;}
  s+=hen(960,980,1.6,{t,wing:0});s+=`<path d="M780,850 Q960,760 1100,860" fill="#8a3f18" stroke="${K}" stroke-width="6"/>`;for(let i=0;i<(t>=ST[36]?7:2);i++)s+=`<g transform="translate(${760+i*55},${860+Math.sin(t*3+i)*4})"><circle r="24" fill="#ffe14a" stroke="${K}" stroke-width="4"/><circle cx="8" cy="-6" r="4" fill="#1a1a1a"/><path d="M20,0 l12,4 l-12,4Z" fill="#f29a32"/></g>`;
  s+=pillSeq(t,[[35,'KANAT ALTI: EN SICAK YER',null,{bg:'#ff9fb3'}],[36,'7 KÜÇÜK SARI BAŞ!']]);return s;}
// 37-46 yem, eşeleme, tehlike
function tFood(t){let s=coopL(t);
  if(t<ST[43]){s+=chapter('YEMEK',t,ST[37],'#b8f08a');s+=hen(800,960,1.2,{t,peck:t>=ST[38]&&t<ST[41]});s+=chicks(t,3,1100,990,0.9,{peck:t>=ST[39]});
    if(t>=ST[40])for(let i=0;i<8;i++)s+=`<ellipse cx="${700+rnd(i+5)*700}" cy="${1000+rnd(i+6)*50}" rx="8" ry="5" fill="#8a5a2a"/>`;if(t>=ST[41])s+=lbl('HIŞIR HIŞIR',800,780,52,'#fff');
    s+=pillSeq(t,[[37,'3 GÜNLÜK: YEMEK ZAMANI'],[38,'ANNE: "YEMEK BURADA!"'],[39,'GAGALA... ISKALA!'],[40,'TOHUM • BÖCEK • KURT'],[41,'EŞELEME!',null,{bg:'#ff7a59',col:'#fff'}],[42,'SEN DE DENE: ÇOK EĞLENCELİ']]);return s;}
  const hide=t>=ST[45]-0.1&&t<E(45)-0.8;s+=eagleSil(lerp(-200,2100,ph(t,ST[43],E(44))),220,0.7,t);s+=hen(900,960,1.3,{t,mouth:t>=ST[43]&&t<ST[44],wing:hide});if(!hide)s+=chicks(t,3,1200,990,0.9);
  if(t>=Wf(43,'Kuu'))s+=bigText('KUUURR!',1300,520,90,t,Wf(43,'Kuu'),{col:'#ff7a59',until:E(43)});
  s+=pillSeq(t,[[43,'GÖKTE GÖLGE!'],[44,'GÖKTEN / YERDEN: AYRI UYARI',null,{bg:'#ff7a59',col:'#fff'}],[45,'HEMEN KANAT ALTINA'],[46,'EN AZ 24 FARKLI SES!',Wf(46,'yirmi'),{bg:'#7ee0ff'}]]);return s;}
// 47-57 toz banyosu, taşlık, gaga sırası, tüneme
function tLife(t){let s=coopL(t,{dusk:t>=ST[57]});
  if(t<ST[50]){s+=chapter('TOZ BANYOSU',t,ST[47],'#c9a86a');const sh=Math.sin(t*10)*6;s+=`<g transform="translate(0,${sh})">${hen(800,990,1.1,{t,sit:1})}</g>`+chick(1150,1000,1,{t});for(let i=0;i<14;i++){const u=(t*0.8+rnd(i))%1;s+=`<circle cx="${700+rnd(i+3)*600}" cy="${980-u*180}" r="${8+u*14}" fill="#c9a86a" opacity="${0.8-u*0.7}"/>`;}
    s+=pillSeq(t,[[47,'1 HAFTALIK: TOZ BANYOSU!'],[48,'TOZ: PİSLİK VE PARAZİT GİDER'],[49,'SU YERİNE TOZ!',null,{bg:'#fff'}]]);return s;}
  if(t<ST[53]){s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;s+=chapter('TAŞLIK',t,ST[50],'#fff');s+=`<g transform="translate(960,600)"><ellipse rx="300" ry="220" fill="#d96a6a" stroke="${K}" stroke-width="9"/><ellipse rx="210" ry="140" fill="#f2a0a0"/>${Array.from({length:10},(_,i)=>`<circle cx="${Math.cos(i+t*2)*120*rnd(i)}" cy="${Math.sin(i+t*2)*80*rnd(i+1)}" r="${16+rnd(i)*12}" fill="#9a9a9a" stroke="${K}" stroke-width="4"/>`).join('')}</g>`;
    s+=pillSeq(t,[[50,'HOP! UFAK TAŞ'],[51,'DİŞ YOK → TAŞLIK',Wf(51,'Taşlık'),{bg:'#ff7a59',col:'#fff'}],[52,'TAŞLAR DİŞ GİBİ ÖĞÜTÜR']]);return s;}
  if(t<ST[56]){s+=chapter('GAGA SIRASI',t,ST[53],'#ffd23f');const C=['#b5602c','#e8e0d0','#2a2420','#c9a06a'];for(let i=0;i<4;i++)s+=hen(500+i*300,960-(3-i)*0,0.9-i*0.08,{t:t+i,col:C[i],dark:'#5a3a1e',peck:i==0&&t>=ST[55]});[1,2,3,4].forEach((n,i)=>s+=lbl(n+'.',500+i*300,640,60,'#ffd23f'));
    s+=pillSeq(t,[[53,'KİM ÖNCE YİYOR?'],[54,'GAGA SIRASI',Wf(54,'gaga'),{bg:'#ffd23f'}],[55,'ÜSTTEKİ GAGALAR, ALTTAKİ ÇEKİLİR']]);return s;}
  s+=`<rect x="300" y="700" width="1300" height="24" rx="12" fill="#8a5a32" stroke="${K}" stroke-width="5"/><rect x="380" y="720" width="20" height="300" fill="#8a5a32"/><rect x="1500" y="720" width="20" height="300" fill="#8a5a32"/>`;for(let i=0;i<(t>=ST[57]?4:1);i++)s+=hen(560+i*260,700,0.75,{t:t+i,sit:1,col:['#b5602c','#e8e0d0','#c9a06a','#b5602c'][i]});if(t<ST[57])s+=chick(1200,700-Math.abs(Math.sin(t*3))*60,0.9,{t});
  s+=pillSeq(t,[[56,'3 HAFTALIK: TÜNEME!'],[57,'GECE YÜKSEKTE UYKU',null,{bg:'#c9a0ff'}]]);return s;}
// 58-67 büyüme, horoz, yumurta
function tGrow(t){let s=coopL(t);s+=chapter('BÜYÜYORSUN',t,ST[58],'#b8f08a');
  if(t<ST[60]){s+=hen(700,960,1.1,{t})+hen(1150,970,lerp(0.55,0.7,ph(t,ST[58],E(59))),{t,col:'#e0b070',dark:'#b5763a'});s+=pillSeq(t,[[58,'1 AYLIK: GERÇEK TÜYLER'],[59,'YEMEĞİ KENDİN BUL']]);return s;}
  if(t<ST[63]){s+=`<g transform="translate(1500,400)">${hen(0,0,1.2,{t,rooster:1,mouth:Math.sin(t*3)>0})}</g>`+hen(600,960,0.9,{t})+hen(900,970,0.75,{t,col:'#e0b070'});if(t<ST[61])s+=bigText('Ü-ÜRÜ-ÜÜÜ!',800,450,90,t,ST[60]+0.3,{col:'#ffd23f'});
    s+=pillSeq(t,[[60,'SABAH: HOROZ!'],[61,'"BURASI BENİM BÖLGEM"',null,{bg:'#ff7a59',col:'#fff'}],[62,'İÇ SAAT: GÜN DOĞMADAN ÖTER',null,{bg:'#7ee0ff'}]]);return s;}
  s+=hen(800,960,1.1,{t,col:'#e0b070',dark:'#b5763a',mouth:t>=ST[66]&&Math.sin(t*5)>0});if(t>=ST[65])s+=strawNest(1250,990,0.8)+`<ellipse cx="1250" cy="950" rx="44" ry="56" fill="#fff8ec" stroke="${K}" stroke-width="5"/>`;if(t>=ST[66]&&t<ST[67])s+=bigText('GIT GIT GIDAAAK!',960,440,80,t,Wf(66,'Gıt'),{col:'#ffd23f'});
  s+=pillSeq(t,[[63,'3 AYLIK: PİLİÇ'],[64,'KIRMIZI İBİK BÜYÜYOR'],[65,'~18-20 HAFTA: İLK YUMURTA',null,{bg:'#fff'}],[66,'GIDAK! ÇOK DEĞERLİ'],[67,'DÖNGÜ DEVAM EDİYOR',null,{bg:'#b8f08a'}]]);return s;}
// 68-75 ata ve zekâ
function junglefowl(x,y,s,t){return hen(x,y,s,{t,rooster:1,col:'#c2401a',dark:'#7a2a10'});}
function tSmart(t){
  if(t<ST[71]){let s=`<rect width="${VW}" height="${VH}" fill="#2f6a3a"/>`;for(let i=0;i<10;i++)s+=`<ellipse cx="${i*220}" cy="${200+rnd(i)*200}" rx="240" ry="200" fill="${i%2?'#3f8a4a':'#2a5a32'}"/>`;s+=`<rect y="860" width="${VW}" height="220" fill="#4a3a22"/>`;s+=chapter('ATALAR',t,ST[68],'#ff7a59');
    if(t<ST[70])s+=junglefowl(960,960,1.4,t);else s+=junglefowl(500,960,1,t)+hen(960,960,1,{t,col:'#e8e0d0',dark:'#b0a890'})+hen(1400,960,1,{t,col:'#2a2420',dark:'#111'});
    s+=pillSeq(t,[[68,'KIRMIZI ORMAN TAVUĞU',Wf(68,'Kırmızı'),{bg:'#ff7a59',col:'#fff'}],[69,'~8-9 BİN YIL ÖNCE (TARTIŞMALI)'],[70,'ÇOK CİNS, TEK ATA']]);return s;}
  let s=`<rect width="${VW}" height="${VH}" fill="#eaf4ff"/>`;s+=chapter('ZEKİ TAVUKLAR',t,ST[71],'#7ee0ff');
  if(t<ST[73]){s+=chick(700,960,1.4,{t});s+=`<rect x="1050" y="620" width="380" height="300" fill="#4a8fe0" stroke="${K}" stroke-width="7"/>`;const n=t<ST[72]?2:3;for(let i=0;i<n;i++)s+=`<circle cx="${1130+i*110}" cy="${t<ST[72]?560:1000}" r="34" fill="#ffd23f" stroke="${K}" stroke-width="5"/>`;s+=lbl(t<ST[72]?'AZ mı ÇOK mu?':'2 + 1 = ?',1240,520,54,'#1d1a16');
    s+=pillSeq(t,[[71,'AZ VE ÇOK FARKINI BİLİR'],[72,'5 GÜNLÜK: SAYI TAKİBİ!',null,{bg:'#7ee0ff'}]]);return s;}
  if(t<ST[74]){s+=hen(700,960,1.1,{t});s+=`<g transform="translate(1200,560)"><circle r="140" fill="#fff" stroke="${K}" stroke-width="9"/><path d="M0,0 L0,-100" stroke="${K}" stroke-width="10" transform="rotate(${(t*120)%360})"/><circle r="12" fill="${K}"/></g>`+lbl('2 sn → az',1200,820,48,'#1d1a16')+lbl('6 sn → ÇOK',1200,900,52,'#1d1a16');s+=pill('SABRETTİ, DAHA ÇOK ALDI!',960,170,t,ST[73]+0.2,{bg:'#b8f08a',size:48});return s;}
  const n=t<ST[75]?8:5;for(let i=0;i<n;i++)s+=hen(240+i*(1500/n),960-(i%2)*30,0.55,{t:t+i,col:['#b5602c','#e8e0d0','#2a2420','#c9a06a'][i%4],peck:t>=ST[75]&&i==2});s+=pillSeq(t,[[74,'~30 ARKADAŞI TANIR'],[75,'BİRBİRİNDEN ÖĞRENİR',null,{bg:'#7ee0ff'}]]);return s;}
// 76-79 insanlar
function tHuman(t){let s=coopL(t);s+=chapter('İNSANLAR VE TAVUKLAR',t,ST[76],'#ffd23f');
  if(t<ST[77]){s+=`<g transform="translate(600,820)">${personL(0,0,0.9,{t,shirt:'#ff7a59'})}</g>`+hen(1000,960,1,{t})+hen(1300,960,0.9,{t,col:'#e8e0d0'});s+=pill('BİNLERCE YILDIR BİRLİKTE',960,170,t,ST[76]+0.2,{bg:'#fff',size:48});return s;}
  if(t<ST[78]){s=`<rect width="${VW}" height="${VH}" fill="#9aa0a8"/>`;for(let i=0;i<4;i++)s+=`<g transform="translate(${360+i*400},700)">${hen(0,0,0.6,{t:t+i,sit:1,col:'#e8e0d0'})}${Array.from({length:8},(_,j)=>`<rect x="${-180+j*45}" y="-260" width="6" height="300" fill="#555"/>`).join('')}</g>`;s+=pill('DAR KAFES: EŞELENEMEZ',960,170,t,ST[77]+0.2,{bg:'#ff7a59',col:'#fff',size:48});return s;}
  for(let i=0;i<5;i++)s+=hen(300+i*330,960+(i%2)*20,0.8,{t:t+i,peck:i%2,col:['#b5602c','#e8e0d0','#2a2420','#c9a06a','#b5602c'][i]});s+=pillSeq(t,[[78,'SERBEST GEZEN: DAHA MUTLU',null,{bg:'#b8f08a'}],[79,'5-10 YIL • BAZEN 15+!']]);return s;}
// 80-85 özet
function tEnd(t){let s=coopL(t);
  if(t<ST[84]){s+=hen(1500,960,1,{t})+chicks(t,2,1250,990,0.8);s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[80],{col:'#fff'});
    [['21 GÜN YUMURTADA',Wf(81,'yirmi')],['YUMURTA DİŞİ',Wf(81,'dişinle')],['KANAT ALTI',Wf(81,'kanadının')],['EŞELEME • TOZ BANYOSU',Wf(82,'eşelenmeyi')],['GAGA SIRASI',Wf(82,'gaga')],['ONLARCA SES',Wf(82,'onlarca')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*140,t,tt,{bg:['#ffd23f','#fff','#ff9fb3','#c9a86a','#b8f08a','#7ee0ff'][i],size:40}));return s;}
  if(t<ST[85]){s+=hen(960,960,1.4,{t});s+=pill('ONA DİKKATLE BAK',960,200,t,ST[84]+0.2,{bg:'#fff',size:52});return s;}
  s+=hen(800,960,1.1,{t,mouth:Math.sin(t*5)>0})+chicks(t,3,1150,990,0.9,{run:1})+conf(t)+bigText('TAVUK!',960,220,170,t,ST[85]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,tKul],[ST[7]-0.3,tEgg],[ST[20]-0.3,tHatch],[ST[29]-0.3,tMom],[ST[37]-0.3,tFood],[ST[47]-0.3,tLife],[ST[58]-0.3,tGrow],[ST[68]-0.3,tSmart],[ST[76]-0.3,tHuman],[ST[80]-0.3,tEnd]],'TAVUK');
