// ================= su ayısı (tardigrad) =================
const at=t=>{let i=1;while(i<DUR.length&&t>=ST[i+1]-.3)i++;return i};
const f1=v=>(+v).toFixed(1);
const YL='#ffd34d',RD='#ffb3b3',GR='#bff0d8',BL='#cfe9ff';
const TC='#e8b48a',TCD='#c98f66',TUN='#b8875a';
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function person(x,y,s,c='#5aa5c9',o={}){const arm=o.point?`<path d="M30,-160 L90,-150" stroke="${K}" stroke-width="16" stroke-linecap="round"/>`:'';
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="${o.hair||'#5a3a22'}"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/>${arm}</g>`}
function popIn(x,y,t,a,inner){const p=pop(t,a,.4);if(p<=0)return '';return `<g transform="translate(${x},${y}) scale(${f1(p)}) translate(${-x},${-y})">${inner}</g>`}

// ---- su ayısı (yandan, sağa bakar). origin: ayak altı (yer).
// o: walk, sp, ph, tun(0..1), col, flip, op, baby, eyes(bool), mouth(0..1 stilet), molt(0..1), hot, sad, happy, rot
function tard(x,y,s,t,o={}){const tn=o.tun||0,c=o.col?o.col:lc(o.baby?'#f0c8a0':TC,TUN,tn),cd=lc(c,'#000000',.22);
 const bob=o.walk?Math.abs(Math.sin(t*(o.sp||4)+(o.ph||0)))*6:0;let g='';
 const LX=[-108,-40,28,92];
 const leg=(lx,i,far)=>{if(tn>.6)return '';const ph=o.walk?Math.sin(t*(o.sp||4)+(o.ph||0)+i*1.3+(far?Math.PI:0)):0;const sw=ph*14,ln=(1-tn/.6)*46;const col=far?cd:c;const bx=lx+(i===0?-10:0),ex=bx+sw+(i===0?-18:0);
  let q=`<path d="M${bx},-40 L${f1(ex)},${f1(-40+ln)}" stroke="${K}" stroke-width="44" stroke-linecap="round"/><path d="M${bx},-40 L${f1(ex)},${f1(-40+ln)}" stroke="${col}" stroke-width="33" stroke-linecap="round"/>`;
  if(ln>20)for(let k=-1;k<=1;k++)q+=`<path d="M${f1(ex+k*9)},${f1(-40+ln+12)} q${i===0?-6:6},10 ${i===0?-14:14},8" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>`;return q};
 LX.forEach((lx,i)=>g+=leg(lx+14,i,1));
 const rx=150*(1-tn*.35),ry=74*(1-tn*.2),cy=-84-bob+tn*20;
 if(o.molt>0){const m=o.molt;g+=`<g transform="translate(${f1(-m*260)},0)" opacity="${f1(1-m*.6)}"><ellipse cx="0" cy="-84" rx="160" ry="84" fill="#f6f0e0" fill-opacity=".55" stroke="#8a8070" stroke-width="5" stroke-dasharray="14 10"/></g>`}
 g+=`<ellipse cx="0" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${c}" stroke="${K}" stroke-width="${SW+1}"/>`;
 // segment kıvrımları
 [-80,-30,20,70].forEach(sx=>{const xx=sx*(1-tn*.35);g+=`<path d="M${f1(xx)},${f1(cy-ry+6)} q${f1(-12-tn*8)},${f1(ry)} 0,${f1(ry*2-12)}" stroke="${cd}" stroke-width="${4+tn*3}" fill="none" stroke-linecap="round"/>`});
 if(tn>.3)[-60,-10,40].forEach(sx=>g+=`<path d="M${sx-20},${f1(cy-20)} q20,-8 40,0" stroke="${cd}" stroke-width="4" fill="none" opacity="${f1(tn)}"/>`);
 g+=`<ellipse cx="-30" cy="${f1(cy-ry*.55)}" rx="${f1(rx*.45)}" ry="${f1(ry*.18)}" fill="#fff" opacity=".35"/>`;
 // iç: yeşil mide
 if(!tn&&o.belly)g+=`<ellipse cx="0" cy="${f1(cy+10)}" rx="60" ry="24" fill="#8acb5a" opacity=".6"/>`;
 LX.forEach((lx,i)=>g+=leg(lx,i,0));
 // kafa
 if(tn<.85){const hx=lerp(140,90,tn),hy=cy-6;
  g+=`<ellipse cx="${f1(hx)}" cy="${f1(hy)}" rx="${f1(58*(1-tn*.5))}" ry="${f1(54*(1-tn*.4))}" fill="${c}" stroke="${K}" stroke-width="${SW+1}"/>`;
  if(tn<.5){g+=`<ellipse cx="${f1(hx+52)}" cy="${f1(hy+10)}" rx="16" ry="14" fill="${c}" stroke="${K}" stroke-width="5"/><circle cx="${f1(hx+62)}" cy="${f1(hy+10)}" r="5" fill="${K}"/>`;
   if(o.mouth>0)g+=`<path d="M${f1(hx+62)},${f1(hy+6)} l${f1(40*o.mouth)},${f1(-6*o.mouth)} M${f1(hx+62)},${f1(hy+14)} l${f1(40*o.mouth)},${f1(6*o.mouth)}" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`;
   const ex=hx+18,ey=hy-14,blk=Math.sin(t*1.3+(o.ph||0))>.985||o.sleep;
   if(o.eyes===false){}else if(blk)g+=`<path d="M${f1(ex-12)},${f1(ey)} q12,8 24,0" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
   else g+=`<circle cx="${f1(ex)}" cy="${f1(ey)}" r="13" fill="#fff" stroke="${K}" stroke-width="4"/><circle cx="${f1(ex+3)}" cy="${f1(ey+1)}" r="7" fill="${K}"/><circle cx="${f1(ex+5)}" cy="${f1(ey-3)}" r="2.5" fill="#fff"/>`;
   if(o.happy)g+=`<path d="M${f1(hx+20)},${f1(hy+20)} q12,10 24,0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
   g+=`<ellipse cx="${f1(hx-6)}" cy="${f1(hy+18)}" rx="10" ry="6" fill="#ff9a9a" opacity=".6"/>`}}
 else g+=`<path d="M${f1(rx-30)},${f1(cy-10)} q10,10 0,20" stroke="${cd}" stroke-width="5" fill="none"/>`;
 if(o.sleep&&tn>.8)g+=`<path d="M-30,${f1(cy-4)} q12,8 24,0 M14,${f1(cy-4)} q12,8 24,0" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 if(o.hot)for(let i=0;i<3;i++){const q=((t*.8+i/3)%1);g+=`<path d="M${-40+i*40},${f1(cy-ry-10-q*60)} q-8,-12 0,-24" stroke="#5aa5e8" stroke-width="6" fill="none" opacity="${f1(1-q)}" stroke-linecap="round"/>`}
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})" opacity="${o.op??1}">${g}</g>`}

