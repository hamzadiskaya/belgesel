setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
const J=(x,y,s,o={})=>jelly(x,y+Math.sin((o.t||0)*1.1)*20,s,o);
function plank(t,n=40){let s='';for(let i=0;i<n;i++){const x=(rnd(i)*VW+Math.sin(t+i)*30),y=(rnd(i+9)*VH+t*20)%VH;s+=`<circle cx="${x}" cy="${y}" r="${3+rnd(i+2)*5}" fill="#c8ffd8" opacity=".8"/>`;}return s;}
// 0-9 doğum, planula
function aBirth(t){let s=seaL(t,{noFloor:t<ST[8],noRocks:1})+plank(t,16);
  if(t<ST[6]){s+=J(650,480,1.1,{t})+J(1300,520,1,{t:t+1});if(t>=ST[5])for(let i=0;i<40;i++)s+=`<circle cx="${700+rnd(i)*600+Math.sin(t+i)*20}" cy="${600+rnd(i+3)*300}" r="6" fill="#ffd6f0"/>`;
    if(t<ST[1])s+=bigText('DENİZ ANASI',960,230,150,t,0.5,{col:'#ffd23f',until:E(0)+0.3})+bigText('beyinsiz, kalpsiz, çok eski',960,330,56,t,1.1,{col:'#fff',until:E(0)+0.3});
    else s+=pillSeq(t,[[1,'YÜZÜCÜ → ÇİÇEK → TABAK KULESİ → ÇAN',null,{bg:'#fff',size:42}],[2,'YAZ SONU • SIĞ DENİZ'],[3,'AY DENİZ ANALARI',null,{bg:'#7ee0ff'}],[4,'4 HALKA: DÖRT YAPRAKLI YONCA'],[5,'MİNİK HÜCRELER SUYA',null,{bg:'#ff9fb3'}]]);return s;}
  s+=planula(960+Math.sin(t*0.8)*200,520+Math.cos(t*0.6)*80,2.4,t);if(t>=ST[8])s+=rock(960,960,1);
  s+=pillSeq(t,[[6,'1 GÜNLÜK: PLANULA',Wf(6,'planula'),{bg:'#ff9fb3'}],[7,'BİNLERCE TÜYCÜK: YÜZ!'],[8,'GÖREV: SAĞLAM BİR YER BUL',null,{bg:'#fff'}],[9,'~10 GÜN YÜZME',null,{bg:'#7ee0ff'}]]);return s;}
// 10-22 polip, strobilasyon, efira
function aPolyp(t){let s=seaL(t,{noRocks:1});s+=rock(960,1080,1.6);s+=chapter('POLİP',t,ST[10],'#ff9fb3');
  if(t<ST[17]){s+=polyp(960,880,1.5,t);if(t>=ST[12]&&t<ST[14])s+=polyp(1200,700,1.1,t);if(t>=ST[15]&&t<ST[17]){const k=ph(t,ST[15],E(16));s+=`<g transform="translate(1550,330)"><rect x="-40" y="-120" width="80" height="240" rx="40" fill="#fff" stroke="${K}" stroke-width="6"/><rect x="-24" y="${100-160*k}" width="48" height="${160*k+10}" fill="#ff7a59"/></g>`+lbl(`${Math.round(18+7*k)}°`,1550,500,52);}
    s+=pillSeq(t,[[10,'TAŞA YAPIŞTIN: POLİP!'],[11,'MİNİK BİR KADEH',null,{bg:'#fff'}],[12,'TOMURCUK → YENİ POLİP'],[13,'AYLARCA AÇ KALABİLİR',null,{bg:'#7ee0ff'}],[14,'BÜYÜK DEĞİŞİM NE ZAMAN?'],[15,'SU ISINDI!',null,{bg:'#ff7a59',col:'#fff'}],[16,'ISINMA: BİR İŞARET']]);return s;}
  const n=t<ST[18]?2:t<ST[20]?6:Math.max(0,6-Math.floor((t-ST[20])*1.2));s+=polyp(960,880,1.5,t,{stack:n});if(t>=ST[20])for(let i=0;i<Math.min(6,Math.floor((t-ST[20])*1.2));i++)s+=ephyra(960+(i%2?1:-1)*(200+i*60),400-i*40-((t-ST[20])*30)%100,0.8,t+i);
  if(t>=ST[21])s=seaL(t,{noFloor:1})+ephyra(960,560,2.6,t)+chapter('EFİRA',t,ST[21],'#ffd23f');if(t>=ST[22])s+=polyp(1500,900,0.9,t);
  s+=pillSeq(t,[[17,'GÖVDEDE ÇİZGİLER!'],[18,'TABAK KULESİ!',null,{bg:'#ffd23f'}],[19,'STROBİLASYON',Wf(19,'strobil'),{bg:'#fff'}],[20,'KOPAN HER TABAK: EFİRA',null,{bg:'#ff9fb3'}],[21,'1 GÜNLÜK EFİRA: YILDIZ GİBİ'],[22,'POLİP YENİDEN BÜYÜR',null,{bg:'#b8f08a'}]]);return s;}
