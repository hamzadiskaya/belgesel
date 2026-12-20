setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function plank(t,n=40){let s='';for(let i=0;i<n;i++){const x=(rnd(i)*VW+Math.sin(t+i)*30),y=(rnd(i+9)*VH+t*20)%VH;s+=`<circle cx="${x}" cy="${y}" r="${3+rnd(i+2)*5}" fill="#c8ffd8" opacity=".8"/>`;}return s;}
const C_=(x,y,s,o={})=>crabL(x,y,s,o);
// 0-11 doğum, yüzücü bebek
function yBirth(t){let s;
  if(t<ST[6]){s=beachL(t,{night:t>=ST[5]});s+=C_(960,900,1.1,{t,col:'#4a8a3a'});if(t>=ST[3])for(let i=0;i<30;i++)s+=`<circle cx="${900+rnd(i)*120}" cy="${930+rnd(i+1)*40}" r="7" fill="#ff8a3a" stroke="${K}" stroke-width="2"/>`;if(t>=ST[5])for(let i=0;i<40;i++){const u=ph(t,ST[5],E(5));s+=`<circle cx="${900+rnd(i)*120+(rnd(i+2)-0.5)*600*u}" cy="${930-u*500*rnd(i+3)}" r="5" fill="#ffd0c0"/>`;}
    if(t<ST[1])s+=bigText('YENGEÇ',960,230,170,t,0.5,{col:'#ffd23f',until:E(0)+0.3})+bigText('yan yan yürüyen kıyı bekçisi',960,330,56,t,1.1,{col:'#fff',until:E(0)+0.3});
    else s+=pillSeq(t,[[1,'İLK EVİN: DENİZ!',null,{bg:'#7ee0ff'}],[2,'KIYI YENGECİ ANNE'],[3,'KARNIN ALTINDA YUMURTALAR',null,{bg:'#ff9fb3'}],[4,'AYLARCA TAŞIR'],[5,'FIŞ FIŞ! YUMURTALAR AÇILDI',null,{bg:'#fff'}]]);return s;}
  s=oceanL(t)+plank(t,60);s+=zoea(960+Math.sin(t)*120,640+Math.cos(t*0.8)*60,t<ST[7]?1.5:2.4,t);if(t>=ST[10])for(let i=0;i<14;i++)s+=zoea(rnd(i)*VW,rnd(i+5)*VH,0.35,t+i);
  if(t>=ST[8]&&t<ST[9])s+=`<g transform="translate(1500,400)"><ellipse rx="90" ry="50" fill="#ffd23f" stroke="${K}" stroke-width="6"/><circle cx="50" cy="-10" r="9" fill="#111"/></g>`+lbl('ACI! TÜH!',1500,300,50);
  s+=pillSeq(t,[[6,'1 GÜNLÜK: KUM TANESİ KADAR'],[7,'YÜZÜCÜ BEBEK: KOCA GÖZ, UZUN DİKEN',null,{bg:'#fff',size:42}],[8,'DİKEN: YUTULMA!',null,{bg:'#ff7a59',col:'#fff'}],[9,'ÇIP ÇIP ÇIP!'],[10,'BİNLERCE KARDEŞ'],[11,'PLANKTON BULUTU',null,{bg:'#7ee0ff'}]]);return s;}
