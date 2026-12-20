setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
const S=(x,y,s,o={})=>stork(x,y+(o.fly?Math.sin((o.t||0)*1.5)*20:0),s,o);
// yakın yuva sahnesi: büyük yuva ortada
function nestClose(t,o={}){let s=villageL(t,{dusk:o.dusk,night:o.night,chimney:0});s+=`<rect x="860" y="660" width="200" height="420" fill="#9a8a7a" stroke="${K}" stroke-width="7"/>`;return s;}
function inNest(inner){return inner+storkNest(960,700,1.6);}
function chicks(t,n,sc=0.7,clap=0){let s='';for(let i=0;i<n;i++)s+=S(780+i*160,600-Math.abs(Math.sin(t*2+i))*12,sc,{t:t+i,chick:sc<0.9,flip:i%2,clap});return s;}
// 0-12 yuva, dönüş
function lNest(t){let s=villageL(t);s+=storkNest(930,540,1.2);
  if(t<ST[5]){if(t>=ST[1])for(let i=0;i<3;i++)s+=`<ellipse cx="${870+i*60}" cy="505" rx="26" ry="32" fill="#fff" stroke="${K}" stroke-width="4"/>`;s+=S(lerp(-300,700,EZ(t/(ST[1]+1))),lerp(100,420,EZ(t/(ST[1]+1))),0.7,{t,fly:1});
    if(t<ST[1])s+=bigText('LEYLEK',960,700,170,t,0.5,{col:'#ffd23f',until:E(0)+0.3})+bigText('insanların arasında yaşayan gezgin',960,800,54,t,1.1,{col:'#fff',until:E(0)+0.3});
    else s+=pillSeq(t,[[1,'YUKARIDA BİR YUMURTA'],[2,'TÜRKİYE: DAĞLAR, TARLALAR',null,{bg:'#b8f08a'}],[3,'KÖY EVİNİN ÇATISINDA YUVA!',null,{bg:'#fff'}],[4,'HER BAHAR AYNI YUVAYA DÖNÜŞ']]);return s;}
  const dadIn=EZ(ph(t,ST[5],E(6)));s+=S(lerp(1900,930,dadIn),lerp(100,420,dadIn),0.7,{t,fly:dadIn<0.98,clap:t>=ST[7]&&t<ST[9]+2});if(t>=ST[9])s+=S(lerp(-200,1050,EZ(ph(t,ST[9],E(9)))),lerp(100,425,EZ(ph(t,ST[9],E(9)))),0.65,{t:t+1,fly:t<E(9)-0.5,flip:t>=E(9)-0.5,clap:t>=E(9)-0.5});
  if(t>=ST[7]&&t<ST[10])s+=lbl('TAKIR TAKIR!',1400,450,64,'#ffd23f');if(t>=ST[10]&&t<ST[12])s+=`<path d="M${600+((t*300)%600)},120 l60,-10" stroke="#8a6a3a" stroke-width="8"/>`;if(t>=ST[12])for(let i=0;i<3;i++)s+=`<ellipse cx="${870+i*60}" cy="505" rx="26" ry="32" fill="#fff" stroke="${K}" stroke-width="4"/>`;
  s+=pillSeq(t,[[5,'MART: KAR ÇÖZÜLÜYOR'],[6,'BABA AFRİKA\'DAN GELDİ!',null,{bg:'#ffd23f'}],[7,'GAGA TAKIRDATMA'],[8,'SES YOK: GAGA DİLİ!',null,{bg:'#fff'}],[9,'ANNE DE GELDİ'],[10,'YUVAYI ONARIYORLAR'],[11,'YUVA HER YIL BÜYÜR',null,{bg:'#b8f08a'}],[12,'NİSAN: 3-4 YUMURTA']]);return s;}
