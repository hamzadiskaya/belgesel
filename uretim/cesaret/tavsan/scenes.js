setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
const RB=(x,y,s,o={})=>rabbit(x,y,s,o);
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function xmarkL(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-90,-90 L90,90 M90,-90 L-90,90" stroke="#ff3b3b" stroke-width="26" stroke-linecap="round"/></g>`;}
function tickL(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><circle r="80" fill="#7ac74f" stroke="${K}" stroke-width="7"/><path d="M-40,0 l28,30 l52,-60" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
function lbl(s,x,y,sz=40,c='#fff'){return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function nestRoom(t,inner){return `<rect width="${VW}" height="${VH}" fill="#5a3e28"/><ellipse cx="960" cy="600" rx="700" ry="380" fill="#7a5a38" stroke="#4a3220" stroke-width="30"/><ellipse cx="960" cy="800" rx="520" ry="120" fill="#c9a86a"/>${Array.from({length:40},(_,i)=>`<path d="M${520+rnd(i)*880},${760+rnd(i+1)*80} q20,-10 40,0" stroke="#e8d2a0" stroke-width="5" fill="none"/>`).join('')}${Array.from({length:18},(_,i)=>`<circle cx="${560+rnd(i+70)*800}" cy="${740+rnd(i+71)*60}" r="14" fill="#eee5d8" opacity=".9"/>`).join('')}${inner}`;}
// 0-11 yuva
function rNest(t){let inner='';const kids=[[820,800],[920,790],[1020,805],[1110,795],[870,830],[980,835]];
  const fur=t>=ST[10];kids.forEach(([x,y],i)=>{if(t>=ST[5]||i<1)inner+=RB(x,y,0.55,{t:t+i,baby:!fur,sleep:t<ST[10],ears:fur?0:0});});
  if(t>=ST[2]&&t<ST[4]||t>=ST[7]&&t<ST[10])inner+=RB(560,820,0.9,{t,flip:0,ears:-0.2});
  let s=nestRoom(t,inner);
  if(t<ST[1])s+=bigText('TAVŞAN',960,220,170,t,0.6,{col:'#fff',until:E(0)+0.3})+bigText('kulakları klima, dişleri hiç durmayan',960,330,54,t,1.2,{col:'#ffd23f',until:E(0)+0.3});
  else if(t<ST[2])s+=pill('TOPRAĞIN ALTINDA',960,170,t,Wf(1,'Toprağın'),{bg:'#c9a06a',size:52});
  else if(t<ST[4])s+=pill('KURU OT + ANNE TÜYÜ',960,170,t,Wf(2,'tüyleriyle'),{bg:'#fff',size:50});
  else if(t<ST[5])s+=pill('1 GÜNLÜK: GÖZLER KAPALI, ÇIPLAK',960,170,t,ST[4]+0.2,{bg:'#ff9fb3',size:46});
  else if(t<ST[7])s+=pill('5-6 KARDEŞ',960,170,t,Wf(5,'beş'),{bg:'#ffd23f',size:52});
  else if(t<ST[9])s+=pill('GÜNDE BİRKAÇ DAKİKA EMZİRME',960,170,t,Wf(7,'birkaç'),{bg:'#fff',size:46});
  else if(t<ST[10])s+=pill('ÇOK YAĞLI SÜT',960,170,t,Wf(9,'yağlı'),{bg:'#fff',size:50});
  else if(t<ST[11])s+=pill('7-10 GÜNLÜK: GÖZLER AÇILDI',960,170,t,ST[10]+0.2,{bg:'#b8f08a',size:46});
  else s+=pill('10 GÜNLÜK: KULAKLAR OYNUYOR',960,170,t,ST[11]+0.2,{bg:'#b8f08a',size:46});return s;}
// 12-22 kim, koloni, ilk çıkış
function eurMap(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="260" fill="#7fc8e8" stroke="#fff" stroke-width="10"/><path d="M-200,-20 L-120,-60 L-40,-50 L40,-120 L140,-100 L200,-20 L150,40 L60,30 L0,80 L-60,40 L-150,60 L-210,30Z" fill="#9ed36a" stroke="${K}" stroke-width="6"/><path d="M-200,60 L-80,70 L-60,140 L-210,150Z" fill="#e8c06a" stroke="${K}" stroke-width="5"/><circle cx="-150" cy="20" r="${16+Math.sin(t*5)*4}" fill="#ff5b5b" stroke="#fff" stroke-width="5"/>${lbl('İSPANYA • PORTEKİZ',0,225,38)}</g>`;}
function rHome(t){
  if(t<ST[15]){let s=meadowL(t);s+=RB(500,900,1,{t,chew:1});const k=pop(t,Wf(13,'Avrupa'),0.45);if(k>0&&t<ST[14])s+=`<g transform="translate(1380,430) scale(${k})">${eurMap(0,0,0.95,t)}</g>`;
    if(t<ST[13])s+=pill('AVRUPA TAVŞANI',1300,250,t,Wf(12,'Avrupa'),{bg:'#ffd23f',size:50})+pill('EVCİL TAVŞANLARIN ATASI',1300,370,t,Wf(12,'atası'),{bg:'#fff',size:44});
    if(t>=ST[14])s+=pill('ÇAYIR • ÇALILIK • TARLA KENARI',1250,250,t,ST[14]+0.2,{bg:'#b8f08a',size:44});return s;}
  let s=warrenL(t);s+=chapter('TAVŞAN KOLONİSİ',t,ST[16],'#c9a06a');
  const n=Math.round(lerp(1,7,ph(t,ST[20],E(20))));if(t>=ST[20])for(let i=0;i<n;i++)s+=RB(300+i*230,330,0.35,{t:t+i,chew:i%2});
  if(t>=ST[19]&&t<ST[20])s+=RB(520,980,0.4,{t,baby:1})+RB(450,990,0.4,{t:t+1,baby:1});
  if(t<ST[16])s+=bigText('YERALTI KASABASI!',960,700,90,t,Wf(15,'kasabası'),{col:'#ffd23f'});
  else if(t<ST[17])s+=pill('TÜNELLER + ODALAR + GİRİŞLER',960,700,t,Wf(16,'tüneller'),{bg:'#fff',size:46});
  else if(t<ST[18])s+=pill('GİRİŞ: 10-50 CM',960,700,t,Wf(17,'on ile'),{bg:'#ffd23f',size:50});
  else if(t<ST[19])s+=pill('YEDEK KAPILAR!',960,700,t,Wf(18,'yedek'),{bg:'#b8f08a',size:52});
  else if(t<ST[20])s+=pill('YAVRU ODASI ~1 METRE',960,700,t,ST[19]+0.2,{bg:'#ff9fb3',size:48});
  else if(t<ST[21])s+=pill('6-10 YETİŞKİN',960,700,t,Wf(20,'altı'),{bg:'#ffd23f',size:52});
  else{const u=EZ(ph(t,ST[21],ST[21]+2.5));s+=RB(lerp(960,960,u),lerp(660,360,u),0.5,{t,fur:1,hop:u<1});s+=pill(t<ST[22]?'3-4 HAFTA: İLK ÇIKIŞ!':'KOCA BİR DÜNYA',960,760,t,t<ST[22]?ST[21]+0.2:ST[22]+0.2,{bg:'#b8f08a',size:50});}return s;}
// 23-37 vücut
function rBody(t){let s=meadowL(t);s+=chapter('BİLİM KURDU: VÜCUT',t,ST[23],'#7ee0ff');
  if(t<ST[28]){s+=RB(800,900,1.4,{t,ears:0});
    if(t>=ST[24]){const k=EZ(ph(t,ST[25],ST[25]+1.2));if(t>=ST[25])s+=`<path d="M940,700 L${940-1200*k},${700-500*k} A1300,1300 0 1,1 ${940-1200*k},${700+500*k}Z" fill="#ffd23f" opacity=".25"/>`;}
    if(t>=ST[27])s+=`<path d="M1060,700 L1300,620 L1300,780Z" fill="#ff3b3b" opacity=".35"/>`+pill('KÖR NOKTA',1420,560,t,Wf(27,'kör'),{bg:'#ff7a59',col:'#fff',size:46});
    else if(t>=ST[25])s+=pill('NEREDEYSE HER YÖN!',1350,250,t,ST[25]+0.2,{bg:'#ffd23f',size:50});
    else if(t>=ST[24])s+=pill('GÖZLER YANLARDA',1350,250,t,Wf(24,'yanlarında'),{bg:'#fff',size:50});return s;}
  if(t<ST[29]){s+=RB(800,900,1.6,{t});s+=pill('BURUN + BIYIK',1450,250,t,Wf(28,'Burnunla'),{bg:'#ff9fb3',size:52})+lbl('KIPIR KIPIR',1450,380,60,'#ff9fb3');return s;}
  if(t<ST[33]){s+=RB(800,900,1.5,{t});const hot=t>=ST[30];if(hot)for(let i=0;i<6;i++){const u=(t*0.6+i/6)%1;s+=`<path d="M${900+i*20},${420-u*180} q14,-20 0,-40" stroke="#ff7a59" stroke-width="7" fill="none" opacity="${1-u}"/>`;}
    s+=pill(t<ST[30]?'KULAK: 7-8 CM':t<ST[31]?'KULAK = KLİMA!':t<ST[32]?'İNCE KAN DAMARLARI':'TERLEYEMEZ, SOLUYAMAZ',1450,250,t,t<ST[30]?Wf(29,'yedi'):t<ST[31]?Wf(30,'serinletiyor'):t<ST[32]?Wf(31,'damarları'):ST[32]+0.2,{bg:'#7ee0ff',size:46});return s;}
  if(t<ST[34]){s+=personL(800,1000,1.5,{t,arm:1.6,shirt:'#ffd23f'})+`<path d="M860,580 q50,-30 60,40" stroke="#c98a5a" stroke-width="22" fill="none" stroke-linecap="round"/>`;s+=pill('DENEY: KULAĞINI BÜYÜT!',1350,300,t,ST[33]+0.2,{bg:'#b8f08a',size:50});return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;const g=t<ST[35]?0:EZ(ph(t,ST[35],E(35)));s+=`<g transform="translate(960,560)"><path d="M-300,-200 Q0,-320 300,-200 L300,-60 Q0,40 -300,-60Z" fill="#9a8468" stroke="${K}" stroke-width="9"/><rect x="-70" y="-80" width="64" height="${140+g*120}" rx="10" fill="#fffdf0" stroke="${K}" stroke-width="7"/><rect x="6" y="-80" width="64" height="${140+g*120}" rx="10" fill="#fffdf0" stroke="${K}" stroke-width="7"/></g>`;
  s+=pill(t<ST[35]?'DİŞLER HİÇ DURMADAN UZAR':t<ST[36]?'HAFTADA ~2 MM • YILDA ~10 CM':t<ST[37]?'KEMİRİNCE AŞINIR':'LİFLİ OT = DİŞ FIRÇASI',960,170,t,t<ST[35]?Wf(34,'uzuyor'):t<ST[36]?Wf(35,'iki'):t<ST[37]?Wf(36,'kemiriyor'):ST[37]+0.2,{bg:'#ffd23f',size:48});return s;}
// 38-46 mutfak, iki kaka
function rFood(t){let s=meadowL(t);s+=chapter('MUTFAK',t,ST[38],'#b8f08a');
  if(t<ST[41]){s+=RB(700,900,1.1,{t,chew:1});if(t>=ST[39])s+=carrot(1300,880,1.4)+`<g transform="translate(1500,900)"><ellipse rx="70" ry="50" fill="#5f9e3e" stroke="${K}" stroke-width="5"/></g>`;
    s+=pill(t<ST[39]?'OTÇUL: ÇİMEN, YAPRAK, KÖK':t<ST[40]?'TAZE VE SULU BİTKİLER':'GÜNDE 100-150 GRAM',1300,250,t,t<ST[39]?ST[38]+0.2:t<ST[40]?ST[39]+0.2:Wf(40,'yüz'),{bg:'#b8f08a',size:46});return s;}
  if(t<ST[42]){s+=bigText('HAZIR MISIN?',960,450,110,t,ST[41]+0.2,{col:'#ffd23f'});return s;}
  s+=RB(600,900,1,{t,chew:t>=ST[44]});s+=pellets(1150,700,1.6,0)+lbl('SERT: ATIK',1190,850,40);if(t>=ST[43])s+=pellets(1500,700,1.6,1)+lbl('YUMUŞAK: DEĞERLİ!',1540,850,40,'#b8f08a');
  if(t>=ST[44])s+=pill('İKİNCİ KEZ SİNDİRİR!',960,170,t,Wf(44,'ikinci'),{bg:'#ffd23f',size:52});if(t>=ST[46])s+=pill('YEMEĞİ İKİ TURDA YER',960,290,t,ST[46]+0.2,{bg:'#fff',size:46});return s;}
// 47-52 bir gün, koku
function rDay(t){let s=meadowL(t,{dusk:t<ST[48]||t>=ST[49]});s+=chapter('BİR GÜN',t,ST[47],'#ffd23f');
  if(t<ST[49]){s+=RB(800,900,1,{t,chew:t<ST[48]});if(t>=ST[48])s+=lbl('Z z z',950,600,60);s+=pill(t<ST[48]?'ŞAFAK VE AKŞAMÜSTÜ':'GÜNDÜZ YUVADA DİNLENME',960,170,t,ST[47]+0.2,{bg:'#fff',size:48});return s;}
  if(t<ST[51]){s+=`<ellipse cx="400" cy="920" rx="70" ry="30" fill="#4a3220" stroke="${K}" stroke-width="5"/>`+RB(1300,900,0.8,{t,chew:1});s+=`<path d="M470,920 L1200,920" stroke="#fff" stroke-width="8" stroke-dasharray="20 16"/>`;s+=pill('150-200 METRE',840,820,t,Wf(49,'yüz elli'),{bg:'#ffd23f',size:46});if(t>=ST[50])s+=pill('TEHLİKEDE HEMEN YUVAYA',960,170,t,ST[50]+0.2,{bg:'#b8f08a',size:46});return s;}
  s+=RB(800,900,1.1,{t})+`<ellipse cx="1150" cy="930" rx="90" ry="40" fill="#9aa3ad" stroke="${K}" stroke-width="6"/>`;for(let i=0;i<4;i++){const u=(t*0.6+i/4)%1;s+=`<path d="M${1150+i*20},${880-u*200} q20,-20 0,-40" stroke="#c9a0ff" stroke-width="8" fill="none" opacity="${1-u}"/>`;}
  s+=pill(t<ST[52]?'ÇENE ALTI KOKU BEZLERİ':'"BURASI BENİM!"',1350,250,t,t<ST[52]?Wf(51,'koku'):ST[52]+0.2,{bg:'#c9a0ff',size:46});return s;}
// 53-63 tehlike
function rDanger(t){let s=meadowL(t);s+=chapter('TEHLİKE!',t,ST[53],'#ff7a59');
  if(t<ST[57]){const th=t>=ST[54]&&t<ST[55]+1;s+=RB(700,900,1.1,{t,thump:th,ears:0.1})+fox(1650,720,0.6,t,1);if(th)s+=bigText('GÜM! GÜM!',700,520,90,t,Wf(54,'Güm'),{col:'#ffd23f'});
    if(t>=ST[55]){const u=EZ(ph(t,ST[55],ST[55]+1.5));for(let i=0;i<3;i++)s+=RB(lerp(1000+i*150,300+i*80,u),930,0.55,{t:t+i,hop:u<1,flip:1});}
    if(t>=ST[56])s+=pill('BEYAZ KUYRUK = İŞARET',1300,250,t,Wf(56,'beyaz'),{bg:'#fff',size:48});else if(t>=ST[55])s+=pill('"TEHLİKE VAR!"',1300,250,t,Wf(55,'Tehlike'),{bg:'#ff7a59',col:'#fff',size:50});return s;}
  if(t<ST[58]){[['TİLKİ',fox(0,40,0.4,t)],['KEDİ',''],['GELİNCİK',''],['ŞAHİN',eagleSil(0,0,0.35,t)],['BAYKUŞ','']].forEach(([l,g],i)=>{const k=pop(t,ST[57]+0.3+i*0.6,0.4);if(k>0)s+=`<g transform="translate(${260+i*350},360) scale(${k})"><circle r="120" fill="#fff" stroke="${K}" stroke-width="8"/>${g||lbl(l[0],0,25,90,'#ff7a59')}${lbl(l,0,180,40)}</g>`;});return s;}
  if(t<ST[61]){const u=ph(t,ST[59],E(60));const zx=lerp(300,1500,u),zy=900-Math.abs(Math.sin(u*Math.PI*4))*60;s+=`<ellipse cx="1600" cy="930" rx="80" ry="34" fill="#4a3220" stroke="${K}" stroke-width="5"/>`;if(t<ST[60]+1)s+=RB(zx,zy,0.8,{t,hop:1,flip:Math.floor(u*8)%2==1});s+=fox(lerp(0,1100,u),940,0.6,t);
    s+=pill(t<ST[59]?'DİKKAT • HIZ • YUVA':t<ST[60]?'SAĞA SOLA ZİKZAK!':'TÜNELE DAL!',960,170,t,t<ST[59]?ST[58]+0.2:t<ST[60]?ST[59]+0.2:ST[60]+0.2,{bg:'#ffd23f',size:50});return s;}
  s+=RB(700,900,1,{t,chew:1});for(let i=0;i<6;i++)s+=RB(1000+i*120,940,0.35,{t:t+i,fur:1});s+=pill(t<ST[62]?'HAYAT ÇOK ZOR':t<ST[63]?'GEBELİK ~1 AY':'YILDA 7-8 KEZ YAVRU',1300,250,t,t<ST[62]?ST[61]+0.2:t<ST[63]?Wf(62,'bir ay'):Wf(63,'yedi'),{bg:'#fff',size:48});return s;}
// 64-69 büyüme
function rGrow(t){let s=meadowL(t);s+=RB(800,900,t<ST[65]?0.8:1.1,{t,chew:1});
  s+=pill(t<ST[65]?'4 HAFTA: SÜT BİTTİ':t<ST[66]?'8 AYLIK: YETİŞKİN':t<ST[67]?'1,5-2,5 KG ≈ KÜÇÜK KEDİ':t<ST[68]?'~40-50 CM':t<ST[69]?'DOĞADA BİRKAÇ YIL':'EVDE ~9 YIL',1350,250,t,t<ST[65]?ST[64]+0.2:t<ST[66]?ST[65]+0.2:t<ST[67]?Wf(66,'bir buçuk'):t<ST[68]?ST[67]+0.2:t<ST[68+1]?ST[68]+0.2:ST[69]+0.2,{bg:'#b8f08a',size:46});return s;}
// 70-79 yabani tavşan, evcil
function rHare(t){let s=meadowL(t);s+=chapter('YABANİ TAVŞAN',t,ST[70],'#b9874e');
  if(t<ST[72]){s+=RB(600,900,1,{t})+RB(1300,900,1,{t:t+1,hare:1});s+=pill(t<ST[71]?'AYNI MI?':'HAYIR! FARKLI YAŞIYORLAR',960,170,t,t<ST[71]?ST[70]+0.3:ST[71]+0.2,{bg:'#ffd23f',size:50});return s;}
  if(t<ST[75]){s+=`<line x1="960" y1="250" x2="960" y2="1080" stroke="#fff" stroke-width="10" stroke-dasharray="20 14"/>`;s+=RB(1450,900,0.6,{t,hare:1,fur:1})+lbl('TÜYLÜ, GÖZLER AÇIK',1450,560,40);if(t>=ST[73])s+=lbl('YUVA YOK: AÇIK ALAN',1450,640,36,'#ffd23f');
    if(t>=ST[74])s+=`<g transform="translate(480,820)"><ellipse rx="300" ry="150" fill="#5a3e28" stroke="#4a3220" stroke-width="14"/></g>`+RB(480,880,0.5,{t,baby:1})+lbl('ÇIPLAK, GÖZLER KAPALI',480,600,40)+lbl('GÜVENLİ YERALTI YUVASI',480,660,36,'#b8f08a');
    s+=pill('YABANİ TAVŞAN YAVRUSU',1450,250,t,ST[72]+0.2,{bg:'#b9874e',size:42})+(t>=ST[74]?pill('SENİN YAVRUN',480,250,t,ST[74]+0.2,{bg:'#9a8468',col:'#fff',size:42}):'');return s;}
  if(t<ST[77]){const u=ph(t,ST[75],E(75));s+=RB(lerp(200,1700,u),900,1,{t,hare:1,hop:1});s+=pill(t<ST[76]?'70 KM/SAAT+ (KISA MESAFEDE)':'YALNIZ YAŞAR',960,170,t,t<ST[76]?Wf(75,'yetmiş'):ST[76]+0.2,{bg:'#ffd23f',size:48});return s;}
  s+=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/><rect y="800" width="${VW}" height="280" fill="#d8c8a8"/>`;s+=RB(700,880,1,{t,flip:0}).replace('#9a8468','#f2f2f2')+RB(1250,880,1,{t:t+1});
  s+=pill(t<ST[78]?'EVCİL TAVŞAN = AVRUPA TAVŞANI':t<ST[79]?'DNA: GÜNEY FRANSA':'BİLİM MASALI DEĞİŞTİRİR',960,170,t,t<ST[78]?ST[77]+0.2:t<ST[79]?Wf(78,'DNA'):ST[79]+0.2,{bg:'#7ee0ff',size:46});return s;}
// 80-90 zincir, Avustralya
function rChain(t){
  if(t<ST[85]){let s=meadowL(t);s+=chapter('DOĞA ZİNCİRİ',t,ST[80],'#b8f08a');s+=lynx(1350,950,0.9,t)+RB(600,900,1,{t});
    s+=pill(t<ST[81]?'TAVŞAN = ÇOK ÖNEMLİ':t<ST[82]?'İBER VAŞAĞI: ~3/4 TAVŞAN':t<ST[83]?'HASTALIKLAR: TAVŞAN AZALDI':t<ST[84]?'VAŞAK DA ZORDA':'BİR ZİNCİRİN HALKASI',960,170,t,t<ST[81]?ST[80]+0.2:t<ST[82]?Wf(81,'vaşağı'):t<ST[83]?ST[82]+0.2:t<ST[84]?ST[83]+0.2:ST[84]+0.2,{bg:'#ffd23f',size:46});return s;}
  let s=`<rect width="${VW}" height="${VH}" fill="url(#gSkyAu)"/><rect y="700" width="${VW}" height="380" fill="#d9a05a"/>`;s+=chapter('AVUSTRALYA',t,ST[85],'#e8a65a');
  if(t<ST[87]){const k=pop(t,ST[85]+0.3,0.4);if(k>0)s+=`<g transform="translate(1450,400) scale(${k})">${auMapK(0,0,0.9,t)}</g>`;if(t>=ST[86])s+=personL(500,1000,1.1,{t,hat:1,shirt:'#7a5a3a'})+Array.from({length:4},(_,i)=>RB(700+i*90,950,0.35,{t:t+i})).join('')+pill('1859: ~24 TAVŞAN',700,250,t,Wf(86,'1859'),{bg:'#fff',size:48});return s;}
  const n=Math.min(40,Math.round(lerp(4,40,ph(t,ST[87],E(88)))));for(let i=0;i<n;i++)s+=RB(100+rnd(i)*1700,760+rnd(i+5)*280,0.3,{t:t+i,chew:i%2,flip:i%3==0});
  s+=pill(t<ST[88]?'HIZLA ÇOĞALDILAR':t<ST[89]?'OTLAR BİTTİ':t<ST[90]?'BUGÜN YÜZ MİLYONLARCA':'HER HAYVANIN YERİ KENDİ EVİ',960,170,t,t<ST[88]?ST[87]+0.2:t<ST[89]?ST[88]+0.2:t<ST[90]?Wf(89,'yüz'):ST[90]+0.2,{bg:t<ST[90]?'#ff7a59':'#b8f08a',col:t<ST[90]?'#fff':K,size:46});return s;}
// 91-95 özet ve final
function rEnd(t){let s=meadowL(t);
  if(t<ST[94]){s+=RB(1550,900,0.9,{t,chew:1});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[91],{col:'#fff'});
    [['YERALTI YUVASI',Wf(92,'yerin')],['HER YÖNÜ GÖREN GÖZLER',Wf(92,'Gözlerin')],['KULAK = KLİMA',Wf(92,'serinletiyor')],['UZAYAN DİŞLER',Wf(93,'Dişlerin')],['İKİ TUR YEMEK',Wf(93,'iki')],['GÜM GÜM UYARI',Wf(93,'yere')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*150,t,tt,{bg:['#c9a06a','#ffd23f','#7ee0ff','#fff','#b8f08a','#ff7a59'][i],size:40}));return s;}
  if(t<ST[95]){s+=RB(1400,900,0.9,{t});s+=pill('DOĞAYA ÖZEN',550,280,t,Wf(94,'Doğal'),{bg:'#b8f08a',size:46})+pill('YUVALARA RAHAT VER',550,420,t,Wf(94,'yuvalarında'),{bg:'#ffd23f',size:46})+pill('EVCİL TAVŞANA İYİ BAK',550,560,t,Wf(94,'iyi bak'),{bg:'#fff',size:46});s+=chapter('NE YAPABİLİRİZ?',t,ST[94],'#b8f08a');return s;}
  s+=RB(960,900,1.3,{t,hop:1})+conf(t)+bigText('TAVŞAN!',960,190,150,t,ST[95]+0.1,{col:'#fff'});return s;}
runFramesL([[0,rNest],[ST[12]-0.3,rHome],[ST[23]-0.3,rBody],[ST[38]-0.3,rFood],[ST[47]-0.3,rDay],[ST[53]-0.3,rDanger],[ST[64]-0.3,rGrow],[ST[70]-0.3,rHare],[ST[80]-0.3,rChain],[ST[91]-0.3,rEnd]],'TAVŞAN');
