setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#c84a4a'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,140,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
function okm(x,y,t,t0){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k})"><path d="M-60,0 L-15,45 L70,-50" stroke="#3ac83a" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
function wX(t,t0,sp,a,b){return a+((t-t0)*sp)%(b-a);}
const IB=ibis;
function rings(t,x,y,c='#ffd23f'){let s='';for(let i=0;i<3;i++){const r=((t*1.5+i/3)%1)*150;s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="5" opacity="${1-r/150}"/>`;}return s;}
function ledge(x,y,w){return `<path d="M${x-w/2},${y} L${x+w/2},${y} L${x+w/2-30},${y+40} L${x-w/2+30},${y+40}Z" fill="#c8b088" stroke="${K}" stroke-width="5"/>`;}
function nest(x,y,sc=1){let s=`<g transform="translate(${x},${y}) scale(${sc})"><ellipse rx="150" ry="40" fill="#8a6a3a" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<9;i++)s+=`<path d="M${-140+i*32},${-10+(i%2)*14} l60,${(i%3-1)*14}" stroke="#6a4a2a" stroke-width="6"/>`;return s+'</g>';}
function eggs(x,y,n,crack){let s='';for(let i=0;i<n;i++){const xx=x+(i-(n-1)/2)*60;s+=`<ellipse cx="${xx}" cy="${y}" rx="24" ry="30" fill="#e8f0e0" stroke="${K}" stroke-width="4"/>`+(crack?`<path d="M${xx-18},${y} l9,-8 l9,10 l9,-10 l9,8" stroke="${K}" stroke-width="3" fill="none"/>`:'');}return s;}
function field(t,o={}){let s=`<rect width="${VW}" height="${VH}" fill="${o.dusk?'#ffb070':'#cfeaff'}"/><circle cx="1650" cy="170" r="80" fill="#ffd23f"/><path d="M0,560 Q960,520 ${VW},560 L${VW},${VH} L0,${VH}Z" fill="#a8c868" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<30;i++)s+=`<path d="M${rnd(i)*VW},${620+rnd(i+5)*420} l-8,-26 M${rnd(i)*VW+8},${620+rnd(i+5)*420} l6,-24" stroke="#6a9a3a" stroke-width="5"/>`;if(o.river)s+=`<path d="M0,${VH} Q900,880 ${VW},960 L${VW},${VH}Z" fill="#5a9ab8"/>`;return s;}
function nestScene(t){let s=cliffB(t,{river:1});s+=ledge(560,800,700);s+=nest(560,780,1.2);return s;}
function plane(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200,-60 Q0,-110 200,-60" stroke="#ff7a59" stroke-width="26" fill="none"/><path d="M0,-80 l0,70" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="0" rx="50" ry="24" fill="#fff" stroke="${K}" stroke-width="5"/><circle cx="-56" cy="0" r="${22+Math.sin(t*40)*6}" fill="none" stroke="#888" stroke-width="5"/>${personL(10,-6,0.35,{t})}</g>`;}
// 0-12 doğum
function kyBorn(t){let s;
  if(t<ST[1]){s=cliffB(t,{river:1});const k=EZ(t/(ST[1]-0.2));s+=IB(lerp(-300,800,k),lerp(250,520,k)+Math.sin(t*3)*20,1.3,{t,fly:k<1});if(k>=1)s+=IB(1050,560,1,{t:t+1,walk:1});s+=bigText('KELAYNAK',960,260,150,t,0.6,{col:'#fff',until:E(0)+0.3})+bigText('kel başlı, parlak tüylü',960,380,56,t,1.2,{col:'#ffd23f',until:E(0)+0.3});return s;}
  if(t<ST[5]){if(t<ST[2]||t>=ST[3]){s=nestScene(t);if(t<ST[3])s+=eggs(560,740,1)+rings(t,560,740);else{s+=IB(380,620,0.9,{t,walk:t<ST[4]});if(t<ST[4])s+=IB(780,620,0.9,{t:t+1,flip:1,open:1});else s+=eggs(600,740,3)+`<path d="M${wX(t,ST[4],200,1300,2100)},300 l60,0" stroke="#fff" stroke-width="0"/>`+IB(wX(t,ST[4],200,1100,2100),300,0.6,{t,fly:1});}}
    else{s=`<rect width="${VW}" height="${VH}" fill="#5aa0d0"/><g transform="translate(960,560) scale(2.2)"><path d="M-300,-60 Q-200,-110 -60,-90 Q100,-120 300,-70 L330,40 Q150,60 0,80 Q-150,70 -260,60 Q-320,20 -300,-60Z" fill="#9ac060" stroke="${K}" stroke-width="3"/></g><path d="M1300,380 Q1260,600 1340,820" stroke="#3a7ab8" stroke-width="12" fill="none"/>`+`<circle cx="1290" cy="${700}" r="${22*pop(t,ST[2]+0.5,0.3)}" fill="#ff7a59" stroke="${K}" stroke-width="4"/>`+lbl('BİRECİK',1290,780,44,'#1d1a16')+lbl('FIRAT',1400,500,36,'#fff');}
    return s+pillSeq(t,[[1,'KAYALIKTA BİR YUVA',null,{bg:'#ffc89a'}],[2,'ŞANLIURFA, BİRECİK',null,{bg:'#ff7a59',col:'#fff'}],[3,'YUVAYI BİRLİKTE YAPTILAR',null,{bg:'#b8f08a'}],[4,'2-3 YUMURTA',null,{bg:'#fff'}]]);}
  s=nestScene(t);const ch=t<ST[5]+1.2;if(ch)s+=eggs(600,740,3,1);else for(let i=0;i<3;i++)s+=IB(480+i*120,720-(i%2)*10,0.5,{t:t+i,chick:1,open:t>=ST[11]&&Math.sin(t*5+i)>0});
  if(t>=ST[5]&&t<ST[6])s+=lbl('ÇIT ÇIT!',560,520,64,'#ffd23f');
  if(t>=ST[7]&&t<ST[8])s+=`<circle cx="500" cy="690" r="40" fill="none" stroke="#ffd23f" stroke-width="6"/>`+lbl('TÜYLÜ BAŞ!',560,520,56,'#ffd23f');
  if(t>=ST[8]&&t<ST[9])s+=heartIcon(560,520,pop(t,ST[8]+0.5,0.4),t);
  if(t>=ST[9]&&t<ST[11]){s+=IB(lerp(1300,860,EZ((t-ST[9])/2)),620,0.9,{t,flip:1,walk:t<ST[9]+2,open:t>ST[9]+2.5});if(t>=ST[10])s+=heartIcon(760,460,pop(t,ST[10]+0.4,0.4),t);}
  if(t>=ST[12])s+=IB(wX(t,ST[12],220,-200,2100),300,0.6,{t,fly:1});
  return s+pillSeq(t,[[5,'4 HAFTA SONRA: ÇIT!',null,{bg:'#ffd23f'}],[6,'GÖZLER KAPALI',null,{bg:'#fff'}],[7,'KEL KUŞ TÜYLÜ MÜ?!',null,{bg:'#ff9fb3'}],[8,'SICAK SESLER',null,{bg:'#fff'}],[9,'YEMEK GELDİ!',null,{bg:'#b8f08a'}],[10,'BİR SEVGİ İŞARETİ',null,{bg:'#ff9fb3'}],[11,'1 HAFTA: AĞIZLAR AÇIK',null,{bg:'#ffd23f'}],[12,'AKŞAM HEP YUVADA',null,{bg:'#ffc89a'}]]);}
