setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
const H=(x,y,s,o={})=>hummer(x,y+Math.sin((o.t||0)*3)*8,s,o);
function branchNest(t,o={}){let s=gardenL(t,{noFlowers:1,night:o.night});s+=`<path d="M0,600 Q700,560 1400,640" stroke="#6a4a2a" stroke-width="40" fill="none" stroke-linecap="round"/>`+tinyNest(960,600,2.6);return s;}
function nestEggs(n,crack){let s='';for(let i=0;i<n;i++)s+=`<ellipse cx="${910+i*100}" cy="560" rx="34" ry="44" fill="#fff" stroke="${K}" stroke-width="4"/>`;if(crack)s+=`<path d="M895,556 l12,10 l12,-10 l12,10" stroke="${K}" stroke-width="3" fill="none"/>`;return s;}
function babies(t,n,dark){let s='';for(let i=0;i<n;i++)s+=hummer(880+i*170,560-Math.abs(Math.sin(t*3+i))*10,0.85,{t,chick:1,perch:1,flip:i});return s;}
// 0-10 yuva
function hNest(t){let s=branchNest(t);
  if(t<ST[4]){s+=nestEggs(1);s+=`<g transform="translate(900,700)">${lbl('🫘',0,0,1)}</g>`;if(t<ST[1])s+=bigText('SİNEK KUŞU',960,230,150,t,0.5,{col:'#ffd23f',until:E(0)+0.3})+bigText('havada duran minik kâşif',960,330,56,t,1.1,{col:'#fff',until:E(0)+0.3});else s+=pillSeq(t,[[1,'FASULYE KADAR YUMURTA!',null,{bg:'#fff'}],[2,'KUZEY AMERİKA • YAZ BAŞI'],[3,'CEVİZ KABUĞU KADAR YUVA',null,{bg:'#b8f08a'}]]);return s;}
  if(t<ST[8]){s+=H(lerp(1600,1200,ph(t,ST[4],E(4))),380,1.4,{t,female:1});for(let i=0;i<6;i++)s+=`<path d="M${1100+i*20},${300+i*10} l40,40" stroke="#fff" stroke-width="2" opacity=".8"/>`;s+=pillSeq(t,[[4,'YUVAYI ANNE YAPTI, TEK BAŞINA'],[5,'ÖRÜMCEK AĞI: YAPIŞKAN, SAĞLAM',null,{bg:'#fff'}],[6,'YOSUN VE LİKEN: GİZLENME',null,{bg:'#b8f08a'}],[7,'LASTİK GİBİ ESNER!']]);return s;}
  s+=nestEggs(2,t>=ST[10]);s+=H(960,500,1.4,{t,perch:1,female:1});s+=pillSeq(t,[[8,'İKİ YUMURTA'],[9,'ANNE SAATLERCE OTURUR',null,{bg:'#fff'}],[10,'~2 HAFTA: TIK TIK!',null,{bg:'#ffd23f'}]]);return s;}
// 11-19 yavru
function hBaby(t){let s=branchNest(t);s+=chapter('YAVRU',t,ST[11],'#ff9fb3');s+=babies(t,2);if(t>=ST[13]&&t<ST[17]||t>=ST[19])s+=H(1300,400,1.5,{t,female:1,rot:20});
  s+=pillSeq(t,[[11,'1 GÜNLÜK: TÜYSÜZ, GÖZLER KAPALI'],[12,'ANNENİN SICAKLIĞI LAZIM',null,{bg:'#fff'}],[13,'AĞZINI KOCAMAN AÇ!'],[14,'ANNE NEKTAR VE BÖCEK GETİRİR',null,{bg:'#ffd23f'}],[15,'İNCE GAGAYLA BESLER'],[16,'4 GÜNLÜK: BÜYÜYORSUN'],[17,'1 HAFTA: GÖZLER AÇILDI!',null,{bg:'#b8f08a'}],[18,'İLK TÜYLER'],[19,'VIZZZ! ANNE GELDİ']]);return s;}
