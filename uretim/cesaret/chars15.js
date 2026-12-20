// ===== Papağan, sinek kuşu, devekuşu =====
function parrot(x,y,s,o={}){const t=o.t||0,flip=o.flip?-1:1,chick=o.chick,fly=o.fly,f=fly?Math.sin(t*8)*50:0,C=chick?'#b8b8c0':'#9aa0a8',D='#6a7078';
  let g=`<g transform="translate(${x},${y}) scale(${s*flip},${s})">`;
  if(!chick)g+=`<path d="M-60,60 L-120,170 L-60,140 L-30,70Z" fill="#e0302a" stroke="${K}" stroke-width="6"/>`;
  if(fly)g+=`<path d="M-20,-20 Q-160,${-140+f} -260,${-60+f} Q-140,${-10+f*0.4} -20,20Z" fill="${D}" stroke="${K}" stroke-width="6"/>`;
  g+=`<ellipse cx="0" cy="0" rx="${chick?70:80}" ry="${chick?80:100}" fill="${C}" stroke="${K}" stroke-width="${SW}"/>`;
  for(let i=0;i<6;i++)g+=`<path d="M${-40+i*14},${-40+i*8} q10,10 20,0" stroke="${D}" stroke-width="4" fill="none" opacity=".6"/>`;
  if(!fly)g+=`<path d="M-50,-20 Q-80,60 -20,90 Q10,40 -10,-10Z" fill="${D}" stroke="${K}" stroke-width="5"/>`;
  g+=`<circle cx="30" cy="-110" r="${chick?54:60}" fill="${C}" stroke="${K}" stroke-width="6"/><ellipse cx="50" cy="-112" rx="26" ry="20" fill="#f4f4f4"/><circle cx="52" cy="-114" r="10" fill="#f2e8a0"/><circle cx="54" cy="-114" r="5" fill="#111"/>`;
  g+=`<path d="M78,-120 Q128,-118 120,-80 Q110,-60 90,-74 Q96,-90 78,-96Z" fill="#222" stroke="${K}" stroke-width="5"/>`;
  if(o.mouth)g+=`<path d="M86,-80 Q100,-64 112,-72" stroke="#ff9fb3" stroke-width="6" fill="none"/>`;
  if(!fly)g+=`<path d="M-10,96 l-12,30 M20,96 l12,30" stroke="#555" stroke-width="10" stroke-linecap="round"/>`;
  return g+`</g>`;}
function hummer(x,y,s,o={}){const t=o.t||0,flip=o.flip?-1:1,chick=o.chick,hov=o.hover!==0&&!o.perch;const w=hov?Math.sin(t*90)*1:0;
  let g=`<g transform="translate(${x},${y}) rotate(${o.rot||0}) scale(${s*flip},${s})">`;
  if(hov)g+=`<ellipse cx="-10" cy="-60" rx="110" ry="${26+Math.abs(w)*20}" fill="#cfe8d8" opacity=".55" transform="rotate(${-30+w*40} -10 -20)"/><ellipse cx="10" cy="-50" rx="100" ry="22" fill="#cfe8d8" opacity=".4" transform="rotate(${-150-w*40} 10 -20)"/>`;
  else if(!chick)g+=`<path d="M-20,-20 Q-100,-40 -150,10 Q-80,10 -20,10Z" fill="#3a8a4a" stroke="${K}" stroke-width="5"/>`;
  g+=`<path d="M-60,10 L-140,50 L-120,10 L-140,-20Z" fill="#2a6a3a" stroke="${K}" stroke-width="5"/>`;
  g+=`<ellipse cx="0" cy="0" rx="${chick?50:70}" ry="${chick?40:36}" fill="${chick?'#a8a890':'#3aa05a'}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="10" cy="14" rx="44" ry="18" fill="#f4f4e8"/>`;
  g+=`<circle cx="70" cy="-20" r="${chick?30:34}" fill="${chick?'#a8a890':'#3aa05a'}" stroke="${K}" stroke-width="6"/>`;if(!chick&&!o.female)g+=`<path d="M50,0 Q80,30 100,0 Q90,-10 50,0Z" fill="#e0203a" stroke="${K}" stroke-width="4"/>`;
  g+=`<circle cx="82" cy="-28" r="8" fill="#111"/><circle cx="80" cy="-31" r="3" fill="#fff"/><path d="M100,-22 L${chick?140:200},-14 L100,-12Z" fill="#222" stroke="${K}" stroke-width="3"/>`;
  if(o.perch||chick)g+=`<path d="M-10,34 l-6,20 M14,34 l6,20" stroke="#222" stroke-width="5"/>`;
  return g+`</g>`;}
