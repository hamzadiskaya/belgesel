// ===== Tavuk, civciv, horoz, kümes =====
function hen(x,y,s,o={}){const t=o.t||0,flip=o.flip?-1:1,peck=o.peck?Math.max(0,Math.sin(t*6))*50:0,C=o.col||'#b5602c',D=o.dark||'#8a3f18',roo=o.rooster,sit=o.sit;
  let g=`<g transform="translate(${x},${y}) scale(${s*flip},${s})">`;
  if(!sit)g+=`<path d="M-10,-60 L-20,0 M20,-60 L30,0" stroke="#e8a030" stroke-width="10"/><path d="M-20,0 l-24,4 M-20,0 l20,6 M30,0 l-20,4 M30,0 l24,6" stroke="#e8a030" stroke-width="8" stroke-linecap="round"/>`;
  // kuyruk
  if(roo)g+=`${[[-150,-260,'#2a4a3a'],[-190,-200,'#3a2a5a'],[-170,-150,'#1f3a2a']].map(([ex,ey,c],i)=>`<path d="M-90,-120 Q${ex+40},${ey-60+Math.sin(t*2+i)*8} ${ex},${ey+40}" stroke="${c}" stroke-width="30" fill="none" stroke-linecap="round"/>`).join('')}`;
  else g+=`<path d="M-100,-120 L-160,-210 L-130,-110Z" fill="${D}" stroke="${K}" stroke-width="5"/>`;
  g+=`<ellipse cx="0" cy="${sit?-70:-110}" rx="${sit?130:110}" ry="${sit?75:70}" fill="${C}" stroke="${K}" stroke-width="${SW}"/><path d="M-60,${sit?-90:-130} Q0,${sit?-40:-80} 60,${sit?-90:-130} Q10,${sit?-60:-100} -60,${sit?-90:-130}Z" fill="${D}" opacity=".8"/>`;
  // baş
  const hx=80,hy=(sit?-140:-200)+peck;
  g+=`<g transform="translate(${hx},${hy}) rotate(${peck*0.8})">`;
  g+=`<path d="M-30,40 Q-20,-20 10,-40 Q40,-40 46,0 Q40,40 0,60Z" fill="${roo?'#e0742a':C}" stroke="${K}" stroke-width="${SW}"/>`;
  g+=`<path d="M-6,-44 q8,-${roo?40:24} 18,-6 q10,-${roo?40:26} 18,0 q12,-${roo?34:20} 16,8Z" fill="#e8302a" stroke="${K}" stroke-width="4"/>`;
  g+=`<path d="M40,6 q8,${roo?36:22} -6,${roo?30:18} q-10,-10 0,-24Z" fill="#e8302a" stroke="${K}" stroke-width="4"/>`;
  g+=`<path d="M42,-8 L72,2 L42,12Z" fill="#f2b632" stroke="${K}" stroke-width="4"/>`;
  if(o.mouth)g+=`<path d="M42,4 L70,14 L42,16Z" fill="#f2b632" stroke="${K}" stroke-width="4"/>`;
  g+=`<circle cx="24" cy="-12" r="7" fill="#1a1a1a"/><circle cx="22" cy="-14" r="2.5" fill="#fff"/></g>`;
  if(o.wing)g+=`<path d="M-40,-120 Q-140,-200 -200,-110 Q-120,-80 -40,-90Z" fill="${D}" stroke="${K}" stroke-width="5"/>`;
  return g+`</g>`;}
function chick(x,y,s,o={}){const t=o.t||0,flip=o.flip?-1:1,peck=o.peck?Math.max(0,Math.sin(t*7))*20:0,hop=o.run?Math.abs(Math.sin(t*12))*10:0;
  return `<g transform="translate(${x},${y-hop}) scale(${s*flip},${s})"><path d="M-6,-20 L-8,0 M10,-20 L12,0" stroke="#e8a030" stroke-width="5"/><ellipse cx="0" cy="-44" rx="40" ry="32" fill="#ffe14a" stroke="${K}" stroke-width="5"/><g transform="translate(28,${-70+peck})"><circle r="24" fill="#ffe14a" stroke="${K}" stroke-width="5"/><path d="M20,-4 L36,2 L20,8Z" fill="#f29a32" stroke="${K}" stroke-width="3"/><circle cx="8" cy="-6" r="4.5" fill="#1a1a1a"/></g><path d="M-30,-50 q-14,-4 -16,-16" stroke="#ffd23f" stroke-width="6" fill="none"/></g>`;}
