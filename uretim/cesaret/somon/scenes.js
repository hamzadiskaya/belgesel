setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
const SA=(x,y,s,o={})=>salmon(x,y+Math.sin((o.t||0)*1.3)*10,s,o);
function school(t,n,y,st,sc=0.25,dir=1){let s='';for(let i=0;i<n;i++){const x=((t*120+i*150+rnd(i)*80)%2300)-200;s+=SA(dir>0?x:VW-x,y+(rnd(i+3)-0.5)*240,sc,{t:t+i,stage:st,flip:dir<0});}return s;}
// 0-13 yumurta, kış
function mEgg(t){let s=riverL(t,{under:t>=ST[4]||t<ST[2],autumn:t<ST[4]});
  if(t<ST[2]){s+=salmonEgg(960,560,6)+bigText('SOMON',960,230,170,t,0.5,{col:'#ffd23f',until:E(0)+0.3})+(t<ST[1]?bigText('nehirden okyanusa ve geri',960,330,56,t,1.1,{col:'#fff',until:E(0)+0.3}):pill('ÖNCE TURUNCU BİR YUMURTA',960,170,t,ST[1]+0.2,{bg:'#ff9a3a',size:48}));return s;}
  if(t<ST[4]){s+=SA(700,820,0.6,{t,stage:'red'})+SA(1250,840,0.55,{t:t+1,stage:'red',flip:1});s+=pillSeq(t,[[2,'ALASKA • DAĞLAR, ORMANLAR'],[3,'SONBAHAR: ANNE NEHRE DÖNDÜ',null,{bg:'#ff9a3a'}]]);return s;}
  if(t<ST[10]){if(t<ST[6])s+=SA(960,780,0.8,{t,stage:'red',fast:1});s+=`<ellipse cx="960" cy="960" rx="260" ry="70" fill="#5a5048"/>`;if(t>=ST[5])for(let i=0;i<24;i++)s+=salmonEgg(820+(i%8)*40,940+Math.floor(i/8)*26,0.8);if(t>=ST[7])s+=`<rect width="${VW}" height="${VH}" fill="#cfe8ff" opacity=".25"/>`;if(t>=ST[9]&&t<ST[10])s+=`<ellipse cx="${lerp(2200,-300,ph(t,ST[9],E(9)))}" cy="500" rx="300" ry="80" fill="#0a2a3a" opacity=".5"/>`;if(t>=ST[8])s+=salmonEgg(1400,560,4);
    s+=pillSeq(t,[[4,'ÇIRP ÇIRP: ÇUKUR KAZ'],[5,'ÇAKIL YUVA',null,{bg:'#fff'}],[6,'ÇAKIL: SU GEÇER, HAVA GELİR',null,{bg:'#7ee0ff'}],[7,'KIŞ: BUZ GİBİ SU'],[8,'YUMURTADA GÖZLER BELİRDİ'],[9,'BİR GÖLGE! SAKİN KAL',null,{bg:'#ff7a59',col:'#fff'}]]);return s;}
  s+=`<ellipse cx="960" cy="960" rx="260" ry="70" fill="#5a5048"/>`+SA(960,600,2.6,{t,stage:'fry',sac:1});if(t<ST[11])s+=bigText('ÇAT!',1400,400,90,t,Wf(10,'çat'),{col:'#ffd23f'});
  s+=pillSeq(t,[[10,'KIŞIN ORTASI: ÇAT!',null,{bg:'#ffd23f'}],[11,'NARİN, YARI SAYDAM, KOCA GÖZ'],[12,'YUMURTALI BEBEK: TURUNCU KESE',null,{bg:'#ff9a3a'}],[13,'KESE = YEMEK ÇANTAN!']]);return s;}
