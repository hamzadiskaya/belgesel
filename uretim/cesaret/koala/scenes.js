setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
const KO=(x,y,s,o={})=>koala(x,y,s,o);
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function xmarkL(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-90,-90 L90,90 M90,-90 L-90,90" stroke="#ff3b3b" stroke-width="26" stroke-linecap="round"/></g>`;}
function tickL(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><circle r="80" fill="#7ac74f" stroke="${K}" stroke-width="7"/><path d="M-40,0 l28,30 l52,-60" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
function lbl(s,x,y,sz=40,c='#fff'){return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function branchK(y=760){return `<path d="M-40,${y} C600,${y-50} 1300,${y+30} 1980,${y-20}" stroke="#d8cfc0" stroke-width="46" fill="none" stroke-linecap="round"/><path d="M-40,${y} C600,${y-50} 1300,${y+30} 1980,${y-20}" stroke="${K}" stroke-width="56" fill="none" opacity=".2"/>`;}
// 0-13 doğum ve kese
function kBirth(t){
  if(t<ST[6]){let s=`<rect width="${VW}" height="${VH}" fill="#4a4e58"/><ellipse cx="960" cy="560" rx="760" ry="620" fill="#9a9ea7"/>`;for(let i=0;i<80;i++)s+=`<path d="M${rnd(i)*1900},${rnd(i+1)*1080} q6,14 0,28" stroke="#b5b9c2" stroke-width="5" fill="none"/>`;
    s+=`<ellipse cx="960" cy="300" rx="220" ry="90" fill="#7a7e88" stroke="${K}" stroke-width="7"/>`+lbl('KESE',960,215,40);
    const u=t<ST[5]?0:EZ(ph(t,ST[5],E(5)));s+=joeyPink(960,lerp(900,420,u),t<ST[2]?1:2.2,t);
    if(t<ST[1])s+=bigText('KOALA',960,220,170,t,0.6,{col:'#cfd3dc',until:E(0)+0.3})+bigText('ağaçların uykucu dostu',960,330,60,t,1.2,{col:'#fff',until:E(0)+0.3});
    if(t>=ST[2]&&t<ST[3])s+=pill('1-2 CM • 1 GRAMDAN AZ',960,140,t,ST[2]+0.2,{bg:'#ff9fb3',size:50})+lbl('≈ JELİBON',960,640,56);
    if(t>=ST[3]&&t<ST[4])s+=pill('KÖR • KULAKSIZ • TÜYSÜZ',960,140,t,ST[3]+0.2,{bg:'#fff',size:50});
    if(t>=ST[4]&&t<ST[5])s+=bigText('YUKARI, YUKARI!',960,640,80,t,Wf(4,'yukarı'),{col:'#ffd23f'});
    if(t>=ST[5])s+=bigText('HOP HOP HOP!',1400,700,80,t,ST[5]+0.1,{col:'#ffd23f'});return s;}
  if(t<ST[8]){let s=eucForestL(t)+eucTree(1500,1150,1,t);s+=KO(800,900,1,{t,pose:'sit'});s+=chapter('KESELİ MEMELİ',t,ST[6],'#ff9fb3');
    if(t>=ST[7]){s+=pill('"KOALA AYISI"?',1400,220,t,ST[7]+0.2,{bg:'#fff',size:50})+xmarkL(1400,380,t,Wf(7,'ayı değilsin'),0.8)+pill('VOMBATA BENZER',1400,560,t,Wf(7,'vombat'),{bg:'#b8f08a',size:46});}else s+=pill('KANGURU GİBİ KESE!',1400,250,t,Wf(6,'kese'),{bg:'#ff9fb3',size:52});return s;}
  let s=`<rect width="${VW}" height="${VH}" fill="#3a2a30"/><circle cx="960" cy="560" r="430" fill="#7a4a5a" stroke="#2a1a20" stroke-width="40"/>`;s+=joeyPink(960,600,t<ST[12]?3:lerp(3,4,ph(t,ST[12],E(13))),t);
  if(t<ST[9])s+=pill('KESENİN KAPISI AŞAĞIDA',960,140,t,ST[8]+0.2,{bg:'#fff',size:50});else if(t<ST[10])s+=pill('KARANLIK • SICAK • GÜVENLİ',960,140,t,Wf(9,'Karanlık'),{bg:'#ff9fb3',size:48});
  else if(t<ST[12])s+=pill('YAVRU',960,140,t,Wf(11,'yavru'),{bg:'#ff9fb3',size:56});else if(t<ST[13])s+=pill('~6 AY KESEDE',960,140,t,ST[12]+0.2,{bg:'#ffd23f',size:54});else s+=bigText('TIK TIK',960,960,80,t,Wf(13,'Tık'),{col:'#ff9fb3'});return s;}
// 14-20 yer, keseden bakış
function kPlace(t){let s=eucForestL(t)+eucTree(500,1150,1.1,t)+eucTree(1450,1180,1.2,t+2);
  if(t<ST[18]){const k=pop(t,Wf(15,'Avustralya'),0.45);if(k>0&&t<ST[16])s+=`<g transform="translate(960,480) scale(${k})">${auMapK(0,0,1.1,t)}</g>`;
    if(t>=ST[16])s+=pill('OKALİPTÜS ORMANI',960,170,t,Wf(16,'okaliptüs'),{bg:'#8fb39a',size:56});if(t>=ST[17])s+=pill('MENTOL KOKUSU',960,290,t,Wf(17,'mentol'),{bg:'#b8f08a',size:46});s+=chapter('NEREDE?',t,ST[14],'#b8f08a');return s;}
  s+=branchK(760);s+=KO(960,760,1,{t,pose:'sit'});const peek=EZ(ph(t,ST[19],ST[19]+1));s+=`<g transform="translate(960,${lerp(720,640,peek)}) scale(.35)">${KO(0,0,1,{t:t+1,baby:1,pose:'sit',look:[0.6,-0.4]})}</g>`;
  s+=pill(t<ST[19]?'5-6 AYLIK':t<ST[20]?'VAY CANINA!':'HER ŞEY ÇOK YENİ',960,170,t,t<ST[19]?ST[18]+0.2:t<ST[20]?Wf(19,'Vay'):ST[20]+0.2,{bg:'#ffd23f',size:54});return s;}
// 21-26 pap
function kPap(t){let s=eucForestL(t)+branchK(760);s+=KO(900,760,1,{t,pose:'sit'})+`<g transform="translate(1180,700) scale(.4)">${KO(0,0,1,{t:t+1,baby:1,pose:'sit',mouth:t>=ST[26]?Math.abs(Math.sin(t*5))*0.6:0,look:[-0.6,0.2]})}</g>`;s+=chapter('PAP',t,ST[21],'#c9a06a');
  if(t<ST[22])s+=bigText('BİRAZ TUHAF...',960,260,90,t,ST[21]+0.3,{col:'#fff'});else if(t<ST[23])s+=pill('PAP: YUMUŞAK BİR TÜR KAKA',960,170,t,Wf(22,'pap'),{bg:'#c9a06a',size:48});
  else if(t<ST[24])s+=bigText('IYY!',960,260,130,t,ST[23]+0.1,{col:'#b8f08a'})+pill('AMA BİR HEDİYE!',960,400,t,Wf(23,'hediye'),{bg:'#ffd23f',size:48});
  else if(t<ST[26]){const k=pop(t,Wf(24,'bakteriler'),0.45);if(k>0)s+=`<g transform="translate(1500,300) scale(${k})"><circle r="150" fill="#fff" stroke="${K}" stroke-width="8"/>${Array.from({length:9},(_,i)=>`<ellipse cx="${Math.cos(i)*80}" cy="${Math.sin(i*1.7)*70}" rx="24" ry="12" fill="${['#7ac74f','#ffd23f','#ff9fb3'][i%3]}" stroke="${K}" stroke-width="3" transform="rotate(${i*40} ${Math.cos(i)*80} ${Math.sin(i*1.7)*70})"/>`).join('')}</g>`+lbl('YARDIMCI BAKTERİLER',1500,520,40);
    if(t>=ST[25])s+=pill('ZEHİRLİ YAPRAĞIN ANAHTARI',700,170,t,Wf(25,'anahtar'),{bg:'#ffd23f',size:46});}
  else s+=bigText('ŞIP ŞIP',1400,300,90,t,ST[26]+0.1,{col:'#c9a06a'});return s;}
// 27-34 sırtta, eller
function kHands(t){
  if(t<ST[30]){let s=eucForestL(t);const u=ph(t,ST[28],E(29));s+=branchK(760)+KO(lerp(500,1400,u),760,1,{t,pose:t>=ST[28]?'climb':'sit',back:t>=ST[28]});
    s+=pill(t<ST[28]?'7 AYLIK':t<ST[29]?'SIRTTA KOVBOY!':'YÜKSEKLİK = EV',960,170,t,t<ST[28]?ST[27]+0.2:t<ST[29]?Wf(28,'kovboy'):ST[29]+0.2,{bg:'#ffd23f',size:54});return s;}
  let s=`<rect width="${VW}" height="${VH}" fill="#eef2e6"/>`;s+=`<g transform="translate(700,560)"><ellipse rx="170" ry="140" fill="#3a3a40" stroke="${K}" stroke-width="8"/>${[[-150,-120],[-90,-200],[60,-200],[130,-140],[-170,40]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="40" ry="70" fill="#3a3a40" stroke="${K}" stroke-width="7" transform="rotate(${i<2?-40:i==4?-80:30} ${x} ${y})"/>`).join('')}</g>`;
  if(t>=ST[31]&&t<ST[34]){s+=`<g transform="translate(1350,520)"><circle r="190" fill="#fff" stroke="${K}" stroke-width="8"/>${Array.from({length:9},(_,i)=>`<ellipse rx="${150-i*16}" ry="${170-i*18}" fill="none" stroke="#c9a08a" stroke-width="7"/>`).join('')}</g>`;s+=pill('PARMAK İZİ!',1350,220,t,Wf(31,'parmak izi'),{bg:'#ffd23f',size:52});if(t>=ST[32])s+=pill('İNSAN + MAYMUN + KOALA',1350,820,t,Wf(32,'maymunlar'),{bg:'#fff',size:44});}
  else if(t<ST[31])s+=pill('2 PARMAK KARŞIDA: SIKI TUTUŞ',960,170,t,Wf(30,'parmağın'),{bg:'#b8f08a',size:48});
  else{s+=eucTree(1400,1150,1,t)+KO(1400,700,0.7,{t,pose:'climb'});s+=pill('KESKİN PENÇELER',960,170,t,Wf(34,'pençelerin'),{bg:'#fff',size:52});}return s;}
// 35-46 yaprak, sindirim, uyku, su
function kLeaf(t){let s=eucForestL(t)+branchK(760);
  if(t<ST[39]){s+=KO(800,760,1,{t,pose:'sit',leaf:t>=ST[38],mouth:t>=ST[38]?Math.abs(Math.sin(t*6))*0.4:0,back:t<ST[37]});s+=chapter('YAPRAK ZAMANI',t,ST[35],'#8fb39a');
    s+=pill(t<ST[36]?'8-10 AYLIK':t<ST[37]?'ÖNCE KOKLA':t<ST[38]?'YÜZLERCE TÜR, BİRKAÇINI YER':'ÇİĞNE ÇİĞNE',1400,250,t,t<ST[36]?ST[35]+0.2:t<ST[37]?Wf(36,'kokluyor'):t<ST[38]?Wf(37,'yüzlerce'):ST[38]+0.2,{bg:'#b8f08a',size:46});return s;}
  if(t<ST[42]){s+=KO(700,760,1,{t,pose:'sit',leaf:1,mouth:Math.abs(Math.sin(t*6))*0.4});
    if(t<ST[40])s+=pill('GÜNDE ~YARIM KİLO',1350,250,t,Wf(39,'yarım'),{bg:'#ffd23f',size:50})+`<g transform="translate(1350,500)"><rect x="-90" y="-130" width="180" height="260" rx="14" fill="#ffd166" stroke="${K}" stroke-width="7"/>${lbl('MAKARNA',0,10,34,K)}</g>`;
    else if(t<ST[41])s+=`<g transform="translate(1350,500)"><path d="M-200,-100 C-100,-160 100,-40 200,-100 C120,0 -120,0 -200,100 C-100,40 100,160 200,100" stroke="#ff9fb3" stroke-width="40" fill="none" stroke-linecap="round"/></g>`+pill('UZUN BAĞIRSAK',1350,250,t,Wf(40,'bağırsak'),{bg:'#ff9fb3',size:48});
    else s+=pill('AZ ENERJİ',1350,250,t,ST[41]+0.2,{bg:'#fff',size:52});return s;}
  if(t<ST[45]){s+=KO(960,760,1.05,{t,pose:'sleep'})+lbl('Z z z',1150,420,70);const h=t<ST[43]?18:Math.round(lerp(8,20,ph(t,ST[43],E(43))))%24;s+=`<g transform="translate(1600,220)"><circle r="90" fill="#fff" stroke="${K}" stroke-width="8"/><path d="M0,0 L0,-60" stroke="${K}" stroke-width="8" transform="rotate(${h*30})" stroke-linecap="round"/></g>`;
    s+=pill(t<ST[43]?'GÜNDE 18 SAATE KADAR UYKU':t<ST[44]?'ENERJİ TASARRUFU':'POPO YASTIĞI!',800,200,t,t<ST[43]?Wf(42,'on sekiz'):t<ST[44]?ST[43]+0.2:Wf(44,'yastık'),{bg:'#ffd23f',size:46});return s;}
  s+=KO(800,760,1,{t,pose:'sit',leaf:t<ST[46]});if(t>=ST[46])s+=`<ellipse cx="1300" cy="1000" rx="260" ry="50" fill="#7ee0ff" stroke="${K}" stroke-width="6"/>`;
  s+=pill(t<ST[46]?'NADİREN SU İÇER':'SICAKTA YUDUM YUDUM',1350,250,t,t<ST[46]?Wf(45,'nadiren'):ST[46]+0.2,{bg:'#7ee0ff',size:48});if(t<ST[46])s+=pill('"SU İÇMEYEN"?',1350,380,t,Wf(45,'su içmeyen'),{bg:'#fff',size:44});return s;}
// 47-58 ayrılık, gece, sesler
function kNight(t){
  if(t<ST[50]){let s=eucForestL(t)+branchK(760);const u=ph(t,ST[49],E(49));s+=KO(700,760,1,{t,pose:'sit',look:[1,0]})+KO(lerp(1000,1500,u),760,0.55,{t:t+1,pose:'sit',baby:1,look:[-1,0]});
    s+=pill(t<ST[48]?'1 YAŞINDA: SÜTE ELVEDA':t<ST[49]?'YENİ KARDEŞ GELECEK':'KENDİ AĞACIN!',960,170,t,t<ST[48]?ST[47]+0.2:t<ST[49]?ST[48]+0.2:ST[49]+0.2,{bg:'#ffd23f',size:50});return s;}
  let s=eucForestL(t,{night:1})+branchK(760);
  if(t<ST[53]){s+=KO(960,760,0.95,{t,pose:'sit',leaf:1,mouth:Math.abs(Math.sin(t*6))*0.3});if(t>=ST[51])s+=lbl('HU HUU',1550,420,56,'#cfe6ff');s+=pill(t<ST[51]?'GECE YEMEĞİ':t<ST[52]?'AY DOĞDU':'YALNIZ YAŞAR',960,170,t,t<ST[51]?ST[50]+0.2:t<ST[52]?ST[51]+0.2:ST[52]+0.2,{bg:'#fff',size:52});return s;}
  const m=t>=ST[54]&&t<ST[57]?Math.abs(Math.sin(t*3)):0;s+=KO(900,760,1.1,{t,pose:'sit',mouth:m});if(m>0.1)for(let i=0;i<4;i++){const r=((t*160+i*80)%320);s+=`<circle cx="900" cy="500" r="${r+100}" fill="none" stroke="#fff" stroke-width="8" opacity="${(1-r/320)*0.7}"/>`;}
  if(t<ST[54])s+=pill('KONUŞUYORLAR!',960,170,t,ST[53]+0.2,{bg:'#ffd23f',size:52});else if(t<ST[55])s+=bigText('BÖÖ-Ö-Ö-Ö!',1450,300,90,t,Wf(54,'Böö'),{col:'#ffd23f'});
  else if(t<ST[56])s+=pill('FİL SESİ GİBİ KALIN!',1450,250,t,Wf(55,'fil'),{bg:'#ff9fb3',size:48})+pill('FAZLADAN SES KIVRIMI',1450,380,t,Wf(55,'kıvrım'),{bg:'#fff',size:42});
  else if(t<ST[57])s+=pill('"BEN BURADAYIM!"',1450,250,t,Wf(56,'Ben buradayım'),{bg:'#ffd23f',size:48})+pill('"BURASI BENİM!"',1450,380,t,Wf(56,'Burası'),{bg:'#ff7a59',col:'#fff',size:48});
  else if(t<ST[58])s+=pill('KOKU MEKTUPLARI',1450,250,t,Wf(57,'koku'),{bg:'#c9a06a',size:48});else s+=pill('KALIN SES = İRİ ERKEK',1450,250,t,ST[58]+0.2,{bg:'#fff',size:46});return s;}
// 59-61 düşmanlar
function kDanger(t){let s=eucForestL(t)+eucTree(1100,1180,1.25,t);const up=t>=ST[61]?EZ(ph(t,ST[61],ST[61]+1.5)):0;s+=KO(1080,lerp(800,420,up),0.6,{t,pose:'climb',look:[0,0.8]});
  if(t>=ST[60]){if(pop(t,Wf(60,'yırtıcı'),0.3)>0)s+=eagleSil(500+Math.sin(t)*100,200,0.6,t);if(pop(t,Wf(60,'dingolar'),0.3)>0)s+=dingo(500,1000,0.9,t,0);if(pop(t,Wf(60,'pitonlar'),0.3)>0)s+=pythonSnake(1600,1010,0.8,t);}
  s+=chapter('DÜŞMANLAR',t,ST[59],'#ff7a59');s+=pill(t<ST[61]?'YIRTICI KUŞ • DİNGO • PİTON':'DAHA YUKARI!',960,170,t,t<ST[61]?Wf(60,'yırtıcı'):ST[61]+0.2,{bg:t<ST[61]?'#ff7a59':'#b8f08a',col:t<ST[61]?'#fff':K,size:48});return s;}
// 62-67 sarılma
function kHug(t){let s=eucForestL(t,{hot:1})+eucTree(1000,1180,1.25,t);const hug=t>=ST[63];s+=hug?KO(1000,640,0.75,{t,pose:'hug'}):KO(700,900,0.8,{t,pose:'sit',mouth:0.3});
  if(hug&&t>=ST[64])for(let i=0;i<5;i++){const u=(t*0.6+i/5)%1;s+=`<path d="M${880+i*30},${400+u*400} q10,-20 0,-40" stroke="#7ee0ff" stroke-width="6" opacity="${1-u}" fill="none"/>`;}
  s+=chapter('SICAK GÜN',t,ST[62],'#ff7a59');
  s+=t<ST[63]?pill('ÇOK SICAK!',1450,250,t,ST[62]+0.2,{bg:'#ff7a59',col:'#fff',size:54}):t<ST[65]?pill('AĞACA SARIL!',1450,250,t,Wf(63,'sarılıyorsun'),{bg:'#b8f08a',size:54}):t<ST[66]?pill('GÖVDE 6-9 DERECE SERİN',1450,250,t,Wf(65,'altı'),{bg:'#7ee0ff',size:46}):pill('SU HARCAMADAN SERİNLE',1450,250,t,ST[66]+0.2,{bg:'#7ee0ff',size:46});
  if(t>=ST[67])s+=pill('AKILLICA BİR İCAT!',1450,380,t,ST[67]+0.2,{bg:'#ffd23f',size:46});return s;}
// 68-71 yetişkin
function kAdult(t){let s=eucForestL(t)+branchK(760);s+=KO(800,760,1.05,{t,pose:'sit',back:t>=ST[70]});
  if(t<ST[69])s+=pill('3-4 YAŞINDA',1400,220,t,ST[68]+0.2,{bg:'#b8f08a',size:52})+pill('4-9 KG ≈ BÜYÜK KEDİ',1400,340,t,Wf(68,'dört'),{bg:'#ffd23f',size:46});
  else if(t<ST[70])s+=pill('GÜNEYDE DAHA İRİ',1400,250,t,ST[69]+0.2,{bg:'#fff',size:50});else if(t<ST[71])s+=pill('YILDA BİR YAVRU',1400,250,t,Wf(70,'yavru'),{bg:'#ff9fb3',size:50});else s+=pill('10-15 YIL YAŞAR',1400,250,t,Wf(71,'on ile'),{bg:'#b8f08a',size:50});return s;}
// 72-81 tehditler ve umut
function kThreat(t){
  if(t<ST[75]){let s=`<rect width="${VW}" height="${VH}" fill="#d8eef0"/><rect y="800" width="${VW}" height="280" fill="#c9c79a"/>`;s+=eucTree(300,1150,0.9,t)+house(1000,860,0.8,'#f1dcbb','#b9573f')+eucTree(1700,1150,0.9,t+1);
    for(let i=0;i<5;i++)s+=`<g transform="translate(${600+i*120},860)"><rect x="-26" y="-20" width="52" height="20" fill="#d8cfc0" stroke="${K}" stroke-width="4"/></g>`;
    if(t>=ST[74])s+=KO(lerp(450,1450,ph(t,ST[74],E(74))),900,0.5,{t,pose:'sit',look:[1,0]});s+=chapter('DEĞİŞEN DÜNYA',t,ST[72],'#ff7a59');
    s+=pill(t<ST[73]?'ACI BİR DEĞİŞİKLİK':t<ST[74]?'ORMANLAR PARÇALANDI':'YERE İNMEK ZORUNDA',960,170,t,t<ST[73]?ST[72]+0.2:t<ST[74]?Wf(73,'ormanların'):ST[74]+0.2,{bg:'#ff7a59',col:'#fff',size:48});return s;}
  if(t<ST[78]){let s=`<rect width="${VW}" height="${VH}" fill="#d8eef0"/>`;
    if(t<ST[76]){s+=`<rect y="760" width="${VW}" height="320" fill="#8f9399"/>`+car(lerp(2200,-300,ph(t,ST[75],E(75))),900,1,'#ff7a59')+dog(1450,760,0.8,t,0)+KO(700,760,0.5,{t,pose:'sit',look:[1,0]});s+=pill('ARABALAR VE KÖPEKLER',960,170,t,ST[75]+0.2,{bg:'#ff7a59',col:'#fff',size:50});}
    else if(t<ST[77]){for(let i=0;i<7;i++)s+=fireL(150+i*270,900,1.3,t+i);s+=`<rect width="${VW}" height="${VH}" fill="#ff7a2a" opacity=".2"/>`;s+=pill('BÜYÜK YANGINLAR',960,170,t,ST[76]+0.2,{bg:'#ff7a59',col:'#fff',size:52})+pill('2019-2020: BİNLERCE KOALA',960,290,t,Wf(76,'2019'),{bg:'#fff',size:46});}
    else{s+=KO(960,800,0.9,{t,pose:'sit',sleep:1});s+=pill('HASTALIK: KLAMİDYA',960,170,t,Wf(77,'klamidya'),{bg:'#fff',size:50});}return s;}
  if(t<ST[79]){let s=eucForestL(t)+KO(960,800,0.9,{t,pose:'sit',look:[0,0.5]});s+=pill('NESLİ TEHLİKEDE (2022)',960,170,t,Wf(78,'tehlikede'),{bg:'#ff7a59',col:'#fff',size:48});return s;}
  let s=eucForestL(t);if(t<ST[80])s+=pill('UMUT VAR!',960,170,t,ST[79]+0.2,{bg:'#b8f08a',size:60})+KO(960,850,0.9,{t,pose:'sit'});
  else if(t<ST[81]){s+=`<rect y="760" width="${VW}" height="320" fill="#eef3e6"/>`+personL(700,1000,1.3,{t,shirt:'#ffffff',arm:0.6})+KO(950,940,0.4,{t,pose:'sit',baby:1});s+=pill('HAYVAN HASTANELERİ',960,170,t,ST[80]+0.2,{bg:'#b8f08a',size:50});}
  else{s+=`<rect y="860" width="${VW}" height="220" fill="#8f9399"/>`+koalaBridge(960,600,1.4)+KO(lerp(500,1400,ph(t,ST[81],E(81))),570,0.4,{t,pose:'sit'})+car(lerp(-300,2200,(t*0.15)%1),960,0.8);s+=pill('YENİ AĞAÇLAR • KOALA KÖPRÜLERİ',960,170,t,Wf(81,'köprüler'),{bg:'#b8f08a',size:46});}return s;}
// 82-87 özet, yardım, final
function kEnd(t){let s=eucForestL(t)+branchK(760);
  if(t<ST[84]){s+=KO(1550,760,0.8,{t,pose:'sit',back:1});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[82],{col:'#fff'});
    [['KESELİ MEMELİ',Wf(82,'keseli')],['OKALİPTÜS YAPRAĞI',Wf(83,'Okaliptüs')],['ÇOK UYKU',Wf(83,'uyuyorsun')],['AĞACA SARILIR',Wf(83,'sarılıp')],['FİL GİBİ BÖĞÜRME',Wf(83,'fil')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*150,t,tt,{bg:['#ff9fb3','#8fb39a','#ffd23f','#7ee0ff','#fff'][i],size:42}));return s;}
  if(t<ST[86]){s+=KO(1450,760,0.8,{t,pose:'sit'});s+=pill('AĞAÇ DİK',550,260,t,Wf(84,'Ağaç'),{bg:'#b8f08a',size:46})+pill('YOLLARDA YAVAŞ',550,400,t,Wf(84,'yavaş'),{bg:'#ffd23f',size:46});if(t>=ST[85])s+=pill('KÖPEKLER BAĞLI',550,540,t,ST[85]+0.2,{bg:'#fff',size:46});s+=chapter('NE YAPABİLİRİZ?',t,ST[84],'#b8f08a');return s;}
  s+=KO(960,760,1.15,{t,pose:'sit',back:1});s+=t<ST[87]?bigText('UYKUCU, SARILGAN, TATLI DOST',960,180,64,t,ST[86]+0.2,{col:'#fff'}):conf(t)+bigText('KOALA!',960,190,150,t,ST[87]+0.1,{col:'#cfd3dc'});return s;}
runFramesL([[0,kBirth],[ST[14]-0.3,kPlace],[ST[21]-0.3,kPap],[ST[27]-0.3,kHands],[ST[35]-0.3,kLeaf],[ST[47]-0.3,kNight],[ST[59]-0.3,kDanger],[ST[62]-0.3,kHug],[ST[68]-0.3,kAdult],[ST[72]-0.3,kThreat],[ST[82]-0.3,kEnd]],'KOALA');
