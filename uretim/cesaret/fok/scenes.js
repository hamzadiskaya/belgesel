setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
const M=(x,y,s,o={})=>monk(x,y+Math.sin((o.t||0)*1.2)*6,s,o);
// 0-13 mağara, doğum, fırtına
function fCave(t){let s;
  if(t<ST[3]&&t>=ST[2]){s=aegeanL(t)+`<g transform="translate(1500,520)"><path d="M-160,0 Q-150,-160 0,-170 Q150,-160 160,0Z" fill="#1a1410" stroke="${K}" stroke-width="7"/></g>`;s+=pill('TÜRKİYE KIYILARI • GİZLİ MAĞARA',960,170,t,ST[2]+0.2,{bg:'#7ee0ff',size:46});return s;}
  s=caveL(t,{storm:t>=ST[9]&&t<ST[13]});const st=t>=ST[9]&&t<ST[13];if(st&&Math.sin(t*3)>0.9)s+=`<rect width="${VW}" height="${VH}" fill="#fff" opacity=".25"/>`;
  s+=M(720,800,1.4,{t});if(t>=ST[4])s+=M(1250,840,0.8,{t,pup:1,mouth:1});if(t>=ST[7]&&t<ST[8])s+=`<ellipse cx="820" cy="820" rx="140" ry="30" fill="none" stroke="#ffd23f" stroke-width="7"/>`;
  if(t<ST[1])s+=bigText('AKDENİZ FOKU',960,250,140,t,0.5,{col:'#ffd23f',until:E(0)+0.3})+bigText('mağarada doğan nadir deniz yolcusu',960,350,54,t,1.1,{col:'#fff',until:E(0)+0.3});
  else s+=pillSeq(t,[[1,'GİZLİ BİR MAĞARADA DOĞUM'],[3,'İÇERİSİ SERİN, LOŞ'],[4,'KURU TAŞIN ÜSTÜNDE',null,{bg:'#fff'}],[5,'1 GÜNLÜK: ~1 METRE'],[6,'KOYU TÜY, KARINDA BEYAZ LEKE'],[7,'LEKE: KİMLİK KARTI!',null,{bg:'#ffd23f'}],[8,'TÜRKİYE\'DE ~120 FOK',null,{bg:'#ff7a59',col:'#fff'}],[9,'GÜRÜLTÜ! FIRTINA',null,{bg:'#fff'}],[10,'ANNENİN YANINA'],[11,'DALGALAR MAĞARAYA GİREBİLİR',null,{bg:'#ff7a59',col:'#fff'}],[12,'SABAHA KADAR ANNEYE SOKUL']]);return s;}
// 13-20 ilk yüzme, vücut
function fSwim(t){let s;if(t<ST[17]){s=caveL(t);s+=chapter('İLK YÜZME',t,ST[14],'#7ee0ff');const k=EZ(ph(t,ST[15],ST[15]+2));s+=M(lerp(1200,1650,k),lerp(800,900,k),0.5,{t,pup:1,swim:t>=ST[15]});s+=M(1600,940,0.8,{t,swim:1});
    s+=pillSeq(t,[[13,'SABAH: MAVİ IŞIK'],[14,'2 HAFTALIK: BÜYÜK GÜN'],[15,'İLK KEZ SUDA! SOĞUK, TUZLU',null,{bg:'#7ee0ff'}],[16,'ANNENDEN ÖĞREN',null,{bg:'#b8f08a'}]]);return s;}
  s=oceanL(t);s+=M(960,560,1.6,{t,swim:1});if(t>=ST[18])s+=`<circle cx="550" cy="560" r="160" fill="none" stroke="#ffd23f" stroke-width="7"/>`;if(t>=ST[19]&&t<ST[20])s+=`<circle cx="1340" cy="560" r="110" fill="none" stroke="#ffd23f" stroke-width="7"/>`;
  s+=pillSeq(t,[[17,'SUDA BİR OK GİBİ!'],[18,'ARKA YÜZGEÇ: KUYRUK GİBİ',null,{bg:'#fff'}],[19,'UZUN BIYIKLAR: SU TİTREŞİMİ',null,{bg:'#ffd23f'}],[20,'KOCA SİYAH GÖZLER']]);return s;}
