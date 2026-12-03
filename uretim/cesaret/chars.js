// ===== Basitçe Hayvanlar — dikey Shorts karakterleri (özenli sürüm) =====
const K='#15110e', SW=5;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,u)=>a+(b-a)*u;
const ease=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
const eob=u=>{u=clamp(u);const c=1.70158;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)}; // overshoot
const ph=(t,a,b)=>clamp((t-a)/(b-a));
let _id=0; const uid=p=>p+(++_id);

// ---------- ortak tanımlar ----------
const DEFS=`<defs>
<linearGradient id="gCape" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfaf5"/><stop offset=".55" stop-color="#e2e3df"/><stop offset="1" stop-color="#a9adb0"/></linearGradient>
<radialGradient id="gBody" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#3a3633"/><stop offset=".6" stop-color="#1d1a18"/><stop offset="1" stop-color="#0c0a09"/></radialGradient>
<radialGradient id="gCub" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#6b625c"/><stop offset="1" stop-color="#3b3531"/></radialGradient>
<radialGradient id="gLion" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#f5cf7e"/><stop offset=".6" stop-color="#e2a750"/><stop offset="1" stop-color="#b97a33"/></radialGradient>
<radialGradient id="gMane" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#c0772f"/><stop offset="1" stop-color="#7d4315"/></radialGradient>
<linearGradient id="gSnake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8b779"/><stop offset="1" stop-color="#a77d43"/></linearGradient>
<radialGradient id="gEye" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#4a3a2c"/><stop offset=".55" stop-color="#1a120c"/><stop offset="1" stop-color="#000"/></radialGradient>
<radialGradient id="gSoft" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<radialGradient id="gGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6c8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></radialGradient>
<linearGradient id="gHoney" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd35a"/><stop offset="1" stop-color="#e79a12"/></linearGradient>
<filter id="fSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="fBlur2"><feGaussianBlur stdDeviation="2"/></filter>
</defs>`;

// göz: kocaman, parlak, kırpabilir
function eye(x,y,r,o={}){
  const bl=o.blink||0, look=o.look||[0,0], lid=o.lid||0;
  const ry=r*(1-bl*0.92);
  let s=`<g transform="translate(${x},${y})">`;
  s+=`<ellipse rx="${r*1.08}" ry="${ry*1.08}" fill="#fff" stroke="${K}" stroke-width="${SW*0.7}"/>`;
  if(bl<0.85){
    s+=`<ellipse cx="${look[0]*r*0.3}" cy="${look[1]*r*0.3}" rx="${r*0.78}" ry="${Math.min(r*0.82,ry)}" fill="url(#gEye)"/>`;
    s+=`<circle cx="${look[0]*r*0.3-r*0.28}" cy="${look[1]*r*0.3-r*0.3}" r="${r*0.3}" fill="#fff"/>`;
    s+=`<circle cx="${look[0]*r*0.3+r*0.25}" cy="${look[1]*r*0.3+r*0.22}" r="${r*0.12}" fill="#fff" opacity=".85"/>`;
  }
  if(lid>0) s+=`<path d="M${-r*1.15},${-r*1.15} L${r*1.15},${-r*1.15} L${r*1.15},${-r*1.15+lid*r*1.6} Q0,${-r*1.15+lid*r*2.1} ${-r*1.15},${-r*1.15+lid*r*1.6}Z" fill="${o.lidCol||'#1d1a18'}"/>`;
  if(bl>=0.85) s+=`<path d="M${-r},0 Q0,${r*0.45} ${r},0" fill="none" stroke="${K}" stroke-width="${SW}" stroke-linecap="round"/>`;
  return s+`</g>`;
}

