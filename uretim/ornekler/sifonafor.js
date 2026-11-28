// ================= sifonafor (Portekiz savaş gemisi) =================
const TC='#3d6fd6',TB='#bfe6ff',GP='#ff9cc4',GO='#b98cff';
// şamandıra + yelken; orijin şamandıranın alt ortası
function floatSVG(t,inf=1,o={}){const w=Math.sin(t*2+(o.ph||0))*4;let g='';
 g+=`<g transform="scale(${.35+.65*inf},${.25+.75*inf})">`;
 g+=`<path d="M-112,0 C-126,-46 -70,-74 -6,-68 C60,-62 118,-44 108,-2 C70,10 -70,10 -112,0Z" fill="${o.col||'#8fd3ff'}" stroke="${K}" stroke-width="${SW}" opacity=".95"/>`;
 g+=`<path d="M-80,-40 C-40,-58 20,-56 70,-40" fill="none" stroke="#c9a0ff" stroke-width="14" stroke-linecap="round" opacity=".7"/>`;
 g+=`<ellipse cx="-50" cy="-42" rx="22" ry="9" fill="#fff" opacity=".75" transform="rotate(-12 -50 -42)"/>`;
 // yelken
 g+=`<path d="M-78,-58 Q-60,${-112+w} -36,-84 Q-14,${-122-w} 10,-86 Q34,${-118+w} 56,-80 Q72,${-100-w} 84,-50 Q0,-66 -78,-58Z" fill="#ff8fc8" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/>`;
 g+=`<path d="M-50,-66 Q-40,-88 -30,-76 M-4,-70 Q6,-96 16,-74 M38,-66 Q48,-88 58,-62" fill="none" stroke="#ffc4e2" stroke-width="4" stroke-linecap="round"/>`;
 if(o.hat)g+=`<g transform="translate(0,-108) scale(${o.hat})"><path d="M-46,4 Q0,-46 46,4Z" fill="#fff" stroke="${K}" stroke-width="4"/><rect x="-54" y="0" width="108" height="14" rx="6" fill="#1f2a44" stroke="${K}" stroke-width="4"/><circle cx="0" cy="-14" r="8" fill="#ffd34d" stroke="${K}" stroke-width="3"/></g>`;
 if(o.bub)for(let i=0;i<7;i++){const q=((t*.5+i/7)%1);g+=`<circle cx="${-80+i*26}" cy="${-8-q*48}" r="${4+i%3*2}" fill="#fff" opacity="${.8*(1-q)}"/>`}
 return g+`</g>`}
function tentacles(t,o={}){const n=o.nt||7,tl=o.tl==null?1:o.tl,p0=o.ph||0;let g='';
 for(let i=0;i<n;i++){const bx=-74+i*(148/(n-1));const L=(150+(i*37%3)*55)*tl;let d=`M${bx},8`;const sg=10;
  for(let k=1;k<=sg;k++){const yy=8+L*k/sg;const xx=bx+Math.sin(t*1.7+i*1.3+k*.6+p0)*(3+k*2.2)*(o.sw||1);d+=` L${xx.toFixed(1)},${yy.toFixed(1)}`}
  g+=`<path d="${d}" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${o.tc||TC}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${TB}" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 13"/>`}
 return g}
function polyps(t){let g='';const C=[GP,GO,GP,'#7fb6ff',GP,GO,GP];for(let i=0;i<7;i++){const x=-66+i*22,y=12+Math.sin(t*2+i)*2;g+=`<ellipse cx="${x}" cy="${y}" rx="11" ry="15" fill="${C[i]}" stroke="${K}" stroke-width="3.5"/>`}return g}
// bütün sifonafor: o.inf şamandıra şişkinliği, o.tl dokunaç uzunluğu, o.flip, o.hat, o.bub
function manowar(x,y,s,t,o={}){const bob=o.still?0:Math.sin(t*1.6+(o.ph||0))*5;const rk=o.still?0:Math.sin(t*1.1+(o.ph||0))*3;
 let g=(o.tl===0?'':tentacles(t,o))+polyps(t)+floatSVG(t,o.inf==null?1:o.inf,o);
 return `<g transform="translate(${x},${y+bob}) scale(${o.flip?-s:s},${s}) rotate(${(o.rot||0)+rk})">${g}</g>`}
function jelly(x,y,s,t){const p=Math.sin(t*3)*.06;let g='';for(let i=0;i<5;i++){let d=`M${-40+i*20},0`;for(let k=1;k<=6;k++)d+=` L${-40+i*20+Math.sin(t*2+i+k)*8},${k*26}`;g+=`<path d="${d}" fill="none" stroke="#e98fbf" stroke-width="6" stroke-linecap="round"/>`}
 g+=`<path d="M-70,0 C-70,-90 70,-90 70,0 Q35,-12 0,0 Q-35,-12 -70,0Z" fill="#ffc9e3" stroke="${K}" stroke-width="5" opacity=".95"/>`;
 return `<g transform="translate(${x},${y}) scale(${s*(1+p)},${s*(1-p)})">${g}</g>`}
function fish(x,y,s,o={}){const c=o.c||'#ffb347';const eye=o.dead?`<path d="M30,-12 l10,10 M40,-12 l-10,10" stroke="${K}" stroke-width="3.5"/>`:`<circle cx="34" cy="-6" r="6" fill="#fff" stroke="${K}" stroke-width="2"/><circle cx="36" cy="-6" r="3" fill="${K}"/>`;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})"><path d="M-40,0 L-70,-24 L-66,0 L-70,24Z" fill="${lc(c,'#000000',.15)}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="0" cy="0" rx="50" ry="26" fill="${c}" stroke="${K}" stroke-width="4.5"/>${o.stripe?`<path d="M-14,-24 Q-4,0 -14,24 M10,-25 Q18,0 10,25" stroke="${o.stripe}" stroke-width="9" fill="none"/>`:''}${eye}</g>`}
function mowFish(x,y,s,o={}){return fish(x,y,s,{c:'#cfe3f2',stripe:'#2e4f9e',flip:o.flip,rot:o.rot})}
function turtle(x,y,s,t,o={}){const f=Math.sin(t*3)*18;const bite=o.bite?Math.abs(Math.sin(t*8))*10:0;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><g transform="rotate(${f} -20 10)"><path d="M-20,10 Q-60,60 -110,70 Q-60,30 -40,0Z" fill="#9bc47a" stroke="${K}" stroke-width="4"/></g><g transform="rotate(${-f} 40 10)"><path d="M40,10 Q20,60 -10,80 Q20,30 20,0Z" fill="#9bc47a" stroke="${K}" stroke-width="4"/></g>
 <ellipse cx="0" cy="0" rx="110" ry="58" fill="#c98a4a" stroke="${K}" stroke-width="${SW}"/><path d="M-60,-30 L-20,-44 L30,-40 L70,-20 M-70,10 L-20,0 L40,4 L90,14 M-20,-44 L-20,0 M30,-40 L40,4" fill="none" stroke="#8a5a2a" stroke-width="4"/>
 <g transform="translate(116,-6)"><ellipse cx="0" cy="0" rx="44" ry="34" fill="#9bc47a" stroke="${K}" stroke-width="${SW}"/><circle cx="14" cy="-10" r="6" fill="${K}"/><path d="M14,${12+bite*.3} Q30,${14+bite} 42,6" fill="none" stroke="${K}" stroke-width="4"/></g></g>`}
