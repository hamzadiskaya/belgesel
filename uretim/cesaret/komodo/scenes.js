setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
const KD=(x,y,s,o={})=>komodo(x,y,s,o);
function walkX(t,t0,sp,from,to){return from+((t-t0)*sp)%(to-from);}
function soilK(t){let s=`<rect width="${VW}" height="${VH}" fill="#cfeaff"/><path d="M0,330 Q960,300 1920,330 L1920,${VH} L0,${VH}Z" fill="#c8b070"/><rect y="360" width="${VW}" height="${VH}" fill="#7a5a32"/>`;for(let i=0;i<60;i++)s+=`<circle cx="${rnd(i)*VW}" cy="${380+rnd(i+1)*700}" r="${4+rnd(i+2)*8}" fill="#6a4a2a"/>`;return s;}
function kEgg(x,y,s,wob){return `<g transform="translate(${x},${y}) rotate(${wob}) scale(${s})"><ellipse rx="40" ry="56" fill="#f4ecd8" stroke="${K}" stroke-width="5"/></g>`;}
// 0-12 yumurta, çıkış
function kEggs(t){let s;
  if(t<ST[4]){s=islandL(t);s+=KD(walkX(t,0,180,-400,2300),900,0.8,{t,walk:1,tongue:1});if(t<ST[1])s+=bigText('KOMODO EJDERİ',960,330,140,t,0.5,{col:'#ffd23f',until:E(0)+0.3})+bigText('dünyanın en büyük kertenkelesi',960,430,54,t,1.1,{col:'#fff',until:E(0)+0.3});
    else s+=pillSeq(t,[[1,'ÖNCE BİR YUMURTA: TOPRAĞIN ALTINDA'],[2,'ENDONEZYA: BİNLERCE ADA',null,{bg:'#7ee0ff'}],[3,'SICAK, KURU TEPELER']]);return s;}
  s=soilK(t);if(t<ST[6])s+=KD(t<ST[5]?900:lerp(900,2300,ph(t,ST[5],E(5))),300,0.7,{t,walk:t>=ST[5]});s+=`<ellipse cx="960" cy="760" rx="360" ry="160" fill="#4a3018"/>`;
  const n=t<ST[10]?20:19;for(let i=0;i<n;i++)s+=kEgg(720+(i%7)*80,700+Math.floor(i/7)*70,0.9,t>=ST[7]&&i==10?Math.sin(t*10)*8:0);if(t>=ST[7]&&t<ST[10])s+=`<g transform="translate(1520,560)"><circle r="140" fill="#fff" stroke="${K}" stroke-width="7"/>${komodo(-20,10,0.35,{t,baby:1,rot:-30})}<path d="M95,-10 l20,4 l-20,6Z" fill="#fff" stroke="${K}" stroke-width="3"/></g>`;
  if(t>=ST[10])s=islandL(t)+KD(lerp(500,900,ph(t,ST[10],E(12))),900,0.55,{t,baby:1,walk:1,tongue:1})+(t>=ST[12]?KD(1600,920,0.9,{t,flip:1}):'');
  s+=pillSeq(t,[[4,'~20 YUMURTA, TOPRAKTA',null,{bg:'#fff'}],[5,'ANNE ÜSTÜNÜ ÖRTER'],[6,'7-8 AY BEKLEYİŞ!',null,{bg:'#ffd23f'}],[7,'YUMURTA DİŞİ'],[8,'TIK TIK TIK: KÜREK GİBİ'],[9,'ÇIKINCA DÜŞER'],[10,'DIŞARIDASIN: ~40 SANTİM',null,{bg:'#b8f08a'}],[11,'ANNE YOK: KENDİ BAŞINA'],[12,'BÜYÜKLERDEN UZAK DUR!',null,{bg:'#ff7a59',col:'#fff'}]]);return s;}