function eggX(x,y,s,day,t){const d=day||0;let g=`<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="190" ry="250" fill="#fff8ec" stroke="${K}" stroke-width="9"/><ellipse cx="0" cy="-200" rx="70" ry="30" fill="#e8f4ff" stroke="#9ab" stroke-width="4" opacity="${d>=19?1:0.5}"/>`;
  const yk=Math.max(0.15,1-d/21);g+=`<circle cx="0" cy="40" r="${110*yk+10}" fill="#ffc21a" stroke="#e0a000" stroke-width="5"/>`;
  if(d>=1){const e=Math.min(1,d/18);g+=`<g transform="translate(${-20+e*10},${-20+e*20}) scale(${0.15+e*0.85})"><ellipse cx="0" cy="0" rx="110" ry="90" fill="${d>=12?'#ffe68a':'#ffc4cf'}" stroke="${K}" stroke-width="6"/><circle cx="70" cy="-50" r="55" fill="${d>=12?'#ffe68a':'#ffc4cf'}" stroke="${K}" stroke-width="6"/><circle cx="85" cy="-60" r="${d>=1?14:0}" fill="#3a2a2a"/>${d>=6?`<path d="M118,-50 L150,-40 L118,-30Z" fill="#f2b632" stroke="${K}" stroke-width="4"/><circle cx="148" cy="-40" r="5" fill="#fff"/>`:''}${d>=2?`<circle cx="0" cy="0" r="${12+Math.sin(t*8)*5}" fill="#e8302a"/>`:''}</g>`;}
  return g+`</g>`;}
function coopL(t,o={}){let s=`<rect width="${VW}" height="${VH}" fill="url(#gSkyMx)"/>`;if(o.inside){s=`<rect width="${VW}" height="${VH}" fill="#8a6a44"/>${Array.from({length:12},(_,i)=>`<rect x="${i*170}" y="0" width="160" height="${VH}" fill="#9a7a50" stroke="#6a4a2a" stroke-width="6"/>`).join('')}<rect y="820" width="${VW}" height="260" fill="#e8c878"/>`;for(let i=0;i<60;i++)s+=`<path d="M${rnd(i)*VW},${830+rnd(i+1)*240} l30,-8" stroke="#c9a050" stroke-width="5"/>`;return s;}
  s+=`<path d="M0,620 Q960,560 1920,620 L1920,${VH} L0,${VH}Z" fill="#9fcf6a"/>`;
  s+=`<g transform="translate(1500,640)"><rect x="-220" y="-240" width="440" height="240" fill="#c9773a" stroke="${K}" stroke-width="7"/><path d="M-250,-240 L0,-380 L250,-240Z" fill="#8a3a2a" stroke="${K}" stroke-width="7"/><rect x="-50" y="-140" width="100" height="140" fill="#5a3a1e" stroke="${K}" stroke-width="6"/><rect x="-60" y="-10" width="120" height="16" fill="#7a5230"/></g>`;
  for(let i=0;i<14;i++)s+=`<rect x="${i*90}" y="580" width="16" height="100" fill="#c9a06a" stroke="${K}" stroke-width="4"/>`;s+=`<rect x="0" y="600" width="1250" height="14" fill="#c9a06a" stroke="${K}" stroke-width="3"/>`;
  s+=`<path d="M0,760 Q900,720 1920,770 L1920,${VH} L0,${VH}Z" fill="#c9a86a"/>`;for(let i=0;i<30;i++)s+=`<circle cx="${rnd(i+70)*VW}" cy="${790+rnd(i+71)*260}" r="${4+rnd(i)*5}" fill="#a8885a"/>`;
  return s;}
function strawNest(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="240" ry="70" fill="#e8c878" stroke="${K}" stroke-width="6"/>`;for(let i=0;i<30;i++){const a=i/30*Math.PI*2;g+=`<path d="M${Math.cos(a)*200},${Math.sin(a)*50} l${Math.cos(a+1)*50},${Math.sin(a+1)*20}" stroke="#c9a050" stroke-width="6"/>`;}return g+`</g>`;}