// 21-26 bir gün
function fDay(t){const ph_=t<ST[23]?0:t<ST[24]?1:t<ST[25]?2:t<ST[26]?3:4;let s=caveL(t);s+=`<rect width="${VW}" height="${VH}" fill="${['#ffb88a','#ffffff','#ffffff','#a070c0','#0a1030'][ph_]}" opacity="${[0.15,0.08,0,0.2,0.35][ph_]}"/>`;s+=chapter('BİR GÜN',t,ST[21],'#ffd23f');
  if(ph_!=2)s+=M(720,800,1.4,{t});s+=M(1250,840,0.85,{t,pup:1});if(ph_==4)s+=lbl('Z z z',1150,650,56);
  s+=pillSeq(t,[[21,'SABAHTAN GECEYE'],[22,'ŞAFAK: PEMBE DALGALAR',null,{bg:'#ff9fb3'}],[23,'ÖĞLE: GÜNEŞ İÇERİDE'],[24,'ANNE AVDA, SEN BEKLE',null,{bg:'#fff'}],[25,'AKŞAM: MOR DENİZ',null,{bg:'#c9a0ff'}],[26,'GECE: SÜT VE UYKU']]);return s;}
// 27-38 dalış, av, ağ
function fHunt(t){let s=oceanL(t,{deep:t>=ST[29]&&t<ST[32]});s+=chapter('DENİZ ALTI',t,ST[27],'#7ee0ff');
  if(t<ST[32]){const d=t<ST[29]?0:EZ(ph(t,ST[29],E(31)));s+=M(700,lerp(400,700,d),0.8,{t,swim:1,rot:d*20})+M(1000,lerp(450,740,d),0.5,{t,pup:1,swim:1,rot:d*20});if(t>=ST[30]&&t<ST[31])s+=`<path d="M1700,200 L1700,950" stroke="#fff" stroke-width="6"/>`+lbl('~250 M',1700,1000,52);
    s+=pillSeq(t,[[27,'3 AYLIK: GÜÇLENDİN'],[28,'İLK KEZ DENİZ ALTI'],[29,'DAL! KULAKLAR UĞULDUYOR'],[30,'YETİŞKİN: ~250 METRE DERİN!',null,{bg:'#7ee0ff'}],[31,'HER GÜN BİRAZ DAHA']]);return s;}
  if(t<ST[37]){s+=rock(1300,1000,0.8);s+=octo(1350,860,0.5,t);s+=M(lerp(500,1100,ph(t,ST[33],E(33))),700,0.8,{t,swim:1});if(t>=ST[34]&&t<ST[35])s+=lbl('3 KG / GÜN',500,400,60,'#ffd23f');
    s+=pillSeq(t,[[32,'AV DERSİ: AHTAPOT'],[33,'YAVAŞÇA YAKLAŞ...'],[34,'GÜNDE 3 KİLOYA KADAR!',null,{bg:'#fff'}],[35,'4 AYLIK: SÜT BİTTİ'],[36,'TEK BAŞINA, BİRAZ HÜZÜNLÜ']]);return s;}
  s+=`<g opacity=".8">${Array.from({length:14},(_,i)=>`<path d="M${1000+i*60},150 L${1000+i*60},950" stroke="#ddd" stroke-width="3"/><path d="M1000,${150+i*60} L1780,${150+i*60}" stroke="#ddd" stroke-width="3"/>`).join('')}</g>`+M(600,600,0.8,{t,swim:1})+xm(1400,550,t,ST[37]+0.6,1);
  s+=pillSeq(t,[[37,'TEHLİKE: BALIKÇI AĞLARI!',null,{bg:'#ff7a59',col:'#fff'}],[38,'GENÇ FOKLAR İÇİN ÇOK RİSKLİ']]);return s;}
