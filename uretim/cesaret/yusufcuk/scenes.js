setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
const DF=(x,y,s,o={})=>dragonfly(x+(o.perch?0:Math.sin((o.t||0)*1.1)*30),y+(o.perch?0:Math.cos((o.t||0)*1.6)*24),s,o);
function egg(x,y,s=1){return `<ellipse cx="${x}" cy="${y}" rx="${12*s}" ry="${18*s}" fill="#fff3c0" stroke="${K}" stroke-width="3"/>`;}
function fish(x,y,s,t,fl){return `<g transform="translate(${x},${y}) scale(${s*(fl?-1:1)},${s})"><path d="M-160,0 Q0,-90 160,0 Q0,90 -160,0Z" fill="#8aa0b0" stroke="${K}" stroke-width="7"/><path d="M-150,0 L-240,${-60+Math.sin(t*8)*20} L-240,${60+Math.sin(t*8)*20}Z" fill="#7a90a0" stroke="${K}" stroke-width="6"/><circle cx="100" cy="-14" r="12" fill="#111"/></g>`;}
function flea(x,y,s,t){return `<g transform="translate(${x},${y+Math.sin(t*6)*8}) scale(${s})"><ellipse rx="26" ry="20" fill="#d88a5a" stroke="${K}" stroke-width="4"/><path d="M20,-10 l20,-20 M20,-6 l26,-6" stroke="${K}" stroke-width="3"/></g>`;}
// 0-10 giriş, yumurta, nimf
function yEgg(t){let s;
  if(t<ST[4]){s=pondL(t);s+=lilypad(700,640,1.4)+lilypad(1250,700,1);const k=EZ(t/(ST[1]+0.5));s+=DF(lerp(-300,960,k),lerp(150,400,k),1.5,{t,rot:-5});
    if(t<ST[1])s+=bigText('YUSUFÇUK',960,820,150,t,0.5,{col:'#7ee0ff',until:E(0)+0.3})+bigText('suyun altında doğan uçuş ustası',960,920,52,t,1.1,{col:'#fff',until:E(0)+0.3});
    else{if(t>=ST[2])for(let i=0;i<6;i++){const u=((t*0.8+i/6)%1);s+=egg(940+i*14,660+u*80,0.8);}s+=pillSeq(t,[[1,'ÖNCE GÖLETTE BİR YUMURTA'],[2,'ANNE KARNININ UCUYLA BIRAKTI',null,{bg:'#fff'}],[3,'YUMURTA SUYA YA DA BİTKİYE',null,{bg:'#7ee0ff'}]]);}return s;}
  s=pondL(t,{under:1});for(let i=0;i<8;i++)s+=egg(800+(i%4)*50,960+Math.floor(i/4)*40,1.3);if(t>=ST[5])s+=nymph(lerp(900,1100,ph(t,ST[5],E(10))),900,0.8,{t});if(t>=ST[9]&&t<ST[10])s+=fish(lerp(2100,1400,ph(t,ST[9],E(9))),500,0.8,t,1);
  s+=pillSeq(t,[[4,'GÜNLER GEÇİYOR'],[5,'ÇIT! BU SENSİN',null,{bg:'#ffd23f'}],[6,'KANAT YOK: SUDA YAŞA'],[7,'NİMF: YUSUFÇUĞUN ÇOCUKLUĞU',null,{bg:'#b8f08a'}],[8,'DERE KIYISI, ÇAMURLU DİP'],[9,'TEHLİKE: BALIK, KURBAĞA',null,{bg:'#ff7a59',col:'#fff'}],[10,'SEN DE AVCISIN!',null,{bg:'#fff'}]]);return s;}