// ---- arka planlar
function mossPlant(x,y,s,t,i,dry){const sw=Math.sin(t*1.1+i)*6,c=dry?'#b8a650':'#5aa84a',cd=dry?'#8a7a30':'#3a8034';let g=`<path d="M0,0 Q${f1(sw)},-160 ${f1(sw*1.5)},-320" stroke="${K}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M0,0 Q${f1(sw)},-160 ${f1(sw*1.5)},-320" stroke="${cd}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
 for(let k=0;k<7;k++){const yy=-40-k*40,xx=sw*(k/7),L=(48-k*4)*(dry?.7:1),r=k%2?1:-1;g+=`<path d="M${f1(xx)},${yy} q${f1(r*L*.6)},-30 ${f1(r*L)},-8 q${f1(-r*L*.4)},18 ${f1(-r*L)},8Z" fill="${c}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`}
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function moss(t,o={}){const dry=o.dry||0;let g=`<rect width="1280" height="720" fill="${dry?'#f4e2a8':o.night?'#2a4a3a':'#cdeec0'}"/>`;
 if(o.sun)g+=`<circle cx="1100" cy="110" r="${f1(70+Math.sin(t*3)*4)}" fill="#ffd34d" stroke="${K}" stroke-width="5"/>`+[...Array(10)].map((_,i)=>`<path d="M${f1(1100+Math.cos(i*.63+t*.3)*90)},${f1(110+Math.sin(i*.63+t*.3)*90)} L${f1(1100+Math.cos(i*.63+t*.3)*125)},${f1(110+Math.sin(i*.63+t*.3)*125)}" stroke="#ffb84d" stroke-width="8" stroke-linecap="round"/>`).join('');
 [[60,1.1],[230,.8],[380,1.2],[1000,1],[1150,1.25],[1250,.9]].forEach(([x,s],i)=>g+=mossPlant(x,700,s,t,i,dry));
 g+=`<path d="M0,620 Q320,600 640,620 T1280,615 V720 H0Z" fill="${dry?'#a8904a':'#4a8a3a'}" stroke="${K}" stroke-width="5"/>`;
 if(o.water!==0&&!dry)for(let i=0;i<5;i++){const q=((t*.2+i/5)%1);g+=`<circle cx="${f1(140+i*250+Math.sin(t+i)*10)}" cy="${f1(620-q*560)}" r="${6+i%3*4}" fill="#fff" fill-opacity=".3" stroke="#fff" stroke-width="3" opacity=".6"/>`}
 if(o.rain)for(let i=0;i<28;i++){const q=((t*1.4+i*.37)%1);const x=(i*137)%1280;g+=`<path d="M${x},${f1(q*760-40)} l-6,30" stroke="#4a8ad8" stroke-width="6" stroke-linecap="round" opacity=".8"/>`}
 return g}
function space(t){let g=`<rect width="1280" height="720" fill="#0d1430"/>`+stars(t,50);g+=`<circle cx="160" cy="640" r="260" fill="#4a8ad8" stroke="${K}" stroke-width="6"/><path d="M40,520 q80,-40 140,10 q40,40 120,0" fill="#5cb85c" stroke="${K}" stroke-width="4"/>`;return g}
function ice(t){let g=`<rect width="1280" height="720" fill="#dff2ff"/>`;for(let i=0;i<18;i++){const q=((t*.15+i/18)%1);g+=`<text x="${(i*211)%1280}" y="${f1(q*760)}" font-size="30" fill="#fff" stroke="#9ac8e8" stroke-width="2">❄</text>`}
 g+=`<path d="M0,560 L160,420 L300,520 L460,380 L620,540 L800,400 L960,520 L1120,420 L1280,540 V720 H0Z" fill="#fff" stroke="${K}" stroke-width="5"/><path d="M0,620 Q640,590 1280,620 V720 H0Z" fill="#cfe9ff" stroke="${K}" stroke-width="5"/>`;return g}
// ---- nesneler
function cellG(x,y,r,o={}){let g=`<circle cx="${x}" cy="${y}" r="${r}" fill="${o.c||'#9be06a'}" stroke="${K}" stroke-width="5"/>`;if(!o.empty)for(let i=0;i<6;i++)g+=`<circle cx="${f1(x+Math.cos(i*1.1)*r*.5)}" cy="${f1(y+Math.sin(i*1.1)*r*.5)}" r="${f1(r*.12)}" fill="#3a9a3a"/>`;return g}
function sack(x,y,s,n,t){let g=`<ellipse cx="0" cy="-70" rx="150" ry="74" fill="#f6f0e0" fill-opacity=".7" stroke="#8a8070" stroke-width="5" stroke-dasharray="14 9"/>`;
 for(let i=0;i<n;i++)g+=`<ellipse cx="${-90+i*45}" cy="${-70+(i%2)*20-10}" rx="20" ry="22" fill="#fff6d8" stroke="${K}" stroke-width="4"/>`;
 [-100,-35,30,95].forEach(lx=>g+=`<path d="M${lx},-14 v20" stroke="#8a8070" stroke-width="18" stroke-linecap="round" opacity=".5"/>`);return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function scope(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-20" width="180" height="20" rx="8" fill="#6a6a7a" stroke="${K}" stroke-width="5"/><path d="M20,-20 Q60,-120 20,-200" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M20,-20 Q60,-120 20,-200" fill="none" stroke="#8a8a9a" stroke-width="20" stroke-linecap="round"/><rect x="-60" y="-110" width="100" height="14" rx="6" fill="#b0b0c0" stroke="${K}" stroke-width="4"/><g transform="rotate(-25 0 -200)"><rect x="-22" y="-300" width="44" height="140" rx="10" fill="#c8a050" stroke="${K}" stroke-width="5"/><rect x="-14" y="-160" width="28" height="40" rx="6" fill="#6a6a7a" stroke="${K}" stroke-width="4"/></g></g>`}
function worm(x,y,s,t,c='#f0d0d8'){const w=Math.sin(t*5)*16;return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><path d="M-90,0 Q-45,${f1(-w)} 0,0 T90,0" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M-90,0 Q-45,${f1(-w)} 0,0 T90,0" fill="none" stroke="${c}" stroke-width="20" stroke-linecap="round"/><circle cx="86" cy="-4" r="3.5" fill="${K}"/></g>`}
function rotifer(x,y,s,t){const r=t*200;return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><path d="M-20,60 Q-30,0 -26,-30 L26,-30 Q30,0 20,60 Q0,80 -20,60Z" fill="#cfe9ff" stroke="${K}" stroke-width="5"/>${[-14,14].map(cx=>`<circle cx="${cx}" cy="-40" r="16" fill="none" stroke="${K}" stroke-width="4" stroke-dasharray="5 5" transform="rotate(${f1(r)} ${cx} -40)"/>`).join('')}<circle cx="-8" cy="-14" r="3" fill="${K}"/><circle cx="8" cy="-14" r="3" fill="${K}"/></g>`}
function mite(x,y,s,t){const w=Math.sin(t*10)*6;let g='';for(let i=0;i<4;i++){const a=-50+i*34;g+=`<path d="M${a},0 l${f1(-14+w)},36 M${a},0 l${f1(14-w)},-36" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`}
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})">${g}<ellipse cx="-10" cy="0" rx="70" ry="44" fill="#e04f5f" stroke="${K}" stroke-width="5"/><circle cx="66" cy="0" r="22" fill="#e04f5f" stroke="${K}" stroke-width="5"/><circle cx="74" cy="-8" r="5" fill="#fff"/><circle cx="76" cy="-8" r="2.5" fill="${K}"/></g>`}
function thermo(x,y,p,col){const c=col||(p>.5?'#e04f5f':'#5aa5e8');return `<g transform="translate(${x},${y})"><rect x="-22" y="-170" width="44" height="240" rx="22" fill="#fffdf6" stroke="${K}" stroke-width="5"/><circle cy="90" r="40" fill="${c}" stroke="${K}" stroke-width="5"/><rect x="-11" y="${f1(70-220*p)}" width="22" height="${f1(220*p+10)}" fill="${c}"/></g>`}
function weight(x,y,s,txt){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-70,0 L-50,-90 L50,-90 L70,0Z" fill="#5a5a6a" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-20,-90 q20,-40 40,0" fill="none" stroke="${K}" stroke-width="10"/><text y="-30" text-anchor="middle" font-size="36" fill="#fff">${txt}</text></g>`}
function capsule(x,y,s,t){return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s}) rotate(${f1(Math.sin(t)*6)})"><rect x="-120" y="-20" width="80" height="40" fill="#4a6ad8" stroke="${K}" stroke-width="5"/><rect x="40" y="-20" width="80" height="40" fill="#4a6ad8" stroke="${K}" stroke-width="5"/><path d="M-110,-10 h60 M50,-10 h60 M-110,6 h60 M50,6 h60" stroke="#9ac8ff" stroke-width="4"/><circle r="56" fill="#d8d8e0" stroke="${K}" stroke-width="6"/><circle r="30" fill="#8a8a9a" stroke="${K}" stroke-width="4"/></g>`}
function amber(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-170,0 Q-200,-160 -60,-200 Q120,-230 180,-100 Q210,20 60,60 Q-120,90 -170,0Z" fill="#f0a830" fill-opacity=".85" stroke="${K}" stroke-width="7"/><ellipse cx="-80" cy="-140" rx="40" ry="16" fill="#fff" opacity=".5"/></g>`}
function dino(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200,-60 Q-100,-140 0,-120 Q60,-110 100,-200 Q110,-250 150,-250 Q180,-246 170,-220 Q130,-200 120,-110 Q110,-40 60,-40 L60,0 L30,0 L30,-36 L-40,-36 L-40,0 L-70,0 L-70,-40 Q-140,-40 -200,-60Z" fill="#8a7ab0" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><circle cx="156" cy="-236" r="5" fill="${K}"/></g>`}
function bearSil(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})" opacity=".9"><ellipse cx="0" cy="-90" rx="130" ry="70" fill="#8a5a3a" stroke="${K}" stroke-width="6"/><circle cx="120" cy="-130" r="50" fill="#8a5a3a" stroke="${K}" stroke-width="6"/><circle cx="100" cy="-176" r="16" fill="#8a5a3a" stroke="${K}" stroke-width="5"/><circle cx="140" cy="-176" r="16" fill="#8a5a3a" stroke="${K}" stroke-width="5"/><circle cx="134" cy="-136" r="5" fill="${K}"/><ellipse cx="164" cy="-120" rx="14" ry="10" fill="#c89a6a" stroke="${K}" stroke-width="4"/>${[-90,-40,40,90].map(a=>`<rect x="${a-18}" y="-50" width="36" height="50" rx="14" fill="#8a5a3a" stroke="${K}" stroke-width="5"/>`).join('')}</g>`}
function bottle(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-50" y="-160" width="100" height="160" rx="18" fill="#cfe9ff" stroke="${K}" stroke-width="6"/><rect x="-36" y="-200" width="72" height="44" rx="8" fill="#e04f5f" stroke="${K}" stroke-width="6"/><rect x="-40" y="-110" width="80" height="60" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M0,-100 v40 M-20,-80 h40" stroke="#e04f5f" stroke-width="10"/></g>`}
function rocket(x,y,s,t){return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><path d="M-20,40 Q0,${f1(100+Math.sin(t*20)*14)} 20,40Z" fill="#ffb84d" stroke="${K}" stroke-width="4"/><path d="M0,-140 Q50,-80 40,40 H-40 Q-50,-80 0,-140Z" fill="#f0f0f8" stroke="${K}" stroke-width="6"/><circle cy="-50" r="18" fill="#5aa5e8" stroke="${K}" stroke-width="5"/><path d="M-40,0 L-70,50 L-40,40Z M40,0 L70,50 L40,40Z" fill="#e04f5f" stroke="${K}" stroke-width="5"/></g>`}
function jar(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-200" width="180" height="200" rx="26" fill="#cfe9ff" fill-opacity=".7" stroke="${K}" stroke-width="6"/><rect x="-80" y="-120" width="160" height="112" rx="16" fill="#7ac0e0" opacity=".7"/>${mossPlant(-30,-10,.32,t,1,0)}${mossPlant(30,-10,.28,t,2,0)}</g>`}
function lens(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M60,60 L150,150" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="M60,60 L150,150" stroke="#8a5a3a" stroke-width="22" stroke-linecap="round"/><circle r="90" fill="#dff2ff" fill-opacity=".5" stroke="${K}" stroke-width="12"/></g>`}
function cal(x,y,s,txt){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="-90" width="160" height="170" rx="14" fill="#fff" stroke="${K}" stroke-width="6"/><rect x="-80" y="-90" width="160" height="44" rx="14" fill="#e04f5f" stroke="${K}" stroke-width="6"/><text y="40" text-anchor="middle" font-size="48" fill="${K}">${txt}</text></g>`}
function shield(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-70 L60,-46 Q60,30 0,70 Q-60,30 -60,-46Z" fill="#5aa5e8" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-22,0 L-6,16 L24,-16" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>`}
function icon(x,y,kind,t){let g='';if(kind==='dag')g=`<path d="M-90,50 L-20,-60 L10,-20 L40,-60 L100,50Z" fill="#8a9ab0" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-36,-34 L-20,-60 L-4,-34Z" fill="#fff"/>`;
 else if(kind==='deniz')g=`<rect x="-90" y="-60" width="180" height="110" rx="16" fill="#1d3a6a" stroke="${K}" stroke-width="5"/><circle cx="-30" cy="0" r="6" fill="#9ac8ff"/><circle cx="20" cy="-30" r="4" fill="#9ac8ff"/><path d="M-90,30 Q0,10 90,30 V50 H-90Z" fill="#6a5238"/>`;
 else if(kind==='kaynak')g=`<ellipse cy="30" rx="90" ry="26" fill="#7ac0e0" stroke="${K}" stroke-width="5"/>`+[0,1,2].map(i=>{const q=((t*.6+i/3)%1);return `<path d="M${-30+i*30},${f1(10-q*70)} q-10,-14 0,-28" stroke="#fff" stroke-width="7" fill="none" opacity="${f1(1-q)}" stroke-linecap="round"/>`}).join('');
 else if(kind==='buz')g=`<path d="M-90,50 L-60,-40 L-10,-60 L40,-30 L90,50Z" fill="#dff2ff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-50,-20 L-20,20 M20,-30 L40,10" stroke="#9ac8e8" stroke-width="5"/>`;
 else g=`<rect x="-90" y="-60" width="180" height="110" rx="16" fill="#cdeec0" stroke="${K}" stroke-width="5"/>${mossPlant(-40,48,.3,t,1,0)}${mossPlant(0,48,.34,t,2,0)}${mossPlant(40,48,.28,t,3,0)}`;
 return `<g transform="translate(${x},${y})">${g}</g>`}

function zz(x,y,t){return [0,1,2].map(i=>{const q=((t*.6+i/3)%1);return `<text x="${f1(x+q*60)}" y="${f1(y-q*90)}" font-size="${40+i*10}" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${f1(1-q)}">Z</text>`}).join("")}
function LBL(t){const L=[[6,'GİRİŞ'],[12,'SEVİYE 1'],[17,'SEVİYE 2'],[20,'SEVİYE 3'],[30,'SEVİYE 4'],[37,'SEVİYE 5'],[40,'SEVİYE 6'],[43,'SEVİYE 7'],[51,'SEVİYE 8']];for(const [i,l] of L)if(t<B(i))return l;return 'FİNAL'}

// ================= sahneler =================
function sIntro(t){let g=moss(t);g+=tard(lerp(300,780,ph(t,0,ST[2])),600,1.15,t,{walk:1,sp:4});g+=big('SU AYISI!',640,190,110,t,ST[1]+.5,YL);return g}
function sEgg(t){const n=at(t);let g='';
 if(n===2){g+=bgFlat('#fff3d6','#ffe9b8',t);g+=egg(520,520,3*pop(t,ST[2]+.2,.5)+.01,t,{});
  if(t>W(2,'toz tanesi')){g+=popIn(860,430,t,W(2,'toz tanesi'),`<circle cx="860" cy="430" r="80" fill="#b8a890" stroke="${K}" stroke-width="5"/><circle cx="836" cy="410" r="10" fill="#9a8a70"/><circle cx="880" cy="450" r="14" fill="#9a8a70"/>`)+card('TOZ TANESİ',860,580,36,t,W(2,'toz tanesi'));g+=card('YUMURTA',520,580,36,t,W(2,'toz tanesi')+.2,{bg:YL})}
  g+=card('MİNİCİK BİR YUMURTA',640,90,48,t,W(2,'minicik'),{bg:YL})}
 else if(n===3){const z=ph(t,W(3,'yemyeşil'),W(3,'kocaman')-.2);
  if(z<.5){g+=`<rect width="1280" height="720" fill="#bfe6ff"/><rect x="0" y="380" width="1280" height="340" fill="#c8b8a0" stroke="${K}" stroke-width="5"/>`;for(let r=0;r<4;r++)for(let c=0;c<9;c++)g+=`<rect x="${c*150-(r%2)*75}" y="${380+r*85}" width="150" height="85" fill="none" stroke="#9a8a70" stroke-width="5"/>`;
   g+=`<g transform="translate(640,400) scale(${f1(1+z*4)}) translate(-640,-400)"><ellipse cx="640" cy="400" rx="200" ry="50" fill="#5aa84a" stroke="${K}" stroke-width="5"/>${[...Array(12)].map((_,i)=>`<circle cx="${470+i*30}" cy="${380-(i%3)*10}" r="22" fill="#6ac05a" stroke="${K}" stroke-width="3"/>`).join('')}</g>`;g+=card('DUVARDAKİ YOSUN',640,90,48,t,W(3,'duvarın'))}
  else{g+=moss(t);g+=egg(640,600,2.2,t,{});g+=card('KOCAMAN BİR ORMAN!',640,90,48,t,W(3,'kocaman')-.2,{bg:GR})}}
 else if(n===4){g+=moss(t);const k=ph(t,ST[4]+.2,W(4,'eski derisinin'));g+=sack(640,600,1.6,Math.round(6*ph(t,W(4,'eski derisinin'),W(4,'Bu boş')))||0,t);
  g+=card('ESKİ DERİ',640,90,48,t,W(4,'eski derisinin'),{until:W(4,'koruyan')-.3});if(t>W(4,'koruyan')-.3)g+=card('KORUYUCU KESE',640,90,48,t,W(4,'koruyan')-.3,{bg:YL})}
 else{g+=moss(t);const p=ph(t,W(5,'kabuğu')-.2,W(5,'Merhaba')-.2);g+=eggOpen(640,640,3.4,p);if(p>.3)g+=tard(640,640-p*200,.45,t,{baby:1,op:p,happy:1});
  g+=card('BİRKAÇ GÜN SONRA',640,90,46,t,ST[5]+.2,{until:W(5,'Merhaba')-.3});if(t>W(5,'Merhaba')-.3)g+=big('MERHABA DÜNYA!',640,170,84,t,W(5,'Merhaba')-.3,YL)}
 return g}
function sBaby(t){const n=at(t);let g='';
 if(n===6){g+=bgFlat('#fff0e0','#ffe4c8',t);g+=tard(620,560,1.6,t,{baby:1,happy:1});
  g+=card('1 GÜNLÜK',640,90,52,t,ST[6]+.2,{until:W(6,'sekiz bacak')-.3,bg:YL});if(t>W(6,'sekiz bacak')-.3){g+=card('8 BACAK!',640,90,56,t,W(6,'sekiz bacak')-.3,{bg:GR});[-108,-40,28,92].forEach((lx,i)=>g+=card(String(i*2+1)+'-'+String(i*2+2),620+lx*1.6,680,28,t,W(6,'sekiz bacak')+i*.25))}}
 else if(n===7){g+=moss(t);g+=`<path d="M200,520 Q640,420 1100,520 L1100,560 Q640,470 200,560Z" fill="#6ac05a" stroke="${K}" stroke-width="5"/>`;g+=tard(640,500,1.5,t,{baby:1});
  g+=ring(640-108*1.5,520,t,W(7,'pençeler'),'#e04f5f',70);g+=ring(640+92*1.5,520,t,W(7,'pençeler')+.4,'#e04f5f',70);
  g+=card('SİVRİ PENÇELER',640,90,48,t,W(7,'pençeler'),{until:W(7,'tutunuyorsun')-.3});if(t>W(7,'tutunuyorsun')-.3)g+=card('SIKICA TUTUN!',640,90,50,t,W(7,'tutunuyorsun')-.3,{bg:YL})}
 else if(n===8){g+=moss(t);const b=W(8,'ayı gibi')-.3;if(t>b)g+=`<g opacity="${f1(.9*ph(t,b,b+.6))}">${bearSil(900,620,1)}</g>`;g+=tard(lerp(250,480,ph(t,ST[8],E(8))),620,.9,t,{walk:1,sp:3,baby:1,rot:Math.sin(t*3)*4});
  g+=card('SALLANA SALLANA',640,90,48,t,W(8,'sallana'),{until:b-.3});if(t>b)g+=card('MİNİK BİR AYI!',640,90,50,t,b,{bg:YL})}
 else if(n===9){g+=bgFlat('#eef6ff','#dce9ff',t);g+=tard(lerp(250,800,ph(t,ST[9],E(9))),620,.8,t,{walk:1,sp:2});g+=big('TARDİGRAD',640,220,96,t,W(9,'tardigrad'),YL);
  if(t>W(9,'yavaş adımlayan'))g+=card('= YAVAŞ ADIMLAYAN',640,350,50,t,W(9,'yavaş adımlayan'),{bg:GR})}
 else if(n===10){g+=bgFlat('#f6eedd','#ece0c8',t);g+=person(380,660,1.4,'#7a5a9a',{hair:'#ddd'});g+=scope(760,660,1.3);
  if(t>W(10,'şaşırdı'))g+=big('VAY!',380,240,70,t,W(10,'şaşırdı'),YL)+qmark(520,260,.6,t,W(10,'şaşırdı'));g+=card('YAKLAŞIK 250 YIL ÖNCE',640,80,46,t,W(10,'İki yüz'),{bg:YL})}
 else{g+=bgFlat('#eaf7e0','#d6efc8',t);g+=tard(640,470,1.6,t,{});if(t>W(11,'yarım milimetre'))g+=ruler(380,900,560,t,W(11,'yarım milimetre'),'');
  g+=card('GÖZLE ZOR GÖRÜLÜR',640,90,46,t,W(11,'gözle'),{until:W(11,'yarım milimetre')-.3});if(t>W(11,'yarım milimetre')-.3)g+=card('YARIM MİLİMETRE',640,90,50,t,W(11,'yarım milimetre')-.3,{bg:YL,until:W(11,'en büyükleri')-.3});
  if(t>W(11,'en büyükleri')-.3)g+=card('EN BÜYÜĞÜ ~1 MM',640,90,50,t,W(11,'en büyükleri')-.3,{bg:GR})}
 return g}
function sEat(t){const n=at(t);let g='';
 if(n===12){g+=moss(t);g+=`<path d="M100,560 Q640,460 1200,560 L1200,600 Q640,510 100,600Z" fill="#6ac05a" stroke="${K}" stroke-width="5"/><path d="M100,540 Q640,430 1200,540" fill="none" stroke="#7ac0e0" stroke-width="20" opacity=".6"/>`;g+=tard(lerp(300,700,ph(t,ST[12],E(12))),540,.9,t,{walk:1,sp:4});
  g+=card('1 HAFTALIK',640,90,52,t,ST[12]+.2,{until:W(12,'acıktı')-.3,bg:YL});if(t>W(12,'acıktı')-.3)g+=card('KARNIN ACIKTI!',640,90,50,t,W(12,'acıktı')-.3)}
 else if(n===13){g+=bgFlat('#eaf7e0','#d6efc8',t);const p=ph(t,W(13,'delip')-.2,W(13,'Şlürp')),m=ph(t,W(13,'iğne'),W(13,'iğne')+.6);
  g+=cellG(1000,420,130*(1-p*.5),{c:lc('#9be06a','#e8f4d8',p)});g+=tard(480,560,1.5,t,{mouth:m,belly:p>.5});
  g+=card('İĞNE GİBİ UÇLAR',640,90,48,t,W(13,'iğne'),{until:W(13,'delip')-.3});if(t>W(13,'delip')-.3)g+=card('DEL VE EM!',640,90,50,t,W(13,'delip')-.3,{bg:GR,until:W(13,'Şlürp')-.3});if(t>W(13,'Şlürp')-.3)g+=big('ŞLÜRP!',1000,200,90,t,W(13,'Şlürp')-.3,YL)}
 else if(n===14){g+=moss(t);const p=ph(t,W(14,'yakalayıp')-.2,E(14));g+=rotifer(lerp(1000,800,p),520,1.1,t);g+=tard(500,600,1.2,t,{col:'#d89a9a',mouth:p});
  g+=card('AVCI AKRABALAR',640,90,48,t,W(14,'avcıdır'),{bg:RD})}
 else if(n===15){g+=bgFlat('#eef6ff','#dce9ff',t);g+=`<ellipse cx="640" cy="480" rx="420" ry="200" fill="#9ad0f0" opacity=".5" stroke="#5aa5e8" stroke-width="5" stroke-dasharray="16 10"/>`;g+=tard(640,580,1.4,t,{});
  if(t>W(15,'yüzeyinden'))for(let i=0;i<8;i++){const q=((t*.7+i/8)%1),a=i*.8;g+=`<circle cx="${f1(640+Math.cos(a)*(170+q*120))}" cy="${f1(460+Math.sin(a)*(90+q*70))}" r="9" fill="#fff" stroke="#5aa5e8" stroke-width="3" opacity="${f1(1-q)}"/>`}
  g+=card('CİĞER YOK!',640,90,50,t,W(15,'ciğerlerin'),{until:W(15,'yüzeyinden')-.3,bg:RD});if(t>W(15,'yüzeyinden')-.3)g+=card('DERİDEN NEFES',640,90,50,t,W(15,'yüzeyinden')-.3,{until:W(15,'su tabakasının')-.3,bg:GR});
  if(t>W(15,'su tabakasının')-.3)g+=card('İNCE SU TABAKASI',640,90,48,t,W(15,'su tabakasının')-.3,{bg:BL})}
 else{const lt=Math.sin(t*1.5)>0;g+=`<rect width="1280" height="720" fill="${lt?'#fff6c8':'#2a3050'}"/>`;g+=tard(560,600,1.8,t,{});g+=ring(560+158*1.8,600-104*1.8,t,W(16,'iki küçük'),'#e04f5f',70);
  g+=card('İKİ GÖZ NOKTASI',640,90,48,t,W(16,'iki küçük'),{until:W(16,'aydınlığı')-.3});if(t>W(16,'aydınlığı')-.3)g+=card(lt?'AYDINLIK':'KARANLIK',640,90,52,t,W(16,'aydınlığı')-.3,{bg:lt?YL:BL})}
 return g}
function sMolt(t){const n=at(t);let g='';
 if(n===17){g+=moss(t);const m=ph(t,W(17,'çorap')-.3,E(17));g+=tard(700,600,1.2,t,{molt:m});
  g+=card('10 GÜNLÜK',640,90,52,t,ST[17]+.2,{until:W(17,'dar gelmeye')-.3,bg:YL});if(t>W(17,'dar gelmeye')-.3)g+=card('DERİ DAR GELDİ',640,90,48,t,W(17,'dar gelmeye')-.3,{until:W(17,'çorap')-.3});if(t>W(17,'çorap')-.3)g+=card('ÇORAP GİBİ ÇIKAR!',640,90,48,t,W(17,'çorap')-.3,{bg:GR})}
 else if(n===18){g+=bgFlat('#fff0f6','#ffe0ec',t);g+=tard(640,560,1.6,t,{});
  if(t>W(18,'hücre sayısı'))for(let i=0;i<12;i++)g+=popIn(400+(i%6)*96,640+Math.floor(i/6)*0,t,W(18,'hücre sayısı')+i*.05,cellG(400+(i%6)*96,i<6?620:680,20,{c:'#ffd6a0',empty:1}));
  g+=card('BİRKAÇ KEZ DAHA',640,90,48,t,ST[18]+.2,{until:W(18,'hücre sayısı')-.3});if(t>W(18,'hücre sayısı')-.3)g+=card('HÜCRE SAYISI AYNI',640,90,48,t,W(18,'hücre sayısı')-.3,{bg:YL})}
 else{g+=bgFlat('#fff0f6','#ffe0ec',t);const p=ph(t,W(19,'irileşmesiyle')-.3,E(19));for(let i=0;i<6;i++)g+=cellG(240+i*160,420,lerp(36,72,p),{c:'#ffd6a0',empty:1})+`<circle cx="${240+i*160}" cy="420" r="${f1(lerp(10,18,p))}" fill="#c88a5a"/>`;
  g+=card('HÜCRELER BÜYÜR',640,620,50,t,W(19,'irileşmesiyle')-.3,{bg:GR});g+=card('6 HÜCRE → 6 HÜCRE',640,90,44,t,ST[19]+.3)}
 return g}
function sTun(t){const n=at(t);let g='';
 if(n===20){g+=moss(t,{sun:1});g+=tard(640,600,1,t,{});g+=card('3 HAFTALIK',640,90,52,t,ST[20]+.2,{until:W(20,'sıcak')-.3,bg:YL});if(t>W(20,'sıcak')-.3)g+=card('SICAK VE KURU',640,90,50,t,W(20,'sıcak')-.3,{bg:RD})}
 else if(n===21){const d=ph(t,ST[21],W(21,'kaçıyor'));g+=moss(t,{sun:1,dry:d>.5?1:0});for(let i=0;i<5;i++){const q=((t*.7+i/5)%1);g+=`<path d="M${200+i*220},${f1(560-q*200)} q-10,-14 0,-28 q10,-14 0,-28" stroke="#9ad0f0" stroke-width="7" fill="none" opacity="${f1(1-q)}" stroke-linecap="round"/>`}
  const k=ph(t,W(21,'kaçıyor')-.3,E(21));g+=rotifer(lerp(300,-200,k),500,.8,t)+worm(lerp(1000,1500,k),580,.8,t);g+=tard(640,600,1,t,{hot:1});
  g+=card('SU BUHARLAŞIYOR',640,90,48,t,W(21,'buharlaşıyor'),{until:W(21,'kaçıyor')-.3});if(t>W(21,'kaçıyor')-.3)g+=card('HERKES KAÇIYOR!',640,90,48,t,W(21,'kaçıyor')-.3,{bg:RD})}
 else if(n===22){g+=rays('#fff3c8','#ffe9a0',t);g+=tard(640,580,1.4,t,{happy:1});g+=spark(400,300,1.4,t,W(22,'özel'))+spark(900,260,1.2,t,W(22,'özel')+.3);g+=card('PANİK YOK',640,90,50,t,W(22,'panik'),{until:W(22,'özel')-.3});if(t>W(22,'özel')-.3)g+=card('ÖZEL BİR NUMARA!',640,90,50,t,W(22,'özel')-.3,{bg:YL})}
 else if(n===23){g+=moss(t,{dry:1});const p=ph(t,ST[23]+.3,W(23,'fıçıya'));g+=tard(640,600,1.5,t,{tun:p});
  g+=card('BACAKLAR İÇERİ',640,90,48,t,ST[23]+.3,{until:W(23,'Büzüşüp')-.3});if(t>W(23,'Büzüşüp')-.3)g+=card('BÜZÜŞ!',640,90,52,t,W(23,'Büzüşüp')-.3,{bg:YL})}
 else if(n===24){g+=bgFlat('#f4e2a8','#ecd690',t);g+=tard(520,600,1.8,t,{tun:1,sleep:1});const p=ph(t,W(24,'suyun')-.2,E(24));
  g+=`<g transform="translate(1020,${f1(400)}) scale(${f1(1-p*.9)})"><path d="M0,-110 Q70,-10 70,30 A70,70 0 0 1 -70,30 Q-70,-10 0,-110Z" fill="#5aa5e8" stroke="${K}" stroke-width="6"/></g>`;
  g+=big('FIÇI',640,180,110,t,W(24,'fıçı'),YL);if(t>W(24,'suyun'))g+=card('SUYU NEREDEYSE BİTER',640,320,40,t,W(24,'suyun'),{bg:RD})}
 else if(n===25){g+=bgFlat('#eef0ff','#dce0ff',t);g+=tard(460,600,1.6,t,{tun:1,sleep:1});
  g+=`<g transform="translate(980,340)"><circle r="120" fill="#fff" stroke="${K}" stroke-width="8"/><path d="M0,0 L0,-80 M0,0 L60,20" stroke="${K}" stroke-width="10" stroke-linecap="round"/></g>`;
  g+=card('KALP YOK',640,90,50,t,W(25,'Kalbin'),{until:W(25,'duruyor')-.3,bg:RD});if(t>W(25,'duruyor')-.3)g+=card('HER ŞEY YAVAŞLAR',640,90,48,t,W(25,'duruyor')-.3,{until:W(25,'zaman')-.3});if(t>W(25,'zaman')-.3)g+=card('ZAMAN DURDU!',640,90,52,t,W(25,'zaman')-.3,{bg:YL})}
 else if(n===26){g+=bgFlat('#fff0f6','#ffe0ec',t);[[300,400],[640,400],[980,400]].forEach(([x,y],i)=>{g+=cellG(x,y,110,{c:'#ffd6a0',empty:1});g+=popIn(x,y,t,W(26,'koruyucu')+i*.3,shield(x,y,1))});
  g+=card('KORUYUCU MADDELER',640,90,48,t,W(26,'koruyucu'),{bg:GR})}
 else if(n===27){g+=moss(t,{dry:1});g+=tard(640,600,1.2,t,{tun:1,sleep:1});g+=popIn(260,300,t,W(27,'hafta'),cal(260,300,1,'1 HAFTA'))+popIn(1020,300,t,W(27,'ay geçiyor'),cal(1020,300,1,'1 AY'));g+=zz(720,440,t);
  g+=card('HÂLÂ FIÇI',640,90,50,t,W(27,'hâlâ'),{bg:YL})}
 else if(n===28){g+=moss(t,{rain:1,dry:t<W(28,'ıslanıyor')?1:0});g+=tard(640,600,1.2,t,{tun:1,sleep:1});g+=card('YAĞMUR!',640,90,52,t,W(28,'yağmur'),{bg:BL})}
 else{g+=moss(t);const p=ph(t,W(29,'uyanıyorsun')-.2,W(29,'bacaklarını')+.5);const w=t>W(29,'yürümeye');
  g+=tard(w?lerp(640,900,ph(t,W(29,'yürümeye'),E(29))):640,600,1.3,t,{tun:1-p,walk:w,happy:p>.9});
  g+=big('UYANDIN!',640,170,90,t,W(29,'uyanıyorsun')-.2,YL);if(t>W(29,'dakika'))g+=card('BİRKAÇ DAKİKA – BİRKAÇ SAAT',640,300,38,t,W(29,'dakika'),{until:W(29,'Sanki')-.3})}
 return g}
function sSuper(t){const n=at(t);let g='';
 if(n===30){g+=rays('#eaf0ff','#d8e2ff',t);g+=tard(640,560,1.6,t,{tun:1});g+=popIn(640,320,t,W(30,'yenilmez')-.2,shield(640,320,1.4));g+=big('NEREDEYSE YENİLMEZ!',640,130,70,t,W(30,'yenilmez')-.2,YL)}
 else if(n===31){g+=ice(t);g+=tard(560,620,1.2,t,{tun:1,col:'#c8d8e8'});g+=thermo(1080,380,.05);const w=W(31,'Isınınca');
  g+=card('BUZ GİBİ SOĞUK',640,90,48,t,W(31,'soğuğa'),{until:W(31,'en soğuk')-.3,bg:BL});if(t>W(31,'en soğuk')-.3)g+=card('NEREDEYSE EN SOĞUK!',640,90,48,t,W(31,'en soğuk')-.3,{bg:BL,until:w-.3});
  if(t>w-.3)g+=card('ISINDI, CANLANDI!',640,90,48,t,w-.3,{bg:GR})+spark(560,380,1.2,t,w)}
 else if(n===32){g+=bgFlat('#ffe0d0','#ffd0b8',t);g+=tard(520,620,1.3,t,{tun:1});g+=thermo(1060,380,.95);g+=card('150 °C',1060,120,52,t,W(32,'yüz elli'),{bg:RD});
  g+=card('KAYNAR SUDAN SICAK',520,90,44,t,W(32,'Kaynar'),{until:W(32,'birkaç dakika')-.3});if(t>W(32,'birkaç dakika')-.3)g+=card('BİRKAÇ DAKİKA',520,90,48,t,W(32,'birkaç dakika')-.3,{bg:YL})}
 else if(n===33){g+=`<rect width="1280" height="720" fill="#1d3a6a"/>`+[...Array(8)].map((_,i)=>`<circle cx="${(i*173)%1280}" cy="${f1(((i*97)-t*30)%720+720)%720}" r="8" fill="#9ac8ff" opacity=".4"/>`).join('');
  const d=ph(t,ST[33]+.3,ST[33]+1.5);g+=weight(640,lerp(60,300,d),1.4,'BASKI');g+=tard(640,620,1.4,t,{tun:1});g+=card('EZİLMEZ!',640,680,44,t,W(33,'ezilmeden'),{bg:GR})}
 else if(n===34){g+=space(t);g+=capsule(640+Math.sin(t*.5)*60,300,1.3,t);g+=popIn(900,520,t,W(34,'on gün'),cal(900,520,1,'10 GÜN'));
  g+=card('UZAYA GİTTİLER!',640,90,48,t,W(34,'uzaya'),{bg:YL})}
 else if(n===35){g+=moss(t);g+=tard(520,600,1.2,t,{happy:1});if(t>W(35,'yavru'))g+=egg(820,600,.9,t,{wob:1})+egg(900,610,.8,t,{});
  g+=card('CANLANDILAR!',640,90,50,t,W(35,'canlandı'),{until:W(35,'Uzay boşluğuna')-.3,bg:GR});if(t>W(35,'Uzay boşluğuna')-.3)g+=card('UZAYA DAYANAN İLK HAYVANLAR',640,90,40,t,W(35,'Uzay boşluğuna')-.3,{bg:YL})}
 else{g+=ice(t);g+=tard(560,620,1.1,t,{tun:1-ph(t,W(36,'uyandırıldı')-.2,W(36,'uyandırıldı')+1),walk:t>W(36,'Biri')});if(t>W(36,'yumurta'))g+=egg(820,620,.8,t,{});
  g+=card('ANTARKTİKA',640,90,50,t,W(36,'Antarktika'),{until:W(36,'otuz')-.3,bg:BL});if(t>W(36,'otuz')-.3)g+=card('30 YILDAN FAZLA!',640,90,50,t,W(36,'otuz')-.3,{bg:YL})}
 return g}
function sFrag(t){const n=at(t);let g='';
 if(n===37){g+=bgFlat('#ffeaea','#ffdcdc',t);g+=tard(640,600,1.3,t,{tun:1});g+=big('AMA DİKKAT!',640,200,90,t,W(37,'dikkat'),'#ff8a8a');g+=card('SADECE FIÇIYKEN',640,330,44,t,W(37,'fıçı halindeyken'),{bg:YL})}
 else if(n===38){g+=bgFlat('#ffe0d0','#ffd0b8',t);g+=`<ellipse cx="640" cy="560" rx="420" ry="140" fill="#9ad0f0" opacity=".6"/>`;g+=tard(640,620,1.4,t,{hot:t>W(38,'sıcak')});g+=thermo(1100,400,.75);
  g+=card('UYANIKKEN NARİN',640,90,48,t,W(38,'narin'),{until:W(38,'sıcak')-.3});if(t>W(38,'sıcak')-.3)g+=card('ÇOK SICAK = TEHLİKE',640,90,46,t,W(38,'sıcak')-.3,{bg:RD})}
 else{g+=moss(t);const P=[['SU AYISI','başka su ayıları',280,(x,y)=>tard(x,y+70,.6,t,{col:'#d89a9a'})],['SOLUCAN','solucanlar',640,(x,y)=>worm(x,y,1.2,t)],['ÖRÜMCEK AKRABASI','örümcek',1000,(x,y)=>mite(x,y,1,t)]];
  P.forEach(([l,w,x,f])=>{g+=popIn(x,330,t,W(39,w),f(x,330));if(t>W(39,w))g+=card(l,x,470,30,t,W(39,w),{bg:RD})});g+=tard(640,680,.5,t,{});g+=card('MİNİK AVCILAR',640,90,48,t,W(39,'avcılar'))}
 return g}
function sAdult(t){const n=at(t);let g='';
 if(n===40){g+=rays('#eaf7c8','#d6efa8',t);g+=tard(560,600,1.3,t,{happy:1});if(t>W(40,'yumurtalarını'))g+=sack(980,620,.6,4,t);
  g+=card('1 AYLIK',640,90,52,t,ST[40]+.2,{until:W(40,'yetişkinsin')-.3});if(t>W(40,'yetişkinsin')-.3)g+=card('YETİŞKİN!',640,90,52,t,W(40,'yetişkinsin')-.3,{bg:YL,until:W(40,'iki haftalıkken')-.3});
  if(t>W(40,'iki haftalıkken')-.3)g+=card('İLK YUMURTA: 2 HAFTALIKKEN',640,90,42,t,W(40,'iki haftalıkken')-.3,{bg:GR})}
 else if(n===41){g+=moss(t);g+=tard(480,600,1.2,t,{});g+=sack(940,620,.8,5,t);g+=card('ERKEK YOK!',640,90,52,t,W(41,'erkek'),{until:W(41,'tek başına')-.3,bg:RD});if(t>W(41,'tek başına')-.3)g+=card('TEK BAŞINA YUMURTA',640,90,48,t,W(41,'tek başına')-.3,{bg:YL})}
 else{g+=moss(t);g+=tard(420,600,1,t,{happy:1})+tard(860,600,1,t,{flip:1,col:'#e8a8b8',happy:1});g+=heart(640,360,1.4,t,W(42,'birlikte'));g+=card('DİŞİ + ERKEK',640,90,50,t,W(42,'erkek ve dişi'),{bg:GR})}
 return g}
function sWhere(t){const n=at(t);let g='';
 if(n===43){g+=bgFlat('#eef6ff','#dce9ff',t);g+=`<g transform="translate(640,420) rotate(${f1(t*10)})"><circle r="200" fill="#4a8ad8" stroke="${K}" stroke-width="6"/><path d="M-120,-80 q60,-40 100,10 q30,40 -20,80 q-60,20 -80,-20Z M40,40 q80,-30 110,20 q-20,60 -80,50Z" fill="#5cb85c" stroke="${K}" stroke-width="4"/></g>`;
  g+=qmark(940,300,.8,t,W(43,'nerede'));g+=card('HEMEN HEMEN HER YERDE!',640,90,46,t,W(43,'her yerde'),{bg:YL})}
 else if(n===44){g+=bgFlat('#eaf7e0','#d6efc8',t);const P=[['DAĞ','dağların',220,230,'dag'],['DERİN DENİZ','derin denizlerin',640,230,'deniz'],['SICAK SU','sıcak su',1060,230,'kaynak'],['BUZUL','buzullarda',420,500,'buz'],['BAHÇE','bahçendeki',860,500,'bahce']];
  P.forEach(([l,w,x,y,k])=>{g+=popIn(x,y,t,W(44,w),icon(x,y,k,t));if(t>W(44,w))g+=card(l,x,y+100,30,t,W(44,w),{bg:'#fff'})})}
 else if(n===45){g+=bgFlat('#fff3d6','#ffe9b8',t);const C=['#e8b48a','#d89a9a','#a8c8e8','#b8d8a0','#e8d080','#c8a8d8','#f0a878','#a8e0d0'];
  for(let i=0;i<16;i++){const a=W(45,'bin üç')+i*.08;g+=popIn(160+(i%8)*137,320+Math.floor(i/8)*200,t,a,tard(160+(i%8)*137,360+Math.floor(i/8)*200,.4,t,{col:C[i%8],walk:1,ph:i}))}
  g+=card('1.300+ TÜR',640,90,52,t,W(45,'bin üç'),{bg:YL,until:W(45,'yenilerini')-.3});if(t>W(45,'yenilerini')-.3)g+=card('HER YIL YENİLERİ!',640,90,50,t,W(45,'yenilerini')-.3,{bg:GR})}
 else{g+=bgFlat('#f6eedd','#ece0c8',t);g+=popIn(320,420,t,W(46,'Dinozorlar'),dino(300,600,1));g+=popIn(880,440,t,W(46,'kehribarın'),amber(880,500,1.2)+tard(880,450,.45,t,{tun:.2,op:.8}));
  g+=card('ÇOK ESKİ CANLILAR',640,90,48,t,ST[46]+.2,{until:W(46,'kehribarın')-.3});if(t>W(46,'kehribarın')-.3)g+=card('KEHRİBARDA SU AYISI',640,90,46,t,W(46,'kehribarın')-.3,{bg:YL})}
 return g}
function sLife(t){const n=at(t);let g='';
 if(n===47){g+=bgFlat('#eef6ff','#dce9ff',t);g+=tard(440,600,1.2,t,{walk:1,sp:2});g+=clock(960,340,1.2,t,W(47,'birkaç ay'));g+=card('BİRKAÇ AY – 2 YIL',640,90,50,t,W(47,'birkaç ay'),{bg:YL})}
 else if(n===48){g+=bgFlat('#eef0ff','#dce0ff',t);g+=tard(480,600,1.5,t,{tun:1,sleep:1});g+=popIn(980,340,t,W(48,'sayılmaz'),`<g transform="translate(980,340)"><circle r="110" fill="#fff" stroke="${K}" stroke-width="8"/><rect x="-44" y="-50" width="30" height="100" rx="6" fill="${K}"/><rect x="14" y="-50" width="30" height="100" rx="6" fill="${K}"/></g>`);
  g+=card('FIÇI ZAMANI SAYILMAZ',640,90,46,t,W(48,'sayılmaz'),{until:W(48,'yaşlanmayı')-.3});if(t>W(48,'yaşlanmayı')-.3)g+=card('YAŞLANMA DURUR!',640,90,50,t,W(48,'yaşlanmayı')-.3,{bg:YL})}
 else if(n===49){g+=bgFlat('#f6eedd','#ece0c8',t);g+=person(300,660,1.4,'#fff',{});g+=scope(620,660,1.2);g+=`<g transform="translate(980,360)"><circle r="190" fill="#e8f8ff" stroke="${K}" stroke-width="10"/>${tard(0,60,.8,t,{walk:1,sp:2})}</g>`;
  g+=card('SIRLARIN PEŞİNDE',640,90,48,t,W(49,'sırlarını'),{bg:GR})}
 else{g+=bgFlat('#eef6ff','#dce9ff',t);g+=popIn(380,480,t,W(50,'ilaçları'),bottle(380,560,1.2));g+=popIn(900,420,t,W(50,'uzaya'),rocket(900,460,1.3,t));
  g+=card('BELKİ BİR GÜN...',640,90,48,t,ST[50]+.2,{until:W(50,'ilaçları')-.3});if(t>W(50,'ilaçları')-.3)g+=card('İLAÇLAR VE UZAY YOLCULUĞU',640,90,42,t,W(50,'ilaçları')-.3,{bg:YL})}
 return g}
const REC=[[sEgg,()=>W(5,'Merhaba')+.5,52,'yumurtadan'],[sBaby,()=>W(7,'pençeler')+.6,52,'sekiz'],[sMolt,()=>W(17,'çorap')+1.2,52,'derini'],
 [sTun,()=>W(23,'fıçıya')+.4,53,'fıçıya'],[sSuper,()=>W(31,'en soğuk'),53,'soğuğa'],[sSuper,()=>W(34,'uzaya')+.6,53,'uzaya'],[sTun,()=>W(29,'yürümeye')+.5,53,'yağmurla']];
function sRecap(t){let g=bgFlat('#ffe9a0','#ffdd70',t);const sc=t<ST[53]-.3?52:53;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const ww=arr.length>3?270:320,hh=ww*9/16,gap=ww+24,x=(1280-arr.length*gap)/2+i*gap+12,y=280;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[51]);return g}
function sHelp(t){const n=at(t);let g='';
 if(n===54){g+=moss(t);g+=person(220,700,1.1,'#e9a94a');g+=tard(760,620,.9,t,{happy:1,walk:1,sp:2});g+=spark(980,300,1.2,t,W(54,'temiz'));
  g+=card('TEHLİKEDE DEĞİL',640,90,48,t,W(54,'yaygın'),{bg:GR,until:W(54,'temiz')-.3});if(t>W(54,'temiz')-.3)g+=card('DOĞAYI TEMİZ TUT',640,90,48,t,W(54,'temiz')-.3,{bg:YL})}
 else{g+=bgFlat('#eaf7e0','#d6efc8',t);g+=jar(380,620,1.4,t);g+=person(140,700,1.1,'#5aa5c9',{point:1});
  if(t>W(55,'mikroskopla')-.6){g+=scope(860,660,1.1);}else g+=popIn(860,420,t,W(55,'bir gece'),cal(860,420,1,'1 GECE'));
  g+=card('YOSUN + SU',640,90,50,t,W(55,'kuru yosunu'),{until:W(55,'bir gece')-.3});if(t>W(55,'bir gece')-.3)g+=card('BİR GECE BEKLE',640,90,50,t,W(55,'bir gece')-.3,{until:W(55,'büyükle')-.3,bg:BL});
  if(t>W(55,'büyükle')-.3)g+=card('BİR BÜYÜKLE BAK!',640,90,50,t,W(55,'büyükle')-.3,{bg:YL})}
 return g}
function sLook(t){let g=bgFlat('#eaf7e0','#d6efc8',t);g+=`<circle cx="640" cy="400" r="270" fill="#e8f8ff" stroke="${K}" stroke-width="14"/>`;g+=`<g>${tard(lerp(520,760,(Math.sin(t*.4)+1)/2),500,.9,t,{walk:1,sp:2,happy:1})}</g>`;g+=card('MİNİK BİR AYI!',640,90,50,t,W(56,'minik bir ayının'),{bg:YL});return g}
function sFinal(t){let g=moss(t);const n=at(t);g+=tard(620,600,1.3,t,{happy:1,walk:0});
 if(n===57)g+=card('EN DAYANIKLI HAYVANLARDAN',640,120,42,t,W(57,'dayanıklı'),{bg:GR});
 if(n===58){g+=big('SEN BİR SU AYISISIN!',640,170,80,t,W(58,'Çünkü'),YL)+spark(180,260,1,t,W(58,'Çünkü')+.3)+spark(1100,240,.9,t,W(58,'Çünkü')+.6)}return g}
function kartResmi(){const t=3;return `${moss(t)}${tard(620,600,1.3,t,{happy:1})}${big('SEN BİR SU AYISISIN!',640,150,70,t,0,YL)}`}

// ================= kurgu =================
const SH=[[0,sIntro],[B(2),sEgg,'zoom'],[B(6),sBaby,'fade'],[B(12),sEat,'push'],[B(17),sMolt,'iris'],[B(20),sTun,'fade'],[B(30),sSuper,'zoom'],
 [B(37),sFrag,'push'],[B(40),sAdult,'fade'],[B(43),sWhere,'iris'],[B(47),sLife,'fade'],[B(51),sRecap,'iris'],[B(54),sHelp,'fade'],[B(56),sLook,'push'],[B(57),sFinal,'fade']];
