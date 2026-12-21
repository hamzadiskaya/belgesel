setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#3ab0a8'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,140,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
function okm(x,y,t,t0){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k})"><path d="M-60,0 L-15,45 L70,-50" stroke="#3ac83a" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
function wX(t,t0,sp,a,b){return a+((t-t0)*sp)%(b-a);}
const BE=beeeater;
function flyB(t,i,y,sc,sp=160){const x=((t*sp+i*400)%(VW+600))-300;return BE(x,y+Math.sin(t*2+i)*30,sc,{t:t+i,fly:1});}
function rings(t,x,y,c='#ffd23f'){let s='';for(let i=0;i<3;i++){const r=((t*1.5+i/3)%1)*150;s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="5" opacity="${1-r/150}"/>`;}return s;}
const A=albatross;
function mound(x,y,s=1){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-130,0 L-90,-90 L90,-90 L130,0Z" fill="#7a5a3a" stroke="${K}" stroke-width="6"/><ellipse cx="0" cy="-90" rx="90" ry="22" fill="#5a4a2a" stroke="${K}" stroke-width="5"/></g>`;}
function eggA(x,y,crack){return `<ellipse cx="${x}" cy="${y}" rx="34" ry="44" fill="#fff" stroke="${K}" stroke-width="5"/>`+(crack?`<path d="M${x-30},${y} l12,-10 l12,12 l12,-12 l12,10 l10,-6" stroke="${K}" stroke-width="4" fill="none"/>`:'');}
function soar(t,x0,y0,amp,sc,sp=1,flip){const u=t*sp;return A(x0+Math.sin(u*0.5)*amp*2,y0+Math.sin(u)*amp,sc,{t,fly:1,flip});}
// 0-6
function alIsland(t){let s=islandA(t,{snow:t>=ST[6]&&t<ST[7]});
  if(t<ST[1]){const k=EZ(t/(ST[1]-0.2));s+=A(lerp(-500,900,k),lerp(200,420,k),1,{t,fly:1});s+=bigText('ALBATROS',960,260,150,t,0.6,{col:'#fff',until:E(0)+0.3})+bigText('rüzgârın efendisi',960,380,56,t,1.2,{col:'#ffd23f',until:E(0)+0.3});return s;}
  if(t>=ST[2]&&t<ST[3]){s=`<rect width="${VW}" height="${VH}" fill="#3a6a98"/><path d="M0,0 L${VW},0 L${VW},200 Q960,260 0,200Z" fill="#fff" opacity=".9"/>`;[[500,600,'GÜNEY GEORGIA'],[1000,750,'KROZE'],[1450,650,'KERGELEN']].forEach(([x,y,n],i)=>s+=`<ellipse cx="${x}" cy="${y}" rx="${70*pop(t,ST[2]+0.5+i*0.8,0.3)}" ry="${40*pop(t,ST[2]+0.5+i*0.8,0.3)}" fill="#7a9a5a" stroke="${K}" stroke-width="4"/>`+(t>=ST[2]+0.5+i*0.8?lbl(n,x,y+90,38,'#fff'):''));s+=lbl('ANTARKTİKA',960,250,48,'#1d1a16');return s+pillSeq(t,[[2,'GÜNEY OKYANUSU ADALARI',null,{bg:'#7ee0ff'}]]);}
  s+=mound(900,800,1.2);if(t>=ST[1]&&t<ST[2])s+=eggA(900,660)+rings(t,900,660);
  if(t>=ST[3]){if(t<ST[4]+1)s+=eggA(900,660);if(t>=ST[3]&&t<ST[4])s+=lbl('ÇAMUR VE OT KULE',900,480,48,'#1d1a16');if(t>=ST[4]&&t<ST[5])s+=`<g transform="translate(1350,720)">${[0,1,2,3,4,5,6].map(i=>`<ellipse cx="${(i%4)*50}" cy="${Math.floor(i/4)*60}" rx="18" ry="24" fill="#f4e0c0" stroke="${K}" stroke-width="3"/>`).join('')}</g>`+lbl('= 7-8 TAVUK YUMURTASI',1450,620,40,'#1d1a16');
    if(t>=ST[5]){s+=A(900,700,0.9,{t,sit:1});s+=soar(t,1500,250,40,0.4,1.2);}}
  return s+pillSeq(t,[[1,'RÜZGÂRLI BİR ADA',null,{bg:'#fff'}],[3,'YUVA: BİR KULE',null,{bg:'#ffc89a'}],[4,'YARIM KİLOLUK YUMURTA!',null,{bg:'#ffd23f'}],[5,'ANNE-BABA SIRAYLA',null,{bg:'#ff9fb3'}],[6,'KAR, RÜZGÂR... BEKLE!',null,{bg:'#7ee0ff'}]]);}
// 7-24
function alChick(t){let s=islandA(t,{snow:t>=ST[16]&&t<ST[19]});s+=mound(900,820,1.2);
  if(t<ST[13]){if(t<ST[8])s+=eggA(900,680,1)+lbl('ÇIT ÇIT ÇIT!',900,480,60,'#ffd23f');else s+=A(900,712,0.6,{t,chick:1,open:t>=ST[11]&&Math.sin(t*6)>0});
    if(t>=ST[9]&&t<ST[10])s+=A(900,730,0.9,{t,sit:1})+heartIcon(900,450,pop(t,ST[9]+0.5,0.4),t);
    if(t>=ST[10]&&t<ST[13])s+=A(1180,700,0.85,{t,flip:1,bob:t>=ST[11]})+soar(t,1500,220,40,0.4,1.3);
    if(t>=ST[11]&&t<ST[13])s+=lbl('TIP TIP TIP!',1100,440,52,'#1d1a16');if(t>=ST[12]&&t<ST[13])s+=lbl('YAĞLI ÇORBA',1100,540,44,'#ff7a59');
    return s+chapter('YAVRU',t,ST[7],'#ffd23f')+pillSeq(t,[[7,'78 GÜN SONRA: ÇIT!',null,{bg:'#ffd23f'}],[8,'PAMUK GİBİ BEYAZ',null,{bg:'#fff'}],[9,'KANAT BATTANİYESİ',null,{bg:'#ff9fb3'}],[10,'BİRİ KALIR, BİRİ GİDER',null,{bg:'#fff'}],[11,'GAGA GAGAYA',null,{bg:'#ffd23f'}],[12,'BALIK + KALAMAR',null,{bg:'#7ee0ff'}]]);}
  if(t<ST[19]){const big=t>=ST[16]?0.85:0.7;s+=A(900,712,big,{t,chick:1,open:t>=ST[14]&&t<ST[15]});
    if(t>=ST[14]&&t<ST[16]){for(let i=0;i<5;i++){const u=((t-ST[14])*1.5+i/5)%1;s+=`<circle cx="${980+u*200}" cy="${560-Math.sin(u*Math.PI)*80}" r="10" fill="#e8c060"/>`;}if(t>=ST[15])s+=lbl('ÜFF! KÖTÜ KOKU!',1300,440,52,'#ff7a59');}
    if(t>=ST[17]){const k=EZ((t-ST[17])/3);s+=A(lerp(1900,1200,k),lerp(200,680,k),0.85,{t,fly:k<1,flip:1});if(t>=ST[18])s+=heartIcon(1050,450,pop(t,ST[18]+0.5,0.4),t);}
    return s+pillSeq(t,[[13,'1 AY: YALNIZ BEKLE',null,{bg:'#fff'}],[14,'BİRİ YAKLAŞIRSA...',null,{bg:'#ffd23f'}],[15,'YAĞ FIŞKIRT!',null,{bg:'#ff7a59',col:'#fff'}],[16,'3 AY: KIŞ YUVADA',null,{bg:'#7ee0ff'}],[17,'KOCAMAN BİR GÖLGE!',null,{bg:'#fff'}],[18,'ANNEN GELDİ!',null,{bg:'#ff9fb3'}]]);}
  if(t<ST[21]){s+=A(900,712,1,{t,chick:1});if(t<ST[20])s+=lbl('ANNE-BABADAN AĞIR!',900,440,52,'#1d1a16');else s+=`<g transform="translate(1400,600)"><rect x="-80" y="-60" width="160" height="120" rx="20" fill="#c87a3a" stroke="${K}" stroke-width="5"/><path d="M-40,-60 q40,-50 80,0" stroke="${K}" stroke-width="6" fill="none"/></g>`+lbl('ERZAK ÇANTASI',1400,480,44,'#1d1a16');
    return s+pillSeq(t,[[19,'6 AY: TOMBUL!',null,{bg:'#ffd23f'}],[20,'YAĞ = ERZAK',null,{bg:'#fff'}]]);}
  const hop=t<ST[23]?Math.abs(Math.sin(t*3))*60:0;if(t<ST[23])s+=A(900,800-hop,0.75,{t,dance:1,flip:0});else{const k=EZ((t-Wf(23,'uçuyo'))/4);s+=A(lerp(900,1700,k),lerp(700,250,k),0.55,{t,fly:1});}
  if(t>=ST[21]&&t<ST[23])s+=lbl('HOP HOP!',900,440,56,'#1d1a16');for(let i=0;i<6;i++)s+=`<path d="M${((t*400+i*300)%(VW+200))-100},${250+i*60} l80,0" stroke="#fff" stroke-width="5" opacity=".7"/>`;
  return s+pillSeq(t,[[21,'8 AY: KANAT ÇALIŞMASI',null,{bg:'#fff'}],[22,'HOP, HOP, HOP!',null,{bg:'#ffd23f'}],[23,'9 AY: UÇUYORSUN!',null,{bg:'#b8f08a'}],[24,'KİMSE ÖĞRETMEDİ!',null,{bg:'#7ee0ff'}]]);}
// 25-41 uçuş
function alFly(t){let s;
  if(t<ST[27]){s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;s+=`<g transform="translate(960,${520+Math.sin(t*1.2)*10})">${A(0,0,1.9,{t,fly:1})}</g>`;s+=`<path d="M${960-420*1.9},760 L${960+420*1.9},760" stroke="#ffd23f" stroke-width="10"/>`+lbl('3,5 METRE!',960,840,64,'#ff7a59');if(t>=ST[26])s+=pill('6-12 KİLO',960,320,t,ST[26]+0.3,{bg:'#fff',size:48});
    return s+chapter('DEV KANATLAR',t,ST[25],'#7ee0ff')+pillSeq(t,[[25,'EN UZUN KANAT!',null,{bg:'#7ee0ff'}],[26,'AMA HAFİF',null,{bg:'#ffd23f'}]]);}
  if(t<ST[32]){s=seaA(t);const u=(t-ST[27])*0.9;const x=wX(t,ST[27],150,-300,2200),y=520+Math.sin(u)*260;s+=A(x,y,1.0,{t,fly:1});
    if(t>=ST[28]&&t<ST[30]){s+=`<path d="M0,640 l200,0 M600,660 l200,0 M1200,640 l200,0" stroke="#dff4ff" stroke-width="6" stroke-dasharray="20 10"/><path d="M0,200 l400,0 M800,220 l400,0 M1500,200 l400,0" stroke="#dff4ff" stroke-width="12" stroke-dasharray="40 10"/>`+lbl('YAVAŞ',1700,600,40,'#fff')+lbl('HIZLI',1700,160,40,'#fff');}
    if(t>=ST[29]&&t<ST[30])s+=lbl('DİNAMİK SÜZÜLME',960,420,56,'#1d1a16');
    if(t>=ST[30])s+=`<circle cx="${x-30}" cy="${y-10}" r="40" fill="none" stroke="#ffd23f" stroke-width="7"/>`+lbl(t<ST[31]?'OMUZ KİLİDİ':'SAKİN KALP',960,420,56,'#1d1a16');if(t>=ST[31])s+=heartIcon(1500,300,0.8+0.1*Math.sin(t*2),t);
    return s+pillSeq(t,[[27,'KANAT ÇIRPMADAN!',null,{bg:'#b8f08a'}],[28,'RÜZGÂRLA YÜKSEL, SÜZÜL',null,{bg:'#fff'}],[29,'RÜZGÂR KAYDIRAĞI!',null,{bg:'#ffd23f'}],[30,'OMUZDA ÖZEL BAĞ',null,{bg:'#7ee0ff'}],[31,'NEREDEYSE YORULMAZ',null,{bg:'#b8f08a'}]]);}
  if(t<ST[36]){s=seaA(t,{storm:t>=ST[33]&&t<ST[34]});if(t<ST[35]){s+=soar(t,960,380,120,0.9,0.9);if(t>=ST[32]&&t<ST[33])s+=lbl('BİNLERCE KİLOMETRE',960,600,60,'#fff');if(t>=ST[33]&&t<ST[34])s+=lbl('KÜKREYEN KIRKLAR!',960,600,60,'#fff');}
    else{const b=Math.sin(t*1.6)*30;s+=A(900,700+b,0.8,{t,sit:1});s+=lbl('DALGA BEŞİĞİ',960,420,56,'#fff');}
    return s+pillSeq(t,[[32,'UZUN YİYECEK GEZİLERİ',null,{bg:'#fff'}],[33,'GÜÇLÜ RÜZGÂRLAR',null,{bg:'#7ee0ff'}],[34,'GEZGİN ALBATROS',null,{bg:'#ffd23f'}],[35,'DENİZDE DİNLEN',null,{bg:'#b8f08a'}]]);}
  s=seaA(t);if(t<ST[39]){s+=`<g transform="translate(860,${640+Math.sin(t*1.6)*20})">${A(0,0,1.3,{t,sit:1})}</g>`;if(t>=ST[36]&&t<ST[38]){s+=`<circle cx="${860+104*1.3+40}" cy="${640-104*1.3}" r="40" fill="none" stroke="#ffd23f" stroke-width="7"/>`;if(t>=ST[37])for(let i=0;i<3;i++){const u=((t*1.2+i/3)%1);s+=`<path d="M${860+104*1.3+60},${640-104*1.3+20+u*120} q8,12 0,20 q-8,-8 0,-20" fill="#7ee0ff" opacity="${1-u}"/>`;}s+=lbl(t<ST[37]?'TUZ BEZİ TÜPLERİ':'TIP TIP TUZ!',1400,400,52,'#fff');}if(t>=ST[38])s+=`<path d="M1300,560 q40,-20 80,0 q40,20 80,0" stroke="#fff" stroke-width="5" fill="none"/>`+lbl('SÜPER BURUN',1400,440,52,'#fff');}
  else{s+=shipA(1500,700,0.9,t)+soar(t,1000,380,60,0.8,1.2)+lbl('BALIK VE KALAMAR',700,560,48,'#fff');if(t>=ST[40]){s=seaA(t,{night:t>=ST[41]});s+=soar(t,960,420,140,0.85,0.8)+lbl(t<ST[41]?'YILLARCA DENİZDE':'RÜZGÂRLA UYU',960,620,56,'#fff');}}
  return s+pillSeq(t,[[36,'TUZLU SU İÇEBİLİR!',null,{bg:'#7ee0ff'}],[37,'GAGA TUZLUĞU',null,{bg:'#fff'}],[38,'KOKUYU UZAKTAN ALIR',null,{bg:'#ffd23f'}],[39,'DALGADAN YAKALA',null,{bg:'#fff'}],[40,'KARAYA HİÇ İNMEZ',null,{bg:'#b8f08a'}],[41,'OKYANUS SENİN',null,{bg:'#7ee0ff'}]]);}
// 42-58 dans
function alDance(t){let s=islandA(t,{dusk:t>=ST[49]&&t<ST[50]});
  if(t<ST[50]){if(t<ST[43]){const k=EZ((t-ST[42])/4);s+=A(lerp(-300,800,k),lerp(200,700,k),0.8,{t,fly:k<1});}
    else{const d=t>=ST[44]&&t<ST[47]||t>=ST[49];s+=A(760,760,0.85,{t,dance:d,open:t>=ST[45]&&t<ST[46]&&Math.sin(t*5)>0})+A(1160,760,0.85,{t:t+0.6,flip:1,dance:d&&t>=ST[44]+0.4});
      if(t>=ST[44]&&t<ST[45])s+=lbl('TAK TAK TAK!',960,420,56,'#1d1a16');if(t>=ST[45]&&t<ST[46])s+=lbl('AAAH-HAA!',960,420,56,'#ff7a59');if(t>=ST[47])s+=heartIcon(960,440,pop(t,ST[47]+0.5,0.4)*(1+0.05*Math.sin(t*3)),t);
      if(t<ST[44])for(let i=0;i<3;i++)s+=A(300+i*150,780,0.45,{t:t+i,flip:i%2});}
    return s+chapter('DANS ZAMANI',t,ST[42],'#ff9fb3')+pillSeq(t,[[42,'~6 YAŞ: ADAYA DÖNÜŞ',null,{bg:'#fff'}],[43,'BİRİ İLGİNİ ÇEKİYOR',null,{bg:'#ff9fb3'}],[44,'KANAT AÇ, GAGA GÖĞE!',null,{bg:'#ffd23f'}],[45,'ÖZEL BİR SES',null,{bg:'#fff'}],[46,'İLK ADIMLAR KOMİK!',null,{bg:'#ffc89a'}],[47,'SONUNDA ANLAŞTINIZ',null,{bg:'#ff9fb3'}],[48,'ÖMÜR BOYU EŞ',null,{bg:'#ff9fb3'}],[49,'HER YIL AYNI DANS',null,{bg:'#fff'}]]);}
  if(t<ST[54]){s+=mound(900,820,1.2);if(t<ST[51]+1)s+=eggA(900,680);else s+=A(900,712,0.6,{t,chick:1});s+=A(620,760,0.85,{t})+A(1200,760,0.85,{t:t+1,flip:1});
    if(t>=ST[52])s+=`<g transform="translate(1500,300)"><rect x="-120" y="-60" width="240" height="120" rx="14" fill="#fff" stroke="${K}" stroke-width="5"/><text y="20" text-anchor="middle" font-size="48" font-family="B" font-weight="800">2 YILDA 1</text></g>`;
    if(t>=ST[53])s+=lbl('50+ YIL!',960,440,64,'#ff7a59');
    return s+pillSeq(t,[[50,'11-15 YAŞ: YUVA ZAMANI',null,{bg:'#ffc89a'}],[51,'ŞİMDİ ANNE-BABA SENSİN',null,{bg:'#ff9fb3'}],[52,'İKİ YILDA BİR YAVRU',null,{bg:'#fff'}],[53,'50 YILDAN FAZLA YAŞAR',null,{bg:'#ffd23f'}]]);}
  if(t<ST[57]){s=`<rect width="${VW}" height="${VH}" fill="#bfe8ff"/><path d="M0,700 L${VW},700 L${VW},${VH} L0,${VH}Z" fill="#f4e8c8"/><path d="M0,700 Q480,670 960,700 Q1440,730 1920,700" stroke="#7ec0e8" stroke-width="30" fill="none"/>`;s+=A(900,860,1.1,{t,sit:t<ST[56],dance:t>=ST[56]});s+=`<g transform="translate(${900-14},${960})"><rect x="-10" y="-12" width="40" height="18" rx="4" fill="#ff7a59" stroke="${K}" stroke-width="3"/></g>`;
    s+=lbl('BİLGELİK',900,560,64,'#ff7a59');if(t>=ST[55])s+=pill('1956: HALKA',1450,380,t,ST[55]+0.3,{bg:'#ffd23f',size:44});if(t>=ST[56])s+=pill('70+ YAŞ!',1450,500,t,ST[56]+0.3,{bg:'#b8f08a',size:44})+conf(t);
    return s+chapter('BİLGELİK',t,ST[54],'#ffd23f')+pillSeq(t,[[54,'EN YAŞLI YABANİ KUŞ',null,{bg:'#ffd23f'}],[55,'MİDWAY ADASI, HAWAİİ',null,{bg:'#fff'}],[56,'ALKIŞLAR BİLGELİK\'E!',null,{bg:'#ff9fb3'}]]);}
  s=islandA(t);if(t<ST[58]){s+=`<g transform="translate(${1100},${980})">${personL(0,0,1.2,{t})}</g>`+soar(t,700,380,40,0.8,1);s+=lbl('İNSAN BOYUNUN 2 KATI!',960,700,52,'#1d1a16');}else{for(let i=0;i<3;i++)s+=A(500+i*400,780,0.75,{t:t+i,flip:i==1});s+=lbl('BİRKAÇ TÜR OLABİLİR',960,440,52,'#1d1a16');}
  return s+pillSeq(t,[[57,'GÖKTE KOCAMAN!',null,{bg:'#fff'}],[58,'BİLİM YENİLENİYOR',null,{bg:'#7ee0ff'}]]);}
// 59-66
function alThreat(t){let s=seaA(t);
  if(t<ST[63]){s+=soar(t,900,300,60,0.8,1);if(t>=ST[60]&&t<ST[61])s+=shipA(1400,700,0.9,t)+`<path d="M1600,600 Q1800,700 1920,780" stroke="#3a3a3a" stroke-width="3" fill="none"/>`+lbl('UZUN OLTALAR',960,560,52,'#fff');
    if(t>=ST[61]){for(let i=0;i<6;i++)s+=plasticA(300+i*260,760+(i%2)*40,0.8,t+i);if(t>=ST[62])s+=lbl('AMA İYİ HABERLER VAR!',960,560,56,'#b8f08a');}
    return s+chapter('ZORLUKLAR',t,ST[59],'#ff7a59')+pillSeq(t,[[59,'TEHLİKE ALTINDA',null,{bg:'#ff7a59',col:'#fff'}],[60,'OLTALARA TAKILABİLİR',null,{bg:'#fff'}],[61,'PLASTİK = SAHTE YEMEK',null,{bg:'#ff7a59',col:'#fff'}],[62,'YAVRULARI ZORLAR',null,{bg:'#fff'}]]);}
  if(t<ST[65]){s+=shipA(1300,700,1.1,t)+soar(t,600,280,40,0.5,1.1);s+=okm(600,560,t,ST[63]+1);if(t>=ST[64])s+=pill('AĞIR OLTA',500,700,t,ST[64]+0.3,{bg:'#fff',size:40})+pill('GECE AVI',500,820,t,ST[64]+1.5,{bg:'#c88aff',col:'#fff',size:40});return s+pillSeq(t,[[63,'RENKLİ KUŞ KORKULUKLARI',null,{bg:'#b8f08a'}],[64,'AKILLI BALIKÇILIK',null,{bg:'#fff'}]]);}
  s=`<rect width="${VW}" height="${VH}" fill="#5aa0d0"/>`;if(t<ST[66]){for(let i=0;i<6;i++)s+=`<g transform="translate(${360+i*240},${620+Math.sin(t*2+i)*10})">${personL(0,0,0.8,{t:t+i,arm:1,shirt:['#ff7a59','#ffd23f','#7ee0ff','#b8f08a','#c88aff','#ff9fb3'][i]})}</g>`;s+=lbl('ÜLKELERİN SÖZÜ',960,300,60,'#fff');}
  else{s=seaA(t);const x=wX(t,ST[66],160,-300,2200);s+=A(x,360,0.6,{t,fly:1})+`<rect x="${x-20}" y="${340}" width="40" height="20" rx="4" fill="#ff7a59" stroke="${K}" stroke-width="3"/>`;s+=`<path d="M${x-500},380 Q${x-250},300 ${x},360" stroke="#ffd23f" stroke-width="5" stroke-dasharray="12 10" fill="none"/>`+lbl('MİNİK CİHAZ',960,600,52,'#fff');}
  return s+pillSeq(t,[[65,'ULUSLARARASI ANLAŞMA',null,{bg:'#ffd23f'}],[66,'YOLLARI İZLENİYOR',null,{bg:'#7ee0ff'}]]);}
function alEnd(t){let s=islandA(t,{dusk:t<ST[74]});
  if(t<ST[69]){s+=A(1450,760,0.9,{t,bob:1});s+=bigText('HADİ TOPARLAYALIM!',760,300,76,t,ST[67],{col:'#fff'});[['ADADA BİR YUMURTA',ST[67]+2],['PAMUK YAVRU',ST[67]+5],['9 AY BEKLEDİN',ST[68]+0.3],['ÇIRPMADAN UÇTUN',Wf(68,'çırpmadan')],['DANS ETTİN!',Wf(68,'dans')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1000:480,440+Math.floor(i/2)*110,t,tt,{bg:['#ffc89a','#fff','#ffd23f','#7ee0ff','#ff9fb3'][i],size:34}));return s;}
  if(t<ST[74]){s+=soar(t,1450,360,50,0.4,1);s+=chapter('NE YAPABİLİRİZ?',t,ST[69],'#b8f08a');s+=pill('ÇÖP ATMA, PLASTİK TOPLA',760,380,t,ST[69]+0.2,{bg:'#fff',size:38})+pill('BALIĞIN NEREDEN GELDİĞİNİ SOR',760,500,t,ST[70]+0.2,{bg:'#7ee0ff',size:34})+pill('ALBATROS DANSI YAP!',760,620,t,ST[71]+0.2,{bg:'#ff9fb3',size:40})+pill('OKYANUSUN BEKÇİSİ OL',760,740,t,ST[72]+0.2,{bg:'#b8f08a',size:40});if(t>=ST[71]&&t<ST[72])s+=`<g transform="translate(1450,980)">${personL(0,0,1,{t,arm:Math.abs(Math.sin(t*3))})}</g>`;return s;}
  s+=A(700,780,0.8,{t,dance:1})+A(1100,780,0.8,{t:t+0.5,flip:1,dance:1})+soar(t,1500,250,40,0.4,1.2);s+=conf(t)+bigText('ALBATROS!',960,330,150,t,ST[74]+0.1,{col:'#fff'});return s;}
runFramesL([[0,alIsland],[ST[7]-0.3,alChick],[ST[25]-0.3,alFly],[ST[42]-0.3,alDance],[ST[59]-0.3,alThreat],[ST[67]-0.3,alEnd]],'ALBATROS');