// 39-44 genç fok, mağaralar
function fYoung(t){let s;if(t<ST[42]){s=oceanL(t,{deep:1});for(let i=0;i<20;i++)s+=`<circle cx="${rnd(i)*VW}" cy="${rnd(i+5)*400}" r="2" fill="#fff"/>`;s+=M(800,560,1,{t,swim:1});if(t>=ST[40]&&t<ST[41])s+=`<g transform="translate(1250,600)"><ellipse rx="50" ry="20" fill="#c0d8e8" stroke="${K}" stroke-width="4"/></g>`;if(t>=ST[41])s=oceanL(t,{surf:1})+M(960,470,1,{t,rot:180,mouth:1});
    s+=pillSeq(t,[[39,'1 YAŞINDA: DENİZİ TANIYORSUN'],[40,'GECE AVI',null,{bg:'#c9a0ff'}],[41,'SIRTÜSTÜ DİNLEN',null,{bg:'#b8f08a'}]]);return s;}
  if(t<ST[43]){s=caveL(t);s+=M(700,760,0.8,{t})+M(1050,780,0.7,{t,col:'#5a524a'});s+=pill('BAŞKA FOKLAR DA VAR',960,170,t,ST[42]+0.2,{bg:'#fff',size:46});return s;}
  s=aegeanL(t);s+=`<path d="M0,620 L1920,620 L1920,${VH} L0,${VH}Z" fill="#ecd29a"/>`;if(t<ST[44]){for(let i=0;i<4;i++)s+=`<g transform="translate(${300+i*400},700)"><rect x="-80" y="-30" width="160" height="30" fill="#ff7a59"/><path d="M0,-30 L0,-160 M-90,-160 Q0,-230 90,-160Z" fill="#ff9fb3" stroke="${K}" stroke-width="5"/></g>`;s+=xm(960,500,t,ST[43]+1,1);}else s=caveL(t)+M(760,800,1.3,{t})+tickL(1400,400,t,ST[44]+0.5);
  s+=pillSeq(t,[[43,'ESKİDEN KUMSALDA, ŞİMDİ İNSAN VAR',null,{bg:'#fff',size:42}],[44,'MAĞARALAR ÇOK ÖNEMLİ!',null,{bg:'#b8f08a'}]]);return s;}