// 13-24 yavrular
function lChicks(t){let s=nestClose(t);s+=chapter('YAVRU',t,ST[15],'#fff');
  if(t<ST[15]){s+=S(960,620,1.1,{t});s=inNest(s);for(let i=0;i<3;i++)s+=`<ellipse cx="${880+i*80}" cy="660" rx="30" ry="38" fill="#fff" stroke="${K}" stroke-width="5" transform="rotate(${t>=ST[14]?Math.sin(t*8)*6:0} ${880+i*80} 660)"/>`;s+=pillSeq(t,[[13,'SIRAYLA KULUÇKA'],[14,'~1 AY: TIK TIK!',null,{bg:'#ffd23f'}]]);return s;}
  const par=(t>=ST[18]&&t<ST[20])||(t>=ST[22]&&t<ST[25]);if(par)s+=S(1180,520,1,{t,flip:1,clap:t>=ST[22]&&t<ST[23]});s+=chicks(t,3,t<ST[20]?0.55:0.65);s=inNest(s);
  if(t>=ST[21]&&t<ST[22])s+=`<g transform="translate(400,1000)">${personL(0,0,1,{t,shirt:'#ff7a59'})}</g>`;if(t>=ST[22]&&t<ST[23])s+=eagleSil(lerp(-200,2100,ph(t,ST[22],E(22))),150,0.7,t);if(t>=ST[24])for(let i=0;i<8;i++){const u=((t*1.5+i/8)%1);s+=`<path d="M${1060+i*10},${520+u*120} l0,20" stroke="#7ee0ff" stroke-width="6"/>`;}
  s+=pillSeq(t,[[15,'ÇAT! 1 GÜNLÜK',null,{bg:'#ffd23f'}],[16,'KISA BEYAZ TÜYLER'],[17,'KARDEŞLER FARKLI GÜN ÇIKTI'],[18,'ANNE YEMEĞİ YUVAYA BIRAKIR',null,{bg:'#fff'}],[19,'KURBAĞA, BÖCEK, SOLUCAN'],[20,'TISLA: YEMEK İSTİYORUM!'],[21,'AŞAĞIDA BİR KIZ EL SALLIYOR',null,{bg:'#ff9fb3'}],[22,'GÖKTE YIRTICI! ANNE KORUR',null,{bg:'#ff7a59',col:'#fff'}],[23,'3 HAFTA: ÇOK SICAK'],[24,'ANNE SU DÖKER: SERİNLE!',null,{bg:'#7ee0ff'}]]);return s;}
// 25-35 köyde bir gün
function lDay(t){const ph_=t<ST[27]?0:t<ST[30]?1:t<ST[31]?2:t<ST[32]?3:4;s0=0;let s;
  if(ph_==1&&t>=ST[28]){s=villageL(t,{chimney:0});s+=`<g transform="translate(${lerp(200,1300,(t*0.08)%1)},880)"><rect x="-120" y="-90" width="200" height="90" fill="#e0402a" stroke="${K}" stroke-width="6"/><circle cx="-80" cy="10" r="50" fill="#333"/><circle cx="60" cy="20" r="34" fill="#333"/></g>`;for(let i=0;i<4;i++)s+=S(lerp(0,1100,(t*0.08)%1)-160-i*160,820,0.45,{t:t+i,walk:1});s+=pillSeq(t,[[28,'TRAKTÖRÜN ARKASINDA LEYLEKLER!',null,{bg:'#fff'}],[29,'TOPRAKTA SOLUCAN, BÖCEK']]);return s;}
  s=nestClose(t,{dusk:ph_==0||ph_==3,night:ph_==4});if(ph_==4&&Math.sin(t*3)>0.85)s+=`<rect width="${VW}" height="${VH}" fill="#fff" opacity=".3"/>`;
  if(ph_==3||ph_==4)s+=S(1200,540,1,{t,oneLeg:ph_==3,flip:1});if(ph_==1)s+=S(lerp(1900,1180,EZ(ph(t,ST[27],ST[27]+2))),lerp(200,520,EZ(ph(t,ST[27],ST[27]+2))),1,{t,fly:t<ST[27]+2,flip:1});
  s+=chicks(t,3,0.8,0);s=inNest(s);if(ph_==2)s+=`<g opacity=".6">${S(960,560,1,{t,fly:1})}</g>`;s+=chapter('KÖYDE BİR GÜN',t,ST[25],'#ffd23f');
  s+=pillSeq(t,[[25,'5 HAFTALIK: YARIM METRE'],[26,'ŞAFAK: İLK HOROZ'],[27,'BABA YEMEK GETİRDİ!',null,{bg:'#ffd23f'}],[30,'KANAT ÇIRPMA ANTRENMANI'],[31,'AKŞAM: TEK AYAKTA UYKU',null,{bg:'#c9a0ff'}],[32,'FIRTINA! ANNE BABA ÖRTER',null,{bg:'#fff'}]]);return s;}
