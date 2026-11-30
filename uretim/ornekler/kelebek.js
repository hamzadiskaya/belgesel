// ================= kral kelebeği (Danaus plexippus) =================
const at=t=>{let i=1;while(i<DUR.length&&t>=ST[i+1]-.3)i++;return i};
const OR='#f28a1e',OR2='#ffb347',GR='#7cc55a',GR2='#5aa53e';
function person(x,y,s,c='#5aa5c9'){return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="#5a3a22"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
// ---------- arka planlar ----------
function meadow(t,o={}){const sky=o.sky||'#bfe8ff';let g=`<rect width="1280" height="720" fill="${sky}"/>`;if(o.sun!==0)g+=`<circle cx="${o.sx||1090}" cy="${o.sy||110}" r="54" fill="#fff3a6" stroke="${K}" stroke-width="4"/>`;
 for(let i=0;i<3;i++)g+=`<ellipse cx="${((i*470+t*14)%1700)-200}" cy="${70+i*45}" rx="100" ry="24" fill="#fff" opacity=".85"/>`;
 g+=`<path d="M0,${o.h||500} Q320,${(o.h||500)-70} 640,${o.h||500} T1280,${(o.h||500)-20} L1280,720 L0,720Z" fill="${o.g1||'#9bd77a'}" stroke="${K}" stroke-width="5"/>`;
 g+=`<path d="M0,${(o.h||500)+80} Q400,${(o.h||500)+30} 800,${(o.h||500)+90} T1280,${(o.h||500)+70} L1280,720 L0,720Z" fill="${o.g2||'#7cc55a'}"/>`;
 for(let i=0;i<18;i++){const x=(i*79)%1280,y=(o.h||500)+60+(i*37)%140;g+=`<path d="M${x},${y} l-6,-18 M${x},${y} l0,-22 M${x},${y} l6,-18" stroke="${GR2}" stroke-width="4" stroke-linecap="round"/>`}return g}
function night(t){return `<rect width="1280" height="720" fill="#24304f"/>`+stars(t,36)}
function forest(t,o={}){let g=`<rect width="1280" height="720" fill="${o.sky||'#cfe6f2'}"/>`;
 g+=`<path d="M-50,520 L220,170 L420,420 L640,140 L880,430 L1080,200 L1340,520Z" fill="#9db4c8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M220,170 L180,222 L260,222Z M640,140 L596,196 L686,196Z M1080,200 L1040,252 L1120,252Z" fill="#fff"/>`;
 g+=`<rect y="500" width="1280" height="220" fill="#5d8a52"/>`;
 for(let r=0;r<2;r++)for(let i=0;i<9;i++){const x=i*160+(r?80:0)-20,y=r?720:620,h=r?300:240;g+=fir(x,y,h,o.orange?(r?o.orange:o.orange*.7):0,t,i+r*9)}return g}
function fir(x,y,h,orng,t,k){const w=h*.42;let g=`<rect x="${x-9}" y="${y-30}" width="18" height="34" fill="#7a5235" stroke="${K}" stroke-width="4"/>`;
 for(let j=0;j<3;j++){const ty=y-30-j*h*.28,tw=w*(1-j*.25);g+=`<path d="M${x-tw},${ty} L${x},${ty-h*.42} L${x+tw},${ty}Z" fill="#2f6b43" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`}
 if(orng>0){for(let i=0;i<Math.floor(orng*16);i++){const u=((i*37+k*11)%100)/100,v=((i*53+k*7)%100)/100;const yy=y-40-v*h*.8,xx=x+(u-.5)*w*1.4*(1-v*.8);g+=`<path d="M${xx},${yy} l-9,-7 l0,14Z M${xx},${yy} l9,-7 l0,14Z" fill="${OR}" stroke="${K}" stroke-width="1.5"/>`}}return g}
function mapNA(t,o={}){let g=`<rect width="1280" height="720" fill="#7fc8ec"/>`;for(let i=0;i<8;i++)g+=`<path d="M${(i*197+t*10)%1300-40},${80+(i*83)%600} q12,-8 24,0 q12,8 24,0" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>`;
 g+=`<path d="M300,60 L980,40 C1040,60 1060,120 1020,170 C990,210 1000,250 960,300 C930,340 900,330 860,360 C830,390 800,420 760,460 C730,490 700,520 690,560 C680,600 660,640 640,660 C620,670 600,650 590,620 C570,580 540,560 510,540 C480,520 470,480 450,440 C430,400 410,380 380,340 C350,300 320,250 300,200 C280,150 270,100 300,60Z" fill="#b6dc8a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 g+=`<path d="M590,620 C600,650 620,680 660,700" fill="none" stroke="${K}" stroke-width="5"/>`;
 if(o.lbl!==0){g+=`<text x="640" y="180" text-anchor="middle" font-size="34" fill="#3d6a2a" opacity=".8">KUZEY AMERİKA</text><text x="610" y="600" text-anchor="middle" font-size="28" fill="#3d6a2a" opacity=".8">MEKSİKA</text>`}return g}
function route(p,col='#ff8a1e'){// kuzeyden (720,170) Meksika'ya (610,560)
 const P=[[760,150],[740,240],[700,330],[660,420],[630,500],[612,556]];let d='';const n=P.length-1;const m=p*n;for(let i=0;i<=n;i++){if(i>m+1e-6){const k=Math.floor(m),f=m-k;if(k<n){const x=lerp(P[k][0],P[k+1][0],f),y=lerp(P[k][1],P[k+1][1],f);d+=` L${x},${y}`}break}d+=(i?' L':'M')+P[i][0]+','+P[i][1]}
 return d?`<path d="${d}" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 22"/><path d="${d}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 22"/>`:''}
function routePt(p){const P=[[760,150],[740,240],[700,330],[660,420],[630,500],[612,556]];const n=P.length-1,m=cl(p)*n,k=Math.min(n-1,Math.floor(m)),f=m-k;return [lerp(P[k][0],P[k+1][0],f),lerp(P[k][1],P[k+1][1],f)]}
// ---------- bitki ----------
function leaf(x,y,s,r=0,o={}){const bite=o.bite||0;const c=o.c||GR;let d=`M0,0 C40,-40 140,-46 220,0 C140,46 40,40 0,0Z`;
 let g=`<path d="${d}" fill="${c}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M6,0 L200,0" stroke="${GR2}" stroke-width="4"/>`;
 if(bite>0){for(let i=0;i<4;i++){const bx=220-bite*170+i*22,r=22+i%2*8;g+=`<circle cx="${bx+40}" cy="${(i%2?-1:1)*14}" r="${r+bite*10}" fill="${o.bg||'#bfe8ff'}"/>`}g+=`<rect x="${220-bite*130}" y="-50" width="200" height="100" fill="${o.bg||'#bfe8ff'}"/>`}
 return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})">${g}</g>`}
function milkweed(x,y,s,t,o={}){const sw=Math.sin(t*1.3+x)*3;let g=`<path d="M0,0 Q${sw},-180 ${sw*2},-360" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M0,0 Q${sw},-180 ${sw*2},-360" fill="none" stroke="${GR2}" stroke-width="9" stroke-linecap="round"/>`;
 [[-90,-1],[-170,1],[-250,-1],[-320,1]].forEach(([yy,d],i)=>{g+=leaf(sw*(-yy/180),yy,.6,d>0?-20:200)});
 if(o.flower!==0){for(let i=0;i<9;i++){const a=i*0.7,r=i?22:0;g+=`<circle cx="${sw*2+Math.cos(a)*r}" cy="${-380+Math.sin(a)*r*.6}" r="12" fill="#f4a6c6" stroke="${K}" stroke-width="3"/>`}}
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function flower(x,y,s,c='#f4a6c6',t=0){const r=Math.sin(t*1.5+x)*4;let g=`<path d="M0,0 L0,140" stroke="${K}" stroke-width="12"/><path d="M0,0 L0,140" stroke="${GR2}" stroke-width="6"/>`;for(let i=0;i<6;i++){const a=i*Math.PI/3;g+=`<ellipse cx="${Math.cos(a)*34}" cy="${Math.sin(a)*34}" rx="26" ry="18" transform="rotate(${a*57.3} ${Math.cos(a)*34} ${Math.sin(a)*34})" fill="${c}" stroke="${K}" stroke-width="4"/>`}
 g+=`<circle r="20" fill="#ffd34d" stroke="${K}" stroke-width="4"/>`;return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})">${g}</g>`}
// ---------- yumurta ----------
function megg(x,y,s,o={}){let g=`<ellipse cx="0" cy="0" rx="26" ry="34" fill="#f8f1d8" stroke="${K}" stroke-width="5"/>`;for(let i=-2;i<=2;i++)g+=`<path d="M${i*9},-30 Q${i*11},0 ${i*9},30" fill="none" stroke="#d9cfa8" stroke-width="3"/>`;g+=`<circle cx="0" cy="-34" r="5" fill="#e8dcb4" stroke="${K}" stroke-width="2"/>`;
 if(o.crack){g+=`<path d="M-24,-6 l10,6 l8,-8 l8,8 l8,-6 l10,6" fill="none" stroke="${K}" stroke-width="3.5" stroke-dasharray="80" stroke-dashoffset="${80*(1-o.crack)}"/>`}
 if(o.half)g=`<path d="M-26,0 A26,34 0 0 0 26,0 L18,-8 L8,2 L-2,-8 L-12,2Z" fill="#f8f1d8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
// ---------- tırtıl (yan görünüş, baş sağda) ----------
function cat(x,y,s,t,o={}){const n=13,sp=o.sp||17;let P=[];
 if(o.J){for(let i=0;i<n;i++){const u=i/(n-1);if(u<.55)P.push([0,u/.55*170]);else{const a=(u-.55)/.45*Math.PI*.95;P.push([46-46*Math.cos(a),170+46*Math.sin(a)])}}}
 else for(let i=0;i<n;i++){const xx=-((n-1)/2)*sp+i*sp;const cr=o.still?0:Math.max(0,Math.sin(t*(o.fast?7:4)-i*.55))*7;P.push([xx,-cr])}
 const tail=P[0],head=P[n-1],seq=P;
 const cols=['#ffd34d',K,'#fffdf6',K];let g='';
 const leg=o.J?'':seq.map((p,i)=>i%2===0&&i<n-1?`<path d="M${p[0]},${p[1]+16} l0,10" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`:'').join('');g+=leg;
 seq.forEach((p,i)=>{g+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(i===n-1?20:19)+(o.fat||0)}" fill="${cols[i%4]}" stroke="${K}" stroke-width="4"/>`;if(cols[i%4]===K)g+=`<path d="M${p[0]-6},${p[1]-17} Q${p[0]},${p[1]} ${p[0]-6},${p[1]+17}" stroke="#ffd34d" stroke-width="3" fill="none" opacity=".7"/>`});
 const hx=head[0],hy=head[1];const mb=o.munch?Math.sin(t*14)*3:0;
 const fil=(px,py,dir)=>`<path d="M${px},${py-14} q${dir*6},-26 ${dir*20},-30" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M${px+dir*8},${py-12} q${dir*10},-20 ${dir*26},-18" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`;
 if(!o.J){g+=fil(tail[0],tail[1],-1);g+=fil(hx-8,hy,1)}else{g+=fil(tail[0],tail[1]+6,-1)}
 g+=`<g transform="translate(${hx+(o.J?0:12)},${hy+mb})"><circle r="22" fill="${K}" stroke="${K}" stroke-width="3"/><path d="M-14,-10 Q0,-22 14,-10 M-14,8 Q0,20 14,8" stroke="#ffd34d" stroke-width="4" fill="none"/><circle cx="9" cy="-3" r="7" fill="#fff"/><circle cx="11" cy="-3" r="3.5" fill="${K}"/>${o.happy?`<path d="M6,10 q6,5 12,0" stroke="#fff" stroke-width="3" fill="none"/>`:''}</g>`;
 if(o.tight)g=`<g opacity="${.6+.4*Math.sin(t*10)}">${seq.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="26" fill="none" stroke="#e04f5f" stroke-width="5"/>`).join('')}</g>`+g;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
function skin(x,y,s){let g='';for(let i=0;i<8;i++)g+=`<ellipse cx="${i*14}" cy="${Math.sin(i)*4}" rx="12" ry="${14-i}" fill="#d9c79a" stroke="${K}" stroke-width="3" opacity=".9"/>`;return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
// ---------- krizalit ----------
function chrys(x,y,s,t,o={}){const cl2=o.clear||0;const sw=o.still?0:Math.sin(t*1.2)*3;
 const body=`M0,-70 C40,-70 46,-10 40,30 C32,70 12,86 0,88 C-12,86 -32,70 -40,30 C-46,-10 -40,-70 0,-70Z`;
 let g=`<path d="M0,-70 L0,-100" stroke="${K}" stroke-width="7"/><ellipse cx="0" cy="-104" rx="14" ry="7" fill="#fffdf6" stroke="${K}" stroke-width="3"/>`;
 g+=`<path d="${body}" fill="${lc('#6fcf6a','#2a2a2a',cl2*.6)}" stroke="${K}" stroke-width="${SW}"/>`;
 if(cl2>0)g+=`<g opacity="${cl2}"><path d="M-4,-40 C-30,-30 -36,20 -24,56 C-10,40 -4,10 -4,-40Z M4,-40 C30,-30 36,20 24,56 C10,40 4,10 4,-40Z" fill="${OR}" stroke="${K}" stroke-width="3"/><path d="M-10,-20 L-26,30 M10,-20 L26,30 M-8,0 L-30,10 M8,0 L30,10" stroke="${K}" stroke-width="3"/><circle cx="-22" cy="46" r="3" fill="#fff"/><circle cx="22" cy="46" r="3" fill="#fff"/></g>`;
 g+=`<path d="M-38,-28 Q0,-14 38,-28" fill="none" stroke="${K}" stroke-width="5" opacity="${1-cl2*.5}"/>`;
 for(let i=0;i<7;i++){const xx=-30+i*10;g+=`<circle cx="${xx}" cy="${-24+Math.abs(xx)*-.2+2}" r="4.5" fill="#ffd34d" stroke="${K}" stroke-width="1.8" opacity="${(.7+.3*Math.sin(t*4+i))*(1-cl2*.5)}"/>`}
 [[-22,50],[22,50],[-12,-56],[12,-56]].forEach(p=>{g+=`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="#ffd34d" stroke="${K}" stroke-width="1.8"/>`});
 g+=`<ellipse cx="-16" cy="-30" rx="6" ry="20" fill="#fff" opacity=".35"/>`;
 if(o.crack){g+=`<path d="M-2,-68 L-8,-40 L4,-20 L-6,0" fill="none" stroke="${K}" stroke-width="4" stroke-dasharray="100" stroke-dashoffset="${100*(1-o.crack)}"/>`}
 return `<g transform="translate(${x},${y}) rotate(${sw}) scale(${s})">${g}</g>`}
function branch(y,x1=200,x2=1100){return `<path d="M${x1},${y} L${x2},${y-10}" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M${x1},${y} L${x2},${y-10}" stroke="#8a5a36" stroke-width="20" stroke-linecap="round"/>`+leaf(x2-120,y-18,.5,-30)+leaf(x1+80,y,.45,200)}
// ---------- kelebek (üstten görünüş, baş yukarı) ----------
function wingR(o){const FW=`M6,-14 C40,-62 100,-110 160,-114 C172,-80 152,-30 120,-4 C80,6 30,4 6,-2Z`,HW=`M6,2 C40,0 100,10 120,32 C122,72 92,106 52,106 C24,98 10,52 6,12Z`;
 const c=o.col||OR;let g=`<path d="${HW}" fill="${K}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="${HW}" transform="translate(4,4) scale(.86)" fill="${c}"/>`;
 g+=`<path d="M10,8 L96,40 M10,10 L76,84 M10,12 L40,94" stroke="${K}" stroke-width="3.5"/>`;
 g+=`<path d="${FW}" fill="${K}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="${FW}" transform="translate(3,-2) scale(.8)" fill="${c}"/>`;
 g+=`<path d="M10,-8 L120,-60 M10,-6 L106,-20 M10,-10 L80,-80" stroke="${K}" stroke-width="3.5"/><path d="M110,-96 L150,-100 M118,-80 L150,-70" stroke="${K}" stroke-width="10" stroke-linecap="round"/>`;
 [[150,-108],[160,-90],[146,-60],[132,-30],[112,96],[78,104],[118,62],[124,40],[160,-74],[140,-102]].forEach((p,i)=>g+=`<circle cx="${p[0]-4}" cy="${p[1]+(p[1]<0?3:-4)}" r="${i%3?3:4.5}" fill="#fff"/>`);
 if(o.male)g+=`<circle cx="62" cy="40" r="7" fill="${K}"/>`;return g}