// 14-24 yavru, göl
function mFry(t){let s=riverL(t,{under:t<ST[19]});s+=chapter('YAVRU SOMON',t,ST[14],'#b8f08a');
  if(t<ST[19]){s+=SA(960,560,2.4,{t,stage:'fry'});if(t>=ST[17])s+=`<g transform="translate(1550,350)">${salmon(0,0,0.8,{t,stage:'parr'})}</g>`;s+=pillSeq(t,[[14,'BAHAR: BUZLAR ÇÖZÜLDÜ'],[15,'İLK KEZ GÜN IŞIĞI!',null,{bg:'#ffd23f'}],[16,'KESE BİTTİ: KENDİN AVLAN'],[17,'TEHLİKE: ALABALIK, BALIKÇIL',null,{bg:'#ff7a59',col:'#fff'}],[18,'YUMURTALARIN ÇOK AZI BÜYÜR',null,{bg:'#fff'}]]);return s;}
  const n=t>=ST[24];const day=t>=ST[22]&&t<ST[23];s=riverL(t,{under:1,night:n});if(n){s+=`<rect width="${VW}" height="380" fill="#0a1a30"/>`;for(let i=0;i<5;i++)s+=`<path d="M${i*400-100},${150+Math.sin(t+i)*30} Q${i*400+100},${60+Math.sin(t*1.3+i)*40} ${i*400+300},${160}" stroke="#7cffb0" stroke-width="40" fill="none" opacity=".4"/>`;}
  s+=SA(960,day?850:540,1.4,{t,stage:'parr'});if(t>=ST[23]&&t<ST[24])for(let i=0;i<20;i++)s+=`<circle cx="${700+rnd(i)*600}" cy="${400+rnd(i+2)*300}" r="6" fill="#c8ffd8"/>`;
  s+=pillSeq(t,[[19,'AKINTI: GÖLE!',null,{bg:'#7ee0ff'}],[20,'LEKELER: OTLARDA SAKLAN'],[21,'GÖLDE BİR GÜN: ŞAFAK'],[22,'GÜNDÜZ DERİNE İN',null,{bg:'#fff'}],[23,'AKŞAM: PLANKTON ZİYAFETİ'],[24,'KUZEY IŞIKLARI!',null,{bg:'#b8f08a'}]]);return s;}
// 25-36 gümüş genç, okyanus
function mSmolt(t){let s;if(t<ST[30]){s=riverL(t,{under:1});s+=chapter('GÜMÜŞ GENÇ',t,ST[25],'#e8eef4');const k=EZ(ph(t,ST[26],E(26)));s+=`<g opacity="${1-k}">${SA(960,560,1.6,{t,stage:'parr'})}</g><g opacity="${k}">${SA(960,560,1.6,{t,stage:'smolt'})}</g>`;if(t>=ST[29])s+=school(t,10,560,'smolt',0.3);
    s+=pillSeq(t,[[25,'1 YAŞ: GÜNLER UZUYOR'],[26,'LEKELER SİLİNİYOR, GÜMÜŞ OL',null,{bg:'#e8eef4'}],[27,'GÜMÜŞ GENÇ: DENİZE HAZIR'],[28,'SOLUNGAÇ TUZA ALIŞIYOR',null,{bg:'#7ee0ff'}],[29,'GECE: SÜRÜ YOLA ÇIKTI!']]);return s;}
  s=oceanL(t);s+=chapter('OKYANUS',t,ST[30],'#7ee0ff');
  if(t<ST[33]){s+=SA(960,560,1.6,{t,stage:'smolt'});if(t>=ST[31]){for(let i=0;i<6;i++){const r=(t*90+i*40)%260;s+=`<circle cx="1300" cy="480" r="${r}" fill="none" stroke="#ffd23f" stroke-width="5" opacity="${1-r/260}"/>`;}s+=lbl('NEHRİN KOKUSU',1400,300,52,'#ffd23f');}
    s+=pillSeq(t,[[30,'OKYANUS! TUZLU, KOCAMAN',null,{bg:'#7ee0ff'}],[31,'NEHRİN KOKUSUNU EZBERLE!',null,{bg:'#ffd23f'}],[32,'GERİ DÖNÜŞ HARİTAN']]);return s;}
  s+=school(t,12,540,'adult',0.35);if(t>=ST[35]&&t<ST[36])for(let i=0;i<20;i++)s+=`<circle cx="${rnd(i)*VW}" cy="${rnd(i+3)*VH}" r="9" fill="#ff8a6a"/>`;if(t>=ST[36])s+=orca(lerp(-400,2300,ph(t,ST[36],E(36))),300,0.5,{t})+seal(400,900,0.8,t);
  s+=pillSeq(t,[[33,'AÇIK DENİZ: 10-15 SANTİM'],[34,'BOL YEMEK: HIZLA BÜYÜ',null,{bg:'#b8f08a'}],[35,'KABUKLULAR: ETİN KIRMIZI',null,{bg:'#ff9fb3'}],[36,'FOK, ORKA: TEHLİKE!',null,{bg:'#ff7a59',col:'#fff'}]]);return s;}
