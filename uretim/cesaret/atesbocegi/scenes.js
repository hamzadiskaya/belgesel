setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
const FF=(x,y,s,o={})=>firefly(x+(o.fly!==0?Math.sin((o.t||0)*1.3)*30:0),y+(o.fly!==0?Math.cos((o.t||0)*1.7)*24:0),s,o);
function soilF(t,o={}){let s=`<rect width="${VW}" height="${VH}" fill="${o.winter?'#c8d8ea':'#0e1a36'}"/><path d="M0,300 Q960,270 1920,300 L1920,${VH} L0,${VH}Z" fill="${o.winter?'#fff':'#2a5a32'}"/><rect y="330" width="${VW}" height="${VH}" fill="#4a3220"/>`;for(let i=0;i<50;i++)s+=`<circle cx="${rnd(i)*VW}" cy="${360+rnd(i+1)*700}" r="${4+rnd(i+2)*8}" fill="#3a2418"/>`;return s;}
function moss(){let s='';for(let i=0;i<14;i++)s+=`<ellipse cx="${100+i*140}" cy="1000" rx="110" ry="50" fill="#3a7a3a" stroke="${K}" stroke-width="4"/>`;return s;}
function egg(x,y,t,glow){return `<g transform="translate(${x},${y})">${glow?`<circle r="64" fill="#d8ff4a" opacity="${0.2+0.2*Math.sin(t*3+x)}"/>`:''}<circle r="32" fill="#fff6c8" stroke="${K}" stroke-width="4"/></g>`;}
function pupa(x,y,s,t,glow){return `<g transform="translate(${x},${y}) scale(${s})">${glow?`<circle r="110" fill="#d8ff4a" opacity="${0.15+0.1*Math.sin(t*2)}"/>`:''}<ellipse rx="90" ry="50" fill="#e8c890" stroke="${K}" stroke-width="6"/>${[0,1,2,3].map(i=>`<path d="M${-50+i*30},-46 q8,46 0,92" stroke="${K}" stroke-width="3" fill="none"/>`).join('')}</g>`;}
// 0-9 giriş, yumurta
function fEgg(t){let s;
  if(t<ST[6]){s=nightMeadowL(t,{dusk:t<ST[1]});s+=swarm(t,t<ST[1]?30:14);s+=FF(lerp(-200,960,EZ(t/(ST[1]+0.5))),lerp(200,480,EZ(t/(ST[1]+0.5))),1.1,{t,on:1});
    if(t<ST[1])s+=bigText('ATEŞ BÖCEĞİ',960,330,150,t,0.5,{col:'#d8ff4a',until:E(0)+0.3})+bigText('karnında ışık taşıyan böcek',960,800,54,t,1.1,{col:'#fff',until:E(0)+0.3});
    else{if(t>=ST[2]&&t<ST[4])s+=moss();if(t>=ST[4]&&t<ST[6]){s+=`<g transform="translate(1450,620)"><circle r="190" fill="#fff" stroke="${K}" stroke-width="7"/>${firefly(0,0,1.1,{t,fly:0,on:0})}</g>`;}
      s+=pillSeq(t,[[1,'ÖNCE MİNİCİK BİR YUMURTA'],[2,'NEMLİ YOSUNLARIN ARASI',null,{bg:'#b8f08a'}],[3,'NEMİ SEVER'],[4,'SİNEK DEĞİL: BİR BÖCEK!',null,{bg:'#fff'}],[5,'SERT KANAT KILIFI']]);}return s;}
  s=soilF(t);s+=moss().replace(/1000/g,'300');const g=t>=ST[8];for(let i=0;i<9;i++)s+=egg(800+(i%3)*120+(Math.floor(i/3)%2)*60,600+Math.floor(i/3)*110,t,g);if(t>=ST[9])s+=larvaF(1300,720,0.8,t,0);
  s+=pillSeq(t,[[6,'ANNE GİTTİ, YUMURTALAR KALDI'],[7,'İÇİNDE IŞIK SIRRI',null,{bg:'#d8ff4a'}],[8,'BAZI YUMURTALAR PARLAR!',null,{bg:'#d8ff4a'}],[9,'ÇAT! LARVA ÇIKTI',null,{bg:'#fff'}]]);return s;}
