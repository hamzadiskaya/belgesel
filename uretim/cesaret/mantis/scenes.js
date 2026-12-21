setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,140,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
function wX(t,t0,sp,a,b){return a+((t-t0)*sp)%(b-a);}
const M=mantis;
function twig(y,x0=0,x1=VW){return `<path d="M${x0},${y} L${x1},${y-30}" stroke="#7a5a3a" stroke-width="26" stroke-linecap="round"/>`;}
function tick2(x,y,t,t0){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k})"><path d="M-60,0 L-15,45 L70,-50" stroke="#3ac83a" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
// 0-11 ooteka, kış, bahar
function mtEgg(t){let s;
  if(t<ST[1]){s=gardenM(t);const k=EZ(t/(ST[1]-0.2));s+=twig(560,0,1920)+M(lerp(-300,900,k),lerp(520,520,k),1.3,{t,walk:k<0.97,fly:k<0.5});s+=bigText('PEYGAMBER DEVESİ',960,800,110,t,0.6,{col:'#fff',until:E(0)+0.3});return s;}
  if(t<ST[9]){const w=t>=ST[6];s=gardenM(t,{winter:w});s+=twig(420,0,1920);s+=ootheca(960,500,t<ST[4]?2.2:3,{cut:t>=ST[4]&&t<ST[6]||t>=ST[7]});if(t>=ST[2]&&t<ST[3])s+=M(1350,380,1.1,{t,col:'brown'});if(t>=ST[8]&&t<ST[9])s+=lbl('HAVA KABARCIKLARI = YORGAN',960,880,52,'#1d1a16');if(w)for(let i=0;i<30;i++){const u=(t*0.3+rnd(i))%1;s+=`<circle cx="${rnd(i+5)*VW}" cy="${u*VH}" r="6" fill="#fff"/>`;}
    if(t>=ST[7]&&t<ST[8])s+=lbl('Zzz',1300,300,64,'#7ee0ff');
    s+=pillSeq(t,[[1,'KÖPÜKTEN BİR EV!',null,{bg:'#fff'}],[2,'ADI: OOTEKA',null,{bg:'#ffd23f'}],[3,'KÖPÜK SERTLEŞİR'],[4,'İÇİNDE YÜZLERCE YUMURTA',null,{bg:'#fff'}],[5,'TÜRKİYE\'DE BİR BAHÇE',null,{bg:'#b8f08a'}],[6,'KIŞ GELİYOR',null,{bg:'#7ee0ff'}],[7,'SEN: UYUYORSUN'],[8,'NEDEN DONMUYORSUN?',null,{bg:'#fff'}]]);return s;}
  s=gardenM(t);s+=twig(420,0,1920)+ootheca(960,500,3,{});const n=t<ST[10]?0:t<ST[11]?20:30;for(let i=0;i<n;i++){const k=cl((t-ST[10]-i*0.08)/3);s+=M(960+Math.sin(i*2.1)*k*600,520+k*(200+rnd(i)*300),0.22,{t:t+i,nymph:1,walk:1});}
  return s+pillSeq(t,[[9,'BAHAR! GÜNEŞ ISITIYOR',null,{bg:'#b8f08a'}],[10,'HEP BİRLİKTE UYANIŞ!',null,{bg:'#ffd23f'}],[11,'ÇATLAKLARDAN DIŞARI!',null,{bg:'#fff'}]]);}