// 20-32 annenin günü
function hDay(t){let s=gardenFL(t);s+=chapter('ANNENİN GÜNÜ',t,ST[20],'#ffd23f');
  if(t<ST[28]){s+=H(1020,380,1.6,{t,female:1});if(t>=ST[22]&&t<ST[23])s+=lbl('50+ / SANİYE',1450,300,60,'#ffd23f');if(t>=ST[25]&&t<ST[27])for(let i=0;i<12;i++)s+=`<circle cx="${1150+rnd(i)*120+Math.sin(t+i)*10}" cy="${420+rnd(i+2)*60}" r="5" fill="#ffd23f"/>`;
    s+=pillSeq(t,[[20,'ŞAFAK: ÇİÇEKLER UYANIYOR'],[21,'ÇİÇEKTEN ÇİÇEĞE'],[22,'SANİYEDE 50\'DEN FAZLA KANAT!',null,{bg:'#ffd23f'}],[23,'DİL İÇERİ DIŞARI: NEKTAR',null,{bg:'#ff9fb3'}],[24,'NEKTAR: ÇİÇEĞİN TATLI SUYU'],[25,'ÇİÇEK TOZU TAŞIR',null,{bg:'#fff'}],[26,'ÇİÇEKLER TOHUM YAPAR!',null,{bg:'#b8f08a'}],[27,'KIRMIZI VE TURUNCU ÇİÇEKLER']]);return s;}
  if(t<ST[32]){s+=H(lerp(400,1300,(t*0.2)%1),400,1,{t,female:1});for(let i=0;i<10;i++)s+=`<circle cx="${rnd(i)*VW+Math.sin(t*3+i)*30}" cy="${300+rnd(i+2)*300}" r="4" fill="#333"/>`;s+=pillSeq(t,[[28,'ÖĞLE: MİNİK BÖCEKLER DE'],[29,'ÖRÜMCEK AĞINDAN BÖCEK!'],[30,'BÜTÜN GÜN YER',null,{bg:'#fff'}],[31,'AĞIRLIĞININ YARISI KADAR ŞEKER!',null,{bg:'#ffd23f'}]]);return s;}
  s=branchNest(t,{night:0})+`<rect width="${VW}" height="${VH}" fill="#ff8a3a" opacity=".2"/>`+babies(t,2)+H(960,500,1.4,{t,perch:1,female:1});s+=pill('AKŞAM: ANNE SENİ ÖRTER',960,170,t,ST[32]+0.2,{bg:'#ff9fb3',size:46});return s;}
// 33-46 büyüme, alakarga, ilk uçuş
function hFly(t){let s=branchNest(t);
  if(t<ST[38]){s+=babies(t,2);if(t>=ST[35]){s+=birdS(lerp(1700,1350,ph(t,ST[35],E(35))),330,1.1,t);if(t>=ST[36])s+=H(1150,330,1.2,{t,female:1});}if(t>=ST[37])s=branchNest(t)+babies(t,2)+birdS(lerp(1300,2100,ph(t,ST[37],E(37))),200,0.6,t);s+=chapter('TEHLİKE',t,ST[35],'#ff7a59');
    s+=pillSeq(t,[[33,'10 GÜNLÜK: PARLAK YEŞİL TÜYLER'],[34,'YUVA DARALIYOR!'],[35,'MAVİ ALAKARGA!',null,{bg:'#ff7a59',col:'#fff'}],[36,'ANNE: VIZZZ! KOVALA',null,{bg:'#ffd23f'}],[37,'ANNE KAZANDI!',null,{bg:'#b8f08a'}]]);return s;}
  s=gardenFL(t);s+=chapter('İLK UÇUŞ',t,ST[38],'#7ee0ff');const fl=t>=ST[41];s+=H(fl?lerp(700,1200,(t*0.3)%1):900,fl?400+Math.sin(t)*80:500,1.2,{t,perch:!fl&&t<ST[41],flip:t>=ST[43]&&t<ST[45]});if(t>=ST[39]&&t<ST[40])s+=`<g transform="translate(1450,350)"><path d="M0,40 C-80,-20 -60,-90 0,-50 C60,-90 80,-20 0,40Z" fill="#ff3b5c" stroke="${K}" stroke-width="6"/></g>`+lbl('1.000+ / DAKİKA',1450,500,50,'#ffd23f');
  if(t>=ST[44]&&t<ST[45])s+=`<path d="M1300,300 q100,80 0,160 q-100,80 0,160" stroke="#fff" stroke-width="6" fill="none" stroke-dasharray="14 10"/>`+lbl('∞ SEKİZ',1450,700,50);
  s+=pillSeq(t,[[38,'15 GÜNLÜK: KANAT ÇIRP!'],[39,'KALP DAKİKADA 1.000+!',null,{bg:'#ff7a59',col:'#fff'}],[40,'20 GÜNLÜK: ZAMANI GELDİ'],[41,'BİR, İKİ, ÜÇ: UÇUYORSUN!',null,{bg:'#b8f08a'}],[42,'HAVADA DUR!'],[43,'GERİ GERİ UÇ!',null,{bg:'#ffd23f'}],[44,'KANATLAR SEKİZ ÇİZER'],[45,'MİNİK AYAKLAR: SADECE TUTUN']]);return s;}