// 10-22 larva, avlanma, deri değiştirme
function fLarva(t){let s=soilF(t)+moss().replace(/1000/g,'300');s+=chapter('LARVA',t,ST[10],'#d8ff4a');
  if(t<ST[16]){s+=larvaF(lerp(800,1200,ph(t,ST[10],ST[16])),720,2.4,t,t>=ST[12]);if(t>=ST[13]&&t<ST[15])s+=lbl('ŞIP!',700,560,80,'#d8ff4a');
    s+=pillSeq(t,[[10,'LARVA: BÖCEĞİN BEBEKLİĞİ'],[11,'ZIRHLI ARAÇ GİBİ',null,{bg:'#fff'}],[12,'LARVANIN DA IŞIĞI VAR!',null,{bg:'#d8ff4a'}],[14,'TOPRAKTA BİR YILDIZ'],[15,'BİR UYARI: TADIM KÖTÜ!',null,{bg:'#ff7a59',col:'#fff'}]]);return s;}
  if(t<ST[20]){s=nightMeadowL(t)+moss();const k=EZ(ph(t,ST[17],E(17)));s+=snail(1300,940,0.6,{t,hide:t>=ST[18]?0.6:0})+larvaF(lerp(400,1050,k),960,1.3,t,1);
    s+=pillSeq(t,[[16,'YEMEK: SALYANGOZ, SÜMÜKLÜ BÖCEK'],[17,'GECE AVI',null,{bg:'#c9a0ff'}],[18,'ÖZEL SALGI: SALYANGOZ DONAR'],[19,'BAHÇIVANIN DOSTU!',null,{bg:'#b8f08a'}]]);return s;}
  const molt=(t*0.6)%1;s+=larvaF(900,720,1.4+0.1*Math.floor((t-ST[20])/4),t,1);if(molt<0.4)s+=`<g opacity="${1-molt*2.5}" transform="translate(${-molt*200},0)">${larvaF(900,720,1.4,0,0).replace(/fill="#[0-9a-f]+"/g,'fill="none"')}</g>`;
  s+=pillSeq(t,[[20,'3 AY: KABUK DAR GELDİ'],[21,'ESKİ KABUK ÇIKAR, YENİSİ GELİR',null,{bg:'#fff'}],[22,'HER SEFERİNDE BÜYÜRSÜN']]);return s;}
// 23-32 kış, büyüme, pupa
function fWinter(t){let s;
  if(t<ST[25]){s=soilF(t,{winter:t>=ST[24]});if(t<ST[24])for(let i=0;i<12;i++){const u=((t*0.3+i/12)%1);s+=`<ellipse cx="${rnd(i)*VW}" cy="${u*330}" rx="16" ry="10" fill="#e08a3a"/>`;}else for(let i=0;i<40;i++){const u=((t*0.2+i/40)%1);s+=`<circle cx="${rnd(i)*VW}" cy="${u*330}" r="5" fill="#fff"/>`;}
    s+=larvaF(1000,760,2,0,0).replace('<g ','<g opacity=".9" ');s+=chapter('MEVSİMLER',t,ST[23],'#e08a3a');s+=pillSeq(t,[[23,'SONBAHAR: TOPRAĞA GİR',null,{bg:'#e08a3a'}],[24,'KIŞ: TOPRAK ALTINDA UYKU',null,{bg:'#fff'}]]);return s;}
  if(t<ST[29]){s=soilF(t);s+=larvaF(lerp(700,1300,ph(t,ST[25],ST[29])),760,2.4,t,1);s+=pillSeq(t,[[25,'BAHAR: UYAN!',null,{bg:'#b8f08a'}],[26,'1 YAŞ: HÂLÂ LARVA'],[27,'YİNE YE, YİNE BÜYÜ'],[28,'LARVALIK UZUN: 1-2 YIL',null,{bg:'#ffd23f'}]]);return s;}
  s=soilF(t);s+=`<ellipse cx="960" cy="760" rx="260" ry="150" fill="#2a1a10" stroke="${K}" stroke-width="5"/>`;s+=t<ST[30]?larvaF(960,760,1.1,t,1):pupa(960,760,1.6,t,t>=ST[32]);s+=chapter('PUPA',t,ST[30],'#e8c890');
  s+=pillSeq(t,[[29,'2 YAŞ: BİR SABAH...'],[30,'TOPRAKTA KÜÇÜK ODA',null,{bg:'#e8c890'}],[31,'GİZLİCE YENİDEN ŞEKİLLEN',null,{bg:'#fff'}],[32,'PUPA DA HAFİFÇE PARLAR',null,{bg:'#d8ff4a'}]]);return s;}
