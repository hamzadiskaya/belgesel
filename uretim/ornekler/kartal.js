// ================= kaya kartalı (Aquila chrysaetos) =================
const at=t=>{let i=1;while(i<DUR.length&&t>=ST[i+1]-.3)i++;return i};
const BR='#7a4e2d',BR2='#5a3720',GO='#e8b04a',YE='#ffc83d',BK='#4a4a4a',RK='#a3907c',RK2='#8a7766';
function person(x,y,s,c='#5aa5c9',arms=0){const A=arms?`<path d="M-30,-160 L-120,-160 M30,-160 L120,-160" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M-30,-160 L-120,-160 M30,-160 L120,-160" stroke="#f3c9a0" stroke-width="12" stroke-linecap="round"/>`:'';
 return `<g transform="translate(${x},${y}) scale(${s})">${A}<circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="#5a3a22"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function wind(t,y0=200,col='#fff'){let g='';for(let i=0;i<6;i++){const q=((t*.5+i/6)%1);const x=lerp(-200,1400,q),y=y0+(i*83)%320;g+=`<path d="M${x},${y} q60,-20 120,0 t120,0" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" opacity=".7"/>`}return g}
// ---------- arka planlar ----------
function skyBg(t,o={}){let g=`<rect width="1280" height="720" fill="${o.sky||'#bfe3ff'}"/>`;if(o.sun!==0)g+=`<circle cx="${o.sx||1100}" cy="${o.sy||110}" r="54" fill="#fff3a6" stroke="${K}" stroke-width="4"/>`;
 for(let i=0;i<3;i++)g+=`<ellipse cx="${((i*470+t*14)%1700)-200}" cy="${80+i*55}" rx="110" ry="26" fill="#fff" opacity=".85"/>`;return g}
function farMts(o={}){return `<path d="M-20,${o.h||560} L140,380 L260,470 L420,320 L600,480 L760,350 L920,470 L1080,330 L1300,${o.h||560}Z" fill="${o.c||'#a9b9d6'}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M420,320 L392,356 L448,356Z M760,350 L734,384 L786,384Z M1080,330 L1052,366 L1108,366Z" fill="#fff"/>`}
function vista(t,o={}){let g=skyBg(t,o)+farMts({c:o.mc});
 g+=`<path d="M0,560 Q320,510 640,560 T1280,540 L1280,720 L0,720Z" fill="${o.g1||'#8fcf6e'}" stroke="${K}" stroke-width="5"/>`;
 g+=`<path d="M560,720 C620,660 760,640 820,600 C880,570 1000,570 1100,560" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M560,720 C620,660 760,640 820,600 C880,570 1000,570 1100,560" fill="none" stroke="#7fc8ec" stroke-width="12" stroke-linecap="round"/>`;
 for(let i=0;i<7;i++){const x=700+i*85,y=640+(i%3)*24;g+=`<path d="M${x},${y} l-24,0 l24,-60 l24,60Z" fill="${o.tree||'#3f7d4a'}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`}
 if(o.cliff){g+=`<path d="M0,720 L0,260 Q70,220 160,240 L300,280 Q360,320 380,400 L420,520 L560,524 Q600,560 600,720Z" fill="${RK}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M60,320 L120,420 M200,300 L240,380 M90,500 L160,600 M300,450 L340,560" stroke="${RK2}" stroke-width="6" stroke-linecap="round"/>`;
  if(o.nest)g+=nest(480,528,.55)}
 return g}
function ledge(t,o={}){let g=o.night?`<rect width="1280" height="720" fill="#24304f"/>`+stars(t,36)+moon(1080,130,46):skyBg(t,o);g+=farMts({c:o.night?'#3d4a6e':'#a9b9d6',h:600});
 g+=`<path d="M0,720 L0,580 Q200,550 420,566 L860,560 Q1080,550 1280,575 L1280,720Z" fill="${o.night?'#6d6070':RK}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M120,640 L200,700 M980,620 L1060,690 M400,660 L470,700" stroke="${RK2}" stroke-width="6" stroke-linecap="round"/>`;
 if(o.nest!==0)g+=nest(640,590,1.3);return g}
function nest(x,y,s){let g=`<path d="M-230,0 Q-250,-40 -200,-52 L200,-52 Q250,-40 230,0 Q0,40 -230,0Z" fill="#8a6038" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
 for(let i=0;i<16;i++){const x1=-220+(i*53)%420,y1=-46+(i*17)%40,x2=x1+60+(i%3)*20,y2=y1+((i%2)?14:-12);g+=`<path d="M${x1},${y1} L${x2},${y2}" stroke="${i%2?'#5f3f22':'#b07a48'}" stroke-width="7" stroke-linecap="round"/>`}
 g+=`<ellipse cx="0" cy="-50" rx="175" ry="16" fill="#cdb56c" stroke="${K}" stroke-width="4"/>`;return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function rock(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-160,0 L-130,-90 L-40,-130 L80,-120 L150,-60 L170,0Z" fill="${RK}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-60,-100 L-20,-40 M60,-100 L90,-50" stroke="${RK2}" stroke-width="5"/></g>`}
function turkey(t){let g=`<rect width="1280" height="720" fill="#7fc8ec"/>`;
 g+=`<path d="M120,300 C200,250 320,270 420,250 C520,230 640,250 760,236 C880,222 1000,240 1120,250 C1170,256 1200,300 1180,340 C1160,380 1120,400 1060,420 C980,450 900,470 800,480 C700,490 600,470 500,500 C420,520 330,510 260,480 C200,454 150,420 130,380 C110,350 100,320 120,300Z" fill="#b6dc8a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 g+=`<path d="M60,250 C90,230 120,240 130,270 C110,290 70,290 60,250Z" fill="#b6dc8a" stroke="${K}" stroke-width="4"/>`;
 [[330,400],[520,330],[700,420],[880,330],[1040,380],[960,430]].forEach(p=>g+=`<path d="M${p[0]-30},${p[1]+16} L${p[0]},${p[1]-26} L${p[0]+30},${p[1]+16}Z" fill="#a08b6a" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`);return g}
// ---------- yumurta ----------
function kegg(x,y,s,o={}){let g=`<ellipse rx="40" ry="52" fill="#f3ecdf" stroke="${K}" stroke-width="5"/>`;[[-14,-20,8],[12,-4,6],[-6,18,7],[18,24,5],[4,-34,5],[-22,6,4]].forEach(p=>g+=`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="#b5683a" opacity=".75"/>`);
 if(o.crack)g+=`<path d="M-38,-6 l14,8 l12,-10 l12,10 l12,-8 l14,8" fill="none" stroke="${K}" stroke-width="4" stroke-dasharray="110" stroke-dashoffset="${110*(1-o.crack)}"/>`;
 if(o.half)g=`<path d="M-40,0 A40,52 0 0 0 40,0 L28,-10 L14,2 L0,-10 L-14,2 L-28,-10Z" fill="#f3ecdf" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="-12" cy="22" r="7" fill="#b5683a" opacity=".75"/><circle cx="14" cy="30" r="5" fill="#b5683a" opacity=".75"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
// ---------- yavru (yan görünüş, sağa bakar; orijin ayak) ----------
function fluff(cx,cy,r,n=14){let d='';for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(!i)d=`M${x.toFixed(1)},${y.toFixed(1)}`;else{const m=(i-.5)/n*Math.PI*2;d+=` Q${(cx+Math.cos(m)*r*1.18).toFixed(1)},${(cy+Math.sin(m)*r*1.18).toFixed(1)} ${x.toFixed(1)},${y.toFixed(1)}`}}return d+'Z'}
function chick(x,y,s,t,o={}){const f=o.feath||0;const bob=o.still?0:Math.sin(t*3+(o.ph||0))*3;const op=o.open?Math.abs(Math.sin(t*6)):0;
 let g=`<path d="M-14,-6 l-8,8 M-14,-6 l0,10 M14,-6 l8,8 M14,-6 l0,10" stroke="${YE}" stroke-width="6" stroke-linecap="round"/>`;
 g+=`<path d="${fluff(0,-58,56)}" fill="#fbfaf5" stroke="${K}" stroke-width="4.5"/>`;
 if(f>0){g+=`<ellipse cx="-18" cy="-56" rx="${42*f+6}" ry="${30*f+4}" fill="${BR}" opacity="${Math.min(1,f*1.6)}"/>`;for(let i=0;i<5;i++)g+=`<ellipse cx="${-40+i*18}" cy="${-30-(i%2)*30}" rx="${10*f}" ry="${7*f}" fill="${BR}" opacity="${f}"/>`}
 g+=`<ellipse cx="-30" cy="-52" rx="22" ry="32" transform="rotate(-20 -30 -52)" fill="${lc('#efeadf',BR,f)}" stroke="${K}" stroke-width="4"/>`;
 if(o.crop)g+=`<circle cx="36" cy="-92" r="${16+3*Math.sin(t*5)}" fill="#ffd9a8" stroke="${K}" stroke-width="3.5"/>`;
 g+=`<g transform="translate(0,${bob})"><path d="${fluff(20,-128,38,12)}" fill="${lc('#fbfaf5','#d9c6b0',f*.6)}" stroke="${K}" stroke-width="4.5"/>`;
 g+=`<circle cx="36" cy="-136" r="8" fill="${K}"/><circle cx="38" cy="-139" r="2.5" fill="#fff"/>`;
 g+=`<path d="M50,-126 L66,${-114+op*10} L50,${-112+op*12}Z" fill="${BK}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`;
 if(op>.2)g+=`<path d="M50,-124 L62,${-118+op*5} L50,${-114+op*6}Z" fill="#e85d5d"/>`;
 g+=`<path d="M48,-136 C62,-136 74,-130 74,-118 C70,-122 62,-124 50,-122Z" fill="${BK}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M46,-138 L56,-137 L54,-124 L46,-124Z" fill="#ffe08a" stroke="${K}" stroke-width="2.5"/>`;
 if(o.tooth)g+=`<path d="M64,-134 l5,-8 l3,8Z" fill="#fff" stroke="${K}" stroke-width="2"/>`;
 g+='</g>';return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
// ---------- kartal, konmuş (yan görünüş, sağa bakar; orijin ayak) ----------
function wingShape(c,juv){return `<path d="M0,-18 C60,-32 140,-36 200,-30 L250,-26 L282,-14 L262,-6 L288,4 L262,10 L282,22 L250,24 L226,30 C160,42 80,44 0,26Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M90,-6 C140,-8 190,-6 230,0" stroke="${BR2}" stroke-width="4" fill="none"/>${juv?`<ellipse cx="190" cy="2" rx="28" ry="15" fill="#fff" opacity="${juv}"/>`:''}`}
function eagle(x,y,s,t,o={}){const juv=o.juv===true?1:(o.juv||0);const wo=o.wo||0;let g='';
 g+=`<path d="M-40,-70 L-120,40 L-74,54 L-6,-40Z" fill="${BR2}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 if(juv)g+=`<path d="M-48,-58 L-96,8 L-60,18 L-14,-36Z" fill="#fff" opacity="${juv}"/>`;
 if(wo>0){const f=Math.sin(t*9)*.5+.5;g+=`<g transform="translate(-6,-168) rotate(${-110-40*f*wo}) scale(${wo*.95},1)">${wingShape(BR2,juv)}</g>`}
 g+=`<ellipse cx="0" cy="-112" rx="66" ry="104" transform="rotate(16 0 -112)" fill="${BR}" stroke="${K}" stroke-width="5"/>`;
 g+=`<path d="M-26,-30 C-30,-6 -10,4 6,0 C30,-2 46,-10 42,-36 C36,-60 -20,-60 -26,-30Z" fill="#8f6040" stroke="${K}" stroke-width="4"/>`;
 g+=`<path d="M-8,-4 l-14,10 M-8,-4 l-4,14 M10,-2 l14,12 M10,-2 l22,4 M-12,-4 l-18,-2" stroke="${K}" stroke-width="11" stroke-linecap="round"/><path d="M-8,-4 l-14,10 M-8,-4 l-4,14 M10,-2 l14,12 M10,-2 l22,4 M-12,-4 l-18,-2" stroke="${YE}" stroke-width="6" stroke-linecap="round"/>`;
 if(wo>0){const f=Math.sin(t*9)*.5+.5;g+=`<g transform="translate(10,-168) rotate(${-60-30*f*wo}) scale(${wo},1)">${wingShape(BR,juv)}</g>`}
 else g+=`<path d="M-10,-186 C50,-196 74,-120 44,-46 L-66,36 C-80,-40 -64,-160 -10,-186Z" fill="${BR2}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-40,-60 L20,-110 M-50,-20 L10,-70 M-60,10 L-10,-30" stroke="${BR}" stroke-width="4"/>`;
 const hr=o.hr||0;
 g+=`<g transform="rotate(${hr} 30 -175)"><circle cx="50" cy="-214" r="48" fill="${BR}" stroke="${K}" stroke-width="5"/>`;
 g+=`<path d="M8,-238 C20,-268 66,-270 88,-246 C64,-250 34,-240 20,-200 C10,-210 4,-226 8,-238Z" fill="${GO}" opacity="${1-juv*.4}"/>`;
 g+=`<circle cx="72" cy="-222" r="10" fill="#c8862a" stroke="${K}" stroke-width="3"/><circle cx="74" cy="-222" r="5" fill="${K}"/><circle cx="76" cy="-225" r="2" fill="#fff"/>`;
 g+=`<path d="M48,-238 Q74,-246 98,-232" stroke="${K}" stroke-width="${o.brow?10:7}" fill="none" stroke-linecap="round"/>`;
 g+=`<path d="M90,-228 L116,-226 C138,-222 142,-200 130,-190 C128,-200 120,-204 110,-202 L90,-202Z" fill="${BK}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M86,-232 L104,-230 L104,-202 L86,-200Z" fill="${YE}" stroke="${K}" stroke-width="3"/>`;
 g+='</g>';
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
// ---------- kartal, uçan (alttan/üstten; baş yukarı, rot ile döner) ----------
function eagleFly(x,y,s,t,o={}){const juv=o.juv===true?1:(o.juv||0);const tk=o.tuck||0;const fl=o.flap?Math.sin(t*(o.sp||8))*o.flap*22:Math.sin(t*1.5)*3;
 const ws=1-tk*.62,wr=tk*55;let g='';
 g+=`<path d="M-26,56 L-50,150 Q0,168 50,150 L26,56Z" fill="${BR2}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 if(juv)g+=`<path d="M-30,70 L-44,128 Q0,140 44,128 L30,70Z" fill="#fff" opacity="${juv}"/>`;
 if(o.feet||o.carry)g+=`<path d="M-12,60 L-16,96 M12,60 L16,96" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M-12,60 L-16,96 M12,60 L16,96" stroke="${YE}" stroke-width="9" stroke-linecap="round"/>`;
 if(o.carry)g+=`<g transform="translate(0,124) rotate(90)">${hare(0,40,.55,t,{still:1})}</g>`;
 g+=`<g transform="rotate(${-fl+wr}) scale(${ws},1)">${wingShape(BR,juv)}</g><g transform="scale(-1,1) rotate(${-fl+wr}) scale(${ws},1)">${wingShape(BR,juv)}</g>`;
 g+=`<ellipse cx="0" cy="8" rx="34" ry="70" fill="${BR}" stroke="${K}" stroke-width="5"/>`;
 g+=`<circle cx="0" cy="-66" r="28" fill="${BR}" stroke="${K}" stroke-width="5"/><path d="M-24,-74 C-18,-98 18,-98 24,-74 C10,-82 -10,-82 -24,-74Z" fill="${GO}"/>`;
 g+=`<path d="M-9,-90 L0,-116 L9,-90Z" fill="${BK}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-10,-92 L10,-92 L8,-84 L-8,-84Z" fill="${YE}" stroke="${K}" stroke-width="2.5"/>`;
 g+=`<circle cx="-14" cy="-72" r="4.5" fill="${K}"/><circle cx="14" cy="-72" r="4.5" fill="${K}"/>`;
 return `<g transform="translate(${x},${y}) rotate(${o.rot||0}) scale(${s})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
// ---------- diğer ----------
function hare(x,y,s,t,o={}){const r=o.still?0:Math.sin(t*14)*24;let g=`<path d="M-30,-20 L${-70-r},${4}" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M-30,-20 L${-70-r},4" stroke="#a8896a" stroke-width="12" stroke-linecap="round"/>`;
 g+=`<path d="M30,-20 L${60+r},2" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M30,-20 L${60+r},2" stroke="#a8896a" stroke-width="9" stroke-linecap="round"/>`;
 g+=`<ellipse cx="0" cy="-44" rx="62" ry="36" fill="#b89a78" stroke="${K}" stroke-width="5"/><circle cx="-62" cy="-56" r="13" fill="#fff" stroke="${K}" stroke-width="4"/>`;
 g+=`<ellipse cx="34" cy="-120" rx="12" ry="38" transform="rotate(-22 34 -120)" fill="#b89a78" stroke="${K}" stroke-width="4"/><ellipse cx="52" cy="-118" rx="12" ry="38" transform="rotate(-8 52 -118)" fill="#b89a78" stroke="${K}" stroke-width="4"/>`;
 g+=`<circle cx="58" cy="-70" r="28" fill="#b89a78" stroke="${K}" stroke-width="5"/><circle cx="68" cy="-76" r="5" fill="${K}"/><circle cx="85" cy="-66" r="4" fill="#d98a8a"/>`;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})">${g}</g>`}
function squirrel(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,-20 C-110,-40 -110,-150 -50,-160 C-20,-160 -30,-110 -50,-100 C-40,-70 -40,-40 -30,-20Z" fill="#d07a3a" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="-40" rx="36" ry="44" fill="#d9853f" stroke="${K}" stroke-width="5"/><circle cx="16" cy="-96" r="26" fill="#d9853f" stroke="${K}" stroke-width="5"/><path d="M4,-118 l6,-20 l10,16Z" fill="#d9853f" stroke="${K}" stroke-width="4"/><circle cx="26" cy="-100" r="5" fill="${K}"/></g>`}
function marmot(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-60" rx="54" ry="64" fill="#9a7650" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="-50" rx="32" ry="40" fill="#c4a07a"/><circle cx="0" cy="-130" r="34" fill="#9a7650" stroke="${K}" stroke-width="5"/><circle cx="-26" cy="-156" r="9" fill="#9a7650" stroke="${K}" stroke-width="4"/><circle cx="26" cy="-156" r="9" fill="#9a7650" stroke="${K}" stroke-width="4"/><circle cx="-12" cy="-136" r="5" fill="${K}"/><circle cx="12" cy="-136" r="5" fill="${K}"/><ellipse cx="0" cy="-120" rx="10" ry="7" fill="#5a3a22"/><rect x="-7" y="-114" width="14" height="10" fill="#fff" stroke="${K}" stroke-width="2"/></g>`}
function apple(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-40 C40,-70 80,-20 60,20 C46,50 14,56 0,44 C-14,56 -46,50 -60,20 C-80,-20 -40,-70 0,-40Z" fill="#e5484d" stroke="${K}" stroke-width="5"/><path d="M0,-40 Q4,-60 14,-70" stroke="${K}" stroke-width="5" fill="none"/><path d="M8,-56 C30,-76 46,-62 44,-54 C30,-48 16,-50 8,-56Z" fill="#7cc55a" stroke="${K}" stroke-width="3"/></g>`}
function bed(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-160" y="-70" width="320" height="50" rx="10" fill="#7fb0e0" stroke="${K}" stroke-width="5"/><rect x="-170" y="-130" width="24" height="130" fill="#b07a48" stroke="${K}" stroke-width="5"/><rect x="146" y="-100" width="24" height="100" fill="#b07a48" stroke="${K}" stroke-width="5"/><rect x="-140" y="-96" width="80" height="30" rx="12" fill="#fff" stroke="${K}" stroke-width="4"/></g>`}
function car(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-110,-20 L-100,-60 L-50,-64 L-20,-100 L60,-100 L90,-62 L120,-56 L124,-20Z" fill="#e04f5f" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-12,-90 L54,-90 L76,-62 L-36,-62Z" fill="#bfe6ff" stroke="${K}" stroke-width="4"/><circle cx="-60" cy="-16" r="22" fill="#3d4250" stroke="${K}" stroke-width="5"/><circle cx="74" cy="-16" r="22" fill="#3d4250" stroke="${K}" stroke-width="5"/></g>`}
function pole(x,y,s,o={}){let g=`<rect x="-14" y="-420" width="28" height="420" fill="#8a5a36" stroke="${K}" stroke-width="5"/><rect x="-150" y="-420" width="300" height="22" fill="#8a5a36" stroke="${K}" stroke-width="5"/>`;
 [-130,0,130].forEach(c=>g+=`<rect x="${c-9}" y="-450" width="18" height="32" rx="5" fill="${o.safe?'#5cb85c':'#cfd8e0'}" stroke="${K}" stroke-width="4"/>`);
 g+=`<path d="M-1400,-470 Q-700,-420 -130,-450 M-1400,-460 Q-700,-410 0,-450 M130,-450 Q700,-420 1400,-470 M0,-450 Q700,-410 1400,-460" stroke="${K}" stroke-width="4" fill="none"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function bolt(x,y,s,t,a){const p=pop(t,a,.35);if(p<=0)return '';return `<g transform="translate(${x},${y}) scale(${s*p})"><path d="M10,-70 L-30,6 L0,6 L-14,70 L34,-12 L4,-12Z" fill="#ffd34d" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`}
function poison(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-60 C24,-26 44,-6 44,22 C44,50 24,64 0,64 C-24,64 -44,50 -44,22 C-44,-6 -24,-26 0,-60Z" fill="#9b6cd6" stroke="${K}" stroke-width="5"/><circle cx="-12" cy="16" r="7" fill="#fff"/><circle cx="12" cy="16" r="7" fill="#fff"/><path d="M-12,40 q12,-10 24,0" stroke="#fff" stroke-width="5" fill="none"/></g>`}
function noHunt(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="56" fill="#fff" stroke="${K}" stroke-width="5"/><circle r="30" fill="none" stroke="${K}" stroke-width="5"/><path d="M0,-50 L0,50 M-50,0 L50,0" stroke="${K}" stroke-width="5"/><circle r="64" fill="none" stroke="#e04f5f" stroke-width="12"/><path d="M-45,-45 L45,45" stroke="#e04f5f" stroke-width="12"/></g>`}
function stump(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,0 L-26,-50 L26,-50 L30,0Z" fill="#8a5a36" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="-50" rx="26" ry="9" fill="#e0b98a" stroke="${K}" stroke-width="4"/></g>`}
function foot(x,y,s,t){const g0=Math.sin(t*2)*4;let g=`<rect x="-40" y="-260" width="80" height="170" rx="30" fill="#8f6040" stroke="${K}" stroke-width="6"/><path d="M-40,-220 L40,-220 M-40,-180 L40,-180 M-40,-140 L40,-140" stroke="${BR2}" stroke-width="4"/>`;
 const T=[[-150,40],[0,70],[150,40],[0,-130]];T.forEach((p,i)=>{const ex=p[0]*.9,ey=i==3?-150:p[1];g+=`<path d="M0,-80 L${ex},${ey}" stroke="${K}" stroke-width="44" stroke-linecap="round"/><path d="M0,-80 L${ex},${ey}" stroke="${YE}" stroke-width="32" stroke-linecap="round"/>`;
  const a=Math.atan2(ey+80,ex);const tx=ex+Math.cos(a)*14,ty=ey+Math.sin(a)*14;const c=Math.cos(a+1.2),d=Math.sin(a+1.2);g+=`<path d="M${tx-c*12},${ty-d*12} Q${tx+Math.cos(a)*50},${ty+Math.sin(a)*50} ${tx+Math.cos(a)*30+c*30},${ty+Math.sin(a)*30+d*30} Q${tx+Math.cos(a)*16},${ty+Math.sin(a)*16} ${tx+c*12},${ty+d*12}Z" fill="${K}"/>`});
 return `<g transform="translate(${x},${y+g0}) scale(${s})">${g}</g>`}
function eyeBig(x,y,s,mem){let g=`<defs><clipPath id="kgoz"><circle r="150"/></clipPath></defs><circle r="210" fill="${BR}" stroke="${K}" stroke-width="6"/><path d="M-220,-170 Q0,-260 230,-150" stroke="${K}" stroke-width="26" fill="none" stroke-linecap="round"/>`;
 g+=`<circle r="150" fill="#d69a3a" stroke="${K}" stroke-width="7"/><circle r="110" fill="#e8b04a" opacity=".6"/><circle r="64" fill="${K}"/><circle cx="-40" cy="-46" r="22" fill="#fff"/><circle cx="34" cy="30" r="9" fill="#fff" opacity=".7"/>`;
 if(mem>0)g+=`<g clip-path="url(#kgoz)"><rect x="${lerp(170,-160,mem)}" y="-160" width="340" height="320" fill="#dff1ff" opacity=".6"/><path d="M${lerp(170,-160,mem)},-160 L${lerp(170,-160,mem)},160" stroke="#9ec9e8" stroke-width="6"/></g>`;
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function humanEye(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-170,0 Q0,-130 170,0 Q0,130 -170,0Z" fill="#fff" stroke="${K}" stroke-width="6"/><circle r="66" fill="#7a5a3a" stroke="${K}" stroke-width="5"/><circle r="30" fill="${K}"/><circle cx="-20" cy="-22" r="12" fill="#fff"/></g>`}
function heatCol(t,x,y0,y1){let g='';for(let i=0;i<5;i++){const q=((t*.4+i/5)%1);const y=lerp(y0,y1,q),xx=x+(i-2)*60;g+=`<path d="M${xx},${y+60} q14,-15 0,-30 q-14,-15 0,-30" fill="none" stroke="#ff8a4a" stroke-width="8" stroke-linecap="round" opacity="${(1-q)*.9}"/>`}return g}
// ================= sahneler =================
function sIntro(t){let g=vista(t);const q=ph(t,0,E(1)+.6);g+=eagleFly(lerp(300,700,q),lerp(380,300,q),1.05,t,{rot:75});
 g+=big('KARTAL',640,160,110,t,W(1,'kartal'),'#ffd34d');return g}
function sEgg(t){const n=at(t);let g='';
 if(n<=2){const C=[[ST[2],640,360,1],[W(2,'Aşağıda'),640,360,1],[E(2)+.6,480,470,2.2]];g+=cam(C,t,vista(t,{cliff:1,nest:1}));
  g+=card('YÜKSEK BİR KAYALIK',640,110,44,t,W(2,'kayalığın'),{until:W(2,'Aşağıda')});if(t>W(2,'Aşağıda'))g+=card('VADİLER, ORMANLAR, DERE',640,110,40,t,W(2,'Aşağıda'),{bg:'#bff0d8'})}
 else if(n===3){g+=ledge(t);g+=kegg(640,470,1.25);g+=qmark(860,330,.8,t,W(3,'göremiyorsun'));g+=card('HENÜZ BİR YUMURTASIN',640,110,44,t,W(3,'yumurtanın'),{bg:'#fffdf6'})}
 else{g+=ledge(t);g+=eagle(600,526,.9,t,{});const m=W(4,'baban'),q=ph(t,m-.5,E(4)+.5);if(t>m-.5)g+=eagleFly(lerp(1400,1040,q),lerp(160,240,q),.55,t,{rot:-80,carry:1});
  g+=clock(200,280,.7,t,W(4,'kırk'));g+=card('40 GÜNDEN FAZLA',640,110,44,t,W(4,'kırk'),{until:m});if(t>m)g+=card('BABAN AVLANIR',640,110,44,t,m,{bg:'#bff0d8'})}
 return g}
function sHatch(t){const n=at(t);let g='';
 if(n<=5){g+=bgFlat('#fff3dc','#ffe9c4',t);g+=nest(640,700,1.6);const k=W(5,'kırıyorsun');const sh=Math.sin(t*30)*3*(t>ST[5]?1:0);g+=`<g transform="rotate(${sh} 640 520)">${kegg(640,410,2.6,{crack:ph(t,ST[5]+.3,k)})}</g>`;
  if(t>ST[5]+.2)g+=spark(820,250,.7,t,ST[5]+.2)+spark(460,290,.6,t,ST[5]+.7);
  g+=card('ÇIT! ÇIT!',640,110,52,t,ST[5]+.1,{bg:'#ffd34d',until:W(5,'Gagandaki')});if(t>W(5,'Gagandaki'))g+=card('KABUĞU İÇERİDEN KIR',640,110,44,t,W(5,'Gagandaki'))}
 else if(n===6){g+=bgFlat('#fff3dc','#ffe9c4',t);g+=nest(640,700,1.6);g+=chick(620,560,1.9,t,{tooth:1,still:1});g+=kegg(620,560,2.6,{half:1});const k=W(6,'yumurta dişi');g+=ring(750,305,t,k,'#e04f5f',70);
  g+=card('YUMURTA DİŞİ',640,110,48,t,k,{bg:'#ffd34d',until:W(6,'düşüp')});if(t>W(6,'düşüp'))g+=card('BİRKAÇ GÜNDE DÜŞER',640,110,44,t,W(6,'düşüp'))}
 else if(n===7){g+=ledge(t);g+=chick(600,530,1.2,t,{});const a=W(7,'elmadan');if(t>a)g+=`<g transform="translate(860,470) scale(${pop(t,a)})">${apple(0,0,1)}</g>`;
  g+=card('PAMUK GİBİ TÜYLER',640,110,44,t,W(7,'Bembeyaz'),{until:W(7,'yüz gram')});if(t>W(7,'yüz gram'))g+=card('100 GRAM',640,110,50,t,W(7,'yüz gram'),{bg:'#ffd34d',until:a});if(t>a)g+=card('ELMADAN HAFİF!',640,110,48,t,a,{bg:'#ffb3b3'})}
 else{g+=turkey(t);g+=eagleFly(lerp(400,760,ph(t,ST[8],E(8)+.5)),330,.45,t,{rot:80});
  g+=card('KAYA KARTALI',640,110,48,t,W(8,'kaya kartalı'),{bg:'#ffd34d',until:W(8,'güçlü')});if(t>W(8,'güçlü'))g+=card('EN GÜÇLÜ AVCI KUŞLARDAN!',640,110,42,t,W(8,'güçlü'),{bg:'#ffb3b3'});g+=card('TÜRKİYE',640,620,42,t,W(8,'Türkiye'),{bg:'#fffdf6'})}
 return g}
function sNest(t){const n=at(t);let g='';
 if(n<=9){g+=ledge(t);g+=chick(540,530,1.2,t,{});const k=W(9,'kardeşin');if(t>k)g+=`<g transform="translate(770,530) scale(${pop(t,k)})">${chick(0,0,.8,t,{ph:2})}</g>`;
  g+=card('KARDEŞİN GELDİ',640,110,44,t,k,{until:W(9,'büyük')});if(t>W(9,'büyük'))g+=card('SEN DAHA BÜYÜKSÜN',640,110,44,t,W(9,'büyük'),{bg:'#ffd34d'})}
 else if(n===10){const C=[[ST[10],640,420,1],[E(10)+.6,640,470,1.5]];g+=cam(C,t,ledge(t)+chick(560,530,.9,t,{})+chick(740,530,.7,t,{ph:2,flip:1}));
  g+=card('KURU DALLAR',640,110,46,t,W(10,'dallardan'),{bg:'#e0b98a',until:W(10,'otlarla')});if(t>W(10,'otlarla'))g+=card('YUMUŞAK OTLAR',640,110,46,t,W(10,'otlarla'),{bg:'#bff0d8'})}
 else{g+=bgFlat('#e8f4ff','#dcecfb',t);const p=ph(t,ST[11]+.2,W(11,'büyütüyor')+1.5);g+=nest(420,560,lerp(.7,1.3,p));const a=W(11,'yatak');if(t>a)g+=`<g transform="translate(990,560) scale(${pop(t,a)})">${bed(0,0,1.25)}</g>`;
  for(let i=0;i<3;i++){const b=ST[11]+.6+i*.7;if(t>b&&t<b+1.2)g+=`<path d="M${300+i*120},${300+(t-b)*160} l80,10" stroke="#b07a48" stroke-width="10" stroke-linecap="round"/>`}
  g+=card('HER YIL YENİ DALLAR',640,110,44,t,ST[11]+.1,{until:a});if(t>a)g+=card('BİR YATAK KADAR!',640,110,48,t,a,{bg:'#ffd34d'})}
 return g}
function sFeed(t){const n=at(t);let g='';
 if(n<=12){g+=ledge(t);g+=eagle(470,526,.85,t,{hr:12+Math.sin(t*3)*6});g+=chick(720,530,1,t,{open:1,flip:1});const q=(t*.7)%1;g+=`<circle cx="${lerp(590,680,q)}" cy="${lerp(360,410,q)}" r="10" fill="#c45a4a" stroke="${K}" stroke-width="3" opacity="${q<.9?1:0}"/>`;
  g+=card('1 HAFTALIK',640,110,48,t,ST[12]+.1,{until:W(12,'minik')});if(t>W(12,'minik'))g+=card('MİNİK LOKMALAR',640,110,46,t,W(12,'minik'),{bg:'#ffd34d'})}
 else if(n===13){g+=bgFlat('#fff3dc','#ffe9c4',t);g+=chick(600,660,2.6,t,{crop:1,still:1});const k=W(13,'kursak');if(t>k)g+=arrow(960,360,720,415,'#ffd34d')+ring(694,421,t,k,'#e04f5f',60);
  g+=card('KURSAK',640,110,52,t,k,{bg:'#ffd9a8',until:W(13,'yavaş')});if(t>W(13,'yavaş'))g+=card('YAVAŞ YAVAŞ SİNDİRİLİR',640,110,44,t,W(13,'yavaş'))}
 else{g+=ledge(t,{night:1});g+=chick(720,520,.55,t,{still:1});g+=eagle(610,526,.95,t,{});g+=chick(700,528,.5,t,{still:1,op:.9});
  g+=card('SICACIK KANATLAR',640,110,46,t,W(14,'kanatlarının'),{bg:'#ffd34d'})}
 return g}
function sGrow(t){const n=at(t);let g='';
 if(n<=15){g+=bgFlat('#e8f8df','#d8f0cc',t);g+=chick(620,640,2.3,t,{feath:ph(t,W(15,'koyu')-.5,E(15)+.5)*.6,still:1});
  g+=card('3 HAFTALIK',640,110,48,t,ST[15]+.1,{until:W(15,'koyu')});if(t>W(15,'koyu'))g+=card('İLK KAHVERENGİ TÜYLER',640,110,44,t,W(15,'koyu'),{bg:'#e0b98a'})}
 else if(n===16){g+=ledge(t);const wo=t>W(16,'kanatlarını')?Math.max(0,Math.sin((t-W(16,'kanatlarını'))*2.5)):0;g+=eagle(640,526,.95,t,{juv:1,wo});
  g+=card('6 HAFTALIK',640,660,46,t,ST[16]+.1,{until:W(16,'büyüdün')});if(t>W(16,'büyüdün'))g+=card('ANNENE YAKLAŞTIN!',640,660,44,t,W(16,'büyüdün'),{bg:'#ffd34d'})}
 else if(n===17){g+=ledge(t);g+=`<path d="M690,530 C700,505 740,500 760,520 C770,532 740,540 690,530Z" fill="#c45a4a" stroke="${K}" stroke-width="4"/>`;g+=eagle(600,526,.95,t,{juv:1,hr:t>W(17,'Ayağınla')?28+Math.sin(t*6)*10:10});
  g+=card('KENDİN PARÇALA',640,110,46,t,W(17,'parçalamayı'),{until:W(17,'Ayağınla')});if(t>W(17,'Ayağınla'))g+=card('AYAĞINLA TUT, GAGANLA KOPAR',640,110,40,t,W(17,'Ayağınla'),{bg:'#ffd34d'})}
 else{g+=ledge(t);const hop=Math.abs(Math.sin(t*4))*36;g+=eagle(640,526-hop,.95,t,{juv:1,wo:.9});if(t>W(18,'kaslar'))g+=ring(640,400-hop,t,W(18,'kaslar'),'#ffd34d',70);
  g+=card('UÇUŞ ANTRENMANI',640,660,46,t,W(18,'antrenmanın'),{bg:'#bff0d8',until:W(18,'kaslar')});if(t>W(18,'kaslar'))g+=card('KASLAR GÜÇLENİYOR',640,660,44,t,W(18,'kaslar'),{bg:'#ffd34d'})}
 return g}
function sFly(t){const n=at(t);let g='';
 if(n<=19){const C=[[ST[19],640,360,1],[E(19)+.6,480,460,2.1]];g+=cam(C,t,vista(t,{cliff:1,nest:1})+eagle(480,500,.33,t,{juv:1}));
  g+=card('10 HAFTALIK',640,110,48,t,ST[19]+.1,{until:W(19,'Büyük')});if(t>W(19,'Büyük'))g+=card('BÜYÜK GÜN!',640,110,52,t,W(19,'Büyük'),{bg:'#ffd34d'})}
 else if(n===20){const j=W(20,'boşluğa');let inner=vista(t,{cliff:1,nest:1});
  if(t<j)inner+=eagle(480,500,.33,t,{juv:1,wo:ph(t,W(20,'kanatlarını'),W(20,'kanatlarını')+.6)});else{const q=ph(t,j,E(20)+.6);inner+=eagleFly(lerp(500,880,q),lerp(430,400,q)+Math.sin(q*9)*20,.42,t,{juv:1,rot:95,flap:1,sp:10})}
  g+=cam([[ST[20],560,440,1.7],[j,560,440,1.7],[E(20)+.6,640,380,1.15]],t,inner+wind(t,180));
  g+=card('RÜZGÂRA DÖN',640,110,44,t,W(20,'Rüzgâra'),{until:j});if(t>j)g+=card('ATLA!',640,110,56,t,j,{bg:'#ffd34d'})}
 else if(n===21){g+=vista(t);g+=rock(1020,620,1);const l=W(21,'konmayı')+.4,q=ph(t,ST[21],l);
  if(q<1)g+=eagleFly(lerp(120,1010,q),lerp(260,470,q)+Math.sin(q*14)*45,.5,t,{juv:1,rot:90+Math.sin(t*7)*22,flap:1,sp:11});else g+=eagle(1010,496,.5,t,{juv:1});
  g+=card('SALLANTILI İLK UÇUŞ',640,110,44,t,W(21,'sallantılı'),{until:W(21,'konmayı')});if(t>W(21,'konmayı'))g+=card('BAŞARDIN!',640,110,52,t,W(21,'konmayı'),{bg:'#ffd34d'})}
 else{g+=vista(t);g+=rock(360,640,1);g+=eagle(360,516,.5,t,{juv:1});const q=ph(t,ST[22],W(22,'izleyerek'));g+=eagleFly(lerp(1300,620,q),lerp(220,300,q),.55,t,{rot:-90,carry:q<1});
  if(t>W(22,'izleyerek'))g+=eagleFly(lerp(620,900,ph(t,W(22,'izleyerek'),E(22)+.5)),lerp(300,560,ph(t,W(22,'izleyerek'),E(22)+.5)),.55,t,{rot:150,tuck:.8,op:1});
  g+=card('AYLARCA YİYECEK',640,110,46,t,W(22,'aylarca'),{until:W(22,'izleyerek')});if(t>W(22,'izleyerek'))g+=card('İZLE VE ÖĞREN',640,110,46,t,W(22,'izleyerek'),{bg:'#bff0d8'})}
 return g}
function sYoung(t){const n=at(t);let g='';
 if(n<=23){g+=skyBg(t)+farMts({h:720});g+=eagleFly(640,380,1.3,t,{juv:1});const k=W(23,'beyaz');if(t>k){g+=ring(393,383,t,k,'#e04f5f',70)+ring(887,383,t,k+.2,'#e04f5f',70)+ring(640,510,t,k+.4,'#e04f5f',70)}
  g+=card('BEYAZ LEKELER',640,110,46,t,k,{bg:'#fffdf6',until:W(23,'genç')});if(t>W(23,'genç'))g+=card('GENÇ KARTAL İŞARETİ',640,110,44,t,W(23,'genç'),{bg:'#ffd34d'})}
 else if(n===24){g+=vista(t);const d0=W(24,'ilk avını'),m=W(24,'boşa');const hx=lerp(500,1100,ph(t,ST[24],E(24)+.5));g+=hare(hx,650,.55,t,{});
  const q=ph(t,d0,m);let ex,ey;if(t<m){ex=lerp(200,hx-20,q);ey=lerp(200,600,q)}else{const r=ph(t,m,E(24)+.5);ex=lerp(hx-20,hx+200,r);ey=lerp(600,250,r)}
  g+=eagleFly(ex,ey,.5,t,{juv:1,rot:t<m?125:40,tuck:t<m&&t>d0?.8:0,feet:t<m&&q>.7});if(t>m)g+=xmark(hx-120,520,.6,t,m);
  g+=card('4 AYLIK',640,110,48,t,ST[24]+.1,{until:d0});if(t>d0)g+=card('İLK AV DENEMESİ',640,110,44,t,d0,{until:W(24,'vazgeçmiyorsun')});if(t>W(24,'vazgeçmiyorsun'))g+=card('VAZGEÇME!',640,110,52,t,W(24,'vazgeçmiyorsun'),{bg:'#ffd34d'})}
 else{g+=vista(t,{sky:'#f9dfb8',g1:'#d9b25e',tree:'#c9702e',cliff:1,nest:1});g+=eagle(470,500,.3,t,{});g+=eagle(380,402,.3,t,{});const q=ph(t,W(25,'ayrılıp'),E(25)+.8);g+=eagleFly(lerp(560,1100,q),lerp(330,220,q),.45,t,{juv:1,rot:80});
  for(let i=0;i<8;i++){const u=((t*.25+i/8)%1);g+=`<g transform="translate(${(i*157+u*200)%1280},${lerp(-30,720,u)}) rotate(${t*90+i*40})"><path d="M0,0 C10,-14 30,-14 40,0 C30,14 10,14 0,0Z" fill="${i%2?'#e07a2e':'#d9a83a'}" stroke="${K}" stroke-width="3"/></g>`}
  g+=card('SONBAHAR · 6 AYLIK',640,110,44,t,ST[25]+.1,{until:W(25,'ayrılıp')});if(t>W(25,'ayrılıp'))g+=card('KENDİ YOLUNU ÇİZ',640,110,46,t,W(25,'ayrılıp'),{bg:'#ffd34d'})}
 return g}
function sEyes(t){const n=at(t);let g='';
 if(n<=26){const c=W(26,'insanın');if(t<c){g+=cam([[ST[26],640,360,1],[c,740,330,1.8]],t,skyBg(t)+farMts({h:720})+eagle(600,720,1.5,t,{}))}
  else{g+=bgFlat('#e8f4ff','#dcecfb',t);g+=humanEye(340,400,.95)+`<g transform="translate(920,400) scale(.78)">${eyeBig(0,0,1,0)}</g>`;g+=card('İNSAN',340,580,40,t,c,{bg:'#fffdf6'})+card('KARTAL',920,580,40,t,c+.3,{bg:'#ffd34d'})}
  g+=card('EN BÜYÜK GÜCÜN: GÖZLER',640,110,42,t,ST[26]+.2,{until:c});if(t>c)g+=card('İNSAN GÖZÜ KADAR BÜYÜK!',640,110,42,t,c,{bg:'#ffd34d'})}
 else if(n===27){g+=vista(t);g+=eagleFly(260,240,.6,t,{rot:150});const k=W(27,'tavşanı');g+=hare(1000,650,.28,t,{still:1});
  if(t>W(27,'Gökyüzünde'))g+=`<path d="M290,280 L990,620" stroke="#fff" stroke-width="6" stroke-dasharray="14 16" stroke-dashoffset="${-t*40}"/>`;if(t>k)g+=ring(1010,630,t,k,'#e04f5f',60);
  g+=card('KAT KAT KESKİN!',640,110,46,t,W(27,'kat kat'),{bg:'#ffd34d',until:k});if(t>k)g+=card('UZAKTAKİ TAVŞANI GÖR',640,110,44,t,k,{bg:'#bff0d8'})}
 else if(n===28){g+=skyBg(t,{sx:1120,sy:120});const k=W(28,'kaş');for(let i=0;i<3;i++)g+=`<path d="M${1070-i*30},${160+i*20} L${700-i*10},${330+i*10}" stroke="#ffd34d" stroke-width="7" stroke-linecap="round" opacity="${t>k?.7:0}"/>`;
  g+=eagle(520,820,2,t,{brow:t>k});if(t>k)g+=ring(666,345,t,k,'#e04f5f',80);
  g+=card('KAŞ GİBİ KEMİK',640,110,46,t,k,{until:W(28,'şapka')});if(t>W(28,'şapka'))g+=card('GÜNEŞ SİPERİ GİBİ!',640,110,46,t,W(28,'şapka'),{bg:'#ffd34d'})}
 else{g+=bgFlat('#e8f4ff','#dcecfb',t);const k=W(29,'Saydam');const mem=t>k?Math.max(0,Math.sin((t-k)*2.4)):0;g+=eyeBig(640,400,1,mem);
  g+=card('ÜÇÜNCÜ GÖZ KAPAĞI',640,110,44,t,W(29,'üçüncü'),{bg:'#dff1ff',until:W(29,'temizliyor')});if(t>W(29,'temizliyor'))g+=card('TEMİZLER VE KORUR',640,110,44,t,W(29,'temizliyor'),{bg:'#bff0d8'})}
 return g}
function sSoar(t){const n=at(t);let g='';
 if(n<=30){g+=vista(t);const a=t*.5;g+=eagleFly(640+Math.cos(a)*240,320+Math.sin(a)*60,.7,t,{rot:a*57.3+180});g+=qmark(1080,380,.7,t,W(30,'nasıl'));
  g+=card('1 YAŞINDA',640,110,48,t,ST[30]+.1,{until:W(30,'çırpmadan')});if(t>W(30,'çırpmadan'))g+=card('KANAT ÇIRPMADAN SÜZÜL',640,110,44,t,W(30,'çırpmadan'),{bg:'#ffd34d'})}
 else if(n===31){g+=vista(t,{sx:180,sy:130});g+=heatCol(t,640,620,180);const a=t*1.3,p=ph(t,ST[31],E(31)+.5);const x=640+Math.cos(a)*200,y=lerp(520,230,p)+Math.sin(a)*50;const hd=Math.atan2(Math.cos(a)*50,-Math.sin(a)*200)*57.3+90;
  g+=eagleFly(x,y,.5,t,{rot:hd});g+=card('SICAK HAVA YÜKSELİR',640,110,44,t,W(31,'ısınan'),{bg:'#ffd0b0',until:W(31,'daireler')});if(t>W(31,'daireler'))g+=card('DAİRELER ÇİZ, YÜKSEL!',640,110,44,t,W(31,'daireler'),{bg:'#ffd34d'})}
 else{g+=skyBg(t,{sx:200});g+=`<path d="M480,720 L980,220 L1120,260 L1280,240 L1280,720Z" fill="${RK}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M980,220 L940,262 L1010,262Z" fill="#fff"/>`;
  for(let i=0;i<4;i++){const q=((t*.45+i/4)%1),yy=440+i*60;g+=`<path d="M${lerp(-100,500,q)},${yy} q120,0 ${200},${-140}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="${.8*(1-q)}"/>`}
  const p=ph(t,ST[32],E(32)+.5);g+=eagleFly(lerp(560,720,p),lerp(520,190,p),.5,t,{rot:40});
  g+=card('RÜZGÂR SENİ YUKARI İTER',640,110,42,t,W(32,'rüzgâr'),{until:W(32,'kilometrelerce')});if(t>W(32,'kilometrelerce'))g+=card('AZ ENERJİ, UZUN YOL',640,110,44,t,W(32,'kilometrelerce'),{bg:'#bff0d8'})}
 return g}
function sHunt(t){const n=at(t);let g='';
 if(n<=33){g+=vista(t);g+=hare(900,650,.5,t,{still:1});const d=W(33,'dalıyorsun'),q=ph(t,d,E(33)+.5);g+=ring(905,620,t,W(33,'tavşan'),'#e04f5f',60);
  g+=eagleFly(lerp(300,820,q),lerp(200,560,q),lerp(.6,.5,q),t,{rot:t<d?100:125,tuck:t>d?1:0});
  g+=card('BİR TAVŞAN!',640,110,46,t,W(33,'tavşan'),{until:d});if(t>d)g+=card('DALIŞ!',640,110,56,t,d,{bg:'#ffd34d'})}
 else if(n===34){g+=skyBg(t,{sun:0});for(let i=0;i<10;i++){const q=((t*1.6+i/10)%1);g+=`<path d="M${(i*131)%1280},${lerp(-100,820,q)} l-60,-120" stroke="#fff" stroke-width="6" opacity=".7" stroke-linecap="round"/>`}
  g+=`<rect y="600" width="1280" height="120" fill="#7a7f8a" stroke="${K}" stroke-width="5"/><path d="M0,660 L1280,660" stroke="#fff" stroke-width="8" stroke-dasharray="60 40" stroke-dashoffset="${t*120}"/>`;
  g+=car(lerp(120,600,ph(t,ST[34],E(34)+.5)),650,.9);const q=ph(t,ST[34],E(34)+.5);g+=eagleFly(lerp(380,1080,q),lerp(160,470,q),.6,t,{rot:120,tuck:1});
  g+=card('200+ KM/SAAT',640,110,50,t,W(34,'iki yüz'),{bg:'#ffd34d',until:W(34,'Otoyoldaki')});if(t>W(34,'Otoyoldaki'))g+=card('ARABALARDAN HIZLI!',640,110,46,t,W(34,'Otoyoldaki'),{bg:'#ffb3b3'})}
 else if(n===35){g+=bgFlat('#fff3dc','#ffe9c4',t);g+=foot(640,470,1.3,t);g+=xmark(220,300,.6,t,W(35,'değil'));const k=W(35,'dört');[[465,520],[640,560],[815,520],[640,250]].forEach((p,i)=>{if(t>k+i*.3)g+=big(String(i+1),p[0],p[1]-70,54,t,k+i*.3,'#fff')});
  g+=card('ASIL SİLAH: AYAKLAR',640,110,44,t,W(35,'ayakların'),{until:k});if(t>k)g+=card('4 PARMAK, KESKİN PENÇELER',640,110,40,t,k,{bg:'#ffd34d'})}
 else if(n===36){g+=vista(t);const q=ph(t,ST[36],E(36)+.5);g+=eagleFly(lerp(200,1000,q),lerp(330,260,q),.6,t,{rot:85,carry:1});
  g+=card('SIMSIKI YAKALA',640,110,46,t,W(36,'sımsıkı'),{until:W(36,'Gaganı')});if(t>W(36,'Gaganı'))g+=card('GAGA PARÇALAMAK İÇİN',640,110,42,t,W(36,'Gaganı'),{bg:'#bff0d8'})}
 else{const C=[[ST[37],640,360,1],[W(37,'parmaklarına'),650,540,2.2],[E(37)+.6,650,540,2.2]];g+=cam(C,t,ledge(t,{nest:0})+eagle(640,600,1.2,t,{}));
  g+=card('PARMAKLARA KADAR TÜY',640,110,42,t,W(37,'parmaklarına'),{until:W(37,'çizmeler')});if(t>W(37,'çizmeler'))g+=card('TÜYLÜ ÇİZMELER!',640,110,48,t,W(37,'çizmeler'),{bg:'#ffd34d'})}
 return g}
function sFood(t){const n=at(t);let g='';
 if(n<=38){const w=W(38,'Kışın');if(t<w){g+=bgFlat('#e8f8df','#d8f0cc',t);const A=[[W(38,'tavşanlar'),c=>hare(300,520,.9,t,{still:1})],[W(38,'sincaplar'),c=>squirrel(660,520,1.2)],[W(38,'dağ sıçanları'),c=>marmot(1000,520,1.1)]];
   A.forEach(([a,f],i)=>{if(t>a)g+=`<g transform="translate(${[300,660,1000][i]},430) scale(${pop(t,a)}) translate(${-[300,660,1000][i]},-430)">${f()}</g>`});
   g+=card('TAVŞAN',300,620,36,t,A[0][0])+card('SİNCAP',660,620,36,t,A[1][0])+card('DAĞ SIÇANI',1000,620,36,t,A[2][0]);g+=card('EN SEVDİKLERİN',640,110,44,t,ST[38]+.1,{bg:'#ffd34d'})}
  else{g+=skyBg(t,{sky:'#dfe8f2',sun:0})+farMts({h:600,c:'#c9d6e6'});g+=`<path d="M0,580 Q640,540 1280,590 L1280,720 L0,720Z" fill="#fff" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<30;i++){const q=((t*.2+i/30)%1);g+=`<circle cx="${(i*97+Math.sin(t+i)*20)%1280}" cy="${lerp(-10,720,q)}" r="5" fill="#fff"/>`}
   g+=eagle(640,600,1,t,{});g+=card('KIŞ: YİYECEK AZ',640,110,44,t,w,{bg:'#dfe8f2',until:W(38,'temizliyorsun')});if(t>W(38,'temizliyorsun'))g+=card('DOĞAYI TEMİZLERSİN',640,110,44,t,W(38,'temizliyorsun'),{bg:'#bff0d8'})}}
 else{g+=skyBg(t)+farMts({h:720});const j=1-ph(t,W(39,'azalıyor'),E(39)+.3)*.85;g+=eagleFly(640,380,1.2,t,{juv:j});
  g+=card('3 YAŞINDA',640,110,48,t,ST[39]+.1,{until:W(39,'azalıyor')});if(t>W(39,'azalıyor'))g+=card('LEKELER AZALIYOR',640,110,44,t,W(39,'azalıyor'),{bg:'#e0b98a'})}
 return g}
function sAdult(t){const n=at(t);let g='';
 if(n<=40){const k=W(40,'altın');g+=cam([[ST[40],640,360,1],[k-.3,640,360,1],[k+.8,650,250,1.9],[E(40)+.6,650,250,1.9]],t,ledge(t,{nest:0})+eagle(600,580,1.4,t,{}));if(t>k)g+=ring(560,230,t,k+.8,'#ffd34d',90);
  g+=card('5 YAŞINDA: YETİŞKİN!',640,110,44,t,W(40,'Beş'),{bg:'#ffd34d',until:k});if(t>k)g+=card('ALTIN SARISI ENSE',640,640,44,t,k,{bg:GO})}
 else if(n===41){g+=skyBg(t)+farMts({h:720});g+=eagleFly(360,330,.8,t,{});g+=ruler(132,588,470,t,W(41,'iki metre'),'2 METRE');const k=W(41,'insandan');if(t>k)g+=`<g transform="translate(980,700) scale(${pop(t,k)})">${person(0,0,1.5,'#e04f5f',1)}</g>`;
  g+=card('İNSANDAN BİLE GENİŞ!',640,110,44,t,k,{bg:'#ffd34d'})}
 else{g+=ledge(t,{nest:0});g+=eagle(440,600,1.2,t,{});const m=W(42,'erkeklerden');if(t>m)g+=`<g transform="translate(880,600) scale(${pop(t,m)}) translate(-880,-600)">${eagle(880,600,.85,t,{flip:1})}</g>`;
  g+=card('DİŞİ',460,250,40,t,W(42,'dişisin'),{bg:'#f4a6c6'});if(t>m)g+=card('ERKEK',880,330,40,t,m,{bg:'#9fd8ff'});g+=card('DİŞİLER DAHA BÜYÜK',640,90,42,t,W(42,'daha büyük'),{bg:'#ffd34d'})}
 return g}
function sMate(t){const n=at(t);let g='';
 if(n<=43){g+=vista(t);const p=ph(t,ST[43],E(43)+.5);for(let i=0;i<2;i++){const x=lerp(100,1100,p)-i*170,y=320+Math.sin(p*14-i*1.2)*110;g+=eagleFly(x,y,i?.42:.5,t,{rot:90-Math.cos(p*14-i*1.2)*45})}
  g+=card('BİR ERKEK KARTAL',640,110,44,t,W(43,'erkek'),{until:W(43,'kur')});if(t>W(43,'kur'))g+=card('KUR DANSI',640,110,52,t,W(43,'kur'),{bg:'#f4a6c6'})}
 else if(n===44){g+=ledge(t,{nest:0});g+=eagle(440,600,1.05,t,{});g+=eagle(860,600,.85,t,{flip:1});g+=heart(650,240,1,t,W(44,'ömür')-.5);
  g+=card('BİR ÖMÜR BOYU',640,110,48,t,W(44,'ömür'),{bg:'#f4a6c6'})}
 else if(n===45){g+=vista(t,{cliff:1,nest:1});const k=W(45,'birkaç');[[480,528],[830,540],[1120,520]].forEach((p,i)=>{if(i&&t>k+i*.3)g+=`<g transform="translate(${p[0]},${p[1]}) scale(${pop(t,k+i*.3)})">${nest(0,0,.45)}</g>`;if(t>k+i*.3)g+=ring(p[0],p[1]-20,t,k+i*.3,'#ffd34d',50)});
  if(t>W(45,'bölge'))g+=`<ellipse cx="760" cy="470" rx="${560*ph(t,W(45,'bölge'),W(45,'bölge')+1)}" ry="${200*ph(t,W(45,'bölge'),W(45,'bölge')+1)}" fill="none" stroke="#ffd34d" stroke-width="8" stroke-dasharray="24 18"/>`;
  g+=eagleFly(760,220,.4,t,{rot:80});g+=card('SİZİN BÖLGENİZ',640,110,44,t,W(45,'bölge'),{until:k});if(t>k)g+=card('BİRKAÇ YUVA',640,110,46,t,k,{bg:'#ffd34d'})}
 else if(n===46){g+=ledge(t);const a=W(46,'iki yumurta'),s=W(46,'sıra sende'),m=W(46,'eşin');if(t<s+.3){[580,700].forEach((x,i)=>{if(t>a+i*.3)g+=`<g transform="translate(${x},468) scale(${pop(t,a+i*.3)})">${kegg(0,0,1)}</g>`})}
  if(t>s)g+=`<g opacity="${ph(t,s,s+.4)}">${eagle(610,526,.9,t,{})}</g>`;if(t>m){const q=ph(t,m,E(46)+.4);g+=eagleFly(lerp(1400,1050,q),lerp(150,230,q),.5,t,{rot:-80,carry:1})}
  g+=card('2 YUMURTA',640,110,48,t,a,{bg:'#fffdf6',until:s});if(t>s)g+=card('SIRA SENDE!',640,110,48,t,s,{bg:'#ffd34d',until:m});if(t>m)g+=card('EŞİN AVLANIR',500,110,44,t,m,{bg:'#bff0d8'})}
 else{g+=vista(t);g+=eagleFly(640+Math.cos(t*.5)*200,300,.7,t,{rot:Math.cos(t*.5)>0?100:80});g+=clock(1080,420,.7,t,ST[47]+.2);
  g+=card('20 YILDAN FAZLA',640,110,46,t,W(47,'yirmi'),{until:W(47,'otuz')});if(t>W(47,'otuz'))g+=card('EN YAŞLILAR 30 YAŞINDA!',640,110,42,t,W(47,'otuz'),{bg:'#ffd34d'})}
 return g}
function sDanger(t){const n=at(t);let g='';
 if(n<=48){g+=vista(t,{sky:'#d6dde3',sun:0});g+=pole(820,700,1);const k=W(48,'akıma');const q=ph(t,ST[48],k);g+=eagleFly(lerp(200,700,q),lerp(200,260,q),.45,t,{rot:95,flap:t>k?1:0,sp:14});
  g+=bolt(760,200,1,t,k);g+=card('ELEKTRİK DİREKLERİ',640,110,44,t,W(48,'elektrik'),{bg:'#ffb3b3',until:k});if(t>k)g+=card('ÇOK TEHLİKELİ!',640,110,48,t,k,{bg:'#ffb3b3'})}
 else{g+=bgFlat('#eceff2','#e0e4e8',t);const a=W(49,'zehirli'),b=W(49,'kaçak'),c=W(49,'küçülüyor');
  if(t>a)g+=`<g transform="translate(260,360) scale(${pop(t,a)})">${poison(0,0,1.6)}</g>`;if(t>b)g+=`<g transform="translate(640,360) scale(${pop(t,b)})">${noHunt(0,0,1.5)}</g>`;if(t>c)g+=`<g transform="translate(1020,360) scale(${pop(t,c)})">${stump(-60,90,1.3)+stump(60,90,1.3)+stump(0,30,1)}</g>`;
  g+=card('ZEHİRLİ YEM',260,560,36,t,a,{bg:'#d9c6f5'})+card('KAÇAK AV',640,560,36,t,b,{bg:'#ffb3b3'})+card('AZALAN DOĞA',1020,560,36,t,c,{bg:'#e0b98a'});g+=card('KARTALLAR ZOR DURUMDA',640,110,44,t,ST[49]+.1,{bg:'#ffb3b3'})}
 return g}
const REC=[[sHatch,()=>W(7,'yüz gram'),51,'yuvada'],[sFly,()=>W(20,'boşluğa')+1.4,51,'uçtun'],[sEyes,()=>W(27,'tavşanı')+.6,52,'gözlerinle'],[sSoar,()=>E(31)-.5,52,'süzüldün'],[sHunt,()=>W(35,'dört')+1.5,52,'pençelerinle']];
function sRecap(t){let g=bgFlat('#fff3dc','#ffe9c4',t);const sc=t<ST[52]-.3?51:52;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const n=arr.length,gap=400,ww=gap-40,hh=ww*9/16,x=(1280-n*gap)/2+i*gap+20,y=250;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[50]);g+=eagleFly(640,620,.3,t,{rot:90});return g}
function sProtect(t){const n=at(t);let g='';
 if(n<=53){const e=W(53,'Elektrik');g+=vista(t);g+=pole(780,700,1,{safe:t>e});g+=eagle(780,282,.5,t,{flip:1});if(t>e)g+=tick(1000,260,.9,t,e);g+=heart(400,300,.9,t,W(53,'koruma'));
  g+=card('KORUMA ALTINDA',640,110,46,t,W(53,'koruma'),{bg:'#bff0d8',until:e});if(t>e)g+=card('GÜVENLİ ELEKTRİK HATLARI',640,110,40,t,e,{bg:'#ffd34d'})}
 else{const y=W(54,'Yaralı');g+=vista(t,{cliff:1,nest:1});g+=eagle(480,500,.3,t,{});g+=person(1000,700,1,'#5cb85c');g+=tick(1000,380,.8,t,W(54,'uzak dur'));if(t>y)g+=person(1150,700,1.15,'#e0a04f');
  g+=card('UZAKTAN İZLE',640,110,46,t,W(54,'uzak dur'),{bg:'#bff0d8',until:y});if(t>y)g+=card('YARALI KUŞ? BÜYÜĞÜNE SÖYLE',640,110,40,t,y,{bg:'#ffd34d'})}
 return g}
function sFinal(t){const C=[[ST[55],640,380,1],[E(55),640,360,1.06],[TOT,640,350,1.12]];const a=t*.45;
 let inner=`<rect x="-600" y="-600" width="2480" height="1920" fill="#bfe3ff"/>`+vista(t,{sx:1080});inner+=eagleFly(640+Math.cos(a)*230,330+Math.sin(a)*50,.8,t,{rot:a*57.3+180});
 let g=cam(C,t,inner);
 if(t<ST[56])g+=card('GÖKLERİN HÂKİMİ',640,110,46,t,ST[55]+.2,{bg:GO});g+=card('SEN BİR KARTALSIN!',640,110,52,t,W(56,'Çünkü'),{bg:'#ffd34d'});return g}
function kartResmi(){const t=3;return `${vista(t)}${eagleFly(640,410,1.15,t,{rot:0})}${big('SEN BİR KARTALSIN!',640,130,72,t,0,'#ffd34d')}`}
function LBL(t){const L=[2,5,9,12,15,19,23,26,30,33,38,40,43,48];if(t<B(2))return 'GİRİŞ';if(t>=B(55))return 'FİNAL';let k=0;for(let i=0;i<L.length;i++)if(t>=B(L[i]))k=i+1;return 'SEVİYE '+k}
// ================= kurgu =================
const SH=[[0,sIntro],[B(2),sEgg,'fade'],[B(5),sHatch,'iris'],[B(9),sNest,'fade'],[B(12),sFeed,'push'],[B(15),sGrow,'fade'],[B(19),sFly,'iris'],[B(23),sYoung,'fade'],[B(26),sEyes,'zoom'],[B(30),sSoar,'fade'],[B(33),sHunt,'push'],[B(38),sFood,'fade'],[B(40),sAdult,'iris'],[B(43),sMate,'fade'],[B(48),sDanger,'push'],[B(50),sRecap,'iris'],[B(53),sProtect,'fade'],[B(55),sFinal,'fade']];
