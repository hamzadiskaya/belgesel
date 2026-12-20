setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){const d=c==='#1d1a16';return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${d?'#fff':K}" stroke-width="${d?10:6}" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
const O=(x,y,s,o={})=>orca(x,y+Math.sin((o.t||0)*1.1)*12,s,o);
function family(t,n=4,y=620,sc=0.4){let s='';for(let i=0;i<n;i++)s+=O(300+i*360,y+(i%2)*90,sc,{t:t+i,male:i==2});return s;}
function waves(t,n=8,col='#fff'){let s='';for(let i=0;i<n;i++){const r=(t*110+i*50)%300;s+=`<path d="M${960+r},${560-r*0.6} q${r*0.3},${r*0.6} 0,${r*1.2}" stroke="${col}" stroke-width="6" fill="none" opacity="${1-r/300}"/>`;}return s;}
// 0-8 doğum
function oBirth(t){let s=oceanL(t,{surf:t>=ST[6]&&t<ST[9]});
  if(t<ST[6]){s+=family(t,3,560,0.45);s+=O(960,760,0.8,{t});if(t>=ST[4])s+=O(1120,860,0.35,{t,baby:1});
    if(t<ST[1])s+=bigText('ORKA',960,230,170,t,0.5,{col:'#ffd23f',until:E(0)+0.3})+bigText('okyanusun akıllı ailesi',960,330,56,t,1.1,{col:'#fff',until:E(0)+0.3});
    else s+=pillSeq(t,[[1,'ANNE KARNINDA ~1,5 YIL',null,{bg:'#fff'}],[2,'KUZEY PASİFİK'],[3,'TÜM AİLE ETRAFTA',null,{bg:'#7ee0ff'}],[4,'ÖNCE KUYRUK ÇIKIYOR!',null,{bg:'#ffd23f'}],[5,'MEMELİSİN, BALIK DEĞİL!',null,{bg:'#ff9fb3'}]]);return s;}
  const up=EZ(ph(t,ST[6],E(6)));s+=O(900,640,0.6,{t});s+=O(1100,lerp(800,430,up),0.4,{t,baby:1,spout:t>=ST[7]&&t<ST[8]+1});if(t>=ST[7]&&t<ST[8])s+=bigText('PŞŞŞ!',1300,250,90,t,Wf(7,'Psh'),{col:'#fff'});
  s+=pillSeq(t,[[6,'HEMEN YÜZEYE!',null,{bg:'#ff7a59',col:'#fff'}],[7,'NEFES DELİĞİ: PŞŞŞ!'],[8,'İLK NEFES: BAŞARDIN!',null,{bg:'#b8f08a'}]]);return s;}
// 9-14 renk
function oColor(t){let s=oceanL(t);s+=chapter('SİYAH VE BEYAZ',t,ST[9],'#fff');s+=O(960,560,1.3,{t,baby:t<ST[11]});
  if(t>=ST[11]&&t<ST[12])s+=`<g transform="translate(400,950)"><ellipse rx="60" ry="24" fill="#c0d8e8" stroke="${K}" stroke-width="4"/></g>`+`<path d="M400,920 L960,680" stroke="#fff" stroke-width="4" stroke-dasharray="12 10"/>`;if(t>=ST[12]&&t<ST[13])s+=`<path d="M1500,120 L960,420" stroke="#fff" stroke-width="4" stroke-dasharray="12 10"/>`;if(t>=ST[13])s+=`<circle cx="1220" cy="490" r="80" fill="none" stroke="#ffd23f" stroke-width="8"/>`;
  s+=pillSeq(t,[[9,'1 GÜNLÜK: ~2,5 METRE!',null,{bg:'#fff'}],[10,'BEYAZLAR HAFİF TURUNCU'],[11,'AŞAĞIDAN: BEYAZ = GÖKYÜZÜ',null,{bg:'#7ee0ff'}],[12,'YUKARIDAN: SİYAH = DERİN SU'],[13,'GÖZ LEKESİ',null,{bg:'#ffd23f'}],[14,'İŞE YARADIĞI TAM BİLİNMİYOR']]);return s;}
// 15-23 anne, nefes, uyku
function oMom(t){let s=oceanL(t,{surf:t>=ST[19]&&t<ST[22]});s+=chapter('ANNE',t,ST[15],'#ff9fb3');
  if(t<ST[19]){s+=O(900,560,1,{t})+O(1250,660,0.45,{t,baby:1});if(t>=ST[16]&&t<ST[17])s+=`<g transform="translate(1500,330)"><rect x="-60" y="-90" width="120" height="180" rx="20" fill="#fffbe8" stroke="${K}" stroke-width="6"/>${lbl('SÜT',0,14,40,'#1d1a16')}</g>`;if(t>=ST[18])for(let i=0;i<6;i++){const x=((t*300+i*120)%900)+700;s+=`<path d="M${x},${700+i*10} l60,0" stroke="#fff" stroke-width="5" opacity=".5"/>`;}
    s+=pillSeq(t,[[15,'HEP ANNENİN YANINDA'],[16,'YOĞURT GİBİ YAĞLI SÜT!',null,{bg:'#fffbe8'}],[17,'3 HAFTALIK: YÜZGECİNİN DİBİNDE'],[18,'ANNENİN AKINTISINDA KAY',null,{bg:'#7ee0ff'}]]);return s;}
  if(t<ST[22]){s+=O(960,lerp(700,460,Math.abs(Math.sin((t-ST[19])*0.6))),0.9,{t,spout:Math.sin((t-ST[19])*0.6)>0.85});s+=pillSeq(t,[[19,'SOLUNGAÇ YOK: AKCİĞER VAR'],[20,'BİRKAÇ DAKİKADA BİR NEFES',null,{bg:'#fff'}],[21,'SANİYELER İÇİNDE YENİ HAVA']]);return s;}
  s=oceanL(t,{deep:1});s+=O(960,560,1,{t});s+=`<g transform="translate(1450,320)"><circle r="110" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M0,-110 A110,110 0 0 1 0,110Z" fill="#3a3a6a"/>${lbl('Z',-50,10,50,'#1d1a16')}</g>`;
  s+=pillSeq(t,[[22,'YARIM BEYİNLE UYKU!',null,{bg:'#c9a0ff'}],[23,'UYKUDA BİLE NEFES AL']]);return s;}
// 24-32 aile, lehçe
function oFam(t){let s=oceanL(t);s+=chapter('AİLE',t,ST[24],'#ffd23f');s+=family(t,5,600,0.42);
  if(t<ST[29]){if(t>=ST[24])s+=`<g transform="translate(300,380)">${lbl('ANNEANNE',0,0,44,'#ffd23f')}</g>`;if(t>=ST[28])for(let i=0;i<5;i++)s+=`<path d="M${300+i*20},${720} L${1700},${720}" stroke="#ffd23f" stroke-width="4" stroke-dasharray="20 16" opacity=".6"/>`;
    s+=pillSeq(t,[[24,'LİDER: ANNEANNE!',null,{bg:'#ffd23f'}],[25,'GRUP: ANNEANNE, ANNE, TEYZELER'],[26,'ÖMÜR BOYU BİRLİKTE (YERLEŞİK)',null,{bg:'#fff',size:42}],[27,'EN BİLGİLİ: ANNEANNE'],[28,'ZOR YILLARDA YOLU O GÖSTERİR',null,{bg:'#b8f08a'}]]);return s;}
  const notes=['♪','♫','♩'];for(let i=0;i<8;i++){const u=(t*0.4+i/8)%1;s+=lbl(notes[i%3],300+i*200,600-u*300,60,'#ffd23f');}
  s+=pillSeq(t,[[29,'ISLIK • TIKIRTI • ÇIĞLIK'],[30,'HER AİLENİN LEHÇESİ VAR!',null,{bg:'#ffd23f'}],[31,'SESLERİ ANNENDEN ÖĞREN'],[32,'KOMŞU AİLE: FARKLI KONUŞUR',null,{bg:'#fff'}]]);return s;}
// 33-41 ekolokasyon, ilk av
function oEcho(t){let s=oceanL(t,{deep:t<ST[39]});s+=chapter('SESLE GÖRMEK',t,ST[33],'#7ee0ff');
  if(t<ST[38]){s+=O(700,560,0.9,{t});if(t>=ST[35]){s+=waves(t,6,'#7ee0ff');s+=`<g transform="translate(1600,560)"><ellipse rx="70" ry="28" fill="#c0d8e8" stroke="${K}" stroke-width="5"/></g>`;}if(t>=ST[36])for(let i=0;i<4;i++){const r=(t*110+i*70)%300;s+=`<path d="M${1550-r},${560-r*0.5} q${-r*0.3},${r*0.5} 0,${r}" stroke="#ffd23f" stroke-width="5" fill="none" opacity="${1-r/300}"/>`;}
    s+=pillSeq(t,[[33,'3 AYLIK: SESLER ÇIKAR'],[34,'KARANLIKTA NASIL GÖRÜRSÜN?'],[35,'TIK TIK TIK: SES GÖNDER',null,{bg:'#7ee0ff'}],[36,'YANKIYI ÇENENLE DİNLE',null,{bg:'#ffd23f'}],[37,'DUYARAK GÖRMEK!']]);return s;}
  if(t<ST[39]){s=`<rect width="${VW}" height="${VH}" fill="#f4ece0"/><rect x="200" y="200" width="1520" height="700" fill="#fff" stroke="${K}" stroke-width="8"/>`;s+=lbl('👏',960,560,140);for(let i=0;i<4;i++){const r=(t*200+i*90)%400;s+=`<circle cx="960" cy="520" r="${r}" fill="none" stroke="#7ee0ff" stroke-width="6" opacity="${1-r/400}"/>`;}s+=pill('EV DENEYİ: BOŞ ODADA EL ÇIRP!',960,170,t,ST[38]+0.2,{bg:'#fff',size:46});return s;}
  s+=O(800,560,1,{t})+O(1250,640,0.5,{t,baby:1,mouth:t>=ST[40]});if(t>=ST[40]&&t<ST[41])s+=salmon(1150,500,0.3,{t});
  s+=pillSeq(t,[[39,'6 AYLIK: İYİ YÜZÜCÜ'],[40,'İLK BALIK: ANNEDEN HEDİYE',null,{bg:'#ff9fb3'}],[41,'1 YAŞ: SÜT AZALIYOR']]);return s;}
// 42-51 yemek kültürü, takım avı
function oHunt(t){let s;if(t<ST[47]){s=oceanL(t);s+=chapter('AİLE YEMEKLERİ',t,ST[42],'#ff9fb3');if(t<ST[44]){s+=O(800,620,0.8,{t});for(let i=0;i<4;i++)s+=salmon(1300+i*100,400+i*90,0.25,{t:t+i});}else{s+=O(700,620,0.7,{t});s+=seal(1300,500,0.9,t);}
    s+=pillSeq(t,[[42,'NE YERSİN? AİLENE BAĞLI!'],[43,'SENİN AİLEN: SOMON',null,{bg:'#ff9fb3'}],[44,'BAŞKALARI: FOK, YUNUS'],[45,'AİLE TARİFİ: BÜYÜKLERDEN ÖĞREN',null,{bg:'#fff'}],[46,'BİR TÜR AİLE KÜLTÜRÜ!',null,{bg:'#ffd23f'}]]);return s;}
  if(t<ST[49]){s=oceanL(t);s+=chapter('TAKIM ÇALIŞMASI',t,ST[47],'#7ee0ff');s+=herring(t,50,960,560,260);for(let i=0;i<4;i++){const a=t*0.8+i*Math.PI/2;s+=O(960+Math.cos(a)*560,560+Math.sin(a)*260,0.35,{t:t+i,flip:Math.sin(a)>0});}
    s+=pillSeq(t,[[47,'TAKIM HALİNDE AV'],[48,'NORVEÇ: RİNGA TOPU!',null,{bg:'#7ee0ff'}]]);return s;}
  s=oceanL(t,{surf:1,cold:1});const tilt=t>=ST[50]+2?Math.min(25,(t-ST[50]-2)*15):0;s+=iceFloe(1300,430,0.9,tilt)+seal(1320+tilt*2,370-tilt*0.5,0.5,t);if(t>=ST[50]){for(let i=0;i<3;i++)s+=O(lerp(200,900,ph(t,ST[50],E(50)))-i*140,520+i*60,0.3,{t:t+i});s+=`<path d="M${lerp(500,1200,ph(t,ST[50],E(50)))},420 q80,-80 160,0" stroke="#fff" stroke-width="18" fill="none"/>`;}
  s+=pillSeq(t,[[49,'ANTARKTİKA: BUZDA FOK'],[50,'YAN YANA: KOCA DALGA!',null,{bg:'#fff'}],[51,'AYNI ANDA, AYNI YÖNE',null,{bg:'#b8f08a'}]]);return s;}
// 52-62 isim, hız, yüzgeç, Bigg
function oName(t){let s=oceanL(t);
  if(t<ST[57]){s+=chapter('"KATİL" Mİ?',t,ST[52],'#ff7a59');s+=O(960,600,1,{t,mouth:1});if(t>=ST[54]&&t<ST[55])s+=`<g transform="translate(1550,330)"><path d="M-120,0 Q-60,-50 40,-40 Q110,-30 120,0 Q60,30 -60,20Z" fill="#7aa0c8" stroke="${K}" stroke-width="6"/><circle cx="80" cy="-14" r="7" fill="#111"/></g>`+lbl('AKRABA: YUNUS',1550,450,44);
    s+=pillSeq(t,[[52,'NEDEN "KATİL BALİNA"?'],[53,'"BALİNA KATİLİ" → İSİM DEĞİŞTİ',null,{bg:'#fff',size:42}],[54,'YUNUSLARIN EN BÜYÜĞÜ!',null,{bg:'#7ee0ff'}],[55,'BİLİMSEL ADI: ORKİNÜS ORKA'],[56,'DOĞADA İNSANA SALDIRI: NEREDEYSE YOK',null,{bg:'#b8f08a',size:42}]]);return s;}
  if(t<ST[60]){s+=chapter('5 YAŞINDA',t,ST[57],'#ffd23f');const x=((t-ST[57])*500)%2400-300;s+=O(x,560,0.8,{t,fast:1});for(let i=0;i<6;i++)s+=`<path d="M${x-400-i*30},${520+i*20} l-150,0" stroke="#fff" stroke-width="5" opacity=".5"/>`;if(t>=ST[59])s=oceanL(t)+O(700,600,0.7,{t})+O(1300,600,0.7,{t,male:1})+lbl('DİŞİ',700,400,48)+lbl('ERKEK: ~1,8 M',1300,330,48);
    s+=pillSeq(t,[[57,'HIZLI! SAATTE ~50 KM'],[58,'4,5 METRE • 1 TON',null,{bg:'#fff'}],[59,'SIRT YÜZGECİ: ERKEĞİNKİ UZUN']]);return s;}
  s+=chapter('ORKALARI TANIMAK',t,ST[60],'#fff');for(let i=0;i<3;i++)s+=`<g transform="translate(${450+i*520},560)"><rect x="-220" y="-200" width="440" height="360" rx="20" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M-120,120 Q${-40+i*10},${-160+i*20} ${20+i*20},-150 Q${0+i*10},0 120,120Z" fill="#111"/><path d="M${-20+i*30},${-40+i*15} l30,10" stroke="#fff" stroke-width="10"/>${lbl(['A12','J2','L41'][i],0,190,40,'#1d1a16')}</g>`;
  s+=pillSeq(t,[[60,'HER YÜZGEÇ FARKLI: KİMLİK!',null,{bg:'#ffd23f'}],[61,'MAYKIL BİG: FOTOĞRAFLARLA',null,{bg:'#fff'}],[62,'KİM KİMİN ANNESİ? ÖĞRENİLDİ']]);return s;}
// 63-71 büyüme, menopoz, ömür
function oLife(t){let s=oceanL(t);s+=chapter('BÜYÜMEK',t,ST[63],'#b8f08a');
  if(t<ST[66]){s+=O(800,600,0.9,{t,male:t>=ST[64]})+O(1300,640,0.7,{t});s+=pillSeq(t,[[63,'12 YAŞ: YETİŞKİNLİĞE ADIM'],[64,'ERKEKLER ANNEYLE KALIR',null,{bg:'#fff'}],[65,'ANNESİZ OĞULLAR İÇİN ZOR']]);return s;}
  if(t<ST[69]){s+=O(960,560,1,{t});for(let i=0;i<4;i++)s+=O(300+i*440,880,0.3,{t:t+i,baby:i%2});s+=lbl('ANNEANNE',960,280,60,'#ffd23f');s+=pillSeq(t,[[66,'30-40 YAŞ: ANNEANNE ZAMANI'],[67,'ÇOK NADİR: ÇOK AZ HAYVANDA',null,{bg:'#fff'}],[68,'TORUNLARA YARDIM!',null,{bg:'#b8f08a'}]]);return s;}
  s+=O(960,600,1,{t});s+=pillSeq(t,[[69,'DİŞİLER 80-90 YIL!',null,{bg:'#ffd23f'}],[70,'GRENİ: ÇOK YAŞLI BİR BÜYÜKANNE'],[71,'BAZI GRUPLAR HİÇ KARIŞMAZ',null,{bg:'#fff'}]]);return s;}
// 72-74 akıl, tehlike
function oDanger(t){let s=oceanL(t,{surf:t>=ST[73]});s+=chapter(t<ST[73]?'ÇOK AKILLI':'TEHLİKELER',t,t<ST[73]?ST[72]:ST[73],t<ST[73]?'#7ee0ff':'#ff7a59');
  if(t<ST[73]){s+=O(960,600,1.1,{t});s+=`<g transform="translate(1500,280)"><ellipse rx="140" ry="100" fill="#ff9fb3" stroke="${K}" stroke-width="7"/><path d="M-80,-20 q40,-40 80,0 q40,40 80,0" stroke="#d06080" stroke-width="8" fill="none"/></g>`;s+=pill('KOCA BEYİN, HIZLI ÖĞRENİR',960,170,t,ST[72]+0.2,{bg:'#7ee0ff',size:46});return s;}
  s+=`<g transform="translate(${lerp(2100,-300,ph(t,ST[73],E(74)))},420)"><path d="M-300,0 L300,0 L250,90 L-250,90Z" fill="#555" stroke="${K}" stroke-width="7"/><rect x="-100" y="-90" width="200" height="90" fill="#eee" stroke="${K}" stroke-width="6"/></g>`;s+=waves(t,6,'#ff7a59');s+=O(700,680,0.7,{t});
  s+=pillSeq(t,[[73,'GEMİ SESLERİ ŞAŞIRTIR',null,{bg:'#ff7a59',col:'#fff'}],[74,'SOMON AZALDI: YİYECEK ZOR']]);return s;}
// 75-79 özet
function oEnd(t){let s=oceanL(t);
  if(t<ST[77]){s+=O(1450,600,0.5,{t});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[75],{col:'#fff'});
    [['KUYRUKTAN DOĞUM',Wf(75,'kuyr')],['ANNEANNE LİDER',Wf(75,'anneanne')],['AİLE LEHÇESİ',Wf(76,'lehçe')],['SESLE GÖRMEK',Wf(76,'ekolok')],['TAKIM AVI',Wf(76,'takım')],['YUNUS AİLESİ',Wf(76,'yunus')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1050:480,320+Math.floor(i/2)*140,t,tt,{bg:['#fff','#ffd23f','#ff9fb3','#7ee0ff','#b8f08a','#c9a0ff'][i],size:40}));return s;}
  if(t<ST[79]){s+=family(t,4,640,0.4);s+=chapter('NE YAPABİLİRİZ?',t,ST[77],'#b8f08a');s+=pill('DENİZİ TEMİZ TUT',960,320,t,ST[77]+0.2,{bg:'#b8f08a',size:46})+pill('GEMİ SESİNİ AZALT',960,450,t,ST[77]+1.2,{bg:'#fff',size:46});return s;}
  s=oceanL(t,{surf:1})+O(960,560,1,{t,spout:1,mouth:1})+conf(t)+bigText('ORKA!',960,200,170,t,ST[79]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,oBirth],[ST[9]-0.3,oColor],[ST[15]-0.3,oMom],[ST[24]-0.3,oFam],[ST[33]-0.3,oEcho],[ST[42]-0.3,oHunt],[ST[52]-0.3,oName],[ST[63]-0.3,oLife],[ST[72]-0.3,oDanger],[ST[75]-0.3,oEnd]],'ORKA');