// 33-42 yetişkin, soğuk ışık
function fLight(t){let s;
  if(t<ST[36]){s=soilF(t);const k=EZ(ph(t,ST[33],E(33)));if(t<ST[34])s+=pupa(960,760,1.6,t,1)+(k>0.5?`<path d="M900,700 l60,40 l40,-60" stroke="${K}" stroke-width="6" fill="none"/>`:'');else s=nightMeadowL(t,{dusk:1})+FF(lerp(700,960,ph(t,ST[34],E(34))),lerp(900,520,EZ(ph(t,ST[34],E(34)))),1.6,{t,on:t>=ST[35],fly:t>=ST[35]?1:0});
    s+=pillSeq(t,[[33,'ÇATIRT! PUPA AÇILIYOR',null,{bg:'#fff'}],[34,'YETİŞKİN: KANATLAR, ANTENLER'],[35,'KARNINDA IŞIK YANIYOR!',null,{bg:'#d8ff4a'}]]);return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#1a2440"/>`;s+=chapter('SOĞUK IŞIK',t,ST[36],'#d8ff4a');
  if(t<ST[40]){s+=`<g transform="translate(900,560) scale(3.4)">${firefly(0,0,1,{t,fly:0,on:1})}</g>`;if(t>=ST[37])s+=`<circle cx="660" cy="590" r="80" fill="none" stroke="#ffd23f" stroke-width="8"/>`;if(t>=ST[38])for(let i=0;i<6;i++){const u=((t*0.5+i/6)%1);s+=`<circle cx="${400-u*0+i*20}" cy="${300+u*260}" r="9" fill="#7ee0ff" opacity="${1-u}"/>`;}
    s+=pillSeq(t,[[36,'ATEŞ YOK, PİL YOK!'],[37,'KÜÇÜK BİR IŞIK ODASI',null,{bg:'#d8ff4a'}],[38,'IŞIK MADDESİ + HAVA = IŞIK',null,{bg:'#fff'}],[39,'SOĞUK IŞIK: SICAK DEĞİL',null,{bg:'#7ee0ff'}]]);return s;}
  if(t<ST[41]){s+=`<g transform="translate(600,560)"><circle r="130" fill="#ffe680" stroke="${K}" stroke-width="7"/><rect x="-50" y="120" width="100" height="80" fill="#999" stroke="${K}" stroke-width="6"/>${lbl('SICAK!',0,-170,60,'#ff7a59')}</g><g transform="translate(1350,560) scale(2)">${firefly(0,0,1,{t,fly:0,on:1})}</g>`+lbl('SERİN',1350,360,60,'#7ee0ff');s+=pill('AMPUL ISINIR, SEN ISINMAZSIN',960,170,t,ST[40]+0.2,{bg:'#fff',size:44});return s;}
  const on=Math.sin(t*5)>0;s+=`<g transform="translate(960,560) scale(3)">${firefly(0,0,1,{t,fly:0,on:t<ST[42]?on:1,lc:t>=ST[42]?'#d8ff4a':'#d8ff4a'})}</g>`;if(t<ST[42])s+=lbl(on?'YAN!':'SÖN!',960,900,90,on?'#d8ff4a':'#fff');
  s+=pillSeq(t,[[41,'İSTEDİĞİN ZAMAN YAK, SÖNDÜR'],[42,'SARIMSI YEŞİL IŞIK',null,{bg:'#d8ff4a'}]]);return s;}
// 43-58 gece dansı, eş, kısa hayat
function fNight(t){let s=nightMeadowL(t);s+=chapter('YAZ GECESİ',t,ST[43],'#d8ff4a');
  if(t<ST[47]){s+=swarm(t,t>=ST[45]?(t>=ST[46]?60:30):0);s+=FF(lerp(300,960,EZ(ph(t,ST[44],E(44)))),lerp(900,420,EZ(ph(t,ST[44],E(44)))),1.2,{t,on:1});s+=pillSeq(t,[[43,'İLK YILDIZLAR, CIR CIR'],[44,'VIZZZ! UÇUYORSUN',null,{bg:'#b8f08a'}],[45,'YALNIZ DEĞİLSİN'],[46,'BAHÇE YILDIZLARLA DOLDU!',null,{bg:'#d8ff4a'}]]);return s;}
  if(t<ST[54]){s+=swarm(t,12);const pat=[1,0,1,1,0,0,0];const on=pat[Math.floor(t*4)%7]===1;s+=FF(800,400,1.3,{t,on:t<ST[50]?on:1});if(t>=ST[49]&&t<ST[52])s+=lbl('ŞIP... ŞIP-ŞIP',800,240,56,'#d8ff4a');if(t>=ST[50])s+=FF(1300,900,1,{t,fly:0,on:t>=ST[51]?Math.sin(t*3)>0:0,flip:1});if(t>=ST[51]&&t<ST[52])s+=lbl('"EVET!"',1300,780,60,'#ff9fb3');if(t>=ST[53])s=nightMeadowL(t)+swarm(t,60,[0,200,VW,700],{sync:1});
    s+=pillSeq(t,[[47,'YANIP SÖNMEK = KONUŞMA',null,{bg:'#fff'}],[48,'HER TÜRÜN KENDİ DESENİ'],[49,'SENİN MESAJIN',null,{bg:'#d8ff4a'}],[50,'AŞAĞIDA BİR DİŞİ BEKLİYOR',null,{bg:'#ff9fb3'}],[51,'O DA CEVAP VERİYOR!'],[52,'BAZI DİŞİLER KANATSIZ'],[53,'BAZI YERLERDE AYNI ANDA YANAR!',null,{bg:'#d8ff4a'}]]);return s;}
  if(t<ST[57]){s+=swarm(t,10);s+=FF(900,480,1.2,{t,on:1});if(t>=ST[56]){const bx=lerp(2100,1150,EZ(ph(t,ST[56],ST[56]+3))),by=300+Math.sin(t*3)*40;const back=t>ST[56]+3;s+=`<g transform="translate(${back?lerp(1150,2200,ph(t,ST[56]+3,E(56))):bx},${by})"><path d="M0,0 q-60,-60 -130,-10 q40,-10 60,30 q30,-20 70,-20 q40,0 70,20 q20,-40 60,-30 q-70,-50 -130,10Z" fill="#2a2a3a" stroke="#556" stroke-width="4"/></g>`;if(back)s+=xm(1150,300,t,ST[56]+3,0.6);}
    s+=pillSeq(t,[[54,'YETİŞKİNLİK KISA: BİRKAÇ HAFTA',null,{bg:'#fff'}],[55,'GECE UÇ, GÜNDÜZ DİNLEN'],[56,'YARASA! AMA TADIN ACI',null,{bg:'#ff7a59',col:'#fff'}]]);return s;}
  s=soilF(t);s+=FF(700,200,0.8,{t,on:t<ST[58]+2});s+=moss().replace(/1000/g,'300');for(let i=0;i<9;i++)s+=egg(840+(i%3)*120,600+Math.floor(i/3)*110,t,1);
  s+=pillSeq(t,[[57,'YENİ YUMURTALAR',null,{bg:'#d8ff4a'}],[58,'DÖNGÜ DEVAM EDİYOR',null,{bg:'#b8f08a'}]]);return s;}
// 59-69 Türkiye, tehlikeler
function fDanger(t){let s;
  if(t<ST[62]){s=nightMeadowL(t);s+=`<path d="M0,900 Q600,850 1200,920 T1920,880" stroke="#3a6aa0" stroke-width="60" fill="none"/>`+swarm(t,t<ST[61]?30:6);s+=pillSeq(t,[[59,'TÜRKİYE\'DE DE VAR!',null,{bg:'#ff7a59',col:'#fff'}],[60,'DERE KENARI, NEMLİ ORMAN'],[61,'AMA KÖTÜ BİR HABER...',null,{bg:'#fff'}]]);return s;}
  if(t<ST[66]){const lamp=t>=ST[63];s=nightMeadowL(t,{light:lamp});s+=swarm(t,t<ST[63]?14:5);if(lamp)s+=`<g transform="translate(1300,0)"><rect x="-10" y="300" width="20" height="800" fill="#556"/><circle cx="0" cy="300" r="40" fill="#fff6c0"/><path d="M-40,320 L-400,1080 L400,1080 L40,320Z" fill="#fff6c0" opacity=".3"/></g>`;if(t>=ST[64])s+=FF(600,500,1,{t})+(t>=ST[65]?xm(900,500,t,ST[65]+0.3,0.5):'');
    s+=pillSeq(t,[[62,'ATEŞ BÖCEKLERİ AZALIYOR',null,{bg:'#ff7a59',col:'#fff'}],[63,'1: ÇOK FAZLA IŞIK',null,{bg:'#fff6c0'}],[64,'LAMBA MESAJINI BASTIRIR'],[65,'EŞİNİ BULAMAZ',null,{bg:'#fff'}]]);return s;}
  s=nightMeadowL(t);if(t<ST[68]){for(let i=0;i<20;i++){const u=((t*0.5+i/20)%1);s+=`<circle cx="${600+rnd(i)*700}" cy="${400+u*600}" r="8" fill="#b8a0ff" opacity="${1-u}"/>`;}s+=xm(960,560,t,ST[66]+1,0.8);}else if(t<ST[69]){s+=`<rect x="200" y="400" width="200" height="680" fill="#555"/><rect x="1400" y="450" width="260" height="630" fill="#666"/>`;}else s+=swarm(t,25);
  s+=pillSeq(t,[[66,'2: BÖCEK İLAÇLARI',null,{bg:'#ff7a59',col:'#fff'}],[67,'TOPRAĞA KARIŞIR, LARVAYA ZARAR'],[68,'3: YAŞAYACAK YER AZALIYOR',null,{bg:'#fff'}],[69,'İYİ HABER: KÜÇÜK ŞEYLER İŞE YARAR!',null,{bg:'#b8f08a'}]]);return s;}
// 70-76 özet
function fEnd(t){let s=nightMeadowL(t);
  if(t<ST[72]){s+=swarm(t,14)+FF(1450,560,1,{t,on:1});s+=bigText('HADİ TOPARLAYALIM!',760,330,80,t,ST[70],{col:'#fff'});
    [['YUMURTA',Wf(70,'Yumurta')],['IŞIKLI LARVA',Wf(70,'larva')],['SALYANGOZ AVCISI',Wf(70,'Salyangoz')],['PUPA',Wf(71,'pupa')],['SOĞUK IŞIKLA KONUŞ',Wf(71,'yetişkin')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,460+Math.floor(i/2)*120,t,tt,{bg:['#fff','#d8ff4a','#b8f08a','#e8c890','#ffd23f'][i],size:38}));return s;}
  if(t<ST[76]){s+=swarm(t,20);s+=chapter('NE YAPABİLİRİZ?',t,ST[72],'#b8f08a');s+=pill('AKŞAM BAHÇE IŞIKLARINI KAPAT',960,380,t,ST[72]+0.2,{bg:'#fff6c0',size:42})+pill('BÖCEK İLACI YOK',960,500,t,ST[73]+0.2,{bg:'#b8f08a',size:44})+pill('YAKALAMA, KAVANOZA KOYMA',960,620,t,ST[74]+0.2,{bg:'#ff9fb3',size:42})+(t>=ST[75]?pill('ÖZGÜR UÇSUN!',960,740,t,ST[75]+0.2,{bg:'#d8ff4a',size:44}):'');return s;}
  s+=swarm(t,80,[0,150,VW,800],{sync:Math.sin(t)>0})+bigText('ATEŞ BÖCEĞİ!',960,560,150,t,ST[76]+0.1,{col:'#d8ff4a'});return s;}
runFramesL([[0,fEgg],[ST[10]-0.3,fLarva],[ST[23]-0.3,fWinter],[ST[33]-0.3,fLight],[ST[43]-0.3,fNight],[ST[59]-0.3,fDanger],[ST[70]-0.3,fEnd]],'ATEŞ BÖCEĞİ');