// 13-28 büyüme, görünüş
function kyGrow(t){let s;
  if(t<ST[21]){s=nestScene(t);const big=t>=ST[16];for(let i=0;i<2;i++)s+=big?IB(470+i*200,640,0.65,{t:t+i,walk:t>=ST[18]&&t<ST[19],flip:i}):IB(500+i*130,720,0.55,{t:t+i,chick:1});s+=IB(t<ST[19]?900:900,620,0.9,{t,flip:1});
    if(t>=ST[14]&&t<ST[16])s+=`<circle cx="${900-110}" cy="${560}" r="60" fill="none" stroke="#ff3b3b" stroke-width="7"/>`+lbl(t<ST[15]?'KIRMIZI ORAK GAGA':'KIRMIZI BACAKLAR',900,420,48,'#ff7a59');
    if(t>=ST[18]&&t<ST[19])s+=lbl('ÖNCE BEN!',560,480,56,'#1d1a16');
    if(t>=ST[19]){const k=EZ((t-Wf(19,'havalan'))/3);s=nestScene(t)+IB(lerp(560,1500,k),lerp(640,380,k)+Math.sin(t*3)*20,0.8,{t,fly:k>0});s+=IB(wX(t,ST[19],200,-200,2100),220,0.7,{t,fly:1});if(t>=ST[20])s+=lbl('BAŞARDIN!',1400,560,60,'#ffd23f');}
    return s+chapter('BÜYÜYORSUN',t,ST[13],'#ffc89a')+pillSeq(t,[[13,'3 HAFTA: MERAKLA İZLE',null,{bg:'#fff'}],[14,'UZUN, KIVRIK, KIRMIZI',null,{bg:'#ff7a59',col:'#fff'}],[15,'KIRMIZI BACAKLAR',null,{bg:'#ff9fb3'}],[16,'5 HAFTA: TÜYLER',null,{bg:'#fff'}],[17,'AŞAĞIDA FIRAT',null,{bg:'#7ee0ff'}],[18,'İT KAK!',null,{bg:'#ffd23f'}],[19,'7 HAFTA: HAVALAN!',null,{bg:'#b8f08a'}],[20,'KAYADAN KAYAYA',null,{bg:'#fff'}]]);}
  s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;const b=Math.sin(t*1.5)*8;
  if(t<ST[27])s+=`<g transform="translate(820,${600+b}) scale(2.4)">${IB(0,0,1,{t})}</g>`;
  if(t>=ST[22]&&t<ST[24])s+=lbl('KEL BAŞ!',1450,260,72,'#ff7a59');if(t>=ST[23]&&t<ST[24])s+=`<g transform="translate(1500,430)"><circle r="70" fill="#fff" stroke="${K}" stroke-width="6"/><text y="30" text-anchor="middle" font-size="84" font-family="B" font-weight="800">?</text></g>`;
  if(t>=ST[24]&&t<ST[25])s+=lbl('YELE GİBİ TÜYLER',1450,300,52,'#1d1a16');
  if(t>=ST[25]&&t<ST[27])['YEŞİL','MOR','BAKIR'].forEach((c,i)=>s+=pill(c,1500,300+i*110,t,ST[25]+1+i*0.6,{bg:['#3a8a5a','#7a4aa8','#c87a3a'][i],col:'#fff',size:44}));
  if(t>=ST[27]){s+=`<g transform="translate(${wX(t,ST[27],0,700,701)},${700+b})">${IB(0,0,1.2,{t,walk:1})}</g><g transform="translate(1250,640)"><rect x="-90" y="0" width="180" height="24" fill="#c87a3a" stroke="${K}" stroke-width="5"/><path d="M-80,24 l0,180 M80,24 l0,180 M-80,0 l0,-180" stroke="#c87a3a" stroke-width="18"/></g>`+lbl('~75 CM',1250,380,52,'#1d1a16')+lbl('~1 KİLO',600,300,52,'#ff7a59');if(t>=ST[28]){s=field(t);for(let i=0;i<6;i++)s+=IB(wX(t,ST[28],180,-300,2200)-i*160,220+i*50,0.5,{t:t+i,fly:1});}}
  return s+chapter('KEL VE PARLAK',t,ST[21],'#c84a4a')+pillSeq(t,[[21,'BAŞINDA TÜYLER AZALIYOR',null,{bg:'#fff'}],[22,'KAFAN KEL: KELAYNAK!',null,{bg:'#ff7a59',col:'#fff'}],[23,'NEDEN KEL? ARAŞTIRILIYOR',null,{bg:'#fff'}],[24,'ENSEDE BİR YELE',null,{bg:'#ffd23f'}],[25,'IŞIKTA PARLAYAN TÜYLER',null,{bg:'#b8f08a'}],[26,'EŞİ BENZERİ YOK!',null,{bg:'#ff9fb3'}],[27,'SANDALYE BOYU',null,{bg:'#fff'}],[28,'ARKA ARKAYA UÇUŞ',null,{bg:'#7ee0ff'}]]);}