// 11-21 maske avı, jet
function yHunt(t){let s=pondL(t,{under:1});s+=chapter('MASKE',t,ST[11],'#b8f08a');
  if(t<ST[16]){const m=t>=ST[13]&&t<ST[15]?Math.min(1,(t-ST[13])*4):0;s+=nymph(800,820,1.6,{t,mask:m});if(t<ST[15])s+=flea(lerp(1500,t>=ST[13]?1180:1260,ph(t,ST[11],ST[13])),800,1.4,t);if(t>=ST[13]&&t<ST[14])s+=lbl('HOP!',1200,620,80,'#ffd23f');
    s+=pillSeq(t,[[11,'SU PİRECİĞİ GELİYOR'],[12,'BEKLE... ŞİMDİ!',null,{bg:'#fff'}],[13,'MASKE: FIRLAYAN ÇENE!',null,{bg:'#ffd23f'}],[14,'KATLANMIŞ BİR KOL GİBİ'],[15,'HOP, AĞIZDA!',null,{bg:'#b8f08a'}]]);return s;}
  const jet=t>=ST[18]&&t<ST[22];const k=ph(t,ST[18],E(19));s+=nymph(jet?lerp(700,1500,EZ(k)):700,820,1.3,{t,jet});if(t<ST[20])s+=fish(lerp(1900,t<ST[18]?1150:300,ph(t,ST[16],E(19))),620,1.2,t,1);if(t>=ST[20])s+=`<circle cx="${jet?lerp(700,1500,EZ(k))-230:470}" cy="820" r="40" fill="none" stroke="#ffd23f" stroke-width="7"/>`;
  s+=pillSeq(t,[[16,'BÜYÜK GÖLGE: BALIK!',null,{bg:'#ff7a59',col:'#fff'}],[17,'SÜRÜNEREK YETİŞEMEZSİN'],[18,'SUYU ÇEK, FIŞKIRT!',null,{bg:'#7ee0ff'}],[19,'JET GİBİ FIRLA!',null,{bg:'#ffd23f'}],[20,'KARNINDA NEFES YERİ'],[21,'NEFES + JET AYNI YERDEN',null,{bg:'#fff'}]]);return s;}
// 22-30 büyüme, deri değiştirme, kış
function yGrow(t){let s=pondL(t,{under:1});
  if(t<ST[27]){s+=nymph(900,820,1.6+0.1*Math.floor((t-ST[22])/6),{t,mask:t>=ST[22]&&t<ST[23]?(Math.sin(t*3)>0.6?1:0):0});if(t>=ST[22]&&t<ST[24])for(let i=0;i<5;i++)s+=`<path d="M${1300+i*60},${700+Math.sin(t*4+i)*30} q20,-14 30,0" stroke="#333" stroke-width="6" fill="none"/>`;if(t>=ST[24]&&t<ST[27]){const u=((t*0.5)%1);s+=`<g opacity="${1-u}" transform="translate(${-u*300},0)">${nymph(900,820,1.6,{t:0}).replace(/fill="#[0-9a-f]+"/g,'fill="none"')}</g>`;}
    s+=pillSeq(t,[[22,'2 AYLIK: SİVRİSİNEK LARVASI AVI'],[23,'SİVRİSİNEKLERİ AZALTIRSIN',null,{bg:'#b8f08a'}],[24,'DERİN DAR GELDİ!'],[25,'SIRTTAN ÇATLA, ÇIK',null,{bg:'#fff'}],[26,'10 KEREDEN FAZLA!']]);return s;}
  if(t<ST[30]){s=pondL(t,{under:1});s+=`<rect y="200" width="${VW}" height="70" fill="#e8f6ff" opacity=".9"/>`;s+=nymph(900,960,1.5,{t:t*0.2});s+=pillSeq(t,[[27,'KIŞ: ÜSTTE BUZ, ALTTA SEN',null,{bg:'#fff'}],[28,'BAZILARI AYLARCA, BAZILARI YILLARCA'],[29,'UZUN BEKLE, BÜYÜ']]);return s;}
  s+=nymph(1400,850,1,{t});s+=bigText('HADİ TOPARLAYALIM!',760,330,70,t,ST[30],{col:'#fff'});[['YUMURTA',Wf(30,'Yumurta')],['NİMF',Wf(30,'nimf')],['MASKE',Wf(30,'Mask')],['JET',Wf(30,'jet')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1000:520,470+Math.floor(i/2)*120,t,tt,{bg:['#fff','#b8f08a','#ffd23f','#7ee0ff'][i],size:40}));return s;}
