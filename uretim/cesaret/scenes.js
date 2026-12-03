// ===== Bal porsuğunun cesaret günü — dikey sahneler =====
const P=window.PS; const DUR=P.dur, TX=P.tx;
const ST=[];{let s=0.4;for(const d of DUR){ST.push(s);s+=d+0.55;}window.TOT=s+1.2;}
const E=i=>ST[i]+DUR[i];
const W=(i,sub)=>{const k=Math.max(0,TX[i].indexOf(sub));return ST[i]+DUR[i]*k/TX[i].length;};
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};

// ---------- arka planlar ----------
const SKY={day:['#7cc7ff','#bfe6ff','#fff3d6'],dawn:['#ff9e7a','#ffc98b','#fff0c7'],dusk:['#3d3a7a','#c4627a','#ffb070'],night:['#0d1240','#1d2a6b','#3a3f8a'],sepia:['#e9cfa0','#f3dfb6','#fbefd3']};
function sky(mode,t,cx=0){
  const c=SKY[mode];
  let s=`<linearGradient id="sk_${mode}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".6" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient><rect width="1080" height="1920" fill="url(#sk_${mode})"/>`;
  if(mode==='night'){for(let i=0;i<70;i++){const x=rnd(i)*1080,y=rnd(i+50)*1000,tw=0.4+0.6*Math.abs(Math.sin(t*2+i));s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${1.5+rnd(i+9)*2.5}" fill="#fff" opacity="${tw.toFixed(2)}"/>`;}
    s+=`<circle cx="800" cy="300" r="140" fill="url(#gGlow)"/><circle cx="800" cy="300" r="70" fill="#fdf6d8"/><circle cx="775" cy="285" r="12" fill="#e8dfb8"/><circle cx="820" cy="320" r="8" fill="#e8dfb8"/>`;}
  else if(mode!=='sepia'){const sy=mode==='dusk'?980:mode==='dawn'?900:340;const sc=mode==='day'?'#fff4b0':'#ffd27a';
    s+=`<circle cx="${780-cx*0.05}" cy="${sy}" r="260" fill="url(#gGlow)"/><circle cx="${780-cx*0.05}" cy="${sy}" r="110" fill="${sc}"/>`;
    for(let i=0;i<3;i++){const x=((i*420+t*18-cx*0.1)%1500)-200,y=220+i*130;s+=`<g transform="translate(${x.toFixed(0)},${y})" opacity="${mode==='day'?.9:.5}" fill="#fff"><ellipse rx="120" ry="38"/><ellipse cx="-60" cy="10" rx="70" ry="30"/><ellipse cx="70" cy="8" rx="80" ry="32"/><ellipse cx="10" cy="-26" rx="70" ry="40"/></g>`;}}
  return s;
}
function acacia(x,y,s,col){return `<g transform="translate(${x},${y}) scale(${s})" fill="${col}"><path d="M-8,0 L-4,-180 Q-40,-230 -90,-250 M4,-180 Q40,-230 90,-240" stroke="${col}" stroke-width="16" fill="none"/><path d="M-6,0 L6,0 L4,-200 L-4,-200Z"/><ellipse cx="0" cy="-250" rx="190" ry="44"/><ellipse cx="-90" cy="-262" rx="110" ry="34"/><ellipse cx="100" cy="-258" rx="100" ry="30"/></g>`;}
function land(mode,t,cx=0,groundY=1380){
  const dark=mode==='night'||mode==='dusk';
  const h1=dark?'#3c3a5e':mode==='sepia'?'#d9bb85':'#c9b77a', h2=dark?'#4d3f4f':mode==='sepia'?'#caa66c':'#d9a85a', gr=dark?'#5a4636':mode==='sepia'?'#c49a5c':'#e3b765', tr=dark?'#241f33':mode==='sepia'?'#8f6c3c':'#6b5a3a';
  let s=`<path d="M${-200-cx*0.15},${groundY-260} Q200,${groundY-400} 600,${groundY-280} T1400,${groundY-300} L1400,1920 L-200,1920Z" fill="${h1}"/>`;
  s+=acacia(180-cx*0.25,groundY-150,0.9,tr)+acacia((mode==='dusk'?1010:880)-cx*0.25,groundY-190,0.7,tr);
  s+=`<path d="M-200,${groundY-120} Q300,${groundY-210} 700,${groundY-140} T1400,${groundY-150} L1400,1920 L-200,1920Z" fill="${h2}"/>`;
  s+=`<rect y="${groundY}" width="1080" height="${1920-groundY}" fill="${gr}"/>`;
  s+=`<path d="M0,${groundY} Q540,${groundY-30} 1080,${groundY}" fill="${gr}"/>`;
  for(let i=0;i<26;i++){const x=((i*53-cx*0.6)%1180+1180)%1180-50, y=groundY+20+rnd(i)*500, sw=Math.sin(t*2+i)*6;
    s+=`<path d="M${x},${y} q${-6+sw},-34 ${-14+sw},-46 M${x},${y} q${2+sw},-40 ${4+sw},-54 M${x},${y} q${8+sw},-30 ${18+sw},-40" stroke="${dark?'#3e3226':'#b8873e'}" stroke-width="5" fill="none" stroke-linecap="round"/>`;}
  return s;
}

// ---------- hareketli grafik ----------
function pop(t,t0,d=0.35){return eob(ph(t,t0,t0+d));}
function bigText(txt,x,y,size,t,t0,o={}){
  const k=pop(t,t0,0.4); if(k<=0)return'';
  const out=o.until?1-ph(t,o.until,o.until+0.3):1; if(out<=0)return'';
  const rot=(o.rot||0)+Math.sin(t*3)*1.5;
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${k*out})"><text text-anchor="middle" font-size="${size}" fill="${o.col||'#fff'}" stroke="${K}" stroke-width="${size*0.16}" paint-order="stroke" stroke-linejoin="round" font-family="B" font-weight="800">${txt}</text></g>`;
}
function burst(x,y,r,t,t0,col,o={}){
  const k=pop(t,t0,0.3);if(k<=0)return'';const out=o.until?1-ph(t,o.until,o.until+0.25):1;if(out<=0)return'';
  let d='';for(let i=0;i<24;i++){const a=i/24*Math.PI*2+t*0.6,rr=(i%2?r*0.68:r);d+=(i?'L':'M')+(Math.cos(a)*rr).toFixed(1)+','+(Math.sin(a)*rr*0.8).toFixed(1);}
  return `<g transform="translate(${x},${y}) scale(${k*out})"><path d="${d}Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`;
}
function pill(txt,x,y,t,t0,o={}){
  const k=pop(t,t0,0.4);if(k<=0)return'';const out=o.until?1-ph(t,o.until,o.until+0.3):1;if(out<=0)return'';
  const fs=o.size||64,w=txt.length*fs*0.56+70;
  return `<g transform="translate(${x},${y+(1-k)*-60}) scale(${out})" opacity="${Math.min(1,k*1.5)}"><rect x="${-w/2}" y="${-fs*0.85}" width="${w}" height="${fs*1.3}" rx="${fs*0.65}" fill="${o.bg||'#ffd166'}" stroke="${K}" stroke-width="8"/><text text-anchor="middle" y="${fs*0.12}" font-size="${fs}" fill="${o.col||K}" font-family="B" font-weight="800">${txt}</text></g>`;
}
function tag(txt,x,y,t,t0,col){ // karakter adı
  const k=ph(t,t0,t0+0.35);if(k<=0)return'';const w=txt.length*30+60;
  return `<g transform="translate(${x-(1-eob(k))*400},${y})"><rect x="0" y="-38" width="${w}" height="70" rx="14" fill="${col}" stroke="${K}" stroke-width="6"/><text x="${w/2}" y="12" text-anchor="middle" font-size="44" fill="#fff" stroke="${K}" stroke-width="5" paint-order="stroke" font-family="B" font-weight="800">${txt}</text></g>`;
}
function zzz(x,y,t){let s='';for(let i=0;i<3;i++){const u=((t*0.6+i/3)%1);s+=`<text x="${x+u*90+i*10}" y="${y-u*220}" font-size="${50+u*50}" fill="#fff" stroke="${K}" stroke-width="6" paint-order="stroke" opacity="${(1-u).toFixed(2)}" font-family="B" font-weight="800">Z</text>`;}return s;}
function stars(x,y,t){let s='';for(let i=0;i<4;i++){const a=t*5+i*Math.PI/2;s+=`<g transform="translate(${x+Math.cos(a)*80},${y+Math.sin(a)*24})"><path d="M0,-18 L5,-5 L18,-4 L8,4 L11,18 L0,10 L-11,18 L-8,4 L-18,-4 L-5,-5Z" fill="#ffe14d" stroke="${K}" stroke-width="3"/></g>`;}return s;}
function stink(x,y,t,t0){const k=ph(t,t0,t0+0.6);if(k<=0)return'';let s='';for(let i=0;i<6;i++){const u=((t-t0)*0.5+i/6)%1;s+=`<circle cx="${x-80*u-i*14}" cy="${y-120*u+Math.sin(u*9+i)*20}" r="${30+u*60}" fill="#9bd36a" opacity="${(0.55*(1-u)*k).toFixed(2)}" stroke="#5f9a3a" stroke-width="4"/>`;}return s;}
function cam(inner,z=1,cx=540,cy=960,shake=0,t=0){const sx=shake?Math.sin(t*90)*shake:0,sy=shake?Math.cos(t*77)*shake:0;return `<g transform="translate(${540+sx},${960+sy}) scale(${z}) translate(${-cx},${-cy})">${inner}</g>`;}
function vignette(){return `<radialGradient id="vg" cx=".5" cy=".45" r=".75"><stop offset=".65" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient><rect width="1080" height="1920" fill="url(#vg)"/>`;}
function title(t){ // üst başlık şeridi (sabit marka)
  return `<g opacity=".95"><rect x="300" y="60" width="480" height="78" rx="39" fill="#fff" stroke="${K}" stroke-width="6"/><text x="540" y="114" text-anchor="middle" font-size="44" fill="${K}" font-family="B" font-weight="800">CESARET GÜNÜ 🦡</text></g>`;
}

