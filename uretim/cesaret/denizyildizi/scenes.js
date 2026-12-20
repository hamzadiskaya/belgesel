setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
const SF=(x,y,s,o={})=>starfish(x,y,s,o);
function plank(t,n=40){let s='';for(let i=0;i<n;i++){const x=(rnd(i)*VW+Math.sin(t+i)*30),y=(rnd(i+9)*VH+t*20)%VH;s+=`<circle cx="${x}" cy="${y}" r="${3+rnd(i+2)*5}" fill="#c8ffd8" opacity=".8"/>`;}return s;}
function brach(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})">${larva(0,0,1,t)}${[-40,0,40].map(dx=>`<path d="M${dx},-70 L${dx*1.3},-120" stroke="#3a7ab0" stroke-width="12" stroke-linecap="round"/><circle cx="${dx*1.3}" cy="-124" r="10" fill="#ff9fb3"/>`).join('')}</g>`;}
// 0-12 larva
function dLarva(t){let s=seaL(t,{noFloor:t<ST[17]})+plank(t,t>=ST[11]?60:20);
  if(t<ST[6]){const n=t<ST[4]?30:120;for(let i=0;i<n;i++){const x=rnd(i)*VW+Math.sin(t+i)*20,y=200+rnd(i+4)*800+Math.cos(t*0.7+i)*20;s+=`<circle cx="${x}" cy="${y}" r="7" fill="#ffd9b0" stroke="#c98a4a" stroke-width="2"/>`;}
    if(t<ST[1])s+=SF(960,560,1.3,{t,spin:1})+bigText('DENİZYILDIZI',960,230,140,t,0.5,{col:'#ffd23f',until:E(0)+0.3})+bigText('kolları olan deniz kâşifi',960,330,56,t,1.1,{col:'#fff',until:E(0)+0.3});
    else s+=pillSeq(t,[[1,'BAŞLANGIÇ: SUDA BİR YUMURTA'],[2,'YUMURTALAR SUYA BIRAKILIR'],[3,'YUVA YOK • DENİZ BEŞİĞİN',null,{bg:'#7ee0ff'}],[4,'MİLYONLARCA YUMURTA!',null,{bg:'#ff9fb3'}],[5,'ÇOK YUMURTA = BAZILARI YAŞAR']]);return s;}
  const sc=t<ST[8]?1.6:2.4;s+=larva(960+Math.sin(t)*80,560+Math.cos(t*0.8)*40,sc,t);
  if(t>=ST[13]&&t<ST[14]){const k=ph(t,ST[13],E(13));s+=`<ellipse cx="${lerp(-300,2200,k)}" cy="300" rx="260" ry="90" fill="#0a2a4a" opacity=".5"/>`;}
  s+=pillSeq(t,[[6,'1 GÜNLÜK: MİNİK BİR TOP'],[7,'HİÇ YILDIZA BENZEMİYOR!',null,{bg:'#fff'}],[8,'LARVA = BEBEK HAYVAN'],[9,'ADI: BİPİNNARYA',Wf(9,'bipin')],[10,'MİNİK KILLAR: YÜZ VE YE',null,{bg:'#b8f08a'}],[11,'PLANKTON YİYORSUN'],[12,'MİLYONLARCA MİNİK CANLI',null,{bg:'#7ee0ff'}],[13,'BİR GÖLGE! KAÇ!',null,{bg:'#ff7a59',col:'#fff'}]]);return s;}
// 14-24 yerleşme ve dönüşüm
function dSettle(t){let s=seaL(t)+plank(t,20);s+=chapter('DÖNÜŞÜM',t,ST[19],'#ffd23f');
  if(t<ST[19]){const y=t<ST[17]?500:lerp(500,860,ph(t,ST[17],E(18)));s+=brach(960,y,1.4,t);s+=pillSeq(t,[[14,'3 HAFTALIK: 3 YENİ KOL'],[15,'BRAKİYOLARYA • YAPIŞKAN UÇLAR',Wf(15,'brak')],[16,'DİBE İN, TUTUN!',null,{bg:'#b8f08a'}],[17,'NEREYE KONSAM?'],[18,'KAYAYA YAPIŞ',null,{bg:'#fff'}]]);return s;}
  const k=EZ(ph(t,ST[19],E(22)));s+=`<g opacity="${1-k}">${brach(960,780,1.2,t)}</g>`+`<g opacity="${k}">${SF(960,820,0.25+0.45*k,{t,face:k>0.6?1:0})}</g>`;
  if(t>=ST[23])s+=tubeFeet(960,980,0.5,t);if(t>=ST[24])s+=`<circle cx="1500" cy="500" r="140" fill="none" stroke="#fff" stroke-width="6"/>`+lbl('~1 mm',1500,520,56);
  s+=pillSeq(t,[[19,'ŞAŞIRTICI DEĞİŞİM!'],[20,'ESKİ KOLLAR GİDER, YILDIZ GELİR',null,{bg:'#fff'}],[21,'YENİ AĞIZ, YENİ MİDE'],[22,'SAĞ-SOL → 5 KOL!',null,{bg:'#b8f08a'}],[23,'TÜP AYAKLAR ÇIKIYOR'],[24,'1 MİLİMETRE KADAR!',null,{bg:'#7ee0ff'}]]);return s;}