// 33-41 ilk uçuş, süzülme
function lFly(t){let s;
  if(t<ST[37]){s=nestClose(t);s+=chicks(t,3,t<ST[33]+1?0.9:1.0);s=inNest(s);if(t>=ST[34]&&t<ST[35])s+=`<path d="M1060,500 L1060,860" stroke="#ffd23f" stroke-width="8"/>`+lbl('~1 METRE',1220,700,52,'#ffd23f');if(t>=ST[36])s+=S(lerp(1180,1600,ph(t,ST[36],E(36))),lerp(540,300,ph(t,ST[36],E(36))),1,{t,fly:1});
    s+=pillSeq(t,[[33,'7 HAFTA: SİYAH-BEYAZ, KIRMIZI GAGA',null,{bg:'#fff',size:42}],[34,'~3 KİLO, ~1 METRE BOY'],[35,'HOPLA, DENE!'],[36,'8 HAFTA: BABAN UÇUYOR']]);return s;}
  s=villageL(t,{chimney:0});s+=S(960,400+Math.sin(t*1.5)*40,1.2,{t,fly:1});if(t>=ST[39])for(let i=0;i<6;i++){const u=((t*0.3+i/6)%1);s+=`<path d="M${500+i*180},${1000-u*800} q20,-30 0,-60" stroke="#ff9a3a" stroke-width="7" fill="none" opacity="${1-u}"/>`;}
  s+=chapter('İLK UÇUŞ',t,ST[37],'#7ee0ff');s+=pillSeq(t,[[37,'UÇUYORSUN!',null,{bg:'#b8f08a'}],[38,'KANATLAR ~2 METRE!',null,{bg:'#fff'}],[39,'SICAK HAVA: GÖRÜNMEZ ASANSÖR',null,{bg:'#ff9a3a'}],[40,'ÇIRPMADAN SÜZÜL!'],[41,'AZ YORULMANIN SIRRI']]);return s;}
