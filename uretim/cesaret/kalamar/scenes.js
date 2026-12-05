setupTimes();
const Wf=(i,sub)=>TX[i].indexOf(sub)>=0?W(i,sub):ST[i]+0.3;
function confetti(t){let s='';for(let i=0;i<14;i++){const u=((t*0.7+rnd(i))%1);s+=`<rect x="${rnd(i+1)*1080}" y="${u*1100-100}" width="18" height="30" fill="${['#ffd166','#ff7a59','#7ee0ff','#b8f08a'][i%4]}" transform="rotate(${u*700+i*40} ${rnd(i+1)*1080} ${u*1100-100})"/>`;}return s;}
function kIntro(t){ // 0
  let s=deep(t,0.6);
  const up=ease(ph(t,0.1,2.5));
  s+=squid(540,lerp(2300,1150,up),0.9,{t,swim:up<1?1:0,look:[0,-0.3]});
  s+=bigText('DEV KALAMAR',540,420,130,t,0.6,{col:'#ff8a6a'});
  s+=bigText('okyanusun gizemli devi',540,530,66,t,1.3,{col:'#bafcff'});
  return s;
}
function kBaby(t){ // 1
  let s=deep(t,0.6);
  const k=pop(t,ST[1]+0.2,0.5);
  s+=`<g transform="translate(540,880) scale(${k})"><circle r="300" fill="#0b2a4a" stroke="#fff" stroke-width="12"/>${squid(-60,40,0.22,{t,look:[0.5,0]})}<circle cx="140" cy="120" r="14" fill="#fffaf0" stroke="${K}" stroke-width="5" transform="rotate(-20 140 120)"/><text x="140" y="200" text-anchor="middle" font-size="40" fill="#fff" font-family="B" font-weight="800">kum tanesi</text></g>`;
  s+=pill('YAVRUYKEN',540,420,t,ST[1]+0.1,{bg:'#ffd166',size:72});
  s+=bigText('MİNİCİK!',540,1300,90,t,Wf(1,'minicik'),{col:'#fff'});
  return s;
}
function kSize(t){ // 2
  let s=deep(t,0.5);
  const g=ease(ph(t,ST[2],ST[2]+2.5));
  s+=`<g transform="translate(540,980) rotate(-90)">${squid(0,0,lerp(0.3,0.95,g),{t,look:[0,0.3]})}</g>`;
  s+=bus(540,1330,0.85);
  s+=pill('OKUL OTOBÜSÜ KADAR!',540,420,t,Wf(2,'otobüsü'),{bg:'#ffc83d',size:62});
  if(t>ST[2]) s+=bigText('ÇOK HIZLI BÜYÜDÜN',540,560,64,t,Wf(2,'büyüdün'),{col:'#fff'});
  return s;
}
function kArms(t){ // 3-5
  let s=deep(t,0.5);
  s+=squid(540,980,0.95,{t,look:[0,0.4],grab:t>ST[3]&&t<ST[4]?ph(t,ST[3],ST[3]+1):0});
  if(t<ST[4]){
    s+=pill('8 KOL',300,420,t,Wf(3,'Sekiz'),{bg:'#ff8a6a',size:64});
    s+=pill('+ 2 AVLAMA KOLU',720,420,t,Wf(3,'iki'),{bg:'#ffd166',size:52});
    s+=bigText('= 10 KOL!',540,580,110,t,Wf(3,'Toplam'),{col:'#fff'});
  } else if(t<ST[5]){
    const k=pop(t,ST[4]+0.2,0.45);
    if(k>0){s+=`<g transform="translate(540,640) scale(${k})"><circle r="230" fill="#fff" stroke="${K}" stroke-width="10"/><circle r="140" fill="#ffd3c4" stroke="${K}" stroke-width="8"/><circle r="80" fill="#f2a58e" stroke="${K}" stroke-width="6"/>`;
      for(let i=0;i<18;i++){const a=i/18*Math.PI*2;s+=`<path d="M${Math.cos(a)*118},${Math.sin(a)*118} L${Math.cos(a+0.08)*142},${Math.sin(a+0.08)*142} L${Math.cos(a+0.17)*118},${Math.sin(a+0.17)*118}Z" fill="#fff" stroke="${K}" stroke-width="3"/>`;}
      s+=`<text y="300" text-anchor="middle" font-size="50" fill="#fff" stroke="${K}" stroke-width="7" paint-order="stroke" font-family="B" font-weight="800">DİŞLİ VANTUZ</text></g>`;}
  } else {
    for(let i=0;i<3;i++){const k=pop(t,Wf(5,'üç')+i*0.25,0.35);if(k<=0)continue;const b=1+Math.max(0,Math.sin(t*9+i))*0.15;s+=`<g transform="translate(${360+i*180},520) scale(${k*b})"><path d="M0,30 C-70,-20 -50,-80 0,-50 C50,-80 70,-20 0,30Z" fill="#ff5b7a" stroke="${K}" stroke-width="7"/></g>`;}
    s+=pill('3 KALP',540,380,t,Wf(5,'üç'),{bg:'#ff9fb3'});
    const k=pop(t,Wf(5,'mavi'),0.4);if(k>0)s+=`<g transform="translate(540,700) scale(${k})"><path d="M0,-60 C30,-20 45,10 45,30 C45,58 24,76 0,76 C-24,76 -45,58 -45,30 C-45,10 -30,-20 0,-60Z" fill="#3b82f6" stroke="#fff" stroke-width="7"/></g>`+bigText('MAVİ KAN',540,840,64,t,Wf(5,'mavi')+0.2,{col:'#8ec5ff'});
  }
  return s;
}
function kEyes(t){ // 6-8
  let s=deep(t,t>ST[8]?1:0.35);
  const z=t<ST[7]?lerp(1,2.4,ease(ph(t,ST[6],ST[6]+1.6))):lerp(2.4,1,ease(ph(t,ST[7],ST[7]+1.2)));
  s+=cam(squid(540,1100,0.9,{t,look:[Math.sin(t*0.8)*0.6,0.2]}),z,540,1125);
  if(t<ST[7]){s+=pill('EN BÜYÜK GÖZLER!',540,420,t,Wf(6,'büyük'),{bg:'#ffd166',size:66});
    const k=pop(t,Wf(6,'tabak'),0.45);if(k>0)s+=`<g transform="translate(540,650) scale(${k})"><ellipse rx="170" ry="60" fill="#fff" stroke="${K}" stroke-width="8"/><ellipse rx="110" ry="36" fill="#eef3f7" stroke="#c7d0d8" stroke-width="5"/><text y="120" text-anchor="middle" font-size="54" fill="#fff" stroke="${K}" stroke-width="7" paint-order="stroke" font-family="B" font-weight="800">TABAK KADAR!</text></g>`;}
  else if(t<ST[8]){s+=`<rect width="1080" height="1920" fill="#000" opacity="${0.45*ph(t,ST[7],ST[7]+1)}"/>`;s+=pill('ZİFİRİ KARANLIK',540,420,t,ST[7]+0.2,{bg:'#2b3a55',col:'#fff'});}
  else {s+=jelly(220,600,0.7,t)+jelly(860,760,0.55,t+2,'#d86bff')+jelly(300,1500,0.45,t+1);s+=pill('KENDİ IŞIĞINI ÜRETİR',540,420,t,Wf(8,'ışığını'),{bg:'#7ee0ff',size:56});}
  return s;
}
function kWhale(t){ // 9-16
  const glow=t>ST[13]?1:0.4;
  let s=deep(t,glow);
  const wIn=ease(ph(t,ST[9],ST[10]+0.5));
  const wx=lerp(1700,700,wIn), wy=520;
  const talk=t>ST[11]&&t<E(11)||t>ST[16]&&t<E(16);
  // balinanın etrafındaki ışıklı canlılar (13-14)
  if(t>ST[13]){for(let i=0;i<10;i++){const a=i/10*Math.PI*2+t*0.5,b=0.6+0.4*Math.sin(t*6+i);s+=`<circle cx="${(wx+Math.cos(a)*420).toFixed(0)}" cy="${(wy+Math.sin(a)*200).toFixed(0)}" r="60" fill="url(#gBio)" opacity="${b.toFixed(2)}"/>`;}}
  s+=whale(wx,wy,0.75,{t,flip:1,expr:t>ST[16]?'search':'sly',mouth:talk?Math.abs(Math.sin(t*6))*0.8:0});
  if(t>ST[11]) s+=sonar(wx-300,wy+40,t,ST[11],-1);
  const esc=ease(ph(t,Wf(15,'roket')-0.4,E(15)+0.3));
  s+=squid(lerp(500,-420,esc),lerp(1250,500,esc),0.7,{t,swim:esc>0?1:0,rot:lerp(0,-55,esc),look:t>ST[13]&&t<ST[15]?[0.7,-0.8]:[0.3,-0.5],scared:t>ST[9]&&t<ST[15]});
  if(esc>0){for(let i=0;i<8;i++){const u=((t*2+i/8)%1);s+=`<circle cx="${(lerp(500,-420,esc)+250+u*200).toFixed(0)}" cy="${(lerp(1250,500,esc)+300+u*150).toFixed(0)}" r="${10+u*24}" fill="none" stroke="#dff7ff" stroke-width="4" opacity="${1-u}"/>`;}}
  if(t>ST[10]+0.2&&t<ST[17]) s+=tag('KAŞALOT',560,320,t,ST[10]+0.2,'#4b525c');
  if(t>ST[9]&&t<ST[10]) s+=bigText('!',540,900,200,t,Wf(9,'kocaman'),{col:'#ff7a59'});
  if(t>ST[11]&&t<ST[13]) s+=bigText('KLİK KLİK',540,980,80,t,ST[11]+0.1,{col:'#9ff0ff'});
  if(t>ST[12]&&t<ST[13]) s+=pill('SESLE YÖN BULMA',540,420,t,ST[12]+0.2,{bg:'#9ff0ff',size:60});
  if(t>ST[13]&&t<ST[15]) s+=pill('IŞIKLAR = UYARI!',540,420,t,ST[13]+0.3,{bg:'#7ee0ff',size:62});
  if(t>ST[14]&&t<ST[15]) s+=bigText('ERKEN FARK ET!',540,1000,78,t,Wf(14,'uzaktan'),{col:'#ffd166'});
  if(t>ST[15]) s+=bigText('ROKET GİBİ!',540,1050,96,t,Wf(15,'roket'),{col:'#fff',until:ST[16]+0.5});
  if(t>ST[16]) s+=bigText('?',wx-200,wy-220,150,t,ST[16]+0.3,{col:'#ffd166'});
  return s;
}
function kFight(t){ // 17-21
  const up=t>ST[20]?ease(ph(t,ST[20],E(21)+0.5)):0;
  let s=deep(t,0.5,{top:t>ST[20]});
  const wy=lerp(1150,700,up), wx=lerp(660,-900,up);
  s+=whale(wx,wy,0.75,{t,flip:1,expr:t>ST[19]?'tired':'search',scars:t>ST[18]?ph(t,ST[18],ST[18]+1):0,mouth:(t>ST[19]&&t<E(19))?Math.abs(Math.sin(t*6))*0.7:0});
  const fade=t>ST[21]?ph(t,ST[21],E(21)+0.5):0;
  s+=`<g opacity="${1-fade*0.85}">${squid(460,650-fade*80,0.62,{t,grab:t<ST[19]?1:0,look:[0.4,0.7]})}</g>`;
  if(t<ST[18]) s+=pill('KARŞI KOY!',760,300,t,ST[17]+0.2,{bg:'#ff7a59',col:'#fff'})+burst(700,880,110,t,Wf(17,'vantuzlarınla'),'#ffd166',{until:ST[18]});
  if(t>ST[18]&&t<ST[19]){s+=pill('VANTUZ İZLERİ',760,300,t,Wf(18,'izler'),{bg:'#ffd166'});s+=bigText('KOLAY LOKMA DEĞİL!',540,1380,66,t,Wf(18,'kolay'),{col:'#fff'});}
  if(t>ST[19]&&t<ST[21]) s+=tag('KAŞALOT',560,1320,t,ST[19]+0.1,'#4b525c');
  if(t>ST[20]&&t<ST[21]) s+=pill('NEFES ALMAYA GİDİYOR',540,420,t,ST[20]+0.2,{bg:'#7ee0ff',size:54});
  if(t>ST[21]) s+=bigText('SESSİZCE...',540,1000,80,t,Wf(21,'sessizce'),{col:'#bafcff'});
  return s;
}
function kEnd(t){ // 22-25
  let s=deep(t,0.6);
  if(t<ST[23]){
    s+=squid(540,1150,0.8,{t,look:[0,-0.3]});
    const k=pop(t,Wf(22,'kameraya'),0.45);if(k>0)s+=`<g transform="translate(540,640) scale(${k})"><rect x="-150" y="-90" width="300" height="180" rx="30" fill="#2b2b2b" stroke="#fff" stroke-width="8"/><circle r="62" fill="#4fe3ff" stroke="#fff" stroke-width="8"/><circle r="28" fill="#0b2a4a"/><rect x="-120" y="-130" width="80" height="40" rx="10" fill="#2b2b2b" stroke="#fff" stroke-width="6"/><circle cx="110" cy="-60" r="10" fill="#ff5b5b"/></g>`;
    s+=pill('ÇOK GİZEMLİ!',540,420,t,ST[22]+0.2,{bg:'#ffd166'});
  } else if(t<ST[25]){
    s+=squid(540,1150,0.8,{t,look:[0,0.2]});
    s+=bigText('HADİ TOPARLAYALIM!',540,380,72,t,ST[23],{col:'#fff'});
    [['10 KOL',Wf(23,'On'),'#ff8a6a'],['TABAK GÖZLER',Wf(23,'tabak'),'#ffd166'],['ROKET KAÇIŞ',Wf(23,'roket'),'#7ee0ff'],['OKYANUSUN SIRRI',Wf(24,'sırlarından'),'#d8b4ff']].forEach(([tx,tt,c],i)=>{s+=pill(tx,i%2?770:310,520+Math.floor(i/2)*140,t,tt,{bg:c,size:50});});
  } else {
    s+=squid(540,1150,0.9,{t,look:[0,0.2]})+confetti(t);
    s+=bigText('DEV KALAMAR!',540,480,130,t,ST[25]+0.1,{col:'#ff8a6a'});
  }
  return s;
}
runFrames([[0,kIntro],[ST[1]-0.3,kBaby],[ST[2]-0.3,kSize],[ST[3]-0.3,kArms],[ST[6]-0.3,kEyes],[ST[9]-0.3,kWhale],[ST[17]-0.3,kFight],[ST[22]-0.3,kEnd]],'DERİNLERİN DEVİ 🦑');
