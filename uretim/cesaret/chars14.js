// ===== Fok, mors, pelikan =====
function monk(x,y,s,o={}){const t=o.t||0,flip=o.flip?-1:1,pup=o.pup,C=pup?'#3a3634':o.col||'#6a625a',B=pup?'#3a3634':'#b8aea0',sw=o.swim;const w=Math.sin(t*(sw?6:2))*8;
  let g=`<g transform="translate(${x},${y}) rotate(${o.rot||0}) scale(${s*flip},${s})">`;
  g+=`<path d="M-230,${10+w} L-300,${-30+w} L-290,${20+w} L-310,${60+w}Z" fill="${C}" stroke="${K}" stroke-width="6"/>`;
  g+=`<path d="M-240,20 Q-200,-90 20,-100 Q180,-100 230,-20 Q240,40 180,70 Q0,110 -200,60Z" fill="${C}" stroke="${K}" stroke-width="${SW}"/>`;
  g+=`<path d="M-160,60 Q0,95 170,60 Q60,70 -160,60Z" fill="${B}" opacity=".7"/>`;
  if(pup)g+=`<ellipse cx="0" cy="60" rx="80" ry="22" fill="#e8e0d0" opacity=".9"/>`;
  g+=`<path d="M40,60 Q20,${110+w} -20,${120+w}" stroke="${C}" stroke-width="30" stroke-linecap="round" fill="none"/>`;
  g+=`<circle cx="190" cy="-40" r="${pup?16:13}" fill="#111"/><circle cx="186" cy="-45" r="5" fill="#fff"/><ellipse cx="238" cy="-6" rx="14" ry="10" fill="#222"/>`;
  for(let i=0;i<3;i++)g+=`<path d="M232,${4+i*6} l${40},${-6+i*8}" stroke="#ddd" stroke-width="3"/>`;
  if(o.mouth)g+=`<path d="M210,18 q14,10 28,0" stroke="${K}" stroke-width="4" fill="none"/>`;
  return g+`</g>`;}
