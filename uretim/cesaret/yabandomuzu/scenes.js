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
const B=boar;
function nest(x,y,s,k=1){let g=`<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="${320*k}" ry="${70*k}" fill="#8a6a3a" stroke="${K}" stroke-width="6"/>`;for(let i=0;i<14*k;i++)g+=`<path d="M${-300*k+i*44},${-10} l${30},${-60-(i%3)*20}" stroke="#6a4a2a" stroke-width="10" stroke-linecap="round"/>`;return g+'</g>';}
function piglets(t,x,y,n,sc,o={}){let s='';for(let i=0;i<n;i++)s+=B(x+i*110*sc*2,y+(i%2)*14,sc,Object.assign({t:t+i*0.7,piglet:1},o));return s;}
// 0-11 yuva, doğum
function ydBorn(t){let s;
  if(t<ST[1]){s=forestB(t);const k=EZ(t/(ST[1]-0.2));s+=B(lerp(-400,900,k),880,1,{t,run:k<0.95});s+=piglets(t,lerp(-900,300,k),920,4,0.45,{run:k<0.95});s+=bigText('YABAN DOMUZU',960,450,120,t,0.6,{col:'#fff',until:E(0)+0.3});return s;}
  s=forestB(t,{night:t<ST[4]});const nk=t<ST[2]?0:cl((t-ST[2])/5);
  if(nk>0)s+=nest(960,900,1,Math.max(0.2,nk));
  if(t<ST[4])s+=B(t<ST[2]?wX(t,ST[1],60,500,1200):1300,860,1,{t,dig:t>=ST[2],walk:t<ST[2]});
  else{s+=B(1100,860,1.1,{t:t*0.4,sleep:0});if(t>=ST[4]+1.5)s+=piglets(t,280,920,t>=ST[9]?5:1,0.45,{walk:t>=ST[11]});}
  if(t>=ST[7]&&t<ST[9])s+=`<g transform="translate(400,500)"><circle r="120" fill="#3a9a3a" stroke="${K}" stroke-width="7"/>${[0,1,2,3].map(i=>`<path d="M${-90+i*60},-80 Q${-80+i*60},0 ${-90+i*60},80" stroke="#1e5a1e" stroke-width="12" fill="none"/>`).join('')}</g>`+lbl('KARPUZ!',400,680,52,'#fff');
  if(t>=ST[8]&&t<ST[9])s+=`<rect width="${VW}" height="${VH}" fill="#000" opacity=".2"/>`+lbl('GÖLGE + IŞIK = SAKLAN',1300,500,48,'#ffd23f');
  s+=pillSeq(t,[[1,'ANNE BÜTÜN GECE ÇALIŞIYOR',null,{bg:'#fff'}],[2,'KAZ, DAL TOPLA',null,{bg:'#ffd23f'}],[3,'DALDAN BİR YUVA!',null,{bg:'#b8f08a'}],[4,'ÜÇ AY, ÜÇ HAFTA, ÜÇ GÜN',null,{bg:'#fff'}],[5,'DOĞDUN! ~1 KİLO',null,{bg:'#ff9fb3'}],[6,'ÇİZGİLİ TÜYLER'],[7,'KARPUZ DESENİ!',null,{bg:'#b8f08a'}],[8,'ORMANDA GİZLENME'],[9,'4-6 KARDEŞ',null,{bg:'#fff'}],[10,'SÜT ZAMANI'],[11,'HERKESİN KENDİ YERİ',null,{bg:'#ffd23f'}]]);return s;}