// 25-40 vücut
function dBody(t){let s=seaL(t);s+=chapter('YENİ VÜCUDUN',t,ST[25],'#ff8a3a');
  if(t<ST[32]){const zoom=t>=ST[27]&&t<ST[29];s+=SF(960,600,zoom?1.5:1.7,{t,eyespots:t>=ST[26]});if(t>=ST[29]&&t<ST[32])s+=`<circle cx="960" cy="600" r="${90+Math.sin(t*3)*6}" fill="none" stroke="#ffd23f" stroke-width="10"/>`+Array.from({length:5},(_,i)=>{const a=-Math.PI/2+i*2*Math.PI/5;return `<path d="M${960+Math.cos(a)*90},${600+Math.sin(a)*90} L${960+Math.cos(a)*300},${600+Math.sin(a)*300}" stroke="#ffd23f" stroke-width="7" stroke-dasharray="14 10"/>`;}).join('');
    if(t>=ST[29]&&t<ST[30])s+=`<g transform="translate(1550,450)"><ellipse rx="110" ry="80" fill="#ff9fb3" stroke="${K}" stroke-width="6"/></g>`+xmL(1550,450,t,Wf(29,'yok'));
    s+=pillSeq(t,[[25,'GÖZLERİNDEN BAŞLAYALIM'],[26,'KOL UÇLARINDA GÖZ LEKESİ!',null,{bg:'#ff7a59',col:'#fff'}],[27,'80-200 MİNİK GÖZ',null,{bg:'#fff'}],[28,'IŞIK VE KARANLIK'],[29,'BEYİN YOK!',Wf(29,'beyni'),{bg:'#ff7a59',col:'#fff'}],[30,'SİNİR HALKASI + KOLLARA SİNİR'],[31,'BİLİM İNSANLARI HÂLÂ ARAŞTIRIYOR',null,{bg:'#fff'}]]);return s;}
  if(t<ST[36]){s=`<rect width="${VW}" height="${VH}" fill="#0e4a7a"/>`;s+=SF(960,580,2.2,{t,face:0,col:'#ff8a3a'});const k=(t*0.4)%1;for(let i=0;i<5;i++){const a=-Math.PI/2+i*2*Math.PI/5;s+=`<circle cx="${960+Math.cos(a)*400*k}" cy="${580+Math.sin(a)*400*k}" r="18" fill="#7ee0ff" stroke="#fff" stroke-width="4"/>`;}
    s+=pillSeq(t,[[32,'KAN YOK!',null,{bg:'#ff7a59',col:'#fff'}],[33,'KAN YERİNE DENİZ SUYU',null,{bg:'#7ee0ff'}],[34,'SU DAMAR SİSTEMİ'],[35,'SU DOLAR → AYAK UZAR']]);return s;}
  if(t<ST[39]){s=`<rect width="${VW}" height="${VH}" fill="#2e8fd0"/>`+tubeFeet(960,520,1.6,t);if(t>=ST[37])s+=lbl('AYÇİÇEĞİ DENİZYILDIZI: ~15.000 AYAK!',960,900,56);s+=pillSeq(t,[[36,'YÜZLERCE TÜP AYAK • VANTUZ UÇ'],[37,'DEV TÜR: 15 BİN AYAK!',null,{bg:'#ff9fb3'}],[38,'DALGA DALGA YÜRÜYÜŞ']]);return s;}
  s+=SF(700,700,0.9,{t})+`<g transform="translate(1350,600)"><ellipse rx="170" ry="80" fill="#7ab0e0" stroke="${K}" stroke-width="7"/><path d="M160,0 l90,-60 l0,120Z" fill="#7ab0e0" stroke="${K}" stroke-width="7"/><circle cx="-100" cy="-14" r="12" fill="#111"/></g>`+xmL(1350,600,t,ST[39]+0.6,0.8);if(t>=ST[40])s+=urchin(500,980,0.6)+lbl('AKRABA',500,860,44);
  s+=pillSeq(t,[[39,'BALIK DEĞİLSİN!',null,{bg:'#ff7a59',col:'#fff'}],[40,'AKRABAN: DENİZ KESTANESİ',null,{bg:'#b8f08a'}]]);return s;}