// 12-21 kopya, deri değiştirme
function mtGrow(t){let s;
  if(t<ST[17]){s=gardenM(t);s+=twig(700,0,1920);
    if(t<ST[14])s+=M(wX(t,ST[12],60,500,1300),640,0.9,{t,nymph:1,walk:1});
    else if(t<ST[16]){s+=M(600,640,0.7,{t,nymph:1})+M(1250,620,1.4,{t:t+1});s+=`<path d="M780,620 Q900,560 1020,620" stroke="#ff7a59" stroke-width="8" fill="none" marker-end=""/>`+lbl('KÜÇÜK KOPYA!',960,460,56,'#ffd23f');}
    else{const st=['YUMURTA','TIRTIL','KOZA','KELEBEK'];st.forEach((x,i)=>s+=pill(x,300+i*300,420,t,ST[16]+0.3+i*0.4,{bg:'#fff',size:38}));s+=xm(600,420,t,ST[16]+2.5,0.5)+xm(900,420,t,ST[16]+2.7,0.5);s+=M(1500,640,1,{t,walk:0});}
    s+=pillSeq(t,[[12,'İLK DERİ DEĞİŞİMİ'],[13,'1 GÜN: MİNİCİK, SAYDAM',null,{bg:'#fff'}],[14,'KURTÇUK DEĞİLSİN!',null,{bg:'#ffd23f'}],[15,'ANNE BABANIN KOPYASI',null,{bg:'#b8f08a'}],[16,'KOZA YOK!',null,{bg:'#ff9fb3'}]]);return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`+twig(420,200,1720);const k=EZ(ph(t,ST[19],ST[20]+2));
  if(t<ST[19])s+=M(960,480,1.2+Math.sin(t*3)*0.03,{t,nymph:1,flip:0});else{s+=`<g opacity="${1-k*0.6}">${M(860,480,1.2,{t:0,nymph:1}).replace(/fill="#[0-9a-f]{6}"/g,'fill="#e8e0c0"')}</g>`+M(lerp(860,1150,k),480,lerp(1.2,1.5,k),{t,nymph:1,walk:k<1});}
  if(t>=ST[21])for(let i=0;i<7;i++)s+=`<g transform="translate(${260+i*230},860)">${M(0,0,0.3+i*0.1,{t:0,nymph:i<6})}</g>`+lbl(i+1+'',260+i*230,1000,40,'#1d1a16');
  s+=chapter('BÜYÜME',t,ST[17],'#b8f08a');s+=pillSeq(t,[[17,'KABUK SERT: NASIL BÜYÜRSÜN?'],[18,'DERİNİ DEĞİŞTİR!',null,{bg:'#ffd23f'}],[19,'ÇIT! ESKİ DERİ ÇATLIYOR',null,{bg:'#fff'}],[20,'YENİ DERİ SERTLEŞİR'],[21,'6-7 KEZ DEĞİŞİM',null,{bg:'#b8f08a'}]]);return s;}
// 22-26 tehlike, kamuflaj
function mtHide(t){let s=gardenM(t);
  if(t<ST[24]){s+=twig(700,0,1920);for(let i=0;i<5;i++)s+=M(300+i*330+Math.sin(t+i)*40,640,0.5,{t:t+i,nymph:1,walk:1});if(t>=ST[23])s+=hawk(lerp(1900,1400,cl((t-ST[23])/3)),260,0.7,t)+lbl('KUŞ, KERTENKELE, ÖRÜMCEK...',960,920,48,'#fff');
    s+=pillSeq(t,[[22,'DİKKAT! KARDEŞLER DAĞILIYOR',null,{bg:'#ff7a59',col:'#fff'}],[23,'BİRÇOK DÜŞMAN VAR']]);return s;}
  const brown=t>=ST[25]&&Math.floor((t-ST[25])/3)%2==1;s+=`<rect x="0" y="380" width="${VW}" height="700" fill="${brown?'#b89060':'#6aa840'}"/>`;for(let i=0;i<40;i++)s+=`<path d="M${rnd(i)*VW},1080 q${Math.sin(t+i)*10},-200 ${20-rnd(i)*40},-${300+rnd(i+1)*300}" stroke="${brown?'#9a7040':'#4a8a2a'}" stroke-width="14" fill="none"/>`;
  s+=M(960,700,1.4,{t:t>=ST[26]?0:t,col:brown?'brown':'green'});if(t>=ST[26])s+=lbl('KIPIRDAMA!',960,320,72,'#fff');
  s+=chapter('SAKLAMBAÇ',t,ST[24],'#b8f08a');s+=pillSeq(t,[[24,'YEŞİL YA DA KAHVERENGİ',null,{bg:'#b8f08a'}],[25,'RENGİNE UYGUN YERDE DUR',null,{bg:'#fff'}],[26,'BİR DAL GİBİ, HİÇ KIPIRDAMA',null,{bg:'#ffd23f',size:42}]]);return s;}
// 27-40 bacaklar, gözler, 3D gözlük
function mtEyes(t){let s;
  if(t<ST[32]){s=`<rect width="${VW}" height="${VH}" fill="#e8f4d8"/>`+twig(760,200,1720);s+=M(900,620,2.2,{t:t*0.4,strike:t>=ST[30]&&t<ST[30]+1.5});if(t>=ST[29]&&t<ST[30])s+=lbl('DUA EDER GİBİ...',960,330,64,'#1d1a16');if(t>=ST[30])s+=lbl('DİKENLİ TUZAK',1450,420,52,'#ff7a59');if(t>=ST[31])['SİNEK','GÜVE','ÇEKİRGE','CIRCIR','YAPRAK BİTİ'].forEach((x,i)=>s+=pill(x,1550,300+i*110,t,ST[31]+0.3+i*0.3,{bg:'#fff',size:36}));
    s+=chapter('ÖN BACAKLAR',t,ST[27],'#ffd23f');s+=pillSeq(t,[[27,'1 AY: EN ÜNLÜ ÖZELLİK'],[28,'KATLANMIŞ ÖN BACAKLAR',null,{bg:'#fff'}],[29,'O YÜZDEN ADI: PEYGAMBER DEVESİ',null,{size:40}],[30,'KATLANABİLİR TUZAK',null,{bg:'#ff7a59',col:'#fff'}],[31,'AV: KÜÇÜK BÖCEKLER',null,{bg:'#b8f08a'}]]);return s;}
  if(t<ST[37]){s=`<rect width="${VW}" height="${VH}" fill="#e8f4d8"/>`;const hr=t>=ST[34]?Math.sin((t-ST[34])*1.5)*40:0;s+=M(960,640,2.6,{t:t*0.3,headTurn:hr});if(t>=ST[33]&&t<ST[34])s+=`<path d="M960,300 L300,120 M960,300 L1620,120" stroke="#ffd23f" stroke-width="6" stroke-dasharray="20 14"/>`;if(t>=ST[35]&&t<ST[36])s+=lbl('ÇOĞU BÖCEK YAPAMAZ!',960,960,56,'#1d1a16');if(t>=ST[36])s+=fly(1500,300,1.3,t)+`<path d="M1060,420 L1460,320" stroke="#ff7a59" stroke-width="6" stroke-dasharray="16 12"/>`+lbl('MESAFE ÖLÇER',1500,480,48,'#ff7a59');
    s+=chapter('GÖZLER',t,ST[32],'#7ee0ff');s+=pillSeq(t,[[32,'KOCAMAN İKİ GÖZ',null,{bg:'#7ee0ff'}],[33,'İLERİ, YANA, GENİŞ',null,{bg:'#fff'}],[34,'BAŞINI ÇEVİREBİLİR!',null,{bg:'#ffd23f'}],[35,'ÇOĞU BÖCEKTE SABİT KAFA'],[36,'İKİ GÖZ = MESAFE',null,{bg:'#b8f08a'}]]);return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#f0eef8"/>`;s+=`<rect x="1100" y="300" width="560" height="380" rx="20" fill="#1d1a16" stroke="#888" stroke-width="10"/>`;if(t>=ST[39])s+=fly(1380+Math.sin(t*2)*80,490,1.2,t);s+=M(600,680,2,{t:t*0.4,glasses:t>=ST[38],strike:t>=ST[40]&&t<ST[40]+1.2});if(t>=ST[40])s+=tick2(1380,800,t,ST[40]+1.5);
  s+=pillSeq(t,[[37,'NEWCASTLE ÜNİVERSİTESİ, İNGİLTERE',null,{bg:'#fff',size:40}],[38,'MİNİK 3D GÖZLÜK!',null,{bg:'#ffd23f'}],[39,'EKRANDA SAHTE AV'],[40,'3D GÖRÜYOR!',null,{bg:'#b8f08a'}]]);return s;}
// 41-48 avlanma
function mtHunt(t){let s=gardenM(t)+twig(620,300,1920);
  const ht=t>=ST[44]?cl((t-ST[44])/3)*-30:0;const strike=t>=ST[45]&&t<ST[45]+1;
  s+=M(900,520,1.6,{t:t<ST[42]?t:0,headTurn:ht,strike});
  if(t>=ST[42]&&t<ST[44])s+=`<g transform="translate(1500,350) scale(${pop(t,ST[42],0.3)})"><circle r="90" fill="#fff" stroke="${K}" stroke-width="8"/><path d="M0,0 L0,-60" stroke="${K}" stroke-width="8" stroke-linecap="round" transform="rotate(${t*90})"/><path d="M0,0 L40,0" stroke="${K}" stroke-width="8" stroke-linecap="round" transform="rotate(${t*8})"/></g>`;
  if(t>=ST[44]&&t<ST[45]+0.4)s+=fly(1200+Math.sin(t*6)*6,430,0.9,t);if(t>=ST[45]&&t<ST[46])s+=lbl('ŞAAAK!',1300,300,90,'#ff7a59');
  if(t>=ST[47])for(let i=0;i<5;i++)s+=`<g transform="translate(${200+i*120},${900+Math.sin(i)*20})"><ellipse rx="14" ry="10" fill="#7ab040"/></g>`+lbl('BAHÇENİN BEKÇİSİ',960,980,56,'#fff');
  s+=chapter('AVLANMA',t,ST[41],'#ff7a59');s+=pillSeq(t,[[41,'3 AY: USTA AVCI',null,{bg:'#ffd23f'}],[42,'KOŞMA, BEKLE',null,{bg:'#fff'}],[43,'SABIR = SÜPER GÜÇ!',null,{bg:'#b8f08a'}],[44,'BİR SİNEK...',null,{bg:'#fff'}],[45,'GÖZ AÇIP KAPAYINCAYA KADAR!',null,{bg:'#ff7a59',col:'#fff',size:42}],[46,'DİKENLER SIKI TUTAR'],[47,'BAHÇIVANLAR SEVER',null,{bg:'#b8f08a'}],[48,'YARARLI AMA HER ŞEYİ YER']]);return s;}
// 49-58 kanat, yarasa, kulak
function mtWing(t){let s;
  if(t<ST[53]){s=`<rect width="${VW}" height="${VH}" fill="#e8f4d8"/>`+twig(300,200,1720);const k=EZ(ph(t,ST[50],ST[51]+3));s+=`<g transform="translate(960,430) rotate(180)">${M(0,0,1.5,{t:0,nymph:t<ST[51]})}</g>`;if(t>=ST[51]&&t<ST[52])s+=lbl('KANATLAR!',1400,700,64,'#ffd23f');if(t>=ST[52])s+=`<g transform="translate(1500,800)"><rect x="-90" y="-50" width="180" height="100" rx="10" fill="#ff7a59" stroke="${K}" stroke-width="5"/></g>`+lbl('6-7 CM',1500,960,56,'#1d1a16');
    s+=chapter('YETİŞKİN',t,ST[49],'#ffd23f');s+=pillSeq(t,[[49,'4 AY: SON DERİ DEĞİŞİMİ'],[50,'BAŞAŞAĞI ASIL, ÇATLA',null,{bg:'#fff'}],[51,'KIRIŞIK, ISLAK KANATLAR',null,{bg:'#ffd23f'}],[52,'BİR KİBRİT KUTUSU BOYU',null,{bg:'#b8f08a'}]]);return s;}
  s=gardenM(t,{night:1});const dodge=t>=ST[57]?Math.sin((t-ST[57])*3)*160:0;s+=M(wX(t,ST[53],120,200,1700),400+dodge+Math.sin(t*2)*20,0.9,{t,fly:1});if(t>=ST[54])s+=bat(lerp(1900,1300,cl((t-ST[54])/4)),300,1,t);if(t>=ST[54]&&t<ST[57])for(let i=0;i<3;i++){const r=((t*2+i*0.33)%1)*300;s+=`<circle cx="1300" cy="300" r="${r}" fill="none" stroke="#c88aff" stroke-width="5" opacity="${1-r/300}"/>`;}
  if(t>=ST[55]&&t<ST[57])s+=`<g transform="translate(960,820)"><circle r="120" fill="#fff" stroke="${K}" stroke-width="6"/><path d="M-30,-30 Q0,-60 30,-30 Q40,20 0,40 Q-20,20 -10,0" stroke="#ff7a59" stroke-width="10" fill="none"/></g>`+lbl('GÖĞÜSTE TEK KULAK',960,1010,48,'#fff');
  s+=pillSeq(t,[[53,'AKŞAM UÇUŞU',null,{bg:'#7ee0ff'}],[54,'GECE: YARASALAR!',null,{bg:'#ff7a59',col:'#fff'}],[55,'KULAK GÖĞSÜNDE!',null,{bg:'#ffd23f'}],[56,'ÇOK TİZ SESİ DUYAR'],[57,'DÖN, DAL, KAÇ!',null,{bg:'#b8f08a'}],[58,'MİKROFON VE HOPARLÖRLE KANITLANDI',null,{size:38}]]);return s;}
// 59-67 korkutma, zararsız, sırlar
function mtScare(t){let s;
  if(t<ST[65]){s=gardenM(t)+twig(760,0,1920);const sc=t>=ST[60]&&t<ST[63];s+=M(860,640,sc?2.2:1.6,{t,scare:sc});if(t>=ST[59]&&t<ST[62])s+=hawk(lerp(1900,1450,cl((t-ST[59])/2)),lerp(200,380,cl((t-ST[59])/2)),0.8,t);if(t>=ST[61]&&t<ST[63])s+=lbl('HIŞŞŞ!',1300,320,72,'#ff7a59');if(t>=ST[62]&&t<ST[63])s+=hawk(lerp(1450,2200,cl((t-ST[62])/2)),lerp(380,100,cl((t-ST[62])/2)),0.8,t);if(t>=ST[63]&&t<ST[64])s+=tick2(1450,380,t,ST[63]+0.3)+lbl('ZEHİR YOK, SOKMAZ',1450,540,48,'#fff');if(t>=ST[64])s+=`<g transform="translate(1550,1000)">${personL(0,0,1.4,{t,shirt:'#3a6ab0'})}</g>`+lbl('UZAKTAN İZLE',1550,560,48,'#ffd23f');
    s+=chapter('KORKUTMA POZU',t,ST[59],'#ff7a59');s+=pillSeq(t,[[59,'BİR KUŞ YAKLAŞIYOR!',null,{bg:'#ff7a59',col:'#fff'}],[60,'AYAĞA KALK, KOLLARI AÇ!',null,{bg:'#ffd23f'}],[61,'KANATLAR HIŞIRDAR'],[62,'SADECE KORKUTMA',null,{bg:'#fff'}],[63,'İNSANLAR İÇİN ZARARSIZ',null,{bg:'#b8f08a'}],[64,'DOKUNMA, İZLE',null,{bg:'#fff'}]]);return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;s+=M(1500,680,1.4,{t,headTurn:Math.sin(t*1.5)*30});['DÖNEN KAFA',Wf(65,'Birincisi')],0;[['1) DÖNEN KAFA',Wf(65,'Birincisi')],['2) TEK KULAK',Wf(66,'İkincisi')],['3) 3D GÖRÜŞ',Wf(66,'Üçüncü')],['4) ŞİMŞEK HIZI',Wf(67,'Dördüncüsü')],['5) KAMUFLAJ',Wf(67,'Beşincisi')]].forEach(([x,tt],i)=>s+=pill(x,620,300+i*130,t,tt,{bg:['#ffd23f','#ff9fb3','#7ee0ff','#ff7a59','#b8f08a'][i],size:44}));
  s+=chapter('SIRLAR',t,ST[65],'#c88aff');return s;}
// 68-70 sonbahar, ooteka
function mtFall(t){let s=gardenM(t)+`<rect width="${VW}" height="${VH}" fill="#ff9a3a" opacity=".18"/>`+twig(420,0,1920);for(let i=0;i<12;i++){const u=(t*0.2+rnd(i))%1;s+=`<ellipse cx="${rnd(i+3)*VW+Math.sin(t+i)*40}" cy="${u*VH}" rx="18" ry="10" fill="${['#e8a030','#c85a2a'][i%2]}"/>`;}
  if(t<ST[69])s+=M(wX(t,ST[68],50,600,1200),380,1.2,{t,walk:1,col:'brown'});else{const k=EZ(ph(t,ST[69],ST[70]));s+=ootheca(900,500,lerp(0.3,2.2,k),{})+M(1250,380,1.2,{t,col:'brown'});}
  if(t>=ST[70])for(let i=0;i<12;i++)s+=`<g opacity="${0.4+0.2*Math.sin(t*2+i)}">${M(400+i*100,900,0.2,{t:t+i,nymph:1})}</g>`;
  s+=pillSeq(t,[[68,'SONBAHAR GELİYOR',null,{bg:'#ffc89a'}],[69,'SON İŞ: YENİ KÖPÜK',null,{bg:'#fff'}],[70,'BAHARDA YÜZLERCE YAVRU!',null,{bg:'#b8f08a'}]]);return s;}
// 71-78
function mtEnd(t){let s=gardenM(t);
  if(t<ST[73]){s+=twig(860,900,1920)+M(1500,760,1,{t,headTurn:Math.sin(t)*20});s+=bigText('HADİ TOPARLAYALIM!',760,300,76,t,ST[71],{col:'#fff'});[['KÖPÜKTEN EV',ST[71]+2],['DERİ DEĞİŞTİRME',Wf(72,'derini')],['KATLANMIŞ TUZAK',Wf(72,'tuzak')],['DÖNEN KAFA',ST[72]+3],['3D GÖZ',ST[72]+4],['GÖĞÜSTE KULAK',ST[72]+5]].forEach(([x,tt],i)=>s+=pill(x,i%2?1000:480,440+Math.floor(i/2)*110,t,tt,{bg:['#fff','#b8f08a','#ffd23f','#7ee0ff','#ff9fb3','#c88aff'][i],size:38}));return s;}
  if(t<ST[77]){s+=twig(860,0,1920)+M(wX(t,ST[73],60,300,1500),760,1,{t,walk:1});s+=chapter('NE YAPABİLİRİZ?',t,ST[73],'#b8f08a');s+=pill('SAKİNCE ARA, UZAKTAN İZLE',960,400,t,ST[73]+0.2,{bg:'#fff',size:42})+pill('DALDAKİ KÖPÜĞE DOKUNMA',960,520,t,ST[75]+0.2,{bg:'#ffd23f',size:42})+pill('BÖCEK İLACI YERİNE DOĞA',960,640,t,ST[76]+0.2,{bg:'#b8f08a',size:42});return s;}
  s+=twig(860,0,1920);for(let i=0;i<3;i++)s+=M(400+i*560,760,i==1?1.3:0.9,{t:t+i,headTurn:Math.sin(t*2+i)*25,col:i==2?'brown':'green'});s+=conf(t)+bigText('PEYGAMBER DEVESİ!',960,300,110,t,ST[78]+0.1,{col:'#fff'});return s;}
runFramesL([[0,mtEgg],[ST[12]-0.3,mtGrow],[ST[22]-0.3,mtHide],[ST[27]-0.3,mtEyes],[ST[41]-0.3,mtHunt],[ST[49]-0.3,mtWing],[ST[59]-0.3,mtScare],[ST[68]-0.3,mtFall],[ST[71]-0.3,mtEnd]],'PEYGAMBER DEVESİ');