// 12-24 kabuk değiştirme, yerleşme
function yMolt(t){let s=oceanL(t)+plank(t,20);s+=chapter('KABUK DEĞİŞTİRME',t,ST[12],'#ffd23f');
  if(t<ST[16]){const k=EZ(ph(t,ST[13],E(13)));s+=`<g opacity="${1-k*0.6}">${zoea(960-k*300,560,2.2,t).replace('#ffd0c0','#e8d8d0')}</g>`;if(t>=ST[13])s+=zoea(960+k*200,560,2.4,t);if(t>=ST[15])s+=lbl('4 KEZ!',1500,400,80,'#ffd23f');
    s+=pillSeq(t,[[12,'KABUK DAR GELDİ!'],[13,'ÇATLA, SIYRIL, ÇIK!',null,{bg:'#ff7a59',col:'#fff'}],[14,'SERT KABUK BÜYÜMEZ'],[15,'4 KEZ KABUK DEĞİŞTİR']]);return s;}
  if(t<ST[22]){const y=t<ST[20]?520:lerp(520,860,ph(t,ST[20],E(21)));if(t>=ST[20])s=beachL(t,{tide:-200})+`<rect y="520" width="${VW}" height="${VH}" fill="#3a9ad8" opacity=".5"/>`;s+=megalopa(960,y,1.8,t);if(t>=ST[19]&&t<ST[20])for(let i=0;i<4;i++){const r=(t*150+i*60)%240;s+=`<path d="M${1700-r},300 q-30,${60} 0,120" stroke="#fff" stroke-width="6" fill="none" opacity="${1-r/240}"/>`;}
    s+=pillSeq(t,[[16,'3 HAFTALIK: GEZGİN YAVRU!',null,{bg:'#b8f08a'}],[17,'GÖZLER SAPTA, KISKAÇLAR VAR'],[18,'KÜREK AYAKLARLA YÜZ'],[19,'DALGA SESİNİ Mİ İZLİYOR?',null,{bg:'#fff'}],[20,'SIĞ SUYA VARDIN'],[21,'KUYRUK KATLANDI: YENGEÇSİN!',null,{bg:'#ffd23f'}]]);return s;}
  s=beachL(t);s+=C_(960,900,0.5,{t,soft:t<ST[24]});if(t>=ST[23]&&t<ST[24])s+=gull(1400,300,0.8,t);if(t>=ST[24])s+=mussel(1080,960,1);
  s+=pillSeq(t,[[22,'FASULYEDEN KÜÇÜK, 8 AYAK + 2 KISKAÇ',null,{bg:'#fff',size:42}],[23,'YUMUŞAK KABUK: DİKKAT!',null,{bg:'#ff7a59',col:'#fff'}],[24,'TAŞIN ALTINA SAKLAN']]);return s;}
// 25-29 gelgit, solungaç
function yTide(t){let s=tidepoolL(t,{low:t>=ST[26]&&t<ST[27]+2?1:0});s+=chapter('GELGİT',t,ST[25],'#7ee0ff');s+=C_(960,900,0.8,{t});
  if(t>=ST[28])s+=`<g transform="translate(1450,500)"><rect x="-200" y="-140" width="400" height="280" rx="30" fill="#fff" stroke="${K}" stroke-width="7"/>${[0,1,2,3,4].map(i=>`<path d="M${-150+i*70},-80 q20,80 0,160" stroke="#ff9fb3" stroke-width="18" fill="none"/>`).join('')}</g>`+lbl('SOLUNGAÇ',1450,700,50);
  s+=pillSeq(t,[[25,'KAYALIK • HAVUZ • NEHİR AĞZI'],[26,'GÜNDE 2 KEZ: GİDER, GELİR',null,{bg:'#7ee0ff'}],[27,'HAVUZDA YAŞIYORSUN'],[28,'SOLUNGAÇLARIN VAR!',null,{bg:'#ff9fb3'}],[29,'ISLAKSA: KARADA BİRAZ DAYANIR']]);return s;}
// 30-42 duyular, yemek, kıskaç, yan yürüme
function yBody(t){let s=beachL(t);s+=chapter('VÜCUDUN',t,ST[30],'#b8f08a');
  if(t<ST[34]){s+=C_(960,860,1.6,{t,eyesDown:t>=ST[32]&&t<ST[33]});s+=pillSeq(t,[[30,'3 AYLIK: TIRNAK KADAR'],[31,'SAPLI GÖZLER: MİNİK DÜRBÜN!',null,{bg:'#fff'}],[32,'TEHLİKE: GÖZLERİ KATLA'],[33,'ANTENLE KOKLA',null,{bg:'#7ee0ff'}]]);return s;}
  if(t<ST[39]){s+=C_(800,880,1.3,{t,claw:Math.abs(Math.sin(t*3))});s+=mussel(1250,960,1.2,t>=ST[37]?0.4:0)+`<path d="M1400,960 q30,-20 60,0 q30,20 60,0" stroke="#d08070" stroke-width="12" fill="none"/>`;if(t>=ST[36]&&t<ST[38])s+=lbl('KALIN: KIRAR',600,420,48)+lbl('İNCE: KESER',1050,420,48);if(t>=ST[38])s=beachL(t)+C_(960,860,1.4,{t,claw:1,mouth:1})+bigText('BURASI BENİM!',960,400,70,t,ST[38]+0.3,{col:'#ffd23f'});
    s+=pillSeq(t,[[34,'HER ŞEYİ YERSİN'],[35,'DENİZİN TEMİZLİKÇİSİ',null,{bg:'#b8f08a'}],[36,'İKİ KISKAÇ FARKLI!'],[37,'KIR VE KES',null,{bg:'#fff'}],[38,'KISKAÇLAR HAVADA: MESAJ!']]);return s;}
  const x=((t-ST[39])*260)%2300-200;s+=C_(x,880,1,{t,walk:1});s+=`<path d="M100,1020 L1820,1020" stroke="#c9a06a" stroke-width="8" stroke-dasharray="20 14"/>`;
  s+=pillSeq(t,[[39,'NEDEN YAN YAN?'],[40,'EKLEMLER YANA BÜKÜLÜR',null,{bg:'#fff'}],[41,'ÇAP ÇAP ÇAP!',null,{bg:'#ffd23f'}],[42,'EN HIZLISI: YAN YAN']]);return s;}