// 37-47 dönüş
function mReturn(t){let s;if(t<ST[44]){s=oceanL(t);s+=chapter('EVE DÖNÜŞ',t,ST[39],'#ffd23f');if(t<ST[39])s+=school(t,10,540,'adult',0.45);else s+=school(t,14,540,'adult',0.45,-1);
    if(t>=ST[40]&&t<ST[41]){for(let i=0;i<6;i++)s+=`<path d="M0,${200+i*130} Q960,${100+i*130+Math.sin(t+i)*30} 1920,${200+i*130}" stroke="#ffd23f" stroke-width="4" fill="none" opacity=".4"/>`;}if(t>=ST[41])for(let i=0;i<6;i++){const r=(t*90+i*40)%260;s+=`<circle cx="200" cy="480" r="${r}" fill="none" stroke="#ffd23f" stroke-width="5" opacity="${1-r/260}"/>`;}if(t>=ST[43])s+=xm(1500,300,t,ST[43]+0.3,0.6)+xm(1700,450,t,ST[43]+1.2,0.6);
    s+=pillSeq(t,[[37,'2 YAŞ: ÇOK UZAKLARDA'],[38,'3 YAŞ: GÜÇLÜ VE BÜYÜK'],[39,'HEPSİ BİRDEN: GERİ DÖN!',null,{bg:'#ffd23f'}],[40,'DÜNYANIN MIKNATISI MI?',null,{bg:'#fff'}],[41,'BURNUN: NEHRİN KOKUSU',null,{bg:'#b8f08a'}],[42,'HER NEHİR FARKLI KOKAR'],[43,'BU DEĞİL... BU DA DEĞİL!']]);return s;}
  s=riverL(t,{under:1});s+=chapter('NEHİRDE',t,ST[44],'#e0302a');const k=EZ(ph(t,ST[45],E(46)));s+=`<g opacity="${1-k}">${SA(960,560,1.3,{t,stage:'adult'})}</g><g opacity="${k}">${SA(960,560,1.3,{t,stage:'red'})}</g>`;if(t>=ST[47])s+=xm(1500,380,t,ST[47]+0.3,0.6);
  s+=pillSeq(t,[[44,'4 YAŞ: NEHİRE GİR'],[45,'GÜMÜŞ GİTTİ: KIRMIZI GÖVDE, YEŞİL BAŞ',null,{bg:'#e0302a',col:'#fff',size:42}],[46,'BABA: KANCA ÇENE, KAMBUR'],[47,'ARTIK YEMEK YOK!',null,{bg:'#fff'}]]);return s;}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