function bfly(x,y,s,t,o={}){const sp=o.sp||9;let f=o.still?(o.fold!=null?o.fold:1):(.22+.78*Math.abs(Math.cos(t*sp+(o.ph||0))));if(o.fold!=null&&!o.still)f*=o.fold;
 const cr=o.cr||0;const ws=1-cr*.65;
 const W=`<g transform="scale(${(f*ws).toFixed(3)},${ws.toFixed(3)}) rotate(${cr*14})">${wingR(o)}</g>`;
 let g=`<g transform="translate(0,0)">${W}</g><g transform="scale(-1,1)">${W}</g>`;
 g+=`<ellipse cx="0" cy="20" rx="9" ry="48" fill="${K}"/><ellipse cx="0" cy="-20" rx="11" ry="16" fill="${K}"/>`;for(let i=0;i<4;i++)g+=`<circle cx="${i%2?3:-3}" cy="${-24+i*8}" r="2" fill="#fff"/>`;
 g+=`<circle cx="0" cy="-42" r="13" fill="${K}"/><circle cx="-7" cy="-46" r="5" fill="#fff"/><circle cx="7" cy="-46" r="5" fill="#fff"/><circle cx="-7" cy="-46" r="2.5" fill="${K}"/><circle cx="7" cy="-46" r="2.5" fill="${K}"/>`;
 g+=`<path d="M-4,-52 Q-20,-90 -34,-104 M4,-52 Q20,-90 34,-104" fill="none" stroke="${K}" stroke-width="4"/><circle cx="-34" cy="-104" r="6" fill="${K}"/><circle cx="34" cy="-104" r="6" fill="${K}"/>`;
 if(o.prob!=null){const p=o.prob;if(p<.5)g+=`<path d="M0,-52 c0,-14 12,-14 12,-4 c0,8 -8,8 -8,2" fill="none" stroke="${K}" stroke-width="4"/>`;else g+=`<path d="M0,-52 L0,${-52-lerp(0,70,(p-.5)*2)}" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`}
 if(o.legs){g+=`<path d="M-8,-12 L-40,-30 L-50,-52 M8,-12 L40,-30 L50,-52 M-8,0 L-44,20 L-56,50 M8,0 L44,20 L56,50" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8,-24 l-12,-6 M8,-24 l12,-6" stroke="${o.legs>1?'#e04f5f':K}" stroke-width="${o.legs>1?6:4}" stroke-linecap="round"/>`}
 const bob=o.still?0:Math.sin(t*3+(o.ph||0))*6;
 return `<g transform="translate(${x},${(y+bob).toFixed(1)}) rotate(${o.rot||0}) scale(${s})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
function bird(x,y,s,t,o={}){const fl=Math.sin(t*8)*20;return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><path d="M-10,-10 Q-60,${-40-fl} -90,${-20-fl}" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M-10,-10 Q-60,${-40-fl} -90,${-20-fl}" fill="none" stroke="#7aa9d6" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="60" ry="40" fill="#7aa9d6" stroke="${K}" stroke-width="5"/><path d="M-56,0 L-96,-14 L-96,16Z" fill="#5a89b6" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="44" cy="-30" r="28" fill="#7aa9d6" stroke="${K}" stroke-width="5"/><path d="M66,-34 L96,-26 L66,-20Z" fill="#ffb347" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>${o.yuck?`<path d="M38,-40 l10,6 l-10,6 M58,-40 l-6,6" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M70,-14 q4,14 -2,24" stroke="#8fd16a" stroke-width="7" fill="none" stroke-linecap="round"/>`:`<circle cx="52" cy="-36" r="6" fill="${K}"/>`}</g>`}
function poison(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-60 C24,-26 44,-6 44,22 C44,50 24,64 0,64 C-24,64 -44,50 -44,22 C-44,-6 -24,-26 0,-60Z" fill="#9b6cd6" stroke="${K}" stroke-width="5"/><circle cx="-12" cy="16" r="7" fill="#fff"/><circle cx="12" cy="16" r="7" fill="#fff"/><path d="M-12,40 q12,-10 24,0" stroke="#fff" stroke-width="5" fill="none"/></g>`}
function baby(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="20" rx="50" ry="40" fill="#bfe6ff" stroke="${K}" stroke-width="5"/><circle cx="0" cy="-40" r="34" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><circle cx="-11" cy="-42" r="4" fill="${K}"/><circle cx="11" cy="-42" r="4" fill="${K}"/><path d="M-8,-28 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><path d="M-4,-74 q6,-10 10,0" stroke="#5a3a22" stroke-width="5" fill="none"/></g>`}
function truck(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-200" y="-150" width="260" height="140" rx="10" fill="#e04f5f" stroke="${K}" stroke-width="6"/><path d="M60,-110 L140,-110 L180,-60 L180,-10 L60,-10Z" fill="#ffd34d" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><rect x="80" y="-98" width="50" height="34" fill="#bfe6ff" stroke="${K}" stroke-width="4"/>${[-150,-60,120].map(c=>`<circle cx="${c}" cy="0" r="30" fill="#3d4250" stroke="${K}" stroke-width="6"/><circle cx="${c}" cy="0" r="10" fill="#ccc"/>`).join('')}</g>`}
function thermo(x,y,s,p){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-18" y="-140" width="36" height="160" rx="18" fill="#fffdf6" stroke="${K}" stroke-width="5"/><circle cy="40" r="34" fill="#e04f5f" stroke="${K}" stroke-width="5"/><rect x="-8" y="${10-p*140}" width="16" height="${p*140+20}" fill="#e04f5f"/></g>`}
function compass(x,y,s,t){const r=Math.sin(t*2)*10;return `<g transform="translate(${x},${y}) scale(${s})"><circle r="80" fill="#fffdf6" stroke="${K}" stroke-width="6"/><g transform="rotate(${r})"><path d="M0,-64 L14,0 L-14,0Z" fill="#e04f5f" stroke="${K}" stroke-width="4"/><path d="M0,64 L14,0 L-14,0Z" fill="#9db4c8" stroke="${K}" stroke-width="4"/></g><text y="-88" text-anchor="middle" font-size="30" fill="${K}">K</text></g>`}
function magnet(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-60 L-60,10 A60,60 0 0 0 60,10 L60,-60 L28,-60 L28,10 A28,28 0 0 1 -28,10 L-28,-60Z" fill="#e04f5f" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><rect x="-60" y="-80" width="32" height="24" fill="#ddd" stroke="${K}" stroke-width="5"/><rect x="28" y="-80" width="32" height="24" fill="#ddd" stroke="${K}" stroke-width="5"/></g>`}
function wind(t,y0=200,col='#fff'){let g='';for(let i=0;i<6;i++){const q=((t*.5+i/6)%1);const x=lerp(-200,1400,q),y=y0+(i*83)%320;g+=`<path d="M${x},${y} q60,-20 120,0 t120,0" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" opacity=".7"/>`}return g}
function sprayer(x,y,s,t){let g=`<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-60" width="180" height="70" rx="14" fill="#5cb85c" stroke="${K}" stroke-width="5"/><circle cx="-50" cy="20" r="26" fill="#3d4250" stroke="${K}" stroke-width="5"/><circle cx="50" cy="20" r="26" fill="#3d4250" stroke="${K}" stroke-width="5"/><path d="M90,-30 L160,-30" stroke="${K}" stroke-width="8"/>`;for(let i=0;i<8;i++){const q=((t*.8+i/8)%1);g+=`<circle cx="${160+q*120}" cy="${-30+q*60*(i%3-1)}" r="${6+q*10}" fill="#c9e86a" opacity="${1-q}"/>`}return g+'</g>'}
function stump(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,0 L-26,-50 L26,-50 L30,0Z" fill="#8a5a36" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="-50" rx="26" ry="9" fill="#e0b98a" stroke="${K}" stroke-width="4"/></g>`}
function turkey(t){let g=`<rect width="1280" height="720" fill="#7fc8ec"/>`;
 g+=`<path d="M120,300 C200,250 320,270 420,250 C520,230 640,250 760,236 C880,222 1000,240 1120,250 C1170,256 1200,300 1180,340 C1160,380 1120,400 1060,420 C980,450 900,470 800,480 C700,490 600,470 500,500 C420,520 330,510 260,480 C200,454 150,420 130,380 C110,350 100,320 120,300Z" fill="#b6dc8a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 g+=`<path d="M60,250 C90,230 120,240 130,270 C110,290 70,290 60,250Z" fill="#b6dc8a" stroke="${K}" stroke-width="4"/>`;return g}
function scales(t){let g=`<rect width="1280" height="720" fill="${K}"/>`;for(let r=0;r<12;r++)for(let c=0;c<24;c++){const x=c*58+(r%2)*29-20,y=r*64-20;const col=(c+r*3)%11===0?'#fffdf6':((c*7+r)%9===0?K:(r>9?'#2a2a2a':OR));g+=`<path d="M${x},${y} q29,-14 58,0 l0,46 q-29,22 -58,0Z" fill="${col}" stroke="${K}" stroke-width="3" opacity="${col===OR?.85+.15*Math.sin(t*2+c+r):1}"/>`}return g}
// ================= sahneler =================
function sIntro(t){let g=meadow(t);g+=milkweed(260,640,1,t)+flower(1040,560,1,'#f4a6c6',t);const q=ph(t,0,E(1)+.6);g+=bfly(lerp(420,700,q),lerp(420,360,q),1.15,t,{rot:8});
 g+=big('KELEBEK',640,170,104,t,W(1,'kelebek'),'#ffd34d');return g}
function sEgg(t){const n=at(t);let g='';
 if(n<=2){const C=[[ST[2],640,360,1],[W(2,'yumurtanın')-.6,700,360,2.2],[E(2)+.6,700,360,2.2]];g+=cam(C,t,meadow(t)+leaf(480,380,1.4,0)+megg(700,400,.5));
  g+=card('HİÇ KELEBEĞE BENZEMİYORSUN',640,110,40,t,W(2,'benzemiyorsun'),{until:W(2,'toplu')});if(t>W(2,'toplu'))g+=card('TOPLU İĞNE BAŞI KADAR!',640,110,44,t,W(2,'toplu'),{bg:'#ffd34d'})}
 else if(n===3){g+=meadow(t);g+=milkweed(560,690,1.5,t);g+=bfly(820,300,.8,t,{sp:6});if(t>W(3,'altına'))g+=megg(600,476,.35);
  g+=card('ANNEN: KRAL KELEBEĞİ',640,110,42,t,W(3,'kral'),{until:W(3,'ipek')});if(t>W(3,'ipek'))g+=card('İPEK OTU',640,110,48,t,W(3,'ipek'),{bg:'#bff0d8'})}
 else{const C=[[ST[4],640,360,1],[W(4,'Ayaklarıyla')-.3,640,420,1.9],[E(4)+.6,640,420,1.9]];g+=cam(C,t,meadow(t)+leaf(470,520,1.5,0)+bfly(640,430,1,t,{legs:1,still:1,fold:.9})+(t>W(4,'Ayaklarıyla')?spark(580,470,.7,t,W(4,'Ayaklarıyla'))+spark(700,470,.7,t,W(4,'Ayaklarıyla')+.2):''));
  g+=qmark(1080,300,.8,t,W(4,'nasıl'));g+=card('AYAKLARLA TAT ALMAK!',640,110,44,t,W(4,'Ayaklarıyla'),{bg:'#ffd34d'})}
 return g}
function sHatch(t){const n=at(t);let g='';
 if(n<=5){g+=bgFlat('#e8f8df','#d8f0cc',t);g+=leaf(300,520,2.6,0);const c=W(5,'çıkıyorsun'),q=ph(t,c,c+1);
  if(t<c+.2)g+=megg(640,440,2.2,{crack:ph(t,ST[5],c)});else{g+=megg(560,470,2.2,{half:1});g+=cat(lerp(600,760,q),470,.8,t,{happy:1})}
  g+=card('4 GÜN SONRA',640,110,46,t,ST[5]+.1,{until:W(5,'tırtıl')});if(t>W(5,'tırtıl'))g+=card('ARTIK BİR TIRTILSIN!',640,110,46,t,W(5,'tırtıl'),{bg:'#ffd34d',until:W(5,'Boyun')});if(t>W(5,'Boyun'))g+=card('SADECE 2 MİLİMETRE',640,110,44,t,W(5,'Boyun'),{bg:'#bff0d8'})}
 else if(n===6){g+=bgFlat('#e8f8df','#d8f0cc',t);g+=leaf(300,520,2.6,0);const p=ph(t,W(6,'yumurtanın'),E(6));g+=`<g opacity="${1-p}">${megg(560,470,2.2,{half:1})}</g>`;g+=cat(720,470,.9,t,{munch:1,still:1,flip:1});
  g+=qmark(640,260,.7,t,W(6,'İlk'));g+=card('İLK YEMEK: YUMURTA KABUĞU!',640,110,42,t,W(6,'kabuğu'),{bg:'#ffd34d'})}
 else{g+=bgFlat('#e8f8df','#e8f8df',t);const p=ph(t,ST[7],E(7)+.4);g+=leaf(380,420,2.4,0,{bite:p*.8,bg:'#e8f8df'});g+=cat(lerp(860,700,p),420,.9,t,{munch:1,still:1,flip:1});
  g+=card('YE!',380,110,44,t,W(7,'yiyorsun'),{bg:'#bff0d8'})+card('YE!',640,110,44,t,W(7,', yiyorsun')+.2,{bg:'#bff0d8'})+card('DURMADAN YE!',920,110,40,t,W(7,'durmadan'),{bg:'#ffd34d'})}
 return g}
function sPoison(t){const n=at(t);let g='';
 if(n<=8){g+=bgFlat('#efe6fb','#e2d6f6',t);g+=leaf(240,430,2.2,0);g+=poison(500,300,1.1);g+=cat(860,440,1.1,t,{munch:1,flip:1,still:1});if(t>W(8,'hiçbir'))g+=tick(860,260,1.2,t,W(8,'hiçbir'));
  g+=card('ACI BİR ZEHİR',640,110,46,t,W(8,'zehir'),{bg:'#d9c6f5',until:W(8,'Ama')});if(t>W(8,'Ama'))g+=card('SANA BİR ŞEY OLMAZ!',640,110,44,t,W(8,'Ama'),{bg:'#bff0d8'})}
 else if(n===9){g+=meadow(t);g+=leaf(300,520,1.8,0);const k=W(9,'acı');const q=ph(t,W(9,'kuş')-.8,k);g+=cat(560,520,.9,t,{still:1});
  g+=bird(lerp(1100,780,q),lerp(260,420,q),1.1,t,{flip:1,yuck:t>k});if(t>W(9,'birikiyor'))g+=`<g opacity="${.5+.3*Math.sin(t*5)}">${poison(560,410,.4)}</g>`;
  g+=card('ZEHİR VÜCUDUNDA BİRİKİR',640,110,42,t,W(9,'birikiyor'),{until:k});if(t>k)g+=card('KUŞA ACI GELİR!',640,110,46,t,k,{bg:'#d9c6f5'})}
 else{const C=[[ST[10],640,360,1],[W(10,'uyarı'),640,380,1.5],[E(10)+.6,640,380,1.5]];g+=cam(C,t,bgFlat('#fff6d6','#ffefbf',t)+cat(640,400,2,t,{still:1}));
  g+=card('SARI',300,620,40,t,W(10,'Sarı'),{bg:'#ffd34d'})+card('SİYAH',640,620,40,t,W(10,'siyah'),{bg:'#999'})+card('BEYAZ',980,620,40,t,W(10,'beyaz'));
  g+=card('"DİKKAT, BEN ACIYIM!"',640,110,46,t,W(10,'Dikkat'),{bg:'#ffb3b3'})}
 return g}
function sMolt(t){const n=at(t);let g='';
 if(n<=11){g+=meadow(t);const p=ph(t,ST[11],W(11,'sorun'));g+=leaf(160,560,1.6,0);g+=cat(640,470,lerp(.9,1.25,p),t,{tight:t>W(11,'derin')?1:0,fat:t>W(11,'derin')?3:0});
  g+=card('1 HAFTALIK',640,110,48,t,ST[11]+.1,{until:W(11,'derin')});if(t>W(11,'derin'))g+=card('DERİ BÜYÜMEZ!',640,110,48,t,W(11,'derin'),{bg:'#ffb3b3'})}
 else if(n===12){g+=meadow(t);const k=W(12,'yırtıp'),p=ph(t,k,k+2.2);g+=skin(lerp(560,300,p),500,1.4);g+=cat(lerp(600,760,p),480,1.3,t,{fast:p<1&&p>0});
  g+=card('ESKİ DERİYİ ÇIKAR',640,110,46,t,W(12,'yırtıp'),{until:W(12,'yepyeni')});if(t>W(12,'yepyeni'))g+=card('YEPYENİ, GENİŞ DERİ',640,110,46,t,W(12,'yepyeni'),{bg:'#bff0d8'})}
 else{g+=bgFlat('#e8f8df','#d8f0cc',t);for(let i=0;i<4;i++){const a=W(13,'dört')-.6+i*.35;if(t>a){g+=`<g transform="translate(${240+i*260},380) scale(${pop(t,a)})">${skin(-56,0,1)}</g>`;g+=big(String(i+1),240+i*260,300,70,t,a,'#ffd34d')}}
  g+=cat(640,600,.8,t,{});g+=card('4 KEZ DERİ DEĞİŞTİR',640,110,46,t,W(13,'dört'),{bg:'#ffd34d'})}
 return g}
function sGrow(t){const n=at(t);let g='';
 if(n<=14){g+=bgFlat('#e8f8df','#d8f0cc',t);g+=cat(640,400,2,t,{});g+=ruler(370,910,560,t,W(14,'beş'),'5 CM');
  g+=card('2 HAFTALIK',640,110,48,t,ST[14]+.1,{until:W(14,'iki bin')});if(t>W(14,'iki bin'))g+=card('2000 KAT DAHA AĞIR!',640,110,48,t,W(14,'iki bin'),{bg:'#ffd34d'})}
 else if(n===15){g+=bgFlat('#fff6d6','#ffefbf',t);g+=baby(220,440,1.1);g+=big('× 2000',470,450,70,t,W(15,'büyüseydi'),'#fff');if(t>W(15,'kamyon'))g+=`<g transform="translate(900,500) scale(${pop(t,W(15,'kamyon'))})">${truck(0,0,1.4)}</g>`;
  g+=card('BİR BEBEK BÖYLE BÜYÜSEYDİ…',640,110,40,t,ST[15]+.1,{until:W(15,'kamyon')});if(t>W(15,'kamyon'))g+=card('KAMYON KADAR AĞIR!',640,110,46,t,W(15,'kamyon'),{bg:'#ffb3b3'})}
 else{g+=meadow(t);g+=leaf(240,500,1.6,0);g+=cat(720,480,1.4,t,{still:1});g+=xmark(420,380,.7,t,W(16,'bırakıyorsun'));g+=card('YEMEK BİTTİ',640,110,46,t,W(16,'bırakıyorsun'),{until:W(16,'büyük')});if(t>W(16,'büyük'))g+=card('EN BÜYÜK DEĞİŞİM BAŞLIYOR!',640,110,42,t,W(16,'büyük'),{bg:'#ffd34d'})}
 return g}
function sPupa(t){const n=at(t);let g='';
 if(n<=17){g+=meadow(t,{h:560});g+=branch(200);const b=W(17,'tutunup');const q=ph(t,b-.4,b+.8);
  if(t<b-.4){g+=cat(640,160,1,t,{rot:180,flip:1,still:1})}else g+=`<g opacity="${q}">${cat(640,214,1,t,{J:1,still:1})}</g>`;
  g+=`<circle cx="640" cy="${210}" r="${8*pop(t,W(17,'düğme'))}" fill="#fffdf6" stroke="${K}" stroke-width="3"/>`;
  g+=card('İPEKTEN DÜĞME',640,620,44,t,W(17,'düğme'),{until:b});if(t>b)g+=card('BAŞ AŞAĞI SARK',640,620,44,t,b,{bg:'#bff0d8',until:W(17,'J')});if(t>W(17,'J'))g+=card('J HARFİ GİBİ!',640,620,48,t,W(17,'J'),{bg:'#ffd34d'})}
 else if(n===18){g+=meadow(t,{h:560});g+=branch(200);const sh=Math.sin(t*20)*3*(t>W(18,'yırtıyorsun')?1:0);g+=`<g transform="translate(${sh},0)">${cat(640,214,1,t,{J:1,still:1})}</g>`;if(t>W(18,'yırtıyorsun'))g+=`<path d="M630,230 L644,270 L632,300 L646,340" stroke="#6fcf6a" stroke-width="8" fill="none" stroke-dasharray="140" stroke-dashoffset="${140*(1-ph(t,W(18,'yırtıyorsun'),E(18)))}"/>`;
  g+=card('SON KEZ DERİNİ YIRT',640,620,44,t,W(18,'yırtıyorsun'),{until:W(18,'Ama')});if(t>W(18,'Ama'))g+=card('BU SEFER TIRTIL YOK!',640,620,44,t,W(18,'Ama'),{bg:'#ffb3b3'})}
 else{const C=[[ST[19],640,360,1],[W(19,'altın')-.2,640,330,1.8],[W(19,'krizalit')-.2,640,330,1.8],[E(19)+.6,640,360,1.2]];g+=cam(C,t,meadow(t,{h:560})+branch(200)+chrys(640,320,1.6,t));
  for(let i=0;i<3;i++)if(t>W(19,'altın'))g+=spark(560+i*80,280,.6,t,W(19,'altın')+i*.2);
  g+=card('YEŞİL, PARLAK KILIF',640,620,44,t,ST[19]+.1,{until:W(19,'krizalit')});if(t>W(19,'krizalit'))g+=card('KRİZALİT',640,620,54,t,W(19,'krizalit'),{bg:'#bff0d8'})}
 return g}
function cutaway(t,stage){// stage 0: çorba, 1: hücreler, 2: parçalar
 let g=`<g transform="translate(640,400) scale(3.2)"><path d="M0,-70 C40,-70 46,-10 40,30 C32,70 12,86 0,88 C-12,86 -32,70 -40,30 C-46,-10 -40,-70 0,-70Z" fill="#6fcf6a" stroke="${K}" stroke-width="3"/><path d="M0,-62 C32,-62 38,-10 33,28 C26,62 10,76 0,78 C-10,76 -26,62 -33,28 C-38,-10 -32,-62 0,-62Z" fill="#e9d27a" stroke="${K}" stroke-width="2"/>`;
 for(let i=0;i<14;i++){const a=i*2.4,r=8+(i*13)%26;const yy=Math.sin(a)*r*1.6+10+Math.sin(t*2+i)*3;g+=`<circle cx="${(Math.cos(a)*r).toFixed(1)}" cy="${yy.toFixed(1)}" r="${2+i%3}" fill="#f5e7a8" stroke="${K}" stroke-width=".8" opacity=".9"/>`}
 if(stage>=1){[[-14,-30],[14,-30],[-18,10],[18,10],[0,-48],[0,40]].forEach((p,i)=>{const s=.8+.3*Math.sin(t*4+i);g+=`<circle cx="${p[0]}" cy="${p[1]}" r="${5*s}" fill="#ffd34d" stroke="${K}" stroke-width="1.2"/><circle cx="${p[0]}" cy="${p[1]}" r="${9*s}" fill="none" stroke="#fff" stroke-width="1" opacity=".7"/>`})}
 return g+'</g>'}
function sInside(t){const n=at(t);let g='';
 if(n<=20){g+=meadow(t,{h:560});g+=branch(200);g+=chrys(640,320,1.6,t,{still:1});g+=qmark(900,300,.7,t,W(20,'hiçbir'));if(t>W(20,'inanılmaz'))g+=spark(560,230,.8,t,W(20,'inanılmaz'))+spark(730,420,.8,t,W(20,'inanılmaz')+.2);
  g+=card('HİÇBİR ŞEY OLMUYOR MU?',640,620,42,t,W(20,'hiçbir'),{until:W(20,'inanılmaz')});if(t>W(20,'inanılmaz'))g+=card('İÇERİDE İNANILMAZ BİR ŞEY!',640,620,40,t,W(20,'inanılmaz'),{bg:'#ffd34d'})}
 else if(n===21){g+=rays('#3a2f55','#463a66',t);g+=cutaway(t,0);g+=card('TIRTIL ERİYİP ÇORBA OLUR!',640,90,42,t,W(21,'çorbaya'),{bg:'#f5e7a8'})}
 else if(n===22){g+=rays('#3a2f55','#463a66',t);g+=cutaway(t,1);g+=card('SAKLI MİNİK HÜCRELER',640,90,42,t,W(22,'hücre'),{bg:'#ffd34d',until:W(22,'sıfırdan')});if(t>W(22,'sıfırdan'))g+=card('YENİ BİR BEDEN KURARLAR',640,90,42,t,W(22,'sıfırdan'),{bg:'#bff0d8'})}
 else{g+=rays('#3a2f55','#463a66',t);const p=ph(t,ST[23],E(23));g+=`<g opacity="${1-p*.7}">${cutaway(t,1)}</g>`;g+=`<g opacity="${p}">${bfly(640,400,1.4,t,{still:1,fold:p})}</g>`;
  g+=card('KANATLAR',230,200,38,t,W(23,'Kanatlar'),{bg:OR2})+card('6 BACAK',1050,200,38,t,W(23,'altı'))+card('KOCAMAN GÖZLER',230,600,36,t,W(23,'gözler'),{bg:'#bff0d8'})+card('YENİ BİR AĞIZ',1050,600,36,t,W(23,'ağız'),{bg:'#ffd34d'})}
 return g}
function sEmerge(t){const n=at(t);let g='';
 if(n<=24){g+=meadow(t,{h:560});g+=branch(200);const p=ph(t,W(24,'şeffaf')-.5,W(24,'turuncu'));g+=chrys(640,320,1.6,t,{clear:p,still:1});g+=clock(1060,280,.8,t,ST[24]+.2);
  g+=card('YAKLAŞIK 10 GÜN',640,620,44,t,ST[24]+.2,{until:W(24,'şeffaf')});if(t>W(24,'şeffaf'))g+=card('CAM GİBİ ŞEFFAF',640,620,44,t,W(24,'şeffaf'),{bg:'#dff4ff',until:W(24,'turuncu')});if(t>W(24,'turuncu'))g+=card('TURUNCU KANATLAR!',640,620,44,t,W(24,'turuncu'),{bg:OR2})}
 else if(n===25){g+=meadow(t,{sky:'#ffe9c4',h:560});g+=branch(200);const c=W(25,'çatlıyor'),o=W(25,'dışarı'),k=W(25,'kelebeksin');
  if(t<o)g+=chrys(640,320,1.6,t,{clear:1,crack:ph(t,c,o),still:1});else{g+=`<g opacity=".8">${chrys(640,300,1.6,t,{clear:.2,still:1})}</g>`;g+=bfly(640,lerp(300,380,ph(t,o,o+1)),.8,t,{still:1,cr:.9,fold:.6})}
  if(t>k)g+=big('ARTIK BİR KELEBEKSİN!',640,640,66,t,k,'#ffd34d');else g+=card('KILIF ÇATLIYOR',640,620,44,t,c)}
 else if(n===26){g+=meadow(t,{h:560});g+=branch(200);g+=chrys(560,300,1.6,t,{clear:.2,still:1});g+=bfly(720,330,.95,t,{still:1,cr:.9,fold:.7});g+=xmark(1000,280,.7,t,W(26,'uçamazsın'));
  g+=card('BURUŞUK VE ISLAK',640,620,44,t,W(26,'buruşuk'),{until:W(26,'uçamazsın')});if(t>W(26,'uçamazsın'))g+=card('HENÜZ UÇAMAZSIN',640,620,44,t,W(26,'uçamazsın'),{bg:'#ffb3b3'})}
 else{g+=meadow(t,{h:560});g+=branch(200);const p=ph(t,ST[27]+.3,E(27));g+=bfly(720,330,lerp(.95,1.2,p),t,{still:1,cr:.9*(1-p),fold:lerp(.7,1,p)});
  for(let i=0;i<4;i++)g+=`<circle cx="${720+(i-1.5)*40}" cy="${lerp(360,280,((t*1.4+i/4)%1))}" r="7" fill="#9fd8ff" stroke="${K}" stroke-width="2" opacity="${p<.98?.9:0}"/>`;
  g+=card('SIVIYI POMPALA!',640,620,44,t,W(27,'pompalıyorsun'),{bg:'#9fd8ff',until:W(27,'açılıyor')});if(t>W(27,'açılıyor'))g+=card('KANATLAR AÇILIYOR',640,620,44,t,W(27,'açılıyor'),{bg:OR2})}
 return g}
function sAdult(t){const n=at(t);let g='';
 if(n<=28){const C=[[ST[28],640,360,1],[W(28,'iki')-.3,640,330,2],[E(28)+.6,640,330,2]];const z=W(28,'birleştirip');const p=ph(t,z,z+1);
  let inner=meadow(t,{h:560})+bfly(640,420,1.2,t,{still:1});
  inner+=`<g transform="translate(640,370)"><path d="M-3,0 c${-14+p*11},-20 ${-16+p*13},-60 ${-3},-90" fill="none" stroke="${K}" stroke-width="5"/><path d="M3,0 c${14-p*11},-20 ${16-p*13},-60 3,-90" fill="none" stroke="${K}" stroke-width="5"/></g>`;
  g+=cam(C,t,inner);g+=card('İKİ PARÇA',640,110,44,t,W(28,'iki'),{until:z});if(t>z)g+=card('BİRLEŞ: UZUN BİR PİPET!',640,110,44,t,z,{bg:'#ffd34d'})}
 else if(n===29){g+=meadow(t);const k=W(29,'havalanıyorsun'),q=ph(t,k-.3,E(29)+.6);
  g+=bfly(lerp(640,880,q),lerp(430,220,q),.9,t,{still:t<k,rot:lerp(0,20,q),sp:10});g+=card('KANATLARINI KURUT',640,620,44,t,ST[29]+.2,{until:k});if(t>k)g+=card('İLK UÇUŞ!',640,620,52,t,k,{bg:'#ffd34d'})}
 else{g+=meadow(t);g+=flower(640,420,2,'#f4a6c6',0);g+=bfly(640,300,.9,t,{rot:180,prob:1,still:1,fold:.9});
  g+=card('YAPRAK YOK',640,110,44,t,W(30,'yaprak'),{until:W(30,'nektarı')});if(t>W(30,'nektarı'))g+=card('TATLI NEKTAR!',640,110,48,t,W(30,'nektarı'),{bg:'#ffd34d'})}
 return g}
function sWings(t){const n=at(t);let g='';
 if(n<=31){const z=W(31,'pulla');const sc=t>z;if(!sc){g+=meadow(t);g+=bfly(640,400,1.3,t,{still:1})}else g+=scales(t);
  g+=card('BİNLERCE MİNİCİK PUL',640,110,44,t,z,{bg:'#ffd34d',until:W(31,'toz')});if(t>W(31,'toz'))g+=card('TOZ GİBİ PULLAR',640,110,44,t,W(31,'toz'),{bg:'#fffdf6'})}
 else if(n===32){g+=meadow(t);g+=bfly(560,400,1,t,{sp:7});g+=hand(940,520,1.1);g+=xmark(940,440,1,t,W(32,'dokunmamak'));g+=card('DOKUNMA!',640,110,52,t,W(32,'dokunmamak'),{bg:'#ffb3b3',until:W(32,'Çok')});if(t>W(32,'Çok'))g+=card('PULLAR UÇMAYA YARDIM EDER',640,110,40,t,W(32,'Çok'),{bg:'#bff0d8'})}
 else if(n===33){g+=bgFlat('#fff3dc','#ffe9c4',t);g+=bfly(640,360,1.6,t,{still:1});g+=ruler(390,890,620,t,W(33,'on'),'10 CM');
  g+=card('TURUNCU',300,110,40,t,W(33,'Turuncu'),{bg:OR2})+card('SİYAH ÇİZGİLİ',640,110,40,t,W(33,'siyah'),{bg:'#999'})+card('BEYAZ BENEKLİ',980,110,40,t,W(33,'beyaz'))}
 else if(n===34){g+=meadow(t);g+=bfly(420,380,1,t,{sp:7});const q=ph(t,ST[34],W(34,'Beni'));g+=bird(lerp(1100,900,q),360,1.1,t,{flip:1,yuck:t>W(34,'Beni')});
  g+=card('"BENİ YEME, BEN ACIYIM!"',640,110,44,t,W(34,'Beni'),{bg:'#ffb3b3'})}
 else{const C=[[ST[35],640,360,1],[W(35,'ön')-.2,640,330,1.9],[E(35)+.6,640,330,1.9]];g+=cam(C,t,bgFlat('#e8f8df','#d8f0cc',t)+bfly(640,400,1.4,t,{still:1,legs:t>W(35,'ön')?2:1,fold:.35}));
  g+=card('6 BACAK',640,110,48,t,W(35,'Altı'),{until:W(35,'ön')});if(t>W(35,'ön'))g+=card('ÖN İKİSİ ÇOK KÜÇÜK',640,110,44,t,W(35,'ön'),{bg:'#ffb3b3',until:W(35,'dört')});if(t>W(35,'dört'))g+=card('4 BACAKLI GİBİ!',640,110,46,t,W(35,'dört'),{bg:'#ffd34d'})}
 return g}
function sMigr(t){const n=at(t);let g='';
 if(n<=36){const s=W(36,'güneşe');g+=meadow(t,{sky:'#ffe2b8',sx:200,sy:150});g+=flower(820,500,1.4,'#f4a6c6',0);g+=bfly(820,430,1,t,{still:1,fold:t>s?1:.3});g+=thermo(1110,440,.9,ph(t,s,s+2)*.8+.1);
  if(t>s)for(let i=0;i<4;i++)g+=`<path d="M${280+i*40},${200+i*30} L${700-i*10},${380+i*10}" stroke="#ffd34d" stroke-width="6" opacity="${.5+.3*Math.sin(t*4+i)}" stroke-linecap="round"/>`;
  g+=card('GÜNEŞTE ISIN',640,110,46,t,s,{bg:'#ffd34d',until:W(36,'soğuksa')});if(t>W(36,'soğuksa'))g+=card('SOĞUKTA UÇAMAZSIN',640,110,44,t,W(36,'soğuksa'),{bg:'#bfe6ff'})}
 else if(n===37){g+=meadow(t);const k=W(37,'Ama');for(let i=0;i<3;i++)g+=bfly(200+i*150,320+i%2*90,.45,t,{ph:i,op:t>k?.45:1});if(t>k)g+=bfly(900,380,.9,t,{sp:6});
  g+=card('YAZ KELEBEKLERİ: BİRKAÇ HAFTA',640,110,38,t,W(37,'birkaç'),{until:W(37,'farklı')});if(t>W(37,'farklı'))g+=card('SEN FARKLISIN!',640,110,48,t,W(37,'farklı'),{bg:'#ffd34d'})}
 else if(n===38){g+=meadow(t,{sky:'#f5d6a8',g1:'#c9b66a',g2:'#b5a256'});for(let i=0;i<10;i++){const q=((t*.25+i/10)%1);g+=`<g transform="translate(${(i*137+q*200)%1280},${lerp(-40,720,q)}) rotate(${t*90+i*40})"><path d="M0,0 C10,-14 30,-14 40,0 C30,14 10,14 0,0Z" fill="${i%2?'#e07a2e':'#d9a83a'}" stroke="${K}" stroke-width="3"/></g>`}
  g+=bfly(640,400,1,t,{});if(t>W(38,'Güneye'))g+=arrow(800,300,800,600,'#ffd34d');g+=card('GÜNLER KISALIYOR',640,110,44,t,W(38,'kısalıyor'),{until:W(38,'Güneye')});if(t>W(38,'Güneye'))g+=card('GÜNEYE GİT!',640,110,52,t,W(38,'Güneye'),{bg:'#ffd34d'})}
 else if(n===39){g+=mapNA(t);g+=route(ph(t,W(39,'yolculuğa'),E(39)+1)*.25);const [x,y]=routePt(ph(t,W(39,'yolculuğa'),E(39)+1)*.25);g+=bfly(x,y-10,.35,t,{rot:170});
  g+=card('1 AYLIK',640,640,46,t,ST[39]+.1,{until:W(39,'binlerce')});if(t>W(39,'binlerce'))g+=card('BİNLERCE KİLOMETRE!',640,640,44,t,W(39,'binlerce'),{bg:'#ffd34d'})}
 else if(n===40){g+=meadow(t,{sx:640,sy:120});g+=bfly(380,420,.9,t,{rot:150});g+=compass(640,400,1,t);if(t>W(40,'manyetik'))g+=`<g transform="scale(${pop(t,W(40,'manyetik'))})" transform-origin="980 420">${magnet(980,420,1)}</g>`;
  g+=card('GÜNEŞLE YÖN BUL',640,620,44,t,W(40,'güneşe'),{bg:'#ffd34d',until:W(40,'manyetik')});if(t>W(40,'manyetik'))g+=card('MANYETİK ALAN DA OLABİLİR',640,620,40,t,W(40,'manyetik'),{bg:'#ffb3b3'})}
 else if(n===41){g+=meadow(t,{h:600});g+=wind(t,160);g+=bfly(lerp(300,700,ph(t,ST[41],E(41))),300,.8,t,{still:1,fold:.95,rot:100});if(t>W(41,'nektar')){g+=flower(1000,560,1,'#ffd34d',t);g+=spark(1000,520,.8,t,W(41,'nektar'))}
  g+=card('RÜZGÂRDA SÜZÜL',640,110,44,t,W(41,'süzülüyor'),{until:W(41,'nektar')});if(t>W(41,'nektar'))g+=card('NEKTARLA GÜÇ TOPLA',640,110,44,t,W(41,'nektar'),{bg:'#ffd34d'})}
 else{g+=mapNA(t);const p=ph(t,ST[42],W(42,'dört')+1.2);g+=route(p);const [x,y]=routePt(p);g+=bfly(x,y-10,.35,t,{rot:170});
  g+=card('4000 KM\'DEN FAZLA!',640,640,46,t,W(42,'dört'),{bg:'#ffd34d'})}
 return g}
function sMexico(t){const n=at(t);let g='';
 if(n<=43){g+=forest(t);g+=bfly(lerp(200,640,ph(t,ST[43],E(43))),300,.6,t,{rot:110});g+=card('3 AYLIK',640,110,48,t,ST[43]+.1,{until:W(43,'Meksika')});if(t>W(43,'Meksika'))g+=card('MEKSİKA DAĞLARI',640,110,44,t,W(43,'Meksika'),{bg:'#bff0d8',until:W(43,'köknar')});if(t>W(43,'köknar'))g+=card('KÖKNAR ORMANLARI',640,110,44,t,W(43,'köknar'),{bg:'#bff0d8'})}
 else if(n===44){g+=forest(t);g+=bfly(640,330,.8,t,{});g+=qmark(400,330,.6,t,W(44,'hiç'));if(t>W(44,'Annen')){g+=bfly(980,240,.45,t,{op:.5,ph:1})+xmark(980,240,.6,t,W(44,'Annen'))}if(t>W(44,'ninen'))g+=bfly(1140,360,.4,t,{op:.5,ph:2})+xmark(1140,360,.55,t,W(44,'ninen'));
  g+=card('HİÇ GELMEDİN',640,620,44,t,W(44,'hiç'),{until:W(44,'yolu')});if(t>W(44,'yolu'))g+=card('AMA YOLU BULDUN!',640,620,48,t,W(44,'yolu'),{bg:'#ffd34d'})}
 else if(n===45){const p=ph(t,ST[45],W(45,'kaplanmış')+.5);g+=forest(t,{orange:p});for(let i=0;i<8;i++)g+=bfly(((i*173+t*40)%1400)-60,120+(i*61)%240,.22,t,{ph:i});
  g+=card('MİLYONLARCA KELEBEK!',640,110,46,t,W(45,'milyonlarca'),{bg:'#ffd34d'})}
 else{const C=[[ST[46],640,360,1],[W(46,'sokulup')+.2,640,440,2.1],[E(46)+.6,640,440,2.1]];g+=cam(C,t,forest(t,{orange:1,sky:'#dbe7ef'}));
  g+=card('BİRBİRİNİZE SOKULUN',640,110,44,t,W(46,'sokulup'),{until:W(46,'serin')});if(t>W(46,'serin'))g+=card('SERİN AMA ÇOK SOĞUK DEĞİL',640,110,40,t,W(46,'serin'),{bg:'#bfe6ff'})}
 return g}
function sSpring(t){const n=at(t);let g='';
 if(n<=47){g+=mapNA(t);const p=ph(t,W(47,'kuzeye'),E(47)+.5);const [x,y]=routePt(1-p*.35);g+=route(1);g+=bfly(x,y-10,.35,t,{rot:-10});if(t>W(47,'kuzeye'))g+=arrow(560,520,620,380,'#5cb85c');
  g+=card('6 AYLIK',640,650,46,t,ST[47]+.1,{until:W(47,'Bahar')});if(t>W(47,'Bahar'))g+=card('BAHAR! KUZEYE UÇ',640,650,44,t,W(47,'Bahar'),{bg:'#bff0d8'})}
 else if(n===48){g+=meadow(t,{g1:'#b6e68a'});g+=milkweed(560,690,1.5,t);g+=bfly(780,330,.8,t,{sp:6});for(let i=0;i<3;i++){const a=W(48,'yumurtalarını')+i*.5;if(t>a)g+=`<g transform="scale(1)">${megg(500+i*90,[460,370,540][i],.35)}</g>`}
  g+=card('YUMURTALARINI BIRAK',640,110,44,t,W(48,'yumurtalarını'),{bg:'#fffdf6',until:W(48,'Tıpkı')});if(t>W(48,'Tıpkı'))g+=card('TIPKI ANNEN GİBİ',640,110,44,t,W(48,'Tıpkı'),{bg:'#ffd34d'})}
 else if(n===49){g+=meadow(t);g+=bfly(400,380,1.1,t,{sp:5});for(let i=0;i<2;i++)g+=bfly(860+i*160,380,.5,t,{ph:i,op:.5});g+=card('8-9 AY YAŞADIN!',640,110,48,t,W(49,'sekiz'),{bg:'#ffd34d',until:W(49,'Yazın')});if(t>W(49,'Yazın'))g+=card('YAZ KELEBEKLERİ: BİRKAÇ HAFTA',640,110,38,t,W(49,'Yazın'),{bg:'#fffdf6'})}
 else{g+=mapNA(t);const P=[[612,540],[650,430],[700,330],[750,200]];P.forEach((p,i)=>{const a=ST[50]+.3+i*1.1;if(t>a)g+=`<g transform="translate(${p[0]},${p[1]}) scale(${pop(t,a)})">${bfly(0,0,.3,t,{ph:i})}</g>`;if(i&&t>a)g+=arrow(P[i-1][0]+10,P[i-1][1]-30,p[0]-10,p[1]+30,'#5cb85c')});
  if(t>W(50,'torunlar'))g+=route(ph(t,W(50,'torunlar'),E(50)),'#ffd34d');
  g+=card('YAVRULAR KUZEYE DEVAM EDER',640,650,38,t,W(50,'yavruların'),{until:W(50,'torunlar')});if(t>W(50,'torunlar'))g+=card('TORUNLAR YİNE MEKSİKA\'YA!',640,650,40,t,W(50,'torunlar'),{bg:'#ffd34d'})}
 return g}
function sDanger(t){const n=at(t);let g='';
 if(n<=51){g+=meadow(t,{sky:'#d6dde3',sun:0});const p=ph(t,W(51,'azalıyor')-.5,W(51,'azalıyor')+1.5);for(let i=0;i<6;i++)g+=`<g opacity="${i<6-p*5?1:.15}">${milkweed(120+i*90,700,.8,t,{flower:1})}</g>`;
  if(t>W(51,'tarım'))g+=sprayer(860,560,1,t);
  g+=card('İPEK OTU AZALIYOR',640,110,44,t,W(51,'azalıyor'),{bg:'#ffb3b3',until:W(51,'tarım')});if(t>W(51,'tarım'))g+=card('TARIM İLAÇLARI',640,110,46,t,W(51,'tarım'),{bg:'#ffb3b3'})}
 else if(n===52){g+=forest(t,{sky:'#d6dde3'});g+=`<rect y="560" width="1280" height="160" fill="#8a7a5a"/>`;for(let i=0;i<6;i++)g+=stump(120+i*210,690,1.2);
  g+=card('ORMANLAR KORUNMALI',640,110,44,t,W(52,'ormanlar'),{bg:'#ffb3b3',until:W(52,'azalıyor')});if(t>W(52,'azalıyor'))g+=card('SAYILARI AZALIYOR',640,110,46,t,W(52,'azalıyor'),{bg:'#ffb3b3'})}
 else{g+=turkey(t);const C=['#ffd34d','#7fd6ff','#f4a6c6','#fffdf6','#b6e68a','#c9a2f2'];for(let i=0;i<6;i++){const a=W(53,'yüzlerce')+i*.25;if(t>a)g+=`<g transform="translate(${260+i*150},${370+(i%2?40:-40)}) scale(${pop(t,a)})">${bfly(0,0,.28,t,{col:C[i],ph:i})}</g>`}
  g+=card('KRAL KELEBEĞİ BURADA YOK',640,110,40,t,W(53,'Kral'),{until:W(53,'yüzlerce')});if(t>W(53,'yüzlerce'))g+=card('YÜZLERCE KELEBEK TÜRÜ!',640,110,44,t,W(53,'yüzlerce'),{bg:'#ffd34d'});g+=card('TÜRKİYE',640,600,40,t,W(53,'ülkemizde'),{bg:'#fffdf6'})}
 return g}
const REC=[[sHatch,()=>W(5,'Boyun')+.5,55,'yumurtadan'],[sHatch,()=>E(7),55,'tırtıl'],[sPupa,()=>W(19,'krizalit')+1,55,'krizalitin'],[sAdult,()=>E(29),56,'kanatlandın'],[sMigr,()=>E(42),56,'güneşle'],[sMexico,()=>W(45,'kaplanmış')+1,56,'ormanı']];
function sRecap(t){let g=bgFlat('#fff3dc','#ffe9c4',t);const sc=t<ST[56]-.3?55:56;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const n=arr.length,gap=400,ww=gap-40,hh=ww*9/16,x=(1280-n*gap)/2+i*gap+20,y=250;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[54]);g+=bfly(640,620,.4,t,{});return g}
function sProtect(t){const n=at(t);let g='';
 if(n<=57){g+=meadow(t);g+=milkweed(320,660,.9,t)+milkweed(470,660,.75,t);g+=person(700,640,1.2,'#5cb85c');g+=bfly(980,300,.6,t,{});g+=heart(560,220,1,t,W(57,'korumak'));
  g+=card('İPEK OTU EKİLİYOR',640,110,44,t,W(57,'ipek'),{bg:'#bff0d8',until:W(57,'ormanları')});if(t>W(57,'ormanları'))g+=card('ORMANLAR KORUNUYOR',640,110,44,t,W(57,'ormanları'),{bg:'#bff0d8'})}
 else{const d=W(58,'dokunmadan');g+=meadow(t);g+=`<rect x="700" y="420" width="560" height="30" fill="#c9a26b" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<3;i++){g+=flower(780+i*170,300,.8,['#f4a6c6','#ffd34d','#c9a2f2'][i],t);g+=`<path d="M${740+i*170},350 L${820+i*170},350 L${806+i*170},420 L${754+i*170},420Z" fill="#e07a4e" stroke="${K}" stroke-width="5"/>`}
  g+=bfly(950,230,.55,t,{});g+=person(300,660,1.2,'#e04f5f');if(t>d)g+=tick(300,330,1,t,d);
  g+=card('ÇİÇEK EK',640,110,48,t,W(58,'çiçek'),{bg:'#bff0d8',until:d});if(t>d)g+=card('DOKUNMADAN, UZAKTAN İZLE',640,110,40,t,d,{bg:'#ffd34d'})}
 return g}
function sFinal(t){const C=[[ST[59],640,380,1],[E(59),640,360,1.06],[TOT,640,350,1.12]];const k=W(59,'Şimdi');const p=ph(t,k-.3,k+.9);
 let inner=`<rect x="-600" y="-600" width="2480" height="1920" fill="#bfe8ff"/>`+meadow(t);
 inner+=`<g opacity="${1-p}">${cat(640,460,1.4,t,{happy:1})}</g><g opacity="${p}">${bfly(640,lerp(460,380,p),1.2,t,{})}</g>`;
 let g=cam(C,t,inner);
 if(t<ST[60])g+=card('KÜÇÜCÜK TIRTIL',640,110,44,t,ST[59]+.1,{until:k});if(t>k&&t<ST[60])g+=card('KITALARI AŞAN KANATLAR!',640,110,44,t,k,{bg:OR2});
 g+=card('SEN BİR KELEBEKSİN!',640,110,52,t,W(60,'Çünkü'),{bg:'#ffd34d'});return g}
function kartResmi(){const t=3;return `${meadow(t)}${milkweed(230,660,1,t)}${flower(1060,560,1,'#f4a6c6',t)}${bfly(640,420,1.3,t,{still:1})}${big('SEN BİR KELEBEKSİN!',640,140,72,t,0,'#ffd34d')}`}
function LBL(t){const L=[2,5,8,11,14,17,20,24,28,31,36,43,47,51];if(t<B(2))return 'GİRİŞ';if(t>=B(59))return 'FİNAL';let k=0;for(let i=0;i<L.length;i++)if(t>=B(L[i]))k=i+1;return 'SEVİYE '+k}
// ================= kurgu =================
const SH=[[0,sIntro],[B(2),sEgg,'fade'],[B(5),sHatch,'iris'],[B(8),sPoison,'fade'],[B(11),sMolt,'push'],[B(14),sGrow,'fade'],[B(17),sPupa,'iris'],[B(20),sInside,'zoom'],[B(24),sEmerge,'fade'],[B(28),sAdult,'push'],[B(31),sWings,'fade'],[B(36),sMigr,'iris'],[B(43),sMexico,'fade'],[B(47),sSpring,'push'],[B(51),sDanger,'fade'],[B(54),sRecap,'iris'],[B(57),sProtect,'fade'],[B(59),sFinal,'fade']];