// 29-45 bir gün
function kyDay(t){let s;
  if(t<ST[32]||t>=ST[39]&&t<ST[40]){s=cliffB(t,{river:1,dusk:t>=ST[39]});[[300,420],[700,560],[400,780],[850,330]].forEach(([x,y],i)=>{s+=ledge(x,y,300)+IB(x+Math.sin(t+i)*20,y-130*0.6,0.6,{t:t+i,open:t>=ST[31]&&Math.sin(t*3+i)>0.5,flip:i%2});});
    if(t>=ST[31]&&t<ST[32])s+=lbl('HIII HIII!',960,300,60,'#1d1a16');if(t>=ST[39])for(let i=0;i<6;i++){const a=t*0.8+i;s+=IB(1400+Math.cos(a)*300,400+Math.sin(a)*120,0.45,{t:t+i,fly:1,flip:Math.sin(a)>0});}
    return s+chapter('BİR GÜN',t,ST[29],'#ffd23f')+pillSeq(t,[[29,'SABAH: KOLONİ UYANIR',null,{bg:'#fff'}],[30,'HEPSİ KOMŞU',null,{bg:'#b8f08a'}],[31,'"GÜNAYDIN KOMŞU!"',null,{bg:'#ffd23f'}],[39,'AKŞAM: DAİRELER ÇİZEREK',null,{bg:'#ffc89a'}]]);}
  if(t<ST[37]){s=field(t);if(t<ST[33]){for(let i=0;i<5;i++){const k=EZ((t-ST[32]-i*0.3)/3);s+=IB(lerp(-200,400+i*280,k),lerp(200,830-130*0.8,k),0.8,{t:t+i,fly:k<1,walk:k>=1});}}
    else{for(let i=0;i<5;i++){const x=wX(t,ST[33],40,0,400)+200+i*300;const pr=Math.sin(t*3+i)>0;s+=IB(x,830-130*0.8,0.8,{t:t+i,walk:!pr,probe:pr});}
      if(t>=ST[34]&&t<ST[35])['BÖCEK','SOLUCAN','ÇEKİRGE'].forEach((n,i)=>s+=pill(n,500+i*450,450,t,Wf(34,'Hop')+i*0.8,{bg:['#ffd23f','#ff9fb3','#b8f08a'][i],size:40}));
      if(t>=ST[35]&&t<ST[36])s+=`<circle cx="${wX(t,ST[33],40,0,400)+200+300+110}" cy="${830-20}" r="50" fill="none" stroke="#ffd23f" stroke-width="7"/>`+lbl('DUYARLI GAGA UCU',960,450,52,'#1d1a16');}
    return s+pillSeq(t,[[32,'YEMEK VAKTİ: TARLALAR',null,{bg:'#b8f08a'}],[33,'GAGA TOPRAĞA!',null,{bg:'#fff'}],[34,'TIK TIK... HOP!',null,{bg:'#ffd23f'}],[35,'GAGA UCU HİSSEDER',null,{bg:'#7ee0ff'}],[36,'GAGA YÜRÜYÜŞÜ!',null,{bg:'#fff'}]]);}
  if(t<ST[39]){s=field(t,{river:1});s+=IB(t<ST[38]?900:900,830-130,1,{t,probe:t<ST[38]&&Math.sin(t*2)>0,fly:t>=ST[38]&&Math.sin(t*4)>0.9});if(t<ST[38])s+=lbl('ŞAP ŞAP!',900,460,60,'#7ee0ff');
    return s+pillSeq(t,[[37,'ÖĞLE: SU İÇ',null,{bg:'#7ee0ff'}],[38,'GÜNEŞTE KURULAN',null,{bg:'#ffd23f'}]]);}
  s=cliffB(t,{river:1});s+=ledge(560,700,600);
  if(t<ST[43]){s+=IB(420,700-130*0.9,0.9,{t})+IB(720,700-130*0.9,0.9,{t:t+1,flip:1,open:t>=ST[41]&&t<ST[42]});if(t>=ST[41]&&t<ST[42])s+=`<g transform="translate(560,500) rotate(${Math.sin(t*4)*20})"><path d="M-40,0 l80,0" stroke="#6a4a2a" stroke-width="10"/></g>`+heartIcon(560,420,pop(t,ST[41]+1,0.4),t);if(t>=ST[42])s+=nest(560,690,0.9)+`<path d="M520,560 l80,-10" stroke="#6a4a2a" stroke-width="10"/>`+heartIcon(560,420,pop(t,ST[42]+0.5,0.4),t);
    return s+pillSeq(t,[[40,'3 YAŞ: YETİŞKİN',null,{bg:'#fff'}],[41,'BAŞ SALLA, GAGA KALDIR',null,{bg:'#ff9fb3'}],[42,'YUVAYA İLK DAL',null,{bg:'#b8f08a'}]]);}
  s+=IB(560,700-130*0.9,0.9,{t,open:t>=ST[45]&&Math.sin(t*5)>0});if(t>=ST[44])s+=hawk(lerp(1900,1300,cl((t-ST[44])/4)),200,0.9,t);if(t>=ST[45])s+=lbl('YÜKSEKTE GÜVENDE',560,420,52,'#1d1a16');if(t<ST[44])s+=lbl('20 YILDAN FAZLA!',960,420,64,'#ffd23f');
  return s+pillSeq(t,[[43,'UZUN YAŞAR',null,{bg:'#fff'}],[44,'GÖKTE YIRTICI',null,{bg:'#ff7a59',col:'#fff'}],[45,'BİRİ GÖRÜR, HABER VERİR',null,{bg:'#b8f08a'}]]);}