// 23-29 yüzme, sinir ağı
function aSwim(t){let s=seaL(t,{noFloor:1});s+=chapter('YÜZME',t,ST[23],'#7ee0ff');
  if(t<ST[26]){if(t<ST[24]||t>=ST[25])s+=J(960,560-((t*30)%200),1.4,{t,fast:1});else{s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/><g transform="translate(960,640)"><ellipse rx="520" ry="200" fill="#7ee0ff" stroke="${K}" stroke-width="9"/></g>`;const k=Math.abs(Math.sin(t*2));s+=`<g transform="translate(960,560)"><path d="M-120,0 Q0,${-120+60*k} 120,0" fill="#ffd9c0" stroke="${K}" stroke-width="8"/></g>`;for(let i=0;i<4;i++)s+=`<path d="M${880+i*50},700 l0,${40+k*40}" stroke="#fff" stroke-width="8"/>`;s+=lbl('BİR BÜYÜĞÜNLE DENE',960,960,52,'#1d1a16');}
    s+=pillSeq(t,[[23,'AÇ-KAPA: ÇAN GİBİ!'],[24,'MİNİ DENEY: AVUCUNLA SUYU İT',null,{bg:'#fff'}],[25,'SUYU İT, İLERLE!',null,{bg:'#b8f08a'}]]);return s;}
  s+=J(960,560,1.7,{t,face:0});for(let i=0;i<12;i++){const a=i/12*Math.PI*2,r=180+Math.sin(t*3+i)*10;s+=`<circle cx="${960+Math.cos(a)*r}" cy="${470+Math.sin(a)*r*0.5}" r="9" fill="#ffd23f" opacity="${0.5+0.5*Math.sin(t*4+i)}"/>`;}
  s+=pillSeq(t,[[26,'BEYİN YOK: SİNİR AĞI',null,{bg:'#ff7a59',col:'#fff'}],[27,'IŞIK • ISI • SU'],[28,'ÇAN KENARINDA DUYU NOKTALARI',null,{bg:'#fff'}],[29,'YİNE DE HİSSEDİYORSUN!',null,{bg:'#b8f08a'}]]);return s;}
// 30-35 vücut, su
function aBody(t){let s=seaL(t,{noFloor:1});s+=chapter('VÜCUDUN',t,ST[30],'#cfe8ff');
  if(t<ST[33]){s+=J(820,560,1.6,{t});if(t>=ST[31]&&t<ST[32])['❤','🦴','🧠'].forEach((e,i)=>s+=`<g transform="translate(${1350+i*170},400)"><circle r="70" fill="#fff" stroke="${K}" stroke-width="6"/>${lbl(['KALP','KEMİK','DİŞ'][i],0,14,34,'#1d1a16')}</g>`+xm(1350+i*170,400,t,ST[31]+0.4+i*0.5,0.8));
    if(t>=ST[32])s+=`<g transform="translate(1500,560)"><rect x="-140" y="-200" width="280" height="400" rx="20" fill="#fff" stroke="${K}" stroke-width="7"/><rect x="-124" y="${-184+19}" width="248" height="${365}" fill="#7ee0ff"/></g>`+lbl('%95 SU',1500,580,70);
    s+=pillSeq(t,[[30,'4-5 AYLIK: YUVARLAK ÇAN'],[31,'KALP YOK • KAN YOK • KEMİK YOK',null,{bg:'#ff7a59',col:'#fff'}],[32,'YÜZDE 95 SU!',null,{bg:'#7ee0ff'}]]);return s;}
  if(t<ST[35]){s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;const w=Math.sin(t*10)*8*(t<ST[34]?1:0);s+=`<g transform="translate(960,640) skewX(${w})"><path d="M-260,120 Q-260,-160 0,-160 Q260,-160 260,120Z" fill="#ff9fb3" stroke="${K}" stroke-width="9" opacity=".9"/></g><rect x="600" y="760" width="720" height="40" rx="20" fill="#e0e0e0" stroke="${K}" stroke-width="6"/>`;if(t>=ST[34])s+=J(1550,420,0.6,{t})+xm(1550,420,t,ST[34]+0.4,0.7);
    s+=pillSeq(t,[[33,'JÖLE GİBİ TİTRER'],[34,'AMA DENİZ ANASINA DOKUNULMAZ!',null,{bg:'#ff7a59',col:'#fff'}]]);return s;}
  s+=J(960,560,1.6,{t,op:0.4,face:0});s+=pill('SAYDAM = SAKLAN',960,170,t,ST[35]+0.2,{bg:'#fff',size:48});return s;}
// 36-47 beslenme, nematosist, güvenlik
function aFood(t){let s=seaL(t,{noFloor:1})+plank(t,50);s+=chapter('YEMEK',t,ST[36],'#b8f08a');
  if(t<ST[40]){s+=J(960,500,1.6,{t,dots:t>=ST[37]});if(t>=ST[36])for(let i=0;i<10;i++)s+=`<circle cx="${760+i*45}" cy="${330+Math.sin(t*2+i)*10}" r="7" fill="#c8ffd8" stroke="#3a9a5a" stroke-width="2"/>`;
    s+=pillSeq(t,[[36,'YAPIŞKAN MUKUS TABAKASI'],[37,'KISA KOLLAR TOPLAR',null,{bg:'#fff'}],[38,'4 AĞIZ KOLU → AĞIZ'],[39,'MİNİK CANLILAR • BALIK YUMURTALARI',null,{bg:'#7ee0ff',size:42}]]);return s;}
  if(t<ST[43]){s=`<rect width="${VW}" height="${VH}" fill="#2a1f3a"/><circle cx="960" cy="560" r="420" fill="#cfe8ff" stroke="#fff" stroke-width="10"/>`;const fire=(t*0.7)%1;s+=`<g transform="translate(960,560)"><ellipse rx="120" ry="160" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M0,-150 L0,${-150-fire*300}" stroke="#ff3b5c" stroke-width="10"/><path d="M-14,${-150-fire*300+20} L0,${-150-fire*300} L14,${-150-fire*300+20}" stroke="#ff3b5c" stroke-width="10" fill="none"/></g>`;
    s+=pillSeq(t,[[40,'YAKICI HÜCRELER',null,{bg:'#ff7a59',col:'#fff'}],[41,'NEMATOSİST: MİNİK ZIPKIN',Wf(41,'nemato'),{bg:'#fff'}],[42,'BİNLERCESİ BİR DOKUNAÇTA']]);return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#bfe6ff"/><path d="M0,620 Q960,580 1920,620 L1920,${VH} L0,${VH}Z" fill="#e6c98f"/><rect width="${VW}" height="360" y="0" fill="#5ab8ea"/>`;s+=J(960,800,0.8,{t,face:0});s+=chapter('ÖNEMLİ KURAL',t,ST[43],'#ff7a59');if(t>=ST[44])s+=xm(960,700,t,ST[44]+0.5,1.3);
  s+=pillSeq(t,[[43,'AY DENİZ ANASI: HAFİF YAKAR'],[44,'HİÇBİR DENİZ ANASINA DOKUNMA!',null,{bg:'#ff7a59',col:'#fff'}],[45,'KIYIDAKİLERE DE DOKUNMA',null,{bg:'#ff7a59',col:'#fff'}],[46,'BAZILARI ÇOK TEHLİKELİ'],[47,'UZAK DUR • BÜYÜĞÜNE SÖYLE',null,{bg:'#b8f08a'}]]);return s;}
// 48-57 büyüme, akın, ömür, tarih
function aLife(t){let s=seaL(t,{noFloor:1});
  if(t<ST[51]){s+=J(960,520,2,{t});s+=chapter('TAM BOY',t,ST[48],'#cfe8ff');s+=`<path d="M560,820 L1360,820" stroke="#fff" stroke-width="8"/>`+lbl('25-40 cm',960,900,56);s+=pillSeq(t,[[48,'6 AYLIK: TAM BOY'],[49,'BAZEN DAHA BÜYÜK'],[50,'BİRKAÇ KAŞIK SU KADAR HAFİF!',null,{bg:'#fff'}]]);return s;}
  if(t<ST[55]){for(let i=0;i<14;i++)s+=J(150+rnd(i)*1620,250+rnd(i+3)*650,0.45+rnd(i+5)*0.3,{t:t+i,face:i==6?1:0});if(t>=ST[54])s+=polyp(960,1000,1.2,t);
    s+=pillSeq(t,[[51,'AKIN: BİNLERCE DENİZ ANASI!',null,{bg:'#7ee0ff'}],[52,'ÜREME ZAMANI'],[53,'ÇAN: BİR YILDAN KISA',null,{bg:'#fff'}],[54,'POLİP: EN UZUN YAŞAYAN']]);return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#1a2a4a"/>`;s+=chapter('ÇOK ESKİ!',t,ST[55],'#ffd23f');s+=`<path d="M200,800 L1720,800" stroke="#fff" stroke-width="10"/>`;s+=`<g transform="translate(400,800)">${jelly(0,-120,0.5,{t,face:0})}</g>`+lbl('500 MİLYON YIL',400,900,44);if(t>=ST[56])s+=`<g transform="translate(1200,700)"><ellipse rx="160" ry="70" fill="#7ac74f" stroke="${K}" stroke-width="7"/><path d="M120,-30 Q220,-200 260,-200" stroke="#7ac74f" stroke-width="40" fill="none" stroke-linecap="round"/><circle cx="270" cy="-205" r="40" fill="#7ac74f" stroke="${K}" stroke-width="6"/></g>`+lbl('DİNOZORLAR: ÇOK SONRA',1200,900,44);
  s+=pillSeq(t,[[55,'DENİZ ANALARI: ÇOK ESKİ'],[56,'DİNOZORLARDAN ÖNCE!',null,{bg:'#ff7a59',col:'#fff'}],[57,'HÂLÂ SÜZÜLÜYOR',null,{bg:'#b8f08a'}]]);return s;}
// 58-64 düşmanlar, kaplumbağa, plastik
function aTurtle(t){let s=seaL(t,{noFloor:1});s+=chapter('KAPLUMBAĞA VE POŞET',t,ST[58],'#b8f08a');
  if(t<ST[61]){s+=turtle(lerp(-200,700,ph(t,ST[58],E(59))),560,1,t,{mouth:1})+J(1300,500,1,{t});s+=pillSeq(t,[[58,'BALIK • KUŞ • KAPLUMBAĞA'],[59,'DERİ SIRTLI KAPLUMBAĞA SEVER!',null,{bg:'#fff'}],[60,'BESİN ZİNCİRİ',null,{bg:'#b8f08a'}]]);return s;}
  s+=turtle(600,600,1,t)+plasticBag(1250,500,1.1,t)+J(1600,300,0.5,{t,face:0});if(t>=ST[62])s+=xm(1250,500,t,ST[62]+0.3,1);if(t>=ST[63])s+=lbl('%52',600,880,90,'#ff7a59');
  if(t>=ST[64]){s=seaL(t)+`<g transform="translate(960,820)"><path d="M-120,-200 L120,-200 L100,140 L-100,140Z" fill="#4a8fe0" stroke="${K}" stroke-width="8"/><rect x="-140" y="-230" width="280" height="40" rx="10" fill="#3a6ab0" stroke="${K}" stroke-width="6"/></g>`+tickL(1300,500,t,ST[64]+0.5);}
  s+=pillSeq(t,[[61,'POŞET = DENİZ ANASI MI?',null,{bg:'#ff7a59',col:'#fff'}],[62,'POŞET SİNDİRİLMEZ!'],[63,'YÜZDE 52 PLASTİK YUTMUŞ',null,{bg:'#fff'}],[64,'ÇÖPÜ ÇÖP KUTUSUNA AT!',null,{bg:'#b8f08a'}]]);return s;}
function tickL(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><circle r="80" fill="#7ac74f" stroke="${K}" stroke-width="7"/><path d="M-40,0 l28,30 l52,-60" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
// 65-69 Türkiye, ölümsüz
function aTR(t){let s=seaL(t,{noFloor:1});
  if(t<ST[67]){for(let i=0;i<5;i++)s+=J(300+i*330,500+(i%2)*120,0.6,{t:t+i});s+=chapter('TÜRKİYE',t,ST[65],'#ff7a59');s+=pillSeq(t,[[65,'TÜRK BİLİM İNSANLARI İNCELİYOR'],[66,'DENİZLERİMİZDE EN SIK GÖRÜLEN',null,{bg:'#7ee0ff'}]]);return s;}
  s+=chapter('MERAK KUTUSU',t,ST[67],'#ffd23f');s+=J(800,520,0.6,{t,col:'#ffcfc0',ring:0});if(t>=ST[68])s+=`<path d="M900,560 Q1050,600 1150,700" stroke="#fff" stroke-width="8" stroke-dasharray="16 12" fill="none"/>`+polyp(1250,900,1,t);
  s+=pillSeq(t,[[67,'"ÖLÜMSÜZ" DENİZ ANASI: TIRNAK BOYU',null,{bg:'#fff',size:42}],[68,'TEKRAR POLİP OLABİLİR!',null,{bg:'#ff9fb3'}],[69,'"ÖLÜMSÜZ" BİR BENZETME']]);return s;}
// 70-75 özet
function aEnd(t){let s=seaL(t,{noFloor:1});
  if(t<ST[73]){s+=J(1500,500,0.9,{t});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[70],{col:'#fff'});
    [['PLANULA',Wf(71,'planula')],['POLİP',Wf(71,'polip')],['TABAK KULESİ',Wf(71,'tabak')],['EFİRA',Wf(71,'efira')],['%95 SU',Wf(72,'doksan')],['BEYİNSİZ AMA HİSSEDER',Wf(72,'beyin')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*140,t,tt,{bg:['#ff9fb3','#fff','#ffd23f','#ffc0e4','#7ee0ff','#b8f08a'][i],size:40}));return s;}
  if(t<ST[75]){s=`<rect width="${VW}" height="${VH}" fill="#bfe6ff"/><path d="M0,620 Q960,580 1920,620 L1920,${VH} L0,${VH}Z" fill="#e6c98f"/><rect width="${VW}" height="360" fill="#5ab8ea"/>`+J(1450,200,0.5,{t,face:0});s+=pill('DOKUNMA, UZAKTAN BAK',700,500,t,ST[73]+0.2,{bg:'#b8f08a',size:46})+pill('SOKARSA: BÜYÜĞÜNE SÖYLE',700,650,t,ST[73]+1.5,{bg:'#fff',size:42});return s;}
  for(let i=0;i<6;i++)s+=J(200+i*300,400+(i%2)*200,0.5,{t:t+i,face:0});s+=J(960,560,1.4,{t,mouth:1})+conf(t)+bigText('DENİZ ANASI!',960,200,140,t,ST[75]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,aBirth],[ST[10]-0.3,aPolyp],[ST[23]-0.3,aSwim],[ST[30]-0.3,aBody],[ST[36]-0.3,aFood],[ST[48]-0.3,aLife],[ST[58]-0.3,aTurtle],[ST[65]-0.3,aTR],[ST[70]-0.3,aEnd]],'DENİZ ANASI');