// ---------- BAL PORSUĞU ----------
// o: {t, walk(0-1 hız), puff, mouth(0-1), brow(-1 kızgın..1 şaşkın), blink, baby, dizzy, sleep, look}
function badger(x,y,s,o={}){
  const t=o.t||0, wk=o.walk||0, cyc=t*7.5;
  const baby=o.baby, puff=o.puff||0;
  const bob=wk?Math.abs(Math.sin(cyc))*-8:Math.sin(t*2.2)*2.5;     // yürürken zıplama / nefes
  const breath=1+Math.sin(t*2.2)*0.012;
  const bodyF=baby?'url(#gCub)':'url(#gBody)';
  const blink=o.blink!==undefined?o.blink:((t*0.37%1)>0.965?1:0);
  const leg=(lx,phase,front)=>{const a=wk?Math.sin(cyc+phase)*24:0;
    const w=front?28:25;
    return `<g transform="translate(${lx},30) rotate(${a})"><path d="M${-w},-14 C${-w-6},26 ${-w+2},50 ${-w-6},64 Q${-w-4},84 2,84 Q${w+6},84 ${w+4},66 C${w},48 ${w+2},24 ${w-2},-14Z" fill="${bodyF}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>
    <path d="M${-w+2},80 q6,${front?16:10} ${front?16:10},${front?14:10} M-2,82 q6,${front?16:10} ${front?16:10},${front?14:10} M${w-6},80 q6,${front?16:10} ${front?14:9},${front?13:9}" stroke="#f3ead2" stroke-width="${front?7:5}" stroke-linecap="round" fill="none"/>
    <path d="M${-w+4},50 q10,-6 18,0" stroke="#4d4743" stroke-width="3" fill="none" opacity=".6"/></g>`};
  let g=`<g transform="translate(${x},${y+bob}) scale(${s*(o.flip?-1:1)},${s})">`;
  g+=`<ellipse cx="0" cy="118" rx="${190+puff*20}" ry="22" fill="url(#gSoft)"/>`;
  g+=`<g transform="scale(${(1+puff*0.12)*breath},${1+puff*0.1})">`;
  // arka bacaklar
  g+=leg(-120,Math.PI,false)+leg(95,0,true);
  // kuyruk
  const tw=Math.sin(t*(wk?9:3))*10+(puff*-25);
  g+=`<g transform="translate(-175,-40) rotate(${-25+tw})"><path d="M0,0 Q-55,-20 -75,-55 Q-60,-62 -40,-45 Q-20,-25 12,-18Z" fill="${bodyF}" stroke="${K}" stroke-width="${SW}"/><path d="M-6,-12 Q-45,-25 -66,-52" stroke="#e8e8e2" stroke-width="10" fill="none" stroke-linecap="round"/></g>`;
  // gövde
  g+=`<path d="M-192,-14 C-205,-90 -130,-118 -60,-120 C20,-124 110,-118 160,-80 C195,-50 190,10 150,48 C100,80 -40,86 -120,70 C-180,58 -186,24 -192,-14Z" fill="${bodyF}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>
  <path d="M-150,40 C-80,62 40,64 120,40" stroke="#4a4541" stroke-width="10" fill="none" stroke-linecap="round" opacity=".35"/>`;
  // gümüş pelerin (sırt)
  const sp=puff>0?`<path d="${Array.from({length:22},(_,i)=>{const u=i/21,xx=lerp(-185,150,u),yy=-100-Math.sin(u*Math.PI)*28+((i%2)?-18:6)*puff;return (i?'L':'M')+xx.toFixed(1)+','+yy.toFixed(1)}).join('')} L150,-40 L-185,-30Z" fill="url(#gCape)" stroke="${K}" stroke-width="${SW*0.8}" stroke-linejoin="round"/>`:'';
  g+=sp+`<path d="M-188,-30 Q-195,-98 -110,-112 Q10,-130 122,-102 Q160,-92 168,-62 Q120,-50 40,-46 Q-60,-40 -120,-30 Q-160,-22 -188,-30Z" fill="url(#gCape)" stroke="${K}" stroke-width="${SW*0.8}"/>`;
  // kürk dokusu
  for(let i=0;i<9;i++){const xx=-150+i*34, yy=-88-Math.sin(i/8*Math.PI)*16; g+=`<path d="M${xx},${yy} q8,-6 16,0" stroke="#9aa0a3" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`;}
  // ön bacaklar
  g+=leg(-60,0.5,false)+leg(140,Math.PI+0.5,true);
  // KAFA
  const hx=168, hy=-22, hs=baby?1.35:1;
  const nod=o.dizzy?Math.sin(t*6)*8:(o.sleep?18:0);
  g+=`<g transform="translate(${hx},${hy}) scale(${hs}) rotate(${nod})">`;
  g+=`<path d="M-40,-50 Q10,-82 65,-58 Q118,-30 125,8 Q128,36 96,44 Q40,58 -10,40 Q-48,22 -50,-15Z" fill="${bodyF}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  g+=`<path d="M-44,-48 Q8,-84 66,-60 Q105,-42 118,-12 Q80,-20 40,-14 Q0,-8 -40,-12Z" fill="url(#gCape)" stroke="${K}" stroke-width="${SW*0.8}"/>`;
  g+=`<ellipse cx="-12" cy="-52" rx="18" ry="14" fill="#cfd1cf" stroke="${K}" stroke-width="${SW*0.8}"/><ellipse cx="-12" cy="-50" rx="8" ry="6" fill="#8a8582"/>`;
  g+=`<ellipse cx="78" cy="22" rx="14" ry="8" fill="#ff8f8f" opacity="${baby?.45:.25}"/>`;
  // burun
  g+=`<ellipse cx="122" cy="6" rx="14" ry="11" fill="#0b0908" stroke="${K}" stroke-width="3"/><ellipse cx="118" cy="2" rx="4" ry="3" fill="#fff" opacity=".5"/>`;
  // ağız
  const m=o.mouth||0;
  if(m>0.05) g+=`<path d="M70,26 Q95,${26+m*30} 118,24" fill="#7a1f1f" stroke="${K}" stroke-width="4"/><path d="M78,27 l5,${8*m} l5,${-7*m} M100,27 l4,${8*m} l5,${-7*m}" fill="#fff" stroke="#fff" stroke-width="2"/>`;
  else g+=`<path d="M78,28 Q96,${o.smile?40:33} 114,26" fill="none" stroke="#5c5753" stroke-width="4" stroke-linecap="round"/>`;
  // göz (siyah yüzde parlak)
  if(o.sleep) g+=`<path d="M40,-2 Q55,8 70,-2" stroke="#d8d8d2" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  else if(o.dizzy) g+=`<g stroke="#f4f0e4" stroke-width="4" fill="none"><path d="M44,-10 l20,16 M64,-10 l-20,16"/></g>`;
  else g+=eye(56,-6,baby?22:20,{blink,look:o.look||[0.4,0]});
  // kaş
  const br=o.brow||0;
  if(!o.sleep&&!o.dizzy) g+=`<path d="M34,${-32+br*-6} Q56,${-42+br*-4+(br<0?10:0)} 78,${-34+br*-6+(br<0?12:0)}" stroke="#f2f0ea" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  g+=`</g></g></g>`;
  return g;
}

// ---------- GENÇ ASLAN ----------  o:{t,walk,expr:'smug'|'angry'|'confused'|'gross'|'bye',mouth,blink}
function lion(x,y,s,o={}){
  const t=o.t||0, wk=o.walk||0, cyc=t*6;
  const bob=wk?Math.abs(Math.sin(cyc))*-10:Math.sin(t*1.8)*3;
  const e=o.expr||'smug';
  const blink=(t*0.29%1)>0.96?1:0;
  const leg=(lx,phase,len)=>{const a=wk?Math.sin(cyc+phase)*20:0;
    return `<g transform="translate(${lx},50) rotate(${a})"><path d="M-34,-30 C-38,${len*0.4} -22,${len*0.6} -26,${len-8} Q-40,${len+14} -6,${len+16} L22,${len+16} Q42,${len+12} 28,${len-8} C24,${len*0.6} 38,${len*0.4} 32,-30Z" fill="url(#gLion)" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-10,${len+4} v10 M6,${len+4} v10 M20,${len+3} v9" stroke="#9b6428" stroke-width="3" stroke-linecap="round"/></g>`};
  let g=`<g transform="translate(${x},${y+bob}) scale(${s*(o.flip?-1:1)},${s})">`;
  g+=`<ellipse cx="0" cy="${60+150}" rx="260" ry="26" fill="url(#gSoft)"/>`;
  g+=leg(-150,Math.PI,140)+leg(110,0,140)+leg(-80,0.6,150)+leg(170,Math.PI+0.6,150);
  const tw=Math.sin(t*2.5)*12;
  g+=`<path d="M-236,10 Q-340,${10+tw} -350,${-110+tw}" stroke="${K}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M-236,10 Q-340,${10+tw} -350,${-110+tw}" stroke="#e2a750" stroke-width="11" fill="none" stroke-linecap="round"/><ellipse cx="-352" cy="${-122+tw}" rx="20" ry="26" fill="#7d4315" stroke="${K}" stroke-width="${SW}"/>`;
  g+=`<path d="M-242,0 C-252,-96 -160,-124 -50,-116 C60,-110 180,-130 228,-44 C250,20 214,96 140,96 C40,102 -60,100 -150,92 C-226,84 -236,44 -242,0Z" fill="url(#gLion)" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  g+=`<path d="M-200,40 Q-50,70 150,50" stroke="#f6dfa8" stroke-width="18" fill="none" opacity=".6" stroke-linecap="round"/>`;
  // kafa
  g+=`<g transform="translate(230,-110)">`;
  // yele (genç: dağınık, küçük)
  let mane='';for(let i=0;i<18;i++){const a=i/18*Math.PI*2+0.1, r=104+Math.sin(t*3+i)*3; mane+=`<circle cx="${(Math.cos(a)*r).toFixed(1)}" cy="${(Math.sin(a)*r*0.96).toFixed(1)}" r="${32+(i%3)*5}" fill="url(#gMane)" stroke="${K}" stroke-width="${SW}"/>`;}
  g+=mane+`<circle r="112" fill="url(#gMane)"/>`;
  g+=`<circle cx="-62" cy="-78" r="24" fill="#e2a750" stroke="${K}" stroke-width="${SW}"/><circle cx="62" cy="-78" r="24" fill="#e2a750" stroke="${K}" stroke-width="${SW}"/><circle cx="-62" cy="-78" r="11" fill="#b46a3a"/><circle cx="62" cy="-78" r="11" fill="#b46a3a"/>`;
  g+=`<ellipse cx="0" cy="0" rx="92" ry="98" fill="${e==='gross'?'#c9c56b':'url(#gLion)'}" stroke="${K}" stroke-width="${SW}"/>`;
  g+=`<ellipse cx="0" cy="44" rx="56" ry="42" fill="#f8e6bd" stroke="${K}" stroke-width="${SW*0.8}"/>`;
  g+=`<path d="M-20,18 Q0,8 20,18 Q12,38 0,40 Q-12,38 -20,18Z" fill="#6b3a2a" stroke="${K}" stroke-width="4"/>`;
  // gözler + ifade
  const L={smug:0.45,angry:0.25,confused:0,gross:0,bye:0.2}[e]||0;
  if(e==='gross'){g+=`<path d="M-56,-22 l26,10 l-26,10 M56,-22 l-26,10 l26,10" stroke="${K}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;}
  else {g+=eye(-36,-14,20,{blink,lid:L,lidCol:'#d79a46',look:o.look||[0.2,0.1]})+eye(36,-14,20,{blink,lid:L,lidCol:'#d79a46',look:o.look||[0.2,0.1]});}
  const brows={smug:['M-60,-46 Q-36,-58 -14,-46','M14,-46 Q36,-58 60,-46'],angry:['M-62,-56 L-14,-38','M14,-38 L62,-56'],confused:['M-60,-62 Q-36,-74 -14,-58','M14,-44 L60,-40'],gross:['M-60,-50 L-16,-40','M16,-40 L60,-50'],bye:['M-60,-44 Q-36,-52 -14,-46','M14,-46 Q36,-52 60,-44']}[e];
  g+=brows.map(d=>`<path d="${d}" stroke="#6b3a12" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('');
  const m=o.mouth||0;
  if(e==='gross') g+=`<path d="M-26,64 Q0,56 26,64 Q14,80 0,76 Q-10,82 -26,64Z" fill="#7a1f1f" stroke="${K}" stroke-width="4"/><path d="M-6,72 q8,22 18,8" fill="#f07f8f" stroke="${K}" stroke-width="3"/>`;
  else if(m>0.05) g+=`<path d="M-30,58 Q0,${58+m*44} 30,58Z" fill="#7a1f1f" stroke="${K}" stroke-width="4"/><path d="M-22,59 l6,12 l6,-11 M10,59 l6,12 l6,-11" fill="#fff" stroke="#fff" stroke-width="2"/>`;
  else g+=`<path d="M-26,60 Q-12,${e==='smug'?72:66} 0,60 Q12,${e==='smug'?72:66} 26,60" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  g+=`<g fill="${K}">${[-34,-22,22,34].map((xx,i)=>`<circle cx="${xx}" cy="${40+(i%2)*8}" r="3"/>`).join('')}</g>`;
  g+=`</g></g>`;
  return g;
}

// ---------- ENGEREK YILANI ----------  o:{t,rise(0-1),strike(0-1),mouth,tongue}
function snake(x,y,s,o={}){
  const t=o.t||0, rise=o.rise===undefined?1:o.rise, st=o.strike||0;
  const N=40, pts=[];
  for(let i=0;i<=N;i++){const u=i/N;
    let px=-300+u*420, py=60+Math.sin(u*9-t*3)*18*(1-u);
    if(u>0.55){const v=(u-0.55)/0.45; px=lerp(px,110+v*(70+st*170)-Math.sin(v*Math.PI)*55,rise); py=lerp(py,60-(1-Math.cos(v*Math.PI*0.9))*150*rise-st*v*30,rise);}
    pts.push([px,py]);}
  const w=u=>u>0.92?lerp(40,34,(u-0.92)/0.08):lerp(14,42,Math.sin(Math.min(1,u*1.15)*Math.PI*0.6));
  const L=[],R=[];
  for(let i=0;i<=N;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(N,i+1)];const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;const nx=-dy/l,ny=dx/l,ww=w(i/N);
    L.push([pts[i][0]+nx*ww,pts[i][1]+ny*ww]);R.push([pts[i][0]-nx*ww,pts[i][1]-ny*ww]);}
  const d='M'+L.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' L')+' L'+R.reverse().map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' L')+'Z';
  let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  g+=`<ellipse cx="-80" cy="96" rx="250" ry="20" fill="url(#gSoft)"/>`;
  g+=`<path d="${d}" fill="url(#gSnake)" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  // V desenleri
  for(let i=3;i<N-2;i+=3){const p=pts[i],q=pts[i+1];const a=Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI;const ww=w(i/N);
    g+=`<g transform="translate(${p[0].toFixed(1)},${p[1].toFixed(1)}) rotate(${a.toFixed(1)})"><path d="M${-ww*0.5},${-ww*0.7} L${ww*0.35},0 L${-ww*0.5},${ww*0.7}" fill="none" stroke="#4a2f17" stroke-width="${ww*0.32}" stroke-linejoin="round" stroke-linecap="round"/></g>`;}
  // kafa
  const h=pts[N], hp=pts[N-2]; const ha=Math.atan2(h[1]-hp[1],h[0]-hp[0])*180/Math.PI;
  g+=`<g transform="translate(${h[0].toFixed(1)},${h[1].toFixed(1)}) rotate(${(ha*0.25).toFixed(1)})">`;
  const tg=o.tongue!==undefined?o.tongue:((t*1.3%1)<0.25?1:0);
  if(tg) g+=`<path d="M70,12 L118,10 L132,0 M118,10 L134,20" stroke="#d0303a" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const m=o.mouth||0;
  g+=`<path d="M-48,-48 Q34,-68 88,-20 Q98,0 88,${20+m*18} Q34,${50+m*10} -48,42Z" fill="url(#gSnake)" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  if(m>0.05) g+=`<path d="M10,${14} Q50,${20+m*20} 80,${10+m*10}" fill="#7a1f1f" stroke="${K}" stroke-width="3"/><path d="M60,13 l4,${16*m} l4,${-15*m}" fill="#fff" stroke="#fff"/>`;
  g+=`<path d="M-30,-36 Q20,-48 60,-22" stroke="#4a2f17" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  g+=`<g transform="translate(28,-14)"><ellipse rx="17" ry="15" fill="#f4e27a" stroke="${K}" stroke-width="4"/><ellipse rx="4" ry="12" fill="#111"/><circle cx="-5" cy="-6" r="4" fill="#fff"/></g>`;
  g+=`<path d="M8,-36 L46,-28" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`;
  g+=`<circle cx="72" cy="-2" r="3" fill="${K}"/>`;
  g+=`</g></g>`;
  return g;
}

// ---------- ARI ----------
function bee(x,y,s,t,rot=0){
  const f=Math.sin(t*60)*0.5+0.5;
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s})">
  <ellipse cx="-4" cy="-14" rx="12" ry="${6+f*8}" fill="#eaf6ff" stroke="${K}" stroke-width="2" opacity=".85" transform="rotate(-20)"/>
  <ellipse cx="8" cy="-14" rx="10" ry="${5+f*7}" fill="#eaf6ff" stroke="${K}" stroke-width="2" opacity=".85" transform="rotate(20)"/>
  <ellipse rx="18" ry="13" fill="#ffd23f" stroke="${K}" stroke-width="3"/>
  <path d="M-6,-12 v24 M4,-12 v24" stroke="${K}" stroke-width="5"/>
  <circle cx="16" cy="-3" r="3" fill="${K}"/><path d="M-18,0 l-8,0" stroke="${K}" stroke-width="3"/></g>`;
}