function tickL(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><circle r="80" fill="#7ac74f" stroke="${K}" stroke-width="7"/><path d="M-40,0 l28,30 l52,-60" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
// 45-53 şaşırtıcı gerçekler
function fFacts(t){let s=caveL(t);s+=chapter('6 ŞAŞIRTICI GERÇEK',t,ST[45],'#ffd23f');
  const n=t<ST[47]?1:t<ST[48]?2:t<ST[49]?3:t<ST[50]?4:t<ST[51]?5:6;s+=lbl(`${n}`,200,400,160,'#ffd23f');
  if(n<=2){s+=M(720,800,1.4,{t});if(n==2)s+=M(1300,780,0.8,{t,col:'#4a4440'});}else if(n==3)s+=M(720,800,1.4,{t})+M(1250,840,0.8,{t,pup:1});else if(n==4)s+=M(760,800,1.4,{t});else if(n==5)s+=M(760,800,1.3,{t})+M(1280,840,0.8,{t,pup:1});
  else{s+=`<rect x="700" y="700" width="520" height="50" fill="#c9b8a0" stroke="${K}" stroke-width="6"/>`;if(t>=ST[53])s+=M(960,660,0.7,{t,col:'#5a524a'});}
  s+=pillSeq(t,[[45,'1: ~2,5 METRE BOY'],[46,'ORTALAMA 300 KİLO!',null,{bg:'#fff'}],[47,'2: DİŞİ VE ERKEK LEKESİ FARKLI'],[48,'3: ~4 YAŞINDA ANNE'],[49,'4: 20-25 YIL YAŞAR'],[50,'5: GİZLİ MAĞARADA DOĞUM'],[51,'6: YAPAY DOĞUM PLATFORMU!',null,{bg:'#b8f08a'}],[52,'2019\'DA TAMAMLANDI'],[53,'BİR FOK PLATFORMA ÇIKTI!',null,{bg:'#ffd23f'}]]);return s;}
// 54-62 koruma
function fProtect(t){let s=aegeanL(t);s+=chapter('KORUMA',t,ST[54],'#b8f08a');
  if(t<ST[57]){s+=M(960,760,0.8,{t,swim:1});if(t>=ST[55])s+=`<g transform="translate(1450,380)"><rect x="-150" y="-110" width="300" height="220" rx="20" fill="#fff" stroke="${K}" stroke-width="7"/>${lbl('1977',0,20,80,'#1d1a16')}</g>`+lbl('AV YASAK',1450,560,48);
    s+=pillSeq(t,[[54,'NEDEN AZ KALDI? AVLANDILAR',null,{bg:'#ff7a59',col:'#fff'}],[55,'TÜRKİYE: 1977\'DEN BERİ AV YASAK',null,{bg:'#b8f08a',size:42}],[56,'AĞ, KİR, YAPI, GÜRÜLTÜ']]);return s;}
  if(t<ST[59]){s+=`<g transform="translate(${lerp(1900,1200,ph(t,ST[57],E(57)))},520)"><path d="M-160,0 L160,0 L130,60 L-130,60Z" fill="#fff" stroke="${K}" stroke-width="6"/></g>`+`<g transform="translate(600,520)"><path d="M-160,0 Q-150,-160 0,-170 Q150,-160 160,0Z" fill="#1a1410" stroke="${K}" stroke-width="7"/></g>`;if(t>=ST[58])s+=xm(1200,450,t,ST[58]+0.3,0.8);
    s+=pillSeq(t,[[57,'TEKNE GİRERSE ANNE KORKAR',null,{bg:'#ff7a59',col:'#fff'}],[58,'MAĞARA YAKININDA KURALLAR VAR']]);return s;}
  s=caveL(t)+M(760,800,1.3,{t})+M(1280,840,0.8,{t,pup:1});s+=`<g transform="translate(400,350)"><rect x="-80" y="-60" width="160" height="120" rx="20" fill="#333" stroke="${K}" stroke-width="6"/><circle r="40" fill="#555" stroke="#7ee0ff" stroke-width="6"/><circle cx="60" cy="-40" r="10" fill="${Math.sin(t*4)>0?'#ff3b3b':'#600'}"/></g>`;
  s+=pillSeq(t,[[59,'GİZLİ KAMERALAR İZLİYOR'],[60,'GÖKOVA: YENİ DOĞMUŞ YAVRU!',null,{bg:'#ffd23f'}],[61,'DÜNYADA 1.000\'DEN AZ',null,{bg:'#ff7a59',col:'#fff'}],[62,'2023: DURUM BİRAZ İYİLEŞTİ',null,{bg:'#b8f08a'}]]);return s;}
// 63-66 döngü
function fCycle(t){let s=caveL(t);s+=chapter('20 YAŞINDA',t,ST[63],'#fff');s+=M(800,760,1.05,{t});if(t>=ST[65])s+=M(1280,840,0.8,{t,pup:1,mouth:1});s+=pillSeq(t,[[63,'20 YAŞ: ~2,5 METRE'],[64,'SEN DE ANNE YA DA BABA'],[65,'YENİ BİR YAVRU DOĞDU',null,{bg:'#ff9fb3'}],[66,'HİKÂYE YENİDEN BAŞLIYOR']]);return s;}
// 67-75 özet
function fEnd(t){let s=aegeanL(t);
  if(t<ST[70]){s+=M(1500,760,0.7,{t,swim:1});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[67],{col:'#fff'});
    [['GİZLİ MAĞARA',Wf(68,'mağara')],['ANNEDEN YÜZME',Wf(68,'Annesi')],['AHTAPOT AVI',Wf(68,'ahtapot')],['~120 FOK',Wf(69,'az')],['KORUYANLAR VAR',Wf(69,'koru')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*140,t,tt,{bg:['#fff','#7ee0ff','#ff9fb3','#ffd23f','#b8f08a'][i],size:40}));return s;}
  if(t<ST[73]){s+=M(1400,760,0.8,{t,swim:1});s+=chapter('NE YAPABİLİRİZ?',t,ST[70],'#b8f08a');s+=pill('DENİZİ TEMİZ TUT',600,320,t,ST[70]+0.2,{bg:'#b8f08a',size:44})+(t>=ST[71]?pill('UZAKTAN SEYRET, SAKİN OL',600,460,t,ST[71]+0.2,{bg:'#fff',size:42}):'')+(t>=ST[72]?pill('FOKLARI ANLAT!',600,600,t,ST[72]+0.2,{bg:'#ffd23f',size:44}):'');return s;}
  if(t<ST[75]){s=caveL(t)+`<rect x="1500" y="820" width="420" height="260" fill="#7ee0ff" opacity="${0.3+0.2*Math.sin(t*2)}"/>`+M(1100,800,0.6,{t,pup:1});return s;}
  s=caveL(t)+M(800,760,0.9,{t,mouth:1})+M(1250,840,0.8,{t,pup:1,mouth:1})+conf(t)+bigText('FOK!',960,220,180,t,ST[75]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,fCave],[ST[13]-0.3,fSwim],[ST[21]-0.3,fDay],[ST[27]-0.3,fHunt],[ST[39]-0.3,fYoung],[ST[45]-0.3,fFacts],[ST[54]-0.3,fProtect],[ST[63]-0.3,fCycle],[ST[67]-0.3,fEnd]],'FOK');