// 42-56 göç
function lMig(t){let s=`<rect width="${VW}" height="${VH}" fill="#bfe6ff"/>`;s+=chapter('GÖÇ',t,ST[42],'#ff9a3a');
  if(t<ST[46]){s=villageL(t,{dusk:1,chimney:0});for(let i=0;i<8;i++)s+=S(((t*120+i*260)%2300)-200,200+(i%3)*90,0.35,{t:t+i,fly:1});s+=pillSeq(t,[[42,'AĞUSTOS SONU: KURBAĞALAR AZALDI'],[43,'KIŞIN YEMEK YOK: YOLA!',null,{bg:'#ffd23f'}],[44,'AFRİKA\'YA BİNLERCE KM',null,{bg:'#fff'}],[45,'GÜNDE YÜZLERCE KM']]);return s;}
  if(t<ST[50]){s+=`<rect y="620" width="${VW}" height="${VH}" fill="#2a7ac0"/><path d="M0,560 L700,560 L760,700 L0,720Z M1920,560 L1200,560 L1140,700 L1920,720Z" fill="#a8a090" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<12;i++)s+=`<rect x="${100+i*55}" y="${460-rnd(i)*120}" width="40" height="${100+rnd(i)*120}" fill="${['#e8d8c8','#c8d8e8','#f4e4c8'][i%3]}" stroke="${K}" stroke-width="3"/><rect x="${1220+i*55}" y="${460-rnd(i+9)*120}" width="40" height="${100+rnd(i+9)*120}" fill="${['#e8d8c8','#c8d8e8','#f4e4c8'][i%3]}" stroke="${K}" stroke-width="3"/>`;s+=`<path d="M700,600 Q960,520 1220,600" stroke="#e8302a" stroke-width="14" fill="none"/>`;
    const n=t>=ST[48]?24:8;for(let i=0;i<n;i++)s+=S(((t*90+i*130)%2300)-200,100+(i%5)*60,0.28,{t:t+i,fly:1});
    s+=pillSeq(t,[[46,'ENGEL: DENİZ! SICAK HAVA YOK',null,{bg:'#fff'}],[47,'EN DAR YER: İSTANBUL BOĞAZI',null,{bg:'#ffd23f'}],[48,'YÜZ BİNLERCE LEYLEK!',null,{bg:'#ff9a3a'}],[49,'ALTINDA KOCA İSTANBUL']]);return s;}
  if(t<ST[55]){s+=`<path d="M0,760 Q960,700 1920,760 L1920,${VH} L0,${VH}Z" fill="#9fcf6a"/>`;s+=`<rect x="1200" y="400" width="20" height="500" fill="#666"/><path d="M1000,420 L1420,420" stroke="#666" stroke-width="12"/><path d="M0,430 Q600,470 1000,420 M1420,420 Q1700,450 1920,430" stroke="#333" stroke-width="5" fill="none"/>`;if(t<ST[53])s+=S(1210,300,0.6,{t});if(t>=ST[51]&&t<ST[53])s+=xm(1500,300,t,ST[51]+1,0.7);if(t>=ST[53]&&t<ST[54])s+=`<path d="M300,900 q30,-60 80,-20 q40,30 100,-10" stroke="#9ab" stroke-width="6" fill="none"/>`+S(400,720,0.6,{t,walk:1});if(t>=ST[54])s+=`<rect x="1150" y="400" width="120" height="30" fill="#ff7a3a" stroke="${K}" stroke-width="4"/>`+S(1210,300,0.6,{t})+`<g transform="translate(500,900)">${personL(0,0,1,{t,shirt:'#4a8fe0'})}</g>`;
    s+=pillSeq(t,[[50,'HATAY: BELEN GEÇİDİ'],[51,'TEHLİKE: ELEKTRİK TELLERİ',null,{bg:'#ff7a59',col:'#fff'}],[52,'GENİŞ KANAT TELLERE DEĞEBİLİR'],[53,'ÇÖPLÜKTE NAYLON VE İP',null,{bg:'#ff7a59',col:'#fff'}],[54,'DİREKLERE KORUYUCU: İYİ İNSANLAR!',null,{bg:'#b8f08a'}]]);return s;}
  s=savannaL(t);for(let i=0;i<6;i++)s+=S(300+i*280,820,0.45,{t:t+i,walk:i%2,flip:i%2});s+=pill(t<ST[56]?'AFRİKA\'YA VARDIN!':'KIŞI AFRİKA\'DA GEÇİR',960,170,t,t<ST[56]?ST[55]+0.2:ST[56]+0.2,{bg:'#ffd23f',size:48});return s;}
// 57-61 dönüş, kendi yuvan
function lHome(t){let s=villageL(t);s+=storkNest(930,540,1.2);
  if(t<ST[59]){s+=S(((t*150)%2300)-200,250,0.6,{t,fly:1});s+=pillSeq(t,[[57,'2 YAŞ: GÜÇLENDİN'],[58,'4 YAŞ: İÇİNDE BİR ÇAĞRI',null,{bg:'#fff'}]]);return s;}
  const k=EZ(ph(t,ST[59],E(59)));s+=S(lerp(-200,880,k),lerp(100,425,k),0.65,{t,fly:k<0.98,clap:t>=ST[60]});if(t>=ST[60])s+=S(1010,425,0.7,{t:t+1,flip:1,clap:1});if(t>=ST[61])for(let i=0;i<3;i++)s+=`<ellipse cx="${870+i*60}" cy="505" rx="26" ry="32" fill="#fff" stroke="${K}" stroke-width="4"/>`;
  s+=pillSeq(t,[[59,'TANIDIK BİR KÖY...',null,{bg:'#ffd23f'}],[60,'BİR EŞ: TAKIR TAKIR!'],[61,'YENİ YUVA, YENİ AİLE',null,{bg:'#b8f08a'}]]);return s;}
// 62-68 şaşırtıcı, kültür
function lFacts(t){let s=villageL(t,{chimney:0});s+=chapter('ŞAŞIRTICI',t,ST[62],'#ffd23f');
  if(t<ST[64]){s+=S(960,700,1.4,{t,clap:t<ST[63]});s+=pillSeq(t,[[62,'1: YETİŞKİN NEREDEYSE SESSİZ'],[63,'2: BACAĞA ÇİŞ YAPIP SERİNLER!',null,{bg:'#fff'}]]);return s;}
  if(t<ST[65]){s=`<rect width="${VW}" height="${VH}" fill="#bfe6ff"/><path d="M0,800 L1920,800 L1920,${VH} L0,${VH}Z" fill="#d8c8a0"/>`;for(let i=0;i<3;i++)s+=`<rect x="${500+i*360}" y="${300+i*40}" width="80" height="${500-i*40}" fill="#e8e0d0" stroke="${K}" stroke-width="6"/>`+storkNest(540+i*360,300+i*40,0.4)+S(540+i*360,240+i*40,0.3,{t:t+i});s+=pill('SELÇUK: TAŞ SÜTUNLARDA YUVA',960,170,t,ST[64]+0.2,{bg:'#fff',size:46});return s;}
  s+=storkNest(930,540,1.2)+S(930,420,0.75,{t,clap:1});for(let i=0;i<3;i++)s+=`<g transform="translate(${400+i*500},1000)">${personL(0,0,0.9,{t:t+i,shirt:['#ff7a59','#4a8fe0','#b8f08a'][i]})}</g>`;
  s+=pillSeq(t,[[65,'LEYLEK GELİNCE BAHAR GELİR',null,{bg:'#b8f08a'}],[66,'"BEBEKLERİ LEYLEK GETİRİR" MASALI'],[67,'YUVA UĞUR SAYILIR',null,{bg:'#ffd23f'}],[68,'SULAK ALANLARI KORU',null,{bg:'#7ee0ff'}]]);return s;}
// 69-74 özet
function lEnd(t){let s=villageL(t,{dusk:t<ST[73]});
  if(t<ST[71]){s+=storkNest(930,540,1.2)+S(930,420,0.75,{t,clap:1});s+=bigText('HADİ TOPARLAYALIM!',760,480,80,t,ST[69],{col:'#fff'});
    [['ÇATIDA DOĞUM',Wf(69,'çatı')],['GAGA DİLİ',Wf(69,'gaga')],['SÜZÜLEREK UÇ',Wf(70,'Süzül')],['İSTANBUL ÜSTÜNDEN',Wf(70,'İstanbul')],['AFRİKA\'YA GÖÇ',Wf(70,'Afrika')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1350:550,600+Math.floor(i/2)*110,t,tt,{bg:['#fff','#ffd23f','#ff9a3a','#7ee0ff','#b8f08a'][i],size:38}));return s;}
  if(t<ST[74]){s+=storkNest(930,540,1.2)+S(930,420,0.75,{t});s+=chapter('NE YAPABİLİRİZ?',t,ST[71],'#b8f08a');s+=pill('YUVAYA DOKUNMA, UZAKTAN İZLE',960,450,t,ST[71]+0.2,{bg:'#b8f08a',size:42})+pill('ÇÖPÜ ÇÖPE AT',960,580,t,ST[72]+0.2,{bg:'#fff',size:44})+(t>=ST[73]?pill('BAHARDA GÖKYÜZÜNE BAK!',960,710,t,ST[73]+0.2,{bg:'#ffd23f',size:42}):'');return s;}
  for(let i=0;i<5;i++)s+=S(((t*200+i*400)%2400)-200,200+(i%2)*120,0.5,{t:t+i,fly:1});s+=conf(t)+bigText('LEYLEK!',960,600,170,t,ST[74]+0.1,{col:'#ffd23f'});return s;}
let s0;runFramesL([[0,lNest],[ST[13]-0.3,lChicks],[ST[25]-0.3,lDay],[ST[33]-0.3,lFly],[ST[42]-0.3,lMig],[ST[57]-0.3,lHome],[ST[62]-0.3,lFacts],[ST[69]-0.3,lEnd]],'LEYLEK');