function sunfish(x,y,s,t){const f=Math.sin(t*2.4)*12;return `<g transform="translate(${x},${y}) scale(${s})"><g transform="rotate(${f} 0 -90)"><path d="M-30,-90 L10,-240 L40,-90Z" fill="#9aa7b4" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g><g transform="rotate(${-f} 0 90)"><path d="M-30,90 L10,240 L40,90Z" fill="#9aa7b4" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g><path d="M-150,0 Q-160,-60 -120,-80 Q-150,0 -120,80 Q-160,60 -150,0Z" fill="#8d99a6" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="0" rx="140" ry="120" fill="#b7c2cc" stroke="${K}" stroke-width="${SW}"/><circle cx="90" cy="-30" r="14" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="94" cy="-30" r="7" fill="${K}"/><ellipse cx="134" cy="10" rx="10" ry="8" fill="#6a7682" stroke="${K}" stroke-width="3"/><path d="M40,40 Q70,60 100,40" fill="none" stroke="#8d99a6" stroke-width="5"/></g>`}
function dragon(x,y,s,t,o={}){let g='';const fan=(cx,cy,dir,ph0)=>{let f='';for(let k=0;k<6;k++){const a=(-50+k*20+Math.sin(t*3+ph0+k)*6)*Math.PI/180;f+=`<path d="M${cx},${cy} L${cx+Math.sin(a)*54},${cy+dir*Math.cos(a)*54}" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M${cx},${cy} L${cx+Math.sin(a)*54},${cy+dir*Math.cos(a)*54}" stroke="#4aa8ff" stroke-width="6" stroke-linecap="round"/><circle cx="${cx+Math.sin(a)*54}" cy="${cy+dir*Math.cos(a)*54}" r="5" fill="${o.glow?'#fff36b':'#bfe6ff'}" ${o.glow?'filter="url(#gl)"':''}/>`}return f};
 for(const cx of [-60,0,60]){g+=fan(cx,-10,-1,cx)+fan(cx,10,1,cx+1)}
 g+=`<path d="M-140,0 Q-100,-26 0,-24 Q90,-24 110,0 Q90,24 0,24 Q-100,26 -140,0Z" fill="#2f7fe0" stroke="${K}" stroke-width="${SW}"/><path d="M-120,0 Q-40,-10 100,0" stroke="#bfe6ff" stroke-width="6" fill="none"/><path d="M110,0 l26,-16 M110,0 l26,16" stroke="#2f7fe0" stroke-width="8" stroke-linecap="round"/><circle cx="92" cy="-8" r="4" fill="${K}"/>`;
 return `<g transform="translate(${x},${y+Math.sin(t*2)*6}) scale(${o.flip?-s:s},${s})">${g}</g>`}
function octopus(x,y,s,t,o={}){let g='';for(let i=0;i<6;i++){const bx=-60+i*24;let d=`M${bx},40`;for(let k=1;k<=6;k++)d+=` L${bx+Math.sin(t*2.2+i+k*.7)*14+(i-2.5)*k*5},${40+k*30}`;g+=`<path d="${d}" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#e0607e" stroke-width="13" stroke-linecap="round"/>`}
 g+=`<path d="M-80,40 Q-110,160 -40,200 Q0,170 40,200 Q110,160 80,40Z" fill="#b2477a" stroke="${K}" stroke-width="4" opacity=".7"/>`;
 // iki kol kalkık, dokunaç parçaları tutuyor
 for(const sd of [-1,1]){const ax=sd*70,ay=-30;g+=`<path d="M${sd*40},30 Q${sd*90},10 ${ax+sd*40},${ay-60}" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M${sd*40},30 Q${sd*90},10 ${ax+sd*40},${ay-60}" fill="none" stroke="#e0607e" stroke-width="13" stroke-linecap="round"/>`;
  if(o.hold){let d=`M${ax+sd*40},${ay-60}`;for(let k=1;k<=5;k++)d+=` L${ax+sd*40+Math.sin(t*3+k)*8+sd*k*6},${ay-60-k*24}`;g+=`<path d="${d}" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${TC}" stroke-width="4.5" stroke-linecap="round"/>`}}
 g+=`<ellipse cx="0" cy="-10" rx="70" ry="76" fill="#e0607e" stroke="${K}" stroke-width="${SW}"/><circle cx="-24" cy="10" r="12" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="24" cy="10" r="12" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="-22" cy="12" r="6" fill="${K}"/><circle cx="26" cy="12" r="6" fill="${K}"/><ellipse cx="-20" cy="-40" rx="16" ry="10" fill="#f59ab0"/>`;
 return `<g transform="translate(${x},${y+Math.sin(t*1.8)*6}) scale(${s})">${g}</g>`}
function bus(x,y,s){let w='';for(let i=0;i<5;i++)w+=`<rect x="${-120+i*48}" y="-80" width="36" height="34" rx="5" fill="#cfefff" stroke="${K}" stroke-width="3"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-100" width="300" height="90" rx="16" fill="#ffd34d" stroke="${K}" stroke-width="${SW}"/>${w}<rect x="-150" y="-36" width="300" height="10" fill="#e8a33a"/><circle cx="-90" cy="-10" r="22" fill="#333" stroke="${K}" stroke-width="4"/><circle cx="90" cy="-10" r="22" fill="#333" stroke="${K}" stroke-width="4"/><circle cx="-90" cy="-10" r="8" fill="#aaa"/><circle cx="90" cy="-10" r="8" fill="#aaa"/></g>`}
function whale(x,y,s,t){return `<g transform="translate(${x},${y+Math.sin(t*1.2)*5}) scale(${s})"><path d="M-370,0 L-420,-40 L-410,0 L-420,40Z" fill="#5d7fa8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-380,0 Q-200,-60 120,-56 Q330,-50 380,0 Q330,46 120,50 Q-200,54 -380,0Z" fill="#6f93bf" stroke="${K}" stroke-width="${SW}"/><path d="M140,10 Q260,40 370,6" fill="none" stroke="#c9d8e8" stroke-width="10"/><circle cx="290" cy="-12" r="6" fill="${K}"/><path d="M60,30 Q30,80 -10,90 Q20,50 20,30Z" fill="#5d7fa8" stroke="${K}" stroke-width="4"/></g>`}
// uzun zincir sifonafor (dev sifonafor gibi); x0..x1 arasında
function chain(x0,x1,y,t,o={}){let g='';const n=o.n||26;const sc=o.s||1;const amp=o.amp||30;
 const P=i=>{const q=i/(n-1);const x=lerp(x0,x1,q);return [x,y+Math.sin(q*6+t*1.2)*amp]};
 let d='';for(let i=0;i<n;i++){const [x,yy]=P(i);d+=(i?' L':'M')+x.toFixed(1)+','+yy.toFixed(1)}
 g+=`<path d="${d}" fill="none" stroke="${K}" stroke-width="${6*sc}"/><path d="${d}" fill="none" stroke="${o.c||'#ffb3d9'}" stroke-width="${3*sc}"/>`;
 for(let i=1;i<n;i++){const [x,yy]=P(i);const gl=o.glow&&((i+Math.floor(t*3))%4===0);
  g+=`<path d="M${x},${yy} q${Math.sin(t*2+i)*6},${22*sc} 0,${40*sc}" fill="none" stroke="${o.c2||'#ffd0e8'}" stroke-width="${3*sc}"/><ellipse cx="${x}" cy="${yy+6*sc}" rx="${7*sc}" ry="${9*sc}" fill="${gl?'#fff36b':(i%2?(o.c||'#ffb3d9'):'#ffe0f0')}" stroke="${K}" stroke-width="${2.5*sc}" ${gl?'filter="url(#gl)"':''}/>`}
 const [hx,hy]=P(0);g+=`<ellipse cx="${hx-14*sc}" cy="${hy}" rx="${26*sc}" ry="${18*sc}" fill="#e8f4ff" stroke="${K}" stroke-width="${4*sc}" opacity=".9"/><ellipse cx="${hx-40*sc}" cy="${hy}" rx="${22*sc}" ry="${16*sc}" fill="#e8f4ff" stroke="${K}" stroke-width="${4*sc}" opacity=".9"/>`;
 return g}
