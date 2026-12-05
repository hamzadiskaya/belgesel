setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
function conf(t){let s='';for(let i=0;i<20;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd166','#ff7a59','#7ee0ff','#b8f08a'][i%4]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
const H=(x,y,s,o)=>`<g transform="translate(${x},${y}) rotate(90)">${squid(0,0,s,Object.assign({still:1},o))}</g>`; // yatay kalamar (manto sağda)
// 0-1 giriş
function lIntro(t){let s=deepL(t,0.6);
  const u=ease(ph(t,0.2,3));s+=H(lerp(-700,900,u),560,0.6,{t,swim:u<1?1:0,look:[0.2,-0.6]});
  s+=bigText('DEV KALAMAR',960,250,150,t,0.8,{col:'#ff8a6a',until:E(1)});
  s+=bigText('derinlerin gizemli devi',960,350,64,t,1.4,{col:'#bafcff',until:E(1)});
  return s;}
// 2-4 yumurtalar
function lEggs(t){let s=deepL(t,0.5);
  s+=eggs(760,520,1.1,t,46);
  s+=chapter('YUMURTA',t,ST[2]);
  const k=pop(t,Wf(2,'kum'),0.45);if(k>0)s+=`<g transform="translate(1450,420) scale(${k})"><circle r="210" fill="#0b2a4a" stroke="#fff" stroke-width="10"/><circle cx="-50" r="34" fill="#fffaf0" stroke="#c7b99a" stroke-width="4"/><circle cx="70" cy="20" r="26" fill="#e8d6a8" stroke="#a8925e" stroke-width="4"/><text x="-50" y="80" text-anchor="middle" font-size="30" fill="#fff" font-family="B" font-weight="800">yumurta</text><text x="70" y="90" text-anchor="middle" font-size="30" fill="#fff" font-family="B" font-weight="800">kum</text><text y="160" text-anchor="middle" font-size="38" fill="#ffd166" font-family="B" font-weight="800">1 mm kadar</text></g>`;
  if(t>ST[3]&&t<ST[4]){s+=pill('MİLYONLARCA YUMURTA',960,200,t,Wf(3,'milyonlarca'),{bg:'#ffd166',size:58});s+=bigText('5 KİLODAN FAZLA!',960,860,58,t,Wf(3,'beş'),{col:'#fff'});}
  if(t>ST[4]){const c=Wf(4,'çıt');s+=bigText('ÇIT!',760,250,120,t,c,{col:'#ffd166'});if(t>c+0.4)s+=squid(760+Math.sin(t)*20,560,0.16,{t,look:[0,0.3]});}
  return s;}
// 5-7 yavru
function lBaby(t){let s=deepL(t,0.5)+plankton(t,34);
  s+=squid(900+Math.sin(t*0.8)*60,520,0.3,{t,look:[Math.sin(t),0.2]});
  s+=chapter('YAVRU',t,ST[5],'#b8f08a');
  s+=pill('ÇOK KÜÇÜK',960,150,t,Wf(5,'küçüksün'),{bg:'#ffd166',size:60,until:ST[6]});
  if(t>ST[6]&&t<ST[7]) s+=pill('MİNİK CANLILAR = YEMEK',960,150,t,Wf(6,'minik'),{bg:'#b8f08a',size:56});
  if(t>ST[7]){s+=pill('ÇOK NADİR GÖRÜLDÜ',960,150,t,ST[7]+0.2,{bg:'#ff9fb3',size:56});
    const k=pop(t,Wf(7,'Yeni'),0.45);if(k>0)s+=`<g transform="translate(1550,560) scale(${k})"><circle r="170" fill="#1f7fb0" stroke="#fff" stroke-width="8"/><path d="M-40,-90 q30,10 40,50 q10,30 -10,40 q20,30 -20,70 q-30,10 -20,-30 q-30,-40 0,-60 q-20,-30 10,-70Z" fill="#7ac74f" stroke="${K}" stroke-width="4"/><path d="M0,-30 l0,-40" stroke="#ff5b5b" stroke-width="8"/><circle cy="-80" r="16" fill="#ff5b5b" stroke="${K}" stroke-width="4"/><text y="220" text-anchor="middle" font-size="40" fill="#fff" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">YENİ ZELANDA</text></g>`;}
  return s;}
// 8-11 büyüme
function lGrow(t){let s=deepL(t,0.5);
  const g=ease(ph(t,ST[8],ST[10]+1));
  s+=H(lerp(1100,1050,g),470,lerp(0.12,0.55,g),{t,look:[0.3,0]});
  s+=chapter('BÜYÜME',t,ST[8],'#7ee0ff');
  if(t<ST[10]) s+=pill(t<ST[9]?'BÜYÜYORSUN':'~3 YAŞINDA YETİŞKİN',960,150,t,t<ST[9]?ST[8]+0.2:Wf(9,'üç'),{bg:'#ffd166',size:60});
  if(t>ST[10]&&t<ST[11]){s+=pill('YETİŞKİN',960,150,t,ST[10]+0.2,{bg:'#ffd166',size:60});s+=bus(960,880,0.75)+bigText('NEREDEYSE OTOBÜS KADAR!',960,760,52,t,Wf(10,'otobüsü'),{col:'#fff'});}
  if(t>ST[11]){s+=pill('KAÇ YIL YAŞAR?',960,150,t,ST[11]+0.2,{bg:'#ff9fb3',size:60});s+=bigText('?',300,500,220,t,ST[11]+0.4,{col:'#ffd166'});s+=bigText('HÂLÂ ARAŞTIRILIYOR',960,860,60,t,Wf(11,'araştırıyor'),{col:'#fff'});}
  return s;}
// 12-16 vücut
function lBody(t){let s=deepL(t,0.4);
  const grab=t>ST[15]&&t<ST[16]?ph(t,ST[15],ST[15]+1):0;
  s+=H(1180,500,0.58,{t,look:[0.5,0.2],grab});
  s+=chapter('VÜCUDUN',t,ST[12],'#ff8a6a');
  const lab=(txt,x,y,t0,c='#fff')=>pill(txt,x,y,t,t0,{bg:c,size:42});
  if(t>ST[13]&&t<ST[15]){s+=lab('MANTO',1450,260,Wf(13,'manto'),'#ff8a6a');s+=lab('YÜZGEÇ',1700,420,Wf(13,'yüzgecin'),'#ffd166');}
  if(t>ST[14]&&t<ST[16]){s+=lab('8 KOL',700,330,Wf(14,'Sekiz'),'#ff8a6a');s+=lab('2 AVLAMA KOLU',500,700,Wf(14,'avlama'),'#ffd166');}
  if(t>ST[15]&&t<ST[16]){const k=pop(t,Wf(15,'kürek'),0.4);if(k>0)s+=`<g transform="translate(420,330) scale(${k})"><circle r="170" fill="#fff" stroke="${K}" stroke-width="8"/><ellipse rx="60" ry="120" fill="#d9473a" stroke="${K}" stroke-width="6"/>${Array.from({length:8},(_,i)=>`<circle cx="${i%2?18:-18}" cy="${-90+i*25}" r="14" fill="#ffd3c4" stroke="${K}" stroke-width="3"/>`).join('')}<text y="220" text-anchor="middle" font-size="40" fill="#fff" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">VANTUZLU KÜREK</text></g>`;}
  if(t>ST[16]){const k=pop(t,ST[16]+0.2,0.45);if(k>0){s+=`<g transform="translate(480,480) scale(${k})"><circle r="230" fill="#fff" stroke="${K}" stroke-width="10"/><circle r="140" fill="#ffd3c4" stroke="${K}" stroke-width="8"/><circle r="80" fill="#f2a58e" stroke="${K}" stroke-width="6"/>`;for(let i=0;i<18;i++){const a=i/18*Math.PI*2;s+=`<path d="M${Math.cos(a)*118},${Math.sin(a)*118} L${Math.cos(a+0.08)*142},${Math.sin(a+0.08)*142} L${Math.cos(a+0.17)*118},${Math.sin(a+0.17)*118}Z" fill="#fff" stroke="${K}" stroke-width="3"/>`;}s+=`<text y="290" text-anchor="middle" font-size="46" fill="#fff" stroke="${K}" stroke-width="7" paint-order="stroke" font-family="B" font-weight="800">DİŞLİ HALKA</text></g>`;}}
  return s;}
// 17-20 gaga ve beyin
function lBeak(t){let s=deepL(t,0.4);
  if(t<ST[19]){s+=H(1250,500,0.5,{t,look:[0.3,0]});s+=beak(560,480,1.6,t);s+=chapter('GİZLİ AĞIZ',t,ST[17],'#d8b4ff');
    s+=pill('PAPAĞAN GAGASI GİBİ',560,170,t,Wf(17,'papağan'),{bg:'#d8b4ff',size:54});
    if(t>ST[18]) s+=bigText('KES KES KES!',560,800,70,t,ST[18]+0.3,{col:'#ffd166'});}
  else{s+=brainDiagram(820,540,1.1,t,true);s+=pill('YEMEK BORUSU BEYİNDEN GEÇER!',960,110,t,Wf(19,'beyninin')-0.6,{bg:'#ffc2d1',size:50});
    if(t>ST[20]){s+=`<g transform="translate(1500,520)">`+`<circle r="${80*pop(t,ST[20]+0.3,0.4)}" fill="#7ac74f" stroke="${K}" stroke-width="6"/>`+`</g>`+xmarkL(1500,520,t,ST[20]+0.6)+bigText('KÜÇÜK KÜÇÜK!',1500,780,64,t,Wf(20,'küçük'),{col:'#fff'});}}
  return s;}
function xmarkL(x,y,t,t0){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k})"><path d="M-90,-90 L90,90 M90,-90 L-90,90" stroke="#ff3b3b" stroke-width="26" stroke-linecap="round"/></g>`;}
// 21-22 kalpler, kan
function lHearts(t){let s=deepL(t,0.4);
  s+=H(1300,560,0.45,{t,look:[0.2,0]});
  s+=chapter('3 KALP',t,ST[21],'#ff9fb3');
  [[280,'solungaç'],[580,'solungaç'],[880,'vücut']].forEach(([x,l],i)=>{const k=pop(t,Wf(21,i<2?'İkisi':'biri')+i*0.2,0.35);if(k>0)s+=`<g opacity="${k}">${heartIcon(x,420,1.3,t+i*0.3,i<2?'#ff8fab':'#ff5b7a',l.toUpperCase())}</g>`;});
  if(t>ST[22]){const k=pop(t,Wf(22,'mavi'),0.4);if(k>0)s+=`<g transform="translate(560,760) scale(${k})"><path d="M0,-70 C34,-24 52,10 52,34 C52,66 28,86 0,86 C-28,86 -52,66 -52,34 C-52,10 -34,-24 0,-70Z" fill="#3b82f6" stroke="#fff" stroke-width="7"/></g>`+bigText('MAVİ KAN = BAKIR',900,800,56,t,Wf(22,'bakır'),{col:'#8ec5ff'});}
  return s;}
// 23-29 gözler
function lEyes(t){let s=deepL(t,t>ST[29]?1:0.4);
  if(t<ST[27]){const z=lerp(1,2.3,ease(ph(t,ST[23],ST[23]+1.6)));s+=camL(squid(960,440,0.6,{t,look:[Math.sin(t*0.8)*0.5,0.2]}),z,960,457);
    s+=chapter('GÖZLER',t,ST[23],'#ffd166');
    if(t>ST[24]&&t<ST[25]){const k=pop(t,Wf(24,'tabağı'),0.45);if(k>0)s+=`<g transform="translate(1500,820) scale(${k})"><ellipse rx="200" ry="70" fill="#fff" stroke="${K}" stroke-width="8"/><ellipse rx="130" ry="42" fill="#eef3f7" stroke="#c7d0d8" stroke-width="5"/><text y="130" text-anchor="middle" font-size="50" fill="#fff" stroke="${K}" stroke-width="7" paint-order="stroke" font-family="B" font-weight="800">TABAK KADAR!</text></g>`;s+=pill('EN BÜYÜK GÖZLER',400,820,t,Wf(24,'büyük'),{bg:'#ffd166',size:50});}
    if(t>ST[25]){s+=football(1550,780,lerp(0.3,0.9,pop(t,Wf(25,'futbol'),0.4)))+pill('~27 cm',400,820,t,ST[25]+0.2,{bg:'#ffd166',size:60})+bigText('TOPTAN BÜYÜK!',1550,980,54,t,Wf(25,'futbol')+0.3,{col:'#fff'});}
    if(t>ST[26]) s+=bigText('NEDEN?',960,860,90,t,ST[26]+0.2,{col:'#ffd166'});
  } else if(t<ST[29]){
    s+=`<rect width="${VW}" height="${VH}" fill="#000" opacity="${0.4*ph(t,ST[27],ST[27]+1)}"/>`;
    s+=squid(700,400,0.5,{t,look:[0.5,0.3]});
    s+=depthMeter(1400,170,t,0,1000,lerp(0,650,ease(ph(t,ST[27],ST[28]+1.5))));
    s+=pill(t<ST[28]?'ÇOK KARANLIK':'300 - 1000 METRE',700,110,t,t<ST[28]?ST[27]+0.2:ST[28]+0.2,{bg:'#2b3a55',col:'#fff',size:52});
  } else {
    s+=squid(960,400,0.5,{t,look:[Math.sin(t),0.2]})+jelly(360,380,0.7,t)+jelly(1560,320,0.6,t+2,'#d86bff')+jelly(1650,760,0.45,t+1)+jelly(280,800,0.4,t+3,'#d86bff');
    s+=pill('BİYOLÜMİNESANS',960,110,t,Wf(29,'biyolüminesans'),{bg:'#7ee0ff',size:56});
  }
  return s;}
// 30-34 avlanma
function lHunt(t){let s=deepL(t,0.5);
  const shoot=Wf(33,'şap'), caught=t>shoot+0.5;
  const sx=lerp(2300,1300,ease(ph(t,ST[31],ST[32]+1)));
  if(!caught) s+=school(sx,560,t,12,0.6,-1); else s+=school(sx-100+(t-shoot)*-200,560,t,11,0.6,-1);
  const grab=t>shoot&&t<ST[34]+1?1:0;
  s+=H(lerp(420,600,grab?1:0),540,0.5,{t,look:[0.8,0],grab});
  if(caught&&t<E(34)){const u=ease(ph(t,shoot+0.5,ST[34]+1.5));s+=fish(lerp(1400,700,u),lerp(560,540,u),0.6,t,'#9cc7e8',1);}
  s+=chapter('AV ZAMANI',t,ST[30],'#ff9a3c');
  if(t<ST[31]) s+=pill('BALIK + KALAMAR',960,110,t,Wf(30,'balıklarla'),{bg:'#ff9a3c',size:56});
  if(t>ST[32]&&t<ST[33]) s+=pill('YALNIZ AVCI',960,110,t,Wf(32,'yalnız'),{bg:'#2b3a55',col:'#fff',size:64})+bigText('ŞŞŞT...',420,250,70,t,ST[32]+0.3,{col:'#bafcff'});
  if(t>ST[33]&&t<ST[34]) s+=burst(1100,400,150,t,shoot,'#ffd166',{until:ST[34]})+bigText('ŞAP!',1100,425,110,t,shoot,{until:ST[34]});
  if(t>Wf(34,'Afiyet')) s+=bigText('AFİYET OLSUN!',960,200,80,t,Wf(34,'Afiyet'),{col:'#ffd166'});
  return s;}
// 35-46 kaşalot
function lWhale(t){const glow=t>ST[39]?1:0.4;let s=deepL(t,glow,{top:t>ST[46]});
  const wIn=ease(ph(t,ST[35],ST[36]+0.5)), up=ease(ph(t,ST[46],E(46)+0.5));
  const wx=lerp(2700,1400,wIn)+up*-200, wy=lerp(420,-500,up);
  const talk=[37,42,45].some(i=>t>ST[i]&&t<E(i));
  if(t>ST[39]&&t<ST[43]){for(let i=0;i<10;i++){const a=i/10*Math.PI*2+t*0.5,b=0.6+0.4*Math.sin(t*6+i);s+=`<circle cx="${(wx+Math.cos(a)*460).toFixed(0)}" cy="${(wy+Math.sin(a)*200).toFixed(0)}" r="60" fill="url(#gBio)" opacity="${b.toFixed(2)}"/>`;}}
  s+=whale(wx,wy,0.7,{t,flip:1,expr:t>ST[45]?'tired':t>ST[42]?'search':'sly',scars:t>ST[44]?ph(t,ST[44],ST[44]+1):0,mouth:talk?Math.abs(Math.sin(t*6))*0.8:0});
  if(t>ST[37]&&t<ST[41]) s+=sonar(wx-300,wy+40,t,ST[37],-1);
  const esc=ease(ph(t,Wf(41,'roket')-0.4,E(41)+0.3)), back=ease(ph(t,ST[43],ST[43]+1.2));
  const qx=lerp(lerp(700,-500,esc),600,back), qy=lerp(lerp(560,700,esc),640,back);
  s+=H(qx,qy,0.45,{t,swim:esc>0&&back<1?1:0,grab:t>ST[43]&&t<ST[45]?1:0,look:t>ST[39]&&t<ST[41]?[0.8,-0.6]:[0.6,-0.3],scared:t>ST[35]&&t<ST[41]});
  if(t>ST[36]+0.2&&t<ST[47]) s+=tag('KAŞALOT',1300,110,t,ST[36]+0.2,'#4b525c');
  s+=chapter('KAŞALOT GELİYOR',t,ST[35],'#9fb3c8');
  if(t>ST[37]&&t<ST[39]) s+=bigText('KLİK KLİK',800,300,80,t,ST[37]+0.1,{col:'#9ff0ff'});
  if(t>ST[38]&&t<ST[39]) s+=pill('SESLE YÖN BULMA',600,110,t,ST[38]+0.2,{bg:'#9ff0ff',size:52});
  if(t>ST[39]&&t<ST[41]) s+=pill('IŞIKLAR = UYARI!',600,110,t,ST[39]+0.3,{bg:'#7ee0ff',size:54});
  if(t>ST[41]&&t<ST[43]) s+=bigText('ROKET GİBİ!',700,300,96,t,Wf(41,'roket'),{col:'#fff'});
  if(t>ST[43]&&t<ST[45]) s+=pill('KARŞI KOY!',600,110,t,ST[43]+0.2,{bg:'#ff7a59',col:'#fff',size:56});
  if(t>ST[44]&&t<ST[45]) s+=pill('VANTUZ İZLERİ',600,110,t,Wf(44,'izler'),{bg:'#ffd166',size:56});
  if(t>ST[46]) s+=pill('NEFES ALMAYA',600,110,t,ST[46]+0.2,{bg:'#7ee0ff',size:56});
  return s;}
// 47-49 Kraken
function lKraken(t){
  if(t<ST[49]){let s=storyWaves(t);
    s+=`<g opacity=".85">`+[0,1,2,3].map(i=>{const rise=ease(ph(t,ST[47]+0.8+i*0.3,ST[47]+2+i*0.3));const x=600+i*230;const h=rise*(260+i*30);return `<path d="M${x},700 Q${x-60+Math.sin(t*2+i)*30},${700-h*0.6} ${x+20},${700-h}" stroke="#2a1a3a" stroke-width="${46-i*4}" fill="none" stroke-linecap="round"/>`;}).join('')+`</g>`;
    s+=ship(1300,560,0.9,t);
    s+=`<rect width="${VW}" height="${VH}" fill="#f3e2b8" opacity=".18"/>`;
    s+=chapter('KRAKEN EFSANESİ',t,ST[47],'#e8c58a');
    if(t>ST[48]) s+=pill('ESİNLENMİŞ OLABİLİR',960,180,t,ST[48]+0.2,{bg:'#e8c58a',size:56});
    s+=`<rect x="12" y="12" width="${VW-24}" height="${VH-24}" rx="40" fill="none" stroke="#f3e2b8" stroke-width="24"/>`;
    return s;}
  let s=deepL(t,0.6);s+=squid(960,420,0.55,{t,look:[0,0.3],blink:(t*0.7%1)>0.9?1:0});
  s+=pill('CANAVAR DEĞİL!',960,110,t,ST[49]+0.2,{bg:'#b8f08a',size:62});s+=bigText('GİZEMLİ',1450,600,80,t,Wf(49,'gizemli'),{col:'#ffd166'});
  return s;}
// 50-52 tarih
function lHist(t){let s=deepL(t,0.5);
  if(t<ST[51]){s+=`<g transform="translate(960,520)"><rect x="-420" y="-260" width="840" height="520" rx="20" fill="#f4ead4" stroke="${K}" stroke-width="8"/><text y="-170" text-anchor="middle" font-size="54" fill="#5a3d1e" font-family="B" font-weight="800">UZUN YILLAR</text><text y="-110" text-anchor="middle" font-size="40" fill="#5a3d1e" font-family="B" font-weight="800">sadece kıyıya vuranlardan bilindi</text><g transform="translate(0,90) rotate(90) scale(0.28)">${squid(0,0,1,{t:0,still:1,blink:1})}</g></g>`;s+=chapter('KEŞİF',t,ST[50],'#e8c58a');}
  else{s+=squid(560,420,0.5,{t,look:[0.7,0]});
    const k=pop(t,Wf(51,'2004'),0.45);if(k>0)s+=`<g transform="translate(1350,400) scale(${k})"><rect x="-170" y="-110" width="340" height="210" rx="30" fill="#2b2b2b" stroke="#fff" stroke-width="8"/><circle r="70" fill="#4fe3ff" stroke="#fff" stroke-width="8"/><circle r="30" fill="#0b2a4a"/><rect x="-140" y="-150" width="90" height="44" rx="10" fill="#2b2b2b" stroke="#fff" stroke-width="6"/><circle cx="125" cy="-70" r="12" fill="#ff5b5b"/></g>`;
    s+=pill('2004 · JAPONYA · İLK FOTOĞRAF',960,110,t,Wf(51,'2004'),{bg:'#ffd166',size:46,until:ST[52]});
    if(t>ST[52]){s+=pill('2012 · İLK VİDEO',960,110,t,Wf(52,'2012'),{bg:'#7ee0ff',size:54});const k2=pop(t,Wf(52,'elektronik'),0.4);if(k2>0){s+=`<g transform="translate(1350,800) scale(${k2})">`;for(let i=0;i<10;i++){const a=i/10*Math.PI*2+t*2;s+=`<circle cx="${(Math.cos(a)*70).toFixed(0)}" cy="${(Math.sin(a)*70).toFixed(0)}" r="14" fill="#4fe3ff" opacity="${0.4+0.6*Math.abs(Math.sin(t*5+i))}"/>`;}s+=`<circle r="40" fill="#0b2a4a" stroke="#4fe3ff" stroke-width="6"/><text y="140" text-anchor="middle" font-size="36" fill="#fff" stroke="${K}" stroke-width="5" paint-order="stroke" font-family="B" font-weight="800">IŞIKLI YEM</text></g>`;}}}
  return s;}
// 53 koloso
function lColossal(t){let s=deepL(t,0.5);
  s+=squid(620,400,0.5,{t,look:[0.5,0]});
  s+=`<g filter="hue-rotate(0)">${squid(1320,430,0.5*1.1,{t,look:[-0.5,0]}).replace(/url\(#gSquid\)/g,'#a8508c').replace(/#d9473a/g,'#8e3a75').replace(/#c93d33/g,'#7a2f63')}</g>`;
  s+=tag('DEV KALAMAR',420,110,t,ST[53]+0.2,'#d9473a')+tag('KOLOSO KALAMAR',1150,110,t,Wf(53,'koloso'),'#8e3a75');
  s+=bigText('DAHA KISA',1320,820,60,t,Wf(53,'kısa'),{col:'#fff'})+bigText('AMA DAHA AĞIR!',1320,900,60,t,Wf(53,'ağır'),{col:'#ffd166'});
  return s;}
// 54-55 özet
function lSum(t){let s=deepL(t,0.6);
  s+=squid(1500,420,0.55,{t,look:[-0.4,0.2]});
  s+=bigText('HADİ TOPARLAYALIM!',700,170,80,t,ST[54],{col:'#fff'});
  [['KUM TANESİ YUMURTA',Wf(54,'Kum')],['DEV BİR HAYVAN',Wf(54,'dev')],['10 KOL',Wf(55,'On')],['TABAK GÖZLER',Wf(55,'tabak')],['3 KALP + MAVİ KAN',Wf(55,'üç')],['KAŞALOTTAN KAÇIŞ',Wf(55,'Kaşalottan')]].forEach(([tx,tt],i)=>{s+=pill(tx,i%2?960:440,320+Math.floor(i/2)*150,t,tt,{bg:['#ffd166','#ff8a6a','#7ee0ff','#b8f08a','#ff9fb3','#d8b4ff'][i],size:42});});
  return s;}
// 56-58 koruma
function lProtect(t){
  if(t<ST[58]){let s=deepL(t,0.4);
    for(let i=0;i<7;i++){const u=((t-ST[56])*0.12+rnd(i+700))%1;const x=200+rnd(i+701)*1500;s+=i%2?bottle(x,lerp(-100,900,u),0.9,u*200):bag(x,lerp(-100,900,u),0.9,t+i);}
    s+=squid(1500,380,0.42,{t,look:[-0.6,-0.6],scared:1});
    s+=chapter('OKYANUSU KORU',t,ST[56],'#b8f08a');
    if(t>ST[57]){s+=pill('PLASTİK DENİZE ATILMAZ',800,110,t,ST[57]+0.2,{bg:'#ff7a59',col:'#fff',size:52});}
    return s;}
  let s=beach(t);
  const pick=ph(t,ST[58]+0.5,E(58));
  [[500,820],[800,860],[1100,830]].forEach(([x,y],i)=>{const u=ease(ph(pick,i*0.25,i*0.25+0.4));s+=bottle(lerp(x,1550,u),lerp(y,760,u)-Math.sin(u*Math.PI)*200,0.9*(1-u*0.5),u*300);});
  s+=binIcon(1600,830,1.0);
  s+=pill('SEN DE YARDIM ET!',960,110,t,ST[58]+0.2,{bg:'#b8f08a',size:60});
  if(pick>0.9) s+=bigText('AFERİN!',960,400,100,t,E(58)-0.6,{col:'#ffd166'});
  return s;}
// 59-60 final
function lEnd(t){let s=deepL(t,0.9);
  s+=squid(960,420,0.55,{t,look:[0,0.3]})+jelly(380,420,0.6,t)+jelly(1560,380,0.55,t+2,'#d86bff');
  if(t<ST[60]) s+=bigText('SIRLARLA DOLU',960,170,80,t,Wf(59,'sırlarla'),{col:'#bafcff'});
  else s+=conf(t)+bigText('DEV KALAMAR!',960,170,130,t,ST[60]+0.1,{col:'#ff8a6a'});
  return s;}
runFramesL([[0,lIntro],[ST[2]-0.3,lEggs],[ST[5]-0.3,lBaby],[ST[8]-0.3,lGrow],[ST[12]-0.3,lBody],[ST[17]-0.3,lBeak],[ST[21]-0.3,lHearts],[ST[23]-0.3,lEyes],[ST[30]-0.3,lHunt],[ST[35]-0.3,lWhale],[ST[47]-0.3,lKraken],[ST[50]-0.3,lHist],[ST[53]-0.3,lColossal],[ST[54]-0.3,lSum],[ST[56]-0.3,lProtect],[ST[59]-0.3,lEnd]],'DERİNLERİN DEVİ 🦑');
