// ===== Yeni karakterler ve ortamlar (ahtapot, köpekbalığı, çita, sırtlan, penguen) =====
const DEFS2=`<defs>
<radialGradient id="gOcto" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#ff9a6b"/><stop offset=".7" stop-color="#e5532f"/><stop offset="1" stop-color="#a8331f"/></radialGradient>
<radialGradient id="gOctoRock" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#a59a8c"/><stop offset=".7" stop-color="#7b7065"/><stop offset="1" stop-color="#564d45"/></radialGradient>
<linearGradient id="gShark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f97a8"/><stop offset=".55" stop-color="#5d7587"/><stop offset=".56" stop-color="#eef3f5"/><stop offset="1" stop-color="#d7e0e5"/></linearGradient>
<radialGradient id="gCheetah" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#ffd98a"/><stop offset=".7" stop-color="#e9b45a"/><stop offset="1" stop-color="#c58b35"/></radialGradient>
<radialGradient id="gHyena" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#d8c09a"/><stop offset=".7" stop-color="#b59a72"/><stop offset="1" stop-color="#8a714f"/></radialGradient>
<linearGradient id="gPeng" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1c2533"/><stop offset="1" stop-color="#2f3b4f"/></linearGradient>
<radialGradient id="gBelly" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".8" stop-color="#eef1f4"/><stop offset="1" stop-color="#d3dae2"/></radialGradient>
<radialGradient id="gChick" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#d9dde2"/><stop offset="1" stop-color="#9aa3ad"/></radialGradient>
<radialGradient id="gEgg" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fffdf5"/><stop offset="1" stop-color="#ddd3bd"/></radialGradient>
<linearGradient id="gSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fb3d6"/><stop offset=".5" stop-color="#1679a8"/><stop offset="1" stop-color="#0b3d66"/></linearGradient>
<linearGradient id="gRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="gPolar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1638"/><stop offset=".55" stop-color="#27407a"/><stop offset="1" stop-color="#6a8fc2"/></linearGradient>
<linearGradient id="gPolarDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb2e5"/><stop offset=".6" stop-color="#bcd8f2"/><stop offset="1" stop-color="#eef6ff"/></linearGradient>
<linearGradient id="gAur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dffb4" stop-opacity="0"/><stop offset=".5" stop-color="#7dffb4" stop-opacity=".55"/><stop offset="1" stop-color="#5ad1ff" stop-opacity="0"/></linearGradient>
<linearGradient id="gInk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1430"/><stop offset="1" stop-color="#0a0712"/></linearGradient>
</defs>`;