// 48-55 şelale, ayı, kartal
function mFalls(t){let s=riverL(t,{autumn:1});s+=waterfall(1200,760,1.4,t);s+=chapter('ŞELALE',t,ST[48],'#7ee0ff');
  const jump=t>=ST[50]&&t<ST[52];const u=jump?((t-ST[50])*0.6)%1:0;const jx=lerp(700,1250,u),jy=760-Math.sin(u*Math.PI)*420;
  if(jump)s+=SA(jx,jy,0.5,{t,stage:'red',rot:-30+u*60});else s+=SA(800,820,0.5,{t,stage:'red'})+SA(600,860,0.45,{t:t+1,stage:'red'});
  if(t>=ST[52]&&t<ST[55])s+=bear(1250,320,0.55,t,{mouth:Math.sin(t*2)>0,flip:1});if(t>=ST[54])s+=eagleSil(lerp(-200,2100,(t*0.08)%1),150,0.6,t);
  if(t>=ST[55])s+=school(t,10,860,'red',0.3);
  s+=pillSeq(t,[[48,'AKINTIYA KARŞI!'],[49,'ŞELALE! KAYGAN KAYALAR',null,{bg:'#7ee0ff'}],[50,'HOP! HAVAYA',null,{bg:'#ffd23f'}],[51,'DÜŞ, YENİDEN DENE!'],[52,'AYILAR BEKLİYOR',null,{bg:'#ff7a59',col:'#fff'}],[53,'AĞZI AÇIK AYI!'],[54,'AK BAŞLI KARTALLAR'],[55,'ÇOĞU YOLUNA DEVAM EDER',null,{bg:'#b8f08a'}]]);return s;}
// 56-63 yumurtlama, orman
function mSpawn(t){let s;if(t<ST[60]){s=riverL(t,{under:1});s+=chapter('ÇOCUKLUK DERESİ',t,ST[56],'#ff9a3a');s+=`<ellipse cx="960" cy="960" rx="260" ry="70" fill="#5a5048"/>`;s+=SA(900,760,0.9,{t,stage:'red',fast:t<ST[58]});if(t>=ST[57])s+=SA(1300,700,0.8,{t:t+1,stage:'red',flip:1});if(t>=ST[58])for(let i=0;i<24;i++)s+=salmonEgg(820+(i%8)*40,940+Math.floor(i/8)*26,0.8);if(t>=ST[59])s+=`<rect width="${VW}" height="${VH}" fill="#ffd23f" opacity=".15"/>`;
    s+=pillSeq(t,[[56,'ÇAKILLI DERE: EVİNE DÖNDÜN!',null,{bg:'#ff9a3a'}],[57,'ŞİMDİ SEN BİR ANNESİN'],[58,'BİRKAÇ BİN YUMURTA',null,{bg:'#ff9fb3'}],[59,'ÇOK YORGUN... DİNLEN']]);return s;}
  s=riverL(t,{autumn:1});s+=chapter('ORMANA HEDİYE',t,ST[60],'#b8f08a');for(let i=0;i<5;i++){const x=200+i*380;s+=`<rect x="${x-20}" y="360" width="40" height="260" fill="#6a4a2a"/><circle cx="${x}" cy="330" r="${130+(t>=ST[62]?Math.min(30,(t-ST[62])*8):0)}" fill="#3a8a3a" stroke="${K}" stroke-width="6"/>`;}if(t<ST[62])s+=bear(1500,800,0.5,t,{flip:1});for(let i=0;i<8;i++){const u=((t*0.3+i/8)%1);s+=`<circle cx="${lerp(960,200+(i%5)*380,u)}" cy="${lerp(900,400,u)}" r="10" fill="#ffd23f" opacity="${t>=ST[62]?1-u:0}"/>`;}
  s+=pillSeq(t,[[60,'BÖCEKLER, KUŞLAR, AYILAR BESLENİR'],[61,'AYILAR ARTIĞI ORMANA BIRAKIR'],[62,'AĞAÇLAR DA BESLENİR!',null,{bg:'#b8f08a'}],[63,'OKYANUSTAN ORMANA BESİN',null,{bg:'#ffd23f'}]]);return s;}