// 12-21 burun, sürü, sesler
function ydHerd(t){let s=forestB(t);
  if(t<ST[16]){if(t<ST[14]){s+=piglets(t,500,880,3,0.6,{walk:t<ST[13],sniff:t>=ST[13]});s+=B(1400,860,1,{t,sniff:1});if(t<ST[13])s+=lbl('HOP HOP!',600,640,56,'#ffd23f');}
    else{s+=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/><g transform="translate(800,560)">${B(0,0,2.4,{t:t*0.5,sniff:1})}</g>`;if(t>=ST[15])s+=`<path d="M0,960 L${VW},960" stroke="#8a6a40" stroke-width="12"/>`+[0,1,2].map(i=>`<circle cx="${1300+i*140}" cy="${1010}" r="16" fill="#d8a060"/>`).join('')+lbl('TOPRAK ALTINDAKİNİ KOKLA',1450,900,40,'#1d1a16');}
    return s+chapter('SÜPER BURUN',t,ST[12],'#ffd23f')+pillSeq(t,[[12,'1 HAFTA: OYUN!',null,{bg:'#b8f08a'}],[13,'BURUN YERE!'],[14,'YASSI, GÜÇLÜ BURUN',null,{bg:'#fff'}],[15,'GÖZ ZAYIF, BURUN SÜPER',null,{bg:'#ffd23f'}]]);}
  const x0=wX(t,ST[16],70,0,500);for(let i=0;i<4;i++)s+=B(300+x0+i*330,860+(i%2)*30,0.85,{t:t+i,walk:1});s+=piglets(t,350+x0,960,5,0.35,{walk:1});
  if(t>=ST[20])s+=lbl('HIM HIM!',600,560,56,'#fff')+lbl('GIT GIT!',1300,540,56,'#ffd23f');if(t>=ST[21])s+=lbl('TEHLİKE: HIRRR!',960,420,52,'#ff7a59');
  return s+chapter('SÜRÜ',t,ST[16],'#b8f08a')+pillSeq(t,[[16,'2 HAFTA: YUVADAN ÇIK',null,{bg:'#fff'}],[17,'KOCA BİR AİLE!',null,{bg:'#ff9fb3'}],[18,'DİŞİLER VE YAVRULAR'],[19,'HEP BİRLİKTE',null,{bg:'#b8f08a'}],[20,'HOMURTU DİLİ',null,{bg:'#fff'}],[21,'HER SESİN ANLAMI VAR']]);}
// 22-26 ilk otlar, çizgiler gidiyor
function ydGrow(t){let s=forestB(t,{fall:t>=ST[24]});
  if(t<ST[24]){s+=B(1200,860,1,{t,dig:t>=ST[23]})+B(700,900,0.55,{t,piglet:1,sniff:1});if(t>=ST[23])s+=`<path d="M1460,930 q30,40 10,80 M1470,960 q-20,30 -40,40" stroke="#c89a5a" stroke-width="10" fill="none"/>`+lbl('KÖK!',1480,840,48,'#fff');return s+pillSeq(t,[[22,'1 AY: İLK OTLAR',null,{bg:'#b8f08a'}],[23,'KÖK DE YENİR! MMM',null,{bg:'#fff'}]]);}
  s+=`<ellipse cx="960" cy="980" rx="500" ry="70" fill="#5a9ad8" stroke="${K}" stroke-width="5"/>`;const f=cl((t-ST[24])/5);s+=B(960,880,0.9,{t:t*0.5,piglet:f<0.95,fade:f});s+=`<g transform="translate(960,1000) scale(1,-0.4)" opacity=".5">${B(0,0,0.9,{t:t*0.5,piglet:f<0.95,fade:f})}</g>`;if(t>=ST[25])s+=lbl('ÇİZGİLER GİTTİ!',960,560,64,'#fff');
  return s+pillSeq(t,[[24,'BİRKAÇ AY: ÇİZGİLER SOLUYOR',null,{bg:'#ffd23f',size:42}],[25,'DÜZ, KOYU KAHVE TÜYLER',null,{bg:'#fff'}],[26,'HÂLÂ ANNEYLE',null,{bg:'#ff9fb3'}]]);}
// 27-35 gece, palamut, eşeleme
function ydNight(t){let s;
  if(t<ST[31]){const night=t>=ST[28];s=forestB(t,{night});if(!night)s+=B(700,900,1,{t,sleep:1})+B(1200,910,1,{t,sleep:1})+lbl('Zzz',960,700,60,'#7ee0ff');else{const x0=wX(t,ST[29],80,0,600);for(let i=0;i<4;i++)s+=B(200+x0+i*300,880,0.8,{t:t+i,walk:1,sniff:1});}
    if(t>=ST[30])['OT','KÖK','MEYVE','SOLUCAN','MANTAR'].forEach((x,i)=>s+=pill(x,400+i*280,420,t,ST[30]+0.3+i*0.3,{bg:'#fff',size:38}));
    return s+chapter('GECE HAYATI',t,ST[27],'#7ee0ff')+pillSeq(t,[[27,'GÜNDÜZ UYKU',null,{bg:'#fff'}],[28,'GÜN BATIYOR: UYAN!',null,{bg:'#ffc89a'}],[29,'BURUNLAR YERDE'],[30,'HEMEN HER ŞEYİ YER!',null,{bg:'#b8f08a'}]]);}
  s=forestB(t,{fall:1});
  if(t<ST[33]){s+=`<path d="M1500,1080 L1500,300" stroke="#5a3a20" stroke-width="80"/><ellipse cx="1500" cy="260" rx="380" ry="200" fill="#a8902a" stroke="${K}" stroke-width="6"/>`;for(let i=0;i<14;i++)s+=acorn(400+i*80+rnd(i)*30,960+rnd(i+1)*60,1.1);s+=B(800,880,1,{t,sniff:1,dig:t>=ST[32]});if(t>=ST[32])s+=lbl('KITIR KITIR!',800,620,56,'#ffd23f');}
  else{s+=B(900,880,1.1,{t,dig:1});if(t>=ST[34])s+=`<g transform="translate(1300,1000)"><path d="M-40,0 Q0,-20 40,0 Q60,20 30,10" stroke="#d87a8a" stroke-width="14" fill="none" stroke-linecap="round"/></g>`+lbl('BULDUM!',1300,900,52,'#fff');if(t>=ST[35])['KÜREK','TIRMIK','SÜPER BURUN'].forEach((x,i)=>s+=pill(x,500+i*450,420,t,ST[35]+0.3+i*0.4,{bg:['#ffd23f','#b8f08a','#ff9fb3'][i],size:42}));}
  return s+chapter('PALAMUT ZAMANI',t,ST[31],'#ffc89a')+pillSeq(t,[[31,'SONBAHAR: PALAMUT!',null,{bg:'#ffd23f'}],[32,'KIŞA HAZIRLAN'],[33,'BURUNLA KAZ!',null,{bg:'#fff'}],[34,'SOLUCAN, KÖK, MANTAR'],[35,'BUNUN ADI: EŞELEMEK',null,{bg:'#b8f08a'}]]);}
// 36-41 çamur
function ydMud(t){let s=forestB(t)+`<circle cx="1650" cy="160" r="90" fill="#ffd23f"/>`;s+=`<ellipse cx="960" cy="960" rx="560" ry="90" fill="#7a5a3a" stroke="${K}" stroke-width="5"/>`;
  if(t<ST[38])s+=B(lerp(400,700,cl((t-ST[36])/4)),860,1,{t,walk:1})+lbl('PUF! SICAK!',600,600,56,'#ff7a59');
  else if(t<ST[41]){s+=B(960,920,1.1,{t,wallow:1});for(let i=0;i<8;i++){const u=(t*1.5+i/8)%1;s+=`<circle cx="${960+(i-4)*60}" cy="${900-Math.sin(u*Math.PI)*160}" r="12" fill="#7a5a3a" opacity="${1-u}"/>`;}if(t<ST[39])s+=lbl('ŞAP ŞAP ŞAP!',960,600,64,'#ffd23f');if(t>=ST[40])s+=[0,1,2].map(i=>`<g transform="translate(${700+i*260},${560+Math.sin(t*5+i)*30})"><circle r="8" fill="#222"/><path d="M-10,-6 q-10,-14 0,-14 M10,-6 q10,-14 0,-14" stroke="#888" stroke-width="3" fill="none"/></g>`).join('')+xm(960,560,t,ST[40]+1.5,0.6);}
  else{s+=`<rect x="1260" y="560" width="90" height="420" fill="#6a4a2a" stroke="${K}" stroke-width="5"/>`+B(1100,880,1,{t:t*0.5,flip:1});s+=`<g transform="translate(${1250+Math.sin(t*6)*14},740)"><path d="M0,0 l40,10" stroke="#7a5a3a" stroke-width="12"/></g>`+lbl('KAŞI KAŞI!',1300,480,52,'#fff');}
  return s+chapter('ÇAMUR BANYOSU',t,ST[36],'#ffc89a')+pillSeq(t,[[36,'HAVA ÇOK SICAK!',null,{bg:'#ff7a59',col:'#fff'}],[37,'ÇOK TERLEMEZ → ÇAMUR!'],[38,'HOP! ÇAMURA DAL',null,{bg:'#ffd23f'}],[39,'ÇAMUR = SERİNLİK',null,{bg:'#7ee0ff'}],[40,'BÖCEKLER UZAK DURUR',null,{bg:'#fff'}],[41,'AĞACA SÜRT',null,{bg:'#b8f08a'}]]);}
// 42-46 yüzme, koşu
function ydSwim(t){let s=forestB(t)+`<path d="M0,820 Q960,780 ${VW},820 L${VW},1000 Q960,960 0,1000Z" fill="#4a8ab0"/>`;
  if(t<ST[46]){const k=cl((t-ST[43])/8);for(let i=0;i<3;i++)s+=B(lerp(200,1500,k)+i*-260,880+(i%2)*20,0.7,{t:t+i,swim:t>=ST[43]});if(t>=ST[44])s+=lbl('ÇAP ÇAP!',960,600,60,'#fff');if(t>=ST[45])s+=lbl('KİLOMETRELERCE!',960,400,64,'#7ee0ff');
    return s+chapter('YÜZÜCÜ',t,ST[42],'#7ee0ff')+pillSeq(t,[[42,'BİR SIR: HARİKA YÜZÜCÜ!',null,{bg:'#7ee0ff'}],[43,'DERİN NEHİR...',null,{bg:'#fff'}],[44,'BURUN SUYUN ÜSTÜNDE'],[45,'KİLOMETRELERCE YÜZER',null,{bg:'#b8f08a'}]]);}
  s=forestB(t);s+=B(wX(t,ST[46],600,-200,2200),880,1,{t,run:1});s+=`<path d="M200,1020 L1720,1020" stroke="#ffd23f" stroke-width="8" stroke-dasharray="30 20"/>`;
  return s+pillSeq(t,[[46,'SAATTE 40 KM!',null,{bg:'#ffd23f'}]]);}
// 47-54 büyüme, dişler
function ydAdult(t){let s=forestB(t);
  if(t<ST[51]){s+=B(800,880,0.8,{t,walk:0});if(t>=ST[48]){const k=cl((t-ST[48])/5);s+=B(lerp(1300,2200,k),880,0.75,{t,walk:1})+B(lerp(1500,2400,k),890,0.7,{t:t+1,walk:1});}if(t>=ST[47]&&t<ST[48])s+=`<g transform="translate(1100,1000)"><path d="M0,0 L0,-150" stroke="#ffd23f" stroke-width="8"/><path d="M-20,-150 L20,-150 M-20,0 L20,0" stroke="#ffd23f" stroke-width="8"/></g>`+lbl('YARIM METRE+',1250,780,48,'#ffd23f');
    return s+chapter('BÜYÜYORSUN',t,ST[47],'#ffd23f')+pillSeq(t,[[47,'1 YAŞ: NE YAVRU NE BÜYÜK',null,{bg:'#fff'}],[48,'BAZI GENÇLER AYRILIYOR'],[49,'GENÇ ERKEKLER KENDİ YOLUNA',null,{bg:'#7ee0ff',size:42}],[50,'ERKEKLER ÇOĞU ZAMAN YALNIZ']]);}
  if(t<ST[53]){s+=B(800,860,1.4,{t:t*0.5,male:1});if(t>=ST[52])s+=`<g transform="translate(1500,900)"><rect x="-110" y="-320" width="220" height="320" rx="16" fill="#e8f0f4" stroke="${K}" stroke-width="7"/><path d="M-110,-200 L110,-200" stroke="${K}" stroke-width="5"/><path d="M80,-260 L80,-220 M80,-160 L80,-100" stroke="${K}" stroke-width="8"/></g>`+lbl('200 KİLO!',1500,500,56,'#ff7a59');
    return s+pillSeq(t,[[51,'3 YAŞ: KOSKOCA!',null,{bg:'#ffd23f'}],[52,'BUZDOLABINDAN AĞIR!',null,{bg:'#fff'}]]);}
  s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;s+=`<g transform="translate(760,600)">${B(0,0,2.4,{t:t*0.4,male:1})}</g>`+`<circle cx="${760+(120+86)*2.4}" cy="${600-20*2.4}" r="${70+Math.sin(t*4)*8}" fill="none" stroke="#ff7a59" stroke-width="8"/>`;if(t>=ST[54])s+=lbl('HAYAT BOYU UZAR',1500,880,52,'#1d1a16');
  return s+pillSeq(t,[[53,'DİŞLER!',null,{bg:'#ff7a59',col:'#fff'}],[54,'KORUNMAK İÇİN',null,{bg:'#fff'}]]);}
// 55-59 tehlike
function ydDanger(t){let s=forestB(t,{night:t>=ST[56]});const ring=t>=ST[58]&&t<ST[59];
  if(t<ST[56])s+=B(900,880,1,{t,walk:1})+piglets(t,400,940,3,0.4,{walk:1})+`<g transform="translate(1650,720)" opacity=".85">${[0,1].map(i=>`<circle cx="${i*40}" cy="0" r="12" fill="#ffd23f"/>`).join('')}</g>`+lbl('KURT, VAŞAK',1650,640,44,'#fff');
  else{const tense=t>=ST[57];for(let i=0;i<4;i++){const a=i*Math.PI/2+(ring?0:0);s+=B(ring?960+Math.cos(a)*300:500+i*280,ring?900+Math.sin(a)*60:880,0.8,{t:t+i,walk:!tense,flip:ring&&Math.cos(a)<0,male:i==0});}s+=piglets(t,tense?870:300,ring?905:960,3,0.35,{});if(t<ST[57])s+=lbl('ÇIT!',1600,500,64,'#ffd23f');else if(t<ST[59])s+=lbl('HIRRR!',960,560,72,'#ff7a59');if(t>=ST[59])s+=okm(1600,400,t,ST[59]+0.3);}
  return s+chapter('TEHLİKE',t,ST[55],'#ff7a59')+pillSeq(t,[[55,'KURT, VAŞAK: YAVRULARA DİKKAT',null,{bg:'#ff7a59',col:'#fff',size:42}],[56,'ÇIT! ANNE DURUYOR',null,{bg:'#fff'}],[57,'HIRRR! YAVRULAR ARKAYA',null,{bg:'#ffd23f'}],[58,'BÜYÜKLER ÇEMBER YAPAR!',null,{bg:'#b8f08a'}],[59,'TEHLİKE GEÇTİ',null,{bg:'#fff'}]]);}
// 60-63 sırlar
function ydSecret(t){let s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;s+=B(1450,720,1.2,{t,sniff:1,walk:0});
  [['SÜPER BURUN',Wf(60,'burnu')],['ÇOK AKILLI',Wf(61,'zekidir')],['KULAK + BURUN',Wf(62,'kulakların')],['EVCİL DOMUZUN ATASI',Wf(63,'evcil')]].forEach(([x,tt],i)=>s+=pill(x,560,320+i*150,t,tt,{bg:['#ffd23f','#7ee0ff','#ff9fb3','#b8f08a'][i],size:46}));
  return s+chapter('SIRLAR',t,ST[60],'#c88aff');}
// 64-72 Türkiye, bahçıvan, tehditler
function ydForest(t){let s;
  if(t<ST[69]){s=forestB(t);if(t<ST[65]){s+=`<g transform="translate(960,560)"><path d="M-420,-60 Q-200,-140 0,-120 Q260,-150 440,-40 Q420,60 200,80 Q-100,100 -420,60Z" fill="#b8d870" stroke="${K}" stroke-width="7"/></g>`+lbl('TÜRKİYE ORMANLARI',960,820,52,'#fff');for(let i=0;i<6;i++)s+=`<circle cx="${640+i*120}" cy="${540+Math.sin(i)*40}" r="${14*pop(t,ST[64]+0.3+i*0.2,0.3)}" fill="#5a4636"/>`;}
    else{s+=B(wX(t,ST[65],60,300,1300),880,1,{t,dig:t<ST[67],walk:t>=ST[67]});if(t>=ST[66])for(let i=0;i<5;i++){const k=cl((t-ST[66]-i*0.4)/3);s+=`<g transform="translate(${400+i*250},980)"><path d="M0,0 L0,${-60*k}" stroke="#3a9a3a" stroke-width="8"/><ellipse cx="${-14}" cy="${-60*k}" rx="${16*k}" ry="${8*k}" fill="#5ab040"/></g>`;}if(t>=ST[68])s+=lbl('ORMANIN BAHÇIVANI!',960,500,64,'#ffd23f');}
    return s+chapter('ORMANIN DOSTU',t,ST[64],'#b8f08a')+pillSeq(t,[[64,'TÜRKİYE\'DE YAŞIYOR!',null,{bg:'#b8f08a'}],[65,'TOPRAĞI HAVALANDIRIR',null,{bg:'#fff'}],[66,'TOHUMLAR FİLİZLENİR',null,{bg:'#b8f08a'}],[67,'TÜYDE TOHUM TAŞIR'],[68,'BİLMEDEN BAHÇIVAN',null,{bg:'#ffd23f'}]]);}
  s=forestB(t,{night:t>=ST[70]&&t<ST[71]});if(t<ST[71]){s+=`<rect x="0" y="880" width="${VW}" height="110" fill="#4a4a4a"/><path d="M0,935 L${VW},935" stroke="#fff" stroke-width="8" stroke-dasharray="60 40"/>`;s+=B(600,860,0.9,{t,walk:t<ST[70]});if(t>=ST[70])s+=`<g transform="translate(${lerp(2100,1300,cl((t-ST[70])/3))},900)"><circle cx="-60" cy="0" r="60" fill="#ffe680" opacity=".6"/></g>`+`<g transform="translate(1500,600)"><path d="M0,-90 L90,70 L-90,70Z" fill="#ffd23f" stroke="${K}" stroke-width="7"/><text y="50" text-anchor="middle" font-size="80" font-family="B" font-weight="800">!</text></g>`+lbl('DİKKAT: YABAN HAYVANI',1500,760,40,'#ffd23f');}
  else{s+=`<g transform="translate(1500,980)"><rect x="-200" y="-300" width="400" height="300" fill="#c8b8a0" stroke="${K}" stroke-width="6"/><path d="M-230,-300 L0,-460 L230,-300Z" fill="#a84a3a" stroke="${K}" stroke-width="6"/></g>`;s+=B(800,880,0.9,{t,sniff:1});if(t>=ST[72])s+=`<g transform="translate(1100,900)"><path d="M-40,0 L40,0 L30,-40 L-30,-40Z" fill="#e8e0d0" stroke="${K}" stroke-width="5"/></g>`+xm(1100,880,t,ST[72]+0.4,0.6)+lbl('YİYECEK VERME!',1100,700,52,'#ff3b3b');}
  return s+pillSeq(t,[[69,'ORMANLAR KÜÇÜLÜYOR',null,{bg:'#ff7a59',col:'#fff'}],[70,'GECE YOLLARA DİKKAT',null,{bg:'#ffd23f'}],[71,'ŞEHRE YAKLAŞANLAR',null,{bg:'#fff'}],[72,'YİYECEK VERME!',null,{bg:'#ff7a59',col:'#fff'}]]);}
// 73-80
function ydEnd(t){let s=forestB(t,{fall:1});
  if(t<ST[75]){s+=B(1450,880,0.9,{t,sniff:1})+piglets(t,1250,960,2,0.35,{walk:1});s+=bigText('HADİ TOPARLAYALIM!',760,300,76,t,ST[73],{col:'#fff'});[['DALDAN YUVA',ST[73]+2],['ÇİZGİLİ YAVRU',Wf(73,'çizgili')],['SÜRÜ',Wf(74,'sürüyle')],['ÇAMUR BANYOSU',Wf(74,'çamurda')],['PALAMUT',Wf(74,'palamut')],['YÜZME',Wf(74,'nehirde')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1000:480,440+Math.floor(i/2)*110,t,tt,{bg:['#b8f08a','#ffd23f','#fff','#ffc89a','#ff9fb3','#7ee0ff'][i],size:38}));return s;}
  if(t<ST[79]){s+=B(1500,880,0.8,{t,walk:0});s+=chapter('NE YAPABİLİRİZ?',t,ST[75],'#b8f08a');s+=pill('GÖRÜRSEN YAKLAŞMA',960,400,t,ST[75]+0.2,{bg:'#fff',size:42})+pill('YAVRULU ANNEDEN UZAK DUR',960,520,t,ST[76]+0.2,{bg:'#ff7a59',col:'#fff',size:42})+pill('YİYECEK, ÇÖP BIRAKMA',960,640,t,ST[77]+0.2,{bg:'#ffd23f',size:42})+pill('BİR FİDAN DİK',960,760,t,ST[78]+0.2,{bg:'#b8f08a',size:42});return s;}
  s+=B(wX(t,ST[79],200,-300,2200),880,0.9,{t,run:1})+piglets(t,wX(t,ST[79],200,-300,2200)-700,960,4,0.38,{run:1});s+=conf(t)+bigText('YABAN DOMUZU!',960,330,130,t,ST[80]+0.1,{col:'#fff'});return s;}
runFramesL([[0,ydBorn],[ST[12]-0.3,ydHerd],[ST[22]-0.3,ydGrow],[ST[27]-0.3,ydNight],[ST[36]-0.3,ydMud],[ST[42]-0.3,ydSwim],[ST[47]-0.3,ydAdult],[ST[55]-0.3,ydDanger],[ST[60]-0.3,ydSecret],[ST[64]-0.3,ydForest],[ST[73]-0.3,ydEnd]],'YABAN DOMUZU');