// 31-43 sudan çıkış, dönüşüm
function yEmerge(t){let s=pondL(t,{dusk:t<ST[39],night:t>=ST[35]&&t<ST[39]});s+=chapter('BÜYÜK DEĞİŞİM',t,ST[31],'#7ee0ff');s+=`<path d="M960,${VH} Q940,500 980,140" stroke="#5a9a3a" stroke-width="28" fill="none"/>`;
  if(t<ST[36]){const cy=t<ST[34]?820:lerp(820,420,EZ(ph(t,ST[34],E(35))));s+=`<g transform="translate(960,${cy}) rotate(-90)">${nymph(0,0,1.1,{t})}</g>`;s+=pillSeq(t,[[31,'HAZIR MISIN?'],[32,'2 YAŞ: YEMEK İSTEMİYORSUN'],[33,'GÖZLER BÜYÜYOR'],[34,'KAMIŞA TIRMAN!',null,{bg:'#b8f08a'}],[35,'İLK KEZ HAVA!',null,{bg:'#fff'}]]);return s;}
  if(t<ST[39]){const k=EZ(ph(t,ST[37],E(38)));s+=`<g transform="translate(960,420) rotate(-90)">${nymph(0,0,1.1,{t:0}).replace(/fill="#7a8a4a"/,'fill="#c8b890"')}</g>`;s+=`<g opacity="${k}" transform="translate(1000,${420-k*150}) rotate(-80)">${dragonfly(0,0,0.5+0.3*k,{t,perch:1,col:'#c8e8c8'})}</g>`;
    s+=pillSeq(t,[[36,'KAMIŞA SIKICA TUTUN'],[37,'ÖNCE BAŞ, SONRA GÖVDE',null,{bg:'#fff'}],[38,'KANATLAR AÇILIYOR',null,{bg:'#7ee0ff'}]]);return s;}
  const fly=t>=ST[41];const k=EZ(ph(t,ST[41],E(41)));s+=`<g transform="translate(960,420) rotate(-90)">${nymph(0,0,1.1,{t:0}).replace(/fill="#7a8a4a"/,'fill="#c8b890"')}</g>`;s+=fly?DF(lerp(1000,1400,k),lerp(270,300,k),0.9,{t,col:t>=ST[43]?'#2a9ad8':'#8ac8b8'}):`<g transform="translate(1000,270) rotate(-80)">${dragonfly(0,0,0.8,{t,perch:t<ST[40],col:'#8ac8b8'})}</g>`;
  s+=pillSeq(t,[[39,'SABAH: KANATLAR KURUYOR',null,{bg:'#ffd23f'}],[40,'BİR, İKİ, ÜÇ ÇIRP...'],[41,'HAVALANDIN!',null,{bg:'#b8f08a'}],[42,'1 GÜNLÜK YETİŞKİN'],[43,'RENKLER CANLANIYOR',null,{bg:'#7ee0ff'}]]);return s;}
