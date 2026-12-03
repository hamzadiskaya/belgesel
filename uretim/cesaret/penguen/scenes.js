setupTimes();
const IY=1400; // buz zemini (penguen ayakları)
function huddle(t,cx,cy,sc,n,rot){let s='';const arr=[];for(let r=0;r<3;r++)for(let i=0;i<n-r*2;i++){arr.push([cx+(i-(n-r*2-1)/2)*95*sc+(r%2)*40*sc,cy-r*60*sc,sc*(0.62-r*0.05),r]);}
  arr.sort((a,b)=>a[1]-b[1]);arr.reverse();arr.reverse();
  for(const [x,y,s2,r] of arr.slice().sort((a,b)=>a[3]-b[3]).reverse()){s+=penguin(x+Math.sin(t*1.2+x)*4*(rot||0),y,s2,{t:t+x,flip:x>cx?1:0});}return s;}
function pIntro(t){
  let s=polar(t,'night',0);
  s+=penguin(540,IY,1.31,{t,waddle:t<2,look:[0,0.2]});
  s+=bigText('İMPARATOR',540,400,120,t,0.5,{col:'#ffd35a',until:E(0)-0.1});
  s+=bigText('PENGUEN',540,520,120,t,0.8,{col:'#fff',until:E(0)-0.1});
  if(t>ST[1]){s+=pill('ANTARKTİKA',540,420,t,W(1,'Antarktika'),{bg:'#9cd2ff',size:72});s+=bigText('EN SOĞUK KITA',540,560,70,t,W(1,'soğuk'),{col:'#fff'});
    const k=pop(t,W(1,'soğuk'),0.4);if(k>0)s+=`<g transform="translate(870,780) scale(${k})"><rect x="-22" y="-150" width="44" height="200" rx="22" fill="#fff" stroke="${K}" stroke-width="7"/><circle cy="70" r="44" fill="#3b82f6" stroke="${K}" stroke-width="7"/><rect x="-10" y="-40" width="20" height="100" fill="#3b82f6"/></g>`;}
  return s;
}
function pEgg(t){ // satır 2-5
  let s=polar(t,'night',0);
  const pass=ease(ph(t,W(2,'verdi')-0.8,W(2,'verdi')+0.6));
  const momGo=ease(ph(t,ST[5],E(5)+0.5));
  // anne
  s+=penguin(lerp(330,-300,momGo),IY,0.95,{t,waddle:momGo>0,egg:pass<=0?1:0,pouch:0,flip:momGo>0?1:0,lean:pass>0&&pass<1?-8:0});
  // yumurta yolculuğu
  if(pass>0&&pass<1) s+=`<ellipse cx="${lerp(330,740,pass)}" cy="${IY-34-Math.sin(pass*Math.PI)*60}" rx="34" ry="42" fill="url(#gEgg)" stroke="${K}" stroke-width="4"/>`;
  const pouch=ph(t,W(3,'kıvrımıyla'),W(3,'kıvrımıyla')+0.6);
  s+=penguin(740,IY,1.25,{t,egg:pass>=1?1:0,pouch:pouch,look:[0,0.6],lean:pass>0&&pass<1?8:0});
  if(t<ST[3]) s+=pill('TEK YUMURTA',540,420,t,W(2,'yumurta'),{bg:'#fff3c4'});
  if(t>ST[3]&&t<ST[4]){s+=pill('AYAKLARIN ÜSTÜNDE',540,420,t,W(3,'ayaklarının'),{bg:'#ffd35a',size:62});
    const k=pop(t,W(3,'kıvrımıyla'),0.4);if(k>0)s+=`<g transform="translate(740,900) scale(${k})"><circle r="150" fill="#fff" stroke="${K}" stroke-width="8"/><path d="M-120,40 L120,40" stroke="#555" stroke-width="16" stroke-linecap="round"/><ellipse cy="-10" rx="44" ry="54" fill="url(#gEgg)" stroke="${K}" stroke-width="5"/><path d="M-110,-50 C-60,-10 60,-10 110,-50 C100,0 50,30 0,30 C-50,30 -100,0 -110,-50Z" fill="#e6ebf0" stroke="${K}" stroke-width="5"/><text y="200" text-anchor="middle" font-size="44" fill="#fff" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">SICAK DERİ KIVRIMI</text></g>`;}
  if(t>ST[4]&&t<ST[5]){s+=pill('BUZA DEĞMESİN!',540,420,t,ST[4]+0.2,{bg:'#ff7a59',col:'#fff'});s+=`<path d="M690,${IY+30} l100,0" stroke="#9cd2ff" stroke-width="10" stroke-dasharray="14 10"/>`;}
  if(t>ST[5]) s+=pill('DENİZE GİDİYOR',540,420,t,W(5,'denize'),{bg:'#7ee0ff'});
  return s;
}
function pStorm(t){ // satır 6-12
  const bl=t<ST[7]?ease(ph(t,ST[6],ST[6]+2))*0.7:(t>ST[11]&&t<ST[12]?0.9:0.35);
  let s=polar(t,'night',bl);
  if(t<ST[7]){
    s+=penguin(540,IY,1.25,{t,egg:1,look:[0,0.6],lean:Math.sin(t*3)*4});
    const k=pop(t,W(6,'eksi'),0.4);if(k>0)s+=`<g transform="translate(540,560) scale(${k})"><rect x="-220" y="-90" width="440" height="170" rx="30" fill="#fff" stroke="${K}" stroke-width="8"/><text y="40" text-anchor="middle" font-size="110" fill="#3b82f6" font-family="B" font-weight="800">-40°C</text></g>`;
    s+=bigText('UUUUU!',540,780,70,t,W(6,'Rüzgar'),{col:'#dff3ff'});
  } else if(t<ST[10]){
    const z=1;s+=huddle(t,540,IY,1.4,6,1);
    if(t<ST[8]) s+=pill('YÜZLERCE BABA',540,420,t,W(7,'Yüzlerce'),{bg:'#ffd35a'});
    if(t>ST[8]&&t<ST[9]){s+=pill('SIRAYLA ISINMA',540,420,t,ST[8]+0.2,{bg:'#9cd2ff'});
      const a=(t-ST[8])*90;s+=`<g transform="translate(540,${IY-200})"><ellipse rx="420" ry="120" fill="none" stroke="#ff7a59" stroke-width="10" stroke-dasharray="30 20" transform="rotate(0)"/><g transform="rotate(${a}) translate(420,0)"><path d="M0,-24 L30,0 L0,24Z" fill="#ff7a59"/></g><g transform="rotate(${a+180}) translate(420,0)"><path d="M0,-24 L30,0 L0,24Z" fill="#ff7a59"/></g></g>`;}
    if(t>ST[9]){s+=`<ellipse cx="540" cy="${IY-260}" rx="300" ry="160" fill="#ff9a3c" opacity="${0.25+0.1*Math.sin(t*3)}" filter="url(#fSoft)"/>`;s+=pill('İÇERİSİ DAHA SICAK',540,420,t,ST[9]+0.2,{bg:'#ffb070',size:62});}
  } else {
    s+=penguin(540,IY,1.25,{t,egg:1,sleep:t>ST[11],look:[0,0.6]});
    if(t<ST[11]){s+=pill('HİÇ YEMEK YOK',540,420,t,W(10,'Hiçbir'),{bg:'#ff7a59',col:'#fff'});
      const k=pop(t,W(10,'iki'),0.4);if(k>0)s+=`<g transform="translate(540,640) scale(${k})"><rect x="-160" y="-120" width="320" height="230" rx="20" fill="#fff" stroke="${K}" stroke-width="8"/><rect x="-160" y="-120" width="320" height="60" rx="20" fill="#ff5b5b" stroke="${K}" stroke-width="8"/><text y="50" text-anchor="middle" font-size="84" fill="${K}" font-family="B" font-weight="800">~2 AY</text></g>`;}
    else s+=zzz(620,IY-560,t)+pill('SABIR',540,420,t,W(11,'sabırla'),{bg:'#b8f08a',size:72});
  }
  return s;
}
function pHatch(t){ // satır 12-17
  let s=polar(t,'night',0.1);
  const hatched=t>W(12,'Çıt')+1.2;
  s+=penguin(400,IY,1.25,{t,egg:hatched?0:1,pouch:hatched?0:1,look:[0.5,0.7],mouth:0});
  if(!hatched){const sh=t>ST[12]?Math.sin(t*30)*4:0;s+=`<g transform="translate(${400+sh},${IY-34})"><ellipse rx="40" ry="50" fill="url(#gEgg)" stroke="${K}" stroke-width="5"/>${t>W(12,'Çıt')?'<path d="M-30,-6 l12,10 l10,-14 l12,12 l10,-10 l12,8" stroke="'+K+'" stroke-width="4" fill="none"/>':''}</g>`;
    if(t>W(12,'Çıt')) s+=bigText('ÇIT! ÇIT!',540,560,110,t,W(12,'Çıt'),{col:'#ffd35a'});}
  else{
    const talk=[13,17].some(i=>t>ST[i]&&t<E(i));
    s+=chick(700,IY,1.06,{t,mouth:talk?Math.abs(Math.sin(t*9))*0.8:0,hop:talk,wave:t<E(13),look:[-0.5,-0.2],shell:t<ST[14]+1});
    if(t>ST[13]+0.3) s+=tag('YAVRU',560,360,t,ST[13]+0.3,'#8b949e');
    if(t>ST[14]&&t<ST[15]) s+=pill('ANNE HENÜZ YOK',540,460,t,W(14,'annesi'),{bg:'#ffb3c6'});
    if(t>ST[15]&&t<ST[17]){s+=pill('KURSAK SÜTÜ',540,460,t,W(15,'Kursağında'),{bg:'#fff3c4',size:66});const k=pop(t,W(15,'besleyici'),0.4);if(k>0)s+=`<g transform="translate(540,680) scale(${k})"><path d="M-40,-80 h80 v40 q50,20 50,80 v80 q0,30 -30,30 h-120 q-30,0 -30,-30 v-80 q0,-60 50,-80Z" fill="#fff" stroke="${K}" stroke-width="7"/><path d="M-80,40 h160 v70 q0,30 -30,30 h-100 q-30,0 -30,-30Z" fill="#ffe9a8"/></g>`;
      if(t>ST[16]) s+=bigText('BİRKAÇ GÜN',540,880,64,t,W(16,'birkaç'),{col:'#fff'});}
  }
  return s;
}
function pMom(t){ // satır 18-21
  let s=polar(t,'day',0);
  const momIn=ease(ph(t,ST[18]+0.3,ST[18]+2.5));
  const dadGo=ease(ph(t,ST[21],E(21)+0.6));
  s+=penguin(lerp(1400,780,momIn),IY,0.95,{t,waddle:momIn<1,flip:1,look:[-0.4,0.5],mouth:t>ST[20]&&t<E(20)?Math.abs(Math.sin(t*6))*0.6:0});
  s+=penguin(lerp(300,-400,dadGo),IY,1.0,{t,waddle:dadGo>0,flip:dadGo>0?1:0,look:[0.5,0.5]});
  s+=chick(lerp(540,620,momIn),IY,0.8,{t,hop:t>W(18,'Annesi')&&t<ST[19],look:[0.5,-0.2]});
  if(t>W(18,'tanıdık')&&t<ST[19]+1){for(let i=0;i<3;i++){const u=((t*0.8+i/3)%1);s+=`<path d="M${1000-u*200},${900-i*30} q20,-30 0,-60" stroke="#ffd35a" stroke-width="8" fill="none" opacity="${1-u}"/>`;}
    s+=bigText('ANNE!',540,560,120,t,W(18,'Annesi'),{col:'#ffb3c6'});}
  if(t>ST[19]&&t<ST[20]){s+=pill('ÖZEL ÇAĞRI',540,420,t,W(19,'çağrısı'),{bg:'#ffd35a',size:70});
    const k=pop(t,W(19,'binlerce'),0.4);if(k>0){s+=`<g opacity=".5">`;for(let i=0;i<10;i++)s+=penguin(80+i*100,1150+(i%2)*20,0.25,{t:t+i});s+=`</g>`;}
    // ses dalgaları
    for(let i=0;i<4;i++){const u=((t*1.2+i/4)%1);s+=`<circle cx="540" cy="760" r="${40+u*200}" fill="none" stroke="#fff" stroke-width="6" opacity="${(1-u)*0.8}"/>`;}
    s+=`<text x="540" y="785" text-anchor="middle" font-size="70" fill="#ffd35a" stroke="${K}" stroke-width="8" paint-order="stroke" font-family="B" font-weight="800">♪♫</text>`;}
  if(t>ST[20]&&t<ST[21]){s+=pill('BALIK + KALAMAR + KRİL',540,420,t,W(20,'balık'),{bg:'#9cd2ff',size:54});
    for(let i=0;i<5;i++){const k=pop(t,W(20,'balık')+i*0.15,0.3);if(k>0)s+=`<g transform="translate(${300+i*120},640) scale(${k})"><ellipse rx="40" ry="20" fill="#9cc7e8" stroke="${K}" stroke-width="5"/><path d="M38,0 l26,-18 v36Z" fill="#9cc7e8" stroke="${K}" stroke-width="5"/><circle cx="-20" cy="-4" r="4"/></g>`;}}
  if(t>ST[21]) s+=pill('SIRA SENDE: DENİZE!',540,420,t,ST[21]+0.2,{bg:'#7ee0ff',size:60});
  return s;
}
function pEnd(t){ // satır 22-24
  let s=polar(t,'day',0);
  if(t<ST[23]){
    s+=penguin(400,IY,1.19,{t,look:[0.3,0.5]})+chick(640,IY,0.94,{t,look:[-0.4,-0.2]})+penguin(860,IY,1.06,{t,flip:1,look:[-0.4,0.5]});
    s+=bigText('HADİ TOPARLAYALIM!',540,380,72,t,ST[22],{col:'#fff'});
    [['YUMURTA AYAKTA',W(22,'Yumurtayı')],['SICAK SARILMA',W(22,'fırtınada')],['AYLARCA SABIR',W(22,'aylarca')]].forEach(([tx,tt],i)=>{s+=pill(tx,540,520+i*140,t,tt,{bg:['#ffd35a','#ffb070','#b8f08a'][i],size:56});});
  } else if(t<ST[24]){
    s+=penguin(540,IY,1.31,{t,look:[0,0.3]});
    const k=pop(t,W(23,'vazgeçmemektir'),0.5);s+=bigText('VAZGEÇME!',540,560,120,t,W(23,'vazgeçmemektir'),{col:'#ffd35a'});
  } else {
    s+=penguin(420,IY,1.25,{t,look:[0.3,0.3]})+chick(680,IY,1.0,{t,hop:1,look:[-0.3,-0.2]});
    for(let i=0;i<14;i++){const u=((t*0.7+rnd(i))%1);s+=`<rect x="${rnd(i+1)*1080}" y="${u*1100-100}" width="18" height="30" fill="${['#ffd166','#ff7a59','#7ee0ff','#b8f08a'][i%4]}" transform="rotate(${u*700+i*40} ${rnd(i+1)*1080} ${u*1100-100})"/>`;}
    s+=bigText('SÜPER BABA!',540,480,130,t,ST[24]+0.1,{col:'#ffd35a'});
  }
  return s;
}
runFrames([[0,pIntro],[ST[2]-0.3,pEgg],[ST[6]-0.3,pStorm],[ST[12]-0.3,pHatch],[ST[18]-0.3,pMom],[ST[22]-0.3,pEnd]],'SABIRLI BABA 🐧');
