setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const CK=(x,y,s,o={})=>cockatoo(x,y,s,o);
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function xmarkL(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-90,-90 L90,90 M90,-90 L-90,90" stroke="#ff3b3b" stroke-width="26" stroke-linecap="round"/></g>`;}
function tickL(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><circle r="80" fill="#7ac74f" stroke="${K}" stroke-width="7"/><path d="M-40,0 l28,30 l52,-60" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
function lbl(s,x,y,sz=40,c='#fff'){return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function auMap(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="260" fill="#7fc8e8" stroke="#fff" stroke-width="10"/><path d="M-200,-40 L-150,-110 L-60,-130 L-20,-170 L30,-120 L80,-170 L120,-120 L170,-60 L200,20 L170,90 L100,140 L40,120 L-20,140 L-90,100 L-180,80 L-220,20Z" fill="#e8a65a" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M110,170 l30,0 l-10,30 l-20,-6Z" fill="#e8a65a" stroke="${K}" stroke-width="5"/><circle cx="150" cy="80" r="${16+Math.sin(t*5)*4}" fill="#ff5b5b" stroke="#fff" stroke-width="5"/>${lbl('AVUSTRALYA',0,225,44)}</g>`;}
// iç kesit: ağaç kovuğu
function hollowView(t,inner){return `<rect width="${VW}" height="${VH}" fill="#4a2f1c"/><circle cx="960" cy="520" r="430" fill="#6b4428" stroke="#2a1a10" stroke-width="40"/>${Array.from({length:12},(_,i)=>`<path d="M${600+i*60},${200+(i%3)*30} q20,${40+i*3} 0,${80+i*2}" stroke="#5a3a22" stroke-width="6" fill="none"/>`).join('')}<ellipse cx="960" cy="830" rx="380" ry="80" fill="#8a6a44"/>${Array.from({length:30},(_,i)=>`<rect x="${640+rnd(i)*640}" y="${790+rnd(i+1)*70}" width="${16+rnd(i+2)*20}" height="6" fill="#a8885a" transform="rotate(${rnd(i+3)*60-30} ${640+rnd(i)*640} ${800})"/>`).join('')}${inner}<circle cx="1180" cy="200" r="70" fill="#bfe3ff" opacity=".85" stroke="#2a1a10" stroke-width="16"/>`;}
// 0 giriş
function kIntro(t){let s=bushL(t);const u=EZ(ph(t,0.2,3));s+=CK(lerp(-300,1100,u),lerp(200,760,u),0.9,{t,fly:u<1?1:0,crest:u<1?0.3:0.9});
  s+=bigText('KAKADU',760,230,170,t,0.6,{col:'#ffd23f',until:E(0)+0.3});s+=bigText('tepeliğiyle konuşan kuş',760,330,62,t,1.2,{col:'#fff',until:E(0)+0.3});return s;}
// 1-7 yuva
function kNest(t){
  if(t<ST[2]){let s=bushL(t)+gumTree(700,1080,1.1,t,{hollow:1});const k=pop(t,Wf(1,'Avustralya'),0.45);if(k>0)s+=`<g transform="translate(1480,400) scale(${k})">${auMap(0,0,0.85,t)}</g>`;s+=chapter('YUVA',t,ST[1],'#ffd23f');return s;}
  let inner='';const egg=t>=ST[3]&&t<ST[4]+0.3;
  inner+=CK(760,820,0.75,{t,crest:0.2,look:[0.6,0.3]})+CK(1180,820,0.75,{t:t+1,crest:0.2,flip:1,look:[0.6,0.3]});
  if(t<ST[3])inner+=pill('ANNE + BABA BİRLİKTE',960,170,t,Wf(2,'birlikte'),{bg:'#ffd23f',size:52});
  if(egg){[[900,800],[970,795],[1040,805]].forEach(([x,y],i)=>{if(pop(t,ST[3]+0.3+i*0.3,0.3)>0)inner+=ckEgg(x,y,1.1);});inner+=pill('1-3 YUMURTA',960,170,t,ST[3]+0.2,{bg:'#fff',size:52})+pill('~3 HAFTA - 1 AY',960,290,t,Wf(3,'hafta'),{bg:'#7ee0ff',size:46});}
  if(t>=ST[4]){const c=Wf(4,'çıt');if(t<c+0.6)inner+=ckEgg(970,795,1.1);if(t>=c)inner+=ckChick(950,830,0.8,t,{open:t>=ST[7]?Math.max(0,Math.sin(t*8)):0});
    if(t<ST[5])inner+=bigText('ÇIT!',960,300,130,t,c,{col:'#ffd23f'})+pill('1 GÜNLÜK',960,170,t,Wf(4,'günlük'),{bg:'#b8f08a',size:52});
    else if(t<ST[6])inner+=pill('GÖZLER KAPALI',760,200,t,ST[5]+0.3,{bg:'#fff',size:46})+pill('SOLUK SARI TÜYCÜK',1160,200,t,Wf(5,'sarı'),{bg:'#fff4c2',size:46});
    else if(t<ST[7]){const k=0.5+0.5*Math.sin(t*3);inner+=`<g opacity="${(0.35+0.4*k).toFixed(2)}" transform="translate(990,700)">${Array.from({length:6},(_,i)=>`<path d="M0,0 q${-30+i*12},-60 ${-40+i*18},-120" stroke="#ffd23f" stroke-width="12" stroke-dasharray="14 10" fill="none" stroke-linecap="round"/>`).join('')}</g>`+bigText('?',990,520,120,t,ST[6]+0.2,{col:'#ffd23f'})+pill('SARI TAÇ GELECEK',960,170,t,Wf(6,'taç'),{bg:'#ffd23f',size:50});}
    else inner+=pill('CİK CİK! ACIKTIM!',960,170,t,ST[7]+0.2,{bg:'#ff9fb3',size:50});}
  return hollowView(t,inner)+chapter('YUVA',t,ST[1],'#ffd23f');}
// 8-9 dünyaya bakış, boy
function kLook(t){
  if(t<ST[9]){let s=bushL(t)+gumTree(960,1250,1.6,t,{hollow:1});s+=`<g transform="translate(960,560)"><clipPath id="hc"><ellipse cx="0" cy="0" rx="86" ry="115"/></clipPath><g clip-path="url(#hc)">${CK(-10,170,0.55,{t,crest:0.1,look:[0.5,0.5]})}</g></g>`;s+=pill('1 AYLIK',960,170,t,ST[8]+0.2,{bg:'#b8f08a',size:56})+pill('GÖZLER AÇILDI',960,290,t,Wf(8,'gözlerin'),{bg:'#fff',size:46});return s;}
  let s=bushL(t);s+=CK(760,840,1.05,{t,crest:0.3});s+=`<g transform="translate(1250,840)"><rect x="-110" y="-300" width="220" height="300" rx="40" fill="#ff7a59" stroke="${K}" stroke-width="8"/><rect x="-70" y="-200" width="140" height="90" rx="16" fill="#ffd166" stroke="${K}" stroke-width="6"/><path d="M-60,-300 q60,-80 120,0" stroke="${K}" stroke-width="12" fill="none"/></g>`;
  s+=pill('~50 cm',1000,180,t,Wf(9,'yarım'),{bg:'#ffd23f',size:60})+lbl('OKUL ÇANTASI',1250,890,40);return s;}
// 10-17 tepelik dersi
function kCrest(t){let s=bushL(t)+`<rect width="${VW}" height="${VH}" fill="#000" opacity=".15"/>`;s+=chapter('SARI TEPELİK',t,ST[10],'#ffd23f');
  if(t<ST[13]){const c=t<ST[11]?EZ(ph(t,Wf(10,'tepelik'),Wf(10,'tepelik')+1)):0.5+0.5*Math.sin(t*1.6);s+=CK(800,900,1.35,{t,crest:c,look:[0.5,0]});
    if(t<ST[11])s+=pill('SARI TEPELİK',1450,300,t,Wf(10,'tepelik'),{bg:'#ffd23f',size:60});
    else if(t<ST[12])s+=pill('TEPELİĞİYLE KONUŞUR!',1450,300,t,Wf(11,'konuşur'),{bg:'#ffd23f',size:52});
    else{const k=pop(t,ST[12]+0.2,0.45);if(k>0)s+=`<g transform="translate(1450,360) scale(${k})"><path d="M-260,-140 L260,-140 Q300,-140 300,-100 L300,90 Q300,130 260,130 L-120,130 L-200,210 L-180,130 L-260,130 Q-300,130 -300,90 L-300,-100 Q-300,-140 -260,-140Z" fill="#fff" stroke="${K}" stroke-width="8"/>${lbl('SESSİZ KONUŞMA',0,10,52,K)}</g>`;}
    return s;}
  if(t<ST[14]){const u=EZ(ph(t,ST[13],ST[13]+1));s+=`<g transform="translate(960,560) rotate(${-20+Math.sin(t*1.5)*4}) scale(${lerp(0.4,1,u)})"><path d="M0,300 C-30,100 -40,-120 40,-300 C80,-320 90,-280 70,-250 C10,-120 30,100 30,300Z" fill="url(#gCrest)" stroke="${K}" stroke-width="9"/><path d="M15,290 C0,100 10,-100 55,-270" stroke="#e0a200" stroke-width="6" fill="none"/>${Array.from({length:14},(_,i)=>`<path d="M${18-i*2},${260-i*38} l${-50+i},-10 M${22-i*1.5},${260-i*38} l${46-i},-12" stroke="#ffcf3a" stroke-width="5"/>`).join('')}</g>`;
    s+=pill('YUMUŞAK VE ESNEK',600,220,t,Wf(13,'Yumuşak'),{bg:'#fff',size:46})+pill('UCU KIVRIK',1350,220,t,Wf(13,'kıvrıl'),{bg:'#ffd23f',size:46});return s;}
  if(t<ST[15]){const m=0.5+0.5*Math.sin(t*2.4);s+=`<g transform="translate(960,620)"><rect x="-500" y="0" width="1000" height="200" fill="#f2c9a0" stroke="${K}" stroke-width="8"/><path d="M-500,0 L500,0" stroke="#e0a880" stroke-width="10"/>${[-300,0,300].map(px=>`<g transform="translate(${px},0)"><ellipse cx="0" cy="40" rx="60" ry="28" fill="#ff8fa3" stroke="${K}" stroke-width="5" transform="scale(${1+m*0.3},${1-m*0.2})"/><g transform="rotate(${lerp(-70,-5,m)})"><path d="M0,0 L0,-300" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M0,0 L0,-300" stroke="#ffd23f" stroke-width="20" stroke-linecap="round"/><path d="M0,0 L0,-300" stroke="${K}" stroke-width="30" stroke-linecap="round" opacity=".0"/></g></g>`).join('')}</g>`;
    s+=pill('MİNİK KASLAR',960,200,t,Wf(14,'kaslar'),{bg:'#ff9fb3',size:54})+lbl(m>0.5?'KASILDI: DİK':'GEVŞEDİ: YATIK',960,880,48,'#ffd23f');return s;}
  if(t<ST[16]){s=`<rect width="${VW}" height="${VH}" fill="#fff1dc"/>`;s+=`<g transform="translate(960,560)"><path d="M-800,-120 C-300,-160 300,-150 800,-60 L800,120 C300,150 -300,160 -800,140Z" fill="#f2c9a0" stroke="${K}" stroke-width="9"/>${Array.from({length:40},(_,i)=>{const x=-760+i*38,up=ph(t,Wf(15,'diken')-0.2,Wf(15,'diken')+0.6);return `<path d="M${x},-110 l${lerp(26,4,up)},${lerp(-10,-34,up)}" stroke="#8a5a3a" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="-110" r="${3+up*4}" fill="#e0a880"/>`;}).join('')}</g>`;
    s+=pill('DİKEN DİKEN!',960,200,t,Wf(15,'diken'),{bg:'#7ee0ff',size:60})+chapter('SENİN KOLUN',t,ST[15],'#7ee0ff');return s;}
  if(t<ST[17]){const c=0.5+0.5*Math.sin(t*2.2);s+=CK(960,920,1.3,{t,crest:c,look:[0.4,0]});s+=pill('ŞEMSİYE GİBİ AÇAR',480,300,t,Wf(16,'şemsiye'),{bg:'#ffd23f',size:44})+pill('EŞARP GİBİ YATIRIR',1440,300,t,Wf(16,'eşarp'),{bg:'#fff',size:44});return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#fff1dc"/>`+personL(760,1000,1.6,{t,arm:2.3,shirt:'#4a8fe0'});const c=0.5+0.5*Math.sin(t*2.5);
  s+=`<g transform="translate(760,520)">${Array.from({length:7},(_,k)=>{const a=lerp(-160,-20,k/6)*Math.PI/180;const L=lerp(60,150,c);return `<path d="M0,0 L${(Math.cos(a)*L).toFixed(0)},${(Math.sin(a)*L).toFixed(0)}" stroke="#ffd23f" stroke-width="20" stroke-linecap="round" opacity=".85"/>`;}).join('')}</g>`;
  s+=pill('SEN DE DENE!',1350,300,t,ST[17]+0.2,{bg:'#b8f08a',size:56})+lbl(c>0.5?'KALDIR!':'İNDİR!',1350,480,70,'#ffd23f');return s;}
// 18-19 dallar, ilk uçuş
function kFledge(t){let s=bushL(t)+gumTree(500,1150,1.3,t,{hollow:1});
  if(t<ST[19]){s+=CK(700,520,0.55,{t,crest:0.25,look:[0.6,0.5]});s+=pill('2 AYLIKTAN BÜYÜK',1300,220,t,ST[18]+0.2,{bg:'#b8f08a',size:52});return s;}
  const u=EZ(ph(t,ST[19]+0.3,E(19)));s+=CK(lerp(700,1350,u),lerp(520,380,u)+Math.sin(u*6)*30,0.55,{t,fly:1,crest:0.4})+CK(lerp(900,1600,u),lerp(380,300,u),0.7,{t:t+0.5,fly:1,crest:0.2});
  s+=pill('~3 AYLIK: UÇUYOR!',1300,180,t,ST[19]+0.2,{bg:'#7ee0ff',size:52});return s;}
// 20-24 alarm
function kAlarm(t){let s=bushL(t);const sh=t<ST[23];const ex=lerp(-400,2300,ph(t,ST[20],E(22)+0.5));
  s+=gumTree(500,1150,1.2,t);let c=0.15,m=0;if(t>=ST[21]&&t<ST[23])c=1;if(t>=ST[23])c=lerp(1,0.15,EZ(ph(t,ST[23],ST[23]+1.2)));if(t>=ST[24])c=t<Wf(24,'Ani')+0.3?0.15:1;
  if(t>=ST[22]&&t<ST[23])m=Math.abs(Math.sin(t*12));
  s+=CK(700,700,0.8,{t,crest:c,mouth:m,look:[0.5,-0.7]})+CK(950,740,0.6,{t:t+1,crest:t>=ST[21]&&t<ST[23]?1:0.15,look:[0.3,-0.7]});
  if(sh&&t>=ST[20])s+=eagleSil(ex,200,0.9,t)+`<ellipse cx="${ex}" cy="980" rx="260" ry="40" fill="#000" opacity=".2"/>`;
  s+=chapter('TEHLİKE!',t,ST[20],'#ff7a59');
  if(t<ST[21])s+=pill('BİR GÖLGE!',1400,300,t,Wf(20,'gölge'),{bg:'#ff7a59',col:'#fff',size:52});
  else if(t<ST[22])s+=pill('DİK TEPELİK = DİKKAT!',1400,300,t,ST[21]+0.2,{bg:'#ffd23f',size:48});
  else if(t<ST[23])s+=bigText('ÇAAAAK!',1350,320,110,t,ST[22]+0.1,{col:'#ff7a59'});
  else if(t<ST[24])s+=pill('YATIK = GEÇTİ',1400,300,t,ST[23]+0.6,{bg:'#b8f08a',size:50});
  else s+=pill('DAHA BÜYÜK GÖRÜN!',1400,260,t,Wf(24,'büyük'),{bg:'#ffd23f',size:48})+pill('"UZAK DUR!"',1400,380,t,Wf(24,'Uzak'),{bg:'#ff7a59',col:'#fff',size:48});
  return s;}
// 25-31 tepelik dili
function crestMeter(t,active){const it=[['YATIK','sakin',0.05],['YARIM','merak',0.5],['DİK','dikkat',1]];return `<g transform="translate(960,980)">${it.map(([a,b,c],i)=>`<g transform="translate(${(i-1)*360},0)" opacity="${active===i?1:0.45}"><rect x="-150" y="-70" width="300" height="80" rx="40" fill="${active===i?'#ffd23f':'#fff'}" stroke="${K}" stroke-width="6"/>${lbl(a+' · '+b,0,-18,34,K)}</g>`).join('')}</g>`;}
function kLang(t){let s=bushL(t);s+=chapter('TEPELİK DİLİ',t,ST[25],'#ffd23f');
  if(t<ST[26]){s+=CK(650,820,0.85,{t,crest:0.5,look:[0.6,0]})+CK(1300,820,0.85,{t:t+1,crest:0.45,flip:1,look:[0.6,0]});s+=pill('6 AYLIK',960,170,t,ST[25]+0.2,{bg:'#b8f08a',size:52})+pill('MERHABA?',960,290,t,Wf(25,'selam'),{bg:'#fff',size:50});return s;}
  if(t<ST[27]){const c=0.55+Math.sin(t*14)*0.12;s+=CK(820,840,0.95,{t,crest:c,hold:seedHead(0,0,0.9),look:[0.6,0.3]});s+=pill('HEYECAN!',1400,300,t,Wf(26,'heyecan'),{bg:'#ffd23f',size:56});return s;}
  if(t<ST[28]){s+=CK(700,840,0.85,{t,crest:1,mouth:Math.abs(Math.sin(t*6))*0.6})+CK(1240,840,0.85,{t:t+1,crest:1,flip:1})+seedHead(970,840,1);s+=pill('İKİSİ DE DİK!',960,170,t,ST[27]+0.2,{bg:'#ff7a59',col:'#fff',size:52});return s;}
  if(t<ST[29]){s+=CK(700,840,0.85,{t,crest:1})+CK(1240,860,0.8,{t:t+1,crest:0,flip:1,look:[0,0.7],tilt:10});s+=pill('"TAMAM, SEN KAZANDIN"',1240,330,t,Wf(28,'yapıştırır'),{bg:'#fff',size:42});return s;}
  if(t<ST[30]){s+=CK(960,840,1,{t,crest:0.02,look:[0.3,0.6],hold:seedHead(0,0,0.8)});s+=pill('SAKİN = YATIK',960,180,t,ST[29]+0.3,{bg:'#b8f08a',size:54});return s;}
  if(t<ST[31]){const c=0.6+0.4*Math.sin(t*3);s+=CK(800,840,0.95,{t,crest:c,bob:1})+CK(1300,840,0.85,{t:t+1,crest:0.3,flip:1});s+=pill('GÖSTERİ ZAMANI!',960,180,t,Wf(30,'gösteriş'),{bg:'#ff9fb3',size:52});return s;}
  s+=CK(960,840,1,{t,crest:0.5+0.5*Math.sin(t*2)});s+=bigText('?',1400,380,200,t,ST[31]+0.2,{col:'#ffd23f'})+pill('HÂLÂ ARAŞTIRILIYOR',960,180,t,Wf(31,'araştırıyor'),{bg:'#7ee0ff',size:48});return s;}
// 32-34 pembe kakadu
function kPink(t){let s=`<rect width="${VW}" height="${VH}" fill="#ffd9a8"/><circle cx="1600" cy="180" r="90" fill="#fff4b0"/><path d="M0,700 Q600,640 1200,700 T1920,690 L1920,${VH} L0,${VH}Z" fill="#d9773e"/><path d="M0,800 Q700,760 1920,820 L1920,${VH} L0,${VH}Z" fill="#c65f2a"/>`;
  for(let i=0;i<5;i++)s+=`<g transform="translate(${200+i*380},${720})"><path d="M0,0 l-60,-90 m60,90 l0,-110 m0,110 l60,-90" stroke="#b8a04a" stroke-width="10" stroke-linecap="round"/></g>`;
  s+=`<path d="M1400,820 C1390,600 1420,450 1440,380 L1470,380 C1480,500 1490,650 1480,820Z" fill="#8a7a6a" stroke="${K}" stroke-width="6"/><path d="M1450,420 C1350,360 1250,350 1200,370 M1460,400 C1560,330 1650,330 1700,350" stroke="#8a7a6a" stroke-width="22" stroke-linecap="round" fill="none"/>`;
  const c=t<ST[33]?0.2:EZ(ph(t,Wf(33,'açtığında')-0.2,Wf(33,'açtığında')+0.8));s+=CK(900,800,1.1,{t,pink:1,crest:t>=ST[34]?0.6+0.4*Math.sin(t*2):c});
  s+=chapter('PEMBE KAKADU',t,ST[32],'#ff9fb3');s+=pill('MAJÖR MİTÇIL',1450,240,t,Wf(32,'Majör'),{bg:'#ff9fb3',size:50});
  if(t>=ST[33])s+=pill('KIRMIZI + SARI ŞERİT',1450,360,t,Wf(33,'kırmızı'),{bg:'#ffd23f',size:44});
  if(t>=ST[34])s+=pill('HER TÜRÜN KENDİ TEPELİĞİ',600,180,t,ST[34]+0.2,{bg:'#fff',size:44});return s;}
// 35-41 beslenme
function nut(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="40" ry="34" fill="#a8743c" stroke="${K}" stroke-width="5"/><path d="M-30,-6 q30,-20 60,0" stroke="#7a5230" stroke-width="5" fill="none"/></g>`;}
function root(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-50 C20,-10 10,30 0,60 M0,0 l-30,30 M5,20 l26,24" stroke="#c9a06a" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M0,-50 l-20,-40 M0,-50 l20,-40" stroke="#5f9e3e" stroke-width="10" stroke-linecap="round"/></g>`;}
function fruitB(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="38" fill="#ff7a59" stroke="${K}" stroke-width="5"/><path d="M0,-38 l6,-20" stroke="#5f9e3e" stroke-width="8"/></g>`;}
function kFood(t){let s=bushL(t);s+=chapter('NE YER?',t,ST[35],'#b8f08a');
  if(t<ST[37]){s+=CK(960,860,0.9,{t,crest:0.3,look:[0.4,0.6]});if(t>=ST[36]){[['TOHUM',seedHead(0,20,1.1),'tohumları'],['KÖK',root(0,0,1.1),'kökler'],['SERT YEMİŞ',nut(0,0,1.4),'yemişler'],['MEYVE',fruitB(0,0,1.4),'meyveler']].forEach(([l,g,w],i)=>{const k=pop(t,Wf(36,w),0.4);if(k>0)s+=`<g transform="translate(${330+i*420},260) scale(${k})"><circle r="110" fill="#fff" stroke="${K}" stroke-width="8"/>${g}${lbl(l,0,170,40)}</g>`;});}
    else s+=bigText('ACIKTIM!',960,300,100,t,ST[35]+0.2,{col:'#ffd23f'});return s;}
  if(t<ST[38]){s+=CK(900,880,1.15,{t,crest:0.3,hold:root(0,-20,0.8),look:[0.6,0.4]});s+=pill('AYAKLA TUTAR!',1450,300,t,Wf(37,'ayağınla'),{bg:'#ffd23f',size:54});return s;}
  if(t<ST[39]){s=`<rect width="${VW}" height="${VH}" fill="#fff1dc"/>`;const ft=(x,lab,two)=>`<g transform="translate(${x},560)"><circle r="40" fill="#6d6f78" stroke="${K}" stroke-width="6"/>${(two?[-140,-40,140,40]:[-150,-90,-30,140]).map((a,i)=>`<path d="M0,0 L${(Math.cos(a*Math.PI/180)*190).toFixed(0)},${(Math.sin(a*Math.PI/180)*190).toFixed(0)}" stroke="#6d6f78" stroke-width="36" stroke-linecap="round"/>`).join('')}${lbl(lab,0,300,44,'#fff')}</g>`;
    s+=ft(560,'ÇOĞU KUŞ: 3 ÖNE',0)+ft(1360,'PAPAĞAN: 2 ÖNE 2 ARKAYA',1);s+=chapter('PARMAKLAR',t,ST[38],'#7ee0ff');return s;}
  if(t<ST[40]){const k=Math.abs(Math.sin(t*5));s+=CK(860,880,1.15,{t,crest:0.4,mouth:k,hold:nut(0,-10,0.9)});s+=pill('GÜÇLÜ, KIVRIK GAGA',1450,300,t,ST[39]+0.2,{bg:'#fff',size:48})+bigText('ÇITIRT!',1450,450,90,t,Wf(39,'kırabilir'),{col:'#ffd23f'});return s;}
  if(t<ST[41]){s+=gumTree(1300,1150,1.3,t);s+=CK(900,700,0.9,{t,crest:0.2,mouth:Math.abs(Math.sin(t*6))*0.6});for(let i=0;i<8;i++){const u=(t*0.5+i/8)%1;s+=`<path d="M${1000+i*20},${620+u*300} l20,6" stroke="#5f9e3e" stroke-width="10" opacity="${1-u}"/>`;}
    s+=pill('GAGA BAKIMI',600,220,t,Wf(40,'bakımlı'),{bg:'#b8f08a',size:52});return s;}
  s+=personL(700,1000,1.3,{t,arm:0.8,shirt:'#7ac74f'});s+=`<g transform="translate(860,640)"><rect x="-60" y="-80" width="120" height="160" fill="#fff" stroke="${K}" stroke-width="6"/>${[0,1,2,3].map(i=>`<path d="M-40,${-50+i*35} l80,0" stroke="#9aa" stroke-width="5"/>`).join('')}</g>`;
  s+=CK(1350,860,0.8,{t,crest:0.5+0.5*Math.sin(t*2),flip:1});s+=pill('MİNİ DENEY: İZLE, NOT AL!',960,180,t,ST[41]+0.2,{bg:'#ffd23f',size:48});return s;}
// 42-48 sürü
function kFlock(t){
  if(t<ST[47]){let s=bushL(t)+gumTree(1550,1150,1.2,t);const fly=t>=ST[44]?EZ(ph(t,Wf(44,'havalanır')-0.2,Wf(44,'havalanır')+2)):0;
    for(let i=0;i<9;i++){const x=150+i*150+rnd(i)*40,y=900+rnd(i+3)*60;s+=CK(x+fly*600,y-fly*(500+rnd(i)*300),0.4,{t:t+i,crest:t>=ST[44]?1:0.15,fly:fly>0.05?1:0,look:[0.3,0.8],flip:i%3==0});}
    const sc=t>=ST[43];if(sc)s+=CK(1600,500,0.5,{t,crest:t>=ST[44]?1:0.3,mouth:t>=ST[44]&&t<ST[45]?Math.abs(Math.sin(t*12)):0,look:[-0.6,0]});
    s+=chapter('SÜRÜ',t,ST[42],'#7ee0ff');
    if(t<ST[43])s+=pill('ONLARCA KAKADU',960,170,t,Wf(42,'onlarca'),{bg:'#fff',size:52});
    else if(t<ST[44])s+=pill('NÖBETÇİ',1600,250,t,Wf(43,'nöbetçi'),{bg:'#ffd23f',size:52});
    else if(t<ST[45])s+=bigText('ÇAAAK!',1300,240,110,t,ST[44]+0.1,{col:'#ff7a59'});
    else if(t<ST[46])s+=pill('SES UZAĞA GİDER',960,170,t,ST[45]+0.2,{bg:'#7ee0ff',size:50});
    else{s+=pill('17 ÇEŞİT ÇAĞRI',700,180,t,Wf(46,'on yedi'),{bg:'#ffd23f',size:52});const k=pop(t,Wf(46,'yağmur'),0.4);if(k>0)s+=`<g transform="translate(1300,220) scale(${k})"><ellipse cx="0" cy="0" rx="150" ry="70" fill="#9aa8b8" stroke="${K}" stroke-width="7"/>${[-80,-30,20,70].map((x,i)=>`<path d="M${x},70 l-14,${40+((t*80+i*20)%40)}" stroke="#4a8fe0" stroke-width="8" stroke-linecap="round"/>`).join('')}</g>`;}
    return s;}
  let s=`<rect width="${VW}" height="${VH}" fill="url(#gDusk)"/><path d="M0,860 Q960,800 1920,860 L1920,${VH} L0,${VH}Z" fill="#3a3a2a"/>`;const morning=t>=ST[48];if(morning)s=bushL(t);
  s+=gumTree(960,1500,1.2,t);for(let i=0;i<16;i++){const x=650+rnd(i)*620,y=380+rnd(i+5)*180;s+=CK(x,y,0.22,{t:t+i,crest:morning?EZ(ph(t,ST[48]+i*0.15,ST[48]+i*0.15+0.5)):0.05,flip:i%2});}
  s+=morning?pill('GÜNAYDIN! ÇIĞLIKLAR BAŞLAR',960,170,t,ST[48]+0.2,{bg:'#ffd23f',size:48}):pill('BİNLERCE KAKADU BİR ARADA',960,170,t,Wf(47,'binlerce'),{bg:'#fff',size:48});return s;}
// 49-54 şehir
function cyclist(x,y,s,t){const r=Math.sin(t*10);return `<g transform="translate(${x},${y}) scale(${s})"><circle cx="-90" cy="0" r="60" fill="none" stroke="${K}" stroke-width="10"/><circle cx="90" cy="0" r="60" fill="none" stroke="${K}" stroke-width="10"/><path d="M-90,0 L-20,-90 L60,-90 L90,0 M-20,-90 L0,0 L60,-90" stroke="#ff5b7a" stroke-width="10" fill="none"/></g>${personL(x-10*s,y-80*s,0.8*s,{t,shirt:'#7ee0ff'})}`;}
function kCity(t){let s=suburbL(t,{balcony:1});s+=chapter('ŞEHİRDE KAKADU',t,ST[49],'#ffd23f');
  if(t<ST[51]){[[260,535,0.3],[1350,535,0.3],[1450,535,0.28],[700,820,0.35],[1000,820,0.35],[150,820,0.3]].forEach(([x,y,sc],i)=>{if(t>=ST[50]||i<2)s+=CK(x,y,sc,{t:t+i,crest:0.3,flip:i%2});});
    if(t<ST[50])s+=bigText('ŞEHİRDE DE!',960,300,110,t,Wf(49,'şehirlerde'),{col:'#ffd23f'});else s+=pill('SİDNEY',960,170,t,Wf(50,'Sidney'),{bg:'#7ee0ff',size:56});return s;}
  if(t<ST[52]){const u=ph(t,ST[51],E(51));s+=personL(lerp(1700,1150,u),1000,1.2,{t,shirt:'#ff7a59'})+CK(760,1000,0.9,{t,crest:0.5,look:[1,-0.3]});s+=pill('GÖZ GÖZE!',960,200,t,Wf(51,'Göz'),{bg:'#fff',size:52})+pill('YARIM: MERAK',760,340,t,Wf(51,'yarım'),{bg:'#ffd23f',size:44});return s;}
  if(t<ST[53]){const b=Wf(52,'çanı');const c=t>b&&t<b+1?1:0.15;s+=cyclist(lerp(-200,2100,ph(t,ST[52],E(52))),980,1,t)+CK(760,860,0.8,{t,crest:c});if(t>b&&t<b+1.2)s+=bigText('ÇIN ÇIN!',1200,300,90,t,b,{col:'#ffd23f'});return s;}
  if(t<ST[54]){const b=Wf(53,'havlıyor');const fl=EZ(ph(t,b+0.3,b+2));s+=dog(1500,1000,1,t,t>b?Math.abs(Math.sin(t*10)):0);for(let i=0;i<5;i++)s+=CK(400+i*150+fl*400,940-fl*(600+i*60),0.4,{t:t+i,crest:t>b?1:0.2,fly:fl>0.05?1:0});if(t>b)s+=bigText('HAV HAV!',1500,600,80,t,b,{col:'#fff'});return s;}
  [[260,535,0.3],[1350,535,0.3],[700,820,0.35]].forEach(([x,y,sc],i)=>s+=CK(x,y,sc,{t:t+i,crest:0.3,flip:i%2}));s+=personL(1000,1000,1.1,{t,shirt:'#7ac74f'});s+=pill('İNSANLA İÇ İÇE',960,180,t,ST[54]+0.2,{bg:'#b8f08a',size:56});return s;}
// 55-64 çöp kutusu
function kBin(t){let s=suburbL(t,{road:1});s+=chapter('ÇÖP KUTUSU USTASI',t,ST[55],'#ff7a59');
  if(t<ST[58]){const op=t>=ST[57]?EZ(ph(t,Wf(57,'kaldırıyorsun'),Wf(57,'açıldı')+0.2)):0;s+=wheelieBin(1000,1000,1.2,op);
    s+=CK(t<ST[57]?760:lerp(760,1000,EZ(ph(t,ST[57],ST[57]+0.8))),t<ST[57]?1000:lerp(1000,640,EZ(ph(t,ST[57],ST[57]+0.8))),0.7,{t,crest:t>=ST[57]?0.5:0.25,look:[0.6,-0.2]});
    if(t<ST[56])s+=pill('PARK OTLARI + İNSAN ARTIKLARI',960,170,t,ST[55]+0.2,{bg:'#fff',size:46});else if(t<ST[57])s+=bigText('?',1000,420,160,t,ST[56]+0.3,{col:'#ffd23f'});else s+=bigText('AÇILDI!',1300,300,100,t,Wf(57,'açıldı'),{col:'#ffd23f'});return s;}
  if(t<ST[62]){s=`<rect width="${VW}" height="${VH}" fill="#dfe9f2"/>`;const n=t<ST[59]?3:Math.round(lerp(3,44,EZ(ph(t,Wf(59,'üç'),Wf(59,'kırk')+0.5))));
    for(let i=0;i<60;i++){const x=200+(i%12)*130,y=200+Math.floor(i/12)*130;const on=i<n;s+=`<rect x="${x}" y="${y}" width="110" height="110" rx="16" fill="${on?'#ffd23f':'#ffffff'}" stroke="${K}" stroke-width="4"/>`;if(on)s+=`<g transform="translate(${x+55},${y+80}) scale(0.11)">${CK(0,0,1,{t,crest:0.5})}</g>`;}
    if(t<ST[59])s+=pill('KOMŞULAR İZLEYİP ÖĞRENDİ',960,920,t,ST[58]+0.3,{bg:'#fff',size:46});else if(t<ST[60])s+=pill(`${n} MAHALLE`,960,920,t,Wf(59,'üç'),{bg:'#ffd23f',size:56});
    else if(t<ST[61])s+=pill('SOSYAL ÖĞRENME',960,920,t,Wf(60,'sosyal'),{bg:'#b8f08a',size:52});else s+=pill('YAKLAŞIK 10 KUŞTAN 1',960,920,t,Wf(61,'onda'),{bg:'#7ee0ff',size:52});return s;}
  s+=wheelieBin(760,1000,1.1,0,{brick:t>=ST[62]})+wheelieBin(1300,1000,1.1,t>=ST[63]&&t<ST[64]?EZ(ph(t,ST[63]+0.6,ST[63]+1.4))*0.6:0,{brick:t>=ST[62]&&t<ST[63]+0.6});s+=CK(1300,640,0.6,{t,crest:0.7});
  if(t<ST[63])s+=pill('TUĞLA • TAHTA • AĞIRLIK',960,170,t,Wf(62,'tuğla'),{bg:'#ff7a59',col:'#fff',size:48});else if(t<ST[64])s+=pill('HAFİFİ İTER!',960,170,t,ST[63]+0.3,{bg:'#ffd23f',size:52});
  else s+=pill('İNSAN ↔ KAKADU YARIŞI',960,170,t,Wf(64,'yarış'),{bg:'#7ee0ff',size:50});return s;}
// 65-68 çeşme
function kFountain(t){let s=suburbL(t);s+=`<rect y="560" width="${VW}" height="520" fill="#9fcf7a"/>`;s+=chapter('ÇEŞME',t,ST[65],'#7ee0ff');
  const on=t>=ST[66]&&(Math.sin(t*1.5)>-0.3);s+=fountain(960,1000,1.3,t,on);s+=CK(1060,560,0.55,{t,crest:on?0.3:0.5,look:[-0.5,0.6]});
  if(t>=ST[68])for(let i=0;i<4;i++)s+=CK(300+i*150,1000,0.4,{t:t+i,crest:0.05});
  if(t<ST[66])s+=pill('SUSADIN!',960,170,t,ST[65]+0.2,{bg:'#7ee0ff',size:56});else if(t<ST[67])s+=pill('KOLA BAS: SU AKAR!',960,170,t,Wf(66,'bastırıyorsun'),{bg:'#7ee0ff',size:50});
  else if(t<ST[68])s+=pill('TEKRAR DENE!',960,170,t,ST[67]+0.2,{bg:'#ffd23f',size:52});else s+=pill('SIRA BEKLEYENLER',600,800,t,ST[68]+0.2,{bg:'#fff',size:44});return s;}
// 69-72 balkon, ekmek
function kBalcony(t){
  if(t<ST[71]){let s=`<rect width="${VW}" height="${VH}" fill="url(#gSkyAu)"/>`+house(960,1250,2.4,'#f1dcbb','#b9573f',{balcony:1});s+=CK(1350,980,0.55,{t,crest:t>=ST[70]?0.5:0.3,mouth:t<ST[70]?Math.abs(Math.sin(t*5))*0.5:0,flip:1});
    if(t>=ST[70])s+=personL(700,1000,1.1,{t,shirt:'#ff9fb3',arm:0.4})+`<rect x="760" y="880" width="120" height="14" fill="#fff" stroke="${K}" stroke-width="4"/>`;
    s+=t<ST[70]?pill('KEMİRMEYİ SEVER',960,170,t,Wf(69,'kemirmeyi'),{bg:'#ffd23f',size:52}):pill('"MERHABA, KOMŞU!"',960,170,t,Wf(70,'Merhaba'),{bg:'#fff',size:52});s+=chapter('BALKON',t,ST[69],'#ff9fb3');return s;}
  let s=suburbL(t)+`<rect y="560" width="${VW}" height="520" fill="#9fcf7a"/>`;s+=bread(700,700,1.6)+xmarkL(700,700,t,Wf(71,'iyi'));
  if(t>=ST[72]){s+=`<g transform="translate(1300,900)"><rect x="-20" y="-200" width="40" height="200" fill="#9aa3ad" stroke="${K}" stroke-width="6"/><ellipse cx="0" cy="-200" rx="160" ry="40" fill="#7ee0ff" stroke="${K}" stroke-width="7"/></g>`+CK(1250,700,0.4,{t,crest:0.1})+tickL(1550,500,t,Wf(72,'suluğu'));}
  s+=t<ST[72]?pill('EKMEK = FAST FOOD',960,170,t,Wf(71,'fast'),{bg:'#ff7a59',col:'#fff',size:50}):pill('KUŞ SULUĞU DAHA İYİ',960,170,t,Wf(72,'suluğu'),{bg:'#b8f08a',size:50});return s;}
// 73-76 kanat etiketi
function phone(x,y,s,inner){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-220" width="240" height="440" rx="34" fill="#222" stroke="${K}" stroke-width="8"/><rect x="-100" y="-190" width="200" height="370" rx="10" fill="#bfe3ff"/>${inner}</g>`;}
function kTag(t){let s=suburbL(t)+`<rect y="560" width="${VW}" height="520" fill="#9fcf7a"/>`;s+=chapter('NUMARALI KAKADULAR',t,ST[73],'#ffd23f');
  s+=CK(800,950,1,{t,crest:0.3})+`<g transform="translate(760,780)">${wingTag(0,0,1.3,'17')}</g>`;
  if(t<ST[75])s+=pill(t<ST[74]?'KANAT ETİKETİ':'100\'DEN FAZLA KAKADU',1400,250,t,t<ST[74]?Wf(73,'etiket'):Wf(74,'yüzden'),{bg:'#ffd23f',size:48});
  else{s+=personL(1450,1000,1.1,{t,arm:1.1,shirt:'#4a8fe0'})+phone(1600,560,0.8,`<g transform="translate(0,40) scale(0.2)">${CK(0,0,1,{t,crest:0.3})}</g>${lbl('📷',0,-120,60)}`);s+=pill(t<ST[76]?'FOTOĞRAF GÖNDER':'AYNI PARKA SADIK',1000,180,t,t<ST[76]?Wf(75,'fotoğrafını'):ST[76]+0.2,{bg:'#b8f08a',size:48});}
  return s;}
// 77-80 Kar Topu
function kDance(t){let s=`<rect width="${VW}" height="${VH}" fill="#2b2b44"/>`;for(let i=0;i<8;i++)s+=`<circle cx="${200+i*230}" cy="${120+Math.sin(t*2+i)*30}" r="30" fill="${['#ff5b7a','#ffd23f','#7ee0ff','#b8f08a'][i%4]}" opacity=".6"/>`;
  s+=`<rect x="0" y="880" width="${VW}" height="200" fill="#4a3a5a"/>`;s+=CK(960,900,1.2,{t,crest:0.5+0.5*Math.sin(t*4),bob:1,look:[0.3,0.2]})+notes(1300,600,t)+notes(500,650,t+0.4);
  s+=chapter('KAR TOPU',t,ST[77],'#ffd23f');
  if(t>=ST[79])s+=pill(t<ST[80]?'14 DANS HAREKETİ!':'TEPELİK DE DANS EDİYOR',960,170,t,t<ST[80]?Wf(79,'on dört'):ST[80]+0.2,{bg:'#ff9fb3',size:52});else if(t>=ST[78])s+=pill('MÜZİKLE BAŞ SALLAR',960,170,t,Wf(78,'başını'),{bg:'#ffd23f',size:52});
  return s;}
// 81-84 ömür ve tehditler
function kLife(t){
  if(t<ST[82]){let s=bushL(t)+CK(960,860,1,{t,crest:0.3});s+=pill('DOĞADA 20-40 YIL',650,220,t,Wf(81,'yirmi'),{bg:'#b8f08a',size:48})+pill('BAKIMDA 70+ YIL',1300,220,t,Wf(81,'yetmiş'),{bg:'#ffd23f',size:48});return s;}
  if(t<ST[83]){let s=bushL(t)+gumTree(700,1150,1.1,t,{hollow:1});s+=`<g transform="translate(1250,1000)"><rect x="-200" y="-60" width="400" height="60" fill="#d8cfc0" stroke="${K}" stroke-width="6"/><circle cx="200" cy="-30" r="30" fill="#efe8dc" stroke="${K}" stroke-width="6"/></g>`+xmarkL(1250,800,t,Wf(82,'kesilirse'),0.8);
    s+=pill('TEHLİKEDE DEĞİL',700,180,t,Wf(82,'tehlikede'),{bg:'#b8f08a',size:48})+pill('KOVUKLU AĞAÇLAR ÖNEMLİ',1350,320,t,Wf(82,'kovuklu'),{bg:'#ffd23f',size:44});return s;}
  let s=bushL(t);if(t<ST[84]){s+=`<g transform="translate(700,880)"><rect x="-200" y="-460" width="400" height="460" rx="20" fill="none" stroke="#9aa3ad" stroke-width="10"/>${Array.from({length:9},(_,i)=>`<path d="M${-180+i*45},-460 L${-180+i*45},0" stroke="#9aa3ad" stroke-width="7"/>`).join('')}</g>`+CK(700,860,0.7,{t,crest:0.05,look:[0,0.6]});
    s+=pill('70 YIL • GÜRÜLTÜ • İLGİ',1350,250,t,Wf(83,'yetmiş'),{bg:'#ff7a59',col:'#fff',size:44})+pill('BÜYÜK SORUMLULUK',1350,380,t,Wf(83,'sorumluluk'),{bg:'#fff',size:46});return s;}
  s+=CK(900,500,0.9,{t,fly:1,crest:0.6})+CK(1300,380,0.6,{t:t+1,fly:1,crest:0.3});s+=pill('GÖKYÜZÜNDE MUTLU',960,180,t,ST[84]+0.2,{bg:'#b8f08a',size:56});return s;}
// 85-87 özet
function kSum(t){let s=bushL(t)+CK(1550,880,0.75,{t,crest:0.5+0.5*Math.sin(t*2)});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[85],{col:'#fff'});
  [['AĞAÇ KOVUĞU',Wf(86,'kovuğunda')],['SARI TEPELİK',Wf(86,'tepeliğin')],['TEHLİKE • MERAK • HUZUR',Wf(86,'tehlikeyi')],['ORMANDA DA ŞEHİRDE DE',Wf(87,'Ormanda')],['ÇÖP KUTUSU USTASI',Wf(87,'Çöp')],['BİRBİRİNDEN ÖĞRENİR',Wf(87,'öğreniyorsun')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*150,t,tt,{bg:['#ffd23f','#ffd23f','#ff9fb3','#7ee0ff','#ff7a59','#b8f08a'][i],size:40}));return s;}
// 88-90 ne yapabiliriz
function kHelp(t){let s=suburbL(t)+`<rect y="560" width="${VW}" height="520" fill="#9fcf7a"/>`;s+=chapter('NE YAPABİLİRİZ?',t,ST[88],'#b8f08a');
  if(t<ST[89]){s+=bigText('?',960,420,240,t,ST[88]+0.1,{col:'#ffd23f'});return s;}
  if(t<ST[90]){s+=bread(450,700,1.3)+xmarkL(450,700,t,Wf(89,'ekmek'),0.8);s+=`<g transform="translate(960,900)"><rect x="-20" y="-200" width="40" height="200" fill="#9aa3ad" stroke="${K}" stroke-width="6"/><ellipse cx="0" cy="-200" rx="150" ry="38" fill="#7ee0ff" stroke="${K}" stroke-width="7"/></g>`+tickL(960,560,t,Wf(89,'suluğu'),0.7)+wheelieBin(1450,1000,0.9,0)+tickL(1450,560,t,Wf(89,'kapatalım'),0.7);
    s+=pill('EKMEK YOK',450,220,t,Wf(89,'ekmek'),{bg:'#ff7a59',col:'#fff',size:44})+pill('KUŞ SULUĞU',960,220,t,Wf(89,'suluğu'),{bg:'#7ee0ff',size:44})+pill('KAPAK KAPALI',1450,220,t,Wf(89,'kapatalım'),{bg:'#b8f08a',size:44});return s;}
  s+=personL(700,1000,1.2,{t,arm:0.8,shirt:'#ffd23f'})+CK(1250,900,0.8,{t,crest:0.5+0.5*Math.sin(t*1.8),flip:1});s+=pill('TEPELİK NE DİYOR? TAHMİN ET!',960,180,t,ST[90]+0.2,{bg:'#ffd23f',size:46});return s;}
// 91-92 final
function kEnd(t){let s=bushL(t);s+=CK(960,900,1.25,{t,crest:t>=ST[92]?1:0.5+0.3*Math.sin(t*2),bob:t>=ST[92]?1:0});
  if(t<ST[92])s+=bigText('TEPELİĞİYLE KONUŞAN BİLGE KUŞ',960,170,62,t,ST[91]+0.2,{col:'#fff'});else s+=conf(t)+bigText('KAKADU!',960,190,150,t,ST[92]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,kIntro],[ST[1]-0.3,kNest],[ST[8]-0.3,kLook],[ST[10]-0.3,kCrest],[ST[18]-0.3,kFledge],[ST[20]-0.3,kAlarm],[ST[25]-0.3,kLang],[ST[32]-0.3,kPink],[ST[35]-0.3,kFood],[ST[42]-0.3,kFlock],[ST[49]-0.3,kCity],[ST[55]-0.3,kBin],[ST[65]-0.3,kFountain],[ST[69]-0.3,kBalcony],[ST[73]-0.3,kTag],[ST[77]-0.3,kDance],[ST[81]-0.3,kLife],[ST[85]-0.3,kSum],[ST[88]-0.3,kHelp],[ST[91]-0.3,kEnd]],'KAKADU');
