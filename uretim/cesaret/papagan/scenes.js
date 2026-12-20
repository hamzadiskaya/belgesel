setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
const PR=(x,y,s,o={})=>parrot(x,y+Math.sin((o.t||0)*2)*6,s,o);
function hollow(t){let s=`<rect width="${VW}" height="${VH}" fill="#3a2414"/><ellipse cx="960" cy="560" rx="820" ry="520" fill="#5a3a20"/><ellipse cx="960" cy="560" rx="700" ry="440" fill="#2a1a0e"/><path d="M300,900 Q960,800 1620,900 L1620,1080 L300,1080Z" fill="#8a6a3a"/>`;for(let i=0;i<20;i++)s+=`<path d="M${400+rnd(i)*1100},${880+rnd(i+1)*100} l30,-8" stroke="#b08a50" stroke-width="5"/>`;s+=`<ellipse cx="960" cy="140" rx="160" ry="60" fill="#bfe6ff" opacity="${0.6+0.2*Math.sin(t)}"/>`;return s;}
function eggsP(n,crack){let s='';for(let i=0;i<n;i++)s+=`<ellipse cx="${830+i*90}" cy="880" rx="36" ry="46" fill="#fff" stroke="${K}" stroke-width="5"/>`;if(crack)s+=`<path d="M810,874 l14,10 l12,-10 l14,10" stroke="${K}" stroke-width="4" fill="none"/>`;return s;}
function treeOut(t){let s=rainforestL(t);s+=`<rect x="760" y="0" width="400" height="${VH}" fill="#6a4a2a" stroke="${K}" stroke-width="7"/><ellipse cx="960" cy="560" rx="100" ry="130" fill="#1a1008" stroke="${K}" stroke-width="6"/>`;return s;}
// 0-11 kovuk, yumurta
function pEgg(t){let s;
  if(t>=ST[2]&&t<ST[5]){s=treeOut(t);if(t>=ST[3])for(let i=0;i<5;i++)s+=PR(200+i*380,250+(i%2)*120,0.35,{t:t+i,fly:1,flip:i%2});s+=pillSeq(t,[[2,'YUVA: AĞAÇ KOVUĞU',null,{bg:'#fff'}],[3,'AFRİKA YAĞMUR ORMANI',null,{bg:'#b8f08a'}],[4,'HER ŞEY ÇOK YÜKSEK!']]);return s;}
  s=hollow(t);s+=eggsP(3,t>=ST[11]);if(t<ST[2])s+=PR(lerp(1700,1100,EZ(t/ST[1])),lerp(150,700,EZ(t/ST[1])),1.1,{t,fly:t<ST[1]-0.5,flip:1});if(t>=ST[6])s+=PR(960,760,1.2,{t});if(t>=ST[7]&&t<ST[9])s=treeOut(t)+PR(lerp(1500,1050,ph(t,ST[7],E(7))),400,0.8,{t,fly:t<E(7)-1,flip:1});
  if(t<ST[1])s+=bigText('PAPAĞAN',960,250,170,t,0.5,{col:'#ffd23f',until:E(0)+0.3})+bigText('ormanın konuşan zekâ küpü',960,350,56,t,1.1,{col:'#fff',until:E(0)+0.3});
  else s+=pillSeq(t,[[1,'ÖNCE BEYAZ BİR YUMURTA'],[5,'İKİ İLE DÖRT YUMURTA',null,{bg:'#fff'}],[6,'ANNE KULUÇKADA'],[7,'BABA YEMEK GETİRİR',null,{bg:'#b8f08a'}],[8,'İŞ PAYLAŞIMI'],[9,'İÇERİDEN SESLER DUYULUR'],[10,'FISIL FISIL ANNE SESİ'],[11,'~4 HAFTA: TAK TAK TAK!',null,{bg:'#ffd23f'}]]);return s;}
