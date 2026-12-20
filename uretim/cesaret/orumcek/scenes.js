setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const EZ=u=>ease(cl(u));
function conf(t){let s='';for(let i=0;i<24;i++){const u=((t*0.6+rnd(i))%1),x=rnd(i+1)*VW,y=u*VH*1.1-60;s+=`<rect x="${x}" y="${y}" width="18" height="30" fill="${['#ffd23f','#ff7a59','#7ee0ff','#b8f08a','#ff9fb3'][i%5]}" transform="rotate(${u*700+i*40} ${x} ${y})"/>`;}return s;}
function lbl(s,x,y,sz=40,c='#fff'){return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" fill="${c}" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">${s}</text>`;}
function pick(t,arr){let r=arr[0];for(const a of arr)if(t>=ST[a[0]])r=a;return r;}
function pillSeq(t,arr,def={}){const a=pick(t,arr);return pill(a[1],960,170,t,a[2]!=null?a[2]:ST[a[0]]+0.2,Object.assign({bg:'#ffd23f',size:48},def,a[3]||{}));}
function xm(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><path d="M-70,-70 L70,70 M70,-70 L-70,70" stroke="#ff3b3b" stroke-width="22" stroke-linecap="round"/></g>`;}
function tk(x,y,t,t0,sc=1){const k=pop(t,t0,0.3);if(k<=0)return'';return `<g transform="translate(${x},${y}) scale(${k*sc})"><circle r="70" fill="#7ac74f" stroke="${K}" stroke-width="7"/><path d="M-34,0 l24,26 l46,-52" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
function babies(t,n,cx,cy,r,sc,spread=0){let s='';for(let i=0;i<n;i++){const a=rnd(i)*Math.PI*2,rr=r*Math.sqrt(rnd(i+3))*(1+spread*2);s+=spider(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*0.8,sc,{t:t+i,baby:1,rot:rnd(i+7)*360});}return s;}
// 0-5 kese
function oSac(t){const win=t>=ST[5];let s=gardenL(t,{branches:1,noFlowers:1});if(win){s=`<rect width="${VW}" height="${VH}" fill="#c8dcf0"/><path d="M0,820 Q960,760 1920,830 L1920,${VH} L0,${VH}Z" fill="#fff"/>`;for(let i=0;i<50;i++){const y=(t*60+rnd(i)*VH)%VH;s+=`<circle cx="${rnd(i+2)*VW}" cy="${y}" r="5" fill="#fff"/>`;}}
  for(let i=0;i<8&&!win;i++){const y=(t*80+rnd(i)*900)%900;s+=`<ellipse cx="${rnd(i+4)*VW+Math.sin(t+i)*40}" cy="${y}" rx="18" ry="10" fill="${['#e08a2a','#c9502a','#e0b02a'][i%3]}" transform="rotate(${t*60+i*40} ${rnd(i+4)*VW} ${y})"/>`;}
  s+=`<path d="M640,0 L640,300" stroke="#fff" stroke-width="3"/>`+eggSac(640,420,1.3,t,{see:t>=ST[3]&&t<ST[5]});
  if(t<ST[4])s+=spider(1200,500,0.8,{t});
  if(t<ST[1])s+=bigText('ÖRÜMCEK',1150,260,160,t,0.5,{col:'#ffd23f',until:E(0)+0.3})+bigText('ipek ören küçük mühendis',1150,360,56,t,1.1,{col:'#fff',until:E(0)+0.3});
  else s+=pillSeq(t,[[1,'SONBAHAR: İPEK KESE'],[2,'CEVİZ BOYUNDA, ÇOK SAĞLAM'],[3,'YÜZLERCE YUMURTA!',Wf(3,'Yüzlerce'),{bg:'#ff9fb3'}],[4,'ANNE YAVRULARINI HİÇ GÖRMEZ',null,{bg:'#fff'}],[5,'KIŞ: KESEDE SAKLAN',null,{bg:'#7ee0ff'}]]);return s;}
// 6-13 çıkış, küme, deri değiştirme
function oHatch(t){let s=gardenL(t,{branches:1});
  if(t<ST[11]){s+=`<path d="M640,0 L640,300" stroke="#fff" stroke-width="3"/>`+eggSac(640,420,1.1,t);if(t>=ST[7]){s+=webL(1200,560,260,3,{rays:14,op:0.5});const sc=t<ST[8]?0.25:0.32;s+=babies(t,t<ST[9]?18:30,1200,560,t>=ST[9]&&Math.sin(t*0.8)>0.85?260:110,sc,0);}
    if(t>=ST[8]&&t<ST[9])s+=`<circle cx="1550" cy="420" r="60" fill="none" stroke="#ff7a59" stroke-width="6"/>`+lbl('iğne başı',1550,340,44)+`<circle cx="1550" cy="420" r="6" fill="#333"/>`;
    s+=pillSeq(t,[[6,'MAYIS: KIPIRTI!'],[7,'SARI KARINLI YAVRULAR',null,{bg:'#ffd23f'}],[8,'İĞNE BAŞI • 8 AYAK HAZIR'],[9,'YUMAK GİBİ KÜME'],[10,'KABUK DAR GELİYOR!',null,{bg:'#ff7a59',col:'#fff'}]]);return s;}
  s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;const k=EZ(ph(t,ST[11]+1,E(12)));s+=`<g opacity="${1-k*0.5}">${spider(960-k*300,600,1.1,{t,baby:1,col:'#c9b08a'})}</g>`;if(t>=ST[12])s+=spider(960+k*200,600,1.25,{t,baby:1});s+=chapter('DERİ DEĞİŞTİRME',t,ST[11],'#ffd23f');
  s+=pillSeq(t,[[11,'KABUK ESNEMEZ'],[12,'ESKİSİNİ ÇIKAR, YENİSİ ALTTA',null,{bg:'#b8f08a'}],[13,'KENDİ KÖŞENİ BUL!']]);return s;}
// 14-19 balonlaşma
function oBalloon(t){let s=gardenL(t);s+=chapter('BALONLAŞMA',t,ST[14],'#7ee0ff');s+=`<rect x="820" y="560" width="26" height="420" fill="#8a5a32" stroke="${K}" stroke-width="5"/>`;
  if(t<ST[16]){s+=spider(833,560,0.35,{t,baby:1,rot:180+Math.sin(t*3)*10});s+=pillSeq(t,[[14,'YÜRÜYEREK... YA DA UÇARAK!'],[15,'UCA TIRMAN, KARNI HAVAYA',null,{bg:'#fff'}]]);return s;}
  const u=ph(t,ST[16]+0.6,E(19)-1);const x=lerp(833,1500,u),y=lerp(560,300,Math.sin(u*Math.PI*0.9));for(let i=0;i<5;i++)s+=`<path d="M${x},${y-20} q${-60+i*30},-${100+i*20} ${-20+i*15},-${260+i*30}" stroke="#fff" stroke-width="3" fill="none" opacity=".9"/>`;s+=spider(x,y,0.35,{t,baby:1,rot:180});
  for(let i=0;i<6;i++){const xx=((t*200+i*330)%2200)-140;s+=`<path d="M${xx},${300+i*90} q60,-20 120,0" stroke="#fff" stroke-width="6" fill="none" opacity=".5"/>`;}
  if(t>=ST[18]&&t<ST[19])for(let i=0;i<8;i++)s+=`<path d="M${200+i*220},80 l-20,40 l30,0 l-20,40" stroke="#ffd23f" stroke-width="6" fill="none"/>`;
  s+=pillSeq(t,[[16,'İPEK İPLER + RÜZGÂR = UÇUŞ!',null,{bg:'#7ee0ff'}],[17,'BALONLAŞMA',Wf(17,'balonlaşma')],[18,'ELEKTRİK ALANI DA YARDIM EDEBİLİR',null,{bg:'#fff'}],[19,'İNİŞ: ÇALIDA BİR KÖŞE',null,{bg:'#b8f08a'}]]);return s;}
// 20-29 vücut ve gözler
function oBody(t){let s=`<rect width="${VW}" height="${VH}" fill="#eaf4ff"/>`;
  if(t<ST[25]){s+=chapter('BÖCEK DEĞİLİM!',t,ST[20],'#ff7a59');
    if(t<ST[22]){s+=insect(960,600,2);s+=lbl('6 AYAK • 3 BÖLÜM • ANTEN',960,860,52,'#1d1a16');if(t<ST[21])s+=xm(1400,450,t,Wf(20,'Hayır'));}
    else if(t<ST[23]){s+=spider(960,520,1.6,{t});s+=lbl('8 AYAK',1450,400,60,'#1d1a16')+lbl('2 BÖLÜM',1450,520,60,'#1d1a16');s+=tk(500,400,t,ST[22]+0.5);}
    else if(t<ST[24]){s+=spider(960,560,1,{t})+scorp(450,780,1.3)+`<g transform="translate(1480,760) scale(1.4)"><ellipse rx="50" ry="40" fill="#5a3a2a" stroke="${K}" stroke-width="5"/>${[-30,-10,10,30].map(x=>`<path d="M${x},10 l-30,40 M${x},10 l30,40" stroke="${K}" stroke-width="5"/>`).join('')}</g>`;s+=lbl('AKREP',450,950,48,'#1d1a16')+lbl('KENE',1480,950,48,'#1d1a16');}
    else{const p=Math.abs(Math.sin(t*2));s+=spider(960,560,1.6,{t,walk:1});s+=`<g transform="translate(1450,500)"><rect x="-60" y="-120" width="120" height="240" rx="20" fill="#fff" stroke="${K}" stroke-width="6"/><rect x="-50" y="${110-220*p}" width="100" height="${220*p}" fill="#7ee0ff"/></g>`;}
    s+=pillSeq(t,[[20,'ÖRÜMCEK BÖCEK DEĞİLDİR!',null,{bg:'#ff7a59',col:'#fff'}],[21,'BÖCEK: 6 AYAK, 3 BÖLÜM'],[22,'SEN: 8 AYAK, 2 BÖLÜM',null,{bg:'#b8f08a'}],[23,'ARAKNİT AİLESİ',Wf(23,'araknit')],[24,'AYAKLAR SIVI BASINCIYLA UZAR!',null,{bg:'#7ee0ff'}]]);return s;}
  s+=chapter('GÖZLER',t,ST[25],'#ffd23f');
  if(t<ST[28]){s+=spider(960,620,2.4,{t,eyes8:1});if(t>=ST[27])s+=`<rect width="${VW}" height="${VH}" fill="#fff" opacity=".35"/>`;s+=pillSeq(t,[[25,'SEKİZ GÖZ!',Wf(25,'sekiz')],[26,'AMA KESKİN DEĞİL',null,{bg:'#fff'}],[27,'IŞIK VE HAREKET: ASIL İŞ AYAKLARDA']]);return s;}
  const j=ph(t,ST[28]+0.8,ST[28]+1.8);s+=spider(lerp(500,1300,j),760-Math.sin(j*Math.PI)*350,1,{t,eyes8:1,col:'#3a3a3a'})+(j<0.95?fly(1350,760,1.2,t):'');
  s+=pillSeq(t,[[28,'ZIPLAYAN ÖRÜMCEK: HOP!',null,{bg:'#ff9fb3'}],[29,'YUSUFÇUKTAN KESKİN GÖRÜŞ!',null,{bg:'#7ee0ff'}]]);return s;}
// 30-42 ipek
function oSilk(t){let s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;s+=chapter('İPEK',t,ST[30],'#fff');
  if(t<ST[34]){s+=`<g transform="translate(860,560)"><ellipse cx="0" cy="0" rx="320" ry="260" fill="#b5762c" stroke="${K}" stroke-width="9"/>${t>=ST[32]?`<path d="M-200,-60 Q0,-140 180,60" stroke="#ffe8b0" stroke-width="40" fill="none"/>`:''}${[-60,0,60].map(dx=>`<rect x="${220+dx*0.3}" y="${180+dx}" width="40" height="40" rx="12" fill="#8a5a22" stroke="${K}" stroke-width="5"/>`).join('')}</g>`;
    const k=ph(t,ST[32],E(33));if(t>=ST[32])s+=`<path d="M1110,760 Q1300,${760+k*80} ${1110+k*700},${760-k*200}" stroke="#fff" stroke-width="8" fill="none" stroke-dasharray="6 0"/>`;if(t>=ST[33])s+=`<g transform="translate(1500,360) rotate(-20)"><rect x="-150" y="-40" width="300" height="80" rx="20" fill="#7ee0ff" stroke="${K}" stroke-width="6"/></g>`;
    s+=pillSeq(t,[[30,'EVİN: İPEKTEN AĞ!'],[31,'MEMECİKLER: 3 ÇİFT',Wf(31,'memecikler')],[32,'SIVI → İNCE TÜP → İP!',null,{bg:'#7ee0ff'}],[33,'DİŞ MACUNU GİBİ SIK!']]);return s;}
  if(t<ST[38]){s+=`<g transform="translate(600,560)"><rect x="-260" y="-24" width="520" height="48" rx="20" fill="#9aa0a8" stroke="${K}" stroke-width="6"/></g>`+lbl('ÇELİK',600,500,56,'#1d1a16');s+=`<path d="M1050,560 L1650,560" stroke="#8a8aa0" stroke-width="6"/>`+lbl('İPEK',1350,500,56,'#1d1a16');if(t>=ST[36]){const b=Math.sin(t*6)*60*Math.max(0,1-(t-ST[36])/3);s=s.replace('M1050,560 L1650,560',`M1050,560 Q1350,${560+b+80} 1650,560`);s+=fly(1350,640+b,1,t);}
    s+=pillSeq(t,[[34,'AĞIRLIĞINA GÖRE ÇELİKTEN GÜÇLÜ!',null,{bg:'#ff7a59',col:'#fff'}],[35,'HAFİF İPEK, AĞIR ÇELİK'],[36,'ESNER, KOPMAZ',null,{bg:'#b8f08a'}],[37,'BİLİM İNSANLARI SIRRI ARIYOR']]);return s;}
  s+=gardenL(t,{branches:1,noFlowers:1});s+=webL(960,560,300,5,{rays:20,op:0.6});
  if(t<ST[40])s+=spider(960,560,0.7,{t});if(t>=ST[40]&&t<ST[41])s+=`<path d="M960,240 L960,${560+Math.min(300,(t-ST[40])*150)}" stroke="#fff" stroke-width="3"/>`+spider(960,560+Math.min(300,(t-ST[40])*150),0.6,{t});
  if(t>=ST[41]&&t<ST[42])for(let i=0;i<14;i++)s+=`<circle cx="${960+Math.cos(i)*200}" cy="${560+Math.sin(i)*200}" r="10" fill="#ffd23f" stroke="${K}" stroke-width="3"/>`;if(t>=ST[42])s+=eggSac(1500,560,0.6,t)+spider(960,560,0.7,{t});
  s+=pillSeq(t,[[38,'BİRKAÇ ÇEŞİT İPEK!'],[39,'SAĞLAM İP: İSKELET',null,{bg:'#fff'}],[40,'TEHLİKEDE: İPE TUTUN, SARK'],[41,'YAPIŞKAN DAMLACIKLAR!',null,{bg:'#ffd23f'}],[42,'SARMA • YAPIŞTIRMA • KESE']]);return s;}
// 43-53 ağ örme
function oWeb(t){let s=gardenL(t,{night:1,branches:1});s+=chapter('İLK AĞIN',t,ST[43],'#c9a0ff');
  const stages=[[43,0],[44,1],[45,2],[46,3],[47,4],[48,5]];let k=0;for(const [i,v] of stages)if(t>=ST[i])k=v-1+Math.min(1,ph(t,ST[i],E(i)));if(t>=E(48))k=5;
  s+=webL(960,560,330,k);const sp=t<ST[45]?[lerp(400,1500,ph(t,ST[44],E(44))),206]:t<ST[46]?[960,lerp(206,560,ph(t,ST[45],E(45)))]:[960+Math.cos(t*2)*Math.min(300,(t-ST[46])*30),560+Math.sin(t*2)*Math.min(300,(t-ST[46])*30)];
  if(t<ST[49])s+=spider(sp[0],sp[1],0.45,{t,walk:1});else s+=spider(960,560,0.6,{t});
  if(t>=ST[50]&&t<ST[51])s+=`<path d="M1200,420 l80,0" stroke="#ffd23f" stroke-width="8"/>`+lbl('vücut ölçüsü',1240,390,40);
  s+=pillSeq(t,[[43,'GECE: AĞ ZAMANI'],[44,'1) KÖPRÜ İPİ',null,{bg:'#fff'}],[45,'2) Y ÇERÇEVE',null,{bg:'#fff'}],[46,'3) IŞINLAR: 25-30',null,{bg:'#fff'}],[47,'4) GEÇİCİ SPİRAL',null,{bg:'#fff'}],[48,'5) YAPIŞKAN SPİRAL',null,{bg:'#ffd23f'}],[49,'~YARIM SAAT • GÖRMEDEN!'],[50,'CETVEL YOK: VÜCUDUN ÖLÇÜ'],[51,'YAPIŞKAN OLMAYANDA YÜRÜ',null,{bg:'#b8f08a'}],[52,'DİKKATLİ ADIM • ÖZEL AYAKLAR'],[53,'BOYUNUN ~20 KATI!',null,{bg:'#7ee0ff'}]],{bg:'#fff'});return s;}
// 54-63 av ve sabah
function oHunt(t){const morn=t>=ST[60];let s=gardenL(t,{branches:1,dawn:morn});s+=chapter(morn?'SABAH':'AV ZAMANI',t,morn?ST[60]:ST[54],'#ffd23f');
  s+=webL(960,560,330,t>=ST[62]&&t<ST[63]?Math.max(0,5-(t-ST[62])*2):5,{torn:morn&&t<ST[61],bg:'#ffd6a8',dew:morn});
  const caught=t>=ST[57]&&t<ST[60];if(t>=ST[55]&&t<ST[57])s+=fly(lerp(1700,1150,ph(t,ST[55],ST[55]+1.5)),lerp(300,450,ph(t,ST[55],ST[55]+1.5)),1,t);if(caught)s+=`<g transform="translate(1150,450)"><ellipse rx="40" ry="28" fill="#fff" stroke="#ddd" stroke-width="3"/>${[0,1,2,3].map(i=>`<path d="M-40,${-20+i*12} L40,${-20+i*12}" stroke="#ddd" stroke-width="2"/>`).join('')}</g>`;
  if(t>=ST[55]&&t<ST[57]){const v=Math.sin(t*30)*4;s+=`<g transform="translate(${v},0)"></g>`;for(let i=0;i<3;i++){const r=(t*160+i*60)%180;s+=`<circle cx="1150" cy="450" r="${r}" fill="none" stroke="#ffd23f" stroke-width="4" opacity="${1-r/180}"/>`;}}
  const sx=caught&&t<E(57)?lerp(960,1110,ph(t,ST[57],ST[57]+0.8)):t<ST[54]+0.1?1300:960,sy=caught&&t<E(57)?lerp(560,450,ph(t,ST[57],ST[57]+0.8)):560;s+=spider(sx,sy,0.6,{t,walk:caught&&t<ST[57]+0.8});
  if(t>=ST[54]&&t<ST[55])s+=`<path d="M960,560 L1400,180" stroke="#ffd23f" stroke-width="6"/>`+lbl('📞',1430,170,60);
  s+=pillSeq(t,[[54,'SİNYAL İPİ: TELEFONUN!'],[55,'SİNEK TİTREŞİMİ FARKLI',null,{bg:'#fff'}],[56,'TİTREŞİMİ AYIRT ET!'],[57,'SAR • ISIR',null,{bg:'#ff7a59',col:'#fff'}],[58,'SİNEK • SİVRİSİNEK • BÖCEKLER'],[59,'BAHÇE BEKÇİSİ: YÜZLERCE MİLYON TON!',null,{bg:'#b8f08a'}],[60,'AĞ BOZULDU'],[61,'YENİ AĞ ÖR!'],[62,'ESKİ AĞI YE: GERİ DÖNÜŞÜM!',null,{bg:'#b8f08a'}],[63,'YENİ AĞ ~20 METRE İP']]);return s;}
// 64-69 büyüme ve düşmanlar
function oDanger(t){let s=gardenL(t,{branches:1});s+=webL(960,560,330,5);
  if(t<ST[66]){s+=spider(960,560,lerp(0.6,0.85,ph(t,ST[64],E(65))),{t,cross:t<ST[65]?0.25:EZ(ph(t,ST[65],ST[65]+2))});s+=chapter('BÜYÜYORSUN',t,ST[64],'#b8f08a');s+=pillSeq(t,[[64,'2 AYLIK: DERİ DEĞİŞTİRDİN'],[65,'SIRTTA HAÇ: ÇAPRAZ ÖRÜMCEK',Wf(65,'haç'),{bg:'#fff'}]]);return s;}
  s+=chapter('DÜŞMANLAR',t,ST[66],'#ff7a59');const shake=t>=ST[68]&&t<ST[69]?Math.sin(t*50)*14:0;const drop=t>=ST[69]?Math.min(350,(t-ST[69])*300)*(t<E(69)-1.2?1:Math.max(0,(E(69)-t)/1.2)):0;
  if(drop>0)s+=`<path d="M960,560 L960,${560+drop}" stroke="#fff" stroke-width="3"/>`;s+=`<g transform="translate(${shake},0)">${spider(960,560+drop,0.85,{t})}</g>`;
  if(t>=ST[67]&&t<E(69))s+=birdS(1500+Math.sin(t)*60,380,0.9,t)+wasp(420+Math.sin(t*2)*60,420,1.1,t);
  s+=pillSeq(t,[[66,'SENİ YİYENLER DE VAR'],[67,'KUŞLAR • YABAN ARILARI',null,{bg:'#ff7a59',col:'#fff'}],[68,'AĞI TİTRET: BULANIK GÖRÜN!'],[69,'İPLE DÜŞ, KIPIRDAMA',null,{bg:'#fff'}]]);return s;}
// 70-77 mevsimler, yetişkin, yumurta
function oLife(t){const win=t>=ST[70]&&t<ST[72];let s=gardenL(t,{branches:1});if(win)s=`<rect width="${VW}" height="${VH}" fill="#c8dcf0"/><path d="M0,820 Q960,760 1920,830 L1920,${VH} L0,${VH}Z" fill="#fff"/>`;s+=chapter('HAYAT DÖNGÜSÜ',t,ST[70],'#ffd23f');
  if(t<ST[74]){s+=webL(960,560,330,win?3:5,{op:win?0.4:0.9});s+=spider(960,560,t<ST[73]?0.8:1.05,{t});if(t>=ST[73])s+=`<g transform="translate(1500,820)"><ellipse rx="70" ry="60" fill="#b5762c" stroke="${K}" stroke-width="6"/></g>`+lbl('FINDIK',1500,940,44,'#1d1a16')+spider(1300,560,0.45,{t,flip:1});
    s+=pillSeq(t,[[70,'6 AYLIK • KASIM: SOĞUK'],[71,'İKLİME GÖRE DEĞİŞİR',null,{bg:'#fff'}],[72,'1 YAŞ: BAHAR, YENİ AĞ!',null,{bg:'#b8f08a'}],[73,'1 YIL 3 AY: YETİŞKİN!',null,{bg:'#ffd23f'}]]);return s;}
  s+=webL(800,560,300,5)+spider(800,560,1,{t})+`<path d="M1300,180 L1300,300" stroke="#fff" stroke-width="3"/>`+eggSac(1300,420,1,t,{see:t>=ST[75]&&t<ST[76]});
  s+=pillSeq(t,[[74,'SONBAHAR: YUMURTA ZAMANI'],[75,'İPEK KESE: ANNEN GİBİ',null,{bg:'#ff9fb3'}],[76,'ÇOĞU 2 YILDAN AZ YAŞAR',null,{bg:'#fff'}],[77,'YENİ DÖNGÜ!',null,{bg:'#b8f08a'}]]);return s;}
// 78-80 uzay
function oSpace(t){let s=`<rect width="${VW}" height="${VH}" fill="#0d1230"/>`;for(let i=0;i<80;i++)s+=`<circle cx="${rnd(i)*VW}" cy="${rnd(i+5)*VH}" r="${1+rnd(i+3)*2.5}" fill="#fff" opacity="${0.4+0.6*Math.abs(Math.sin(t+i))}"/>`;s+=`<circle cx="1700" cy="1000" r="300" fill="#3a7ad0"/><path d="M1500,900 q80,-40 160,0 q60,40 120,-20" stroke="#6ab04a" stroke-width="40" fill="none"/>`;s+=chapter('UZAYDA AĞ!',t,ST[78],'#7ee0ff');
  if(t<ST[79]){const u=ph(t,ST[78],E(78));s+=rocket(lerp(400,900,u),lerp(950,350,u),1.2);s+=pill('1973 • ARABELLA VE ANITA',960,170,t,Wf(78,'Arabella'),{bg:'#7ee0ff',size:48});return s;}
  s+=`<rect x="460" y="260" width="1000" height="640" rx="40" fill="#e8eef8" stroke="${K}" stroke-width="9"/>`;const messy=t<ST[80];s+=messy?`<g stroke="#99a" stroke-width="3" fill="none">${Array.from({length:18},(_,i)=>`<path d="M${600+rnd(i)*700},${330+rnd(i+1)*500} L${600+rnd(i+2)*700},${330+rnd(i+3)*500}"/>`).join('')}</g>`:webL(960,580,260,5,{col:'#8890a0',op:1});
  s+=spider(960+(messy?Math.sin(t)*100:0),580+(messy?Math.cos(t*0.7)*60:0),0.55,{t,rot:messy?t*30:0});s+=pillSeq(t,[[79,'AĞIRLIKSIZ ORTAMDA AĞ? EVET!',null,{bg:'#b8f08a'}],[80,'BİRKAÇ GÜN SONRA: NEREDEYSE NORMAL!']]);return s;}
// 81-92 özet, yardım, final
function oEnd(t){let s=gardenL(t,{branches:1});
  if(t<ST[84]){s+=webL(1450,600,260,5)+spider(1450,600,0.6,{t});s+=bigText('HADİ TOPARLAYALIM!',760,160,80,t,ST[81],{col:'#fff'});
    [['İPEK KESE',Wf(82,'kesesinden')],['RÜZGÂRLA UÇUŞ',Wf(82,'Rüzgârla')],['HER GÜN YENİ AĞ',Wf(82,'yeni')],['BAHÇE BEKÇİSİ',Wf(82,'bahçeyi')],['8 AYAKLI ARAKNİT',Wf(83,'araknit')],['BÖCEK DENGESİ',Wf(83,'dengede')]].forEach(([x,tt],i)=>s+=pill(x,i%2?1000:440,320+Math.floor(i/2)*140,t,tt,{bg:['#f2dc9a','#7ee0ff','#fff','#b8f08a','#ffd23f','#ff9fb3'][i],size:40}));return s;}
  if(t<ST[88]){s+=chapter('NE YAPABİLİRİZ?',t,ST[84],'#b8f08a');s+=spider(1450,780,0.7,{t});if(t>=ST[86]&&t<ST[87])s+=`<g transform="translate(1450,700)"><path d="M-130,-140 L130,-140 L100,120 L-100,120Z" fill="#dff4ff" opacity=".6" stroke="${K}" stroke-width="6"/></g>`;
    s+=pill('KORKMA: ÇOĞU ZARARSIZ',600,300,t,ST[85]+0.2,{bg:'#b8f08a',size:42});if(t>=ST[86])s+=pill('VURMA! BARDAK + KÂĞIT, YETİŞKİNLE',600,440,t,ST[86]+0.2,{bg:'#fff',size:38});if(t>=ST[87])s+=pill('DOKUNMA, AĞI YIRTMA',600,580,t,ST[87]+0.2,{bg:'#ff7a59',col:'#fff',size:42});return s;}
  if(t<ST[90]){s=`<rect width="${VW}" height="${VH}" fill="#fff6e6"/>`;s+=chapter('MİNİ DENEY',t,ST[88],'#ffd23f');const cup=(x,f)=>`<g transform="translate(${x},560) scale(${f},1)"><path d="M0,-90 L140,-120 L140,120 L0,90Z" fill="#ff9fb3" stroke="${K}" stroke-width="7"/></g>`;s+=cup(400,-1)+cup(1520,1)+`<path d="M400,560 L1520,560" stroke="#8a5a32" stroke-width="5"/>`;if(t>=ST[89])for(let i=0;i<5;i++){const x=400+((t*400+i*224)%1120);s+=`<circle cx="${x}" cy="560" r="14" fill="#ffd23f" stroke="${K}" stroke-width="4"/>`;}
    s+=pillSeq(t,[[88,'2 BARDAK + 1 İP'],[89,'SES İPTE TİTREŞİR = AĞ TELEFONU!',null,{bg:'#7ee0ff'}]]);return s;}
  if(t<ST[92]){s=gardenL(t,{dawn:1,branches:1})+webL(960,560,340,5,{dew:1})+spider(960,560,0.6,{t});s+=pill(t<ST[91]?'SABAH ÇİYİNDE: SADECE İZLE':'KÜÇÜK BİR BİLİM İNSANI',960,170,t,t<ST[91]?ST[90]+0.2:ST[91]+0.2,{bg:'#fff',size:48});return s;}
  s+=webL(960,600,300,5,{dew:1})+spider(960,600+Math.sin(t*3)*20,0.8,{t,mouth:1})+conf(t)+bigText('ÖRÜMCEK!',960,200,160,t,ST[92]+0.1,{col:'#ffd23f'});return s;}
runFramesL([[0,oSac],[ST[6]-0.3,oHatch],[ST[14]-0.3,oBalloon],[ST[20]-0.3,oBody],[ST[30]-0.3,oSilk],[ST[43]-0.3,oWeb],[ST[54]-0.3,oHunt],[ST[64]-0.3,oDanger],[ST[70]-0.3,oLife],[ST[78]-0.3,oSpace],[ST[81]-0.3,oEnd]],'ÖRÜMCEK');