// 46-57 Birecik, tehlike
function kyTown(t){let s;
  if(t<ST[51]){s=cliffB(t,{river:1});for(let i=0;i<6;i++){const k=EZ((t-ST[46]-i*0.4)/4);s+=IB(lerp(2100,400+i*110,k),lerp(250,560+(i%2)*60,k),0.45,{t:t+i,fly:k<1,flip:1});}
    if(t>=ST[47]&&t<ST[48])s+=pill('ŞUBAT',1550,300,t,ST[47]+0.5,{bg:'#7ee0ff',size:52});
    if(t>=ST[48]){for(let i=0;i<4;i++)s+=personL(1250+i*150,1000,0.9,{t:t+i,wave:1});s+=lbl('"KELAYNAKLAR GELDİ!"',1450,640,48,'#1d1a16');}
    if(t>=ST[49]&&t<ST[51])s+=`<g transform="translate(1500,420)">${[0,1,2,3,4].map(i=>`<path d="M${-150+i*70},0 l20,-60 l20,60" fill="${['#ff7a59','#ffd23f','#7ee0ff','#b8f08a','#ff9fb3'][i]}" stroke="${K}" stroke-width="3"/>`).join('')}</g>`;
    return s+chapter('BİRECİK VE SEN',t,ST[46],'#ff7a59')+pillSeq(t,[[46,'İNSANLAR SENİ SEVER',null,{bg:'#ff9fb3'}],[47,'HER YIL ŞUBATTA GELİR',null,{bg:'#7ee0ff'}],[48,'BAHARIN MÜJDECİSİ!',null,{bg:'#b8f08a'}],[49,'ESKİDEN BİR BAYRAM',null,{bg:'#ffd23f'}],[50,'KAYALIK ALTINDA TOPLANIRLAR',null,{bg:'#fff',size:42}]]);}
  if(t<ST[55]){s=field(t);s+=`<g transform="translate(1300,800)"><rect x="-60" y="-60" width="120" height="60" rx="10" fill="#e8e8e8" stroke="${K}" stroke-width="5"/>${[0,1,2,3,4].map(i=>`<circle cx="${-80-((t*90+i*30)%200)}" cy="${-30+Math.sin(t*3+i)*20}" r="12" fill="#c8e8a0" opacity=".7"/>`).join('')}</g>`;
    if(t<ST[52])s+=lbl('1950\'LERDEN SONRA...',960,420,56,'#1d1a16');s+=IB(600,830-104,0.8,{t,walk:t<ST[53]});if(t>=ST[53])s+=xm(600,560,t,ST[53]+0.5,0.5);
    if(t>=ST[54]){const n=Math.max(1,Math.round(lerp(40,3,cl((t-ST[54])/4))));let g='';for(let i=0;i<n;i++)g+=`<circle cx="${400+(i%10)*110}" cy="${300+Math.floor(i/10)*60}" r="18" fill="#1a1a24"/>`;s=field(t)+g+lbl('ÇOK AZALDI',960,600,64,'#ff3b3b');}
    return s+chapter('ZOR YILLAR',t,ST[51],'#888')+pillSeq(t,[[51,'HAYAT ZORLAŞIYOR',null,{bg:'#fff'}],[52,'TARIM İLAÇLARI',null,{bg:'#ff7a59',col:'#fff'}],[53,'HASTALANDILAR',null,{bg:'#fff'}],[54,'BİNLERCEDEN AZA',null,{bg:'#ff7a59',col:'#fff'}]]);}
  s=`<rect width="${VW}" height="${VH}" fill="#ffd89a"/><path d="M0,760 Q960,700 ${VW},760 L${VW},${VH} L0,${VH}Z" fill="#e8b860" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<5;i++)s+=IB(wX(t,ST[55],140,-300,2200)+i*120,200+i*60,0.45,{t:t+i,fly:1});
  if(t>=ST[56])s+=lbl('ÇÖLLERİN ÜSTÜNDEN',960,620,56,'#1d1a16');if(t>=ST[57])s+=`<g transform="translate(1500,460)"><circle r="60" fill="#fff" stroke="${K}" stroke-width="5"/><text y="26" text-anchor="middle" font-size="70" font-family="B" font-weight="800">?</text></g>`;
  return s+pillSeq(t,[[55,'SONBAHAR: GÖÇ',null,{bg:'#ffc89a'}],[56,'GÜNEYE UZUN YOL',null,{bg:'#fff'}],[57,'BAZILARI DÖNEMİYOR',null,{bg:'#ff7a59',col:'#fff'}]]);}
// 58-69 kurtarma
function kyRescue(t){let s;
  if(t<ST[63]){s=field(t);s+=`<g transform="translate(1250,760)"><rect x="-260" y="-200" width="520" height="200" fill="#f4e8d0" stroke="${K}" stroke-width="6"/><path d="M-290,-200 L0,-300 L290,-200Z" fill="#c84a4a" stroke="${K}" stroke-width="6"/><rect x="-60" y="-110" width="120" height="110" fill="#8a5a3a" stroke="${K}" stroke-width="5"/></g>`;
    if(t>=ST[59])s+=lbl('KELAYNAK ÜRETİM İSTASYONU',1250,420,44,'#1d1a16')+pill('1977',1250,330,t,Wf(59,'yetmiş yedi'),{bg:'#ffd23f',size:52});
    if(t<ST[59])for(let i=0;i<3;i++)s+=personL(400+i*180,1000,1,{t:t+i,wave:1});
    if(t>=ST[60])s+=IB(500,830-104,0.8,{t,walk:1})+IB(720,860-60,0.5,{t:t+1,chick:1})+heartIcon(600,500,pop(t,ST[60]+0.5,0.4),t);
    if(t>=ST[61]&&t<ST[62])s+=lbl('KIŞIN GÜVENLİ ALAN',600,450,48,'#1d1a16');
    return s+chapter('KURTARMA',t,ST[58],'#b8f08a')+pillSeq(t,[[58,'"KURTARMALIYIZ!"',null,{bg:'#b8f08a'}],[59,'BİRECİK, 1977',null,{bg:'#ffd23f'}],[60,'BAKIM VE BESLENME',null,{bg:'#fff'}],[61,'GÖÇTE ZORLUK OLMASIN',null,{bg:'#7ee0ff'}],[62,'AMA KUŞLAR ÖZGÜR OLMALI',null,{bg:'#ff9fb3'}]]);}
  s=cliffB(t,{river:1});
  if(t<ST[66]){for(let i=0;i<5;i++){const k=EZ((t-ST[63]-i*0.3)/3);s+=IB(lerp(1500,300+i*150,k),lerp(900,500+(i%2)*120,k),0.5,{t:t+i,fly:k<1});}if(t>=ST[64])s+=`<g transform="translate(${wX(t,ST[64],0,450,451)},${540})"><rect x="-16" y="-10" width="32" height="20" rx="4" fill="#5a5a5a" stroke="#fff" stroke-width="3"/></g>`+lbl('MİNİK CİHAZ',600,700,48,'#1d1a16');}
  else{for(let i=0;i<12;i++)s+=IB(200+(i%6)*150,420+Math.floor(i/6)*220,0.4,{t:t+i,open:Math.sin(t*3+i)>0.7});if(t<ST[67])s+=okm(1500,400,t,ST[66]+0.5)+lbl('YÜZLERCE!',1500,600,60,'#3ac83a');else s+=lbl('HÂLÂ TEHLİKEDE',1500,500,52,'#ff7a59');}
  if(t>=ST[68]){s=`<rect width="${VW}" height="${VH}" fill="#5aa0d0"/><path d="M200,700 Q400,520 700,540 Q800,700 600,900 Q300,960 200,700Z" fill="#c8b070" stroke="${K}" stroke-width="5"/>`+lbl('FAS',480,740,64,'#1d1a16');for(let i=0;i<4;i++)s+=IB(wX(t,ST[68],150,700,1900)+i*150,400+i*40+Math.sin(t*2+i)*15,0.45,{t:t+i,fly:1,flip:1});}
  return s+pillSeq(t,[[63,'BAHAR: DOĞAYA!',null,{bg:'#b8f08a'}],[64,'KÜÇÜK CİHAZLAR',null,{bg:'#fff'}],[65,'KIŞ YERİ ÖĞRENİLİYOR',null,{bg:'#7ee0ff'}],[66,'UMUT VAR!',null,{bg:'#b8f08a'}],[67,'TEHLİKE GEÇMEDİ',null,{bg:'#ff7a59',col:'#fff'}],[68,'FAS KIYILARI',null,{bg:'#ffd23f'}],[69,'ORADA DA KORUNUYOR',null,{bg:'#fff'}]]);}
// 70-77 Avrupa
function kyEurope(t){let s=`<rect width="${VW}" height="${VH}" fill="#cfeaff"/><path d="M0,760 l300,-300 l200,180 l260,-340 l300,320 l220,-200 l300,260 l340,-100 L${VW},${VH} L0,${VH}Z" fill="#b8c8d8" stroke="${K}" stroke-width="5"/><path d="M640,480 l120,-160 l120,150Z M1300,660 l120,-120 l80,80Z" fill="#fff"/>`;
  if(t<ST[72]){s+=lbl('AVRUPA',960,300,80,'#1d1a16');if(t>=ST[71])s+=IB(800,700,0.8,{t:0})+`<rect x="0" y="0" width="${VW}" height="${VH}" fill="#fff" opacity="${0.3+0.2*Math.sin(t)}"/>`;
    return s+chapter('AVRUPA',t,ST[70],'#7ee0ff')+pillSeq(t,[[70,'YÜZLERCE YIL ÖNCE',null,{bg:'#fff'}],[71,'GERİ GETİRİYORLAR',null,{bg:'#b8f08a'}]]);}
  if(t<ST[75]){s=field(t);if(t<ST[73]){s+=IB(800,830-104,0.8,{t,walk:1})+`<g transform="translate(1300,400)"><circle r="70" fill="#fff" stroke="${K}" stroke-width="5"/><text y="30" text-anchor="middle" font-size="84" font-family="B" font-weight="800">?</text></g>`;}
    else if(t<ST[74])s+=lbl('VALDRAP TEAM',960,420,80,'#1d1a16')+pill('VALDRAP = KELAYNAK',960,560,t,ST[73]+2,{bg:'#ffd23f',size:44});
    else{s+=`<g transform="translate(700,1000)">${personL(0,0,1.3,{t,walk:1})}</g>`;for(let i=0;i<3;i++)s+=IB(wX(t,ST[74],0,1000,1001)+i*170,830-80,0.6,{t:t+i,walk:1});s+=heartIcon(1100,480,pop(t,ST[74]+1,0.4),t);}
    return s+pillSeq(t,[[72,'YOLU KİM ÖĞRETECEK?',null,{bg:'#fff'}],[73,'VALDRAP TEAM PROJESİ',null,{bg:'#ffd23f'}],[74,'İNSAN ANNE-BABA!',null,{bg:'#ff9fb3'}]]);}
  const x=wX(t,ST[75],140,-200,2300);s+=plane(x,300+Math.sin(t)*20,1,t);for(let i=0;i<5;i++)s+=IB(x-220-i*130,330+i*30+Math.sin(t*2+i)*14,0.4,{t:t+i,fly:1});if(t>=ST[76])s+=lbl('ALPLERİN ÜSTÜNDEN!',960,620,60,'#1d1a16');if(t>=ST[77])s+=okm(1600,560,t,ST[77]+0.5);
  return s+pillSeq(t,[[75,'ULTRA HAFİF UÇAK!',null,{bg:'#ff7a59',col:'#fff'}],[76,'YAVRULAR YOLU ÖĞRENİYOR',null,{bg:'#b8f08a'}],[77,'SONRA KENDİLERİ DÖNER',null,{bg:'#fff'}]]);}
// 78-84
function kyEnd(t){let s=cliffB(t,{river:1,dusk:t<ST[84]});
  if(t<ST[80]){s+=ledge(1450,760,400)+IB(1450,760-130,1,{t,open:Math.sin(t*4)>0.6});s+=bigText('HADİ TOPARLAYALIM!',760,300,76,t,ST[78],{col:'#fff'});[['KAYALIKTA DOĞDUN',ST[78]+2],['TÜYLÜ, SONRA KEL',ST[78]+4],['TOPRAKTA BÖCEK',ST[79]+0.3],['PARLAYAN TÜYLER',ST[79]+2],['BAHARIN MÜJDECİSİ',Wf(79,'Birecik')]].forEach(([x,tt],i)=>s+=pill(x,i%2?760:380,440+Math.floor(i/2)*110,t,tt,{bg:['#ffc89a','#ff7a59','#ffd23f','#b8f08a','#7ee0ff'][i],col:i==1?'#fff':undefined,size:36}));return s;}
  if(t<ST[84]){for(let i=0;i<3;i++)s+=IB(wX(t,ST[80],160,-200,2200)-i*160,250+i*60,0.5,{t:t+i,fly:1});s+=chapter('NE YAPABİLİRİZ?',t,ST[80],'#b8f08a');s+=pill('DOĞAYI SEV, İLAÇ KULLANMA',960,380,t,ST[80]+0.2,{bg:'#fff',size:40})+pill('DÜRBÜNLE UZAKTAN İZLE',960,500,t,ST[81]+0.2,{bg:'#7ee0ff',size:42})+pill('BİRECİK\'İ ZİYARET ET',960,620,t,ST[82]+0.2,{bg:'#ffd23f',size:42})+pill('KELAYNAK = BAHAR',960,740,t,ST[83]+0.2,{bg:'#b8f08a',size:42});return s;}
  for(let i=0;i<6;i++)s+=IB(wX(t,ST[84],220,-300,2200)-i*150,220+(i%3)*120,0.5,{t:t+i,fly:1});s+=conf(t)+bigText('KELAYNAK!',960,330,150,t,ST[84]+0.1,{col:'#fff'});return s;}
runFramesL([[0,kyBorn],[ST[13]-0.3,kyGrow],[ST[29]-0.3,kyDay],[ST[46]-0.3,kyTown],[ST[58]-0.3,kyRescue],[ST[70]-0.3,kyEurope],[ST[78]-0.3,kyEnd]],'KELAYNAK');