// ---------------- AHTAPOT ----------------
// o:{t, col:0(turuncu)-1(kaya), bumps, squish(0-1 dar), blink, look, mouth, scared, swim}
function octopus(x,y,s,o={}){
  const t=o.t||0, c=o.col||0, sq=o.squish||0, sw=o.swim||0;
  const fill=c>0.5?'url(#gOctoRock)':'url(#gOcto)';
  const mix=(a,b)=>{const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);const r=Math.round(lerp(pa>>16,pb>>16,c)),g=Math.round(lerp((pa>>8)&255,(pb>>8)&255,c)),bl=Math.round(lerp(pa&255,pb&255,c));return '#'+((1<<24)+(r<<16)+(g<<8)+bl).toString(16).slice(1)};
  const armCol=mix('#e5532f','#6f655b'), sucker=mix('#ffd3b8','#9b9186');
  let g=`<g transform="translate(${x},${y}) scale(${s*(1-sq*0.55)},${s*(1+sq*0.25)})">`;
  // kollar
  for(let i=0;i<8;i++){
    const side=i<4?-1:1, k=i%4, base=(k-1.5)*34*side;
    const pts=[];for(let j=0;j<=12;j++){const u=j/12;
      const wave=Math.sin(t*(sw?6:2.2)+i*0.9+u*4)*(18+u*40)*(sw?0.4:1);
      const px=base*1.2+side*(u*(120+k*26)) + wave*side*0.6*(sw?0.2:1);
      const py=40+u*(sw?260:150)-Math.sin(u*Math.PI)*(sw?0:40)+(sw?0:wave*0.4);
      pts.push([px,py]);}
    const L=[],R=[];for(let j=0;j<=12;j++){const a=pts[Math.max(0,j-1)],b=pts[Math.min(12,j+1)];const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;const nx=-dy/l,ny=dx/l,ww=lerp(38,7,j/12);L.push([pts[j][0]+nx*ww,pts[j][1]+ny*ww]);R.push([pts[j][0]-nx*ww,pts[j][1]-ny*ww]);}
    const d='M'+L.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' L')+' L'+R.reverse().map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' L')+'Z';
    g+=`<path d="${d}" fill="${armCol}" stroke="${K}" stroke-width="${SW*0.8}" stroke-linejoin="round"/>`;
    for(let j=2;j<11;j+=2){const p=pts[j];g+=`<circle cx="${(p[0]+side*4).toFixed(1)}" cy="${(p[1]+8).toFixed(1)}" r="${lerp(7,3,j/12)}" fill="${sucker}" stroke="${K}" stroke-width="1.5"/>`;}
  }
  // kafa (manto)
  const br=1+Math.sin(t*2)*0.03;
  g+=`<g transform="scale(${br},${2-br})"><path d="M-120,40 C-150,-60 -110,-210 0,-215 C110,-210 150,-60 120,40 C80,75 -80,75 -120,40Z" fill="${fill}" stroke="${K}" stroke-width="${SW}"/>`;
  if(o.bumps){for(let i=0;i<14;i++){const bx=(rnd(i)-0.5)*200, by=-180+rnd(i+5)*200;g+=`<circle cx="${bx.toFixed(0)}" cy="${by.toFixed(0)}" r="${8+rnd(i+2)*10}" fill="${mix('#c8452a','#5d544c')}" stroke="${K}" stroke-width="2" opacity="${o.bumps}"/>`;}}
  else{for(let i=0;i<6;i++){g+=`<circle cx="${(-70+i*28).toFixed(0)}" cy="${(-150+Math.sin(i)*14).toFixed(0)}" r="6" fill="#fff" opacity=".35"/>`;}}
  g+=`<ellipse cx="-50" cy="-160" rx="36" ry="18" fill="#fff" opacity=".25" transform="rotate(-25 -50 -160)"/></g>`;
  // gözler
  const bl=o.blink!==undefined?o.blink:((t*0.31%1)>0.965?1:0);
  if(c<0.9||o.peek){g+=eye(-48,-40,30,{blink:bl,look:o.look||[0,0.2]})+eye(48,-40,30,{blink:bl,look:o.look||[0,0.2]});}
  else{g+=eye(-48,-40,18,{blink:bl,lid:0.4,lidCol:'#6f655b',look:o.look||[0.5,0]})+eye(48,-40,18,{blink:bl,lid:0.4,lidCol:'#6f655b',look:o.look||[0.5,0]});}
  // ağız / sifon
  const m=o.mouth||0;
  g+=m>0.05?`<ellipse cx="0" cy="20" rx="16" ry="${6+m*14}" fill="#7a1f1f" stroke="${K}" stroke-width="4"/>`:`<path d="M-16,18 Q0,${o.scared?10:30} 16,18" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  g+=`<ellipse cx="${o.scared?0:0}" cy="${-5}" rx="0" ry="0"/>`;
  if(o.blush!==0) g+=`<ellipse cx="-78" cy="6" rx="16" ry="9" fill="#ff8f8f" opacity="${0.35*(1-c)}"/><ellipse cx="78" cy="6" rx="16" ry="9" fill="#ff8f8f" opacity="${0.35*(1-c)}"/>`;
  return g+`</g>`;
}
function crab(x,y,s,t){const w=Math.sin(t*8)*6;
  return `<g transform="translate(${x},${y}) scale(${s})">${[-1,1].map(d=>[0,1,2].map(i=>`<path d="M${d*30},10 l${d*40},${10+i*8} l${d*10},20" stroke="${K}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')).join('')}
  <path d="M-40,-10 q-40,-50 -10,-60 M40,-10 q40,-50 10,-60" stroke="#d84b3b" stroke-width="12" fill="none"/><circle cx="-50" cy="${-75+w}" r="18" fill="#e85a48" stroke="${K}" stroke-width="5"/><circle cx="50" cy="${-75-w}" r="18" fill="#e85a48" stroke="${K}" stroke-width="5"/>
  <ellipse rx="56" ry="34" fill="#e85a48" stroke="${K}" stroke-width="6"/><circle cx="-14" cy="-36" r="9" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="14" cy="-36" r="9" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="-13" cy="-36" r="4"/><circle cx="15" cy="-36" r="4"/></g>`;}

// ---------------- KÖPEKBALIĞI ----------------  o:{t, mouth, expr:'sly'|'search'|'blind'|'bye', flip}
function shark(x,y,s,o={}){
  const t=o.t||0, sw=Math.sin(t*3)*10, e=o.expr||'sly', m=o.mouth||0;
  let g=`<g transform="translate(${x},${y}) scale(${s*(o.flip?-1:1)},${s})">`;
  g+=`<path d="M-330,0 L-430,${-90+sw} L-405,0 L-430,${80+sw}Z" fill="#5d7587" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  g+=`<path d="M-40,-80 L10,-200 L60,-80Z" fill="#5d7587" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  g+=`<path d="M-340,0 C-260,-110 120,-130 260,-50 C320,-20 330,20 290,45 C150,110 -220,95 -340,0Z" fill="url(#gShark)" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  g+=`<path d="M20,60 L-40,150 L80,70Z" fill="#5d7587" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  for(let i=0;i<3;i++)g+=`<path d="M${120+i*22},-10 q-8,30 0,55" stroke="#3e5363" stroke-width="5" fill="none"/>`;
  if(m>0.05){g+=`<path d="M170,40 Q240,${40+m*60} 300,30 Q250,30 170,40Z" fill="#7a1f1f" stroke="${K}" stroke-width="4"/>`;for(let i=0;i<5;i++)g+=`<path d="M${185+i*22},${40-i*2} l9,14 l9,-14" fill="#fff" stroke="${K}" stroke-width="1.5"/>`;}
  else g+=`<path d="M175,42 Q240,58 295,32" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if(e==='blind') g+=`<path d="M195,-28 l30,18 m0,-18 l-30,18" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`;
  else g+=eye(210,-22,24,{lid:e==='sly'?0.45:e==='bye'?0.2:0,lidCol:'#5d7587',look:e==='search'?[Math.sin(t*3),0]:[0.4,0.1]});
  const bw={sly:'M180,-58 L240,-46',search:'M180,-62 Q210,-76 240,-60',blind:'M180,-50 L240,-62',bye:'M180,-56 Q210,-62 240,-54'}[e];
  g+=`<path d="${bw}" stroke="#2c3c48" stroke-width="9" stroke-linecap="round" fill="none"/>`;
  return g+`</g>`;
}

// ---------------- ÇİTA ----------------  o:{t, run(0/1), walk, cub, crouch, expr, mouth, look, blink}
function cheetah(x,y,s,o={}){
  const t=o.t||0, run=o.run||0, wk=o.walk||0, cub=o.cub;
  const cyc=t*(run?13:6.5);
  const str=run?Math.sin(cyc)*0.12:0;          // gövde esneme
  const bob=run?Math.sin(cyc*2)*-14:(wk?Math.abs(Math.sin(cyc))*-6:Math.sin(t*2)*2);
  const cr=o.crouch||0;
  let g=`<g transform="translate(${x},${y+bob+cr*30}) scale(${s*(o.flip?-1:1)},${s})">`;
  g+=`<ellipse cx="0" cy="${150-cr*30}" rx="230" ry="20" fill="url(#gSoft)"/>`;
  const leg=(lx,phase,front)=>{let a=run?Math.sin(cyc+phase)*48:(wk?Math.sin(cyc+phase)*22:0);
    return `<g transform="translate(${lx},${10+cr*10}) rotate(${a})"><path d="M-16,-20 C-18,40 -10,80 -14,${130-cr*40} Q0,${142-cr*40} 16,${130-cr*40} C12,80 18,40 16,-20Z" fill="url(#gCheetah)" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><circle cx="2" cy="${60-cr*20}" r="5" fill="#2a1d10"/><circle cx="-4" cy="${95-cr*30}" r="4" fill="#2a1d10"/></g>`};
  g+=leg(-150,Math.PI,0)+leg(-110,Math.PI+0.5,0);
  // kuyruk
  const tw=run?Math.sin(cyc*0.5)*25:Math.sin(t*2.4)*14;
  const tp=`M-185,-20 Q-300,${-10+tw} -360,${60+tw*1.5}`;
  g+=`<path d="${tp}" stroke="${K}" stroke-width="26" fill="none" stroke-linecap="round"/><path d="${tp}" stroke="#e9b45a" stroke-width="17" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<4;i++){const u=0.55+i*0.12;const px=lerp(-185,-360,u),py=lerp(-20,60+tw*1.5,u*u)+tw*Math.sin(u*Math.PI)*0.3;g+=`<circle cx="${px.toFixed(0)}" cy="${py.toFixed(0)}" r="9" fill="#2a1d10"/>`;}
  // gövde
  g+=`<g transform="scale(${1+str},${1-str*0.6})"><path d="M-195,-10 C-200,-70 -120,-88 -20,-84 C80,-82 150,-90 180,-50 C200,-20 180,40 130,48 C40,60 -60,62 -140,50 C-190,42 -192,20 -195,-10Z" fill="url(#gCheetah)" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  g+=`<path d="M-160,40 C-60,58 60,58 140,40" stroke="#fff1d6" stroke-width="14" fill="none" opacity=".7" stroke-linecap="round"/>`;
  for(let i=0;i<26;i++){const px=-170+rnd(i+11)*330, py=-70+rnd(i+31)*100;g+=`<circle cx="${px.toFixed(0)}" cy="${py.toFixed(0)}" r="${5+rnd(i)*4}" fill="#2a1d10"/>`;}
  if(cub) g+=`<path d="M-190,-30 C-160,-120 120,-130 175,-60 C140,-70 60,-60 -20,-62 C-100,-62 -160,-50 -190,-30Z" fill="#d6d9dc" stroke="${K}" stroke-width="${SW*0.8}"/>${Array.from({length:12},(_,i)=>`<path d="M${-170+i*28},${-80-Math.sin(i/11*Math.PI)*24} l8,-18 l8,18" fill="#d6d9dc" stroke="${K}" stroke-width="3"/>`).join('')}`;
  g+=`</g>`;
  g+=leg(110,0,1)+leg(150,0.5,1);
  // kafa
  const hb=run?-10:0;
  g+=`<g transform="translate(205,${-70+hb}) scale(${cub?1.25:1})">`;
  g+=`<ellipse cx="-18" cy="-52" rx="16" ry="18" fill="#e9b45a" stroke="${K}" stroke-width="${SW}"/><ellipse cx="34" cy="-56" rx="16" ry="18" fill="#e9b45a" stroke="${K}" stroke-width="${SW}"/><ellipse cx="-18" cy="-50" rx="7" ry="9" fill="#2a1d10"/><ellipse cx="34" cy="-54" rx="7" ry="9" fill="#2a1d10"/>`;
  g+=`<ellipse cx="8" cy="0" rx="64" ry="58" fill="${cub?'#e7d8b8':'url(#gCheetah)'}" stroke="${K}" stroke-width="${SW}"/>`;
  g+=`<ellipse cx="34" cy="26" rx="28" ry="20" fill="#fff4dc" stroke="${K}" stroke-width="3"/>`;
  g+=`<path d="M40,6 Q52,2 62,8 Q56,20 50,20 Q42,18 40,6Z" fill="#3a2516" stroke="${K}" stroke-width="3"/>`;
  // gözyaşı çizgileri
  g+=`<path d="M10,-6 C8,14 18,30 30,40" stroke="#1d130a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M48,-10 C52,6 54,16 56,24" stroke="#1d130a" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const bl=o.blink!==undefined?o.blink:((t*0.33%1)>0.965?1:0);
  g+=eye(12,-14,15,{blink:bl,lid:o.lid||0,lidCol:'#e9b45a',look:o.look||[0.5,0]})+eye(48,-16,13,{blink:bl,lid:o.lid||0,lidCol:'#e9b45a',look:o.look||[0.5,0]});
  const m=o.mouth||0;
  g+=m>0.05?`<path d="M28,38 Q44,${38+m*24} 60,34Z" fill="#7a1f1f" stroke="${K}" stroke-width="3"/>`:`<path d="M30,38 Q44,${o.smile?48:42} 58,34" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if(o.brow) g+=`<path d="M-2,${-36} L26,${-30}" stroke="#2a1d10" stroke-width="5" stroke-linecap="round"/><path d="M38,-34 L60,${-40}" stroke="#2a1d10" stroke-width="5" stroke-linecap="round"/>`;
  return g+`</g></g>`;
}
function gazelle(x,y,s,t,run){const cyc=t*12,b=run?Math.sin(cyc*2)*-8:0;
  const leg=(lx,p)=>`<g transform="translate(${lx},20) rotate(${run?Math.sin(cyc+p)*40:0})"><path d="M-5,0 L-6,80 L6,80 L5,0Z" fill="#c98a4b" stroke="${K}" stroke-width="3"/></g>`;
  return `<g transform="translate(${x},${y+b}) scale(${s})">${leg(-40,Math.PI)}${leg(40,0)}<ellipse rx="70" ry="34" fill="#d8a065" stroke="${K}" stroke-width="4"/><path d="M-60,8 Q0,24 60,8" stroke="#3a2516" stroke-width="6" fill="none"/><path d="M-60,14 Q0,40 60,14" fill="#fff" opacity=".8"/>${leg(-25,Math.PI+0.5)}${leg(55,0.5)}<path d="M55,-20 L80,-60 L100,-50 L82,-12Z" fill="#d8a065" stroke="${K}" stroke-width="4"/><path d="M84,-58 q-4,-30 6,-44 M92,-55 q2,-28 14,-38" stroke="${K}" stroke-width="4" fill="none"/><circle cx="92" cy="-48" r="3"/><path d="M-70,-6 l-14,-6" stroke="${K}" stroke-width="5"/></g>`;}

// ---------------- SIRTLAN ----------------  o:{t, laugh, walk, flip, mouth}
function hyena(x,y,s,o={}){
  const t=o.t||0, wk=o.walk||0, cyc=t*6, lg=o.laugh?Math.abs(Math.sin(t*14)):0;
  const bob=wk?Math.abs(Math.sin(cyc))*-6:lg*-6;
  let g=`<g transform="translate(${x},${y+bob}) scale(${s*(o.flip?-1:1)},${s})">`;
  g+=`<ellipse cx="0" cy="150" rx="220" ry="20" fill="url(#gSoft)"/>`;
  const leg=(lx,len,p)=>`<g transform="translate(${lx},0) rotate(${wk?Math.sin(cyc+p)*20:0})"><path d="M-22,-20 C-24,40 -16,${len*0.7} -18,${len} Q0,${len+14} 18,${len} C16,${len*0.7} 24,40 22,-20Z" fill="url(#gHyena)" stroke="${K}" stroke-width="${SW}"/><circle cx="0" cy="${len*0.5}" r="6" fill="#4a3826"/></g>`;
  g+=leg(-140,130,Math.PI)+leg(120,150,0)+leg(-90,130,0.6)+leg(170,150,Math.PI+0.6);
  g+=`<path d="M-200,0 Q-260,20 -270,70" stroke="${K}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-200,0 Q-260,20 -270,70" stroke="#4a3826" stroke-width="14" fill="none" stroke-linecap="round"/>`;
  g+=`<path d="M-205,20 C-215,-50 -120,-70 -20,-90 C80,-110 170,-120 210,-60 C235,-20 200,50 140,58 C40,70 -80,70 -150,60 C-200,52 -202,40 -205,20Z" fill="url(#gHyena)" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  g+=`<path d="M-120,-70 C-40,-100 80,-120 190,-100" stroke="#4a3826" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<20;i++){const px=-170+rnd(i+71)*340, py=-50+rnd(i+91)*90;g+=`<circle cx="${px.toFixed(0)}" cy="${py.toFixed(0)}" r="${7+rnd(i+3)*5}" fill="#5a4530" opacity=".85"/>`;}
  // kafa
  g+=`<g transform="translate(230,-80) rotate(${lg*-8})">`;
  g+=`<circle cx="-30" cy="-60" r="28" fill="url(#gHyena)" stroke="${K}" stroke-width="${SW}"/><circle cx="30" cy="-64" r="28" fill="url(#gHyena)" stroke="${K}" stroke-width="${SW}"/><circle cx="-30" cy="-58" r="13" fill="#7d6347"/><circle cx="30" cy="-62" r="13" fill="#7d6347"/>`;
  g+=`<ellipse cx="0" cy="0" rx="74" ry="66" fill="url(#gHyena)" stroke="${K}" stroke-width="${SW}"/>`;
  g+=`<ellipse cx="38" cy="26" rx="52" ry="36" fill="#4a3826" stroke="${K}" stroke-width="${SW*0.8}"/><ellipse cx="72" cy="12" rx="14" ry="10" fill="#111"/>`;
  const m=Math.max(o.mouth||0,lg);
  g+=m>0.05?`<path d="M10,40 Q50,${44+m*40} 88,30 Q60,38 10,40Z" fill="#7a1f1f" stroke="${K}" stroke-width="4"/><path d="M22,42 l6,10 l6,-10 M44,41 l6,10 l6,-10 M66,38 l6,9 l6,-9" fill="#fff" stroke="#fff" stroke-width="2"/>`:`<path d="M12,40 Q50,56 86,32" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  g+=eye(-14,-10,18,{lid:0.3,lidCol:'#b59a72',look:[0.5,0]})+eye(26,-14,16,{lid:0.3,lidCol:'#b59a72',look:[0.5,0]});
  g+=`<path d="M-34,-36 L2,-28 M14,-32 L44,-42" stroke="#4a3826" stroke-width="7" stroke-linecap="round"/>`;
  return g+`</g></g>`;
}

// ---------------- İMPARATOR PENGUEN ----------------  o:{t, egg(0/1 ayakta), pouch, blink, mouth, waddle, flip, sleep, lean}
function penguin(x,y,s,o={}){
  const t=o.t||0, wd=o.waddle?Math.sin(t*7)*6:0, br=1+Math.sin(t*1.8)*0.012;
  let g=`<g transform="translate(${x},${y}) rotate(${wd+(o.lean||0)}) scale(${s*(o.flip?-1:1)*br},${s/br})">`;
  g+=`<ellipse cx="0" cy="8" rx="120" ry="18" fill="url(#gSoft)"/>`;
  g+=`<path d="M-50,-4 q-30,8 -46,0 q16,-14 46,-14Z M50,-4 q30,8 46,0 q-16,-14 -46,-14Z" fill="#2a2a2a" stroke="${K}" stroke-width="4"/>`;
  // gövde
  g+=`<path d="M0,-470 C90,-470 120,-380 125,-280 C135,-140 120,-40 70,-10 C30,6 -30,6 -70,-10 C-120,-40 -135,-140 -125,-280 C-120,-380 -90,-470 0,-470Z" fill="url(#gPeng)" stroke="${K}" stroke-width="${SW}"/>`;
  g+=`<path d="M0,-330 C70,-320 95,-230 90,-140 C86,-60 60,-22 0,-16 C-60,-22 -86,-60 -90,-140 C-95,-230 -70,-320 0,-330Z" fill="url(#gBelly)"/>`;
  g+=`<path d="M-40,-340 C-20,-300 20,-300 40,-340 C30,-310 10,-290 0,-290 C-10,-290 -30,-310 -40,-340Z" fill="#ffd35a" opacity=".7"/>`;
  // kanatlar
  const fl=o.flap?Math.sin(t*10)*20:0;
  g+=`<path d="M-118,-290 C-170,-220 -175,-120 -150,-70 C-130,-110 -112,-200 -108,-270Z" fill="#1c2533" stroke="${K}" stroke-width="${SW}" transform="rotate(${-fl} -112 -280)"/>`;
  g+=`<path d="M118,-290 C170,-220 175,-120 150,-70 C130,-110 112,-200 108,-270Z" fill="#1c2533" stroke="${K}" stroke-width="${SW}" transform="rotate(${fl} 112 -280)"/>`;
  // kafa
  g+=`<g transform="translate(0,-410)"><ellipse cx="0" cy="0" rx="88" ry="80" fill="#121a26" stroke="${K}" stroke-width="${SW}"/>`;
  g+=`<path d="M-84,-6 C-96,20 -88,48 -66,60 C-70,40 -70,16 -62,-2Z" fill="#ffb627" stroke="${K}" stroke-width="3"/><path d="M84,-6 C96,20 88,48 66,60 C70,40 70,16 62,-2Z" fill="#ffb627" stroke="${K}" stroke-width="3"/>`;
  const bl=o.sleep?1:(o.blink!==undefined?o.blink:((t*0.27%1)>0.965?1:0));
  g+=eye(-30,-8,17,{blink:bl,look:o.look||[0,0.2]})+eye(30,-8,17,{blink:bl,look:o.look||[0,0.2]});
  const m=o.mouth||0;
  g+=`<path d="M-14,22 L0,${80} L14,22Z" fill="#20242c" stroke="${K}" stroke-width="3"/><path d="M-10,40 L0,72 L10,40" fill="none" stroke="#ff8c3a" stroke-width="5"/>`;
  if(m>0.05) g+=`<ellipse cx="0" cy="34" rx="10" ry="${m*10}" fill="#7a1f1f"/>`;
  g+=`<ellipse cx="-56" cy="26" rx="12" ry="7" fill="#ff9aa2" opacity=".4"/><ellipse cx="56" cy="26" rx="12" ry="7" fill="#ff9aa2" opacity=".4"/></g>`;
  // yumurta + kuluçka kıvrımı
  if(o.egg){g+=`<ellipse cx="0" cy="-34" rx="34" ry="42" fill="url(#gEgg)" stroke="${K}" stroke-width="4"/>`;
    if(o.pouch!==0) g+=`<path d="M-80,-70 C-40,-40 40,-40 80,-70 C76,-30 40,-6 0,-6 C-40,-6 -76,-30 -80,-70Z" fill="#e6ebf0" stroke="${K}" stroke-width="4" opacity="${o.pouch===undefined?1:o.pouch}"/>`;}
  return g+`</g>`;
}
function chick(x,y,s,o={}){const t=o.t||0,hop=o.hop?Math.abs(Math.sin(t*6))*-20:0;
  let g=`<g transform="translate(${x},${y+hop}) scale(${s})">`;
  g+=`<path d="M0,-200 C70,-200 90,-130 90,-80 C90,-20 50,0 0,0 C-50,0 -90,-20 -90,-80 C-90,-130 -70,-200 0,-200Z" fill="url(#gChick)" stroke="${K}" stroke-width="${SW}"/>`;
  for(let i=0;i<10;i++)g+=`<path d="M${-80+i*17},${-30-Math.sin(i/9*Math.PI)*14} q4,-12 8,0" stroke="#7f8893" stroke-width="3" fill="none"/>`;
  g+=`<path d="M-86,-90 q-30,30 -16,60 M86,-90 q30,30 16,60" stroke="#8b949e" stroke-width="16" fill="none" stroke-linecap="round" transform="rotate(${o.wave?Math.sin(t*10)*14:0})"/>`;
  g+=`<g transform="translate(0,-170)"><ellipse rx="78" ry="66" fill="#141a22" stroke="${K}" stroke-width="${SW}"/><path d="M-60,-6 C-60,40 -20,60 0,60 C20,60 60,40 60,-6 C40,10 20,14 0,14 C-20,14 -40,10 -60,-6Z" fill="#fff"/>`;
  g+=eye(-26,6,20,{look:o.look||[0,0.3]})+eye(26,6,20,{look:o.look||[0,0.3]});
  const m=o.mouth||0;g+=`<path d="M-10,30 L0,52 L10,30Z" fill="#2a2a2a" stroke="${K}" stroke-width="3"/>`;if(m>0.05)g+=`<ellipse cx="0" cy="36" rx="8" ry="${4+m*8}" fill="#7a1f1f"/>`;
  g+=`<ellipse cx="-50" cy="30" rx="10" ry="6" fill="#ff9aa2" opacity=".6"/><ellipse cx="50" cy="30" rx="10" ry="6" fill="#ff9aa2" opacity=".6"/></g>`;
  if(o.shell) g+=`<path d="M-80,-40 l20,-26 l18,22 l20,-26 l20,26 l20,-24 l20,24 l20,-22 V20 H-80Z" fill="url(#gEgg)" stroke="${K}" stroke-width="4"/>`;
  return g+`</g>`;}

// ---------------- ORTAMLAR ----------------
function underwater(t,depth=0){
  let s=`<rect width="1080" height="1920" fill="url(#gSea)"/>`;
  for(let i=0;i<6;i++){const x=100+i*180+Math.sin(t*0.5+i)*40;s+=`<path d="M${x-40},0 L${x+40},0 L${x+160},1400 L${x+20},1400Z" fill="url(#gRay)" opacity="${0.5+0.4*Math.sin(t+i)}"/>`;}
  s+=`<path d="M0,1350 Q270,1300 540,1340 T1080,1330 L1080,1920 L0,1920Z" fill="#e6c98f"/><path d="M0,1420 Q300,1390 600,1430 T1080,1420" stroke="#d1b077" stroke-width="10" fill="none"/>`;
  for(let i=0;i<5;i++){const x=60+i*240,h=180+rnd(i)*120,sw=Math.sin(t*1.5+i)*14;s+=`<path d="M${x},1360 Q${x+sw},${1360-h*0.5} ${x+sw*1.5},${1360-h}" stroke="#2f9e6a" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M${x+20},1370 Q${x+20-sw},${1370-h*0.4} ${x+30-sw},${1370-h*0.8}" stroke="#3fbf7f" stroke-width="12" fill="none" stroke-linecap="round"/>`;}
  s+=`<g transform="translate(160,1360)"><path d="M0,0 C-10,-80 -60,-90 -50,-150 M0,0 C10,-90 50,-100 40,-170 M0,0 C0,-60 0,-90 0,-130" stroke="#ff7aa2" stroke-width="22" fill="none" stroke-linecap="round"/></g>`;
  s+=`<g transform="translate(960,1370)"><path d="M0,0 C-20,-60 -70,-70 -60,-120 M0,0 C20,-70 60,-80 50,-140" stroke="#ffb35c" stroke-width="20" fill="none" stroke-linecap="round"/></g>`;
  for(let i=0;i<18;i++){const x=rnd(i)*1080+Math.sin(t*2+i)*14,y=1500-((t*90+rnd(i+3)*1500)%1500);s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${5+rnd(i+7)*10}" fill="none" stroke="#dff7ff" stroke-width="3" opacity=".7"/>`;}
  return s;
}
function rock(x,y,s,col='#7b7065'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-260,0 C-270,-120 -170,-260 -20,-270 C140,-280 250,-160 260,0Z" fill="${col}" stroke="${K}" stroke-width="7"/><path d="M-180,-120 q40,-40 90,-20 M40,-200 q50,-10 80,30 M-60,-60 q30,-20 60,0" stroke="#5e554d" stroke-width="6" fill="none"/>${Array.from({length:8},(_,i)=>`<circle cx="${(-200+rnd(i+40)*400).toFixed(0)}" cy="${(-30-rnd(i+60)*200).toFixed(0)}" r="${6+rnd(i)*8}" fill="#6a6058"/>`).join('')}</g>`;}
function polar(t,mode='night',blizz=0){
  let s=`<rect width="1080" height="1920" fill="url(#${mode==='day'?'gPolarDay':'gPolar'})"/>`;
  if(mode!=='day'){for(let i=0;i<50;i++)s+=`<circle cx="${(rnd(i)*1080).toFixed(0)}" cy="${(rnd(i+5)*800).toFixed(0)}" r="${1.5+rnd(i+2)*2}" fill="#fff" opacity="${0.4+0.5*Math.abs(Math.sin(t+i))}"/>`;
    for(let k=0;k<2;k++){let d='M-100,'+(300+k*160);for(let i=0;i<=12;i++){d+=` L${-100+i*110},${300+k*160+Math.sin(t*0.6+i*0.8+k)*60}`;}s+=`<path d="${d}" stroke="url(#gAur)" stroke-width="${120-k*40}" fill="none" opacity=".8"/>`;}}
  s+=`<path d="M0,1180 L160,1080 L300,1160 L470,1040 L640,1150 L820,1060 L1080,1170 L1080,1920 L0,1920Z" fill="${mode==='day'?'#dcebfa':'#9fb6d8'}" stroke="#7d97bd" stroke-width="5"/>`;
  s+=`<path d="M0,1300 Q540,1250 1080,1300 L1080,1920 L0,1920Z" fill="${mode==='day'?'#f6fbff':'#cfdcf0'}"/>`;
  for(let i=0;i<10;i++)s+=`<path d="M${rnd(i)*1080},${1340+rnd(i+3)*500} q60,-14 120,0" stroke="#b9cbe4" stroke-width="6" fill="none"/>`;
  const n=40+Math.floor(blizz*80);
  for(let i=0;i<n;i++){const sp=60+blizz*500;const x=((rnd(i)*1080+t*sp*(0.6+rnd(i+1)))%1180)-50, y=((rnd(i+9)*1920+t*(80+rnd(i+4)*60))%1920);
    s+=blizz>0.3?`<path d="M${x.toFixed(0)},${y.toFixed(0)} l${(-40*blizz).toFixed(0)},2" stroke="#fff" stroke-width="${3+rnd(i)*4}" stroke-linecap="round" opacity=".85"/>`:`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${3+rnd(i+2)*4}" fill="#fff" opacity=".9"/>`;}
  if(blizz>0) s+=`<rect width="1080" height="1920" fill="#eaf2ff" opacity="${blizz*0.25}"/>`;
  return s;
}
function iceSea(t){return `<path d="M0,1250 L1080,1250 L1080,1920 L0,1920Z" fill="#2f6fb0"/>${Array.from({length:6},(_,i)=>`<path d="M${(i*190+Math.sin(t+i)*20).toFixed(0)},${1300+i*60} q50,-14 100,0" stroke="#9cd2ff" stroke-width="6" fill="none"/>`).join('')}`;}
