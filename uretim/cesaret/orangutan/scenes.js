setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
const OR=(x,y,s,o={})=>orang(x,y,s,o);
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function xmarkL(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-90,-90 L90,90 M90,-90 L-90,90" stroke="#ff3b3b" stroke-width="26" stroke-linecap="round"/></g>`;}
function tickL(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><circle r="80" fill="#7ac74f" stroke="${K}" stroke-width="7"/><path d="M-40,0 l28,30 l52,-60" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
function lbl(s,x,y,sz=40,c='#fff'){return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
// 0-3 gece yuvası
function oNight(t){let s=canopyL(t,{night:1,rain:t<ST[3],by:720});s+=nestL(960,760,1.3);s+=OR(960,700,1,{t,pose:'sit',carry:1,look:[0,0.4]});
  if(t>=ST[2]&&t<ST[3]&&Math.sin(t*2.3)>0.92)s+=`<rect width="${VW}" height="${VH}" fill="#fff" opacity=".5"/>`;
  if(t<ST[1])s+=bigText('ORANGUTAN',960,230,160,t,0.6,{col:'#ff9a4a',until:E(0)+0.3})+bigText('ormanın tepesinde büyüyen yavru',960,330,56,t,1.2,{col:'#fff',until:E(0)+0.3});
  if(t>=ST[2]&&t<ST[3])s+=bigText('TIP TIP TIP',1400,250,80,t,Wf(2,'tıp'),{col:'#cfe6ff'});
  if(t>=ST[3])s+=pill('1 GÜNLÜK',1450,260,t,ST[3]+0.2,{bg:'#b8f08a',size:56})+pill('GÜÇLÜ ELLER',1450,380,t,Wf(3,'tutunma'),{bg:'#ffd23f',size:48});return s;}
// 4-5 harita, ad
function oMap(t){let s=canopyL(t,{mist:1});s+=OR(500,760,0.9,{t,pose:'sit',carry:1});const k=pop(t,Wf(4,'Asya'),0.45);if(k>0)s+=`<g transform="translate(1350,430) scale(${k})">${asiaMap(0,0,0.95,t)}</g>`;
  if(t>=ST[5])s+=pill('"ORMAN İNSANI"',1350,850,t,Wf(5,'orman insanı'),{bg:'#ffd23f',size:56});s+=chapter('NEREDE?',t,ST[4],'#b8f08a');return s;}
// 6-13 yolculuk
function oTravel(t){let s=canopyL(t,{mist:t<ST[7],by:560});
  if(t<ST[10]){const u=ph(t,ST[7],E(9));s+=OR(lerp(300,1500,u),600,0.9,{t,pose:'hang',carry:1});
    if(t<ST[7])s+=pill('SABAH SİSİ',960,170,t,ST[6]+0.3,{bg:'#fff',size:52});else if(t<ST[8])s+=pill('İLK YOLCULUK',960,170,t,ST[7]+0.2,{bg:'#ffd23f',size:52});
    else if(t<ST[9])s+=pill('KOLLAR: ~2 METRE!',960,170,t,Wf(8,'iki metre'),{bg:'#ff9a4a',size:52});else s+=pill('AYAKLAR DA TUTAR: 4 EL!',960,170,t,Wf(9,'dört elin'),{bg:'#b8f08a',size:50});return s;}
  s=canopyL(t,{branch:0});const gap=`<path d="M-40,620 C300,600 600,620 760,640" stroke="#7a5230" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M1240,600 C1500,590 1700,610 1980,600" stroke="#7a5230" stroke-width="44" fill="none" stroke-linecap="round"/>`;s+=gap;
  const sway=t>=ST[11]?Math.sin((t-ST[11])*2.2)*22*EZ(ph(t,ST[11],ST[11]+1)):0;s+=`<g transform="rotate(${sway} 900 1080)"><path d="M890,1080 L900,420" stroke="#6b4a2a" stroke-width="26" stroke-linecap="round"/><ellipse cx="900" cy="410" rx="90" ry="40" fill="#5fae6a" stroke="${K}" stroke-width="5"/></g>`;
  const cross=t>=ST[12]?EZ(ph(t,ST[12],ST[12]+2)):0;const ax=t<ST[11]?600:lerp(900+Math.sin(sway*Math.PI/180)*600,1450,cross),ay=t<ST[11]?600:lerp(520,560,cross);
  s+=OR(ax,ay,0.75,{t,pose:'hang',carry:1,look:[0.6,0]});
  if(t<ST[11])s+=bigText('BOŞLUK!',1000,300,110,t,Wf(10,'boşluk'),{col:'#ffd23f'});else if(t<ST[12])s+=pill('AĞACI SALLA!',960,170,t,Wf(11,'sallamaya'),{bg:'#ffd23f',size:54});
  else if(t<ST[13])s+=bigText('KÜT KÜT!',1450,300,80,t,Wf(12,'küt'),{col:'#ff7a59'});else s+=pill('ORMANIN TEPESİ = GÜVENLİ',960,170,t,ST[13]+0.2,{bg:'#b8f08a',size:48});return s;}
// 14-18 öğrenme, yuva
function oNest(t){let s=canopyL(t,{by:720});s+=chapter('YUVA YAPIMI',t,ST[16],'#b8f08a');
  if(t<ST[16]){s+=OR(960,700,1,{t,pose:'sit',carry:1,carryLook:[0.6,-0.4]});s+=pill(t<ST[15]?'2 AYLIK':'ANNENDEN ÖĞRENECEKSİN',960,170,t,ST[14]+0.2,{bg:'#ffd23f',size:52});return s;}
  const u=EZ(ph(t,ST[17],E(17)));s+=`<g opacity="${t<ST[17]?0.3:lerp(0.3,1,u)}">${nestL(960,780,1.2*lerp(0.5,1,u))}</g>`;s+=OR(960,720,0.95,{t,pose:t<E(17)-0.5?'walk':'sit',carry:1});
  if(t<ST[17])s+=pill('KISA SÜREDE YUVA!',960,170,t,ST[16]+0.2,{bg:'#b8f08a',size:52});else if(t<ST[18])s+=pill('DAL + YAPRAK = HAVADA YATAK',960,170,t,Wf(17,'yapraklı'),{bg:'#ffd23f',size:48});
  else s+=pill('NEREDEYSE HER GECE YENİ YATAK',960,170,t,ST[18]+0.2,{bg:'#fff',size:46});return s;}
// 19-25 mutfak
function oFood(t){let s=canopyL(t,{by:700});s+=chapter('MUTFAK',t,ST[19],'#ff9a4a');
  if(t<ST[22]){s+=OR(800,680,1,{t,pose:'sit',carry:1,hold:t>=ST[21]?fig(0,0,1):''});if(t>=ST[20]&&t<ST[21])s+=pill('4 AYLIK: HÂLÂ SÜT',1450,300,t,ST[20]+0.2,{bg:'#fff',size:46});if(t>=ST[21])s+=pill('OLGUN MU, HAM MI?',1450,300,t,Wf(21,'olgun'),{bg:'#ffd23f',size:46});return s;}
  if(t<ST[24]){[['İNCİR',fig(0,0,1.6),'incir'],['MANGOSTAN',mangosteen(0,0,1.5),'mangostan'],['LİÇİ',lychee(0,0,1.6),'liçi']].forEach(([l,g,w],i)=>{const k=pop(t,Wf(22,w),0.4);if(k>0)s+=`<g transform="translate(${480+i*480},380) scale(${k})"><circle r="120" fill="#fff" stroke="${K}" stroke-width="8"/>${g}${lbl(l,0,180,40)}</g>`;});
    if(t>=ST[23])s+=pill('YAPRAK • ÇİÇEK • KABUK • BÖCEK',960,780,t,ST[23]+0.2,{bg:'#b8f08a',size:44});return s;}
  s+=`<path d="M1100,1080 L1120,520 L1260,520 L1280,1080Z" fill="#6b4a2a" stroke="${K}" stroke-width="6"/><ellipse cx="1190" cy="560" rx="60" ry="22" fill="#7ee0ff" stroke="${K}" stroke-width="5"/>`;s+=OR(950,700,0.95,{t,pose:'walk',carry:1,look:[1,0.5]});
  s+=pill(t<ST[25]?'SUSADIN!':'YAPRAK SÜNGER!',960,170,t,t<ST[25]?ST[24]+0.2:Wf(25,'sünger'),{bg:'#7ee0ff',size:52});return s;}
// 26-33 sesler, erkek
function oCall(t){let s=canopyL(t,{by:720});
  if(t<ST[30]){s+=OR(700,700,0.95,{t,pose:'sit',carry:1,look:t>=ST[27]?[1,-0.3]:[0,0]});if(t>=ST[27]){for(let i=0;i<4;i++){const r=((t*120+i*90)%360);s+=`<circle cx="1700" cy="350" r="${r}" fill="none" stroke="#fff" stroke-width="8" opacity="${1-r/360}"/>`;}s+=bigText('HÛÛÛM!',1500,300,100,t,Wf(27,'Hûûûm'),{col:'#ffd23f'});}
    if(t<ST[27])s+=pill('6 AYLIK',960,170,t,ST[26]+0.2,{bg:'#b8f08a',size:52});else if(t>=ST[28]&&t<ST[29])s+=pill('UZUN ÇAĞRI',960,170,t,Wf(28,'uzun'),{bg:'#ffd23f',size:54});else if(t>=ST[29])s+=pill('1 KM+ UZAKTAN!',960,170,t,Wf(29,'kilometre'),{bg:'#ff9a4a',size:54});return s;}
  s+=OR(960,720,1.15,{t,male:1,pose:'sit',mouth:t<ST[31]?Math.abs(Math.sin(t*2)):0});s+=chapter('ERKEK ORANGUTAN',t,ST[30],'#ff9a4a');
  if(t>=ST[31]&&t<ST[32])s+=pill('YANAK PEDLERİ',480,300,t,Wf(31,'yanak'),{bg:'#ffd23f',size:48})+pill('BOĞAZ KESESİ',1440,300,t,Wf(31,'kese'),{bg:'#fff',size:48});
  if(t>=ST[32]&&t<ST[33])s+=pill('80-100 KG',1450,300,t,Wf(32,'seksen'),{bg:'#ff9a4a',size:56})+lbl('≈ BUZDOLABI',1450,430,52);
  if(t>=ST[33])s+=OR(1550,760,0.7,{t:t+1,pose:'sit'})+pill('BAZILARI YILLARCA BEKLER',1450,250,t,ST[33]+0.2,{bg:'#fff',size:44});return s;}
// 34-44 bir gün
function oDay(t){
  if(t<ST[36]){let s=canopyL(t,{by:720});s+=OR(800,700,1,{t,pose:'sit',carry:1,hold:mangosteen(0,0,0.8)});s+=pill(t<ST[35]?'1 YAŞINDA: İLK MEYVELER':'PAYLAŞMAK DA BİR DERS',960,170,t,ST[34]+0.2,{bg:'#ffd23f',size:48});return s;}
  const ph_=t<ST[38]?0:t<ST[39]?1:t<ST[40]?2:t<ST[42]?3:t<ST[44]?4:5;const night=ph_>=4;
  let s=canopyL(t,{mist:ph_==0,night:ph_==5,rain:ph_==4,by:720});if(ph_==4)s+=`<rect width="${VW}" height="${VH}" fill="#1a2a3a" opacity=".35"/>`;
  const clockH=[6,8,12,15,18,21][ph_];s+=`<g transform="translate(1700,200)"><circle r="90" fill="#fff" stroke="${K}" stroke-width="8"/><path d="M0,0 L0,-60" stroke="${K}" stroke-width="8" transform="rotate(${clockH*30})" stroke-linecap="round"/><path d="M0,0 L0,-40" stroke="#ff7a59" stroke-width="8" transform="rotate(${clockH*360})" stroke-linecap="round"/></g>`;
  if(ph_==5||ph_==0)s+=nestL(900,780,1.2);
  s+=OR(900,720,1,{t,pose:ph_==1||ph_==3?'walk':'sit',carry:1,hold:ph_==1?fig(0,0,1):ph_==4?'':'',mouth:ph_==0&&t<ST[37]+1.5?0.6:0});
  if(ph_==4&&t>=ST[43])s+=`<g transform="translate(900,330) rotate(-10)"><ellipse rx="190" ry="60" fill="#3f8a3a" stroke="${K}" stroke-width="6"/><path d="M-180,0 L180,0" stroke="#2f6b2a" stroke-width="6"/></g>`;
  if(ph_==2)s+=lbl('Z z z',1050,420,64,'#fff');
  s+=chapter('BİR GÜN',t,ST[36],'#ffd23f');
  const L=[['ŞAFAK',ST[37]],['KAHVALTI',ST[38]],['ÖĞLE: ŞEKERLEME',ST[39]],['ORMAN HARİTASI KAFASINDA',ST[40]],['YAĞMUR: YAPRAK ŞEMSİYE',ST[42]],['GECE: YENİ YUVA',ST[44]]];s+=pill(L[ph_][0],800,180,t,L[ph_][1]+0.2,{bg:'#fff',size:48});return s;}
// 45-51 düşme, kendi yuvası
function oGrow(t){let s=canopyL(t,{by:760});
  if(t<ST[49]){const brk=Wf(46,'Çatırt');const fall=t>brk?EZ(ph(t,brk,brk+0.5)):0;const catch_=t>=ST[47];
    s+=`<path d="M1050,500 L${1450},${500+fall*80}" stroke="#7a5230" stroke-width="22" stroke-linecap="round"/>`;s+=OR(800,740,1,{t,pose:catch_?'walk':'sit',look:[1,-0.5]});
    const by=catch_?lerp(560,620,EZ(ph(t,ST[47],ST[47]+0.6))):lerp(470,640,fall);const bx=catch_?lerp(1300,1000,EZ(ph(t,ST[47],ST[47]+0.6))):1300;s+=OR(bx,by,0.45,{t,baby:1,pose:'hang2',look:[0,0.6]});
    if(t<ST[46])s+=pill('2 YAŞINDA: KENDİN DENE',960,170,t,ST[45]+0.2,{bg:'#b8f08a',size:50});else if(t<ST[47])s+=bigText('ÇATIRT!',1300,300,110,t,brk,{col:'#ff7a59'});
    else if(t<ST[48])s+=bigText('FİYUU!',960,250,110,t,Wf(47,'Fiyuu'),{col:'#ffd23f'});else s+=pill('ÖNCE DENE, SONRA GÜVEN',960,170,t,ST[48]+0.2,{bg:'#ffd23f',size:50});return s;}
  const ok=t>=ST[51];s+=`<g transform="rotate(${ok?0:8} 1100 780)">${nestL(1100,780,ok?1:0.8)}</g>`;if(!ok)for(let i=0;i<5;i++){const u=(t*0.7+i/5)%1;s+=`<ellipse cx="${1050+i*30}" cy="${800+u*300}" rx="26" ry="10" fill="#6fae4a" opacity="${1-u}"/>`;}
  s+=OR(700,720,0.9,{t,pose:'sit',look:[1,0.3]})+OR(1100,ok?740:700,0.5,{t,baby:1,pose:ok?'sit':'walk'});if(ok)s+=lbl('Z z z',1250,520,56);
  s+=pill(t<ST[50]?'3 YAŞINDA: KENDİ YUVAN':ok?'İLK SAĞLAM YUVA!':'BİRAZ EĞRİ BÜĞRÜ',960,170,t,t<ST[50]?ST[49]+0.2:ok?ST[51]+0.2:ST[50]+0.2,{bg:ok?'#b8f08a':'#ffd23f',size:50});return s;}
// 52-58 zeka, oyun, tehlike
function oSmart(t){let s=canopyL(t,{by:760});
  if(t<ST[54]){const stick=`<path d="M0,0 L120,-60" stroke="#7a5230" stroke-width="12" stroke-linecap="round"/>`;s+=OR(800,740,1,{t,pose:'sit',hold:stick});s+=`<path d="M1150,1080 L1170,500 L1330,500 L1350,1080Z" fill="#6b4a2a" stroke="${K}" stroke-width="6"/><ellipse cx="1250" cy="640" rx="30" ry="40" fill="#2a1a10"/>`;
    s+=chapter('ÇOK ZEKİ',t,ST[52],'#7ee0ff');s+=pill(t<ST[53]?'DAL = ALET!':'SOPAYLA MEYVE AÇMA',960,170,t,t<ST[53]?Wf(52,'alet'):Wf(53,'sopa'),{bg:'#7ee0ff',size:52});return s;}
  if(t<ST[56]){for(let i=0;i<3;i++){const u=(t*0.4+i/3)%1;s+=OR(200+u*1500,560+Math.sin(u*12+i)*60,0.45,{t:t+i,baby:1,pose:i%2?'hang2':'hang',mouth:0.4});}s+=pill('4 YAŞINDA: YAKALAMACA!',960,170,t,ST[54]+0.2,{bg:'#ffd23f',size:50});return s;}
  const danger=t<ST[58];s+=OR(700,720,1,{t,pose:'sit',look:danger?[0.5,0.8]:[0,0],mouth:t<ST[57]&&t>Wf(56,'alarma')?0.7:0})+OR(950,520,0.45,{t,baby:1,pose:'hang2'});
  if(danger&&t>=ST[57])s+=cloudedLeopard(lerp(1700,1450,EZ(ph(t,ST[57],ST[57]+1.5))),980,0.7,t);
  s+=t<ST[57]?bigText('HIŞIR HIŞIR!',1400,300,90,t,Wf(56,'hışırtı'),{col:'#ffd23f'}):t<ST[58]?pill('BULUTLU LEOPAR',1450,700,t,Wf(57,'bulutlu'),{bg:'#c9b07a',size:46})+pill('YÜKSEK DALLAR = GÜVENLİ',960,170,t,Wf(57,'yüksek'),{bg:'#b8f08a',size:46}):pill('TEHLİKE GEÇTİ',960,170,t,ST[58]+0.2,{bg:'#b8f08a',size:52});return s;}
// 59-69 uzun çocukluk, yetişkinlik
function oYears(t){let s=canopyL(t,{by:760});
  if(t<ST[62]){const yr=t<ST[60]?lerp(5,6,ph(t,ST[59],E(59))):6.5;s+=OR(760,740,1,{t,pose:'sit'})+OR(1100,760,0.62,{t:t+1,pose:'sit',baby:1});s+=pill(`${Math.floor(yr)} YAŞINDA`,960,170,t,ST[59]+0.2,{bg:'#b8f08a',size:56});
    if(t>=ST[60])s+=pill('ANNEYLE 6-7 YIL',960,290,t,Wf(60,'altı'),{bg:'#ffd23f',size:50});if(t>=ST[61])s+=pill('ÖĞRENECEK ÇOK ŞEY VAR!',960,410,t,Wf(61,'öğrenecek'),{bg:'#fff',size:46});return s;}
  if(t<ST[65]){const u=EZ(ph(t,ST[62],ST[62]+3));s+=OR(lerp(760,400,u),740,1,{t,pose:'walk',flip:1,carry:t>=ST[63]})+OR(lerp(1100,1400,u),760,0.75,{t:t+1,pose:'sit',look:[-1,0],sad:1});
    s+=pill(t<ST[63]?'7 YAŞINDA: YOLLAR AYRILIYOR':'7-9 YILDA BİR YAVRU',960,170,t,t<ST[63]?ST[62]+0.2:Wf(63,'yedi'),{bg:'#ffd23f',size:48});if(t>=ST[64])s+=pill('HER YAVRU ÇOK DEĞERLİ',960,290,t,ST[64]+0.2,{bg:'#ff9fb3',size:48});return s;}
  if(t<ST[67]){s+=OR(960,740,0.9,{t,pose:t<ST[66]?'walk':'sit'});if(t>=ST[66])s+=OR(1400,760,0.85,{t:t+2,pose:'sit',flip:1});s+=pill(t<ST[66]?'KENDİ HAYATIN':'10 YAŞINDA',960,170,t,t<ST[66]?ST[65]+0.2:ST[66]+0.2,{bg:'#b8f08a',size:54});return s;}
  s+=OR(800,740,1,{t,pose:'sit',carry:t>=ST[69]})+(t>=ST[67]&&t<ST[69]?OR(1300,740,1.05,{t:t+1,male:1,pose:'sit',flip:1}):'');
  s+=pill(t<ST[68]?'DİŞİ: 15 YAŞINDAN SONRA YAVRU':t<ST[69]?'DOĞADA ~30 YIL':'SIRA SENDE!',960,170,t,t<ST[68]?ST[67]+0.2:t<ST[69]?ST[68]+0.2:ST[69]+0.2,{bg:'#ffd23f',size:46});return s;}
// 70-77 tehditler ve umut
function oThreat(t){
  if(t<ST[73]){let s=canopyL(t,{by:760})+`<rect width="${VW}" height="${VH}" fill="#1a1a2a" opacity=".3"/>`;s+=OR(960,740,1,{t,pose:'sit',carry:1,sad:1});s+=chapter('ORMAN TEHLİKEDE',t,ST[70],'#ff7a59');
    if(t>=ST[71])s+=pill('BORNEO • SUMATRA • TAPANULİ',960,170,t,ST[71]+0.2,{bg:'#fff',size:44})+pill('KRİTİK TEHLİKEDE',960,290,t,Wf(71,'Kritik'),{bg:'#ff7a59',col:'#fff',size:48});
    if(t>=ST[72])s+=pill('TAPANULİ: ~700-800',960,410,t,Wf(72,'yedi'),{bg:'#ffd23f',size:46});return s;}
  if(t<ST[75]){let s=`<rect width="${VW}" height="${VH}" fill="${t<ST[74]?'#cfe6c0':'#e8b07a'}"/><rect y="760" width="${VW}" height="320" fill="#a8743c"/>`;
    if(t<ST[74]){for(let r=0;r<3;r++)for(let i=0;i<8;i++)s+=palmTree(120+i*250+r*60,760+r*90,0.7);s+=`<g transform="translate(1600,780)"><rect x="-120" y="-100" width="240" height="100" fill="#ffd23f" stroke="${K}" stroke-width="6"/><circle cx="-80" cy="10" r="30" fill="#333"/><circle cx="80" cy="10" r="30" fill="#333"/></g>`;s+=pill('ORMANLAR KESİLİYOR',960,170,t,ST[73]+0.2,{bg:'#ff7a59',col:'#fff',size:50});}
    else{for(let i=0;i<7;i++)s+=fireL(150+i*270,780,1.2,t+i);s+=`<rect width="${VW}" height="${VH}" fill="#5a3a2a" opacity=".25"/>`;s+=pill('ORMAN YANGINLARI',960,170,t,ST[74]+0.2,{bg:'#ff7a59',col:'#fff',size:50});}return s;}
  if(t<ST[76]){let s=canopyL(t,{by:760});s+=OR(700,740,0.9,{t,pose:'sit',sad:1});s+=`<g transform="translate(1300,760)"><rect x="-180" y="-360" width="360" height="360" fill="none" stroke="#9aa3ad" stroke-width="10"/>${Array.from({length:8},(_,i)=>`<path d="M${-160+i*46},-360 L${-160+i*46},0" stroke="#9aa3ad" stroke-width="7"/>`).join('')}</g>`+OR(1300,740,0.45,{t,baby:1,pose:'sit',sad:1})+xmarkL(1300,560,t,Wf(75,'yasaktır'),0.9);
    s+=pill('YASAK! YAVRU ANNESİNDEN AYRILIR',960,170,t,Wf(75,'yasaktır'),{bg:'#ff7a59',col:'#fff',size:44});return s;}
  let s=`<rect width="${VW}" height="${VH}" fill="#eef3e6"/><rect y="760" width="${VW}" height="320" fill="#c9d6a8"/>`;s+=personL(700,1000,1.3,{t,shirt:'#7ac74f',arm:0.6})+OR(950,940,0.45,{t,baby:1,pose:'sit',look:[-1,0]});
  if(t>=ST[77])s+=`<g opacity="${EZ(ph(t,ST[77],ST[77]+1))}">${canopyL(t,{by:760}).replace(/^<rect[^>]*>/,'')}</g>`.slice(0,0)+OR(1450,700,0.5,{t,baby:1,pose:'hang'})+tickL(1450,350,t,Wf(77,'salıyorlar'),0.7);
  s+=pill(t<ST[77]?'İYİ HABER: YARDIM EDENLER VAR':'ORMANA GERİ DÖNÜŞ',960,170,t,t<ST[77]?ST[76]+0.2:Wf(77,'salıyorlar'),{bg:'#b8f08a',size:48});return s;}
// 78-82 özet, yardım, final
function oEnd(t){let s=canopyL(t,{by:760});
  if(t<ST[80]){s+=OR(1550,740,0.8,{t,pose:'sit',carry:1});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[78],{col:'#fff'});
    [['ORMANIN TEPESİ',Wf(78,'tepesinde')],['UZUN KOLLAR',Wf(78,'uzun')],['HER GECE YENİ YUVA',Wf(78,'yuva')],['ANNEYLE YILLARCA',Wf(79,'yıllarca')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,330+Math.floor(i/2)*150,t,tt,{bg:['#b8f08a','#ff9a4a','#ffd23f','#ff9fb3'][i],size:42}));return s;}
  if(t<ST[82]){s+=OR(1450,740,0.8,{t,pose:'sit',carry:1});s+=pill('ORMANI KORUYAN ÜRÜNLER',600,260,t,Wf(80,'ürünleri'),{bg:'#b8f08a',size:44})+pill('KÂĞIDI BOŞA HARCAMA',600,400,t,Wf(80,'kâğıdı'),{bg:'#fff',size:44});if(t>=ST[81])s+=pill('DAMLALAR NEHİR OLUR',600,540,t,ST[81]+0.2,{bg:'#7ee0ff',size:44});s+=chapter('NE YAPABİLİRİZ?',t,ST[80],'#b8f08a');return s;}
  s+=OR(960,740,1.1,{t,pose:'hang',carry:1})+conf(t)+bigText('ORANGUTAN!',960,190,150,t,ST[82]+0.1,{col:'#ff9a4a'});return s;}
runFramesL([[0,oNight],[ST[4]-0.3,oMap],[ST[6]-0.3,oTravel],[ST[14]-0.3,oNest],[ST[19]-0.3,oFood],[ST[26]-0.3,oCall],[ST[34]-0.3,oDay],[ST[45]-0.3,oGrow],[ST[52]-0.3,oSmart],[ST[59]-0.3,oYears],[ST[70]-0.3,oThreat],[ST[78]-0.3,oEnd]],'ORANGUTAN');