// 12-28 yavru, ilk uçuş
function pBaby(t){let s;
  if(t<ST[21]){s=hollow(t);const big=t<ST[19]?0.85:1.05;for(let i=0;i<3;i++)s+=PR(760+i*220,860,big,{t:t+i,chick:1,mouth:t>=ST[14]&&t<ST[16]&&i==0});if(t>=ST[14]&&t<ST[17])s+=PR(1350,760,1,{t,flip:1});if(t>=ST[12]&&t<ST[17])s+=`<rect width="${VW}" height="${VH}" fill="#ff9fb3" opacity=".08"/>`;s+=chapter('YAVRU',t,ST[12],'#ff9fb3');
    s+=pillSeq(t,[[12,'1 GÜNLÜK: TÜYSÜZ, PEMBE'],[13,'KOCA KAFA, İNCE BOYUN'],[14,'CİK CİK: ACIKTIM!',null,{bg:'#ffd23f'}],[15,'ANNE AĞZINDAN BESLER'],[16,'ÖZEL BİR BAĞ',null,{bg:'#ff9fb3'}],[17,'1 HAFTA: YUMAK GİBİ'],[18,'GÖZLER AÇILDI!',null,{bg:'#fff'}],[19,'1 AYLIK: TÜYLER ÇIKIYOR'],[20,'KARDEŞLERLE OYUN']]);return s;}
  s=treeOut(t);s+=chapter('İLK UÇUŞ',t,ST[21],'#7ee0ff');const fl=t>=ST[25];s+=PR(fl?lerp(960,1500,ph(t,ST[25],E(25))):960,fl?lerp(560,300,ph(t,ST[25],E(25))):520,0.9,{t,fly:fl});if(!fl)s+=PR(1200,520,0.9,{t:t+1,flip:1});if(t>=ST[26]&&t<ST[28])s=rainforestL(t)+PR(960,560,1.6,{t});if(t>=ST[28])s=rainforestL(t)+PR(960,600,1.5,{t})+`<path d="M1250,340 L1250,860" stroke="#ffd23f" stroke-width="8"/>`+lbl('~33 CM',1400,620,56,'#ffd23f');
  s+=pillSeq(t,[[21,'~3 AYLIK: KOVUK KAPISINDA'],[22,'VAY! ORMANIN ÇATISI'],[23,'DIŞARISI KOCAMAN'],[24,'BİRAZ KORKU...'],[25,'HOP! UÇUYORSUN!',null,{bg:'#b8f08a'}],[26,'GRİ TÜY, KIPKIRMIZI KUYRUK',null,{bg:'#ff7a59',col:'#fff'}],[27,'GÖZLER SARIYA DÖNECEK'],[28,'BİR CETVELDEN UZUN',null,{bg:'#fff'}]]);return s;}
// 29-38 sürüde bir gün, sesler
function pDay(t){let s=rainforestL(t);s+=chapter('BİR GÜN',t,ST[29],'#ffd23f');
  if(t<ST[32]){const n=t<ST[31]?6:10;for(let i=0;i<n;i++)s+=PR(150+i*(1700/n),300+(i%3)*150,0.4,{t:t+i,fly:t>=ST[31],flip:i%2});s+=pillSeq(t,[[29,'SABAH: KUŞLAR BAĞIRIYOR'],[30,'BİR SÜRÜDESİN!',null,{bg:'#fff'}],[31,'YELPAZE GİBİ KANAT SESİ']]);return s;}
  if(t<ST[36]){s+=PR(900,600,1.5,{t,mouth:1});s+=`<g transform="translate(1350,520)"><circle r="40" fill="#8a5a2a" stroke="${K}" stroke-width="5"/></g>`;if(t>=ST[34])s+=`<circle cx="870" cy="770" r="70" fill="none" stroke="#ffd23f" stroke-width="7"/>`+lbl('2 ÖNE, 2 ARKAYA',870,900,44,'#ffd23f');
    s+=pillSeq(t,[[32,'MEYVE, TOHUM, FINDIK',null,{bg:'#ff9fb3'}],[33,'GÜÇLÜ KIVRIK GAGA: ÇAT!'],[34,'AYAKLAR EL GİBİ',null,{bg:'#fff'}],[35,'ÖĞLE: GÖLGEDE DİNLEN']]);return s;}
  for(let i=0;i<4;i++)s+=PR(300+i*440,520+(i%2)*80,0.7,{t:t+i,mouth:Math.sin(t*4+i)>0,flip:i%2});const n=['ÖT','IŞIK','TIK','HIRR'];for(let i=0;i<4;i++){const u=(t*0.5+i/4)%1;s+=lbl(n[i],300+i*440,380-u*180,52,'#ffd23f');}
  s+=pillSeq(t,[[36,'KONUŞMAYI ÇOK SEVER!',null,{bg:'#ffd23f'}],[37,'ISLIK, ÇIĞLIK, TIKIRTI'],[38,'BAŞKA SESLERE BENZETEBİLİR',null,{bg:'#fff'}]]);return s;}
