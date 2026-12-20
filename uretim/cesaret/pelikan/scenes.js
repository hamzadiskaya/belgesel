setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
const P=(x,y,s,o={})=>pelican(x,y,s,o);
function nest(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="220" ry="60" fill="#a0844a" stroke="${K}" stroke-width="6"/>`;for(let i=0;i<20;i++){const a=i/20*Math.PI*2;g+=`<path d="M${Math.cos(a)*180},${Math.sin(a)*45} l${Math.cos(a+1)*60},${Math.sin(a+1)*20}" stroke="#7a6030" stroke-width="7"/>`;}return g+`</g>`;}
function egg(x,y,s,crack=0){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="40" ry="54" fill="#f4f0e4" stroke="${K}" stroke-width="5"/>${crack?`<path d="M-30,-6 l14,10 l12,-12 l14,12 l12,-10" stroke="${K}" stroke-width="4" fill="none"/>`:''}</g>`;}
function chickBare(x,y,s,t,o={}){const c=o.dark?'#5a5050':'#ffb0b8';return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="60" ry="46" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M30,-20 Q50,-70 70,-90" stroke="${c}" stroke-width="22" stroke-linecap="round"/><circle cx="76" cy="-100" r="26" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M94,-104 L150,-94 L96,-90Z" fill="#c9b8a0" stroke="${K}" stroke-width="4"/><circle cx="82" cy="-108" r="5" fill="#111"/></g>`;}
function fishS(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,0 Q0,-20 40,0 Q0,20 -40,0Z M-40,0 l-20,-14 l0,28Z" fill="#c0d8e8" stroke="${K}" stroke-width="3"/></g>`;}
// 0-14 doğum
function pBirth(t){let s=wetlandL(t);
  if(t<ST[5]){s+=P(700,520,0.7,{t})+P(1250,540,0.6,{t:t+1,flip:1});if(t<ST[1])s+=bigText('PELİKAN',960,230,170,t,0.5,{col:'#ffd23f',until:E(0)+0.3})+bigText('dev gagalı gökyüzü yolcusu',960,330,56,t,1.1,{col:'#fff',until:E(0)+0.3});
    else s+=pillSeq(t,[[1,'TEPELİ PELİKAN!',null,{bg:'#fff'}],[2,'GÖL KENARI • SAZLIK'],[3,'MANYAS • GEDİZ • BÜYÜK MENDERES',null,{bg:'#7ee0ff',size:42}],[4,'SAKİN SU, BOL BALIK']]);return s;}
  s+=nest(960,860,1.4);
  if(t<ST[10]){s+=egg(900,820,1.3)+egg(1020,830,1.2);if(t>=ST[8]&&t<ST[10])s+=P(960,700,0.8,{t});if(t>=ST[6]&&t<ST[7])s+=lbl('120-195 GRAM',1450,600,52,'#1d1a16');
    s+=pillSeq(t,[[5,'ÖNCE BİR YUMURTA'],[6,'ELMA KADAR AĞIR',null,{bg:'#fff'}],[7,'GENELDE 2 YUMURTA'],[8,'ANNE BABA SIRAYLA KULUÇKA',null,{bg:'#ff9fb3'}],[9,'İÇERİDE MİNİK KUŞ']]);return s;}
  if(t<ST[11])s+=egg(1020,830,1.2,1)+chickBare(880,820,1.2,t)+bigText('ÇAT!',1300,500,90,t,Wf(10,'çat'),{col:'#ffd23f'});else s+=chickBare(900,820,1.4,t,{dark:t>=ST[12]})+P(1350,700,0.7,{t,flip:1,pouch:t>=ST[13]?0.4:0});
  s+=pillSeq(t,[[10,'30-34 GÜN: ÇAT!',null,{bg:'#ffd23f'}],[11,'TÜYSÜZ, PEMBE BEBEK',null,{bg:'#ff9fb3'}],[12,'BİR HAFTADA KOYULAŞIR'],[13,'İLK YEMEK: SIVI BESİN',null,{bg:'#fff'}],[14,'EN KOLAY YEMEK']]);return s;}
