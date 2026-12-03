setupTimes();
const GY=1380;
function tallGrass(t,y,col='#c99a45',n=30){let s='';for(let i=0;i<n;i++){const x=i*38+rnd(i)*20-20,h=140+rnd(i+5)*90,sw=Math.sin(t*1.6+i*0.7)*10;s+=`<path d="M${x},${y} Q${x+sw*0.5},${y-h*0.5} ${x+sw},${y-h}" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round"/>`;}return s;}
function cIntro(t){
  let s=sky('day',t)+land('day',t,t*40);
  s+=cheetah(lerp(-300,520,ease(ph(t,0.2,2.0))),GY-150,0.95,{t,walk:t<2?1:0,look:[0.4,0]});
  s+=bigText('ÇİTA',540,430,160,t,0.5,{col:'#ffd98a',until:E(0)-0.1});
  s+=bigText('karadaki en hızlı hayvan',540,540,66,t,1.1,{col:'#fff',until:E(0)-0.1});
  if(t>ST[1]){s+=cheetah(lerp(1300,880,ease(ph(t,ST[1],ST[1]+1.2))),GY-60,0.75,{t,walk:t<ST[1]+1.2?1:0,flip:1});
    s+=pill('1,5 YAŞINDA',540,440,t,W(1,'Bir'),{bg:'#ffd166',size:70,until:E(1)});s+=bigText('ANNE',880,GY-280,54,t,ST[1]+1.2,{col:'#ffb3c6',until:E(1)});}
  return s;
}
function cCub(t){ // satır 2 (sepya geri dönüş)
  let s=sky('sepia',t)+land('sepia',t);
  s+=cheetah(540,GY-110,1.15,{t,cub:1,look:[0.3,-0.2],smile:1});
  s+=pill('KÜÇÜKKEN',540,420,t,ST[2]+0.1,{bg:'#f4d9a8'});
  s+=bigText('DUMANLI GRİ TÜYLER',540,580,64,t,W(2,'dumanlı'),{col:'#fff'});
  s+=`<rect x="20" y="20" width="1040" height="1880" rx="60" fill="none" stroke="#fbefd3" stroke-width="40"/>`;
  return s;
}
function cBody(t){ // satır 3-4
  let s=sky('day',t)+land('day',t);
  if(t<ST[4]){
    s+=cheetah(540,GY-150,1.15,{t,look:[0.5,0]});
    s+=pill('YARIŞ ARABASI GİBİ',540,420,t,ST[3]+0.2,{bg:'#ff7a59',col:'#fff',size:62});
    [['İNCE BACAK',W(3,'İnce'),300,1500],['HAFİF GÖVDE',W(3,'hafif'),540,720],['ESNEK OMURGA',W(3,'esnek'),780,1500]].forEach(([tx,tt,x,y])=>{s+=pill(tx,x,y,t,tt,{bg:'#fff',size:46});});
  } else {
    s+=cam(cheetah(540,GY-150,1.15,{t,look:[0.5,0]}),lerp(1,2.2,ease(ph(t,ST[4],ST[4]+1.4))),770,GY-230);
    s+=pill('GÖZYAŞI ÇİZGİLERİ',540,420,t,ST[4]+0.5,{bg:'#ffd166',size:60});
    const k=pop(t,W(4,'güneşin'),0.4);if(k>0)s+=`<g transform="translate(860,620) scale(${k})"><circle r="70" fill="#ffe14d" stroke="${K}" stroke-width="6"/>${Array.from({length:8},(_,i)=>`<path d="M${Math.cos(i*0.785)*90},${Math.sin(i*0.785)*90} L${Math.cos(i*0.785)*125},${Math.sin(i*0.785)*125}" stroke="#ffb627" stroke-width="10" stroke-linecap="round"/>`).join('')}</g>`;
  }
  return s;
}
function cHunt(t){ // satır 5-11
  const run=t>W(7,'fırlıyorsun');
  const scroll=run?(t-W(7,'fırlıyorsun'))*900:0;
  let s=sky('day',t,scroll*0.2)+land('day',t,scroll);
  // ceylanlar
  let cx=run?lerp(260,560,ph(t,W(7,'fırlıyorsun'),ST[8])):lerp(120,300,ease(ph(t,ST[6],E(6))));
  const gx=run?cx+420:860;
  for(let i=0;i<3;i++) s+=gazelle(gx+i*80,GY-120+i*30,0.75,t+i,run);
  const crouch=t>ST[6]&&!run?1:0;
  s+=cheetah(cx,GY-110,0.95,{t,run:run?1:0,walk:crouch&&t<E(6)?1:0,crouch,look:[0.8,0],lid:crouch?0.3:0});
  if(!run) s+=tallGrass(t,GY+40);
  if(t<ST[6]) s+=pill('CEYLAN SÜRÜSÜ',540,440,t,W(5,'ceylan'),{bg:'#ffd166'});
  if(t>ST[6]&&!run) s+=bigText('sinsi sinsi...',540,560,70,t,W(6,'sinsi'),{col:'#fff'});
  if(run){
    for(let i=0;i<10;i++){const y=GY-300+i*40, x=((i*140-t*2400)%1300+1300)%1300-100;s+=`<path d="M${x},${y} l-180,0" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>`;}
    s+=burst(540,560,220,t,W(7,'fırlıyorsun'),'#ffd166',{until:ST[8]})+bigText('FIRLA!',540,590,120,t,W(7,'fırlıyorsun'),{until:ST[8]});
    if(t>ST[8]&&t<ST[9]){ // hız göstergesi
      const v=ease(ph(t,ST[8],ST[8]+1.2))*100;const a=-210+v*2.4;
      s+=`<g transform="translate(540,560)"><path d="M-200,60 A210,210 0 1 1 200,60" fill="#fff" stroke="${K}" stroke-width="10"/><path d="M-160,40 A170,170 0 1 1 160,40" fill="none" stroke="#ff7a59" stroke-width="22" stroke-dasharray="${v*7.1} 1000"/><path d="M0,0 L${Math.cos(a*Math.PI/180)*150},${Math.sin(a*Math.PI/180)*150}" stroke="${K}" stroke-width="12" stroke-linecap="round"/><circle r="20" fill="${K}"/><text y="120" text-anchor="middle" font-size="90" fill="${K}" font-family="B" font-weight="800">${Math.round(v)}</text><text y="175" text-anchor="middle" font-size="44" fill="${K}" font-family="B" font-weight="800">km/saat</text></g>`;
      if(t>W(8,'otoyolda')) s+=`<g transform="translate(${lerp(1300,700,ph(t,W(8,'otoyolda'),W(8,'otoyolda')+1))},${GY+180})"><rect x="-110" y="-60" width="220" height="70" rx="20" fill="#3b82f6" stroke="${K}" stroke-width="6"/><path d="M-70,-60 L-40,-110 L50,-110 L80,-60Z" fill="#9bd0ff" stroke="${K}" stroke-width="6"/><circle cx="-60" cy="12" r="26" fill="#333" stroke="${K}" stroke-width="5"/><circle cx="60" cy="12" r="26" fill="#333" stroke="${K}" stroke-width="5"/></g>`;
    }
    if(t>ST[9]&&t<ST[10]){s+=pill('KUYRUK = DÜMEN',540,440,t,W(9,'dümen'),{bg:'#7ee0ff'});s+=`<path d="M${cx-280},${GY-260} q-60,40 -20,100" stroke="#ff7a59" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M${cx-310},${GY-160} l8,-34 l26,22Z" fill="#ff7a59"/>`;}
    if(t>ST[10]&&t<ST[11]){s+=pill('KRAMPON GİBİ PENÇE',540,440,t,W(10,'krampon')-0.8,{bg:'#b8f08a',size:58});
      const k=pop(t,W(10,'futbol'),0.4);if(k>0)s+=`<g transform="translate(540,700) scale(${k})"><path d="M-130,0 Q-130,-70 -40,-80 L60,-60 Q140,-40 140,10 L140,30 L-130,30Z" fill="#ff5b5b" stroke="${K}" stroke-width="8"/>${[-100,-50,0,50,100].map(x=>`<rect x="${x-10}" y="30" width="20" height="30" rx="6" fill="#fff" stroke="${K}" stroke-width="5"/>`).join('')}</g>`;}
    if(t>ST[11]){s+=pill('SADECE ~300 METRE',540,440,t,W(11,'üç'),{bg:'#ffb070',size:60});
      const k=ph(t,ST[11]+0.5,E(11));s+=`<g transform="translate(140,640)"><rect width="800" height="50" rx="25" fill="#fff" stroke="${K}" stroke-width="6"/><rect x="6" y="6" width="${(1-k)*788}" height="38" rx="19" fill="${k>0.7?'#ff5b5b':'#7ac74f'}"/><text x="400" y="110" text-anchor="middle" font-size="48" fill="#fff" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">ENERJİ</text></g>`;}
  }
  return s;
}
function cHyena(t){ // satır 12-19
  let s=sky('dusk',t)+land('dusk',t);
  s+=`<g transform="translate(560,${GY+20})"><ellipse rx="80" ry="38" fill="#c9524a" stroke="${K}" stroke-width="6"/><path d="M40,-10 l60,-30" stroke="#f3ead2" stroke-width="22" stroke-linecap="round"/><circle cx="104" cy="-44" r="16" fill="#f3ead2" stroke="${K}" stroke-width="5"/></g>`;
  const leave=ease(ph(t,W(18,'uzaklaşıyorsun')-0.3,E(18)+0.8));
  const tired=t<ST[13];
  s+=cheetah(lerp(330,-400,leave),GY-110,0.85,{t,walk:leave>0&&leave<1?1:0,flip:leave>0?1:0,mouth:tired?0.4+0.3*Math.sin(t*12):0,look:t>ST[13]?[0.8,0]:[0,0.3],lid:tired?0.3:0});
  const hin=ease(ph(t,ST[14]-0.5,ST[14]+1)), hx=lerp(1400,930,hin)-ease(ph(t,ST[19],E(19)))*180;
  const talk=[14,19].some(i=>t>ST[i]&&t<E(i));
  if(t>ST[13]-0.5) s+=hyena(hx,GY-120,0.85,{t,flip:1,laugh:talk,walk:hin>0&&hin<1?1:0});
  s+=tallGrass(t,GY+60,'#5a4636',12);
  if(tired) s+=bigText('HAH HAH...',330,GY-360,60,t,W(12,'Nefes'),{col:'#fff'});
  if(t>ST[13]&&t<ST[14]) s+=bigText('Hİ Hİ Hİ!',760,560,100,t,W(13,'kahkaha'),{col:'#ffd166'});
  if(t>ST[14]+0.4&&t<ST[19]) s+=tag('SIRTLAN',600,360,t,ST[14]+0.4,'#8a714f');
  if(t>ST[15]&&t<ST[16]){s+=pill('GÜÇLÜ + GRUP',540,440,t,W(15,'güçlü'),{bg:'#ffb070'});for(let i=0;i<2;i++)s+=`<g opacity=".55">${hyena(1000+i*140,GY-330-i*40,0.45,{t,flip:1})}</g>`;}
  if(t>ST[16]&&t<ST[18]){
    const k1=pop(t,W(16,'hızlısın'),0.4),k2=pop(t,W(16,'güçlü'),0.4);
    if(k1>0)s+=`<g transform="translate(320,620) scale(${k1})"><circle r="110" fill="#b8f08a" stroke="${K}" stroke-width="8"/><text y="20" text-anchor="middle" font-size="60" font-family="B" font-weight="800">HIZ</text><path d="M-30,60 l30,30 l60,-70" stroke="#2d7a1f" stroke-width="16" fill="none" stroke-linecap="round"/></g>`;
    if(k2>0)s+=`<g transform="translate(760,620) scale(${k2})"><circle r="110" fill="#ffc6c6" stroke="${K}" stroke-width="8"/><text y="20" text-anchor="middle" font-size="60" font-family="B" font-weight="800">GÜÇ</text><path d="M-40,50 l80,60 M40,50 l-80,60" stroke="#c0392b" stroke-width="16" stroke-linecap="round"/></g>`;
    if(t>ST[17]) s+=pill('YARALANMA = KOŞAMAMA',540,440,t,ST[17]+0.2,{bg:'#ff7a59',col:'#fff',size:54});
  }
  if(t>ST[18]&&t<ST[20]) s+=pill('AKILLI KARAR',540,440,t,W(18,'akıllıca'),{bg:'#7ee0ff',size:70});
  return s;
}
function cEnd(t){ // satır 20-24
  const dawn=t>ST[20]+1;
  let s=sky(dawn?'dawn':'dusk',t)+land(dawn?'dawn':'dusk',t,t>ST[21]?0:t*200);
  if(t<ST[21]){s+=cheetah(540,GY-150,1.0,{t,run:dawn?1:0,look:[0.5,0],smile:1});s+=bigText('YARIN YİNE KOŞ!',540,520,84,t,W(20,'Yarın'),{col:'#ffd166'});}
  else if(t<ST[23]){
    s+=cheetah(540,GY-150,1.0,{t,look:[0.4,0],smile:1});
    s+=bigText('HADİ TOPARLAYALIM!',540,380,72,t,ST[21],{col:'#fff'});
    [['HAFİF GÖVDE',W(21,'Hafif')],['DÜMEN KUYRUK',W(21,'dümen')],['KRAMPON PENÇE',W(21,'krampon')],['AKILLI KAFA',W(22,'akıllı')]].forEach(([tx,tt],i)=>{s+=pill(tx,i%2?770:310,520+Math.floor(i/2)*140,t,tt,{bg:['#ffd166','#7ee0ff','#b8f08a','#ffb3c6'][i],size:50});});
  } else if(t<ST[24]){
    s+=cheetah(540,GY-150,1.0,{t,look:[0,-0.3]});
    s+=pill('BİRKAÇ BİN ÇİTA KALDI',540,440,t,ST[23]+0.2,{bg:'#ff7a59',col:'#fff',size:56});
    const k=pop(t,W(23,'korumak'),0.5);if(k>0)s+=`<g transform="translate(540,700) scale(${k})"><path d="M0,60 C-110,-10 -80,-110 0,-60 C80,-110 110,-10 0,60Z" fill="#ff5b7a" stroke="${K}" stroke-width="8"/><text y="140" text-anchor="middle" font-size="52" fill="#fff" stroke="${K}" stroke-width="7" paint-order="stroke" font-family="B" font-weight="800">ONLARI KORUYALIM</text></g>`;
  } else {
    s+=cheetah(540,GY-150,1.05,{t,look:[0.3,-0.1],smile:1});
    for(let i=0;i<14;i++){const u=((t*0.7+rnd(i))%1);s+=`<rect x="${rnd(i+1)*1080}" y="${u*1100-100}" width="18" height="30" fill="${['#ffd166','#ff7a59','#7ee0ff','#b8f08a'][i%4]}" transform="rotate(${u*700+i*40} ${rnd(i+1)*1080} ${u*1100-100})"/>`;}
    s+=bigText('ÇİTA!',540,480,170,t,ST[24]+0.1,{col:'#ffd98a'});
  }
  return s;
}
runFrames([[0,cIntro],[ST[2]-0.3,cCub],[ST[3]-0.3,cBody],[ST[5]-0.3,cHunt],[ST[12]-0.3,cHyena],[ST[20]-0.3,cEnd]],'SÜPER HIZ 🐆');