// 46-52 bağımsızlık, gece uykusu
function hNight(t){let s=gardenFL(t,{night:t>=ST[50]});
  if(t<ST[50]){s+=H(800,400,1,{t})+(t>=ST[48]?H(1250,420,1,{t:t+1,female:1,flip:1}):'');s+=pillSeq(t,[[46,'25 GÜN: ÇİÇEK HARİTASI'],[47,'1 AYLIK: KENDİ BAŞINASIN',null,{bg:'#fff'}],[48,'ERKEK: YAKUT KIRMIZISI BOĞAZ',null,{bg:'#ff7a59',col:'#fff'}],[49,'ÜÇ ATAŞ KADAR HAFİF!',null,{bg:'#ffd23f'}]]);return s;}
  s+=`<path d="M300,600 Q900,560 1500,620" stroke="#4a3a2a" stroke-width="20" fill="none"/>`+H(960,560,1.3,{t,perch:1})+lbl('Z z z',1150,440,60);s+=chapter('DERİN UYKU',t,ST[50],'#c9a0ff');
  s+=pillSeq(t,[[50,'GECE: ÇOK YORGUN'],[51,'SOĞUK GECE: DERİN UYKU',null,{bg:'#c9a0ff'}],[52,'ENERJİ BİRİKTİR, SABAH UYAN']]);return s;}
// 53-63 göç
function hMig(t){let s;s=`<rect width="${VW}" height="${VH}" fill="${t>=ST[59]&&t<ST[60]?'#1b2640':'#bfe6ff'}"/>`;
  if(t<ST[56]){s=gardenL(t,{noFlowers:1});for(let i=0;i<10;i++){const y=(t*80+rnd(i)*900)%900;s+=`<ellipse cx="${rnd(i+4)*VW}" cy="${y}" rx="18" ry="10" fill="${['#e08a2a','#c9502a','#e0b02a'][i%3]}"/>`;}s+=H(960,450,t<ST[55]?1.3:1.5,{t});s+=chapter('GÖÇ',t,ST[53],'#ff9a3a');s+=pillSeq(t,[[53,'YAZ BİTİYOR, ÇİÇEK AZALIYOR'],[54,'ÇOK YE: YAĞ BİRİKTİR',null,{bg:'#ffd23f'}],[55,'GÜNEYE UZUN YOLCULUK']]);return s;}
  if(t<ST[61]){s+=`<rect y="500" width="${VW}" height="${VH}" fill="#2a7ac0"/>`;for(let i=0;i<14;i++)s+=`<path d="M${((i*160+t*80)%2100)-100},${560+(i%4)*120} q40,-14 80,0" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/>`;if(t>=ST[59]&&t<ST[60])for(let i=0;i<40;i++)s+=`<circle cx="${rnd(i)*VW}" cy="${rnd(i+5)*450}" r="2" fill="#fff"/>`;if(t>=ST[60])s+=`<path d="M1400,500 Q1700,420 1920,460 L1920,520 L1400,520Z" fill="#5a9a3a" stroke="${K}" stroke-width="5"/>`;s+=H(960,340,0.9,{t});if(t>=ST[57]&&t<ST[59])s+=lbl('~800 KM!',960,820,80,'#ffd23f');
    s+=pillSeq(t,[[56,'MEKSİKA KÖRFEZİ: KONACAK YER YOK',null,{bg:'#fff',size:42}],[57,'TEK SEFERDE ~800 KİLOMETRE!',null,{bg:'#ffd23f'}],[58,'ÇIRP, ÇIRP, ÇIRP...'],[59,'GECE DE UÇ!',null,{bg:'#c9a0ff'}],[60,'SABAH: KARA!',null,{bg:'#b8f08a'}]]);return s;}
  s=gardenFL(t);s+=H(960,420,1.1,{t});s+=pillSeq(t,[[61,'KIŞ: SICAK ÜLKELERDE'],[62,'BAHAR: AYNI YERE DÖNÜŞ!',null,{bg:'#b8f08a'}],[63,'GÜÇLÜ HAFIZA!']]);return s;}