// 15-21 boğaz kesesi
function pPouch(t){let s=wetlandL(t);s+=chapter('BOĞAZ KESESİ',t,ST[15],'#ff9a5a');
  if(t<ST[20]){const p=t<ST[17]?0.3:t<ST[18]?1:Math.max(0.2,1-(t-ST[18])*0.4);s+=P(800,620,1.3,{t,pouch:p,fish:t>=ST[17]&&t<ST[19]});if(t>=ST[18]&&t<ST[19])for(let i=0;i<8;i++){const u=((t*2+i/8)%1);s+=`<path d="M${1300+i*10},${500+u*200} l0,20" stroke="#7ee0ff" stroke-width="6"/>`;}if(t>=ST[19])s+=xm(1450,450,t,ST[19]+0.5,0.8);
    s+=pillSeq(t,[[15,'1 HAFTA: GAGAYA UZAN'],[16,'GAGANIN ALTINDA KESE',null,{bg:'#ff9a5a'}],[17,'SU + BALIK DOLAR'],[18,'SU AKAR, BALIK KALIR!',null,{bg:'#7ee0ff'}],[19,'KESE DOLAP DEĞİL!',null,{bg:'#fff'}]]);return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/><g transform="translate(960,620)"><ellipse rx="260" ry="80" fill="#d0d4d8" stroke="${K}" stroke-width="8"/>${Array.from({length:30},(_,i)=>`<circle cx="${-220+(i%10)*48}" cy="${-30+Math.floor(i/10)*30}" r="6" fill="#888"/>`).join('')}<path d="M260,0 L420,-30" stroke="#888" stroke-width="20" stroke-linecap="round"/></g>`;for(let i=0;i<6;i++){const u=((t+i/6)%1);s+=`<path d="M${800+i*60},${700+u*200} l0,20" stroke="#7ee0ff" stroke-width="6"/>`;}s+=fishS(900,600,1)+fishS(1040,610,0.9);
  s+=pillSeq(t,[[20,'DENEY: KEVGİR = KESE',null,{bg:'#b8f08a'}],[21,'SU AKAR, BALIK KALIR!']]);return s;}
// 22-32 boy, uçuş
function pFly(t){let s=wetlandL(t);s+=chapter('DEV KUŞ',t,ST[22],'#fff');
  if(t<ST[28]){s+=P(800,620,1.3,{t});if(t>=ST[23]&&t<ST[25])for(let i=0;i<5;i++)s+=`<circle cx="${720+i*40}" cy="${620+Math.sin(t*3+i)*10}" r="${20+i%2*8}" fill="#7ee0ff" opacity=".6" stroke="${K}" stroke-width="3"/>`;if(t>=ST[26]&&t<ST[27])s+=`<path d="M1450,180 L1450,840" stroke="#ffd23f" stroke-width="8"/>`+lbl('1,6-1,8 M',1600,520,52,'#1d1a16');if(t>=ST[27])s=wetlandL(t)+P(960,600,1,{t,fly:1})+`<path d="M200,300 L1700,300" stroke="#ffd23f" stroke-width="8"/>`+lbl('~3 METRE KANAT!',960,260,60,'#ffd23f');
    s+=pillSeq(t,[[22,'GAGA ~40 SANTİM!'],[23,'KEMİKLERDE HAVA KESELERİ',null,{bg:'#7ee0ff'}],[24,'MİNİK BALONLAR GİBİ'],[25,'~9,5 KİLO',null,{bg:'#fff'}],[26,'BOYU 1,6-1,8 METRE'],[27,'KANATLAR ~3 METRE!',null,{bg:'#ffd23f'}]]);return s;}
  s=wetlandL(t);for(let i=0;i<6;i++){const u=((t*0.15+i/6)%1);s+=`<path d="M${600+i*60},${900-u*700} q20,-30 0,-60" stroke="#ff9a3a" stroke-width="6" fill="none" opacity="${1-u}"/>`;}const a=t*0.5;s+=P(960+Math.cos(a)*300,420+Math.sin(a)*120-((t-ST[28])*15)%200,0.6,{t,fly:1,flip:Math.sin(a)>0});
  s+=pillSeq(t,[[28,'"KUŞLARIN YOLCU UÇAĞI"'],[29,'HAVALANMAK ZOR!'],[30,'SICAK HAVA YÜKSELİR',null,{bg:'#ff9a3a'}],[31,'KANATLAR AÇIK KALIR'],[32,'AZ GÜÇ, UZUN YOL!',null,{bg:'#b8f08a'}]]);return s;}
// 33-38 bilim: uydu verici
function pSci(t){let s=`<rect width="${VW}" height="${VH}" fill="#e8f4e0"/>`;s+=chapter('BİLİM İNSANLARI',t,ST[33],'#7ee0ff');
  s+=`<g transform="translate(960,600)"><path d="M-500,-300 Q-200,-380 300,-280 Q520,-200 480,100 Q300,300 -200,280 Q-520,200 -500,-300Z" fill="#cfe8a0" stroke="${K}" stroke-width="7"/></g>`;const pts=[[620,620,'MENDERES'],[900,420,'MARMARA GÖLÜ'],[700,500,'GEDİZ'],[1250,380,'MANYAS']];pts.forEach(([x,y,n],i)=>{if(t>=ST[34]+i*0.6)s+=`<circle cx="${x}" cy="${y}" r="16" fill="#ff7a59" stroke="${K}" stroke-width="4"/>`+lbl(n,x,y-30,34,'#1d1a16');});
  if(t>=ST[35])s+=`<path d="M620,620 Q760,480 900,420" stroke="#ff7a59" stroke-width="6" stroke-dasharray="16 10" fill="none"/>`;s+=P(lerp(620,900,(t*0.2)%1),lerp(560,360,(t*0.2)%1),0.3,{t,fly:1});
  s+=pillSeq(t,[[33,'NEREYE GİDİYORLAR?'],[34,'UYDU VERİCİLİ PELİKANLAR',null,{bg:'#fff'}],[35,'MENDERES → MARMARA GÖLÜ'],[36,'SAATTE 72 KM!',null,{bg:'#ffd23f'}],[37,'GÖLDEN GÖLE'],[38,'SORU, KUTU, CEVAP!',null,{bg:'#b8f08a'}]]);return s;}
// 39-45 büyüme
function pGrow(t){let s=wetlandL(t)+nest(960,880,1.2);s+=chapter('BÜYÜYORSUN',t,ST[39],'#b8f08a');
  if(t<ST[42]){s+=P(900,800,0.55,{t,chick:1,pouch:0.3});s+=P(1400,700,0.7,{t,flip:1,pouch:0.6,fish:1});if(t>=ST[40])s+=lbl('1,5 KG / GÜN',500,500,60,'#ffd23f');s+=pillSeq(t,[[39,'3 HAFTALIK'],[40,'ÇOK YERSİN!',null,{bg:'#fff'}],[41,'3 PAKET MAKARNA KADAR!',null,{bg:'#ffd23f'}]]);return s;}
  const fl=t>=ST[44];s+=P(fl?lerp(900,1600,ph(t,ST[44],E(45))):900,fl?lerp(760,350,ph(t,ST[44],E(45))):760,0.75,{t,chick:!fl,fly:t>=ST[43]&&(fl||Math.sin(t*4)>0)});
  s+=pillSeq(t,[[42,'2 AYLIK: TÜYLER UZUYOR'],[43,'KANAT ÇIRP, DENE!'],[44,'~85 GÜN: UÇUYORSUN!',null,{bg:'#b8f08a'}],[45,'100 GÜN: KENDİ BALIĞIN',null,{bg:'#fff'}]]);return s;}
// 46-51 takım avı
function pHunt(t){let s=wetlandL(t);s+=chapter('TAKIM AVI',t,ST[46],'#ffd23f');
  if(t<ST[48]){s+=P(960,700,0.8,{t});s+=pillSeq(t,[[46,'YALNIZ MI, ARKADAŞLA MI?'],[47,'BAZEN 2-3 ARKADAŞ']]);return s;}
  const u=EZ(ph(t,ST[48],E(49)));for(let i=0;i<6;i++){const a=Math.PI*(0.15+i*0.14);s+=P(960+Math.cos(a)*lerp(700,300,u),700+Math.sin(a)*lerp(-60,40,u),0.45,{t:t+i,flip:Math.cos(a)>0,pouch:t>=ST[49]?0.6:0});}for(let i=0;i<14;i++)s+=fishS(960+(rnd(i)-0.5)*lerp(800,240,u),800+(rnd(i+3)-0.5)*100,0.7);
  if(t>=ST[50])s+=`<g transform="translate(1600,820)"><ellipse rx="70" ry="30" fill="#222" stroke="${K}" stroke-width="5"/><path d="M60,-10 Q100,-70 120,-80" stroke="#222" stroke-width="18" stroke-linecap="round"/></g>`+lbl('KARABATAK',1600,720,40);
  s+=pillSeq(t,[[48,'YARIM DAİRE: SUYU ÇIRP!',null,{bg:'#7ee0ff'}],[49,'BALIKLAR SIKIŞTI: KEPÇE!',null,{bg:'#ffd23f'}],[50,'HERKES DOYUYOR'],[51,'KÜÇÜK DE BÜYÜK DE BALIK']]);return s;}
// 52-59 göç, ömür
function pMigr(t){let s=wetlandL(t,{dusk:t<ST[55]});s+=chapter('GÖÇ VE ÖMÜR',t,ST[52],'#ff9a3a');
  if(t<ST[55]){for(let i=0;i<5;i++)s+=P(((t*120+i*260)%2300)-200,250+(i%2)*80,0.3,{t:t+i,fly:1});if(t>=ST[54])s+=lbl('TÜRKİYE ⇄ YUNANİSTAN',960,800,60,'#fff');s+=pillSeq(t,[[52,'SONBAHAR: BAZILARI GÖÇER'],[53,'AVRUPA: YAKIN GÖLLERE',null,{bg:'#fff'}],[54,'EGE: İKİ ÜLKE ARASINDA']]);return s;}
  s+=P(800,620,0.9,{t})+P(1250,640,0.85,{t:t+1,flip:1});if(t>=ST[58])s+=lbl('3.000-5.000 ÇİFT',960,900,56,'#ffd23f');
  s+=pillSeq(t,[[55,'3-4 YAŞ: ANNE YA DA BABA'],[56,'15-25 YIL YAŞAR',null,{bg:'#fff'}],[57,'KESE YİYECEK SAKLAMAZ!'],[58,'DÜNYADA AZ ÇİFT VAR',null,{bg:'#ff7a59',col:'#fff'}],[59,'YEMEK İÇİN UZAKLARA']]);return s;}
// 60-66 tehlike, koruma
function pProtect(t){let s=wetlandL(t);s+=chapter('KORUMA',t,ST[60],'#b8f08a');
  if(t<ST[62]){s+=`<path d="M0,260 Q960,320 1920,260 M0,300 Q960,360 1920,300" stroke="#333" stroke-width="5" fill="none"/>`+`<rect x="300" y="200" width="20" height="500" fill="#666"/><rect x="1600" y="200" width="20" height="500" fill="#666"/>`;if(t>=ST[61])s+=`<g transform="translate(1300,400)"><rect x="-10" y="0" width="20" height="350" fill="#eee" stroke="${K}" stroke-width="4"/><g transform="rotate(${t*120})"><path d="M0,0 L0,-160 M0,0 L140,80 M0,0 L-140,80" stroke="#eee" stroke-width="20" stroke-linecap="round"/></g></g>`;s+=P(lerp(-200,800,(t*0.15)%1),350,0.35,{t,fly:1});
    s+=pillSeq(t,[[60,'TEHLİKE: ELEKTRİK TELLERİ',null,{bg:'#ff7a59',col:'#fff'}],[61,'RÜZGÂR SANTRALLERİ']]);return s;}
  if(t>=ST[63])s+=`<rect x="760" y="760" width="400" height="60" fill="#a0844a" stroke="${K}" stroke-width="6"/>`+nest(960,750,0.8);if(t>=ST[64])s+=P(960,650,0.6,{t});if(t>=ST[65])for(let i=0;i<6;i++)s+=P(200+i*300,700+(i%2)*60,0.35,{t:t+i,flip:i%2});
  s+=pillSeq(t,[[62,'SULAK ALANLARI KORU!',null,{bg:'#7ee0ff'}],[63,'MANYAS: YUVA PLATFORMLARI',null,{bg:'#b8f08a'}],[64,'PELİKANLAR YUVA YAPTI!'],[65,'YÜZLERCE TEPELİ PELİKAN',null,{bg:'#ffd23f'}],[66,'DÜNYADA 10-20 BİN']]);return s;}
// 67-75 özet
function pEnd(t){let s=wetlandL(t,{dusk:t>=ST[74]});
  if(t<ST[70]){s+=P(1500,620,0.7,{t});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[67],{col:'#fff'});
    [['SAZLIKTA DOĞUM',Wf(68,'sazlık')],['KEVGİR KESE',Wf(68,'kese')],['HAVA KESELİ KEMİK',Wf(68,'kemik')],['TAKIM AVI',Wf(69,'Takım')],['SICAK HAVADA SÜZÜL',Wf(69,'süzül')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*140,t,tt,{bg:['#fff','#ff9a5a','#7ee0ff','#ffd23f','#b8f08a'][i],size:40}));return s;}
  if(t<ST[74]){s+=P(1450,620,0.7,{t});s+=chapter('NE YAPABİLİRİZ?',t,ST[70],'#b8f08a');s+=pill('GÖL KENARINDA ÇÖP BIRAKMA',600,300,t,ST[70]+0.2,{bg:'#b8f08a',size:40})+(t>=ST[71]?pill('DÜRBÜNLE UZAKTAN BAK',600,440,t,ST[71]+0.2,{bg:'#fff',size:42}):'')+(t>=ST[72]?pill('3 METRE İP: KANAT BOYU!',600,580,t,ST[72]+0.2,{bg:'#ffd23f',size:42}):'');return s;}
  if(t<ST[75]){s+=P(960,560,0.7,{t,fly:1});return s;}
  s+=P(960,600,1,{t,pouch:0.5})+conf(t)+bigText('PELİKAN!',960,200,160,t,ST[75]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,pBirth],[ST[15]-0.3,pPouch],[ST[22]-0.3,pFly],[ST[33]-0.3,pSci],[ST[39]-0.3,pGrow],[ST[46]-0.3,pHunt],[ST[52]-0.3,pMigr],[ST[60]-0.3,pProtect],[ST[67]-0.3,pEnd]],'PELİKAN');
