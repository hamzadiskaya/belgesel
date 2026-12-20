// ===== Koala ve okaliptüs ormanı =====
const DEFS7=`<defs>
<linearGradient id="gKoala" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9adb5"/><stop offset="1" stop-color="#868a93"/></linearGradient>
<linearGradient id="gEuc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8d4e8"/><stop offset=".7" stop-color="#d8eef0"/><stop offset="1" stop-color="#eef2d8"/></linearGradient>
</defs>`;
// koala: origin = oturma noktası. pose: sit | hug | climb | sleep
function koala(x,y,s,o={}){const t=o.t||0,pose=o.pose||'sit',flip=o.flip?-1:1,baby=o.baby;const C='url(#gKoala)',W='#e9e9ec';
  const br=Math.sin(t*1.2)*2;let g=`<g transform="translate(${x},${y}) scale(${s*flip},${s})">`;
  const limb=(sx,sy,ex,ey,w=36)=>`<path d="M${sx},${sy} L${ex},${ey}" stroke="${K}" stroke-width="${w+10}" stroke-linecap="round"/><path d="M${sx},${sy} L${ex},${ey}" stroke="#9a9ea7" stroke-width="${w}" stroke-linecap="round"/><g transform="translate(${ex},${ey})">${[-14,-4,8].map(a=>`<path d="M0,0 l${a},18" stroke="#3a3a3a" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`;
  if(pose==='hug'){g+=limb(-60,-160,40,-200)+limb(-60,-60,40,-40);}
  if(o.back)g+=`<g transform="translate(-110,-190) scale(.42)">${koala(0,0,1,{t:t+1,baby:1,pose:'sit',look:o.backLook||[0.3,0]})}</g>`;
  // gövde
  g+=`<ellipse cx="0" cy="${-100+br}" rx="${pose==='sleep'?110:90}" ry="${pose==='sleep'?80:110}" fill="${C}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="${pose==='hug'?-20:10}" cy="${-80+br}" rx="50" ry="70" fill="${W}" opacity=".85"/>`;
  if(pose==='sit'){g+=limb(-40,-150,-70,-40)+limb(40,-150,80,-60)+limb(-50,-20,-90,20,40)+limb(50,-20,90,20,40);}
  if(pose==='climb'){g+=limb(-50,-160,-30,-300)+limb(50,-160,40,-280)+limb(-50,-30,-40,40,40)+limb(50,-30,50,50,40);}
  if(pose==='sleep'){g+=limb(-60,-60,-130,-20)+limb(60,-60,130,-20);}
  // baş
  const hy=pose==='sleep'?-170:-250;const hx=pose==='hug'?-20:0;
  g+=`<g transform="translate(${hx},${hy+br})">`;
  [[-1],[1]].forEach(([sd])=>{g+=`<circle cx="${sd*95}" cy="-50" r="58" fill="${C}" stroke="${K}" stroke-width="${SW}"/><circle cx="${sd*95}" cy="-48" r="36" fill="${W}"/>${Array.from({length:7},(_,i)=>`<path d="M${sd*(110+Math.cos(i)*30)},${-60+Math.sin(i*1.3)*30} l${sd*10},${-6}" stroke="#fff" stroke-width="4"/>`).join('')}`;});
  g+=`<ellipse cx="0" cy="0" rx="100" ry="88" fill="${C}" stroke="${K}" stroke-width="${SW}"/>`;
  const sl=pose==='sleep'||o.sleep;
  if(sl)g+=`<path d="M-50,-6 q14,10 28,0 M22,-6 q14,10 28,0" stroke="${K}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  else{const lk=o.look||[0,0];g+=`<circle cx="-38" cy="-12" r="${baby?16:12}" fill="#1a1a1a"/><circle cx="38" cy="-12" r="${baby?16:12}" fill="#1a1a1a"/><circle cx="${-42+lk[0]*3}" cy="-17" r="4" fill="#fff"/><circle cx="${34+lk[0]*3}" cy="-17" r="4" fill="#fff"/>`;}
  g+=`<path d="M-26,-6 C-30,30 -24,52 0,54 C24,52 30,30 26,-6 C20,-24 -20,-24 -26,-6Z" fill="#2c2c30" stroke="${K}" stroke-width="5"/><ellipse cx="-8" cy="6" rx="6" ry="10" fill="#5a5a60"/>`;
  const m=o.mouth||0;g+=m>0.1?`<ellipse cx="0" cy="70" rx="${16+m*10}" ry="${6+m*16}" fill="#4a1a1a" stroke="${K}" stroke-width="4"/>`:`<path d="M-14,66 q14,8 28,0" stroke="${K}" stroke-width="4" fill="none"/>`;
  if(o.leaf)g+=`<g transform="translate(20,64) rotate(${Math.sin(t*6)*10})"><ellipse cx="40" cy="0" rx="46" ry="12" fill="#8fb39a" stroke="${K}" stroke-width="4"/></g>`;
  g+=`</g>`;
  return g+`</g>`;}
function joeyPink(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,10 C-40,-20 -10,-40 20,-30 C40,-20 44,10 20,24 C0,34 -24,30 -30,10Z" fill="#ffb3c4" stroke="${K}" stroke-width="4"/><circle cx="18" cy="-18" r="4" fill="#8a4a5a"/><path d="M-20,20 l-10,${10+Math.sin(t*8)*4} M0,26 l-4,12" stroke="#ff8fa3" stroke-width="6" stroke-linecap="round"/></g>`;}
function eucTree(x,y,s,t){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-50,0 C-40,-300 -60,-500 -20,-760 L20,-760 C50,-500 40,-300 60,0Z" fill="url(#gBark)" stroke="${K}" stroke-width="7"/><path d="M0,-560 C-140,-620 -260,-640 -340,-620 M0,-660 C150,-720 270,-730 340,-700" stroke="#d6cbb8" stroke-width="30" stroke-linecap="round" fill="none"/>`;
  [[-320,-680,150],[330,-760,160],[0,-860,180],[-160,-800,130],[180,-840,130]].forEach(([cx,cy,r],i)=>{g+=`<ellipse cx="${cx+Math.sin(t*0.7+i)*5}" cy="${cy}" rx="${r}" ry="${r*0.55}" fill="${['#8fb39a','#9cc0a5','#7fa48a'][i%3]}" stroke="${K}" stroke-width="6"/>`;for(let k=0;k<5;k++)g+=`<ellipse cx="${cx-r*0.6+k*r*0.3}" cy="${cy+r*0.4}" rx="10" ry="30" fill="#7fa48a" stroke="${K}" stroke-width="3" transform="rotate(${k*8-16} ${cx-r*0.6+k*r*0.3} ${cy+r*0.4})"/>`;});return g+`</g>`;}
function eucForestL(t,o={}){let s=`<rect width="${VW}" height="${VH}" fill="url(#gEuc)"/>`;if(o.night)s=`<rect width="${VW}" height="${VH}" fill="#13203a"/><circle cx="1600" cy="180" r="70" fill="#fff8d0"/>`;
  s+=`<path d="M0,820 Q600,760 1200,820 T1920,800 L1920,${VH} L0,${VH}Z" fill="${o.night?'#1f2a2a':'#c9c79a'}"/>`;
  for(let i=0;i<7;i++)s+=`<g opacity=".6">${eucTree(100+i*300,880,0.45,t+i)}</g>`;
  if(o.hot)s+=`<rect width="${VW}" height="${VH}" fill="#ff9a3a" opacity=".18"/><circle cx="1650" cy="160" r="110" fill="#ffd23f"/>`;
  return s;}
function dingo(x,y,s,t){return dog(x,y,s,t).replace(/#c98a4a/g,'#d9a05a').replace('#8a5a2a','#c98a4a');}
function pythonSnake(x,y,s,t){let d='M0,0';for(let i=1;i<=12;i++)d+=` L${-i*30},${Math.sin(t*3+i*0.8)*20}`;return `<g transform="translate(${x},${y}) scale(${s})"><path d="${d}" stroke="${K}" stroke-width="44" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#8a7a3a" stroke-width="34" fill="none" stroke-linecap="round" stroke-dasharray="20 14"/><ellipse cx="14" cy="0" rx="34" ry="24" fill="#8a7a3a" stroke="${K}" stroke-width="5"/><circle cx="24" cy="-8" r="5"/></g>`;}
function car(x,y,s,c='#4a8fe0'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200,-40 L-160,-110 L120,-110 L180,-40 L220,-30 L220,20 L-220,20 L-220,-30Z" fill="${c}" stroke="${K}" stroke-width="7"/><rect x="-140" y="-100" width="110" height="50" fill="#bfe3ff" stroke="${K}" stroke-width="5"/><rect x="-10" y="-100" width="110" height="50" fill="#bfe3ff" stroke="${K}" stroke-width="5"/><circle cx="-130" cy="24" r="36" fill="#222" stroke="${K}" stroke-width="6"/><circle cx="130" cy="24" r="36" fill="#222" stroke="${K}" stroke-width="6"/></g>`;}
function koalaBridge(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-500" y="-30" width="1000" height="30" fill="#8a6a44" stroke="${K}" stroke-width="6"/>${[-450,-150,150,450].map(px=>`<rect x="${px-12}" y="-30" width="24" height="330" fill="#7a5a3a" stroke="${K}" stroke-width="5"/>`).join('')}<path d="M-500,-30 C-200,-120 200,-120 500,-30" stroke="#5a4a3a" stroke-width="12" fill="none"/></g>`;}
function auMapK(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="260" fill="#7fc8e8" stroke="#fff" stroke-width="10"/><path d="M-200,-40 L-150,-110 L-60,-130 L-20,-170 L30,-120 L80,-170 L120,-120 L170,-60 L200,20 L170,90 L100,140 L40,120 L-20,140 L-90,100 L-180,80 L-220,20Z" fill="#e8a65a" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M130,-90 L190,0 L170,90 L120,120 L110,40Z" fill="#7fbf5a" opacity=".8"/><text y="225" text-anchor="middle" font-size="44" fill="#fff" stroke="${K}" stroke-width="6" paint-order="stroke" font-family="B" font-weight="800">AVUSTRALYA</text></g>`;}