// 39-50 Aleks
function pAlex(t){let s=`<rect width="${VW}" height="${VH}" fill="#f4ece0"/><rect x="0" y="700" width="${VW}" height="380" fill="#c9a878"/><rect x="600" y="640" width="720" height="40" fill="#8a5a32" stroke="${K}" stroke-width="6"/>`;s+=chapter('ALEKS',t,ST[39],'#ffd23f');
  s+=`<g transform="translate(400,700)">${personL(0,0,1.2,{t,shirt:'#4a8fe0'})}</g>`;s+=PR(1000,560,1.3,{t,mouth:Math.sin(t*5)>0.3});
  if(t>=ST[42]&&t<ST[43])s+=`<g transform="translate(1450,560)"><circle cx="-40" r="40" fill="none" stroke="#c9a030" stroke-width="16"/><rect x="0" y="-10" width="120" height="20" fill="#c9a030"/></g>`+lbl('"ANAHTAR!"',1450,420,56,'#1d1a16');
  if(t>=ST[43]&&t<ST[44])s+=`<rect x="1400" y="500" width="120" height="120" fill="#4ac04a" stroke="${K}" stroke-width="6"/>`+lbl('"YEŞİL!"',1460,440,56,'#1d1a16');
  if(t>=ST[44]&&t<ST[45])s+=`<path d="M1300,620 l60,-100 l60,100Z" fill="#ff7a59" stroke="${K}" stroke-width="5"/><rect x="1460" y="520" width="100" height="100" fill="#7ee0ff" stroke="${K}" stroke-width="5"/>`;
  if(t>=ST[45]&&t<ST[46])for(let i=0;i<6;i++)s+=`<circle cx="${1300+(i%3)*90}" cy="${520+Math.floor(i/3)*90}" r="34" fill="#ffd23f" stroke="${K}" stroke-width="5"/>`;if(t>=ST[45]&&t<ST[46])s+=lbl('"ALTI!"',1390,420,56,'#1d1a16');
  if(t>=ST[46]&&t<ST[47])s+=lbl('~100 KELİME',1450,500,70,'#ff7a59');if(t>=ST[47]&&t<ST[48])s+=`<rect x="1350" y="380" width="200" height="280" rx="20" fill="#cfe8ff" stroke="${K}" stroke-width="7"/>`+lbl('"GRİ"',1450,330,56,'#1d1a16');if(t>=ST[48]&&t<ST[49])s+=lbl('"FINDIK İSTİYORUM!"',1450,450,50,'#1d1a16');
  if(t>=ST[50])s+=`<g transform="translate(1450,450)"><path d="M0,40 C-80,-20 -60,-90 0,-50 C60,-90 80,-20 0,40Z" fill="#ff5c8a" stroke="${K}" stroke-width="6"/></g>`;
  s+=pillSeq(t,[[39,'İNSANLARIN YANINDA BİR PAPAĞAN'],[40,'ADI ALEKS',null,{bg:'#ffd23f'}],[41,'BİLİM İNSANI: AYRİN PEPERBÖRG',null,{bg:'#fff',size:42}],[42,'BU NE? ANAHTAR!'],[43,'BU NE RENK? YEŞİL!',null,{bg:'#b8f08a'}],[44,'ŞEKİLLERİ TANIR'],[45,'ALTIYA KADAR SAYAR!',null,{bg:'#ffd23f'}],[46,'~100 KELİME, ANLAYARAK',null,{bg:'#fff'}],[47,'AYNADA: NE RENK? GRİ'],[48,'İSTEDİĞİNİ SÖYLER'],[49,'KUŞLAR ÇOK AKILLI!',null,{bg:'#b8f08a'}],[50,'"SENİ SEVİYORUM, YARIN GÖRÜŞÜRÜZ"',null,{bg:'#ff9fb3',size:42}]]);return s;}
// 51-60 ömür, eş, akşam, tehlike
function pLife(t){let s=rainforestL(t);
  if(t<ST[56]){s+=chapter('UZUN ÖMÜR',t,ST[51],'#fff');s+=PR(800,560,1.2,{t});if(t>=ST[54])s+=PR(1150,580,1.1,{t:t+1,flip:1});if(t>=ST[55])s+=`<g transform="translate(975,380)"><path d="M0,40 C-80,-20 -60,-90 0,-50 C60,-90 80,-20 0,40Z" fill="#ff5c8a" stroke="${K}" stroke-width="6"/></g>`;
    s+=pillSeq(t,[[51,'İNSAN YANINDA 40-50 YIL!',null,{bg:'#ffd23f'}],[52,'DOĞADA? HÂLÂ ARAŞTIRILIYOR',null,{bg:'#fff'}],[53,'4-5 YAŞINDA YETİŞKİN'],[54,'BİR EŞ BULDUN',null,{bg:'#ff9fb3'}],[55,'HEP BİRLİKTE']]);return s;}
  if(t<ST[58]){s+=`<rect width="${VW}" height="${VH}" fill="#ff8a5a" opacity=".3"/>`;for(let i=0;i<12;i++)s+=PR(((t*150+i*180)%2200)-100,200+(i%4)*90,0.3,{t:t+i,fly:1});s+=pillSeq(t,[[56,'AKŞAM: YÜZLERCE PAPAĞAN',null,{bg:'#ff9a5a'}],[57,'"YARIN GÖRÜŞÜRÜZ!"']]);return s;}
  s=treeOut(t)+PR(960,500,0.8,{t});if(t<ST[59])s+=eagleSil(lerp(-200,2100,ph(t,ST[58],E(58))),150,0.6,t);if(t>=ST[60])s+=`<g transform="translate(1500,900)"><rect x="-200" y="-20" width="400" height="40" fill="#6a4a2a" stroke="${K}" stroke-width="5"/></g>`+xm(1500,700,t,ST[60]+0.4,1);
  s+=pillSeq(t,[[58,'TEHLİKE: YIRTICI KUŞLAR',null,{bg:'#ff7a59',col:'#fff'}],[59,'YAŞLI AĞAÇ = ÇOK KOVUK'],[60,'ORMAN KESİLİNCE YUVA YOK',null,{bg:'#ff7a59',col:'#fff'}]]);return s;}
