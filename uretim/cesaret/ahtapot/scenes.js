setupTimes();
const SB=1360; // deniz tabanı
function aIntro(t){
  let s=underwater(t);
  s+=rock(820,SB+20,1.0);
  const sw=ease(ph(t,0.2,2.5));
  s+=octopus(lerp(-200,500,sw),lerp(500,820,sw),0.95,{t,swim:t<2.5?1:0,look:[0.3,0.2]});
  s+=bigText('AHTAPOT',540,420,140,t,0.6,{col:'#ffb07a',until:E(0)-0.2});
  s+=bigText('kılık değiştirme ustası',540,530,70,t,1.2,{col:'#fff',until:E(0)-0.2});
  if(t>ST[1]){s+=pill('6 AYLIK',540,420,t,W(1,'Altı'),{bg:'#ffd166',size:72,until:E(1)});s+=bigText('YUVA',820,SB-330,60,t,W(1,'yuvada'),{col:'#fff',until:E(1)});}
  return s;
}
function aBody(t){ // satır 2-3
  let s=underwater(t);
  const z=1+0.1*ease(ph(t,ST[2],ST[2]+2));
  s+=cam(octopus(540,820,1.15,{t,look:[0,0.3]}),z,540,900);
  if(t<ST[3]){
    s+=pill('8 KOL',540,420,t,W(2,'Sekiz'),{bg:'#ffb07a',size:72});
    s+=bigText('YÜZLERCE VANTUZ',540,560,62,t,W(2,'yüzlerce'),{col:'#fff'});
    const k=pop(t,W(2,'tadını'),0.4);
    if(k>0)s+=`<g transform="translate(830,1180) scale(${k})"><circle r="120" fill="#fff" stroke="${K}" stroke-width="8"/><circle r="60" fill="#ffd3b8" stroke="${K}" stroke-width="6"/><circle r="28" fill="#f7b090" stroke="${K}" stroke-width="4"/><text y="168" text-anchor="middle" font-size="46" fill="#fff" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">TAT ALIR!</text></g>`;
  } else {
    // üç kalp atıyor
    for(let i=0;i<3;i++){const k=pop(t,W(3,'üç')+i*0.25,0.35);if(k<=0)continue;const b=1+Math.max(0,Math.sin(t*9+i))*0.15;
      s+=`<g transform="translate(${360+i*180},500) scale(${k*b})"><path d="M0,30 C-70,-20 -50,-80 0,-50 C50,-80 70,-20 0,30Z" fill="#ff5b7a" stroke="${K}" stroke-width="7"/></g>`;}
    s+=pill('3 KALP',540,360,t,W(3,'üç'),{bg:'#ff9fb3'});
    const k=pop(t,W(3,'mavi'),0.4);if(k>0)s+=`<g transform="translate(540,660) scale(${k})"><path d="M0,-60 C30,-20 45,10 45,30 C45,58 24,76 0,76 C-24,76 -45,58 -45,30 C-45,10 -30,-20 0,-60Z" fill="#3b82f6" stroke="${K}" stroke-width="7"/></g>`+bigText('MAVİ KAN',540,800,64,t,W(3,'mavi')+0.2,{col:'#8ec5ff'});
  }
  return s;
}
function aHunt(t){ // satır 4-6
  let s=underwater(t);
  const grab=ph(t,W(5,'hop'),W(5,'hop')+0.3);
  const cx=lerp(760,560,grab);
  if(grab<1||t<W(5,'Afiyet')) s+=crab(cx,SB+30-grab*120,0.9,t);
  const ox=lerp(260,470,ease(ph(t,ST[5],W(5,'hop'))));
  s+=octopus(ox,lerp(880,SB-330,ease(ph(t,ST[5],W(5,'hop')))),0.9,{t,look:[0.6,0.5],mouth:t>W(5,'Afiyet')?Math.abs(Math.sin(t*8))*0.5:0});
  if(t<ST[5]) s+=pill('KARNIN AÇ',540,420,t,ST[4]+0.2,{bg:'#ffd166'});
  if(t>W(5,'hop')) s+=burst(620,SB-140,120,t,W(5,'hop'),'#ffd166',{until:W(5,'hop')+0.8})+bigText('HOP!',620,SB-115,80,t,W(5,'hop'),{until:W(5,'hop')+0.8});
  if(t>ST[6]){const sh=ease(ph(t,ST[6],E(6)));s+=`<ellipse cx="${lerp(1400,700,sh)}" cy="700" rx="520" ry="200" fill="#000" opacity="${0.35*sh}"/>`;s+=bigText('!',540,520,180,t,W(6,'gölge'),{col:'#ff7a59'});}
  return s;
}
function aShark(t){ // satır 7-12 : kamuflaj
  let s=underwater(t);
  s+=rock(560,SB+40,1.45);
  const camo=ease(ph(t,W(9,'göz'),W(9,'göz')+0.8)), bumps=ease(ph(t,W(10,'pütür'),W(10,'pütür')+0.6));
  const found=t>W(12,'Fark');
  s+=octopus(560,SB-200,0.85,{t,col:camo,bumps:bumps*1,look:[0.6,-0.2],blush:camo>0.5?0:1,peek:found});
  const shx=t<ST[12]?lerp(1500,780,ease(ph(t,ST[7],ST[7]+2))):lerp(780,700,ph(t,ST[12],ST[12]+1.5));
  const sy=t<ST[12]?560+Math.sin(t)*20:lerp(560,820,ease(ph(t,ST[12],ST[12]+1.5)));
  const ex=t>ST[11]&&t<ST[12]?'search':'sly';
  const talk=[7,11].some(i=>t>ST[i]&&t<E(i));
  s+=shark(shx,sy,0.85,{t,flip:1,expr:ex,mouth:talk?Math.abs(Math.sin(t*8))*0.8:0});
  if(t>ST[7]+0.3) s+=tag('KÖPEKBALIĞI',80,360,t,ST[7]+0.3,'#5d7587');
  if(t>ST[9]&&t<ST[11]) s+=pill('RENK DEĞİŞTİR!',540,520,t,ST[9]+0.2,{bg:'#b8f08a'});
  if(t>W(10,'pütür')&&t<ST[11]) s+=bigText('PÜTÜR PÜTÜR',540,640,64,t,W(10,'pütür'),{col:'#fff'});
  if(t>ST[9]&&t<ST[10]){ // renk keseleri büyüteç
    const k=pop(t,ST[9]+0.4,0.4)*(1-ph(t,E(9)-0.3,E(9)));if(k>0){s+=`<g transform="translate(830,820) scale(${k})"><circle r="140" fill="#fff" stroke="${K}" stroke-width="8"/>`;
      for(let i=0;i<9;i++){const a=i*0.7, r=40+(i%3)*30;const sz=12+8*Math.abs(Math.sin(t*4+i));s+=`<circle cx="${(Math.cos(a)*r).toFixed(0)}" cy="${(Math.sin(a)*r).toFixed(0)}" r="${sz.toFixed(1)}" fill="${['#e5532f','#ffb627','#6f655b'][i%3]}" stroke="${K}" stroke-width="2"/>`;}
      s+=`<text y="190" text-anchor="middle" font-size="40" fill="#fff" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">RENK KESELERİ</text></g>`;}}
  if(t>ST[11]&&t<ST[12]) s+=bigText('?',shx-260,sy-200,150,t,ST[11]+0.3,{col:'#ffd166'});
  if(found) s+=burst(560,SB-330,100,t,W(12,'Fark'),'#ff7a59')+bigText('EYVAH!',560,SB-310,64,t,W(12,'Fark'));
  return s;
}
function aInk(t){ // satır 13-15
  let s=underwater(t);
  s+=rock(560,SB+40,1.45);
  const inkT=W(13,'Fışşş'), go=ph(t,ST[15],E(15));
  const ox=lerp(560,-200,ease(go)), oy=lerp(SB-200,700,ease(go));
  s+=shark(700,820,0.85,{t,flip:1,expr:t>ST[14]?'blind':'sly',mouth:(t>ST[14]&&t<E(14))?Math.abs(Math.sin(t*8))*0.8:0});
  if(t>inkT){const u=ph(t,inkT,inkT+1.2);for(let i=0;i<14;i++){const a=i*0.9, r=lerp(20,170+rnd(i)*90,ease(u));s+=`<circle cx="${(620+Math.cos(a)*r*1.2).toFixed(0)}" cy="${(SB-260+Math.sin(a)*r*0.8).toFixed(0)}" r="${(lerp(20,95,u)+rnd(i+3)*40).toFixed(0)}" fill="url(#gInk)" opacity="${(0.9-0.6*ph(t,ST[15]+1.5,ST[15]+4))}"/>`;}
    s+=bigText('FIŞŞŞ!',540,560,120,t,inkT,{col:'#c8b6ff',until:ST[14]});}
  s+=octopus(ox,oy,0.85,{t,swim:go>0?1:0,col:Math.max(0,1-ph(t,inkT,inkT+0.5)),look:[-0.6,0]});
  if(t>ST[15]){s+=pill('ROKET GİBİ!',540,440,t,W(15,'roket'),{bg:'#7ee0ff'});for(let i=0;i<6;i++){const u=((t*2+i/6)%1);s+=`<circle cx="${(ox+80+u*200).toFixed(0)}" cy="${(oy+60+u*80).toFixed(0)}" r="${10+u*20}" fill="none" stroke="#fff" stroke-width="4" opacity="${1-u}"/>`;}}
  return s;
}
function aHole(t){ // satır 16-20
  let s=underwater(t);
  s+=`<g transform="translate(560,${SB+40})"><path d="M-540,0 C-540,-500 -300,-640 0,-650 C300,-640 540,-500 540,0Z" fill="#7b7065" stroke="${K}" stroke-width="8"/></g>`;
  s+=`<ellipse cx="560" cy="${SB-260}" rx="60" ry="46" fill="#1a1410" stroke="${K}" stroke-width="7"/>`;
  const sq=ease(ph(t,ST[18],E(18))), inside=sq>0.95;
  if(!inside){const ox=lerp(300,560,ease(ph(t,ST[17],ST[18]))), oy=lerp(820,SB-260,ease(ph(t,ST[17],ST[18])));
    s+=`<g opacity="${1-sq*0.9}">${octopus(ox,oy-sq*30,0.75*(1-sq*0.75),{t,squish:sq,look:[0.6,0.4]})}</g>`;}
  else s+=eye(540,SB-262,12,{look:[0.6,0]})+eye(580,SB-262,12,{look:[0.6,0]});
  const shx=t<ST[19]?820:lerp(820,1600,ease(ph(t,ST[20],E(20)+0.5)));
  s+=shark(shx,560,0.75,{t,flip:t<ST[20]?1:0,expr:t>ST[19]?'bye':'sly',mouth:(t>ST[19]&&t<E(19))?Math.abs(Math.sin(t*8))*0.7:0});
  if(t<ST[17]) s+=pill('KÜÇÜCÜK DELİK',540,440,t,ST[16]+0.2,{bg:'#ffd166'});
  if(t>ST[17]&&t<ST[18]){s+=pill('KEMİK YOK!',540,440,t,W(17,'kemik'),{bg:'#b8f08a'});
    const k=pop(t,W(17,'gagaya'),0.4);if(k>0)s+=`<g transform="translate(830,1000) scale(${k})"><circle r="110" fill="#fff" stroke="${K}" stroke-width="8"/><path d="M-40,-30 Q10,-60 50,-10 Q20,10 -30,6Z M-40,10 Q0,40 40,10" fill="#3a2a1e" stroke="${K}" stroke-width="5"/><text y="160" text-anchor="middle" font-size="44" fill="#fff" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">GAGA</text></g>`;}
  if(t>ST[18]&&t<ST[19]) s+=bigText('SÜZÜL!',540,560,100,t,W(18,'süzülüyorsun'),{col:'#fff'});
  if(t>ST[19]) s+=tag('KÖPEKBALIĞI',80,360,t,ST[19]+0.1,'#5d7587');
  if(t>ST[20]) s+=bigText('HOŞÇA KAL!',540,700,90,t,ST[20]+0.2,{col:'#ffd166'});
  return s;
}
function aEnd(t){ // satır 21-25
  let s=underwater(t);
  s+=rock(830,SB+20,0.9);
  if(t<ST[23]){
    const icons=[['RENK',W(21,'Renk'),'#b8f08a'],['KAYA',W(21,'kaya'),'#cfc6bb'],['MÜREKKEP',W(22,'Mürekkep'),'#c8b6ff'],['ROKET',W(22,'roket'),'#7ee0ff'],['DELİK',W(22,'delikten'),'#ffd166']];
    icons.forEach(([tx,tt,c],i)=>{s+=pill(tx,i%2?760:320,520+Math.floor(i/2)*150,t,tt,{bg:c,size:56});});
    s+=octopus(540,1050,0.85,{t,col:0.5+0.5*Math.sin(t*2),look:[0,0.2]});
    s+=bigText('HADİ TOPARLAYALIM!',540,380,72,t,ST[21],{col:'#fff'});
  } else if(t<ST[25]){
    // kavanoz
    s+=`<g transform="translate(540,960)"><rect x="-150" y="-180" width="300" height="300" rx="40" fill="#cfefff" opacity=".55" stroke="${K}" stroke-width="8"/><rect x="-160" y="${-230-ease(ph(t,W(23,'kavanoz'),W(23,'kavanoz')+1.5))*120}" width="320" height="60" rx="14" fill="#ff7a59" stroke="${K}" stroke-width="7" transform="rotate(${ease(ph(t,W(23,'kavanoz'),W(23,'kavanoz')+1.5))*-25})"/></g>`;
    s+=octopus(540,980,0.55,{t,look:[0,-0.6]});
    s+=pill('ÇOK ZEKİ',540,420,t,W(23,'zeki'),{bg:'#ffd166',size:72});
    if(t>ST[24]) s+=bigText('AKILLI OLMAK = GÜÇ',540,560,66,t,W(24,'akıllı'),{col:'#fff'});
  } else {
    s+=octopus(540,860,1.05,{t,look:[0,0.3],mouth:0});
    for(let i=0;i<14;i++){const u=((t*0.7+rnd(i))%1);s+=`<rect x="${rnd(i+1)*1080}" y="${u*1100-100}" width="18" height="30" fill="${['#ffd166','#ff7a59','#7ee0ff','#b8f08a'][i%4]}" transform="rotate(${u*700+i*40} ${rnd(i+1)*1080} ${u*1100-100})"/>`;}
    s+=bigText('AHTAPOT!',540,460,140,t,ST[25]+0.1,{col:'#ffb07a'});
  }
  return s;
}
runFrames([[0,aIntro],[ST[2]-0.3,aBody],[ST[4]-0.3,aHunt],[ST[7]-0.3,aShark],[ST[13]-0.3,aInk],[ST[16]-0.3,aHole],[ST[21]-0.3,aEnd]],'KILIK USTASI 🐙');