// 64-69 kış, türler, Türkiye, insanlar
function mWorld(t){let s=riverL(t,{under:t<ST[65]});
  if(t<ST[65]){s+=`<ellipse cx="960" cy="960" rx="260" ry="70" fill="#5a5048"/>`;for(let i=0;i<24;i++)s+=salmonEgg(820+(i%8)*40,940+Math.floor(i/8)*26,0.8);s+=`<rect width="${VW}" height="${VH}" fill="#cfe8ff" opacity=".25"/>`;s+=pill('ÇAKILDA YENİ YUMURTALAR UYUYOR',960,170,t,ST[64]+0.2,{bg:'#fff',size:46});return s;}
  if(t<ST[68]){s+=chapter(t<ST[66]?'FARKLI SOMONLAR':'TÜRKİYE',t,t<ST[66]?ST[65]:ST[66],'#ff7a59');if(t<ST[66])s+=SA(960,820,0.7,{t,stage:'adult'});else s+=SA(960,820,0.7,{t,stage:'parr'})+lbl('KARADENİZ ALABALIĞI',960,620,56);s+=pillSeq(t,[[65,'ATLANTİK SOMONU: TEKRAR DÖNEBİLİR'],[66,'KARADENİZ ALABALIĞI: AKRABAN!',null,{bg:'#ff7a59',col:'#fff'}],[67,'DENİZDE BÜYÜR, DEREYE DÖNER']]);return s;}
  s+=`<rect x="1200" y="420" width="140" height="320" fill="#9aa0a8" stroke="${K}" stroke-width="7"/>`;if(t>=ST[69])for(let i=0;i<6;i++)s+=`<rect x="${1000+i*40}" y="${700-i*50}" width="60" height="30" fill="#c9b8a0" stroke="${K}" stroke-width="4"/>`+SA(1050+((t*60)%200),640,0.25,{t,stage:'red'});s+=chapter('İNSANLAR',t,ST[68],'#fff');
  s+=pillSeq(t,[[68,'BARAJLAR, KİRLİLİK: ZOR!',null,{bg:'#ff7a59',col:'#fff'}],[69,'BALIK MERDİVENLERİ: YARDIM!',null,{bg:'#b8f08a'}]]);return s;}
// 70-74 özet
function mEnd(t){let s=riverL(t,{under:1});
  if(t<ST[72]){s+=SA(1450,820,0.5,{t,stage:'red'});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[70],{col:'#fff'});
    [['YUMURTALI BEBEK',Wf(70,'yumurtalı')],['YAVRU SOMON',Wf(70,'yavru')],['GÜMÜŞ GENÇ',Wf(70,'gümüş')],['OKYANUS',Wf(70,'okyanus')],['ŞELALEDEN ATLA',Wf(71,'Şelale')],['ORMANI BESLE',Wf(71,'orman')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*140,t,tt,{bg:['#ff9a3a','#c8b890','#e8eef4','#7ee0ff','#ffd23f','#b8f08a'][i],size:40}));return s;}
  if(t<ST[74]){s=`<rect width="${VW}" height="${VH}" fill="#d8dce0"/><rect x="760" y="560" width="400" height="200" rx="20" fill="#555" stroke="${K}" stroke-width="8"/>${Array.from({length:6},(_,i)=>`<rect x="${790+i*60}" y="590" width="30" height="140" rx="8" fill="#222"/>`).join('')}`+xm(960,660,t,ST[72]+0.6,1);s+=pill('YAĞMUR GİDERİNE ÇÖP ATMA!',960,250,t,ST[72]+0.2,{bg:'#ff7a59',col:'#fff',size:46})+(t>=ST[73]?pill('TEMİZ SU = MUTLU SOMON',960,400,t,ST[73]+0.2,{bg:'#b8f08a',size:46}):'');return s;}
  s+=school(t,8,600,'red',0.35)+SA(960,560,1.2,{t,stage:'adult'})+conf(t)+bigText('SOMON!',960,200,170,t,ST[74]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,mEgg],[ST[14]-0.3,mFry],[ST[25]-0.3,mSmolt],[ST[37]-0.3,mReturn],[ST[48]-0.3,mFalls],[ST[56]-0.3,mSpawn],[ST[64]-0.3,mWorld],[ST[70]-0.3,mEnd]],'SOMON');