// 61-67 ticaret ve koruma
function pTrade(t){let s=rainforestL(t);s+=chapter('KORUMA',t,ST[61],'#b8f08a');
  if(t<ST[65]){s+=`<g transform="translate(960,560)"><rect x="-200" y="-220" width="400" height="400" rx="20" fill="none" stroke="#888" stroke-width="10"/>${Array.from({length:7},(_,i)=>`<path d="M${-180+i*60},-220 L${-180+i*60},180" stroke="#888" stroke-width="6"/>`).join('')}</g>`+PR(960,600,0.9,{t});if(t>=ST[61])s+=xm(1450,400,t,ST[61]+0.6,0.8);
    s+=pillSeq(t,[[61,'BAZILARI YAKALANIP SATILIR',null,{bg:'#ff7a59',col:'#fff'}],[62,'AİLEDEN AYRILMAK ÇOK ZOR'],[63,'SAYILARI AZALDI'],[64,'NESLİ TEHLİKE ALTINDA',null,{bg:'#ff7a59',col:'#fff'}]]);return s;}
  for(let i=0;i<6;i++)s+=PR(200+i*300,400+(i%2)*120,0.5,{t:t+i,fly:i%2,flip:i%2});if(t<ST[66])s+=`<g transform="translate(960,560)"><rect x="-140" y="-100" width="280" height="200" rx="20" fill="#fff" stroke="${K}" stroke-width="7"/>${lbl('2016',0,20,80,'#1d1a16')}</g>`;
  s+=pillSeq(t,[[65,'2016: ÜLKELER ARASI SATIŞ YASAK',null,{bg:'#b8f08a'}],[66,'ORMAN BEKÇİLERİ ÇALIŞIYOR'],[67,'KURTARILANLAR ORMANA DÖNÜYOR',null,{bg:'#fff'}]]);return s;}
// 68-76 özet
function pEnd(t){let s=rainforestL(t);
  if(t<ST[70]){s+=PR(1500,560,0.9,{t});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[68],{col:'#fff'});
    [['AĞAÇ KOVUĞUNDA DOĞUM',Wf(68,'kovu')],['SÜRÜ İLE YAŞAM',Wf(68,'sürü')],['KIRMIZI KUYRUK',Wf(69,'kuyruğ')],['GÜÇLÜ GAGA',Wf(69,'gaga')],['ÇOK AKILLI',Wf(69,'akıllı')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*140,t,tt,{bg:['#fff','#b8f08a','#ff7a59','#ffd23f','#7ee0ff'][i],size:40}));return s;}
  if(t<ST[75]){s+=PR(1400,560,1,{t});s+=chapter('NE YAPABİLİRİZ?',t,ST[70],'#b8f08a');s+=pill('PAPAĞAN OYUNCAK DEĞİL',600,300,t,ST[71]+0.2,{bg:'#fff',size:42})+(t>=ST[72]?pill('EN GÜZELİ: ORMANDA, AİLESİYLE',600,440,t,ST[72]+0.2,{bg:'#b8f08a',size:40}):'')+(t>=ST[73]?pill('ORMANLARI SEV, ANLAT!',600,580,t,ST[73]+0.2,{bg:'#ffd23f',size:42}):'');return s;}
  if(t<ST[76]){s=treeOut(t)+PR(lerp(960,1500,ph(t,ST[75],E(75))),lerp(520,300,ph(t,ST[75],E(75))),0.9,{t,fly:1});return s;}
  s+=PR(960,600,1.5,{t,mouth:1})+conf(t)+bigText('PAPAĞAN!',960,200,160,t,ST[76]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,pEgg],[ST[12]-0.3,pBaby],[ST[29]-0.3,pDay],[ST[39]-0.3,pAlex],[ST[51]-0.3,pLife],[ST[61]-0.3,pTrade],[ST[68]-0.3,pEnd]],'PAPAĞAN');