function spiral(cx,cy,r,t,o={}){let g='';const n=64;let d='';const P=i=>{const a=i/n*Math.PI*2*1.7+t*.1;const rr=r*(1-i/n*.55);return [cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.62]};
 for(let i=0;i<n;i++){const [x,y]=P(i);d+=(i?' L':'M')+x.toFixed(1)+','+y.toFixed(1)}
 for(let i=0;i<n;i+=2){const [x,y]=P(i);g+=`<path d="M${x},${y} q${Math.sin(t*2+i)*5},16 0,${28+(i%3)*8}" fill="none" stroke="#ffd0b0" stroke-width="2.5" opacity=".8"/>`}
 g+=`<path d="${d}" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ff9f6b" stroke-width="6" stroke-linecap="round"/>`;
 for(let i=0;i<n;i+=3){const [x,y]=P(i);g+=`<circle cx="${x}" cy="${y}" r="5" fill="#ffd8a8" stroke="${K}" stroke-width="2"/>`}
 return g}
function rov(x,y,s,t,on){return `<g transform="translate(${x},${y+Math.sin(t*1.5)*6}) scale(${s})">${on?`<path d="M60,10 L520,-120 L520,200Z" fill="#fff6c8" opacity=".16"/>`:''}<rect x="-70" y="-40" width="130" height="80" rx="14" fill="#ffd34d" stroke="${K}" stroke-width="5"/><rect x="-60" y="-60" width="40" height="22" rx="4" fill="#e8a33a" stroke="${K}" stroke-width="4"/><circle cx="50" cy="10" r="16" fill="#fff6c8" stroke="${K}" stroke-width="4"/><path d="M-70,30 l-30,24 M-40,40 l-6,30" stroke="${K}" stroke-width="6" stroke-linecap="round"/></g>`}
function bag(x,y,s,t){const w=Math.sin(t*2.5+x)*6;return `<g transform="translate(${x},${y+Math.sin(t*1.7+x)*8}) scale(${s}) rotate(${w})"><path d="M-50,-40 Q-60,40 -30,70 Q0,${86+w} 30,70 Q60,40 50,-40 Q0,-30 -50,-40Z" fill="#ffffff" stroke="${K}" stroke-width="4" opacity=".85"/><path d="M-40,-40 Q-30,-80 -14,-40 M14,-40 Q30,-80 40,-40" fill="none" stroke="${K}" stroke-width="4"/><path d="M-30,70 l-8,30 M0,80 l0,30 M30,70 l8,30" stroke="#ddd" stroke-width="5" stroke-linecap="round"/></g>`}
function bottle(x,y,s,t){return `<g transform="translate(${x},${y+Math.sin(t*1.3+x)*6}) scale(${s}) rotate(${30+Math.sin(t+x)*10})"><rect x="-18" y="-50" width="36" height="90" rx="12" fill="#9fe0c9" stroke="${K}" stroke-width="4" opacity=".9"/><rect x="-9" y="-68" width="18" height="20" rx="4" fill="#3a7bd5" stroke="${K}" stroke-width="3"/><rect x="-18" y="-10" width="36" height="22" fill="#e04f5f" opacity=".8"/></g>`}
function tote(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,-70 Q-40,-130 0,-130 Q40,-130 40,-70" fill="none" stroke="${K}" stroke-width="9"/><path d="M-40,-70 Q-40,-130 0,-130 Q40,-130 40,-70" fill="none" stroke="#d9b07a" stroke-width="5"/><rect x="-70" y="-70" width="140" height="140" rx="10" fill="#f0d9a8" stroke="${K}" stroke-width="5"/><path d="M-20,0 Q0,-26 20,0 Q0,26 -20,0Z" fill="#7cc35a" stroke="${K}" stroke-width="3"/></g>`}
function bin(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-100 L60,-100 L48,40 L-48,40Z" fill="#5cb85c" stroke="${K}" stroke-width="5"/><rect x="-70" y="-120" width="140" height="22" rx="8" fill="#4a9a4a" stroke="${K}" stroke-width="5"/><path d="M-20,-60 l10,40 M20,-60 l-10,40" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`}
function person(x,y,s,c='#5aa5c9'){return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
function lens(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M30,30 L80,80" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M30,30 L80,80" stroke="#8a5a36" stroke-width="10" stroke-linecap="round"/><circle r="44" fill="#e8f7ff" fill-opacity=".5" stroke="${K}" stroke-width="7"/></g>`}
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${x2-h*Math.cos(a-.5)},${y2-h*Math.sin(a-.5)} M${x2},${y2} L${x2-h*Math.cos(a+.5)},${y2-h*Math.sin(a+.5)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function wind(t,n=6,y0=120,y1=300){let g='';for(let i=0;i<n;i++){const q=((t*.5+i/n)%1);const x=lerp(-200,1400,q),y=lerp(y0,y1,(i*37%n)/n);g+=`<path d="M${x},${y} q60,-18 120,0 t120,0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="${Math.sin(q*Math.PI)*.9}"/>`}return g}
// ================= arka planlar =================
const SY=330;
function sky(t,c1='#bfe8ff',c2='#e8f7ff',sun=1){let g=`<rect width="1280" height="${SY+20}" fill="${c1}"/><rect y="${SY-120}" width="1280" height="140" fill="${c2}" opacity=".7"/>`;if(sun)g+=`<circle cx="1080" cy="110" r="56" fill="#fff3a6" stroke="${K}" stroke-width="4"/>`;for(let i=0;i<3;i++)g+=`<ellipse cx="${((i*470+t*14)%1700)-200}" cy="${80+i*50}" rx="110" ry="26" fill="#fff" opacity=".8"/>`;return g}
function water(t,c='#3fa3d9'){let g=`<rect y="${SY}" width="1280" height="${720-SY}" fill="${c}"/><rect y="${SY+180}" width="1280" height="${720-SY-180}" fill="${lc(c,'#0b3d6b',.35)}" opacity=".7"/>`;for(let i=0;i<5;i++)g+=`<path d="M${i*300-100+Math.sin(t+i)*20},${SY} L${i*300-40},720 L${i*300+40},720Z" fill="#fff" opacity=".06"/>`;return g}
function surf(t,c='#3fa3d9'){let d=`M0,${SY}`;for(let x=0;x<=1280;x+=40)d+=` L${x},${SY+Math.sin(x*.02+t*2)*6}`;return `<path d="${d} L1280,${SY+40} L0,${SY+40}Z" fill="${c}" opacity=".35"/><path d="${d}" fill="none" stroke="#fff" stroke-width="5" opacity=".9"/><path d="${d}" fill="none" stroke="${K}" stroke-width="3" opacity=".5" transform="translate(0,4)"/>`}
function sea(t,o={}){return sky(t,o.c1,o.c2,o.sun==null?1:o.sun)+water(t,o.w)}
function under(t,c='#3b9fd8',d=0){const top=lc(c,'#04122b',d),bot=lc(lc(c,'#0b3d6b',.5),'#020814',d);let g=`<rect width="1280" height="720" fill="${top}"/><rect y="360" width="1280" height="360" fill="${bot}" opacity=".7"/>`;
 if(d<.6)for(let i=0;i<6;i++)g+=`<path d="M${i*240-60+Math.sin(t*.7+i)*30},0 L${i*240+40},720 L${i*240+120},720 L${i*240+40+Math.sin(t*.7+i)*30},0Z" fill="#fff" opacity="${.07*(1-d)}"/>`;
 for(let i=0;i<14;i++){const y=720-((t*30+i*61)%760);g+=`<circle cx="${(i*131+Math.sin(t+i)*10)%1280}" cy="${y}" r="${2+i%3*2}" fill="#fff" opacity="${.35*(1-d*.5)}"/>`}return g}
function beach(t){let g=sky(t)+`<rect y="${SY}" width="1280" height="160" fill="#3fa3d9"/>`;let d='M0,480';for(let x=0;x<=1280;x+=40)d+=` L${x},${480+Math.sin(x*.015+t*1.5)*10}`;g+=`<path d="${d} L1280,720 L0,720Z" fill="#f3dca0" stroke="${K}" stroke-width="5"/><path d="${d}" fill="none" stroke="#fff" stroke-width="8" opacity=".8"/>`;for(let i=0;i<20;i++)g+=`<circle cx="${(i*149)%1280}" cy="${540+(i*53)%170}" r="3" fill="#d9bd7a"/>`;return g}
// koloni yakın plan: hl = 'g' mide, 'd' dokunaç, 'o' üreme
function colony(t,o={}){let g=`<g transform="translate(640,252) scale(2.0)">${floatSVG(t,1,{})}</g>`;const T='gdogdgodgdgo';const pp=o.pop==null?99:o.pop;
 g+=`<path d="M300,276 Q640,296 980,276" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M300,276 Q640,296 980,276" fill="none" stroke="#ffd0e8" stroke-width="8" stroke-linecap="round"/>`;
 for(let i=0;i<T.length;i++){const x=320+i*58,y=284;const ty=T[i];const H=o.hl===ty;const s=(i<pp?1:0)*(H?1+.08*Math.sin(t*6):1);if(!s)continue;let z='';
  if(ty==='g'){z=`<ellipse cx="0" cy="44" rx="20" ry="44" fill="${GP}" stroke="${K}" stroke-width="4"/><circle cx="0" cy="86" r="8" fill="#c2507e" stroke="${K}" stroke-width="3"/>`;if(o.food){const q=((t*.8+i*.13)%1);z+=`<circle cx="0" cy="${lerp(80,-10,q)}" r="7" fill="#ffd34d" stroke="${K}" stroke-width="2"/>`}}
  else if(ty==='d'){let d='M0,0';for(let k=1;k<=8;k++)d+=` L${Math.sin(t*1.6+i+k*.7)*(4+k*3)},${k*52}`;z=`<path d="${d}" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${TC}" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${TB}" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 16"/><ellipse cx="0" cy="14" rx="16" ry="18" fill="#7fb6ff" stroke="${K}" stroke-width="4"/>`}
  else{z=[[0,30],[-14,48],[14,48],[-8,66],[10,66],[0,84]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="11" fill="${GO}" stroke="${K}" stroke-width="3"/>`).join('');if(o.rel)for(let k=0;k<3;k++){const q=((t*.6+k/3+i*.2)%1);z+=`<circle cx="${Math.sin(q*8+k)*20}" cy="${90+q*300}" r="${5}" fill="${k%2?'#fff':'#ffe27a'}" stroke="${K}" stroke-width="2" opacity="${1-q}"/>`}}
  if(H)z+=`<circle cx="0" cy="${ty==='d'?20:54}" r="${46+6*Math.sin(t*5)}" fill="none" stroke="#ffd34d" stroke-width="6"/>`;
  g+=`<g transform="translate(${x},${y}) scale(${s})">${z}</g>`}
 return g}
function LBL(t){if(t<B(4))return 'GİRİŞ';if(t<B(8))return 'SEVİYE 1';if(t<B(15))return 'SEVİYE 2';if(t<B(25))return 'SEVİYE 3';if(t<B(28))return 'SEVİYE 4';if(t<B(33))return 'SEVİYE 5';if(t<B(41))return 'SEVİYE 6';if(t<B(43))return 'SEVİYE 7';if(t<B(51))return 'SEVİYE 8';if(t<B(59))return 'SEVİYE 9';return 'FİNAL'}

// ================= sahneler =================
function sIntro(t){let g='';
 if(t<ST[2]){g+=sea(t);g+=manowar(640,SY+14,1.5,t,{tl:1.1});g+=surf(t);g+=card('PORTEKİZ SAVAŞ GEMİSİ',640,110,46,t,W(1,'Portekiz'),{until:W(1,'okyanusun')});if(t>W(1,'tuhaf'))g+=big('EN TUHAF!',640,120,70,t,W(1,'tuhaf'),'#ffd34d')}
 else if(t<ST[3]){g+=under(t);g+=jelly(380,300,1.4,t)+manowar(920,250,1.1,t,{tl:1.2});g+=card('DENİZANASI?',380,110,44,t,W(2,'denizanası'));g+=xmark(380,320,1.2,t,W(2,'Ama değilsin'));g+=card('TEK HAYVAN DEĞİL!',640,650,44,t,W(2,'tek bir'))}
 else{g+=bgFlat('#dff3ff','#c9eaff',t);g+=colony(t,{pop:Math.floor(lerp(0,12.9,ph(t,ST[3],W(3,'ekipsin'))))});g+=card('BİR EKİP!',640,650,52,t,W(3,'ekipsin'),{until:W(3,'Bilim')});if(t>W(3,'Bilim'))g+=card('KOLONİ',640,650,56,t,W(3,'koloni'),{bg:'#ffd34d'})}
 return g}
function sEgg(t){let g='';const cx=640,cy=380;
 if(t<ST[5]){g+=under(t,'#5ab7e6');const x=lerp(500,700,ph(t,ST[4],E(4)));g+=`<g transform="translate(${x},${cy+Math.sin(t*2)*14}) scale(2.2)"><circle r="40" fill="#fff6c8" opacity=".25"/><circle r="18" fill="#fff6c8" stroke="${K}" stroke-width="4"/><circle cx="-5" cy="-5" r="5" fill="#fff"/></g>`;g+=card('MİNİCİK BİR YUMURTA',640,110,46,t,W(4,'minicik'));g+=card('AÇIK DENİZ',640,650,40,t,W(4,'Açık'))}
 else{g+=under(t,'#5ab7e6');const n=t<ST[7]?Math.floor(lerp(1,14,ph(t,W(5,'tomurcuk'),E(6)))):14;
  let pts=[];for(let i=0;i<n;i++){const a=i*.55;pts.push([cx-160+i*24,cy-20+Math.sin(a+t)*16])}
  if(n>1)g+=`<path d="M${pts.map(p=>p.join(',')).join(' L')}" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M${pts.map(p=>p.join(',')).join(' L')}" fill="none" stroke="#ffd0e8" stroke-width="5" stroke-linecap="round"/>`;
  pts.forEach(([x,y],i)=>{const c=[GP,'#7fb6ff',GO][i%3];g+=`<circle cx="${x}" cy="${y+18}" r="${i===0?20:13}" fill="${i===0?'#fff6c8':c}" stroke="${K}" stroke-width="4"/>`});
  if(t<ST[6])g+=card('TOMURCUKLANMA',640,110,48,t,W(5,'tomurcuk'));
  else if(t<ST[7])g+=card('HEPSİ BİRBİRİNE BAĞLI',640,110,44,t,W(6,'bağlı'))+card('TEK GÖVDE',640,650,40,t,W(6,'tek bir'));
  else{g+=qmark(300,240,.9,t,ST[7]+.2)+qmark(1000,240,.9,t,ST[7]+.5);g+=card('BİLİM HÂLÂ ARAŞTIRIYOR',640,640,42,t,W(7,'Bilim'))}}
 return g}
function sFloat(t){let g='';
 if(t<ST[9]){g+=sea(t);const inf=lerp(.15,1,ph(t,W(8,'şişmeye'),E(8)));g+=manowar(640,SY+14,1.2*lerp(.6,1,inf),t,{inf,tl:.5});g+=surf(t);g+=card('BİRKAÇ HAFTALIK',640,110,48,t,ST[8]+.2,{until:W(8,'balon')});if(t>W(8,'balon'))g+=big('MAVİ BALON!',640,130,72,t,W(8,'balon'),'#8fd3ff')}
 else if(t<ST[10]){g+=sea(t);g+=manowar(640,SY+14,1.7,t,{tl:.6,bub:1});g+=surf(t);g+=card('ŞAMANDIRA',640,90,50,t,W(9,'şamandıra'));g+=card('İÇİ GAZ DOLU',640,650,42,t,W(9,'gazla'))}
 else{g+=bgFlat('#fff3d6','#ffe9b8',t);g+=manowar(470,430,1.3,t,{tl:.5});const hp=pop(t,W(10,'karış'),.4);if(hp>0)g+=`<g transform="translate(470,560)"><path d="M-140,0 L140,0" stroke="${K}" stroke-width="6"/><path d="M-140,-16 v32 M140,-16 v32" stroke="${K}" stroke-width="6"/></g>`;
  g+=card('BİR KARIŞ KADAR',900,240,44,t,W(10,'karış'));if(t>W(10,'karış'))g+=`<g transform="translate(980,470) scale(${pop(t,W(10,'karış')+.2)}) rotate(-90)">${hand(0,0,1.3)}</g>`;
  for(const [w,c,x,y] of [['Mavi','#8fd3ff',260,180],['mor','#c9a0ff',470,150],['pembe','#ff8fc8',680,190]]){g+=spark(x,y,1.3,t,W(10,w))}
  g+=card('CAM GİBİ PARLAR',640,650,40,t,W(10,'cam gibi'))}
 return g}
function sSail(t){let g='';
 if(t<ST[12]){g+=sea(t);g+=wind(t);const x=lerp(380,900,ph(t,ST[11],E(11)+.5));g+=manowar(x,SY+14,1.4,t,{tl:.7,rot:-4});g+=surf(t);g+=ring(x,SY-90,t,W(11,'yelken'),'#ff8fc8',90);g+=card('YELKEN',640,100,50,t,W(11,'yelken'),{until:W(11,'Rüzgâr')});if(t>W(11,'Rüzgâr'))g+=card('RÜZGÂRLA İLERLE!',640,100,48,t,W(11,'Rüzgâr'))}
 else if(t<ST[13]){g+=sea(t);g+=wind(t,5);g+=manowar(640,SY+14,1.4,t,{tl:.8});g+=surf(t);g+=xmark(1000,200,.9,t,W(12,'yüzemezsin'));g+=card('YÜZEMEZ',1000,330,36,t,W(12,'yüzemezsin'),{until:W(12,'Nereye')});
  if(t>W(12,'rüzgâr'))g+=arrow(160,180,420,180);if(t>W(12,'akıntılar'))g+=arrow(160,560,420,560,'#8fd3ff');g+=card('RÜZGÂR + AKINTI',640,650,42,t,W(12,'rüzgâr'))}
 else if(t<ST[14]){g+=sea(t);g+=manowar(400,SY+14,1.2,t,{tl:.7})+manowar(880,SY+14,1.2,t,{tl:.7,flip:1,ph:2});g+=surf(t);g+=card('SOLA',400,110,46,t,W(13,'sola'));g+=card('SAĞA',880,110,46,t,W(13,'sağa'))}
 else{g+=sea(t);g+=wind(t,7);const p=ph(t,ST[14],E(14)+.4);g+=manowar(lerp(560,200,p),SY+14,1.1,t,{tl:.6,rot:-6})+manowar(lerp(720,1080,p),SY+14,1.1,t,{tl:.6,flip:1,ph:2,rot:-6});g+=surf(t);g+=card('FARKLI YÖNLERE!',640,110,48,t,W(14,'farklı'))}
 return g}
function sTeam(t){let g='';
 if(t<ST[16]){g+=sea(t);g+=manowar(640,SY+14,1.6,t,{tl:.9});g+=surf(t);g+=card('YAKLAŞIK 2 AYLIK',640,110,46,t,ST[15]+.2,{until:W(15,'ekibindeki')});if(t>W(15,'ekibindeki'))g+=card('HERKESİN BİR GÖREVİ VAR',640,110,42,t,W(15,'ekibindeki'))}
 else if(t<ST[17]){const C=[[ST[16],640,330,1],[W(16,'Altında'),640,330,1],[E(16)+.3,640,560,1]];g+=cam(C,t,`<rect x="-1000" y="-1000" width="3280" height="2400" fill="#3fa3d9"/>`+sea(t)+manowar(640,SY+14,1.5,t,{tl:1.6,hat:pop(t,W(16,'kaptanın'),.5)})+surf(t));
  g+=card('KAPTAN!',640,100,52,t,W(16,'kaptanın'),{until:W(16,'Altında')});if(t>W(16,'dokunaç'))g+=card('DOKUNAÇLAR',640,100,50,t,W(16,'dokunaç'))}
 else if(t<ST[18]){g+=under(t);g+=manowar(150,220,.7,t,{tl:.25});const L=lerp(200,1180,ph(t,ST[17],W(17,'otuz')+.6));let d='M150,240';for(let x=150;x<=L;x+=30)d+=` L${x},${300+Math.sin(x*.02+t*2)*20}`;
  g+=`<path d="${d}" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${TC}" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${TB}" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 16"/>`;
  g+=ruler(150,500,470,t,W(17,'on metre'),'10 M');if(t>W(17,'otuz'))g+=ruler(150,1150,590,t,W(17,'otuz'),'30 M');g+=card('ORTALAMA',640,110,44,t,W(17,'ortalama'),{until:W(17,'Bazen')});if(t>W(17,'Bazen'))g+=card("30 METREYE KADAR!",640,110,46,t,W(17,'Bazen'))}
 else{g+=bgFlat('#e8f7ff','#d6efff',t)+`<rect y="560" width="1280" height="160" fill="#b8c2cc" stroke="${K}" stroke-width="5"/>`;const three=t>W(18,'Otuz');
  if(!three){g+=`<g transform="scale(${pop(t,ST[18]+.1,.4)})" transform-origin="640 560">${bus(640,560,1.2)}</g>`;g+=card('10 M = 1 OTOBÜS',640,110,46,t,ST[18]+.2)}
  else{for(let i=0;i<3;i++)g+=`<g opacity="${pop(t,W(18,'Otuz')+i*.25,.3)>0?1:0}">${bus(330+i*310,560,1)}</g>`;g+=card('30 M = 3 OTOBÜS!',640,110,46,t,W(18,'Otuz'))}}
 return g}
function sHunt(t){let g='';
 if(t<ST[20]){g+=under(t);g+=manowar(640,170,1.1,t,{tl:2.1,sw:1.6});g+=card('BEYİN YOK',260,300,40,t,W(19,'beynin'),{until:W(19,'Ama'),rot:-4});g+=card('GÖZ YOK',1020,300,40,t,W(19,'gözlerin'),{until:W(19,'Ama'),rot:4});g+=card('SALLAN, SALLAN…',640,660,40,t,W(19,'sallanıp'))}
 else if(t<ST[23]){g+=under(t,'#3594cc');const fx=t<ST[21]?2000:lerp(1400,800,ph(t,ST[21],W(21,'değdiği')+.2));const hit=t>W(21,'fırlar');const up=t>ST[22];
  if(!up){let d='M-40,620';for(let x=-40;x<=1320;x+=40)d+=` L${x},${620-x*.32+Math.sin(x*.02+t*1.5)*14}`;g+=`<path d="${d}" fill="none" stroke="${K}" stroke-width="66" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${TC}" stroke-width="54" stroke-linecap="round"/>`;
   for(let i=0;i<16;i++){const x=20+i*82,y=620-x*.32+Math.sin(x*.02+t*1.5)*14;g+=`<ellipse cx="${x}" cy="${y-6}" rx="16" ry="12" fill="#e8f7ff" stroke="${K}" stroke-width="3"/><path d="M${x-6},${y-6} q6,-8 12,0 q-6,8 -12,0" fill="none" stroke="${TC}" stroke-width="2.5"/>`;
    if(hit&&Math.abs(x-fx)<260)g+=`<path d="M${x},${y-16} L${lerp(x,fx,.8)},${y-16-lerp(0,(y-(620-fx*.32))+90,.8)}" stroke="#fff36b" stroke-width="3" opacity="${.5+.5*Math.sin(t*20+i)}"/>`}
   if(t>ST[21])g+=fish(fx,620-fx*.32-110,1.2,{flip:1,dead:hit&&t>W(21,'zehir')});if(hit)g+=bolt(fx-60,620-fx*.32-190,1.2,t,W(21,'fırlar'))+bolt(fx+60,620-fx*.32-170,1,t,W(21,'fırlar')+.15);
   if(t<ST[21]){g+=card('YAKICI HÜCRE',640,110,50,t,W(20,'yakıcı'));if(t<W(20,'yakıcı'))g+=card('MİNİCİK ZIPKINLAR',640,110,46,t,W(20,'zıpkın'),{until:W(20,'yakıcı')-.1})}else g+=card('ZIPKINLAR FIRLAR!',640,110,48,t,W(21,'fırlar'))}
  else{const pu=ph(t,W(22,'kısalır'),E(22));g+=manowar(640,170,1.1,t,{tl:lerp(2.1,.7,pu)});g+=fish(640+Math.sin(t*1.7)*10,lerp(640,330,pu),.9,{rot:90,dead:1});g+=card('HAREKETSİZ',640,650,40,t,ST[22]+.2,{until:W(22,'kısalır')});if(t>W(22,'yukarı'))g+=card('YUKARI ÇEK!',640,650,44,t,W(22,'yukarı'))}}
 else{g+=under(t,'#5ab7e6');g+=colony(t,{hl:t<ST[24]?'g':null,food:t>ST[24]});if(t<ST[24])g+=card('MİDELER',640,650,50,t,W(23,'midelerin'));else{g+=heart(220,500,1.2,t,W(24,'koloniye'))+heart(1060,500,1.2,t,W(24,'koloniye')+.3);g+=card('HİÇ KİMSE AÇ KALMAZ!',640,650,44,t,W(24,'Hiç'))}}
 return g}
function sTeamwork(t){let g='';
 if(t<ST[26]){g+=under(t,'#5ab7e6');g+=colony(t,{hl:'o'});g+=card('ÜREME EKİBİ',640,650,48,t,W(25,'üreme'))}
 else if(t<ST[27]){g+=bgFlat('#dff3ff','#c9eaff',t);const ic=[[`<g transform="translate(0,40) scale(1.1)">${floatSVG(t,1,{})}</g>`,'ŞAMANDIRA'],[`<g transform="translate(0,-60)">${tentacles(t,{nt:3,tl:.6})}</g>`,'DOKUNAÇ'],[`<ellipse cx="0" cy="0" rx="34" ry="60" fill="${GP}" stroke="${K}" stroke-width="5"/>`,'MİDE'],[[[0,-30],[-22,0],[22,0],[0,30]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="20" fill="${GO}" stroke="${K}" stroke-width="4"/>`).join(''),'ÜREME']];
  const tg=t>W(26,'birlikte');if(tg)g+=`<path d="M200,360 L1080,360" stroke="#ffd34d" stroke-width="16" stroke-linecap="round"/>`;
  ic.forEach(([s,l],i)=>{const x=200+i*293,p=pop(t,ST[26]+.2+i*.3);if(p<=0)return;g+=`<g transform="translate(${x},360) scale(${p*(tg?1+.05*Math.sin(t*5+i):1)})"><circle r="105" fill="#fffdf6" stroke="${K}" stroke-width="5"/>${s}</g>`+card(l,x,520,30,t,ST[26]+.3+i*.3)});
  g+=card('TEK BAŞINA YAŞAYAMAZ',640,110,44,t,W(26,'hiçbiri'),{until:W(26,'Ama')});if(tg)g+=card('BİRLİKTE GÜÇLÜ!',640,110,50,t,W(26,'birlikte'),{bg:'#ffd34d'})}
 else{g+=bgFlat('#fff3d6','#ffe9b8',t);g+=`<rect x="700" y="230" width="420" height="380" rx="20" fill="#bfe6ff" stroke="${K}" stroke-width="6" opacity=".9"/>`+manowar(910,330,.9,t,{tl:.9})+`<rect x="700" y="230" width="420" height="380" rx="20" fill="none" stroke="${K}" stroke-width="6"/>`;g+=person(400,680,1.6,'#7a8592')+lens(560,380,1.1);g+=card('BİRLİKTE ÇALIŞMAK GÜÇLÜDÜR',640,110,40,t,W(27,'birlikte'))}
 return g}
function sWorld(t){let g='';
 if(t<ST[29]){g+=sea(t,{c1:'#ffe7c2',c2:'#fff3df'});const P=[[160,.6,0],[330,.8,1],[520,.55,2],[700,.9,3],[880,.6,4],[1050,.75,5],[1200,.5,6]];P.forEach(([x,s,i])=>{g+=manowar(((x+t*20)%1400)-60,SY+10,s,t,{tl:.5,ph:i,flip:i%2})});g+=surf(t,'#4ab0d9');g+=card('BELKİ 6 AYLIK',640,110,46,t,ST[28]+.2,{until:W(28,'Okyanusun')});if(t>W(28,'Okyanusun'))g+=card('BİNLERCE KARDEŞ!',640,110,46,t,W(28,'binlerce'))}
 else if(t<ST[30]){g+=bgFlat('#0e2a4d','#163a63',t)+stars(t,40);const R=230;g+=`<g transform="translate(640,390)"><circle r="${R}" fill="#3fa3d9" stroke="${K}" stroke-width="6"/><path d="M-120,-150 Q-60,-190 -20,-140 Q0,-60 -70,-30 Q-140,-40 -120,-150Z M40,-60 Q120,-90 150,-20 Q160,60 90,90 Q40,40 40,-60Z M-160,60 Q-110,40 -90,90 Q-110,150 -160,120Z" fill="#7cc35a" stroke="${K}" stroke-width="4"/><path d="M-${R},0 Q0,30 ${R},0 L${R},-10 Q0,-60 -${R},-10Z" fill="none"/><rect x="${-R}" y="-70" width="${2*R}" height="140" fill="#ffb347" opacity="${.35*ph(t,ST[29],ST[29]+.6)}"/><path d="M-120,-200 Q0,-235 120,-200 Q0,-${R} -120,-200Z M-120,200 Q0,235 120,200 Q0,${R} -120,200Z" fill="#fff" stroke="${K}" stroke-width="3"/></g>`;
  g+=card('ATLAS',270,330,38,t,W(29,'Atlas'))+card('HİNT',1010,330,38,t,W(29,'Hint'))+card('BÜYÜK OKYANUS',640,650,38,t,W(29,'Büyük'));g+=xmark(640,165,.8,t,W(29,'Soğuk'));g+=card('SICAK SULAR',640,90,44,t,W(29,'sıcak'))}
 else{g+=beach(t);const go=ph(t,ST[30],E(30));const P=[[260,0],[420,1],[580,2],[760,3],[920,4],[1080,5]];
  if(t<ST[31]){g+=wind(t,5,100,250);P.forEach(([x,i])=>{const y=lerp(SY+12,560+(i%2)*40,cl(go*1.4-i*.08));g+=manowar(x,y,.55,t,{tl:lerp(.5,.2,go),ph:i,flip:i%2})});g+=card('KUMSALA VURDULAR',640,110,46,t,W(30,'kumsallara'))}
  else if(t<ST[32]){g+=manowar(480,590,.9,t,{tl:.25,still:1,rot:4});g+=person(1000,690,1.5,'#e04f5f');g+=xmark(740,420,1.3,t,W(31,'asla'));g+=big('DOKUNMA!',640,150,90,t,W(31,'asla'),'#ff6b6b');g+=card('HÂLÂ YAKAR!',640,280,42,t,W(31,'yakmaya'))}
  else{g+=person(640,690,1.6,'#e04f5f');g+=bolt(560,360,1.6,t,ST[32]+.2)+bolt(720,340,1.3,t,ST[32]+.4);g+=card('ÇOK ACITIR',640,110,48,t,W(32,'acı'),{until:W(32,'Neyse')});if(t>W(32,'Neyse'))g+=clock(1000,330,1.2,t,W(32,'birkaç'))+card('BİRKAÇ SAATTE GEÇER',640,110,44,t,W(32,'birkaç'))}}
 return g}
function sEnemies(t){let g='';
 if(t<ST[34]){g+=under(t);g+=manowar(640,200,1.2,t,{tl:1.2});g+=qmark(260,330,1,t,ST[33]+.2)+qmark(1020,330,1,t,ST[33]+.5);g+=card('KİM YER SENİ?',640,650,46,t,ST[33]+.2)}
 else if(t<ST[35]){g+=under(t);g+=manowar(930,160,1,t,{tl:1.1});const x=lerp(150,640,ph(t,ST[34],W(34,'afiyetle')));g+=turtle(x,330,1.1,t,{bite:t>W(34,'afiyetle')});g+=card('İRİBAŞ KAPLUMBAĞA',640,110,44,t,W(34,'İribaş'));g+=card('KALIN DERİ',640,650,42,t,W(34,'kalın'))}
 else if(t<ST[36]){g+=under(t,'#2f86c2');g+=manowar(1000,170,.9,t,{tl:1});g+=sunfish(lerp(300,560,ph(t,ST[35],E(35))),400,1,t);g+=card('AY BALIĞI',640,90,48,t,W(35,'ay balık'));g+=card('KEMİR KEMİR',1000,650,40,t,W(35,'kemir'))}
 else if(t<ST[37]){g+=bgFlat('#dff3ff','#c9eaff',t);g+=dragon(640,400,2,t);g+=card('MAVİ EJDERHA',640,110,50,t,W(36,'mavi ejderha'));g+=card('KABUKSUZ • MİNİK',640,650,42,t,W(36,'kabuksuz'))}
 else if(t<ST[38]){g+=bgFlat('#dff3ff','#c9eaff',t);g+=manowar(1080,250,.7,t,{tl:.8});const gl=t>W(37,'saklar');g+=dragon(560,420,1.8,t,{glow:gl});
  if(t>W(37,'yakıcı'))for(let i=0;i<5;i++){const q=((t*.7+i/5)%1);g+=`<circle cx="${lerp(1040,620,q)}" cy="${lerp(300,400,q)+Math.sin(q*9+i)*20}" r="7" fill="#fff36b" stroke="${K}" stroke-width="2" opacity="${1-q*.5}"/>`}
  g+=card('HÜCRELERİ SAKLAR',640,110,46,t,W(37,'saklar'),{until:W(37,'Sonra')});if(t>W(37,'Sonra'))g+=card('KENDİ SİLAHI!',640,110,50,t,W(37,'silahı'),{bg:'#ffd34d'})}
 else{g+=under(t);g+=octopus(640,330,1.3,t,{hold:t>W(38,'kopardık')});g+=card('BATTANİYE AHTAPOTU',640,90,44,t,W(38,'battaniye'));g+=big('SİLAH GİBİ!',640,660,70,t,W(38,'silah gibi'),'#ffd34d')}
 return g}
function sFriend(t){let g=under(t);g+=manowar(640,130,1,t,{tl:2.2,sw:1.4});const fl=t>ST[40]&&t<W(40,'Yine')+1.2;
 for(let i=0;i<3;i++){const x=640+Math.sin(t*.8+i*2.1)*(150+i*40),y=430+i*70+Math.cos(t*1.1+i)*20;g+=mowFish(x,y,.7-i*.1,{flip:Math.cos(t*.8+i*2.1)<0,rot:fl?Math.sin(t*12)*6:0})}
 if(t<ST[40]){g+=card('SAVAŞ GEMİSİ BALIĞI',640,650,44,t,W(39,'savaş gemisi balığı'));g+=card('KOMŞU',640,90,46,t,W(39,'komşun'))}
 else{g+=card('BİRAZ DAYANIKLI',640,650,44,t,ST[40]+.2,{until:W(40,'Yine')});if(t>W(40,'Yine'))g+=card('ÇOK DİKKATLİ!',640,650,46,t,W(40,'dikkatli'),{bg:'#ffd34d'})}
 return g}
function sBreed(t){let g='';
 if(t<ST[42]){g+=under(t,'#5ab7e6');g+=colony(t,{hl:'o',rel:t>W(41,'suya')});g+=card('YAKLAŞIK 1 YAŞ',640,650,46,t,ST[41]+.2,{until:W(41,'Artık')});if(t>W(41,'Artık'))g+=card('YUMURTA YA DA SPERM',640,650,42,t,W(41,'yumurta'))}
 else{g+=under(t,'#5ab7e6');const m=ph(t,ST[42],W(42,'buluşacak')+.5);for(let i=0;i<5;i++){const x=200+i*220,y=360;g+=`<circle cx="${x-lerp(60,0,m)}" cy="${y}" r="10" fill="#ffe27a" stroke="${K}" stroke-width="3"/>`;if(m<1)g+=`<circle cx="${x+lerp(60,0,m)}" cy="${y}" r="6" fill="#fff" stroke="${K}" stroke-width="2"/>`;
   const b=pop(t,W(42,'yepyeni')+i*.15,.5);if(b>0)g+=`<g transform="translate(${x},${y-40}) scale(${b})">${manowar(0,0,.45,t,{tl:.4,ph:i})}</g>`}
  if(t>W(42,'yeniden'))g+=`<g transform="translate(640,560) rotate(${t*90})"><path d="M-60,0 A60,60 0 1 1 0,60" fill="none" stroke="${K}" stroke-width="16"/><path d="M-60,0 A60,60 0 1 1 0,60" fill="none" stroke="#ffd34d" stroke-width="9"/><path d="M-80,-10 L-60,20 L-36,-6" fill="none" stroke="${K}" stroke-width="8"/></g>`;
  g+=card('YEPYENİ SİFONAFORLAR',640,110,44,t,W(42,'yepyeni'),{until:W(42,'yeniden')});if(t>W(42,'yeniden'))g+=card('YENİDEN BAŞLIYOR!',640,110,46,t,W(42,'yeniden'))}
 return g}
function sDeep(t){let g='';
 if(t<ST[44]){const d=ph(t,ST[43],E(43)+.3);g+=under(t,'#3b9fd8',d*.8);g+=manowar(640,lerp(260,-200,d),1,t,{tl:1});for(let i=0;i<8;i++){const y=((i*97-t*160)%800+800)%800;g+=`<circle cx="${(i*163)%1280}" cy="${y}" r="3" fill="#fff" opacity=".5"/>`}g+=card('AKRABALARIN',640,110,46,t,W(43,'akrabaların'),{until:W(43,'derinlerine')});if(t>W(43,'derinlerine'))g+=big('DERİNLERE!',640,380,90,t,W(43,'derinlerine'),'#8fd3ff')}
 else if(t<ST[45]){g+=under(t,'#3b9fd8',.8);const C=[[ST[44],300,360,1.2],[E(44)+.4,900,380,.75]];g+=cam(C,t,chain(-200,1800,380,t,{n:40,amp:50}));g+=card('EN UZUN HAYVANLARDAN',640,110,44,t,W(44,'en uzun'),{until:W(44,'dev sifonafor')});if(t>W(44,'dev sifonafor'))g+=card('DEV SİFONAFOR',640,110,50,t,W(44,'dev sifonafor'))}
 else if(t<ST[46]){g+=under(t,'#3b9fd8',.8);g+=whale(600,250,.95,t);g+=chain(140,1180,470,t,{n:34,amp:16,s:.9});g+=card('40 METREYE KADAR',640,90,44,t,W(45,'kırk'));g+=card('MAVİ BALİNADAN UZUN!',640,650,44,t,W(45,'mavi balina'),{bg:'#ffd34d'})}
 else if(t<ST[48]){g+=under(t,'#3b9fd8',.9);const big2=t>ST[47];g+=rov(170,150,.8,t,1);g+=`<g transform="translate(640,400) scale(${big2?lerp(1,1.25,ph(t,ST[47],E(47))):1}) translate(-640,-400)">${spiral(700,400,300,t)}</g>`;
  if(!big2){g+=big('2020',640,130,90,t,W(46,'2020'),'#ffd34d');g+=card('SARMAL SİFONAFOR',640,650,44,t,W(46,'sarmal'))}else{g+=card('HALKA GİBİ',640,110,46,t,ST[47]+.2,{until:W(47,'kırk')});if(t>W(47,'kırk'))g+=card('40+ METRE (TAHMİN)',640,650,44,t,W(47,'kırk'))}}
 else if(t<ST[49]){g+=under(t,'#3b9fd8',1);g+=chain(100,800,300,t,{n:18,amp:40,glow:1,c:'#ff7aa8'});const fx=lerp(1300,860,ph(t,W(48,'Bilim'),E(48)));g+=fish(fx,330,.8,{flip:1,c:'#9aa7b4'});
  g+=card('IŞIK SAÇAR',640,650,44,t,W(48,'ışık'),{until:W(48,'Bilim')});if(t>W(48,'kandır'))g+=card('AVINI KANDIRIR',640,650,44,t,W(48,'kandır'))}
 else if(t<ST[50]){g+=under(t,'#3b9fd8',.85);g+=`<rect width="1280" height="140" fill="#3fa3d9" opacity=".6"/>`+manowar(640,90,.45,t,{tl:.6});g+=chain(-50,700,330,t,{n:20,amp:30,glow:1,s:.8,c:'#9fe0ff'})+chain(500,1350,520,t,{n:20,amp:30,glow:1,s:.8});g+=card('HEPSİ BİR EKİP',640,650,46,t,W(49,'birer ekip'))}
 else{g+=rays('#1f4f7f','#265a8f',t);g+=manowar(640,320,1.1,t,{tl:.9});g+=qmark(1020,280,1,t,W(50,'Bilim'));g+=card('YÜZ MİLYONLARCA YIL?',640,110,46,t,W(50,'yüz milyon'))}
 return g}
const REC=[[sIntro,()=>W(3,'koloni')+.6,52,'ekipsin'],[sEgg,()=>E(6)-.3,52,'birlikte çalışan'],[sFloat,()=>E(9)-.3,53,'Gazlı'],[sSail,()=>E(11)-.3,53,'yelkenin'],[sHunt,()=>E(21)-.2,53,'dokunaçların'],[sHunt,()=>E(24)-.3,53,'midelerin']];
function sRecap(t){let g=bgFlat('#dff3ff','#c9eaff',t);const sc=t<ST[53]-.3?52:53;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const n=arr.length,gap=n>2?300:410,ww=gap-30,hh=ww*9/16,x=(1280-n*gap)/2+i*gap+15,y=240;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[51]);return g}
function sDanger(t){let g='';
 if(t<ST[55]){g+=under(t,'#4a9fc8');const n=Math.floor(lerp(0,9,ph(t,ST[54]+.3,E(54))));for(let i=0;i<n;i++){const x=120+i*130,y=260+(i*71)%300;g+=i%2?bottle(x,y,1,t):bag(x,y,.8,t)}g+=card('PLASTİK TEHLİKESİ',640,110,46,t,ST[54]+.2,{bg:'#ffb3b3'})}
 else if(t<ST[56]){g+=under(t,'#4a9fc8');g+=turtle(330,420,1,t);g+=bag(900,330,1.4,t);g+=qmark(330,230,.8,t,W(55,'sanıp'));g+=card('POŞET Mİ, SİFONAFOR MU?',640,110,40,t,W(55,'poşet'))}
 else if(t<ST[57]){g+=bgFlat('#e8f6dd','#d6efc6',t);g+=`<g transform="scale(1)">${bin(300,480,1.2)}</g>`;g+=bag(640,400,1,t)+xmark(640,410,1,t,W(56,'plastik poşet'));const tp=pop(t,W(56,'bez çanta'));if(tp>0)g+=`<g transform="translate(980,480) scale(${tp})">${tote(0,0,1.2)}</g>`;g+=card('ÇÖPÜNÜ GERİ GÖTÜR',640,110,44,t,W(56,'çöplerini'),{until:W(56,'bez çanta')});if(t>W(56,'bez çanta'))g+=card('BEZ ÇANTA KULLAN',640,110,46,t,W(56,'bez çanta'))}
 else if(t<ST[58]){g+=beach(t);g+=manowar(460,590,.8,t,{tl:.25,still:1});g+=person(1000,690,1.5,'#5f7d3a');g+=xmark(730,430,1,t,W(57,'dokunma'));g+=card('DOKUNMA!',640,110,52,t,W(57,'dokunma'),{until:W(57,'Hemen'),bg:'#ffb3b3'});if(t>W(57,'Hemen'))g+=card('BİR BÜYÜĞÜNE SÖYLE',640,110,46,t,W(57,'büyüğüne'))}
 else{g+=sea(t);g+=manowar(640,SY+14,1.4,t,{tl:.9});g+=surf(t);g+=heart(360,200,1.3,t,W(58,'korursun'))+heart(920,190,1.3,t,W(58,'saygı'));g+=card('KORU VE SAYGI DUY',640,650,44,t,W(58,'saygı'))}
 return g}
function sFinal(t){const C=[[ST[59],640,360,1],[E(60),640,330,1.08],[TOT,640,320,1.12]];const sun={c1:'#ffb07a',c2:'#ffe0a8',w:'#3a86c8'};
 let g=cam(C,t,`<rect x="-600" y="-600" width="2480" height="1920" fill="#3a86c8"/>`+sea(t,sun)+wind(t,4,140,260)+manowar(lerp(560,720,ph(t,ST[59],TOT)),SY+14,1.4,t,{tl:1,rot:-3})+surf(t,'#3a86c8'));
 if(t>ST[60]&&t<ST[61]){g+=spark(380,250,1.2,t,W(60,'Kaptanın'))+spark(900,260,1.2,t,W(60,'dokunaçların'))+spark(420,560,1.2,t,W(60,'midelerin'))+spark(880,560,1.2,t,W(60,'üreme'));g+=card('HEP BİRLİKTE',640,110,48,t,W(60,'hep birlikte'))}
 g+=card('SEN BİR SİFONAFORSUN!',640,110,48,t,W(61,'Çünkü'),{bg:'#ffd34d'});return g}

// ================= kurgu =================
const SH=[[0,sIntro],[B(4),sEgg,'fade'],[B(8),sFloat,'fade'],[B(11),sSail,'push'],[B(15),sTeam,'fade'],[B(19),sHunt,'iris'],[B(25),sTeamwork,'fade'],[B(28),sWorld,'fade'],
 [B(33),sEnemies,'push'],[B(39),sFriend,'fade'],[B(41),sBreed,'fade'],[B(43),sDeep,'fade'],[B(51),sRecap,'iris'],[B(54),sDanger,'fade'],[B(59),sFinal,'fade']];
