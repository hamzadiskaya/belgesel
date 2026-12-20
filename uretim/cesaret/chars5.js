// ===== Sarı tepeli kakadu ve Avustralya / şehir dünyası =====
const DEFS5=`<defs>
<linearGradient id="gCkB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f1f3f6"/><stop offset="1" stop-color="#d9dde4"/></linearGradient>
<linearGradient id="gCrest" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffc21a"/><stop offset="1" stop-color="#ffe35c"/></linearGradient>
<linearGradient id="gSkyAu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb4ff"/><stop offset=".75" stop-color="#bfe3ff"/><stop offset="1" stop-color="#ffeec9"/></linearGradient>
<linearGradient id="gDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3a7a"/><stop offset=".55" stop-color="#f08a5d"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>
<linearGradient id="gBark" x1="0" x2="1"><stop offset="0" stop-color="#d8cfc0"/><stop offset=".5" stop-color="#efe8dc"/><stop offset="1" stop-color="#bfb3a0"/></linearGradient>
<radialGradient id="gHollow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#2a1a10"/><stop offset="1" stop-color="#5a3a22"/></radialGradient>
</defs>`;
// ---------- kakadu (sağa bakar; origin = ayaklar/tünek noktası) ----------
function cockatoo(x,y,s,o={}){
  const t=o.t||0,c=o.crest===undefined?0.15:o.crest,flip=o.flip?-1:1,fly=o.fly||0,mouth=o.mouth||0,bob=o.bob||0,pink=o.pink;
  const W=pink?'#ffd0d6':'url(#gCkB)',crA=pink?'#ff3b3b':'url(#gCrest)',crB=pink?'#ffd23f':'#ffd23f';
  const hb=Math.sin(t*(bob?8:1.2))*(bob?18:3);
  let g=`<g transform="translate(${x},${y}) scale(${s*flip},${s})">`;
  // kuyruk
  g+=`<path d="M-40,-60 L-120,70 Q-90,90 -60,80 L-10,-40Z" fill="${W}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-95,60 L-30,-40" stroke="#ffe7a0" stroke-width="6" opacity=".6"/>`;
  // uçuş kanatları (arka)
  const flap=fly?Math.sin(t*9)*0.8:0;
  if(fly){g+=`<g transform="translate(-10,-190) rotate(${-30+flap*40})"><path d="M0,0 C-60,-40 -220,-60 -330,-20 C-260,0 -240,20 -200,30 C-230,40 -220,60 -180,62 C-120,60 -60,40 0,30Z" fill="${pink?'#ffc2cc':'#f4f6f9'}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-40,20 C-120,30 -200,20 -280,-10" stroke="#ffe35c" stroke-width="16" opacity=".55" fill="none" stroke-linecap="round"/></g>`;}
  // gövde
  g+=`<path d="M-50,-40 C-80,-120 -60,-230 10,-260 C70,-280 110,-230 100,-170 C95,-100 60,-40 10,-10 C-20,5 -45,-10 -50,-40Z" fill="${W}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  // katlı kanat
  if(!fly)g+=`<path d="M-20,-200 C-70,-170 -90,-80 -60,-20 C-40,0 -10,-30 10,-80 C30,-140 20,-190 -20,-200Z" fill="${pink?'#ffc2cc':'#f1f3f7'}" stroke="${K}" stroke-width="${SW*0.8}" stroke-linejoin="round"/><path d="M-30,-160 C-55,-120 -60,-70 -45,-30 M-10,-170 C-30,-120 -30,-70 -20,-40" stroke="#c9ced8" stroke-width="4" fill="none"/>`;
  else g+=`<g transform="translate(20,-190) rotate(${-20-flap*40}) scale(-1,1)"><path d="M0,0 C-60,-40 -200,-60 -300,-20 C-230,0 -220,20 -180,30 C-210,40 -200,60 -160,62 C-110,60 -60,40 0,30Z" fill="${pink?'#ffd0d6':'#ffffff'}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-40,20 C-110,28 -180,20 -250,-8" stroke="#ffe35c" stroke-width="14" opacity=".5" fill="none" stroke-linecap="round"/></g>`;
  // ayaklar (tünek tutar) / bir ayak kalkık yemek tutar
  if(!fly){g+=`<path d="M10,-20 L18,8 M-14,-24 L-10,6" stroke="#6d6f78" stroke-width="12" stroke-linecap="round"/>`;
    g+=`<path d="M4,10 q14,-6 30,4 M4,10 q-12,8 -6,18 M-18,8 q12,-4 24,6 M-18,8 q-12,8 -6,18" stroke="#6d6f78" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    if(o.hold)g+=`<g transform="translate(70,-120)"><path d="M-40,60 L-10,20" stroke="#6d6f78" stroke-width="12" stroke-linecap="round"/><path d="M-10,20 q10,-14 24,-8 M-10,20 q16,4 18,18" stroke="#6d6f78" stroke-width="9" fill="none" stroke-linecap="round"/>${o.hold}</g>`;}
  // baş
  g+=`<g transform="translate(0,${hb.toFixed(1)}) rotate(${(o.tilt||0)} 40 -260)">`;
  // tepelik (arkada tüyler)
  const N=7;let cr='';for(let k=0;k<N;k++){const u=k/(N-1);const rest=lerp(-172,-150,u),up=lerp(-150,-62,u);const a=lerp(rest,up,c)*Math.PI/180+Math.sin(t*2.5+k)*0.03;
    const L=lerp(lerp(70,95,u),lerp(110,165,1-Math.abs(u-0.45)*1.3),c);const bx=lerp(-10,40,u)+10,by=-318+Math.abs(u-0.5)*14;
    const ex=bx+Math.cos(a)*L,ey=by+Math.sin(a)*L;const curl=lerp(0.1,0.55,c);const na=a+curl*1.4;
    const cx=bx+Math.cos(a-curl*0.5)*L*0.6,cy=by+Math.sin(a-curl*0.5)*L*0.6;const tx=ex+Math.cos(na)*L*0.25*c,ty=ey+Math.sin(na)*L*0.25*c;
    const w=lerp(9,13,c);const px=-Math.sin(a)*w,py=Math.cos(a)*w;
    cr+=`<path d="M${(bx+px).toFixed(1)},${(by+py).toFixed(1)} Q${(cx+px*0.7).toFixed(1)},${(cy+py*0.7).toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)} Q${tx.toFixed(1)},${ty.toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)} Q${(cx-px*0.7).toFixed(1)},${(cy-py*0.7).toFixed(1)} ${(bx-px).toFixed(1)},${(by-py).toFixed(1)}Z" fill="${k%2?crA:(pink?'#ff6b5b':crA)}" stroke="${K}" stroke-width="${SW*0.75}" stroke-linejoin="round"/>`;
    if(pink)cr+=`<path d="M${bx},${by} Q${cx},${cy} ${((bx+ex)/2+(cx-bx)*0.2).toFixed(1)},${((by+ey)/2+(cy-by)*0.2).toFixed(1)}" stroke="${crB}" stroke-width="5" fill="none"/>`;}
  g+=cr;
  g+=`<circle cx="40" cy="-260" r="72" fill="${W}" stroke="${K}" stroke-width="${SW}"/>`;
  g+=`<ellipse cx="30" cy="-238" rx="26" ry="20" fill="#ffe35c" opacity="${pink?0:0.55}"/>`;
  // göz ve mavimsi halka
  const lk=o.look||[0.3,0];
  g+=`<circle cx="64" cy="-272" r="17" fill="#e6f2ff" stroke="#9cc3e6" stroke-width="4"/><circle cx="${66+lk[0]*3}" cy="${-272+lk[1]*3}" r="10" fill="#111"/><circle cx="${62+lk[0]*3}" cy="${-277+lk[1]*3}" r="3.5" fill="#fff"/>`;
  if(c>0.7)g+=`<path d="M48,-298 l20,-6" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`;
  // gaga
  const m=mouth*22;
  g+=`<path d="M98,-262 C130,-268 150,-246 146,-214 C140,-200 128,-206 130,-222 C124,-236 110,-238 98,-236Z" fill="#3a3c44" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
  g+=`<path d="M100,${-232+m*0.2} C116,${-228+m*0.5} 124,${-214+m} 112,${-206+m} C104,${-204+m} 98,${-214+m*0.6} 96,${-224}Z" fill="#2c2e35" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
  if(mouth>0.3)g+=`<path d="M104,${-226} Q114,${-222+m*0.5} 108,${-214+m*0.7}" fill="#ff8fa3"/>`;
  g+=`</g></g>`;return g;}