function walrus(x,y,s,o={}){const t=o.t||0,flip=o.flip?-1:1,calf=o.calf,C=calf?'#8a6a4a':'#b07858',tusk=calf?0:(o.tusk??1);const b=Math.sin(t*2)*6;
  let g=`<g transform="translate(${x},${y}) scale(${s*flip},${s})">`;
  g+=`<path d="M-300,40 Q-340,${0+b} -370,${20+b} Q-340,${60} -300,60Z" fill="${C}" stroke="${K}" stroke-width="6"/>`;
  g+=`<path d="M-300,60 Q-320,-120 -40,-170 Q170,-190 250,-60 Q290,40 220,80 Q0,120 -300,60Z" fill="${C}" stroke="${K}" stroke-width="${SW}"/>`;
  for(let i=0;i<5;i++)g+=`<path d="M${-220+i*80},${-60+i*4} q20,10 40,0" stroke="#8a5038" stroke-width="5" fill="none" opacity=".6"/>`;
  g+=`<path d="M60,70 Q40,${140} -20,${150}" stroke="${C}" stroke-width="40" stroke-linecap="round" fill="none"/>`;
  if(tusk)g+=`<path d="M215,30 Q210,${110*tusk} 200,${170*tusk}" stroke="#fffbe8" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M245,30 Q248,${110*tusk} 245,${170*tusk}" stroke="#fffbe8" stroke-width="18" stroke-linecap="round" fill="none"/><path d="M215,30 Q210,${110*tusk} 200,${170*tusk}" stroke="${K}" stroke-width="3" fill="none"/>`;
  g+=`<ellipse cx="235" cy="0" rx="62" ry="44" fill="#d8a888" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<14;i++)g+=`<path d="M${195+(i%7)*12},${-10+Math.floor(i/7)*16} l${-6+(i%3)*6},20" stroke="#5a3a28" stroke-width="3"/>`;
  g+=`<circle cx="190" cy="-70" r="9" fill="#111"/>`;return g+`</g>`;}
function pelican(x,y,s,o={}){const t=o.t||0,flip=o.flip?-1:1,fly=o.fly,chick=o.chick,pouch=o.pouch||0,C=chick?'#d8d0c8':'#f4f2ee';const f=fly?Math.sin(t*3)*40:0;
  let g=`<g transform="translate(${x},${y}) scale(${s*flip},${s})">`;
  if(!fly&&!o.swim)g+=`<path d="M-20,60 L-30,150 M30,60 L30,150" stroke="#8a8a8a" stroke-width="14"/><path d="M-30,150 l-30,10 M30,150 l30,10" stroke="#8a8a8a" stroke-width="10"/>`;
  if(fly)g+=`<path d="M-40,-10 Q-250,${-120+f} -480,${-40+f*1.4} Q-250,${-20+f*0.5} -40,30Z" fill="${C}" stroke="${K}" stroke-width="6"/><path d="M-400,${-40+f*1.3} L-480,${-40+f*1.4}" stroke="#333" stroke-width="22"/>`;
  g+=`<ellipse cx="0" cy="0" rx="${chick?90:120}" ry="${chick?70:80}" fill="${C}" stroke="${K}" stroke-width="${SW}"/>`;
  if(!fly)g+=`<path d="M-100,-20 Q-40,-60 60,-10 Q-20,40 -100,30Z" fill="#e6e2da" stroke="${K}" stroke-width="5"/>`;
  g+=`<path d="M70,-40 Q110,-150 140,-190" stroke="${C}" stroke-width="44" stroke-linecap="round" fill="none"/>`;
  g+=`<circle cx="150" cy="-210" r="${chick?46:52}" fill="${C}" stroke="${K}" stroke-width="6"/>`;if(!chick)g+=`<path d="M120,-255 q-20,-30 -10,-50 q10,20 25,10 q-6,25 15,30" fill="${C}" stroke="${K}" stroke-width="4"/>`;
  const bl=chick?150:270;g+=`<path d="M180,-225 L${180+bl},-200 L${180+bl-10},-188 L185,-195Z" fill="#c9b8a0" stroke="${K}" stroke-width="5"/>`;
  g+=`<path d="M185,-195 L${180+bl-10},-188 Q${180+bl*0.5},${-188+30+pouch*140} 190,-170Z" fill="${o.pouchCol||'#ff9a5a'}" stroke="${K}" stroke-width="5"/>`;
  if(o.fish)g+=`<ellipse cx="${180+bl*0.5}" cy="${-170+pouch*70}" rx="30" ry="14" fill="#c0d8e8" opacity=".8"/>`;
  g+=`<circle cx="160" cy="-222" r="8" fill="#ffd23f" stroke="${K}" stroke-width="3"/><circle cx="162" cy="-222" r="4" fill="#111"/>`;
  return g+`</g>`;}
function caveL(t,o={}){let s=`<rect width="${VW}" height="${VH}" fill="#2a2420"/><path d="M0,0 L1920,0 L1920,280 Q1500,180 960,240 Q400,300 0,220Z" fill="#4a3e36"/><path d="M0,${VH} L0,760 Q300,700 700,760 Q1100,800 1400,740 Q1700,700 1920,760 L1920,${VH}Z" fill="#8a7a6a" stroke="${K}" stroke-width="7"/>`;
  s+=`<path d="M1500,${VH} Q1600,840 1920,820 L1920,${VH}Z" fill="#2e6a98"/>`;for(let i=0;i<4;i++){const xx=1600+i*80+Math.sin(t*2+i)*20;s+=`<path d="M${xx},${900+i*30} q30,-10 60,0" stroke="#fff" stroke-width="4" fill="none" opacity=".5"/>`;}
  if(o.storm)for(let i=0;i<30;i++){const y=(t*900+rnd(i)*VH)%VH;s+=`<path d="M${1500+rnd(i+5)*420},${y} l-10,40" stroke="#bfe6ff" stroke-width="4" opacity=".6"/>`;}
  return s;}
function aegeanL(t,o={}){let s=`<rect width="${VW}" height="${VH}" fill="${o.night?'#1b2640':'#bfe6ff'}"/><path d="M0,520 L300,340 L520,520Z M1200,520 L1500,300 L1800,520Z" fill="${o.night?'#3a3a3a':'#a89a80'}" stroke="${K}" stroke-width="6"/><rect y="500" width="${VW}" height="${VH}" fill="${o.night?'#0e2a4a':'#2a8ad0'}"/>`;
  for(let i=0;i<14;i++)s+=`<path d="M${i*150-50+Math.sin(t+i)*20},${520+(i%3)*60} q40,-16 80,0" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/>`;return s;}
function arcticL(t,o={}){let s=`<rect width="${VW}" height="${VH}" fill="#d8ecff"/><rect y="560" width="${VW}" height="${VH}" fill="#2a5a8a"/>`;
  s+=`<path d="M-50,${o.big?620:700} L400,620 L900,650 L1300,630 L1700,660 L1970,640 L1970,${VH} L-50,${VH}Z" fill="#f4faff" stroke="${K}" stroke-width="7" opacity="${o.melt?0.0:1}"/>`;
  if(o.melt)s+=iceFloe(500,700,0.8)+iceFloe(1400,720,0.6);
  for(let i=0;i<10;i++){const y=(t*30+rnd(i)*500)%500;s+=`<circle cx="${rnd(i+5)*VW}" cy="${y}" r="3" fill="#fff"/>`;}return s;}
function wetlandL(t,o={}){let s=`<rect width="${VW}" height="${VH}" fill="${o.dusk?'#ffc89a':'#cfeaff'}"/><path d="M0,520 Q480,460 960,500 T1920,480 L1920,${VH} L0,${VH}Z" fill="#7ab05a"/><path d="M0,620 Q960,580 1920,620 L1920,${VH} L0,${VH}Z" fill="#4a9ac8"/>`;
  for(let i=0;i<22;i++){const x=rnd(i)*VW;s+=`<path d="M${x},${640} q${Math.sin(t+i)*8},-80 ${4},-150" stroke="#5a8a3a" stroke-width="8" fill="none"/><ellipse cx="${x+4}" cy="${490}" rx="8" ry="26" fill="#8a5a2a"/>`;}
  for(let i=0;i<10;i++){const xx=((t*80+i*220)%2100)-100;s+=`<path d="M${xx},${720+(i%3)*90} q40,-12 80,0" stroke="#fff" stroke-width="4" fill="none" opacity=".5"/>`;}return s;}
function bearW(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="220" ry="140" fill="#f4f0e4" stroke="${K}" stroke-width="8"/><circle cx="230" cy="-80" r="90" fill="#f4f0e4" stroke="${K}" stroke-width="8"/><circle cx="190" cy="-160" r="28" fill="#f4f0e4" stroke="${K}" stroke-width="6"/><circle cx="300" cy="-60" r="16" fill="#111"/><circle cx="250" cy="-100" r="10" fill="#111"/>${[-140,-40,80,160].map(x=>`<rect x="${x}" y="80" width="56" height="110" rx="20" fill="#f4f0e4" stroke="${K}" stroke-width="7"/>`).join('')}</g>`;}
function octo(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})">${[0,1,2,3,4,5].map(i=>`<path d="M${-60+i*24},40 q${Math.sin(t*2+i)*30},80 ${-20+i*8},140" stroke="#d0607a" stroke-width="18" fill="none" stroke-linecap="round"/>`).join('')}<ellipse rx="80" ry="70" fill="#d0607a" stroke="${K}" stroke-width="6"/><circle cx="-26" cy="0" r="10" fill="#111"/><circle cx="26" cy="0" r="10" fill="#111"/></g>`;}
function clam(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-50,0 Q0,-60 50,0Z" fill="#e8d8c0" stroke="${K}" stroke-width="5"/><path d="M-50,0 Q0,30 50,0" fill="#d8c8b0" stroke="${K}" stroke-width="5"/></g>`;}