function xmL(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
// 41-53 gelgit günü, midye
function dDay(t){const ph_=t<ST[44]?0:t<ST[45]?1:t<ST[46]?2:t<ST[47]?3:4;let s=tidepoolL(t,{dusk:ph_>=3,low:ph_>=3?0:1});s+=chapter('BİR GÜN',t,ST[41],'#ffd23f');
  if(t<ST[47]){s+=SF(ph_==1?1400:960,ph_==1?960:900,0.7,{t});if(t>=ST[43])s+=crab(560,960,0.5,t)+mussel(1200,1010,0.5)+mussel(1280,1030,0.45);if(ph_==2)s+=gull(lerp(200,1700,(t*0.1)%1),300,0.8,t)+gull(lerp(1700,200,(t*0.13)%1),220,0.6,t);
    s+=pillSeq(t,[[41,'1 YAŞINDA • ŞAFAK'],[42,'GELGİT: DENİZ GELİR, GİDER',null,{bg:'#7ee0ff'}],[43,'KOMŞULAR: YENGEÇ, MİDYE'],[44,'SICAK! KAYA ÇATLAĞINA SAKLAN',null,{bg:'#ff7a59',col:'#fff'}],[45,'MARTILAR! TUTUN!'],[46,'DENİZ GERİ GELDİ: GÜRÜL GÜRÜL',null,{bg:'#7ee0ff'}]]);return s;}
  s=seaL(t,{deep:1});const open=t<ST[49]?0:EZ(ph(t,ST[49],E(49)))*0.5;s+=mussel(960,700,2.2,open);s+=SF(960,560,1.1,{t,face:t<ST[50]?1:0,mouth:t>=ST[52]});
  if(t>=ST[50]&&t<ST[52])s+=`<path d="M960,600 Q900,680 820,700" stroke="#ffb0c0" stroke-width="40" fill="none" stroke-linecap="round" opacity=".9"/>`;if(t>=ST[52]&&t<ST[53])s+=bigText('POP!',1350,400,100,t,Wf(52,'Pop'),{col:'#ffd23f'});
  s+=pillSeq(t,[[47,'AV VAKTİ: MİDYE!'],[48,'SAR, YAPIŞ, ÇEK!'],[49,'KÜÇÜK BİR YARIK AÇILDI',null,{bg:'#fff'}],[50,'MİDENİ DIŞARI ÇIKAR!',null,{bg:'#ff9fb3'}],[51,'MİDYENİN İÇİNDE SİNDİR'],[52,'MİDE GERİ: POP!'],[53,'DİŞLE DEĞİL, MİDEYLE YEMEK',null,{bg:'#b8f08a'}]]);return s;}
// 54-62 gece, kol yenileme, yaşam
function dLife(t){let s=seaL(t,{deep:t<ST[59]});s+=chapter(t<ST[59]?'GECE':'BÜYÜYORSUN',t,t<ST[59]?ST[54]:ST[59],'#c9a0ff');
  if(t<ST[59]){const reg=t<ST[56]?1:cl((t-ST[56])/(E(58)-ST[56]));const lost=t>=ST[55]+1.5;s+=SF(960,800,1,{t,miss:lost?2:-1,regrow:lost?reg*0.9:1});if(t>=ST[55]&&t<ST[56]+1)s+=crab(1300,900,0.8,t);if(t>=ST[57]&&t<ST[58])s+=SF(1500,500,0.5,{t,miss:0,regrow:0.5,col:'#c04a8a',dark:'#902a6a'})+lbl('TEK KOLDAN YENİ YILDIZ',1500,330,44);
    s+=pillSeq(t,[[54,'GECE: KARANLIK VE SESSİZ'],[55,'YENGEÇ! BİR KOL GİTTİ',null,{bg:'#ff7a59',col:'#fff'}],[56,'KOL YENİDEN BÜYÜR!',null,{bg:'#b8f08a'}],[57,'BAZI TÜRLERDE: KOLDAN VÜCUT!'],[58,'YOLUNA DEVAM!']]);return s;}
  s+=SF(960,780,lerp(0.7,1.2,ph(t,ST[59],E(61))),{t});if(t>=ST[61])for(let i=0;i<40;i++)s+=`<circle cx="${960+Math.cos(i)*rnd(i)*500}" cy="${500-((t-ST[61])*60+rnd(i)*300)%500}" r="6" fill="#ffd9b0"/>`;
  s+=pillSeq(t,[[59,'HER YIL BİRAZ DAHA BÜYÜK'],[60,'BİRKAÇ YILDA YETİŞKİN'],[61,'SEN DE YUMURTA BIRAKIRSIN',null,{bg:'#ff9fb3'}],[62,'10 YIL • BİR TÜR 34 YIL!',null,{bg:'#fff'}]]);return s;}
// 63-70 dünya, Türkiye
function dWorld(t){let s=seaL(t,{deep:t<ST[65]&&t>=ST[64]});s+=chapter('DÜNYA VE TÜRKİYE',t,ST[63],'#7ee0ff');
  if(t<ST[65]){const C=['#ff8a3a','#c04a8a','#ffd23f','#7a5ad0','#e04a4a','#4aa0e0'];for(let i=0;i<6;i++)s+=SF(250+i*290,800+(i%2)*80,0.45+rnd(i)*0.2,{t:t+i,col:C[i],dark:'#00000033',arms:i==3?7:5});s+=pillSeq(t,[[63,'~2.000 TÜR • HEP TUZLU SU'],[64,'KIYIDAN 6.000 METRE DERİNE!',null,{bg:'#7ee0ff'}]]);return s;}
  if(t<ST[67]){s+=`<g transform="translate(960,700)">${starfish(0,0,1.4,{t,col:'#c9a06a',dark:'#8a6a3a'})}</g>`;s+=lbl('DİKENLİ DENİZYILDIZI',960,1000,52);s+=pillSeq(t,[[65,'TÜRKİYE: DİKENLİ DENİZYILDIZI',null,{bg:'#ff7a59',col:'#fff'}],[66,'70 SANTİME KADAR!']]);return s;}
  for(let i=0;i<5;i++)s+=SF(300+i*330,820+(i%2)*60,0.55,{t:t+i,col:'#ff6a3a',dark:'#c04a2a'});for(let i=0;i<10;i++)s+=mussel(260+i*160,1010,0.4);if(t>=ST[68]&&t<ST[69])s+=`<g transform="translate(1500,260)"><path d="M-250,0 L250,0 L200,90 L-200,90Z" fill="#555" stroke="${K}" stroke-width="7"/><rect x="-80" y="-80" width="160" height="80" fill="#eee" stroke="${K}" stroke-width="6"/></g>`;
  s+=pillSeq(t,[[67,'ATLANTİK DENİZYILDIZI: 1993 MARMARA'],[68,'GEMİLERLE GELMİŞ OLABİLİR',null,{bg:'#fff'}],[69,'ÇOK MİDYE YİYOR!',null,{bg:'#ff7a59',col:'#fff'}],[70,'DALGIÇLAR YARDIMDA',null,{bg:'#b8f08a'}]]);return s;}
// 71-75 özet
function dEnd(t){let s=seaL(t);
  if(t<ST[74]){s+=SF(1500,820,0.8,{t});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[71],{col:'#fff'});
    [['YÜZEN LARVA',Wf(72,'larva')],['YILDIZA DÖNÜŞÜM',Wf(72,'yıldıza')],['BEYİN YOK',Wf(72,'Beynin')],['TÜP AYAKLAR',Wf(73,'tüp')],['MİDEYLE YEMEK',Wf(73,'midenle')],['KOL YENİLEME',Wf(73,'kolunu')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*140,t,tt,{bg:['#cfeeff','#ffd23f','#fff','#ffc49a','#ff9fb3','#b8f08a'][i],size:40}));return s;}
  if(t<ST[75]){s=tidepoolL(t)+SF(960,880,0.8,{t});s+=pill('DOKUNMADAN, UZAKTAN BAK',960,250,t,ST[74]+0.2,{bg:'#b8f08a',size:46})+pill('SUDA BIRAK',960,380,t,ST[74]+1.5,{bg:'#7ee0ff',size:46});s+=chapter('NE YAPABİLİRİZ?',t,ST[74],'#b8f08a');return s;}
  s+=SF(960,700,1.4,{t,spin:1,mouth:1})+conf(t)+bigText('DENİZYILDIZI!',960,200,140,t,ST[75]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,dLarva],[ST[14]-0.3,dSettle],[ST[25]-0.3,dBody],[ST[41]-0.3,dDay],[ST[54]-0.3,dLife],[ST[63]-0.3,dWorld],[ST[71]-0.3,dEnd]],'DENİZYILDIZI');