function ckChick(x,y,s,t,o={}){const op=o.open||0;return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-60" rx="80" ry="64" fill="#fff4c2" stroke="${K}" stroke-width="5"/>${Array.from({length:14},(_,i)=>`<path d="M${-70+i*10},${-110+Math.abs(i-7)*4} q4,-12 10,-2" stroke="#ffe680" stroke-width="5" fill="none"/>`).join('')}<circle cx="40" cy="-110" r="44" fill="#fff4c2" stroke="${K}" stroke-width="5"/><path d="M60,-120 q10,-4 18,0" stroke="${K}" stroke-width="4" fill="none"/><path d="M74,-108 C96,-110 104,-94 98,-80 L80,-86Z" fill="#c9c3b8" stroke="${K}" stroke-width="4"/>${op?`<path d="M80,-86 L98,-80 L84,-66Z" fill="#ff8fa3" stroke="${K}" stroke-width="4"/>`:''}</g>`;}
function ckEgg(x,y,s){return `<ellipse cx="${x}" cy="${y}" rx="${26*s}" ry="${34*s}" fill="#fffdf6" stroke="${K}" stroke-width="4"/>`;}
// ---------- okaliptüs ağacı (kovuklu) ----------
function gumTree(x,y,s,t,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,0 C-50,-200 -70,-400 -30,-620 L30,-620 C60,-400 40,-200 70,0Z" fill="url(#gBark)" stroke="${K}" stroke-width="7"/>`;
  g+=`<path d="M-20,-620 C-120,-700 -240,-720 -320,-700 M20,-620 C120,-720 260,-740 330,-700 M0,-620 C10,-760 -10,-840 20,-900" stroke="#d6cbb8" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M-20,-620 C-120,-700 -240,-720 -320,-700 M20,-620 C120,-720 260,-740 330,-700 M0,-620 C10,-760 -10,-840 20,-900" stroke="${K}" stroke-width="44" fill="none" stroke-linecap="round" opacity=".0"/>`;
  [[-300,-760,170],[310,-770,180],[20,-950,170],[-150,-880,150],[170,-900,150]].forEach(([cx,cy,r],i)=>{g+=`<ellipse cx="${cx+Math.sin(t*0.8+i)*6}" cy="${cy}" rx="${r}" ry="${r*0.62}" fill="${['#7fae7a','#8fbf86','#6f9e6c'][i%3]}" stroke="${K}" stroke-width="6"/>`;});
  for(let i=0;i<6;i++)g+=`<path d="M${-40+i*14},${-80-i*90} q10,-30 0,-60" stroke="#bfb3a0" stroke-width="5" fill="none"/>`;
  if(o.hollow)g+=`<ellipse cx="0" cy="-430" rx="56" ry="74" fill="url(#gHollow)" stroke="${K}" stroke-width="7"/>`;
  return g+`</g>`;}
function bushL(t,gy=860){let s=`<rect width="${VW}" height="${VH}" fill="url(#gSkyAu)"/><circle cx="1620" cy="160" r="80" fill="#fff4b0"/>`;
  s+=`<path d="M0,${gy-140} Q400,${gy-240} 900,${gy-160} T1920,${gy-180} L1920,${VH} L0,${VH}Z" fill="#a7c79a"/>`;
  for(let i=0;i<8;i++)s+=gumTree(100+i*260,gy-60+rnd(i)*40,0.32+rnd(i+3)*0.1,t);
  s+=`<path d="M0,${gy} Q480,${gy-30} 960,${gy} T1920,${gy-10} L1920,${VH} L0,${VH}Z" fill="#d9c08a"/>`;
  for(let i=0;i<30;i++)s+=`<path d="M${rnd(i+50)*VW},${gy+20+rnd(i+51)*180} l-8,-26 m8,26 l0,-30 m0,30 l8,-26" stroke="#a89a5a" stroke-width="5"/>`;
  return s;}
// ---------- şehir: Sidney mahallesi ----------
function house(x,y,s,c='#e9d3b0',roof='#b9573f',o={}){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-200" y="-260" width="400" height="260" fill="${c}" stroke="${K}" stroke-width="7"/><path d="M-230,-260 L0,-400 L230,-260Z" fill="${roof}" stroke="${K}" stroke-width="7"/><rect x="-150" y="-200" width="90" height="90" fill="#bfe3ff" stroke="${K}" stroke-width="6"/><rect x="40" y="-200" width="90" height="90" fill="#bfe3ff" stroke="${K}" stroke-width="6"/><rect x="-40" y="-120" width="80" height="120" fill="#7a5230" stroke="${K}" stroke-width="6"/>${o.balcony?`<rect x="-220" y="-110" width="440" height="16" fill="#8a6a44" stroke="${K}" stroke-width="5"/>${Array.from({length:12},(_,i)=>`<rect x="${-210+i*38}" y="-94" width="10" height="70" fill="#8a6a44" stroke="${K}" stroke-width="3"/>`).join('')}<rect x="-220" y="-30" width="440" height="12" fill="#8a6a44" stroke="${K}" stroke-width="5"/>`:''}</g>`;}
function wheelieBin(x,y,s,lid=0,o={}){const a=-lid*70;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-80,-300 L80,-300 L70,0 L-70,0Z" fill="#2f6b3a" stroke="${K}" stroke-width="7"/><circle cx="-50" cy="6" r="22" fill="#222" stroke="${K}" stroke-width="5"/><circle cx="50" cy="6" r="22" fill="#222" stroke="${K}" stroke-width="5"/><g transform="translate(-90,-300) rotate(${a})"><rect x="0" y="-26" width="180" height="26" rx="6" fill="${o.lidc||'#d9302c'}" stroke="${K}" stroke-width="7"/>${o.brick?`<rect x="60" y="-70" width="80" height="44" fill="#b55a3a" stroke="${K}" stroke-width="5"/>`:''}</g></g>`;}
function fountain(x,y,s,t,on=0){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-30" y="-300" width="60" height="300" fill="#9aa3ad" stroke="${K}" stroke-width="7"/><ellipse cx="0" cy="-300" rx="80" ry="24" fill="#c0c8d0" stroke="${K}" stroke-width="7"/><rect x="40" y="-330" width="50" height="16" rx="6" fill="#6d757e" stroke="${K}" stroke-width="5" transform="rotate(${on?-25:0} 40 -322)"/>`;if(on)for(let i=0;i<6;i++){const u=(t*2+i/6)%1;g+=`<circle cx="${-10+u*30}" cy="${-330-Math.sin(u*Math.PI)*70}" r="7" fill="#7ee0ff"/>`;}return g+`</g>`;}
function suburbL(t,o={}){let s=`<rect width="${VW}" height="${VH}" fill="url(#${o.dusk?'gDusk':'gSkyAu'})"/>`;
  s+=`<path d="M0,560 L1920,560 L1920,${VH} L0,${VH}Z" fill="#9fcf7a"/>`;
  s+=house(260,640,0.9,'#f1dcbb','#b9573f',{balcony:o.balcony})+house(800,630,0.8,'#d9e6f2','#5a6f8a')+house(1350,640,0.9,'#f6e6c8','#a84a3a',{balcony:o.balcony})+house(1820,630,0.75,'#e8d7f0','#6a4a8a');
  s+=`<rect y="${o.road?780:820}" width="${VW}" height="40" fill="#cfcfcf"/><rect y="${o.road?820:860}" width="${VW}" height="${VH}" fill="#8f9399"/>`;
  for(let i=0;i<12;i++)s+=`<rect x="${i*170}" y="${(o.road?820:860)+80}" width="90" height="12" fill="#fff" opacity=".8"/>`;
  return s;}
function dog(x,y,s,t,bark=0){const w=Math.sin(t*10)*14;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-110,-60 C-120,-120 60,-130 90,-80 L100,-40 C60,-20 -80,-20 -110,-60Z" fill="#c98a4a" stroke="${K}" stroke-width="6"/><path d="M-110,-70 q-40,-30 -50,${-20+w}" stroke="#c98a4a" stroke-width="16" fill="none" stroke-linecap="round"/>${[-90,-50,40,80].map(px=>`<rect x="${px}" y="-50" width="20" height="60" rx="8" fill="#c98a4a" stroke="${K}" stroke-width="5"/>`).join('')}<circle cx="110" cy="-120" r="46" fill="#c98a4a" stroke="${K}" stroke-width="6"/><path d="M90,-160 q-20,40 0,60" fill="#8a5a2a" stroke="${K}" stroke-width="5"/><circle cx="124" cy="-130" r="6"/><ellipse cx="156" cy="-112" rx="12" ry="9" fill="#222"/>${bark?`<path d="M140,-90 q16,${10+bark*14} 28,0" fill="#ff8fa3" stroke="${K}" stroke-width="4"/>`:''}</g>`;}
function eagleSil(x,y,s,t){const f=Math.sin(t*3)*12;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 C-80,${-30-f} -200,${-40-f} -320,${-10-f} C-240,10 -120,10 -40,30 L-20,80 L20,80 L40,30 C120,10 240,10 320,${-10-f} C200,${-40-f} 80,${-30-f} 0,0Z" fill="#2a2a30"/><path d="M-20,80 L0,130 L20,80Z" fill="#2a2a30"/></g>`;}
function notes(x,y,t){let s='';for(let i=0;i<4;i++){const u=(t*0.6+i/4)%1;s+=`<text x="${x+i*60+Math.sin(t*2+i)*20}" y="${y-u*200}" font-size="64" fill="#ff5b7a" opacity="${1-u}" font-family="B">♪</text>`;}return s;}
function bread(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,20 L-60,-20 Q-60,-60 0,-60 Q60,-60 60,-20 L60,20Z" fill="#e8b46a" stroke="${K}" stroke-width="5"/><path d="M-48,16 L-48,-18 Q-48,-46 0,-46 Q48,-46 48,-18 L48,16Z" fill="#fff1d0"/></g>`;}
function seedHead(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,60 L0,-10" stroke="#7a9a4a" stroke-width="8"/><ellipse cx="0" cy="-30" rx="26" ry="36" fill="#c9a24a" stroke="${K}" stroke-width="5"/>${Array.from({length:10},(_,i)=>`<circle cx="${-12+(i%3)*12}" cy="${-52+Math.floor(i/3)*14}" r="4" fill="#8a6a2a"/>`).join('')}</g>`;}
function wingTag(x,y,s,num){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-34" y="-22" width="68" height="44" rx="10" fill="#ffd23f" stroke="${K}" stroke-width="5"/><text y="12" text-anchor="middle" font-size="30" font-family="B" font-weight="800" fill="${K}">${num}</text></g>`;}