// ---------- sahneler ----------
const GY=1380; // zemin
function sIntro(t){ // satır 0-1
  let s=sky('dawn',t)+land('dawn',t);
  const k=eob(ph(t,0.2,1.0));
  s+=cam(badger(lerp(-300,540,ease(ph(t,0.2,2.2))),GY-110,1.05,{t,walk:t<2.2?1:0,brow:-0.3,smile:t>2.2}),lerp(1.15,1,ease(ph(t,0,3))),540,1150);
  s+=bigText('BAL PORSUĞU',540,520,128,t,0.6,{col:'#fff',until:E(0)-0.2});
  s+=bigText('cesaret günü',540,640,84,t,1.2,{col:'#ffd166',until:E(0)-0.2});
  if(t>ST[1]){ // anneyle
    s+=badger(lerp(1300,800,ease(ph(t,ST[1],ST[1]+1.2))),GY-30,0.75,{t,walk:t<ST[1]+1.2?1:0,flip:1});
    s+=pill('1 YAŞINDA',540,520,t,W(1,'Bir'),{bg:'#ffd166',size:72,until:E(1)});
    s+=bigText('ANNE',800,GY-230,54,t,ST[1]+1.2,{col:'#ffb3c6',until:E(1)});
  }
  return s;
}
function sFlash(t){ // satır 2 — geri dönüş, sepya çerçeve
  const t0=ST[2];let s=sky('sepia',t)+land('sepia',t);
  const u=ph(t,t0,E(2)+0.3);
  // yuvalar
  [[220,GY+60],[860,GY+60]].forEach(([x,y],i)=>{s+=`<ellipse cx="${x}" cy="${y}" rx="120" ry="50" fill="#9b7442" stroke="${K}" stroke-width="6"/><ellipse cx="${x}" cy="${y+8}" rx="70" ry="30" fill="#3a2a17"/>`;});
  const mx=lerp(220,860,ease(u));
  s+=`<path d="M220,${GY+30} Q540,${GY-80} 860,${GY+30}" stroke="#7a5a2c" stroke-width="6" stroke-dasharray="18 16" fill="none"/>`;
  s+=badger(mx,GY-90,0.95,{t,walk:1});
  // ağzındaki yavru
  s+=`<g transform="translate(${mx+275},${GY-60}) rotate(${Math.sin(t*7)*6})">${badger(0,0,0.4,{t,baby:1,blink:1})}</g>`;
  s+=pill('KÜÇÜKKEN',540,420,t,t0+0.1,{bg:'#f4d9a8'});
  s+=bigText('YENİ YUVA!',860,GY-200,60,t,W(2,'yeni'),{col:'#fff'});
  s+=`<rect x="20" y="20" width="1040" height="1880" rx="60" fill="none" stroke="#fbefd3" stroke-width="40"/>`;
  return s;
}
function sAlone(t){ // satır 3
  const t0=ST[3];let s=sky('day',t)+land('day',t,(t-t0)*120);
  const u=ph(t,t0,E(3));
  s+=badger(lerp(900,1200,u),GY-20,0.7,{t,walk:0.6,flip:1}); // anne uzaklaşıyor
  s+=badger(540,GY-100,1.05,{t,walk:1,brow:-0.5});
  s+=pill('TEK BAŞINA',540,440,t,W(3,'kendi'),{bg:'#7ee0ff'});
  return s;
}
function sSkin(t){ // satır 4 — zırh: kesit + kazak
  const t0=ST[4];let s=sky('day',t)+land('day',t);
  s+=cam(badger(540,GY-130,1.25,{t,brow:-0.2}),1.0+0.08*ease(ph(t,t0,t0+2)),540,1200);
  // büyüteç kesiti
  const k=pop(t,t0+0.4,0.5);
  if(k>0){s+=`<g transform="translate(540,640) scale(${k})"><circle r="250" fill="#fff" stroke="${K}" stroke-width="10"/>
   <clipPath id="clz"><circle r="240"/></clipPath><g clip-path="url(#clz)">
   <rect x="-260" y="-260" width="520" height="160" fill="#e8e8e2"/>
   <rect x="-260" y="-100" width="520" height="${lerp(40,120,ease(ph(t,t0+1,t0+2.2)))}" fill="#3a3633"/>
   <rect x="-260" y="${-100+lerp(40,120,ease(ph(t,t0+1,t0+2.2)))}" width="520" height="400" fill="#f1b9a4"/>
   <path d="M-200,-40 h400" stroke="#ffd166" stroke-width="8" stroke-dasharray="20 14"/>
   </g><text y="-150" text-anchor="middle" font-size="46" fill="${K}" font-family="B" font-weight="800">KÜRK</text>
   <text y="${-60+lerp(20,60,ease(ph(t,t0+1,t0+2.2)))}" text-anchor="middle" font-size="54" fill="#fff" font-family="B" font-weight="800">KALIN DERİ</text>
   <text y="170" text-anchor="middle" font-size="46" fill="#9b3d2a" font-family="B" font-weight="800">VÜCUT</text></g>`;
   s+=`<path d="M540,890 L540,1060" stroke="${K}" stroke-width="8"/>`;}
  // kazak benzetmesi
  if(t>W(4,'Tıpkı')){const q=pop(t,W(4,'Tıpkı'),0.5);s+=`<g transform="translate(860,330) scale(${q}) rotate(8)"><path d="M-110,-70 L-40,-90 Q0,-70 40,-90 L110,-70 L150,10 L100,30 L90,-10 L90,110 L-90,110 L-90,-10 L-100,30 L-150,10Z" fill="#e45b5b" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M-90,40 h180 M-90,70 h180" stroke="#fff" stroke-width="8"/></g>`;s+=bigText('BOL KAZAK!',860,520,56,t,W(4,'Tıpkı')+0.2,{col:'#ffd166'});}
  return s;
}
function sHive(t){ // satır 5-8
  let s=sky('day',t)+land('day',t);
  // ağaç ve kovan
  s+=`<path d="M760,${GY+20} C740,${GY-300} 800,${GY-600} 700,${GY-900} L860,${GY-900} C900,${GY-600} 880,${GY-300} 900,${GY+20}Z" fill="#8b5a2b" stroke="${K}" stroke-width="8"/>`;
  s+=`<ellipse cx="818" cy="${GY-520}" rx="70" ry="110" fill="#3a2414" stroke="${K}" stroke-width="7"/>`;
  const open=ph(t,W(7,'açıyorsun'),W(7,'açıyorsun')+0.6);
  for(let r=0;r<5;r++)for(let c=0;c<3;c++){const hx=790+c*28+(r%2)*14, hy=GY-600+r*34;s+=`<path d="M${hx},${hy-16} l14,8 v16 l-14,8 l-14,-8 v-16Z" fill="url(#gHoney)" stroke="#a86a0c" stroke-width="2" transform="translate(${open*(c-1)*20},${open*10})"/>`;}
  // porsuk
  const sniff=t<ST[7];
  const bx=sniff?lerp(260,520,ease(ph(t,ST[5],ST[5]+2))):560;
  s+=badger(bx,GY-110,0.95,{t,walk:sniff&&t<ST[5]+2?1:0,look:[0.6,-0.6],mouth:t>W(8,'yemeğini')?Math.abs(Math.sin(t*8))*0.5:0,brow:t>ST[7]?-0.6:0});
  if(t<ST[6]+0.5){for(let i=0;i<3;i++){const u=((t*0.5+i/3)%1);s+=`<path d="M${780-u*220},${GY-480+u*260} q-30,-20 0,-40 q30,-20 0,-40" stroke="#f5a3c7" stroke-width="8" fill="none" opacity="${1-u}" stroke-linecap="round"/>`;}
    s+=pill('TATLI KOKU',540,430,t,ST[5]+0.2,{bg:'#ffc6dd',until:ST[6]});}
  // petek yakın çekim (satır 6)
  if(t>ST[6]&&t<ST[7]+0.2){const q=pop(t,ST[6],0.45)*(1-ph(t,ST[7],ST[7]+0.2));
    s+=`<g transform="translate(540,620) scale(${q})"><circle r="300" fill="#fff6d8" stroke="${K}" stroke-width="10"/>`;
    for(let r=-2;r<=2;r++)for(let c=-2;c<=2;c++){const hx=c*92+(r%2?46:0), hy=r*80;const lv=(r+c)%2===0;
      s+=`<path d="M${hx},${hy-50} l44,25 v50 l-44,25 l-44,-25 v-50Z" fill="${lv?'#fff2c2':'url(#gHoney)'}" stroke="#b77a12" stroke-width="5"/>`;
      if(lv) s+=`<ellipse cx="${hx}" cy="${hy}" rx="20" ry="14" fill="#fffaf0" stroke="#d8c39a" stroke-width="3"/><path d="M${hx-12},${hy-4} q12,8 24,0" stroke="#d8c39a" stroke-width="2" fill="none"/>`;}
    s+=`</g>`;s+=pill('BAL',300,1000,t,W(6,'Bal'),{bg:'#ffd166'});s+=pill('LARVA ⭐',760,1000,t,W(6,'larva'),{bg:'#fff',size:60});}
  // arı sürüsü (satır 7-8)
  if(t>W(7,'Vızzz')){const n=Math.min(60,Math.floor((t-W(7,'Vızzz'))*40));
    for(let i=0;i<n;i++){const a=t*(1.5+rnd(i)*2)+i, r=140+rnd(i+3)*170;const tx=bx+120+Math.cos(a)*r, ty=GY-260+Math.sin(a*1.3)*r*0.6;s+=bee(tx,ty,0.9,t+i,Math.cos(a)*30);}
    s+=burst(540,560,240,t,W(7,'Vızzz'),'#ffd23f',{until:ST[8]});s+=bigText('VIZZZ!',540,600,130,t,W(7,'Vızzz'),{col:'#fff',until:ST[8]});
    s+=pill('YÜZLERCE ARI',540,380,t,W(7,'Yüzlerce'),{bg:'#ffd23f',until:E(7)+0.3});}
  if(t>ST[8]){ // iğneler sekiyor
    for(let i=0;i<6;i++){const u=((t*1.2+i/6)%1);if(u<0.5){const x=bx+lerp(-120,180,rnd(i)),y=GY-210-rnd(i+4)*60;s+=`<g transform="translate(${x},${y-u*80}) rotate(${u*500})"><path d="M0,-14 l5,14 l-5,14 l-5,-14Z" fill="#fff" stroke="${K}" stroke-width="3"/></g><text x="${x+20}" y="${y-30}" font-size="40" fill="#fff" stroke="${K}" stroke-width="5" paint-order="stroke" opacity="${1-u*2}" font-family="B" font-weight="800">tık!</text>`;}}
    s+=pill('KALIN DERİ = KALKAN',540,420,t,ST[8]+0.3,{bg:'#7ee0ff',size:58});}
  return s;
}
function sSnake(t){ // satır 9-14
  let s=sky('day',t)+land('day',t);
  const rise=ease(ph(t,W(9,'Bu'),W(9,'Bu')+0.8));
  const strike=t>W(12,'yılan')&&t<W(12,'yılan')+0.5?Math.sin(ph(t,W(12,'yılan'),W(12,'yılan')+0.5)*Math.PI):0;
  const sleep=t>W(13,'uyuyakalıyorsun')&&t<ST[14]+1.6, dizzy=t>ST[13]&&!sleep&&t<ST[14];
  const wake=t>ST[14]+1.6;
  // çalı
  const rus=t<W(9,'Bu')?Math.sin(t*30)*8:0;
  s+=`<g transform="translate(${760+rus},${GY-20})"><circle cx="-80" r="110" fill="#5f9a3a" stroke="${K}" stroke-width="7"/><circle cx="60" cy="-30" r="130" fill="#6fb046" stroke="${K}" stroke-width="7"/><circle cx="150" cy="10" r="90" fill="#5f9a3a" stroke="${K}" stroke-width="7"/></g>`;
  s+=snake(760,GY-60,1.05*Math.max(0.01,rise>0?1:0.01),{t,rise,strike,mouth:t>ST[10]&&t<E(10)?Math.abs(Math.sin(t*9))*0.7:strike});
  // porsuk
  const lunge=t>ST[12]&&t<W(12,'yılan')?Math.sin(ph(t,ST[12],W(12,'yılan'))*Math.PI)*120:0;
  let bad=badger(260+lunge,GY-100+(sleep?40:0),0.95,{t,brow:t>ST[11]&&t<ST[13]?-1:0,puff:t>ST[11]&&t<ST[12]?1:0,mouth:t>ST[11]&&t<ST[12]?0.7:0,dizzy,sleep,blink:sleep?1:undefined});
  if(sleep) bad=`<g transform="rotate(${8} 260 ${GY})">${bad}</g>`;
  s+=bad;
  if(rise>0.5) s+=tag('ENGEREK',600,560,t,W(9,'Bu')+0.4,'#a77d43');
  if(t>ST[11]&&t<ST[12]) s+=pill('GERİ ADIM YOK!',540,430,t,ST[11]+0.3,{bg:'#ff7a59',col:'#fff'});
  if(strike>0) s+=`<rect width="1080" height="1920" fill="#fff" opacity="${strike*0.5}"/>`+burst(460,GY-260,160,t,W(12,'yılan'),'#ff5b5b',{until:W(12,'yılan')+0.6});
  if(dizzy) s+=stars(470,GY-330,t);
  if(sleep) s+=zzz(520,GY-300,t);
  if(t>ST[14]){ // saat
    const q=pop(t,ST[14],0.4)*(1-ph(t,ST[14]+1.6,ST[14]+1.9));
    if(q>0){const a=(t-ST[14])*720;s+=`<g transform="translate(540,560) scale(${q})"><circle r="150" fill="#fff" stroke="${K}" stroke-width="10"/><path d="M0,0 L0,-110" stroke="${K}" stroke-width="12" stroke-linecap="round" transform="rotate(${a})"/><path d="M0,0 L70,0" stroke="${K}" stroke-width="14" stroke-linecap="round" transform="rotate(${a/12})"/><text y="220" text-anchor="middle" font-size="60" fill="#fff" stroke="${K}" stroke-width="8" paint-order="stroke" font-family="B" font-weight="800">BİRKAÇ SAAT SONRA</text></g>`;}
    if(wake){s+=pill('ZEHRE BİRAZ DAYANIKLI',540,430,t,ST[14]+1.7,{bg:'#b8f08a',size:56});
      const sh=pop(t,W(14,'tamamen'),0.4);if(sh>0)s+=`<g transform="translate(540,700) scale(${sh})"><path d="M0,-90 L80,-60 L70,40 Q40,90 0,110 Q-40,90 -70,40 L-80,-60Z" fill="#fff" stroke="${K}" stroke-width="8"/><clipPath id="shc"><path d="M0,-90 L80,-60 L70,40 Q40,90 0,110 Q-40,90 -70,40 L-80,-60Z"/></clipPath><rect x="-90" y="10" width="180" height="110" fill="#7ac74f" clip-path="url(#shc)"/><text y="185" text-anchor="middle" font-size="44" fill="#fff" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">ama tamamen değil</text></g>`;}
  }
  return s;
}
function sLion(t){ // satır 15-22
  let s=sky('dusk',t)+land('dusk',t);
  const meat=`<g transform="translate(330,${GY+10})"><ellipse rx="70" ry="38" fill="#c9524a" stroke="${K}" stroke-width="6"/><path d="M40,-10 l60,-30" stroke="#f3ead2" stroke-width="22" stroke-linecap="round"/><circle cx="104" cy="-44" r="16" fill="#f3ead2" stroke="${K}" stroke-width="5"/></g>`;
  s+=meat;
  const lionIn=ease(ph(t,ST[15]+1.5,ST[16]+0.8)), lionOut=ease(ph(t,W(22,'homurdanarak')-0.5,E(22)+0.6));
  const lx=lerp(1500,790,lionIn)+lionOut*900;
  let expr='smug'; if(t>ST[18])expr='confused'; if(t>W(19,'koku'))expr='gross'; if(t>ST[21])expr='bye'; if(t>ST[22])expr='smug';
  const talk=[16,18,21].some(i=>t>ST[i]&&t<E(i));
  const big=t>ST[17]?1:0;
  s+=lion(lx,GY-250,1.0,{t,walk:(lionIn<1&&lionIn>0)||lionOut>0?1:0,flip:1,expr,mouth:talk?Math.abs(Math.sin(t*8))*0.8:0});
  const puff=t>W(17,'tüylerini')&&t<ST[21]?1:0;
  s+=badger(270,GY-80,0.75,{t,puff,mouth:puff&&t<ST[19]?0.8:0,brow:t>ST[16]?-1:0,look:[0.5,-0.5]});
  if(t>ST[16]+0.4&&t<ST[20]) s+=tag('GENÇ ASLAN',560,520,t,ST[16]+0.4,'#c0772f');
  if(t>ST[17]&&t<ST[18]){s+=pill('KAT KAT AĞIR',540,430,t,ST[17]+0.3,{bg:'#ffb070'});
}
  if(puff&&t<ST[18]) s+=burst(270,GY-330,130,t,W(17,'hırlıyorsun'),'#ff5b5b',{until:ST[18]})+bigText('GRRR!',270,GY-310,84,t,W(17,'hırlıyorsun'),{until:ST[18]});
  if(t>ST[18]&&t<ST[19]) s+=bigText('?',lx-60,GY-560,160,t,ST[18]+0.3,{col:'#ffd166'});
  if(t>W(19,'koku')-0.3&&t<ST[21]) s+=stink(130,GY-150,t,W(19,'koku')-0.3)+bigText('FISSS!',170,GY-380,90,t,W(19,'koku'),{col:'#b8f08a',until:ST[20]});
  if(t>W(19,'Mesaj')&&t<ST[20]+1) s+=`<g transform="translate(230,${GY-520}) rotate(-6) scale(${pop(t,W(19,'Mesaj'),0.4)})"><rect x="-150" y="-70" width="300" height="120" rx="12" fill="#fff8e1" stroke="${K}" stroke-width="7"/><text y="-12" text-anchor="middle" font-size="40" fill="${K}" font-family="B" font-weight="800">BENİ RAHAT</text><text y="34" text-anchor="middle" font-size="40" fill="${K}" font-family="B" font-weight="800">BIRAK!</text><rect x="-8" y="50" width="16" height="140" fill="#8b5a2b" stroke="${K}" stroke-width="5"/></g>`;
  if(t>ST[20]&&t<ST[21]){ // bol deri içinde dönme diyagramı
    const q=pop(t,ST[20],0.4);const a=ph(t,ST[20]+0.6,E(20))*360;
    s+=`<g transform="translate(540,700) scale(${q})"><circle r="230" fill="#fff" stroke="${K}" stroke-width="10"/><ellipse rx="170" ry="90" fill="none" stroke="#bbb" stroke-width="14" stroke-dasharray="26 14"/><g transform="rotate(${a})">${badger(0,0,0.42,{t})}</g><path d="M150,-120 A190,190 0 0 1 190,40" stroke="#ff7a59" stroke-width="12" fill="none" marker-end=""/><path d="M178,30 l12,30 l20,-26Z" fill="#ff7a59"/><text y="200" text-anchor="middle" font-size="44" fill="${K}" font-family="B" font-weight="800">BOL DERİ = DÖN!</text></g>`;}
  if(t>ST[22]) s+=bigText('HOŞÇA KAL!',540,480,80,t,ST[21]+DUR[21]-0.5,{col:'#ffd166'});
  return s;
}
function sEnd(t){ // satır 23-26
  const night=t<ST[25];let s=sky(night?'night':'dawn',t)+land(night?'night':'dawn',t);
  // yuva
  if(night) s+=`<ellipse cx="720" cy="${GY+70}" rx="170" ry="60" fill="#3b2f2a" stroke="${K}" stroke-width="7"/><ellipse cx="720" cy="${GY+80}" rx="100" ry="38" fill="#1a120c"/>`;
  if(t<ST[24]){ // tehlike büyükse yuvaya koş
    const u=ease(ph(t,W(23,'Tehlike'),W(23,'koşarlar')+0.4));
    const dz=ph(t,W(23,'Tehlike'),W(23,'Tehlike')+0.6);
    s+=`<g opacity="${dz}" transform="translate(${lerp(-120,0,dz)},0)">${[0,1,2].map(i=>`<ellipse cx="${90+i*120}" cy="${GY-170-i*20}" rx="85" ry="150" fill="#05030a" opacity=".8"/><circle cx="${65+i*120}" cy="${GY-270-i*20}" r="13" fill="#ffd34d"/><circle cx="${115+i*120}" cy="${GY-270-i*20}" r="13" fill="#ffd34d"/>`).join('')}</g>`+bigText('TEHLİKE!',240,GY-480,70,t,W(23,'Tehlike'),{col:'#ff7a59'});
    if(u<0.98) s+=badger(lerp(360,720,u),GY-60+u*60,lerp(0.8,0.3,u),{t,walk:u>0?1:0});
    s+=pill('HER KAVGAYA GİRMEZ',540,430,t,ST[23]+0.2,{bg:'#7ee0ff',size:58});
    if(u>0.3) s+=bigText('YUVAYA!',720,GY-180,80,t,W(23,'yuvaya'),{col:'#ffd166'});
  } else if(t<ST[25]){ // dışarı bakıyor + akıllı cesaret
    const peek=ease(ph(t,ST[24],ST[24]+1));
    s+=badger(lerp(820,520,peek),GY-50,0.8,{t,walk:peek<1?1:0,smile:1,look:[0.2,-0.7]});
    s+=pill('GERÇEK CESARET',540,440,t,ST[24]+0.2,{bg:'#ffd166',size:70});
    s+=bigText('= AKILLI CESARET',540,600,74,t,W(24,'Ne'),{col:'#fff'});
  } else { // final kahraman
    s+=badger(540,GY-120,1.1,{t,brow:-0.3,smile:1});
    const k=pop(t,ST[25]+0.2,0.5);
    if(k>0)s+=`<g transform="translate(540,620) scale(${k})"><circle r="${200+Math.sin(t*4)*6}" fill="url(#gGlow)"/><path d="M-120,-120 h240 v70 q0,130 -120,160 q-120,-30 -120,-160Z" fill="#ffd34d" stroke="${K}" stroke-width="9"/><path d="M-120,-90 q-80,0 -70,60 q10,50 70,50 M120,-90 q80,0 70,60 q-10,50 -70,50" stroke="${K}" stroke-width="9" fill="none"/><rect x="-30" y="110" width="60" height="50" fill="#e0a92a" stroke="${K}" stroke-width="7"/><rect x="-90" y="160" width="180" height="40" rx="8" fill="#8b5a2b" stroke="${K}" stroke-width="7"/><text y="-10" text-anchor="middle" font-size="40" fill="${K}" font-family="B" font-weight="800">EN</text><text y="40" text-anchor="middle" font-size="38" fill="${K}" font-family="B" font-weight="800">KORKUSUZ</text></g>`;
    s+=pill('REKOR!',540,330,t,W(25,'en'),{bg:'#ff7a59',col:'#fff'});
    for(let i=0;i<14;i++){const u=((t*0.7+rnd(i))%1);s+=`<rect x="${rnd(i+1)*1080}" y="${u*1100-100}" width="18" height="30" fill="${['#ffd166','#ff7a59','#7ee0ff','#b8f08a'][i%4]}" transform="rotate(${u*700+i*40} ${rnd(i+1)*1080} ${u*1100-100})"/>`;}
    if(t>ST[26]) s+=bigText('BAL PORSUĞU!',540,1000,120,t,ST[26]+0.1,{col:'#fff'});
  }
  return s;
}

const SC=[[0,sIntro],[ST[2]-0.3,sFlash],[ST[3]-0.3,sAlone],[ST[4]-0.3,sSkin],[ST[5]-0.3,sHive],[ST[9]-0.3,sSnake],[ST[15]-0.3,sLion],[ST[23]-0.3,sEnd]];
function frame(t){
  let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;
  let body=SC[i][1](t);
  const tin=t-SC[i][0];
  if(i>0&&tin<0.45){ // geçiş: önceki sahne + daire açılışı
    const prev=SC[i-1][1](t), r=ease(tin/0.45)*1400;
    body=prev+`<clipPath id="iris"><circle cx="540" cy="900" r="${r}"/></clipPath><g clip-path="url(#iris)">${body}</g><circle cx="540" cy="900" r="${r}" fill="none" stroke="#fff" stroke-width="${30*(1-tin/0.45)}"/>`;
  }
  document.getElementById('v').innerHTML=DEFS+body+vignette()+title(t);
}
window.frame=frame;