// 64-68 büyüme, insanlar
function hPeople(t){let s=gardenFL(t);s+=chapter('İNSANLAR',t,ST[66],'#ffd23f');s+=H(800,400,1,{t})+H(1200,420,0.9,{t:t+1,female:1,flip:1});
  if(t>=ST[66]&&t<ST[68])s+=`<g transform="translate(1600,300)"><rect x="-40" y="-60" width="80" height="120" rx="20" fill="#ff5a5a" stroke="${K}" stroke-width="6" opacity=".9"/><circle cx="0" cy="70" r="20" fill="#ffd23f" stroke="${K}" stroke-width="5"/></g>`;if(t>=ST[68])s+=`<g transform="translate(1600,700)">${Array.from({length:4},(_,i)=>`<rect x="${-120+i*60}" y="0" width="40" height="${60+i*20}" fill="#8a5a32"/>`).join('')}</g>`;
  s+=pillSeq(t,[[64,'BİRKAÇ YIL YAŞAR'],[65,'SEN DE YUVA YAPACAKSIN',null,{bg:'#fff'}],[66,'BAHÇEYE ÇİÇEK EKENLER'],[67,'ÇİÇEK, SU, BÖCEK: CENNET!',null,{bg:'#b8f08a'}],[68,'ORMAN KESİLİRSE ZOR',null,{bg:'#ff7a59',col:'#fff'}]]);return s;}
// 69-73 özet
function hEnd(t){let s=gardenFL(t);
  if(t<ST[71]){s+=H(1550,420,0.8,{t});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[69],{col:'#fff'});
    [['FASULYE BOYU YUMURTA',Wf(69,'fasulye')],['ÖRÜMCEK AĞI YUVA',Wf(69,'ağ')],['HAVADA DUR, GERİ UÇ',Wf(70,'Havada')],['50+ KANAT ÇIRPIŞI',Wf(70,'elli')],['DENİZİ AŞ',Wf(70,'deniz')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*140,t,tt,{bg:['#fff','#e8e8e8','#7ee0ff','#ffd23f','#b8f08a'][i],size:40}));return s;}
  if(t<ST[73]){s+=H(1300,400,1,{t});s+=chapter('NE YAPABİLİRİZ?',t,ST[71],'#b8f08a');s+=pill('BALKONA ÇİÇEK EK!',600,320,t,ST[71]+0.2,{bg:'#b8f08a',size:46});s+=pill('EN KÜÇÜK KUŞ, EN BÜYÜK YOLCULUK',600,460,t,ST[72]+0.2,{bg:'#fff',size:38});return s;}
  s+=H(960,440,1.6,{t,mouth:1})+conf(t)+bigText('SİNEK KUŞU!',960,200,150,t,ST[73]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,hNest],[ST[11]-0.3,hBaby],[ST[20]-0.3,hDay],[ST[33]-0.3,hFly],[ST[46]-0.3,hNight],[ST[53]-0.3,hMig],[ST[64]-0.3,hPeople],[ST[69]-0.3,hEnd]],'SİNEK KUŞU');