// 43-49 tehlike, kıskaç bırakma
function yDanger(t){let s=beachL(t);s+=chapter('TEHLİKE',t,ST[43],'#ff7a59');
  if(t<ST[47]){s+=rock(960,1000,1.2);s+=C_(t<ST[44]?700:900,t<ST[44]?900:960,0.9,{t,walk:t>=ST[44]&&t<ST[45]});s+=gull(lerp(1700,1200,ph(t,ST[43],E(45))),350,1,t);if(t>=ST[46])s+=`<g transform="translate(1500,500) scale(0.9)"><circle r="90" fill="#c05a8a" stroke="${K}" stroke-width="6"/>${[0,1,2,3,4,5].map(i=>`<path d="M${-70+i*28},70 q${Math.sin(t+i)*30},80 ${-10+i*4},140" stroke="#c05a8a" stroke-width="20" fill="none" stroke-linecap="round"/>`).join('')}<circle cx="-30" cy="-10" r="12" fill="#111"/><circle cx="30" cy="-10" r="12" fill="#111"/></g>`;
    s+=pillSeq(t,[[43,'6 AYLIK: BİR GÖLGE!'],[44,'MARTI! KAYANIN ALTINA',null,{bg:'#ff7a59',col:'#fff'}],[45,'SİN, BEKLE'],[46,'BALIK • AHTAPOT • KUŞLAR']]);return s;}
  const lost=t>=ST[47]+1.2;s+=C_(lost?lerp(900,1300,ph(t,ST[47]+1.2,E(48))):900,900,1,{t,miss:lost&&t<ST[49]+1?-1:null,walk:lost&&t<ST[49]});if(lost&&t<ST[49])s+=`<g transform="translate(700,880) rotate(40)"><path d="M0,30 Q-10,-40 40,-50 Q70,-30 30,-10Z" fill="#4a8a3a" stroke="${K}" stroke-width="7"/></g>`;
  s+=pillSeq(t,[[47,'KISKAÇTAN YAKALANDIN!',null,{bg:'#ff7a59',col:'#fff'}],[48,'KISKACI BIRAK, KAÇ!'],[49,'KISKAÇ GERİ ÇIKAR!',null,{bg:'#b8f08a'}]]);return s;}
// 50-59 büyük kabuk değişimi, yetişkin
function yGrow(t){let s=tidepoolL(t);s+=chapter('BÜYÜYORSUN',t,ST[50],'#ffd23f');
  if(t<ST[55]){const k=EZ(ph(t,ST[52],E(53)));const soft=t>=ST[53]&&t<ST[54]+2;if(t>=ST[52])s+=`<g opacity="${0.7}">${C_(900-k*250,880,1,{t,col:'#7a9a5a'})}</g>`;s+=C_(900+k*150,880,1+k*0.1,{t,soft});if(t>=ST[54])s+=rock(1500,1000,0.7);
    s+=pillSeq(t,[[50,'1 YAŞINDA'],[51,'EN TEHLİKELİ GÜN: YEME, SAKLAN',null,{bg:'#ff7a59',col:'#fff'}],[52,'SIRTTAN ÇATLA!'],[53,'PAMUK GİBİ YUMUŞAK',null,{bg:'#fff'}],[54,'BİRKAÇ GÜNDE SERTLEŞİR']]);return s;}
  s+=C_(750,880,1.2,{t,col:'#3a7a2a'});if(t>=ST[57])s+=C_(1200,880,1,{t,col:'#a05a2a',flip:1});if(t>=ST[58])for(let i=0;i<20;i++)s+=`<circle cx="${1150+rnd(i)*100}" cy="${900+rnd(i+1)*30}" r="6" fill="#ff8a3a"/>`;
  s+=pillSeq(t,[[55,'2 YAŞINDA: 4-5 SANTİM'],[56,'ARTIK BÜYÜKSÜN'],[57,'BİR DİŞİ SENİ SEÇTİ',null,{bg:'#ff9fb3'}],[58,'YENİ YUMURTALAR!'],[59,'5-10 YIL YAŞAR',null,{bg:'#fff'}]]);return s;}
