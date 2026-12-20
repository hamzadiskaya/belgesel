setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
const HO=(x,y,s,o={})=>horse(x,y,s,o);const FO=(x,y,s,o={})=>horse(x,y,s,Object.assign({foal:1,col:'#b5763a',blaze:1,mane:'#5a3a1e'},o));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function xmarkL(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-90,-90 L90,90 M90,-90 L-90,90" stroke="#ff3b3b" stroke-width="26" stroke-linecap="round"/></g>`;}
function tickL(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><circle r="80" fill="#7ac74f" stroke="${K}" stroke-width="7"/><path d="M-40,0 l28,30 l52,-60" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
function lbl(s,x,y,sz=40,c='#fff'){return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
const MARE='#6b4226';
function herd(t,n=5,y=760,sc=0.4){const C=['#d8d8d8','#c9a06a','#8a5a32','#a8431c','#2a2420','#b5763a'];let s='';for(let i=0;i<n;i++)s+=HO(150+i*(1700/n),y+(i%2)*20,sc,{t:t+i,col:C[i%6],mane:i%6==0?'#888':'#2a1a10',graze:i%2,flip:i%3==0});return s;}
// 0-13 doğum gecesi
function aBirth(t){let s=erciyesL(t,{night:t<ST[14]})+herd(t,4,720,0.32);
  const stand=t<ST[7]?0:t<ST[8]?0.4+0.3*Math.sin(t*4):1;
  if(t<ST[3])s+=HO(800,920,0.9,{t,col:MARE});else if(t<ST[10])s+=HO(700,920,0.9,{t,col:MARE,lie:t<ST[7],graze:t>=ST[7]})+(t>=ST[3]+1?(stand<0.6?FO(1150,940,0.6,{t,lie:1}):FO(1150,940,0.6,{t})):'');
  else s+=HO(700,920,0.9,{t,col:MARE})+(t<ST[12]?FO(960,940,0.6,{t,graze:1}):FO(1050,940,0.6,{t,lie:1,sleep:1}));
  if(t>=ST[7]&&t<ST[9]&&Math.sin(t*3)<-0.5)s+=bigText('PAT!',1150,560,90,t,ST[7]+0.5,{col:'#ffd23f'});
  if(t<ST[1])s+=bigText('AT',960,230,180,t,0.6,{col:'#ffd23f',until:E(0)+0.3})+bigText('rüzgâr gibi koşan yılkı tayı',960,330,58,t,1.2,{col:'#fff',until:E(0)+0.3});
  else if(t<ST[2])s+=pill('ERCİYES DAĞI • YILKI SÜRÜSÜ',960,170,t,Wf(1,'Erciyes'),{bg:'#b8f08a',size:48});
  else if(t<ST[3])s+=pill('~11 AY BEKLEYİŞ',960,170,t,Wf(2,'on bir'),{bg:'#ffd23f',size:52});
  else if(t<ST[5])s+=pill('TAY = AT YAVRUSU',960,170,t,Wf(4,'tay'),{bg:'#ff9fb3',size:52});
  else if(t<ST[6])s+=pill('ANNENİN SESİ',960,170,t,ST[5]+0.2,{bg:'#fff',size:52});
  else if(t<ST[7])s+=pill('HEMEN AYAĞA KALK!',960,170,t,ST[6]+0.2,{bg:'#ff7a59',col:'#fff',size:52});
  else if(t<ST[9])s+=pill('3. DENEMEDE: AYAKTA!',960,170,t,Wf(8,'Üçüncüde'),{bg:'#b8f08a',size:52});
  else if(t<ST[10])s+=pill('~1 SAAT • BEBEK: ~1 YIL',960,170,t,ST[9]+0.2,{bg:'#ffd23f',size:48});
  else if(t<ST[12])s+=pill('SICACIK SÜT',960,170,t,Wf(10,'süt'),{bg:'#fff',size:52});
  else if(t<ST[13])s+=pill('KISA KISA UYKU',960,170,t,ST[12]+0.2,{bg:'#c9a0ff',size:52});
  else s+=pill('ANNE NÖBETTE',960,170,t,ST[13]+0.2,{bg:'#fff',size:52});return s;}
// 14-19 sürü
function aHerd(t){let s=erciyesL(t,{flowers:1})+herd(t,6,780,0.42);s+=HO(600,960,0.75,{t,col:MARE})+FO(950,970,0.55,{t,look:1});s+=chapter('SÜRÜ',t,ST[15],'#b8f08a');
  if(t>=ST[17]&&t<ST[18])s+=HO(1500,960,0.85,{t,col:'#2a2420',neigh:1});if(t>=ST[18])s+=HO(lerp(1300,1800,ph(t,ST[18],E(19))),960,0.7,{t,col:'#c9a06a',gait:1});
  s+=pill(t<ST[15]?'1 GÜNLÜK':t<ST[16]?'GRİ • KULA • KESTANE • KIZIL • SİYAH':t<ST[17]?'ANNELER • YAVRULAR • AYGIR':t<ST[18]?'AYGIR: KORUYUCU':'LİDER: NE İSTEDİĞİNİ BİLEN KISRAK',960,170,t,t<ST[15]?ST[14]+0.2:t<ST[16]?ST[15]+0.2:t<ST[17]?ST[16]+0.2:t<ST[18]?ST[17]+0.2:ST[18]+0.2,{bg:'#ffd23f',size:44});return s;}
// 20-29 gözler, kulaklar, sesler
function aSense(t){let s=erciyesL(t);s+=chapter('DUYULAR',t,ST[20],'#7ee0ff');
  if(t<ST[24]){s+=HO(900,960,1,{t,col:'#b5763a',blaze:1});const k=EZ(ph(t,ST[21],ST[21]+1.2));if(t>=ST[21])s+=`<circle cx="1180" cy="520" r="${700*k}" fill="#ffd23f" opacity=".18"/>`;if(t>=ST[22])s+=`<path d="M1260,560 L1500,500 L1500,620Z" fill="#ff3b3b" opacity=".35"/><path d="M640,640 L400,580 L400,720Z" fill="#ff3b3b" opacity=".35"/>`;
    s+=pill(t<ST[21]?'GÖZLER YANLARDA':t<ST[22]?'~340 DERECE!':t<ST[23]?'2 KÖR NOKTA: ÖN VE ARKA':'ARKADAN YAKLAŞMA!',960,170,t,t<ST[21]?Wf(20,'yanlarında'):t<ST[22]?Wf(21,'kırk'):t<ST[23]?Wf(22,'kör'):ST[23]+0.2,{bg:t<ST[22]?'#ffd23f':'#ff7a59',col:t<ST[22]?K:'#fff',size:48});return s;}
  if(t<ST[27]){const e=t<ST[25]?Math.sin(t*2):t<ST[26]?0.8:Math.sin(t*1.5);s+=HO(900,960,1,{t,col:'#b5763a',blaze:1,ears:e});if(t>=ST[25]&&t<ST[26])s+=bigText('ÇITIR?',1500,400,80,t,Wf(25,'çıtırtı'),{col:'#fff'});
    s+=pill(t<ST[25]?'KULAKLAR 180° DÖNER':t<ST[26]?'BİRİ ORAYA, BİRİ ANNEYE':'KULAK DİLİ: DİK = İLGİ',960,170,t,t<ST[25]?Wf(24,'yüz seksen'):t<ST[26]?ST[25]+0.2:ST[26]+0.2,{bg:'#7ee0ff',size:46});return s;}
  s+=HO(700,960,0.9,{t,col:MARE,neigh:Math.abs(Math.sin(t*3))})+FO(1150,970,0.6,{t});for(let i=0;i<3;i++){const r=(t*120+i*80)%240;s+=`<circle cx="820" cy="560" r="${r+40}" fill="none" stroke="#fff" stroke-width="6" opacity="${(1-r/240)*0.7}"/>`;}
  s+=pill(t<ST[28]?'ALÇAK KİŞNEME: "BURADAYIM"':t<ST[29]?'YÜKSEK KİŞNEME: SÜRÜYE SESLEN':'AYNI ANDA 2 SES!',960,170,t,ST[27]+0.2,{bg:'#fff',size:46});return s;}
// 30-42 bir gün
function aDay(t){const ph_=t<ST[33]?0:t<ST[34]?1:t<ST[38]?2:t<ST[41]?3:t<ST[42]?4:5;let s=erciyesL(t,{dusk:ph_==0||ph_==4,night:ph_==5,creek:ph_==3});s+=herd(t,4,760,0.36);s+=chapter('BİR GÜN',t,ST[30],'#ffd23f');
  if(ph_==0){s+=HO(700,960,0.85,{t,col:MARE,graze:1})+FO(1050,970,0.55,{t,graze:t>=ST[31]});s+=pill(t<ST[31]?'ŞAFAK • 3 HAFTALIK':t<ST[32]?'İLK OT: ACAYİP TAT!':'GÜNÜN ÇOĞU OTLAYARAK',960,170,t,t<ST[31]?ST[30]+0.2:t<ST[32]?ST[31]+0.2:ST[32]+0.2,{bg:'#b8f08a',size:48});}
  if(ph_==1){s+=eagleSil(lerp(-200,2100,ph(t,ST[33],E(33))),200,0.6,t)+HO(700,960,0.85,{t,col:MARE,ears:0.9})+FO(1050,970,0.55,{t});s+=pill('GÖKYÜZÜNDE GÖLGE! SADECE KARTAL',960,170,t,ST[33]+0.2,{bg:'#fff',size:44});}
  if(ph_==2){s+=HO(700,960,0.85,{t,col:MARE,sleep:1})+(t>=ST[37]?FO(1050,980,0.55,{t,lie:1,sleep:1}):FO(1050,970,0.55,{t,sleep:1}));s+=lbl('Z z z',820,520,60);
    s+=pill(t<ST[35]?'ÖĞLE: AYAKTA UYKU!':t<ST[36]?'EKLEMLER KİLİTLENİR':t<ST[37]?'TEHLİKEDE HEMEN KAÇ':'RÜYA İÇİN YATAR',960,170,t,t<ST[35]?ST[34]+0.2:t<ST[36]?ST[35]+0.2:t<ST[37]?ST[36]+0.2:ST[37]+0.2,{bg:'#c9a0ff',size:48});}
  if(ph_==3){s+=HO(700,940,0.85,{t,col:MARE,graze:1})+FO(1050,950,0.55,{t,graze:1});if(t>=ST[40])s+=wolfSil(1700,800,0.6);s+=pill(t<ST[39]?'İKİNDİ: DEREYE':t<ST[40]?'SERİN SU':'EN BÜYÜK SİLAH: KAÇMAK',960,170,t,t<ST[39]?ST[38]+0.2:t<ST[40]?ST[39]+0.2:ST[40]+0.2,{bg:'#7ee0ff',size:48});}
  if(ph_==4){s+=FO(lerp(300,1600,ph(t,ST[41],E(41))),970,0.6,{t,gait:3});s+=pill('HOP ZIP! KELEBEK GİBİ',960,170,t,ST[41]+0.2,{bg:'#ffd23f',size:50});}
  if(ph_==5){s+=HO(700,960,0.85,{t,col:MARE})+FO(1000,980,0.55,{t,lie:1,sleep:1});s+=pill('GECE: AYGIR NÖBETTE',960,170,t,ST[42]+0.2,{bg:'#fff',size:50});}return s;}
// 43-48 koşu ve toynak
function aRun(t){let s=erciyesL(t);s+=chapter('KOŞU',t,ST[43],'#ff7a59');
  if(t<ST[47]){const g=t<ST[44]?3:t<Wf(44,'tırıs')?1:t<ST[45]?2:3;const sp=[0,0.25,0.5,1][g];s+=HO(((t*700*sp)%2400)-200,960,0.8,{t,col:'#b5763a',gait:g,blaze:1});
    s+=pill(t<ST[44]?'EN BÜYÜK SAVUNMA: KOŞMAK':g==1?'YÜRÜYÜŞ: 5-6 KM/SA':g==2?'TIRIS: ~15 KM/SA':t<ST[46]?'DÖRTNAL: 40-48 KM/SA':'REKOR: 70+ KM/SA (KISA)',960,170,t,t<ST[44]?ST[43]+0.2:g==1?ST[44]+0.2:g==2?Wf(44,'tırıs'):t<ST[46]?ST[45]+0.2:ST[46]+0.2,{bg:'#ffd23f',size:48});return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;s+=`<g transform="translate(700,560)"><path d="M-40,-300 L40,-300 L50,40 L-50,40Z" fill="#b5763a" stroke="${K}" stroke-width="8"/><path d="M-80,40 L80,40 L110,200 L-110,200Z" fill="#2a2420" stroke="${K}" stroke-width="8"/></g>`;if(t>=ST[48])s+=horseshoe(1300,560,1.6);
  s+=pill(t<ST[48]?'PARMAK UCUNDA KOŞAR!':'TOYNAK SÜREKLİ BÜYÜR',960,170,t,t<ST[48]?ST[47]+0.2:ST[48]+0.2,{bg:'#fff',size:50});return s;}
// 49-62 büyüme, dişler
function teeth(t,n){let s='<g transform="translate(960,560)"><path d="M-400,-150 Q0,-260 400,-150 L400,60 Q0,160 -400,60Z" fill="#ff9fb3" stroke="#1d1a16" stroke-width="8"/>';for(let i=0;i<n;i++){const x=-340+i*(680/(n-1||1));s+=`<rect x="${x-24}" y="-120" width="48" height="${i<6||i>n-7?80:110}" rx="10" fill="#fffdf0" stroke="#1d1a16" stroke-width="5"/>`;}return s+'</g>';}
function aGrow(t){
  if(t<ST[54]){let s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;const n=t<ST[50]?6:t<ST[52]?Math.round(lerp(6,12,ph(t,ST[50],E(50)))):14;s+=teeth(t,n);s+=chapter('DİŞLER',t,ST[49],'#fff');
    s+=pill(t<ST[50]?'3 AYLIK: YENİ DİŞLER':t<ST[51]?'8 GÜN • 8 HAFTA • 8 AY':t<ST[52]?'DİŞLER HEP UZAR':t<ST[53]?'~36 DİŞ':'DİŞLERDEN YAŞ TAHMİNİ',960,170,t,t<ST[50]?ST[49]+0.2:t<ST[51]?Wf(50,'sekiz'):t<ST[52]?ST[51]+0.2:t<ST[53]?Wf(52,'otuz'):ST[53]+0.2,{bg:'#ffd23f',size:48});return s;}
  let s=erciyesL(t,{autumn:t<ST[56]});const sc=lerp(0.55,0.85,ph(t,ST[54],E(61)));s+=herd(t,3,760,0.34);
  if(t<ST[58])s+=HO(600,960,0.8,{t,col:MARE})+FO(1000,970,sc*0.9,{t,graze:t<ST[56]});else s+=FO(lerp(800,1100,ph(t,ST[59],E(59))),970,sc,{t,gait:t>=ST[59]&&t<E(59)?1:0})+(t>=ST[59]&&t<ST[60]?HO(1500,960,0.6,{t,col:'#2a2420',gait:1})+HO(1700,960,0.6,{t:t+1,col:'#c9a06a',gait:1}):'');
  s+=pill(t<ST[55]?'6 AYLIK: SONBAHAR':t<ST[56]?'ANNEDEN ÖĞREN':t<ST[57]?'~1 YAŞ: SÜTTEN KESİLME':t<ST[58]?'DOĞADA ~11 AY':t<ST[59]?'1 YAŞINDA':t<ST[60]?'BEKÂR SÜRÜSÜ':t<ST[61]?'4 YAŞINDA YETİŞKİN':t<ST[62]?'SIRA SENDE':'25-30 YIL • REKOR 62!',960,170,t,t<ST[55]?ST[54]+0.2:t<ST[56]?ST[55]+0.2:t<ST[57]?ST[56]+0.2:t<ST[58]?ST[57]+0.2:t<ST[59]?ST[58]+0.2:t<ST[60]?ST[59]+0.2:t<ST[61]?ST[60]+0.2:t<ST[62]?ST[61]+0.2:ST[62]+0.2,{bg:'#b8f08a',size:48});return s;}
// 63-74 insanlar, yılkı, Moğol atı
function aHuman(t){
  if(t<ST[67]){let s=`<rect width="${VW}" height="${VH}" fill="#f6dcae"/><path d="M0,700 Q960,640 1920,700 L1920,${VH} L0,${VH}Z" fill="#d9b06a"/>`;s+=chapter('İNSANLAR VE ATLAR',t,ST[63],'#ffd23f');
    if(t<ST[65]){s+=HO(900,960,0.9,{t,col:'#c9a06a'});if(t>=ST[64])s+=`<g transform="translate(860,800)">${personL(0,0,0.7,{t,hat:1,shirt:'#ff7a59'})}</g>`;s+=pill(t<ST[64]?'4-6 BİN YIL ÖNCE • ORTA ASYA':'BİRİ SIRTINA ÇIKTI!',960,170,t,ST[63]+0.2,{bg:'#fff',size:48});}
    else if(t<ST[66]){s+=HO(lerp(300,1500,ph(t,ST[65],E(65))),960,0.85,{t,col:'#8a5a32',gait:1})+`<g transform="translate(${lerp(300,1500,ph(t,ST[65],E(65)))-40},800)">${personL(0,0,0.65,{t,shirt:'#4a8fe0'})}</g>`;s+=pill('YÜK • TARLA • HABER',960,170,t,ST[65]+0.2,{bg:'#ffd23f',size:50});}
    else{s+=horseshoe(960,560,2.2);s+=pill('DEMİR NAL • ~BİN YIL ÖNCE',960,170,t,ST[66]+0.2,{bg:'#fff',size:48});}return s;}
  if(t<ST[71]){let s=erciyesL(t);if(t<ST[68]){s+=car(500,960,0.9,'#ff7a59')+`<g transform="translate(1300,960)"><rect x="-200" y="-120" width="300" height="120" fill="#e04a4a" stroke="${K}" stroke-width="6"/><circle cx="-130" cy="10" r="50" fill="#333"/><circle cx="60" cy="20" r="34" fill="#333"/></g>`;s+=pill('MAKİNELER ÇIKTI',960,170,t,ST[67]+0.2,{bg:'#fff',size:50});return s;}
    s+=herd(t,t<ST[69]?6:t<ST[70]?2:4,880,0.5);s+=pill(t<ST[69]?'YILKI ATLARI':t<ST[70]?'500+ → BUGÜN 70+':'KUYU, SU, DERNEK: YARDIM!',960,170,t,t<ST[69]?Wf(68,'yılkı'):t<ST[70]?Wf(69,'beş'):ST[70]+0.2,{bg:t<ST[70]&&t>=ST[69]?'#ff7a59':'#b8f08a',col:t<ST[70]&&t>=ST[69]?'#fff':K,size:48});return s;}
  let s=`<rect width="${VW}" height="${VH}" fill="url(#gSkyMx)"/><path d="M0,700 Q960,660 1920,700 L1920,${VH} L0,${VH}Z" fill="#c9b07a"/>`;s+=chapter('MOĞOL YABANİ ATI',t,ST[71],'#c9a06a');
  const n=t<ST[72]?3:t<ST[73]?0:t<ST[74]?3:6;for(let i=0;i<n;i++)s+=HO(300+i*260,960-(i%2)*30,0.55,{t:t+i,prz:1,col:'#c9a06a',mane:'#2a1a10',graze:i%2});if(t>=ST[72]&&t<ST[73])s+=xmarkL(960,600,t,ST[72]+0.4);
  s+=pill(t<ST[72]?'"TAHİ"':t<ST[73]?'1969: DOĞADAN SİLİNDİ':t<ST[74]?'1992: EVE DÖNÜŞ!':'YÜZLERCESİ KURTULUYOR',960,170,t,t<ST[72]?Wf(71,'Tahi'):t<ST[73]?Wf(72,'1969'):t<ST[74]?Wf(73,'1992'):ST[74]+0.2,{bg:t>=ST[72]&&t<ST[73]?'#ff7a59':'#b8f08a',col:t>=ST[72]&&t<ST[73]?'#fff':K,size:48});return s;}
// 75-81 özet, final
function aEnd(t){let s=erciyesL(t,{flowers:1});
  if(t<ST[78]){s+=HO(1450,960,0.75,{t,col:MARE})+FO(1700,970,0.5,{t});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[75],{col:'#fff'});
    [['YILKI SÜRÜSÜ',Wf(76,'yılkı')],['1 SAATTE AYAKTA',Wf(76,'saatte')],['YANLARDA GÖZLER',Wf(76,'Gözlerin')],['AYAKTA UYKU',Wf(76,'ayakta')],['BİNLERCE YIL İNSANLA',Wf(77,'binlerce')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*150,t,tt,{bg:['#b8f08a','#ffd23f','#7ee0ff','#c9a0ff','#fff'][i],size:42}));return s;}
  if(t<ST[81]){s+=HO(1450,960,0.8,{t,col:'#b5763a',blaze:1});s+=pill('YAVAŞÇA YAKLAŞ',550,260,t,Wf(79,'yavaşça'),{bg:'#b8f08a',size:46})+pill('ARKASINDAN YAKLAŞMA',550,400,t,Wf(79,'arkasından'),{bg:'#ff7a59',col:'#fff',size:44});if(t>=ST[80])s+=pill('YEM VERME, UZAKTAN SEYRET',550,540,t,ST[80]+0.2,{bg:'#fff',size:42});s+=chapter('NE YAPABİLİRİZ?',t,ST[78],'#b8f08a');return s;}
  s+=FO(((t-ST[81])*500)%2200-100,970,0.8,{t,gait:3})+conf(t)+bigText('AT!',960,190,170,t,ST[81]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,aBirth],[ST[14]-0.3,aHerd],[ST[20]-0.3,aSense],[ST[30]-0.3,aDay],[ST[43]-0.3,aRun],[ST[49]-0.3,aGrow],[ST[63]-0.3,aHuman],[ST[75]-0.3,aEnd]],'AT');