function flower(x,y,s,col='#ff5a7a'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 L0,260" stroke="#3a8a3a" stroke-width="10"/><path d="M-30,0 Q-60,-120 0,-160 Q60,-120 30,0Z" fill="${col}" stroke="${K}" stroke-width="6"/><path d="M-10,-150 L-20,-200 M10,-150 L20,-200" stroke="#ffd23f" stroke-width="5"/></g>`;}
function tinyNest(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-80,0 Q0,90 80,0 Z" fill="#c8b898" stroke="${K}" stroke-width="5"/>${Array.from({length:10},(_,i)=>`<path d="M${-70+i*15},${10+i%3*8} l20,-6" stroke="#fff" stroke-width="2" opacity=".7"/>`).join('')}</g>`;}
function ostrich(x,y,s,o={}){const t=o.t||0,flip=o.flip?-1:1,run=o.run,male=o.male!==0&&!o.female&&!o.chick,chick=o.chick;const C=chick?'#c8a878':male?'#222':'#8a7660',L=run?Math.sin(t*14):0;
  let g=`<g transform="translate(${x},${y}) scale(${s*flip},${s})">`;const lc=chick?'#d8b890':male?'#e8a0a0':'#c8a888';
  g+=`<path d="M-20,40 L${-20+L*60},180 L${-40+L*60},200" stroke="${lc}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M30,40 L${30-L*60},180 L${10-L*60},200" stroke="${lc}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  g+=`<ellipse cx="0" cy="0" rx="${chick?90:150}" ry="${chick?70:100}" fill="${C}" stroke="${K}" stroke-width="${SW}"/>`;
  if(!chick)g+=`<path d="M-150,-10 Q-210,-70 -190,40 Q-170,20 -140,40Z" fill="${male?'#f4f4f4':'#d8c8b0'}" stroke="${K}" stroke-width="5"/><path d="M-60,-60 Q-20,-110 40,-70 Q0,-20 -60,-60Z" fill="${male?'#f4f4f4':'#b8a890'}" stroke="${K}" stroke-width="4"/>`;
  else for(let i=0;i<8;i++)g+=`<path d="M${-60+i*16},-50 l-4,-16" stroke="#8a6a3a" stroke-width="4"/>`;
  const nh=chick?140:300;g+=`<path d="M90,-40 Q${110},${-nh*0.6} ${120},${-nh}" stroke="${lc}" stroke-width="${chick?22:26}" fill="none" stroke-linecap="round"/>`;
  g+=`<ellipse cx="130" cy="${-nh-20}" rx="${chick?34:40}" ry="${chick?30:34}" fill="${lc}" stroke="${K}" stroke-width="5"/><circle cx="140" cy="${-nh-28}" r="${chick?14:17}" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="144" cy="${-nh-28}" r="${chick?8:10}" fill="#111"/>`;
  for(let i=0;i<4;i++)g+=`<path d="M${132+i*6},${-nh-44} l${2+i},-10" stroke="#111" stroke-width="2"/>`;
  g+=`<path d="M164,${-nh-22} L${chick?196:206},${-nh-14} L164,${-nh-8}Z" fill="#d8b890" stroke="${K}" stroke-width="4"/>`;
  return g+`</g>`;}
function bigEgg(x,y,s,crack=0){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="80" ry="100" fill="#f4ecd8" stroke="${K}" stroke-width="7"/>${Array.from({length:12},(_,i)=>`<circle cx="${(rnd(i)-0.5)*120}" cy="${(rnd(i+3)-0.5)*160}" r="3" fill="#d8ccb0"/>`).join('')}${crack?`<path d="M-60,-10 l20,14 l20,-16 l20,16 l20,-14 l20,12" stroke="${K}" stroke-width="5" fill="none"/>`:''}</g>`;}
function savannaL(t,o={}){let s=`<rect width="${VW}" height="${VH}" fill="${o.dusk?'#ffb070':o.night?'#1b2640':'#ffe8b0'}"/>`;if(!o.night)s+=`<circle cx="1650" cy="${o.dusk?420:180}" r="90" fill="#ffd23f" opacity=".9"/>`;s+=`<path d="M0,620 Q960,570 1920,620 L1920,${VH} L0,${VH}Z" fill="${o.night?'#4a4030':'#d8b870'}"/>`;
  const tree=(x,y,sc)=>`<g transform="translate(${x},${y}) scale(${sc})"><path d="M0,0 L0,-160" stroke="#5a3a20" stroke-width="18"/><path d="M-160,-160 Q0,-230 160,-160 Q0,-140 -160,-160Z" fill="#5a8a3a" stroke="${K}" stroke-width="5"/></g>`;s+=tree(300,640,1.2)+tree(1500,630,0.9);for(let i=0;i<20;i++)s+=`<path d="M${rnd(i)*VW},${700+rnd(i+1)*350} l-6,-24 M${rnd(i)*VW+8},${700+rnd(i+1)*350} l6,-22" stroke="#b89850" stroke-width="4"/>`;return s;}
function rainforestL(t,o={}){let s=`<rect width="${VW}" height="${VH}" fill="#2a5a3a"/>`;for(let i=0;i<8;i++){const x=i*260+40;s+=`<rect x="${x}" y="0" width="${50+(i%3)*20}" height="${VH}" fill="#5a3a24"/>`;}for(let i=0;i<14;i++)s+=`<ellipse cx="${rnd(i)*VW}" cy="${rnd(i+2)*300}" rx="${200+rnd(i)*100}" ry="120" fill="${['#3a7a3a','#2f6a32','#4a8a3a'][i%3]}"/>`;s+=`<path d="M0,900 Q960,860 1920,900 L1920,${VH} L0,${VH}Z" fill="#3a5a2a"/>`;for(let i=0;i<5;i++)s+=`<path d="M${200+i*400},${120+(i%2)*40} q${Math.sin(t+i)*20},300 ${10},600" stroke="#3a6a2a" stroke-width="8" fill="none"/>`;return s;}
function gardenFL(t,o={}){let s=gardenL(t,{noFlowers:1,night:o.night});const cols=['#ff5a7a','#ff8a3a','#c95ad0','#e0302a','#ffd23f'];for(let i=0;i<7;i++)s+=flower(260+i*230,820-(i%2)*60,0.8,cols[i%5]);return s;}