// 60-68 merak kutusu, insanlar
function yBox(t){let s=beachL(t);
  if(t<ST[66]){s+=chapter('MERAK KUTUSU',t,ST[60],'#ffd23f');if(t<ST[63]){s+=hermit(960,900,1.3,t);if(t>=ST[62])s+=`<g transform="translate(1450,920)"><circle r="110" fill="#f4e4c8" stroke="${K}" stroke-width="7"/></g>`;}else if(t<ST[64]){for(let i=0;i<6;i++)s+=C_(300+i*260,960-Math.abs(Math.sin(t*3+i))*40,0.35,{t:t+i,col:'#e8d0a0'});}else{s+=`<ellipse cx="960" cy="980" rx="120" ry="40" fill="#5a4a2a"/>`+C_(960,900,0.7,{t,col:'#f4e4c8',eyesDown:Math.sin(t)>0});}
    s+=pillSeq(t,[[60,'BAŞKA YENGEÇLER!'],[61,'KEŞİŞ YENGECİ: KABUK EV',null,{bg:'#ff9fb3'}],[62,'BÜYÜDÜ: YENİ KABUK BUL!'],[63,'KUM YENGEÇLERİ',null,{bg:'#fff'}],[64,'HAYALET YENGEÇ: KUMDA YUVA'],[65,'~7.000 TÜR!',null,{bg:'#7ee0ff'}]]);return s;}
  s+=chapter('İNSANLAR VE YENGEÇLER',t,ST[66],'#b8f08a');const C=['#4a8a3a','#e85a48','#c9a06a','#7a5ad0'];for(let i=0;i<4;i++)s+=C_(400+i*380,900,0.6,{t:t+i,col:C[i]});if(t>=ST[68])s+=plasticBag(1500,700,0.6,t)+`<g transform="translate(400,700)"><rect x="-30" y="-80" width="60" height="140" rx="16" fill="#7ee0ff" stroke="${K}" stroke-width="5" opacity=".8"/></g>`;
  s+=pillSeq(t,[[66,'SERT KABUK, KISKAÇ, AYAKLAR'],[67,'İNSANLARLA İLİŞKİ KARIŞIK'],[68,'ÇÖP VE KİR: EVİ KÜÇÜLTÜR',null,{bg:'#ff7a59',col:'#fff'}]]);return s;}
// 69-74 özet, final
function yEnd(t){let s=beachL(t,{night:t>=ST[73]&&t<ST[74]});
  if(t<ST[71]){s+=C_(1500,900,0.8,{t});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[69],{col:'#fff'});
    [['DİKENLİ YÜZÜCÜ BEBEK',Wf(69,'dikenli')],['GEZGİN YAVRU',Wf(69,'gezgin')],['KABUK DEĞİŞTİR',Wf(70,'kabuk')],['YAN YAN YÜRÜ',Wf(70,'yan yan')],['İKİ FARKLI KISKAÇ',Wf(70,'kıskaç')],['KISKAÇ YENİLE',Wf(70,'yeni')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*140,t,tt,{bg:['#ffd0c0','#c9d8a0','#ffd23f','#fff','#ff9fb3','#b8f08a'][i],size:40}));return s;}
  if(t<ST[74]){s+=C_(1300,900,0.9,{t});s+=chapter('NE YAPABİLİRİZ?',t,ST[71],'#b8f08a');s+=pill('SAHİLDE ÇÖP BIRAKMA',600,320,t,ST[71]+0.2,{bg:'#b8f08a',size:44})+(t>=ST[72]?pill('ELİNE ALMA, UZAKTAN İZLE',600,460,t,ST[72]+0.2,{bg:'#fff',size:42}):'');return s;}
  s+=C_(((t-ST[74])*300)%2300-200,900,1,{t,walk:1,mouth:1})+conf(t)+bigText('YENGEÇ!',960,220,170,t,ST[74]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,yBirth],[ST[12]-0.3,yMolt],[ST[25]-0.3,yTide],[ST[30]-0.3,yBody],[ST[43]-0.3,yDanger],[ST[50]-0.3,yGrow],[ST[60]-0.3,yBox],[ST[69]-0.3,yEnd]],'YENGEÇ');