// 44-50 kanatlar, gözler
function yWings(t){let s=pondL(t);s+=chapter('UÇUŞ USTASI',t,ST[44],'#ffd23f');
  if(t<ST[46]){s=`<rect width="${VW}" height="${VH}" fill="#eaf6ff"/>`+`<g transform="translate(960,560) scale(2.4)">${dragonfly(0,0,1,{t:t*0.15})}</g>`;s+=pillSeq(t,[[44,'4 KANAT: 2 ÇİFT',null,{bg:'#fff'}],[45,'HER KANAT AYRI OYNAR!',null,{bg:'#ffd23f'}]]);return s;}
  if(t<ST[49]){const back=t>=ST[47]&&t<ST[48];const x=back?lerp(1200,700,ph(t,ST[47],E(47))):t<ST[48]?900:lerp(300,2200,ph(t,ST[48],E(48)));s+=dragonfly(x,420+(t<ST[47]?Math.sin(t*2)*6:0),1.1,{t});if(back)s+=`<path d="M1250,420 l120,0 m-30,-20 l30,20 l-30,20" stroke="#fff" stroke-width="10" fill="none"/>`;if(t>=ST[48])for(let i=0;i<4;i++)s+=`<path d="M${x-300-i*60},${400+i*14} l-120,0" stroke="#fff" stroke-width="6" opacity=".7"/>`;
    s+=pillSeq(t,[[46,'HAVADA YERİNDE DUR',null,{bg:'#b8f08a'}],[47,'GERİ GERİ UÇ!',null,{bg:'#fff'}],[48,'SAATTE ~30 KM',null,{bg:'#ffd23f'}]]);return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#eaf6ff"/>`+`<g transform="translate(700,560) scale(3)">${dragonfly(0,0,1,{t,perch:1})}</g>`;if(t>=ST[50])for(let i=0;i<30;i++)s+=`<polygon points="${930+(i%6)*30},${450+Math.floor(i/6)*30} ${945+(i%6)*30},${440+Math.floor(i/6)*30} ${960+(i%6)*30},${450+Math.floor(i/6)*30} ${945+(i%6)*30},${460+Math.floor(i/6)*30}" fill="#5ad0a0" stroke="${K}" stroke-width="2"/>`;
  s+=pillSeq(t,[[49,'KOCAMAN GÖZLER',null,{bg:'#7ee0ff'}],[50,'BİNLERCE KÜÇÜK CAM',null,{bg:'#fff'}]]);return s;}
// 51-61 av, eş, kısa hayat
function yLife(t){let s=pondL(t,{dusk:t<ST[57]});
  if(t<ST[57]){for(let i=0;i<10;i++)s+=fly(300+rnd(i)*1300+Math.sin(t*3+i)*40,250+rnd(i+4)*300,0.5,t);const tx=t<ST[53]?lerp(300,900,ph(t,ST[52],E(52))):900;s+=DF(tx,420,1.5,{t});if(t>=ST[53]&&t<ST[54])s+=`<path d="M880,460 q20,60 60,0" stroke="${K}" stroke-width="6" fill="none"/>`+lbl('HAP!',1000,330,70,'#ffd23f');
    s+=pillSeq(t,[[51,'AKŞAM: SİVRİSİNEKLER ÇIKTI'],[52,'HEDEFE DÖN!'],[53,'BACAKLAR SEPET GİBİ',null,{bg:'#ffd23f'}],[54,'ÇOK BAŞARILI AVCI',null,{bg:'#fff'}],[55,'GÜNDE BİRÇOK BÖCEK'],[56,'İNSANLARA DA FAYDA',null,{bg:'#b8f08a'}]]);return s;}
  s+=DF(650,380,1.3,{t});if(t>=ST[58])s+=DF(lerp(2100,1300,EZ(ph(t,ST[58],ST[58]+2))),380,1.3,{t:t+2,flip:1,col:t>=ST[59]?'#5ac85a':'#2a9ad8'});if(t>=ST[59]&&t<ST[61])s+=`<path d="M1000,300 q-40,-60 0,-80 q40,20 0,80 q40,-60 80,-20 q-20,40 -80,20" fill="#ff7a9a" opacity=".8"/>`;if(t>=ST[60]&&t<ST[61])for(let i=0;i<6;i++)s+=egg(1000+i*30,720,0.8);
  s+=pillSeq(t,[[57,'BAŞKA YUSUFÇUKLAR DA VAR'],[58,'KENDİ KÖŞENİ KORU',null,{bg:'#fff'}],[59,'KALP ŞEKLİ!',null,{bg:'#ff9fb3'}],[60,'YENİ YUMURTALAR'],[61,'YETİŞKİNLİK KISA',null,{bg:'#fff'}]]);return s;}
// 62-69 tarih, Türkiye, tehlike
function yWorld(t){let s;
  if(t<ST[64]){s=`<rect width="${VW}" height="${VH}" fill="#d8c8a0"/><path d="M0,800 L${VW},800 L${VW},${VH} L0,${VH}Z" fill="#8a7a5a"/>`;for(let i=0;i<5;i++)s+=`<path d="M${200+i*380},800 q20,-300 -10,-420" stroke="#4a7a3a" stroke-width="30" fill="none"/>`;s+=DF(900,420,t>=ST[63]?2.2:1.2,{t,col:'#7a6a3a'});if(t>=ST[63])s+=`<g transform="translate(1600,780)">${'<ellipse rx="70" ry="44" fill="#999" stroke="'+K+'" stroke-width="5"/><circle cx="60" cy="-30" r="28" fill="#999" stroke="'+K+'" stroke-width="5"/>'}</g>`+lbl('GÜVERCİN',1600,900,40);s+=chapter('ÇOK ESKİ',t,ST[62],'#ffd23f');
    s+=pillSeq(t,[[62,'~300 MİLYON YIL ÖNCE!',null,{bg:'#fff'}],[63,'KANAT ~70 SANTİM!',null,{bg:'#ffd23f'}]]);return s;}
  s=pondL(t);if(t<ST[67]){for(let i=0;i<5;i++)s+=DF(300+i*330,300+(i%2)*120,0.6,{t:t+i,col:['#2a9ad8','#e04a3a','#5ac85a','#ffb02a','#9a5ad8'][i]});s+=pillSeq(t,[[64,'TÜRKİYE: 100+ TÜR!',null,{bg:'#ff7a59',col:'#fff'}],[65,'YUSUFÇUK = TEMİZ SU',null,{bg:'#7ee0ff'}],[66,'NİMF VARSA SU SAĞLIKLI']]);return s;}
  s+=DF(900,360,1.3,{t});if(t<ST[69]){s+=`<rect y="620" width="${VW}" height="460" fill="#8a7a5a" opacity="${t>=ST[68]?0:0.6}"/>`;if(t>=ST[68])for(let i=0;i<6;i++)s+=`<rect x="${300+i*220}" y="${700+(i%2)*80}" width="60" height="40" fill="${['#e04a3a','#999','#4a8ae0'][i%3]}" transform="rotate(${i*30} ${330+i*220} ${720})"/>`;s+=xm(1400,400,t,ST[67]+1,0.7);}
  s+=pillSeq(t,[[67,'DERELER KURUYOR',null,{bg:'#ff7a59',col:'#fff'}],[68,'KİRLİLİK: ÇÖP, İLAÇ'],[69,'AMA UMUT VAR!',null,{bg:'#b8f08a'}]]);return s;}
// 70-76 özet
function yEnd(t){let s=pondL(t);
  if(t<ST[72]){s+=DF(1450,420,0.9,{t});s+=bigText('HADİ TOPARLAYALIM!',760,330,80,t,ST[70],{col:'#fff'});[['SU ALTINDA NİMF',Wf(70,'nimf')],['MASKEYLE AV',Wf(70,'Mask')],['KAMIŞTA DEĞİŞİM',Wf(71,'kamış')],['4 KANAT USTASI',Wf(71,'Dört')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,480+Math.floor(i/2)*120,t,tt,{bg:['#b8f08a','#ffd23f','#7ee0ff','#fff'][i],size:40}));return s;}
  if(t<ST[76]){s+=DF(walkXf(t),300,0.7,{t});s+=chapter('NE YAPABİLİRİZ?',t,ST[72],'#b8f08a');s+=pill('DEREYE, GÖLE ÇÖP ATMA',960,380,t,ST[72]+0.2,{bg:'#7ee0ff',size:42})+pill('BAHÇEDE AZ İLAÇ',960,500,t,ST[73]+0.2,{bg:'#b8f08a',size:42})+pill('KAMIŞLARI KOPARMA',960,620,t,ST[74]+0.2,{bg:'#fff',size:42})+(t>=ST[75]?pill('YAKALAMA, İZLE!',960,740,t,ST[75]+0.2,{bg:'#ffd23f',size:42}):'');return s;}
  for(let i=0;i<5;i++)s+=DF(((t*260+i*450)%2400)-200,260+(i%2)*150,0.6,{t:t+i,col:['#2a9ad8','#e04a3a','#5ac85a','#ffb02a','#9a5ad8'][i]});s+=conf(t)+bigText('YUSUFÇUK!',960,560,170,t,ST[76]+0.1,{col:'#7ee0ff'});return s;}
function walkXf(t){return 200+((t*120)%1500);}
runFramesL([[0,yEgg],[ST[11]-0.3,yHunt],[ST[22]-0.3,yGrow],[ST[31]-0.3,yEmerge],[ST[44]-0.3,yWings],[ST[51]-0.3,yLife],[ST[62]-0.3,yWorld],[ST[70]-0.3,yEnd]],'YUSUFÇUK');