// 13-20 ağaç hayatı, deney
function kTree(t){let s;
  if(t<ST[18]){s=tallTree(t);const climb=EZ(ph(t,ST[14],E(14)));s+=`<g transform="translate(${t<ST[15]?940:1300},${t<ST[15]?lerp(900,400,climb):210}) rotate(${t<ST[15]?-90:0})">${komodo(0,0,0.6,{t,baby:1,walk:t<ST[15],tongue:1})}</g>`;if(t>=ST[15]&&t<ST[16])s+=KD(600,960,0.9,{t,walk:1});
    s+=pillSeq(t,[[13,'BİLMECE: YUKARIDA BİR YER?'],[14,'AĞAÇLAR! TIRMAN!',null,{bg:'#b8f08a'}],[15,'YAPRAKLARDA GÜVENDE'],[16,'SİYAH ÜSTÜNE SARI DESENLER',null,{bg:'#ffd23f'}],[17,'SAKLANMA OYUNU']]);return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/><circle cx="1600" cy="200" r="100" fill="#ffd23f"/>`;s+=`<rect x="500" y="600" width="300" height="200" rx="20" fill="#333" stroke="${K}" stroke-width="7"/><rect x="1000" y="600" width="300" height="200" rx="20" fill="#f4f4f4" stroke="${K}" stroke-width="7"/>`;if(t>=ST[19])s+=lbl('SICAK!',650,560,60,'#ff7a59')+lbl('SERİN',1150,560,60,'#7ee0ff');s+=chapter('MİNİ DENEY',t,ST[18],'#ffd23f');
  s+=pillSeq(t,[[18,'KOYU VE AÇIK KÂĞIT GÜNEŞTE'],[19,'KOYU OLAN DAHA SICAK!',null,{bg:'#ffd23f'}],[20,'GÜVENLİ YERDE, BÜYÜĞÜNLE',null,{bg:'#fff'}]]);return s;}
// 21-28 dil, koku
function kTongue(t){let s=tallTree(t);s+=chapter('ÇATAL DİL',t,ST[22],'#ffd23f');
  if(t<ST[23]){s+=KD(1300,210,0.6,{t,baby:1,tongue:1});s+=`<g transform="translate(1520,140)"><ellipse rx="20" ry="12" fill="#3a3a2a"/></g>`;s+=pillSeq(t,[[21,'3 AYLIK: BÖCEK, KERTENKELE'],[22,'AVI NASIL BULUYORSUN?']]);return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#e8f0d8"/>`+KD(700,620,2,{t,baby:1,tongue:1});if(t>=ST[25]&&t<ST[27])for(let i=0;i<10;i++){const u=((t*0.5+i/10)%1);s+=`<circle cx="${1800-u*900}" cy="${500+Math.sin(i+t)*80}" r="10" fill="#c9a0ff" opacity="${1-u*0.5}"/>`;}if(t>=ST[26]&&t<ST[27])s+=`<circle cx="1180" cy="580" r="50" fill="none" stroke="#ffd23f" stroke-width="7"/>`;
  s+=pillSeq(t,[[23,'SARI, İKİYE AYRIK: ÇATAL!',null,{bg:'#ffd23f'}],[24,'ÇIKAR, AL, ÇIKAR...'],[25,'HAVADAKİ KOKULARI TOPLA',null,{bg:'#c9a0ff'}],[26,'AĞIZDA ÖZEL KOKU YERİ'],[27,'İKİ UÇ: KOKU NEREDEN GELİYOR?',null,{bg:'#fff'}],[28,'KULAK DELİĞİ VAR, DUYAR']]);return s;}
// 29-34 güneşlenme
function kSun(t){const hot=t>=ST[32]&&t<ST[34];let s=islandL(t,{dusk:t>=ST[34]});s+=chapter('GÜNEŞ',t,ST[29],'#ffd23f');if(hot)s+=`<rect width="${VW}" height="${VH}" fill="#ffb84a" opacity=".18"/>`;
  const warm=cl((t-ST[31])/3);s+=KD(hot?1500:900,hot?960:880,1,{t,baby:0,walk:hot&&t<ST[32]+2,tongue:t>=ST[31]});if(t>=ST[31]&&t<ST[32])for(let i=0;i<6;i++){const u=((t*0.6+i/6)%1);s+=`<path d="M${700+i*80},${780-u*200} q10,-20 0,-40" stroke="#ff9a3a" stroke-width="6" fill="none" opacity="${1-u}"/>`;}if(hot)s+=`<ellipse cx="1500" cy="980" rx="300" ry="60" fill="#4a6a3a" opacity=".4"/>`;
  s+=pillSeq(t,[[29,'SABAH SERİN: HAREKETSİZ'],[30,'SOĞUKKANLI: GÜNEŞLE ISIN',null,{bg:'#fff'}],[31,'GÜNEŞLEN, ISIN!',null,{bg:'#ffd23f'}],[32,'ÇOK SICAK: GÖLGEYE!'],[33,'ISININCA HIZLI HAREKET',null,{bg:'#b8f08a'}],[34,'GECE: SICAK BİR YER']]);return s;}
// 35-40 büyüme, yere iniş
function kGrow(t){let s=t<ST[37]?tallTree(t):islandL(t);s+=chapter('BÜYÜYORSUN',t,ST[35],'#b8f08a');
  if(t<ST[37]){s+=KD(1300,200,0.75,{t,baby:1,tongue:1});if(t>=ST[36])s+=`<g transform="translate(1600,130)">${komodo(0,0,0.25,{t})}</g>`;s+=pillSeq(t,[[35,'1 YAŞ: HÂLÂ AĞAÇTA'],[36,'DAHA BÜYÜK YEMEKLER']]);return s;}
  if(t<ST[38])s+=`<path d="M940,0 L940,600" stroke="#6a4a2a" stroke-width="140"/>`+`<g transform="translate(${lerp(940,960,ph(t,ST[37],E(37)))},${lerp(300,880,EZ(ph(t,ST[37],E(37))))}) rotate(${lerp(-90,0,EZ(ph(t,ST[37],E(37))))})">${komodo(0,0,0.85,{t,walk:1})}</g>`;
  else{s+=deer(1500,820,0.6,t)+KD(walkX(t,ST[38],120,300,1100),900,0.85,{t,walk:1,tongue:1});}
  s+=pillSeq(t,[[37,'2 YAŞ: DAL KIRILIR, YERE İN',null,{bg:'#fff'}],[38,'YERDE: GEYİK, DOMUZ, MANDA'],[39,'ÖNCE KÜÇÜK AVLAR'],[40,'3 YAŞ: BÜYÜKLERDEN UZAK',null,{bg:'#ff7a59',col:'#fff'}]]);return s;}
// 41-50 zehir, avlanma
function kHunt(t){let s;
  if(t<ST[46]){s=`<rect width="${VW}" height="${VH}" fill="#f4ece0"/>`;s+=chapter('BİLİM SORUSU',t,ST[41],'#7ee0ff');s+=`<g transform="translate(800,560) scale(2.6)">${komodo(0,0,1,{t,tongue:0})}</g>`;
    if(t>=ST[42]&&t<ST[43])for(let i=0;i<10;i++)s+=`<circle cx="${1500+Math.sin(t*2+i)*80}" cy="${480+Math.cos(t*2+i)*60}" r="12" fill="#7ac74f" stroke="${K}" stroke-width="3"/>`+xm(1500,480,t,ST[42]+1.2,0.8);if(t>=ST[43])s+=`<circle cx="1530" cy="600" r="60" fill="none" stroke="#ffd23f" stroke-width="8"/>`+lbl('ZEHİR BEZİ',1530,720,48,'#1d1a16');
    s+=pillSeq(t,[[41,'NEDEN AV ÇABUK YORULUR?'],[42,'ESKİDEN: AĞIZDAKİ MİKROPLAR'],[43,'2009: ALT ÇENEDE ZEHİR BÖLÜMÜ',null,{bg:'#ffd23f'}],[44,'AV ÇABUK GÜÇ KAYBEDER'],[45,'ZEHİRLİ NADİR KERTENKELE!',null,{bg:'#fff'}]]);return s;}
  s=islandL(t);s+=chapter('SABIRLI AVCI',t,ST[46],'#ffd23f');const run=t>=ST[47]&&t<ST[47]+1.5;s+=`<path d="M0,1000 Q700,880 1400,960" stroke="#c8b070" stroke-width="60" fill="none" opacity=".5"/>`;s+=KD(run?lerp(500,900,ph(t,ST[47],ST[47]+1.5)):t<ST[47]?500:900,900,0.95,{t,walk:run,tongue:!run});if(t<ST[48])s+=deer(1500,820,0.6,t);if(t>=ST[49]&&t<ST[51])s+=`<g transform="translate(900,900) scale(1.1,1.15)"></g>`;
  s+=pillSeq(t,[[46,'SAKİN, SESSİZ, SABIRLI',null,{bg:'#fff'}],[47,'KISA, HIZLI BİR ATILIŞ!',null,{bg:'#ff7a59',col:'#fff'}],[48,'ACELE YOK'],[49,'KOCA LOKMALAR!',null,{bg:'#ffd23f'}],[50,'UZUN SÜRE ACIKMAZ']]);return s;}
// 51-58 yetişkin, babasız yumurta
function kAdult(t){let s=islandL(t);
  if(t<ST[55]){s+=chapter('YETİŞKİN',t,ST[51],'#b8f08a');if(t<ST[54])s+=KD(walkX(t,ST[51],100,400,1400),900,1.15,{t,walk:1,tongue:1});if(t>=ST[51]&&t<ST[52])s+=`<path d="M380,1020 L1520,1020" stroke="#ffd23f" stroke-width="8"/>`+lbl('~2,5 METRE',960,1060,48,'#ffd23f');
    if(t>=ST[54]){s=`<rect width="${VW}" height="${VH}" fill="#2a8ad0"/>`;for(let i=0;i<10;i++)s+=`<path d="M${((i*200+t*80)%2100)-100},${500+(i%3)*150} q40,-14 80,0" stroke="#fff" stroke-width="5" fill="none" opacity=".5"/>`;s+=`<g transform="translate(${walkX(t,ST[54],150,200,1700)},560)">${komodo(0,0,0.9,{t,walk:1})}</g>`;}
    s+=pillSeq(t,[[51,'9 YAŞ: ~2,5 METRE!',null,{bg:'#ffd23f'}],[52,'DÜNYANIN EN BÜYÜK KERTENKELESİ',null,{bg:'#fff'}],[53,'GÜÇLÜ BACAK, KALIN KUYRUK'],[54,'İYİ YÜZÜCÜ!',null,{bg:'#7ee0ff'}]]);return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;s+=chapter('ŞAŞIRTICI!',t,ST[55],'#ff9fb3');s+=KD(600,700,0.9,{t,tongue:1});if(t>=ST[56])for(let i=0;i<8;i++)s+=kEgg(1150+(i%4)*90,560+Math.floor(i/4)*120,0.9,0);if(t>=ST[57])for(let i=0;i<3;i++)s+=KD(1100+i*200,900,0.3,{t:t+i,baby:1,walk:1});
  s+=pillSeq(t,[[55,'BAZI DİŞİLER: BABASIZ YUMURTA!',null,{bg:'#ff9fb3'}],[56,'HAYVANAT BAHÇESİNDE GÖRÜLDÜ'],[57,'YAVRULARIN HEPSİ ERKEK',null,{bg:'#fff'}],[58,'YENİ BİR ADAYA TEK BAŞINA']]);return s;}
// 59-69 tarih, koruma
function kSave(t){let s=islandL(t);
  if(t<ST[62]){s=`<rect width="${VW}" height="${VH}" fill="#f4e4c0"/>`;s+=chapter('BİLİM TARİHİ',t,ST[59],'#fff');s+=`<g transform="translate(500,900)">${personL(0,0,1.2,{t,shirt:'#c9a06a'})}</g>`+KD(1200,860,0.9,{t,tongue:1});s+=pillSeq(t,[[59,'1910\'LAR: DEV KERTENKELE SÖYLENTİSİ'],[60,'1912: BİLİM DÜNYASI TANIDI',null,{bg:'#fff'}],[61,'ADALILAR ÇOK ÖNCEDEN BİLİYORDU']]);return s;}
  s+=chapter('KORUMA',t,ST[62],'#b8f08a');for(let i=0;i<(t<ST[63]?3:2);i++)s+=KD(400+i*600,900+(i%2)*30,0.7,{t:t+i,walk:1,flip:i%2});if(t>=ST[64]&&t<ST[65])s+=`<rect y="${700-((t-ST[64])*20)}" width="${VW}" height="400" fill="#2a8ad0" opacity=".5"/>`;if(t>=ST[65])s+=`<g transform="translate(1500,900)"><rect x="-6" y="-200" width="12" height="200" fill="#6a4a2a"/><rect x="-140" y="-260" width="280" height="90" rx="10" fill="#4a8a3a" stroke="${K}" stroke-width="5"/>${lbl('MİLLİ PARK',0,-200,34)}</g>`;
  s+=pillSeq(t,[[62,'SADECE BİRKAÇ ADADA'],[63,'BİRKAÇ BİN TANE KALDI',null,{bg:'#ff7a59',col:'#fff'}],[64,'ISINAN DÜNYA, YÜKSELEN DENİZ'],[65,'1980: KOMODO MİLLİ PARKI',null,{bg:'#b8f08a'}],[66,'GÖREVLİLER İZLİYOR'],[67,'DEĞERLİ DOĞA MİRASI',null,{bg:'#fff'}],[68,'~30 YIL YAŞAR'],[69,'DÖNGÜ DEVAM EDİYOR',null,{bg:'#b8f08a'}]]);return s;}
// 70-75 özet
function kEnd(t){let s=islandL(t);
  if(t<ST[73]){s+=KD(1450,900,0.7,{t,tongue:1});s+=bigText('HADİ TOPARLAYALIM!',760,330,80,t,ST[70],{col:'#fff'});
    [['40 SANTİMLE DOĞDUN',Wf(71,'kırk')],['AĞAÇLARA TIRMAN',Wf(71,'ağaç')],['ÇATAL DİLLE KOKLA',Wf(71,'dil')],['EN BÜYÜK KERTENKELE',Wf(72,'büyük')],['BABASIZ YUMURTA',Wf(72,'dişi')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,460+Math.floor(i/2)*120,t,tt,{bg:['#ffd23f','#b8f08a','#c9a0ff','#fff','#ff9fb3'][i],size:38}));return s;}
  if(t<ST[75]){s+=KD(walkX(t,ST[73],100,300,1500),900,0.8,{t,walk:1});s+=chapter('NE YAPABİLİRİZ?',t,ST[73],'#b8f08a');s+=pill('DOĞAYI SEV, KERTENKELELERİ İZLE',960,380,t,ST[73]+0.2,{bg:'#b8f08a',size:42})+pill('ÇÖPLERİ YERE ATMA',960,510,t,ST[74]+0.2,{bg:'#fff',size:44});return s;}
  s+=KD(((t-ST[75])*300)%2600-400,900,1,{t,walk:1,tongue:1})+conf(t)+bigText('KOMODO EJDERİ!',960,330,130,t,ST[75]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,kEggs],[ST[13]-0.3,kTree],[ST[21]-0.3,kTongue],[ST[29]-0.3,kSun],[ST[35]-0.3,kGrow],[ST[41]-0.3,kHunt],[ST[51]-0.3,kAdult],[ST[59]-0.3,kSave],[ST[70]-0.3,kEnd]],'KOMODO EJDERİ');
