setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#c8a878'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,140,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
function okm(x,y,t,t0){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k})"><path d="M-60,0 L-15,45 L70,-50" stroke="#3ac83a" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
function wX(t,t0,sp,a,b){return a+((t-t0)*sp)%(b-a);}
const BE=beeeater;
function flyB(t,i,y,sc,sp=160){const x=((t*sp+i*400)%(VW+600))-300;return BE(x,y+Math.sin(t*2+i)*30,sc,{t:t+i,fly:1});}
function rings(t,x,y,c='#ffd23f'){let s='';for(let i=0;i<3;i++){const r=((t*1.5+i/3)%1)*150;s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="5" opacity="${1-r/150}"/>`;}return s;}
const M=(x,y,s,o)=>meerkat(x,y,s*1.35,o);
function fam(t,n,x0,y,dx,o={}){let s='';for(let i=0;i<n;i++)s+=M(x0+i*dx,y+(i%2)*10,o.sc||0.9,Object.assign({t:t+i*0.7,flip:o.flip&&i%2},o,{look:o.look!=null?Math.sin(t+i)*0.6:undefined}));return s;}
// 0-9 yeraltı
function mkBurrow(t){let s;
  if(t<ST[1]){s=kalahari(t,{holes:1,mound:300});const k=EZ(t/(ST[1]-0.2));s+=M(lerp(-200,900,k),830,1.3,{t,run:k<1,stand:k>=1,look:Math.sin(t*2)});s+=bigText('MİRKET',960,260,150,t,0.6,{col:'#fff',until:E(0)+0.3})+bigText('çölün küçük nöbetçisi',960,380,56,t,1.2,{col:'#ffd23f',until:E(0)+0.3});return s;}
  if(t<ST[3]||t>=ST[5]){s=burrowM(t);if(t>=ST[5]){s+=M(1300,690,1,{t,sleep:t<ST[8]&&t>=ST[6]});const n=t>=ST[7]?4:1;for(let i=0;i<n;i++)s+=M(1220+i*60,700+(i%2)*10,0.45,{t:t+i,pup:1,sleep:1});if(t>=ST[5]&&t<ST[6])s+=rings(t,1240,680);if(t>=ST[8]&&t<ST[9])s+=heartIcon(1300,520,pop(t,ST[8]+0.4,0.4),t);if(t>=ST[9])s+=M(200,150,0.8,{t,stand:1,look:Math.sin(t*1.5)});}
    else s+=`<g transform="translate(1360,640)">${M(0,40,1,{t,sleep:1})}</g>`+lbl('SERİN VE GÜVENLİ',960,420,52,'#fff');
    return s+pillSeq(t,[[1,'TOPRAĞIN ALTINDA BİR YUVA',null,{bg:'#ffc89a'}],[2,'GÜNEŞTEN VE RÜZGÂRDAN UZAK',null,{bg:'#fff',size:42}],[5,'0 GÜN: ÇIPLAK VE MİNİCİK',null,{bg:'#ff9fb3'}],[6,'GÖZLER, KULAKLAR KAPALI',null,{bg:'#fff'}],[7,'3-4 KARDEŞ: BİR YUMAK!',null,{bg:'#ffd23f'}],[8,'SÜT VE UYKU',null,{bg:'#ff9fb3'}],[9,'TÜNEL BAŞINDA NÖBETÇİ',null,{bg:'#7ee0ff'}]]);}
  s=`<rect width="${VW}" height="${VH}" fill="#5aa0d0"/><g transform="translate(960,560) scale(1.6)"><path d="M-260,-300 Q0,-340 260,-300 Q300,-100 180,60 Q60,260 -20,300 Q-120,200 -180,40 Q-300,-100 -260,-300Z" fill="#d8b070" stroke="${K}" stroke-width="4"/></g>`;s+=`<ellipse cx="900" cy="560" rx="220" ry="150" fill="#e0905a" opacity=".85" stroke="${K}" stroke-width="4"/>`+lbl('KALAHARİ',900,570,60,'#fff')+lbl('NAMİBYA',640,420,36,'#1d1a16')+lbl('BOTSVANA',1180,420,36,'#1d1a16');
  if(t>=ST[4])s+=`<g transform="translate(1550,360)"><circle r="60" fill="#ffd23f" stroke="${K}" stroke-width="5"/></g><g transform="translate(1550,700)"><circle r="50" fill="#f4f0d8" stroke="${K}" stroke-width="5"/><circle cx="20" cy="-10" r="46" fill="#5aa0d0"/></g>`+lbl('SICAK',1550,470,40,'#fff')+lbl('SOĞUK',1550,800,40,'#fff');
  return s+pillSeq(t,[[3,'GÜNEY AFRİKA: KALAHARİ',null,{bg:'#ffc89a'}],[4,'GÜNDÜZ SICAK, GECE SOĞUK',null,{bg:'#fff'}]]);}
// 10-31 aile, ilk çıkış, nöbetçi
function mkFamily(t){let s;
  if(t<ST[16]){s=burrowM(t);s+=M(1300,690,1,{t});for(let i=0;i<3;i++)s+=M(1200+i*70,705,0.5,{t:t+i,pup:1,eyes:t<ST[10]+1.5?0:1});
    if(t>=ST[11]){const n=t>=ST[12]?7:3;for(let i=0;i<n;i++)s+=M(500+i*110,560+(i%2)*20,0.6,{t:t+i,walk:1});}
    if(t>=ST[12]&&t<ST[13])s+=lbl('~20 MİRKET!',900,400,60,'#ffd23f');
    if(t>=ST[14])s+=M(1100,690,0.8,{t,stand:1,look:Math.sin(t)})+heartIcon(1100,420,pop(t,ST[14]+1,0.4),t);
    return s+pillSeq(t,[[10,'10 GÜN: GÖZLER AÇILIYOR',null,{bg:'#7ee0ff'}],[11,'KOCAMAN BİR AİLE!',null,{bg:'#ffd23f'}],[12,'GRUPTA ~20 MİRKET',null,{bg:'#fff'}],[13,'HEPSİ BİRBİRİNE BAKAR',null,{bg:'#ff9fb3'}],[14,'BUGÜNÜN BAKICISI',null,{bg:'#b8f08a'}],[15,'AÇ KALIR, SENİ BIRAKMAZ',null,{bg:'#ff9fb3'}]]);}
  if(t<ST[23]){s=kalahari(t,{holes:1,tree:t>=ST[19]?1:1});const al=t>=Wf(18,'ses')&&t<ST[22];
    if(t<ST[17]){s+=M(lerp(400,560,EZ(t-ST[16])),830,0.5,{t,pup:1,walk:1})+lbl('IŞIK!',560,600,56,'#ffd23f');}
    else{const hide=t>=ST[21]&&t<ST[22]+1.5;if(!hide){for(let i=0;i<3;i++)s+=M(400+i*170+(al?0:Math.sin(t*2+i)*60),830+(i%2)*10,0.5,{t:t+i,pup:1,run:!al,stand:al,look:-0.6});s+=M(1150,820,0.9,{t,stand:1,call:al&&t<ST[20],look:-0.8});}
      else for(let i=0;i<5;i++){const u=(t*2+i/5)%1;s+=`<circle cx="${500+i*200}" cy="${820-u*60}" r="${20+u*20}" fill="#e8b080" opacity="${1-u}"/>`;}
      if(t>=ST[19]&&t<ST[22])s+=eagleM(lerp(1700,700,cl((t-ST[19])/6)),220+Math.sin(t)*30,0.8,t);
      if(t>=ST[18]&&t<ST[20])s+=lbl('İİİİK!',1150,520,64,'#ff3b3b');
      if(t>=ST[22])s+=M(500,840,0.5,{t,pup:1,stand:1,look:Math.sin(t*2)});}
    return s+pillSeq(t,[[16,'3 HAFTA: TÜNELİN AĞZI',null,{bg:'#fff'}],[17,'GÖKYÜZÜ! GÜNEŞ!',null,{bg:'#7ee0ff'}],[18,'SEVİNÇLE KOŞ!',null,{bg:'#b8f08a'}],[19,'KESKİN BİR ÇIĞLIK!',null,{bg:'#ff7a59',col:'#fff'}],[20,'KARTAL!',null,{bg:'#ff7a59',col:'#fff'}],[21,'HOP! TÜNELE!',null,{bg:'#ffd23f'}],[22,'GÜVENDESİN',null,{bg:'#b8f08a'}]]);}
  s=kalahari(t,{mound:1200,holes:0});s+=M(1200,560,1,{t,stand:1,look:t>=ST[25]?Math.sin(t*1.2):0,call:t>=ST[26]&&t<ST[27]&&Math.sin(t*6)>0});
  if(t<ST[26]){if(t>=ST[24])s+=`<path d="M1150,560 q-40,-40 -30,-90" stroke="#ff7a59" stroke-width="6" fill="none" stroke-dasharray="12 8"/>`+lbl('KUYRUK = SANDALYE',700,450,48,'#1d1a16');if(t>=ST[25])s+=`<path d="M1240,370 L1700,240 M1240,370 L1700,500" stroke="#fff" stroke-width="5" stroke-dasharray="20 14" opacity=".8"/>`;}
  else if(t<ST[29]){for(let i=0;i<4;i++)s+=M(300+i*180,860,0.7,{t:t+i,dig:1});if(t<ST[27])s+=lbl('PIT PIT PIT',1200,250,52,'#1d1a16');if(t>=ST[27]&&t<ST[28])s+=lbl('ÖNCE YEMEK, SONRA GÖREV',700,520,48,'#1d1a16');}
  else{if(t<ST[30]){s+=eagleM(600,240,0.7,t)+lbl('GÖK ALARMI: İİİK!',800,520,52,'#ff3b3b');}else if(t<ST[31])s+=`<g transform="translate(500,900)"><path d="M-160,0 Q-80,-40 0,0 Q80,40 160,0" stroke="#5a8a3a" stroke-width="22" fill="none"/><circle cx="170" cy="-4" r="16" fill="#5a8a3a"/></g>`+lbl('YER ALARMI: KRRR!',700,520,52,'#ff7a59');else ['KARTAL','YILAN','ÇAKAL','HER ŞEY YOLUNDA'].forEach((w,i)=>s+=pill(w,500,380+i*110,t,ST[31]+0.3+i*0.5,{bg:['#ff7a59','#b8f08a','#ffc89a','#fff'][i],size:38}));}
  return s+chapter('NÖBETÇİ',t,ST[23],'#7ee0ff')+pillSeq(t,[[23,'TEPEDE NÖBETÇİ',null,{bg:'#7ee0ff'}],[24,'ARKA AYAKLAR ÜSTÜNDE',null,{bg:'#fff'}],[25,'HER YERİ GÖRÜR',null,{bg:'#ffd23f'}],[26,'"HERKES RAHAT!"',null,{bg:'#b8f08a'}],[27,'ÖNCE KARNINI DOYURUR',null,{bg:'#fff'}],[28,'SIRAYLA NÖBET',null,{bg:'#ffc89a'}],[29,'GÖKTEN GELENE BİR SES',null,{bg:'#fff'}],[30,'YERDEN GELENE BAŞKA SES',null,{bg:'#ff7a59',col:'#fff'}],[31,'HER TEHLİKEYE AYRI SES!',null,{bg:'#ffd23f'}]]);}
// 32-53 bir gün
function mkDay(t){let s;
  if(t<ST[37]){s=kalahari(t,{dawn:t<ST[34]+2,holes:1});const n=t<ST[34]?cl(Math.floor((t-ST[33])*1.5)+1,1,6):6;for(let i=0;i<n;i++)s+=M(380+i*190,840,0.85,{t:t+i,stand:1,sun:t>=ST[34],look:t>=ST[34]?0.4:Math.sin(t+i)*0.5});
    if(t>=ST[35]&&t<ST[36])s+=`<circle cx="${380+2*190+4}" cy="${840-80*0.85}" r="70" fill="none" stroke="#ffd23f" stroke-width="7"/>`+lbl('KOYU KARIN = GÜNEŞ PANELİ',960,400,48,'#1d1a16');
    if(t>=ST[36])s+=`<rect x="300" y="520" width="1320" height="420" fill="none" stroke="#fff" stroke-width="10" rx="20"/>`+lbl('ÇIRT!',1500,500,52,'#fff');
    return s+chapter('BİR GÜN',t,ST[32],'#ffd23f')+pillSeq(t,[[32,'GÜNEŞ DOĞMAK ÜZERE',null,{bg:'#ffc89a'}],[33,'SOĞUK! BİRER BİRER ÇIK',null,{bg:'#7ee0ff'}],[34,'GÜNEŞLENME ZAMANI!',null,{bg:'#ffd23f'}],[35,'KARIN GÜNEŞE',null,{bg:'#fff'}],[36,'AİLE FOTOĞRAFI!',null,{bg:'#ff9fb3'}]]);}
  if(t<ST[48]){s=kalahari(t,{treeX:1600});const off=wX(t,ST[37],60,0,400);
    if(t<ST[42]){for(let i=0;i<4;i++)s+=M(1500-i*260-off*0.3,840,0.85,{t:t+i,walk:1,flip:1});s+=M(1500-3*260-off*0.3+120,860,0.5,{t,pup:1,walk:1,flip:1,call:t>=ST[40]});if(t>=ST[40]&&t<ST[42])s+=lbl('VİYK VİYK!',700,560,52,'#ff7a59');if(t>=ST[41])s+=`<g transform="translate(${1500-2*260-off*0.3-110},790)"><path d="M0,0 q20,-10 40,0 q-20,10 -40,0" fill="#f0c0a0" stroke="${K}" stroke-width="3"/></g>`;}
    else if(t<ST[44]){['BÖCEK','SOLUCAN','TERMİT','ÖRÜMCEK','KÖK'].forEach((w,i)=>s+=pill(w,320+i*320,420,t,ST[42]+0.4+i*0.5,{bg:['#ffd23f','#ff9fb3','#ffc89a','#fff','#b8f08a'][i],size:36}));s+=M(900,840,1,{t,dig:1});}
    else{s+=M(900,840,1.1,{t,dig:t>=ST[45]});if(t<ST[45])s+=`<g transform="translate(1100,900)">${[0,1,2].map(i=>`<path d="M${-20+i*20},${-10-i*10} q10,-10 20,0" stroke="#5a3a2a" stroke-width="4" fill="none"/>`).join('')}</g>`+lbl('KOKLA!',1100,620,52,'#1d1a16');if(t>=ST[46]&&t<ST[47])s+=`<circle cx="${900+80*1.1+12}" cy="${840-56*1.1-4}" r="40" fill="none" stroke="#ffd23f" stroke-width="7"/>`+lbl('KOYU GÖZ HALKASI = GÜNEŞ GÖZLÜĞÜ',960,460,42,'#1d1a16');if(t>=ST[47])s+=lbl('KULAKLAR KAPANIR!',960,460,52,'#1d1a16');}
    return s+pillSeq(t,[[37,'YEMEK ZAMANI!',null,{bg:'#b8f08a'}],[38,'BÜYÜKLER ÖNDE',null,{bg:'#fff'}],[39,'ÖZEL YARDIMCIN',null,{bg:'#ff9fb3'}],[40,'"ACIKTIM!"',null,{bg:'#ffd23f'}],[41,'İŞTE SANA BİR LOKMA',null,{bg:'#b8f08a'}],[42,'ÇOĞUNLUKLA BÖCEK',null,{bg:'#fff'}],[43,'KÖKLER, YUMURTALAR',null,{bg:'#ffc89a'}],[44,'SÜPER BURUN',null,{bg:'#7ee0ff'}],[45,'KIVRIK PENÇELERLE KAZ',null,{bg:'#ffd23f'}],[46,'GÖZ ÇEVRESİ KOYU',null,{bg:'#fff'}],[47,'KULAKLAR KAPANIR',null,{bg:'#b8f08a'}]]);}
  s=kalahari(t);if(t<ST[50]){s+=scorpion(1200,880,2,t)+M(700,840,1,{t,stand:t<ST[49],look:0.4});if(t>=ST[49])s+=lbl('DAYANIKLI AMA DİKKATLİ',960,460,48,'#1d1a16');}
  else if(t<ST[53]){s+=`<rect x="300" y="300" width="500" height="260" rx="20" fill="#2a5a3a" stroke="#8a5a2a" stroke-width="14"/>`+lbl('AKREP OKULU',550,380,44,'#fff');s+=M(900,860,1,{t})+M(1250,880,0.6,{t,pup:1,dig:t>=ST[52]});if(t>=ST[51])s+=scorpion(1100,900,1.2,t,1)+lbl('İĞNESİZ',1100,780,40,'#1d1a16');if(t>=ST[52])s+=okm(1500,560,t,ST[52]+1);}
  else{s+=M(800,840,1,{t,stand:1,look:0.3})+M(1050,860,0.6,{t,pup:1,stand:1,look:-0.3});s+=lbl('ÖĞRETEN HAYVANLAR!',960,460,60,'#1d1a16');}
  return s+pillSeq(t,[[48,'AKREP!',null,{bg:'#ff7a59',col:'#fff'}],[49,'KORKMAZ AMA DİKKATLİ',null,{bg:'#fff'}],[50,'BÜYÜKLER DERS VERİR',null,{bg:'#ffd23f'}],[51,'ÖNCE ZARARSIZ AKREP',null,{bg:'#b8f08a'}],[52,'GÜVENLE YAKALA!',null,{bg:'#fff'}],[53,'NADİR ÖĞRETMENLER',null,{bg:'#7ee0ff'}]]);}
// 54-64 öğle, akşam
function mkNoon(t){let s;
  if(t<ST[58]){s=kalahari(t,{holes:t>=ST[56]?1:0});s+=`<rect width="${VW}" height="${VH}" fill="#ff9a40" opacity=".12"/>`;
    if(t<ST[56]){s+=M(900,860,1.1,{t,sleep:t>=ST[55]});if(t<ST[55])for(let i=0;i<4;i++)s+=`<path d="M${600+i*240},${700-((t*60+i*40)%120)} q10,-20 0,-40 q-10,-20 0,-40" stroke="#ff7a59" stroke-width="5" fill="none" opacity=".6"/>`;else s+=lbl('SERİN KUM',900,640,52,'#1d1a16');}
    else{const k=EZ((t-ST[56])/2);s+=M(lerp(200,500,k),840,0.8,{t,run:k<1});if(t>=ST[57])s+=`<path d="M500,840 Q700,1000 900,840 M900,840 Q1100,1000 1300,840" stroke="#3a1a0a" stroke-width="18" fill="none" stroke-dasharray="20 10"/>`+lbl('YERALTI ŞEHRİ',900,620,56,'#1d1a16');}
    return s+chapter('ÖĞLE SICAĞI',t,ST[54],'#ff7a59')+pillSeq(t,[[54,'KUM ÇOK SICAK!',null,{bg:'#ff7a59',col:'#fff'}],[55,'KARNINI SERİN KUMA YATIR',null,{bg:'#7ee0ff'}],[56,'YA DA TÜNELE KAÇ',null,{bg:'#fff'}],[57,'BİRÇOK GİRİŞ',null,{bg:'#ffd23f'}]]);}
  if(t<ST[61]){s=kalahari(t,{dusk:t>=ST[58]+3});if(t<ST[59])s+=fam(t,4,400,840,240,{walk:1,sc:0.8});else{for(let i=0;i<3;i++)s+=M(300+i*150,840,0.85,{t:t+i,stand:1,look:0.6});for(let i=0;i<3;i++)s+=M(1600-i*150,840,0.85,{t:t+i+3,stand:1,flip:1,look:0.6});if(t>=ST[60])s+=lbl('HIRRR!',960,600,64,'#ff7a59');}
    return s+pillSeq(t,[[58,'GÖLGELER UZUYOR',null,{bg:'#ffc89a'}],[59,'KOMŞU AİLE!',null,{bg:'#fff'}],[60,'HERKES KENDİ YOLUNA',null,{bg:'#b8f08a'}]]);}
  if(t<ST[63]){s=kalahari(t,{dusk:1,holes:1});const n=t<ST[62]?5:1;for(let i=0;i<n;i++)s+=M(500+i*100,840-Math.max(0,(t-ST[61]-i*0.8))*40,0.7,{t:t+i,walk:1});s+=M(1300,820,0.9,{t,stand:1,look:Math.sin(t)});if(t>=ST[61]&&t<ST[62])s+=lbl('1, 2, 3, 4, 5...',900,560,52,'#fff');
    return s+pillSeq(t,[[61,'GÜN BATIYOR: SAYIM!',null,{bg:'#ffc89a'}],[62,'NÖBETÇİ EN SON',null,{bg:'#fff'}]]);}
  s=burrowM(t);s+=`<rect width="${VW}" height="140" fill="#141a34"/>`;for(let i=0;i<20;i++)s+=`<circle cx="${rnd(i)*VW}" cy="${rnd(i+3)*120}" r="2" fill="#fff"/>`;for(let i=0;i<6;i++)s+=M(1240+(i%3)*70,640+Math.floor(i/3)*50,0.6,{t:t+i,sleep:1});s+=`<text x="1500" y="500" font-size="60" font-family="B" fill="#fff">z z z</text>`;
  return s+pillSeq(t,[[63,'GECE: KOCAMAN YUMAK',null,{bg:'#c88aff'}],[64,'SICACIK UYKU',null,{bg:'#ff9fb3'}]]);}
// 65-78
function mkGrow(t){let s;
  if(t<ST[69]){s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;s+=`<g transform="translate(820,${880+Math.sin(t*1.5)*4})">${M(0,0,1.8,{t,stand:t>=ST[66],dig:t<ST[66],look:Math.sin(t)*0.4})}</g>`;
    if(t>=ST[66]&&t<ST[68]){s+=`<rect x="1150" y="400" width="40" height="480" fill="#ffd23f" stroke="${K}" stroke-width="5"/>`+lbl('~30 CM',1300,560,48,'#1d1a16');if(t>=ST[67])s+=lbl('< 1 KİLO',1350,700,48,'#ff7a59');}
    if(t>=ST[68])s+=M(1350,880,0.6,{t,pup:1,stand:1})+heartIcon(1350,560,pop(t,ST[68]+0.4,0.4),t);
    return s+chapter('BÜYÜDÜN',t,ST[65],'#b8f08a')+pillSeq(t,[[65,'3 AY: KENDİ YEMEĞİN',null,{bg:'#b8f08a'}],[66,'1 YAŞ: YETİŞKİN!',null,{bg:'#ffd23f'}],[67,'KUYRUK ~20 CM',null,{bg:'#fff'}],[68,'SIRA SENDE: BAKICI',null,{bg:'#ff9fb3'}]]);}
  if(t<ST[73]){s=kalahari(t);s+=M(800,840,1.1,{t,stand:1,look:Math.sin(t)*0.5});
    if(t<ST[70])s+=xm(1400,520,t,ST[69]+1,0.6)+lbl('KEDİ',1400,700,48,'#1d1a16')+okm(1700,520,t,ST[69]+2.5)+lbl('FİRAVUN FARESİ',1700,700,40,'#1d1a16');
    else if(t<ST[71])s+=`<circle cx="${800-20*1.1}" cy="${840-130*1.1}" r="50" fill="none" stroke="#ffd23f" stroke-width="7"/>`+lbl('4 PARMAK, GÜÇLÜ PENÇE',1400,560,48,'#1d1a16');
    else if(t<ST[72])s+=lbl('GÖZLER ÖNDE',1400,560,52,'#1d1a16');
    else s+=`<g transform="translate(1400,600)"><rect x="-200" y="-140" width="400" height="260" rx="20" fill="#1d1a16" stroke="${K}" stroke-width="6"/><rect x="-180" y="-120" width="360" height="200" fill="#7ee0ff"/>${M(0,60,0.6,{t,stand:1})}</g>`;
    return s+chapter('SIRLAR',t,ST[69],'#c88aff')+pillSeq(t,[[69,'KEDİ DEĞİL: MONGOZ!',null,{bg:'#c88aff',col:'#fff'}],[70,'DÖRT PARMAK',null,{bg:'#fff'}],[71,'MESAFEYİ İYİ GÖRÜR',null,{bg:'#7ee0ff'}],[72,'TİMON DA BİR MİRKET!',null,{bg:'#ffd23f'}]]);}
  s=kalahari(t,{tree:t<ST[75]?0:1});if(t<ST[75]){s+=`<rect width="${VW}" height="${VH}" fill="#ff7a30" opacity=".12"/>`;for(let i=0;i<6;i++)s+=`<path d="M${200+i*280},${720+(i%2)*80} l40,30 l-30,30 l40,30" stroke="#7a4a2a" stroke-width="5" fill="none"/>`;s+=M(900,840,1,{t,walk:1});if(t>=ST[74])s+=xm(1400,520,t,ST[74]+0.6,0.5);}
  else{s+=fam(t,3,400,840,200,{stand:1});s+=`<g transform="translate(1500,980)">${personL(0,0,1.1,{t,shirt:'#3a8a5a',hat:1})}</g>`;if(t>=ST[77])s+=okm(1500,400,t,ST[77]+0.5);}
  return s+pillSeq(t,[[73,'ÇÖL DEĞİŞİYOR',null,{bg:'#ff7a59',col:'#fff'}],[74,'KURAKLIK = AZ BÖCEK',null,{bg:'#fff'}],[75,'YILLARDIR İZLENİYORLAR',null,{bg:'#7ee0ff'}],[76,'AKILLI VE İYİ KALPLİ',null,{bg:'#ff9fb3'}],[77,'ŞİMDİLİK GÜVENDE',null,{bg:'#b8f08a'}],[78,'DOĞAYI KORUYALIM',null,{bg:'#ffd23f'}]]);}
function mkEnd(t){let s=kalahari(t,{dusk:t<ST[85],holes:1});
  if(t<ST[81]){s+=M(1450,840,1.1,{t,stand:1,look:Math.sin(t)*0.5});s+=bigText('HADİ TOPARLAYALIM!',760,300,76,t,ST[79],{col:'#fff'});[['TOPRAK ALTINDA DOĞDUN',ST[79]+2],['BAKICI, YARDIMCI',ST[79]+5],['ALARM SESLERİ',ST[80]+0.3],['AKREP DERSİ',Wf(80,'akrebi')],['KAZ VE GÜNEŞLEN',Wf(80,'kazdın')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1000:480,440+Math.floor(i/2)*110,t,tt,{bg:['#ffc89a','#ff9fb3','#ff7a59','#ffd23f','#b8f08a'][i],col:i==2?'#fff':undefined,size:34}));return s;}
  if(t<ST[85]){s+=fam(t,3,1300,840,180,{walk:1,sc:0.7});s+=chapter('NE YAPABİLİRİZ?',t,ST[81],'#b8f08a');s+=pill('SUYU VE ENERJİYİ BOŞA HARCAMA',820,380,t,ST[81]+0.2,{bg:'#7ee0ff',size:36})+pill('AİLENE YARDIM ET',820,500,t,ST[82]+0.2,{bg:'#ff9fb3',size:40})+pill('UZAKTAN, SESSİZCE İZLE',820,620,t,ST[83]+0.2,{bg:'#fff',size:40})+pill('BİRİ BEKLER, HERKES YER',820,740,t,ST[84]+0.2,{bg:'#ffd23f',size:40});return s;}
  for(let i=0;i<6;i++)s+=M(300+i*260,840,0.8,{t:t+i,stand:Math.sin(t*2+i)>0,run:Math.sin(t*2+i)<=0,look:Math.sin(t*3+i)*0.6});s+=conf(t)+bigText('MİRKET!',960,330,150,t,ST[85]+0.1,{col:'#fff'});return s;}
runFramesL([[0,mkBurrow],[ST[10]-0.3,mkFamily],[ST[32]-0.3,mkDay],[ST[54]-0.3,mkNoon],[ST[65]-0.3,mkGrow],[ST[79]-0.3,mkEnd]],'MİRKET');
