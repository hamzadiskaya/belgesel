// ================= karga (Corvus corone / cornix) =================
const at=t=>{let i=1;while(i<DUR.length&&t>=ST[i+1]-.3)i++;return i};
const CB='#2e3342',CB2='#1f2330',SHN='#6f86c9',GY='#aab0b9',BRN='#8a6038';
function person(x,y,s,c='#5aa5c9',o={}){const hair=o.hair||'#5a3a22';const A=o.arms?`<path d="M-30,-160 L-110,${o.arms===2?-230:-160} M30,-160 L110,${o.arms===2?-230:-160}" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M-30,-160 L-110,${o.arms===2?-230:-160} M30,-160 L110,${o.arms===2?-230:-160}" stroke="#f3c9a0" stroke-width="12" stroke-linecap="round"/>`:'';
 const mouth=o.frown?`<path d="M-8,-194 q8,-6 16,0" stroke="${K}" stroke-width="3" fill="none"/>`:`<path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})">${A}<circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="${hair}" stroke="${K}" stroke-width="3"/>${o.hat?`<path d="M-36,-232 L36,-232 L24,-262 L-24,-262Z" fill="${o.hat}" stroke="${K}" stroke-width="4"/>`:''}<circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/>${o.frown?`<path d="M-18,-224 L-4,-220 M18,-224 L4,-220" stroke="${K}" stroke-width="3"/>`:''}${mouth}<rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function caw(x,y,s,t,a,txt='GAK!'){const p=pop(t,a,.3);if(p<=0)return '';const w=Math.sin((t-a)*10)*3;return `<g transform="translate(${x},${y}) scale(${s*p}) rotate(${w})"><path d="M-80,-40 Q0,-70 80,-40 Q100,0 80,30 Q20,50 -10,40 L-40,70 L-34,36 Q-90,30 -96,0 Q-100,-24 -80,-40Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><text y="12" text-anchor="middle" font-size="40" fill="${K}">${txt}</text></g>`}
// ---------- arka planlar ----------
function skyBg(t,o={}){let g=`<rect width="1280" height="720" fill="${o.sky||'#bfe3ff'}"/>`;if(o.sun!==0)g+=`<circle cx="${o.sx||1100}" cy="${o.sy||110}" r="54" fill="#fff3a6" stroke="${K}" stroke-width="4"/>`;
 for(let i=0;i<3;i++)g+=`<ellipse cx="${((i*470+t*14)%1700)-200}" cy="${80+i*55}" rx="110" ry="26" fill="#fff" opacity=".85"/>`;return g}
function bush(x,y,s,c='#5aa04f'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-120,0 C-150,-60 -90,-110 -40,-90 C-20,-150 60,-150 70,-90 C120,-110 160,-50 120,0Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>`}
function park(t,o={}){let g=skyBg(t,o);
 g+=`<path d="M0,470 Q150,420 300,460 T620,450 T940,455 T1280,440 L1280,600 L0,600Z" fill="${o.far||'#8cc47a'}" stroke="${K}" stroke-width="4"/>`;
 if(o.city)g+=[[60,300],[200,250],[330,330],[880,280],[1010,230],[1150,310]].map(b=>`<rect x="${b[0]}" y="${b[1]}" width="110" height="${470-b[1]}" fill="#c7cfdb" stroke="${K}" stroke-width="4"/>`+[0,1,2].map(r=>`<rect x="${b[0]+20}" y="${b[1]+20+r*50}" width="22" height="26" fill="#fff6c8" stroke="${K}" stroke-width="2"/><rect x="${b[0]+66}" y="${b[1]+20+r*50}" width="22" height="26" fill="#fff6c8" stroke="${K}" stroke-width="2"/>`).join('')).join('');
 [[140,470,.7],[420,460,.55],[980,455,.65],[1180,450,.5]].forEach(b=>g+=bush(b[0],b[1],b[2],'#4f9248'));
 g+=`<path d="M0,560 Q320,530 640,560 T1280,550 L1280,720 L0,720Z" fill="${o.g||'#9fd77e'}" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<14;i++){const x=(i*97)%1280,y=600+(i*37)%100;g+=`<path d="M${x},${y} l6,-16 l6,16 M${x+12},${y} l6,-12" stroke="#5d9a45" stroke-width="4" fill="none" stroke-linecap="round"/>`}
 return g}
function branch(x,y,len,o={}){return `<path d="M${x-len/2},${y+8} Q${x},${y-10} ${x+len/2},${y+4}" stroke="${K}" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M${x-len/2},${y+8} Q${x},${y-10} ${x+len/2},${y+4}" stroke="${o.c||BRN}" stroke-width="24" fill="none" stroke-linecap="round"/>`}
function nest(x,y,s){let g=`<path d="M-230,0 Q-250,-40 -200,-52 L200,-52 Q250,-40 230,0 Q0,46 -230,0Z" fill="#6e4a2a" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
 for(let i=0;i<18;i++){const x1=-230+(i*53)%430,y1=-48+(i*17)%44,x2=x1+60+(i%3)*24,y2=y1+((i%2)?14:-12);g+=`<path d="M${x1},${y1} L${x2},${y2}" stroke="${i%2?'#4d321b':'#a07045'}" stroke-width="7" stroke-linecap="round"/>`}
 g+=`<ellipse cx="0" cy="-50" rx="175" ry="16" fill="#9a8a6a" stroke="${K}" stroke-width="4"/>`;return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function leaves(x,y,r,c='#4f9a4a'){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${K}" stroke-width="5"/>`}
function tree(x,y,s,o={}){let g=`<path d="M-34,0 L-20,-520 L20,-520 L34,0Z" fill="${BRN}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 g+=`<path d="M-10,-330 L-170,-470 M10,-380 L180,-500" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M-10,-330 L-170,-470 M10,-380 L180,-500" stroke="${BRN}" stroke-width="20" stroke-linecap="round"/>`;
 const c=o.c||'#4f9a4a';[[-190,-500,90],[190,-530,95],[-90,-640,100],[100,-650,100],[0,-720,80],[-250,-600,70],[250,-640,70]].forEach(p=>g+=leaves(p[0],p[1],p[2],c));
 if(o.nest!==0)g+=nest(0,-520,.42);return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function treeScene(t,o={}){let g=park(t,o);g+=tree(640,700,1,o);return g}
function treeTop(t,o={}){let g=skyBg(t,o);g+=leaves(-40,120,170)+leaves(1320,140,190)+leaves(1240,700,160)+leaves(40,690,150);
 g+=branch(640,640,1500);g+=`<path d="M300,640 L120,520 M1000,640 L1180,500" stroke="${K}" stroke-width="28" stroke-linecap="round"/><path d="M300,640 L120,520 M1000,640 L1180,500" stroke="${BRN}" stroke-width="18" stroke-linecap="round"/>`;
 if(o.nest!==0)g+=nest(640,610,1.3);return g}
function city(t,o={}){let g=skyBg(t,o);[[0,200],[150,260],[300,180],[460,240],[620,210],[800,260],[960,190],[1120,230]].forEach((b,i)=>{g+=`<rect x="${b[0]}" y="${b[1]}" width="150" height="${560-b[1]}" fill="${['#c7cfdb','#d9c6b0','#b8c6d9'][i%3]}" stroke="${K}" stroke-width="4"/>`;for(let r=0;r<4;r++)g+=`<rect x="${b[0]+24}" y="${b[1]+30+r*70}" width="30" height="36" fill="#fff6c8" stroke="${K}" stroke-width="2"/><rect x="${b[0]+92}" y="${b[1]+30+r*70}" width="30" height="36" fill="#fff6c8" stroke="${K}" stroke-width="2"/>`});
 g+=`<rect x="0" y="540" width="1280" height="40" fill="#d0d0d0" stroke="${K}" stroke-width="4"/><rect x="0" y="580" width="1280" height="140" fill="#5b5f68" stroke="${K}" stroke-width="4"/>`;
 for(let i=0;i<6;i++)g+=`<rect x="${560+i*0}" y="${590+i*21}" width="160" height="12" fill="#fff"/>`;
 for(let i=0;i<8;i++)g+=`<rect x="${i*170+20}" y="646" width="80" height="8" fill="#ffd34d"/>`;return g}
// ---------- karga ----------
function cwing(c){return `<path d="M0,-18 C50,-34 120,-36 170,-28 L214,-22 L196,-12 L222,-4 L194,4 L214,14 L186,18 L170,24 C110,36 50,34 0,20Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M60,-4 C100,-6 140,-4 180,2" stroke="${SHN}" stroke-width="4" fill="none" opacity=".6"/>`}
function crow(x,y,s,t,o={}){const bc=o.c||CB,wc=o.w||CB2,hc=o.h||bc,tl=o.tail||1,bs=o.bs||1;
 const op=o.open?Math.abs(Math.sin(t*(o.sp||7)+(o.ph||0))):0;const bob=o.still?0:Math.sin(t*2.4+(o.ph||0))*3;let g='';
 if(!o.sit)g+=`<path d="M-6,-50 L-10,0 M14,-50 L14,0" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M-10,0 l-18,3 M-10,0 l14,2 M14,0 l20,2 M14,0 l-12,3" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`;
 g+=`<path d="M-40,-82 L${-40-110*tl},${-22+10*tl} L${-30-105*tl},${4+8*tl} L-20,-56Z" fill="${o.tc||wc}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 const wo=o.wo||0,f=Math.sin(t*(o.fs||9))*.5+.5;
 if(wo>0)g+=`<g transform="translate(-10,-130) rotate(${-115-35*f*wo}) scale(${wo*.9},1)">${cwing(wc)}</g>`;
 g+=`<ellipse cx="0" cy="-100" rx="82" ry="58" transform="rotate(-28 0 -100)" fill="${bc}" stroke="${K}" stroke-width="5"/>`;
 if(o.belly)g+=`<path d="M14,-52 C56,-66 76,-108 64,-140 C44,-110 22,-88 -14,-62Z" fill="${o.belly}"/>`;
 if(o.sheen)g+=`<path d="M-50,-120 C-20,-150 20,-156 50,-140" stroke="${SHN}" stroke-width="10" fill="none" opacity="${o.sheen}" stroke-linecap="round"/><path d="M-60,-90 C-30,-110 0,-116 30,-108" stroke="#a07ad8" stroke-width="8" fill="none" opacity="${o.sheen*.8}" stroke-linecap="round"/>`;
 if(wo>0)g+=`<g transform="translate(0,-130) rotate(${-70-30*f*wo}) scale(${wo},1)">${cwing(wc)}</g>`;
 else{g+=`<path d="M-30,-148 C30,-158 70,-120 44,-80 L-128,-34 C-110,-90 -80,-138 -30,-148Z" fill="${wc}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-60,-80 L10,-120 M-84,-58 L-14,-98" stroke="${SHN}" stroke-width="4" opacity=".55"/>`;
  if(o.patch)g+=`<path d="M-16,-138 C16,-146 44,-126 38,-104 L-28,-100Z" fill="${o.patch}" stroke="${K}" stroke-width="3"/>`}
 g+=`<g transform="translate(0,${bob}) rotate(${o.hr||0} 40 -150)"><circle cx="58" cy="-172" r="42" fill="${hc}" stroke="${K}" stroke-width="5"/>`;
 if(o.ruff)g+=`<path d="M60,-136 l8,22 l6,-18 l8,18 l4,-22" fill="${hc}" stroke="${K}" stroke-width="3"/>`;
 g+=`<path d="M30,-200 C46,-212 70,-212 84,-200" stroke="${SHN}" stroke-width="6" fill="none" opacity=".7" stroke-linecap="round"/>`;
 g+=`<circle cx="76" cy="-180" r="11" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="79" cy="-180" r="6.5" fill="${K}"/><circle cx="81" cy="-183" r="2.2" fill="#fff"/>`;
 if(o.brow)g+=`<path d="M60,-200 L94,-188" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`;
 const bk=o.bk||'#262626';
 g+=`<g transform="translate(92,-166) scale(${bs}) translate(-92,166)"><g transform="rotate(${op*24} 94 -166)"><path d="M92,-166 L150,-163 C132,-154 112,-150 92,-150Z" fill="${bk}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>`;
 if(op>.2)g+=`<path d="M96,-166 L132,-163 L96,${-160+op*10}Z" fill="#c84b4b"/>`;
 g+=`<path d="M92,-190 C122,-190 150,-180 156,-164 L92,-166Z" fill="${bk}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>`;
 if(o.hold)g+=`<g transform="translate(152,-162)">${o.hold}</g>`;
 g+='</g>';return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
function crowFly(x,y,s,t,o={}){const f=o.glide?.5:Math.sin(t*(o.sp||9)+(o.ph||0));const bc=o.c||CB;let g='';
 const wing=(sc,dx,dy)=>`<g transform="translate(${dx},${dy}) scale(1,${sc.toFixed(3)}) rotate(-100)">${cwing(CB2)}</g>`;
 g+=wing(f*.85,-26,-20);
 g+=`<path d="M-60,-8 L-172,-34 L-180,12 L-60,14Z" fill="${CB2}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 if(o.feet)g+=`<path d="M0,30 L-20,60 M20,30 L4,62" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`;
 g+=`<ellipse cx="0" cy="0" rx="86" ry="38" fill="${bc}" stroke="${K}" stroke-width="5"/>`;
 g+=`<circle cx="88" cy="-20" r="34" fill="${bc}" stroke="${K}" stroke-width="5"/><circle cx="100" cy="-28" r="9" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="103" cy="-28" r="5" fill="${K}"/>`;
 g+=`<path d="M116,-14 L162,-12 C146,-4 130,-2 116,-2Z" fill="#262626" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M114,-34 C140,-34 160,-26 166,-12 L114,-14Z" fill="#262626" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
 if(o.hold)g+=`<g transform="translate(164,-12)">${o.hold}</g>`;
 g+=wing(f,0,-16);
 return `<g transform="translate(${x},${y}) rotate(${o.rot||0}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
function cchick(x,y,s,t,o={}){const f=o.feath||0;const op=o.open?(.5+.5*Math.abs(Math.sin(t*8+(o.ph||0)))):0;const bob=o.still?0:Math.sin(t*5+(o.ph||0))*4;
 const sk=lc('#f2b8a8','#2e3342',f),sk2=lc('#e09a88','#1f2330',f);
 let g=`<ellipse cx="0" cy="-50" rx="58" ry="48" fill="${sk}" stroke="${K}" stroke-width="5"/><ellipse cx="-22" cy="-52" rx="28" ry="18" transform="rotate(-20 -22 -52)" fill="${sk2}" stroke="${K}" stroke-width="4"/>`;
 if(f>.05&&f<.9)for(let i=0;i<9;i++)g+=`<path d="M${-40+i*10},${-80+(i%3)*14} l-6,-14" stroke="${CB2}" stroke-width="4" stroke-linecap="round" opacity="${f*1.5}"/>`;
 g+=`<g transform="translate(0,${bob})"><circle cx="30" cy="-118" r="40" fill="${sk}" stroke="${K}" stroke-width="5"/>`;
 if(o.eyes)g+=`<circle cx="44" cy="-130" r="10" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="47" cy="-130" r="6" fill="${K}"/><circle cx="49" cy="-133" r="2" fill="#fff"/>`;
 else g+=`<ellipse cx="44" cy="-128" rx="13" ry="10" fill="${sk2}" stroke="${K}" stroke-width="3"/><path d="M34,-128 q10,5 20,0" stroke="${K}" stroke-width="3" fill="none"/>`;
 g+=`<path d="M62,-116 L104,${-116-op*34} L66,-128Z" fill="${op>0?'#d84a4a':'#f2d56a'}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
 g+=`<path d="M60,-118 L106,${-118-op*44} L104,${-112-op*34} L62,-108Z" fill="#f2d56a" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
 g+=`<path d="M60,-112 L100,${-104+op*16} L62,-100Z" fill="#f2d56a" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
 g+='</g>';return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})">${g}</g>`}
function cegg(x,y,s,o={}){let g=`<ellipse rx="34" ry="46" fill="#a9d4c0" stroke="${K}" stroke-width="5"/>`;[[-12,-18,7],[10,-2,5],[-4,16,6],[16,22,4],[4,-30,4],[-20,4,4],[14,-20,3]].forEach(p=>g+=`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="#5c4a36" opacity=".8"/>`);
 g+=`<ellipse cx="-12" cy="-24" rx="6" ry="10" fill="#fff" opacity=".6"/>`;
 if(o.crack)g+=`<path d="M-32,-6 l12,8 l10,-10 l12,10 l10,-8 l12,8" fill="none" stroke="${K}" stroke-width="4" stroke-dasharray="110" stroke-dashoffset="${110*(1-o.crack)}"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
// ---------- diğer ----------
const STICK=`<path d="M-50,-6 L90,14 M40,7 L70,-14" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M-50,-6 L90,14 M40,7 L70,-14" stroke="#a07045" stroke-width="6" stroke-linecap="round"/>`;
const WORM=`<path d="M0,0 q10,14 0,26 q-10,12 2,24" stroke="${K}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M0,0 q10,14 0,26 q-10,12 2,24" stroke="#e98a9a" stroke-width="7" fill="none" stroke-linecap="round"/>`;
const NUTH=`<g transform="translate(6,6)"><circle r="16" fill="#c79a5a" stroke="${K}" stroke-width="4"/><path d="M-10,-6 q10,6 20,0 M-10,6 q10,-6 20,0" stroke="#7a5530" stroke-width="3" fill="none"/></g>`;
function worm(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})">${WORM}</g>`}
function beetle(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-24,-10 L-40,-20 M-24,4 L-42,4 M-24,16 L-40,26 M24,-10 L40,-20 M24,4 L42,4 M24,16 L40,26" stroke="${K}" stroke-width="5" stroke-linecap="round"/><ellipse cy="6" rx="26" ry="32" fill="#3f8a5a" stroke="${K}" stroke-width="5"/><line x1="0" y1="-24" x2="0" y2="38" stroke="${K}" stroke-width="4"/><circle cy="-30" r="14" fill="#2a2a2a" stroke="${K}" stroke-width="4"/></g>`}
function berries(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-50 L-20,-10 M0,-50 L22,-12 M0,-50 L0,0" stroke="#5a3a22" stroke-width="5"/>${[[-22,-6],[22,-8],[0,4],[-10,20],[14,18]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="16" fill="#7a3fa8" stroke="${K}" stroke-width="4"/><circle cx="${p[0]-5}" cy="${p[1]-5}" r="4" fill="#fff" opacity=".7"/>`).join('')}</g>`}
function seeds(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})">${[[-24,0],[0,-10],[24,2],[-10,16],[14,18]].map((p,i)=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="9" ry="14" transform="rotate(${i*40} ${p[0]} ${p[1]})" fill="#e8c96a" stroke="${K}" stroke-width="3.5"/>`).join('')}</g>`}
function bread(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-50,20 L-50,-20 C-50,-50 50,-50 50,-20 L50,20Z" fill="#e0a85a" stroke="${K}" stroke-width="5"/><path d="M-40,18 L-40,-16 C-40,-38 40,-38 40,-16 L40,18Z" fill="#fbe7c0"/></g>`}
function walnut(x,y,s,br=0){if(br)return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,10 L-30,-10 L-10,0 L-20,14Z M20,12 L30,-12 L44,4 L36,16Z" fill="#c79a5a" stroke="${K}" stroke-width="4"/><path d="M-10,10 C-14,-6 10,-12 14,4 C10,14 -4,16 -10,10Z" fill="#e8d2a0" stroke="${K}" stroke-width="3"/></g>`;
 return `<g transform="translate(${x},${y}) scale(${s})"><circle r="26" fill="#c79a5a" stroke="${K}" stroke-width="5"/><path d="M-18,-10 q18,10 36,0 M-18,8 q18,-10 36,0 M0,-26 L0,26" stroke="#7a5530" stroke-width="4" fill="none"/></g>`}
function car(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-110,-20 L-100,-60 L-50,-64 L-20,-100 L60,-100 L90,-62 L120,-56 L124,-20Z" fill="#4f8fe0" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-12,-90 L54,-90 L76,-62 L-36,-62Z" fill="#bfe6ff" stroke="${K}" stroke-width="4"/><circle cx="-60" cy="-16" r="22" fill="#3d4250" stroke="${K}" stroke-width="5"/><circle cx="74" cy="-16" r="22" fill="#3d4250" stroke="${K}" stroke-width="5"/></g>`}
function owl(x,y,s,t,o={}){const bl=(t%3)<.12?1:0;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-70,-40 L-90,-210 L-50,-170 L50,-170 L90,-210 L70,-40 C70,0 -70,0 -70,-40Z" fill="#9a7650" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><ellipse cy="-70" rx="46" ry="56" fill="#d9c09a"/><circle cx="-34" cy="-140" r="30" fill="#fff6d8" stroke="${K}" stroke-width="4"/><circle cx="34" cy="-140" r="30" fill="#fff6d8" stroke="${K}" stroke-width="4"/>${bl?`<path d="M-56,-140 L-12,-140 M12,-140 L56,-140" stroke="${K}" stroke-width="5"/>`:`<circle cx="-34" cy="-140" r="18" fill="#f2b630" stroke="${K}" stroke-width="3"/><circle cx="34" cy="-140" r="18" fill="#f2b630" stroke="${K}" stroke-width="3"/><circle cx="-34" cy="-140" r="9" fill="${K}"/><circle cx="34" cy="-140" r="9" fill="${K}"/>`}<path d="M-8,-118 L0,-96 L8,-118Z" fill="#e8a83a" stroke="${K}" stroke-width="3"/><path d="M-30,-4 l-6,12 M-20,-2 l0,12 M30,-4 l6,12 M20,-2 l0,12" stroke="#e8a83a" stroke-width="6" stroke-linecap="round"/></g>`}
function brain(x,y,s,t){const gl=.85+.15*Math.sin(t*4);return `<g transform="translate(${x},${y}) scale(${s*gl})"><path d="M-70,10 C-100,-10 -90,-60 -56,-64 C-50,-96 -10,-100 0,-80 C10,-100 50,-96 56,-64 C90,-60 100,-10 70,10 C70,40 30,50 0,36 C-30,50 -70,40 -70,10Z" fill="#f4a6c6" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M0,-78 L0,34 M-50,-40 q20,10 10,30 M50,-40 q-20,10 -10,30 M-60,10 q20,-6 30,10 M60,10 q-20,-6 -30,10" stroke="#c46a8e" stroke-width="5" fill="none" stroke-linecap="round"/></g>`}
function stone(x,y,s,c='#9a9a9a'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-20,8 C-24,-10 -6,-20 10,-16 C24,-12 26,6 16,14 C4,20 -16,18 -20,8Z" fill="${c}" stroke="${K}" stroke-width="4"/></g>`}
function hook(x,y,s,r=0){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M0,0 L180,0 Q200,0 200,-16 L192,-24" stroke="${K}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M0,0 L180,0 Q200,0 200,-16 L192,-24" stroke="#c79a5a" stroke-width="7" fill="none" stroke-linecap="round"/></g>`}
function larva(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,0 C-30,-20 30,-20 30,0 C30,16 -30,16 -30,0Z" fill="#fbe7c0" stroke="${K}" stroke-width="4"/><path d="M-14,-12 L-14,12 M0,-14 L0,14 M14,-12 L14,12" stroke="#d9b57a" stroke-width="3"/><circle cx="30" cy="0" r="8" fill="#a0603a" stroke="${K}" stroke-width="3"/></g>`}
function leaf(x,y,s,r,c){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M0,0 C14,-18 40,-18 54,0 C40,18 14,18 0,0Z" fill="${c}" stroke="${K}" stroke-width="3"/></g>`}
function trash(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-50,-90 L-40,0 L40,0 L50,-90Z" fill="#7fb87a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="-60" y="-110" width="120" height="22" rx="6" fill="#5c9a58" stroke="${K}" stroke-width="5"/><path d="M-20,-70 L-16,-20 M0,-70 L0,-20 M20,-70 L16,-20" stroke="#4a7a46" stroke-width="5"/></g>`}
// ================= sahneler =================
function sIntro(t){let g=park(t);g+=branch(640,560,700);g+=crow(640,560,1.3,t,{hr:Math.sin(t*1.3)*8,open:t>ST[1]+.2&&t<ST[1]+1.4});
 g+=big('KARGA',640,170,110,t,W(1,'karga'),'#ffd34d');g+=card('EN AKILLI KUŞLARDAN!',640,660,42,t,W(1,'akıllı'),{bg:'#bff0d8'});return g}
function sNest(t){const n=at(t);let g='';
 if(n<=2){g+=cam([[ST[2],640,360,1],[W(2,'yuvanın')-.4,640,360,1],[E(2)+.6,640,170,2.4]],t,treeScene(t));
  g+=card('YÜKSEK BİR AĞAÇ',640,110,46,t,W(2,'Yüksek'),{until:W(2,'yuvanın')});if(t>W(2,'yuvanın'))g+=card('DALLARDAN BİR YUVA',640,620,44,t,W(2,'yuvanın'),{bg:'#e0b98a'})}
 else if(n===3){g+=treeTop(t);const p=ph(t,ST[3],W(3,'çubukları'));g+=crow(lerp(1500,920,p),lerp(300,540,p),.8,t,{wo:p<1?1:0,hold:STICK,flip:1,still:p<1});
  const q=ph(t,W(3,'çubukları'),E(3)+.4);g+=crowFly(lerp(-200,420,q),lerp(200,380,q),.7,t,{hold:STICK,rot:12});
  g+=card('ANNE VE BABA BİRLİKTE',640,110,44,t,W(3,'Annen'),{until:W(3,'çubukları')});if(t>W(3,'çubukları'))g+=card('ÇUBUK ÇUBUK TAŞIDILAR',640,110,42,t,W(3,'çubukları'),{bg:'#e0b98a'})}
 else{g+=treeTop(t);const A=[['tüyler','TÜY',480],['yosunlar','YOSUN',640],['kıllarıyla','KIL',800]];
  A.forEach(([w,l,x],i)=>{const a=W(4,w);if(t<a)return;const yy=lerp(300,555,ph(t,a,a+.7));
   g+=i===0?`<g transform="translate(${x},${yy})"><path d="M0,0 C20,-30 50,-40 70,-30 C50,-20 30,-8 0,0Z" fill="#fff" stroke="${K}" stroke-width="3"/></g>`:i===1?`<ellipse cx="${x}" cy="${yy}" rx="44" ry="18" fill="#7fbf5a" stroke="${K}" stroke-width="3"/>`:`<path d="M${x-40},${yy} q20,-14 40,0 t40,0" stroke="#d9c6b0" stroke-width="10" fill="none" stroke-linecap="round"/>`;
   g+=card(l,x,250,36,t,a)});
  g+=card('YUMUŞACIK BİR YATAK',640,110,44,t,ST[4]+.1,{bg:'#fff3c8'})}
 return g}
function sEgg(t){const n=at(t);let g='';
 if(n<=5){g+=treeTop(t);[540,610,680,750].forEach((x,i)=>g+=cegg(x,540-(i%2)*6,1));g+=clock(1060,300,.8,t,W(5,'on sekiz'));
  g+=card('YAKLAŞIK 18 GÜN',640,110,48,t,W(5,'on sekiz'),{bg:'#ffd34d'})}
 else if(n===6){g+=treeTop(t);g+=crow(620,600,1.05,t,{sit:1});const b=W(6,'baban'),q=ph(t,b-.3,E(6));
  if(t>b-.3)g+=crow(lerp(1500,930,q),lerp(260,560,q),.85,t,{flip:1,wo:q<1?1:0,still:q<1,hold:`<g transform="translate(-10,0)">${WORM}</g>`});
  g+=card('ANNE YUMURTALARI ISITIR',640,110,42,t,W(6,'annen'),{until:b});if(t>b)g+=card('BABA YEMEK GETİRİR',640,110,44,t,b,{bg:'#bff0d8'})}
 else{g+=bgFlat('#fff3dc','#ffe9c4',t);g+=nest(640,720,1.6);const c=W(7,'çat'),m=W(7,'merhaba');const sh=t>ST[7]&&t<m?Math.sin(t*30)*3:0;
  if(t<m)g+=`<g transform="rotate(${sh} 640 520)">${cegg(640,470,3.2,{crack:ph(t,ST[7]+.2,c+.3)})}</g>`;
  else{const p=pop(t,m,.5);g+=cchick(620,650,2.4*p,t,{open:1});g+=`<g transform="translate(640,610) scale(3.2)"><path d="M-34,0 A34,46 0 0 0 34,0 L22,-10 L10,2 L-2,-10 L-16,2 L-28,-10Z" fill="#a9d4c0" stroke="${K}" stroke-width="2"/></g>`}
  if(t>c)g+=spark(860,250,.8,t,c)+spark(420,300,.7,t,c+.3);
  g+=card('ÇAT!',640,110,60,t,c,{bg:'#ffd34d',until:m});if(t>m)g+=card('MERHABA DÜNYA!',640,110,50,t,m,{bg:'#bff0d8'})}
 return g}
function sChick(t){const n=at(t);let g='';
 if(n<=8){g+=bgFlat('#fff3dc','#ffe9c4',t);g+=cchick(620,640,2.6,t,{still:1});const a=W(8,'tüysüz');
  g+=card('1 GÜNLÜK',640,110,52,t,ST[8]+.1,{bg:'#ffd34d',until:a});if(t>a)g+=card('TÜYSÜZ VE GÖZLER KAPALI',640,110,42,t,a,{until:W(8,'aç')});if(t>W(8,'aç'))g+=card('ÇOK AÇ!',640,110,52,t,W(8,'aç'),{bg:'#ffb3b3'})}
 else if(n===9){g+=treeTop(t);[[500,0],[640,1.5],[780,3]].forEach(([x,p],i)=>g+=cchick(x,580,.85,t,{open:1,ph:p,flip:i===2}));
  g+=caw(330,330,.9,t,W(9,'bağırmak'),'CİK!')+caw(950,320,.9,t,W(9,'bağırmak')+.3,'CİK!');
  g+=card('GAGALAR KOCAMAN AÇIK',640,110,44,t,W(9,'gagan'),{bg:'#ffd34d'})}
 else{g+=treeTop(t);g+=cchick(560,580,.85,t,{open:1});g+=cchick(700,580,.8,t,{open:1,ph:2});const fd=Math.sin(t*3)>0;
  g+=crow(920,560,.9,t,{flip:1,hr:fd?18:0,hold:fd?`<g transform="translate(-6,0)">${WORM}</g>`:''});
  const A=[['böcek',beetle,'BÖCEK',300],['solucan',worm,'SOLUCAN',640],['lokmalar',berries,'LOKMA',980]];
  A.forEach(([w,f,l,x])=>{const a=W(10,w);if(t>a&&t<a+2.6)g+=`<g transform="translate(${x},250) scale(${pop(t,a)})">${f(0,0,1.3)}</g>`+card(l,x,340,30,t,a,{until:a+2.3})});
  g+=card('GÜN BOYU YEMEK',640,110,46,t,ST[10]+.1,{bg:'#bff0d8'})}
 return g}
function sGrow(t){const n=at(t);let g='';
 if(n<=11){g+=treeTop(t);const e=W(11,'gözlerin');g+=cchick(620,590,1.2,t,{eyes:t>e,feath:.15});if(t>e)g+=ring(675,437,t,e,'#ffd34d',60);
  g+=card('1 HAFTALIK',640,110,50,t,ST[11]+.1,{until:e});if(t>e)g+=card('GÖZLER AÇILDI!',640,110,48,t,e,{bg:'#ffd34d'})}
 else if(n===12){g+=bgFlat('#e8f4ff','#dcecfb',t);g+=cchick(620,650,2.4,t,{eyes:1,still:1,feath:ph(t,ST[12],E(12)+.4)*.95});
  g+=card('SİYAH TÜYLER ÇIKIYOR',640,110,44,t,W(12,'siyah'),{bg:'#d6dbe6'})}
 else{g+=treeTop(t);const k=W(13,'kanatlarını');g+=crow(640,580,.95,t,{wo:t>k?.9:0,fs:13});
  g+=card('1 AYLIK',640,110,50,t,ST[13]+.1,{until:k});if(t>k)g+=card('KANAT ÇIRP!',640,110,50,t,k,{bg:'#ffd34d'})}
 return g}
function sFly(t){const n=at(t);let g='';
 if(n<=14){const j=W(14,'ilk uçuşunu');let inner=treeScene(t);
  if(t<j)inner+=crow(640,182,.22,t,{wo:.8});else{const q=ph(t,j,E(14)+.6);inner+=crowFly(lerp(660,1100,q),lerp(170,300,q)+Math.sin(q*12)*15,.28,t,{sp:13,rot:8})}
  g+=cam([[ST[14],640,190,2.2],[j,640,190,2.2],[E(14)+.6,760,300,1.2]],t,inner);
  g+=card('BİR SABAH...',640,110,46,t,ST[14]+.1,{until:j});if(t>j)g+=card('İLK UÇUŞ!',640,110,56,t,j,{bg:'#ffd34d'})}
 else if(n===15){g+=park(t);g+=branch(1000,500,420);const l=W(15,'konuyorsun')+.3,q=ph(t,ST[15],l);
  if(q<1)g+=crowFly(lerp(80,960,q),lerp(220,470,q)+Math.sin(q*16)*40,.55,t,{sp:14,rot:Math.sin(t*8)*18});else g+=crow(980,500,.6,t,{wo:Math.max(0,1-(t-l)*1.5)});
  g+=crow(330,610,.8,t,{});const s2=W(15,'sorun');g+=card('SALLAN SALLAN',640,110,46,t,W(15,'sallanıyorsun'),{until:s2});if(t>s2)g+=card('AİLEN HEP YANINDA',640,110,46,t,s2,{bg:'#bff0d8'})}
 else{g+=park(t);const fd=Math.sin(t*3)>0;g+=crow(480,640,.95,t,{hr:fd?20:0,hold:fd?`<g transform="translate(-6,0)">${WORM}</g>`:''});g+=crow(780,640,.8,t,{flip:1,open:1,wo:.5,fs:14});
  g+=card('HAFTALARCA YEMEK',640,110,46,t,W(16,'haftalarca'),{until:W(16,'korumaya')});if(t>W(16,'korumaya'))g+=card('VE KORUMA',640,110,48,t,W(16,'korumaya'),{bg:'#bff0d8'})}
 return g}
function sFamily(t){const n=at(t)<=17?17:18;let g=park(t);
 const P=[[200,1,'ANNE',0],[420,1,'BABA',0],[860,.85,'ABLA','ağabeyler'],[1080,.85,'AĞABEY','ablalar']];
 P.forEach(([x,s,l,w],i)=>{const a=w?W(17,w):ST[17];if(n===17&&t<a)return;g+=crow(x,650,s,t,{ph:i,flip:i>1});g+=card(l,x,330,32,t,n===17?a:0,{bg:i>1?'#ffd34d':'#fffdf6'})});
 g+=cchick(640,660,.85,t,{eyes:1,feath:.9,open:n===18});g+=card('SEN',640,450,30,t,ST[17]+.3,{bg:'#bff0d8'});
 if(n===17)g+=card('YARDIMCI KARDEŞLER',640,110,44,t,W(17,'ağabeyler'),{bg:'#ffd34d'});
 else{g+=card('KOCAMAN BİR AİLE!',640,110,48,t,ST[18]+.1,{bg:'#f4a6c6'});g+=heart(640,230,1,t,W(18,'yardım'))}
 return g}
function sExplore(t){const n=at(t);let g='';
 if(n<=19){g+=park(t);const x=lerp(300,900,(Math.sin(t*.6)+1)/2);g+=crow(x,640,.9,t,{flip:Math.cos(t*.6)<0,hr:Math.sin(t*2)*16,feath:1});g+=qmark(x+180,330,.6,t,W(19,'merakla'));
  g+=card('3 AYLIK',640,110,50,t,ST[19]+.1,{until:W(19,'keşfetme')});if(t>W(19,'keşfetme'))g+=card('KEŞİF ZAMANI!',640,110,48,t,W(19,'keşfetme'),{bg:'#ffd34d'})}
 else if(n===20){g+=bgFlat('#eef6ff','#e2eefc',t);const A=[['ormanda','ORMAN',230],['tarlada','TARLA',640],['şehirde','ŞEHİR',1050]];
  A.forEach(([w,l,x],i)=>{const a=W(20,w);if(t<a)return;const p=pop(t,a);let inner=i===0?tree(640,720,.9,{nest:0}):i===1?park(0,{g:'#e8c96a',far:'#d9b25e'}):city(t);
   g+=`<g transform="translate(${x},400) scale(${p}) rotate(${i%2?2:-2})"><rect x="-190" y="-115" width="380" height="230" rx="14" fill="#fff" stroke="${K}" stroke-width="5"/><svg x="-180" y="-105" width="360" height="210" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">${i===0?park(t):''}${inner}${crow(640,690,1.1,t,{})}</svg></g>`;g+=card(l,x,580,36,t,a)});
  g+=card('HER YERDE YAŞAR',640,110,46,t,W(20,'neredeyse'),{bg:'#bff0d8'})}
 else{g+=bgFlat('#fff3dc','#ffe9c4',t);g+=crow(640,600,1.05,t,{open:1,sp:4});const A=[['Böcekler',beetle,200,260],['solucanlar',worm,200,480],['meyveler',berries,1080,250],['tohumlar',seeds,1080,470],['yemek',bread,380,620]];
  A.forEach(([w,f,x,y])=>{const a=W(21,w);if(t>a)g+=`<g transform="translate(${x},${y}) scale(${pop(t,a)})">${f(0,0,1.4)}</g>`});
  g+=card('NEREDEYSE HER ŞEYİ YER!',640,110,44,t,ST[21]+.1,{bg:'#ffd34d'})}
 return g}
function sLook(t){const n=at(t);let g='';
 if(n<=22){g+=skyBg(t,{sx:1080});g+=branch(640,640,900);const k=W(22,'mavi');const sh=t>k?.5+.5*Math.sin(t*4):0;g+=crow(600,640,1.7,t,{sheen:sh});if(t>k)g+=spark(820,300,.8,t,k)+spark(420,420,.6,t,k+.4)+spark(700,520,.5,t,k+.8);
  g+=card('SİMSİYAH TÜYLER',640,110,46,t,W(22,'simsiyah'),{until:k});if(t>k)g+=card('GÜNEŞTE MAVİ VE MOR!',640,110,44,t,k,{bg:'#c9c4ff'})}
 else if(n===23){g+=park(t);g+=branch(640,600,1100);g+=crow(380,600,1.05,t,{});const k=W(23,'gri');if(t>k)g+=`<g transform="translate(900,600) scale(${pop(t,k)}) translate(-900,-600)">${crow(900,600,1.05,t,{c:GY,flip:1,tc:CB2})}</g>`;
  g+=card('SİYAH',380,280,36,t,ST[23]+.1)+card('GRİ YELEKLİ',900,280,36,t,k,{bg:'#e3e6ea'});g+=card('GRİ YELEK GİYEN KARGA!',640,110,44,t,k,{bg:'#ffd34d'})}
 else{g+=park(t);const A=[['kuzgunlar','KUZGUN',230,{bs:1.35,ruff:1,tail:1.2},1.05],['saksağanlar','SAKSAĞAN',640,{belly:'#fff',patch:'#fff',tail:2},.85],['alakargalar','ALAKARGA',1050,{c:'#d8a990',h:'#d8a990',w:'#3a3a3a',patch:'#4a8ad8',tc:'#2a2a2a'},.85]];
  A.forEach(([w,l,x,o,s])=>{const a=W(24,w);if(t<a)return;g+=`<g transform="translate(${x},640) scale(${pop(t,a)}) translate(${-x},-640)">${crow(x,640,s,t,o)}</g>`;g+=card(l,x,340,34,t,a)});
  g+=card('AYNI AİLE: KARGAGİLLER',640,110,42,t,W(24,'aynı'),{bg:'#ffd34d'})}
 return g}
function sBrain(t){const n=at(t);let g='';
 if(n<=25){g+=bgFlat('#e8f4ff','#dcecfb',t);const z=W(25,'Seni özel');g+=crow(600,680,1.7,t,{});
  if(t<z){g+=ring(830,385,t,W(25,'gagan'),'#e04f5f',60);g+=xmark(1050,300,.7,t,W(25,'tüylerin'))}else g+=brain(700,170,.9*pop(t,z),t);
  g+=card('GAGA? TÜY? HAYIR!',640,110,46,t,ST[25]+.2,{until:z});if(t>z)g+=card('KOCAMAN ZEKA!',640,660,50,t,z,{bg:'#ffd34d'})}
 else if(n===26){g+=bgFlat('#f6eefc','#ece0f6',t);g+=crow(420,660,1.3,t,{});g+=brain(900,330,1.6,t);g+=`<g filter="url(#gl)">${spark(1060,200,.8,t,ST[26]+.5)}</g>`;
  g+=card('VÜCUDUNA GÖRE BÜYÜK BEYİN',640,110,40,t,W(26,'beynin'),{until:W(26,'öğrenmek')});if(t>W(26,'öğrenmek'))g+=card('HER GÜN YENİ BİR ŞEY',640,110,44,t,W(26,'öğrenmek'),{bg:'#bff0d8'})}
 else{g+=bgFlat('#fff3dc','#ffe9c4',t);g+=crow(420,640,1.2,t,{hr:-10});g+=`<rect x="760" y="380" width="280" height="200" rx="16" fill="#ffd34d" stroke="${K}" stroke-width="6"/><circle cx="900" cy="480" r="46" fill="#fff" stroke="${K}" stroke-width="5"/>`;g+=qmark(900,520,.6,t,ST[27]+.3);
  const b=W(27,'beş');if(t>b)g+=tick(1060,360,1,t,b+.4);g+=card('BULMACA USTASI',640,110,46,t,W(27,'bulmaca'),{until:b});if(t>b)g+=card('5-7 YAŞINDAKİ ÇOCUK KADAR!',640,110,42,t,b,{bg:'#ffd34d'})}
 return g}
function sWater(t){const n=at(t);let g=bgFlat('#e8f8df','#d8f0cc',t);
 const drops=[W(29,'taşlar')-.6,W(29,'taşlar'),W(29,'taşlar')+.7,ST[30]+.1,ST[30]+.8,ST[30]+1.5];let cnt=0;drops.forEach(d=>{if(t>d+.5)cnt++});
 const lvl=lerp(560,330,ph(0,0,1)*0+Math.min(1,cnt/6));const L=lerp(lvl,lvl,1);
 g+=`<rect x="720" y="300" width="220" height="330" rx="10" fill="#f3fbff" stroke="${K}" stroke-width="6"/><rect x="726" y="${L}" width="208" height="${624-L}" fill="#7fc8ec" opacity=".85"/><path d="M726,${L} q26,-8 52,0 t52,0 t52,0 t52,0" stroke="#fff" stroke-width="4" fill="none"/>`;
 for(let i=0;i<cnt;i++)g+=stone(760+(i%4)*48,610-Math.floor(i/4)*30,1.2,['#9a9a9a','#b0a08a','#8a8f99'][i%3]);
 const got=n===30&&t>W(30,'Afiyet');if(!got)g+=`<path d="M800,${L-6} C810,${L-30} 860,${L-30} 870,${L-6} C860,${L+6} 810,${L+6} 800,${L-6}Z" fill="#c45a4a" stroke="${K}" stroke-width="4"/>`;
 drops.forEach((d,i)=>{if(t>d-.2&&t<d+.5){const q=ph(t,d-.2,d+.5);g+=stone(lerp(740,780+(i%4)*48,q),lerp(260,610,q*q),1.2)}});
 const reach=n===30?ph(t,W(30,'lokma'),W(30,'gagana')):0;
 g+=crow(560,630,1.2,t,{hr:lerp(30,50,reach),hold:got?`<path d="M-6,4 C4,-16 40,-16 50,4 C40,14 4,14 -6,4Z" fill="#c45a4a" stroke="${K}" stroke-width="4"/>`:''});
 if(n<=28){g+=qmark(400,330,.7,t,W(28,'yetişmiyor'));g+=card('DİPTE LEZZETLİ BİR LOKMA',640,110,42,t,W(28,'lokma'),{until:W(28,'yetişmiyor')});if(t>W(28,'yetişmiyor'))g+=card('GAGAN YETİŞMİYOR!',640,110,46,t,W(28,'yetişmiyor'),{bg:'#ffb3b3'})}
 else if(n===29){g+=card('NE YAPARSIN?',640,110,48,t,ST[29]+.1,{until:W(29,'taşlar')-.6});if(t>W(29,'taşlar')-.6)g+=card('SUYA TAŞ AT!',640,110,50,t,W(29,'taşlar')-.6,{bg:'#ffd34d'})}
 else{if(t>W(30,'yükselir'))g+=arrow(1000,560,1000,360,'#7fc8ec');g+=card('SU YÜKSELİR!',640,110,48,t,W(30,'yükselir'),{bg:'#bff0d8',until:W(30,'Afiyet')});if(t>W(30,'Afiyet'))g+=card('AFİYET OLSUN!',640,110,50,t,W(30,'Afiyet'),{bg:'#ffd34d'})}
 return g}
function sCount(t){let g=bgFlat('#fff3dc','#ffe9c4',t);const A=['bir,','iki,','üç,','dört'];let last=-1;A.forEach((w,i)=>{if(t>W(31,w))last=i});
 g+=crow(260,640,1.1,t,{open:last>=0&&t<W(31,'dört')+1.2,sp:9});
 A.forEach((w,i)=>{const a=W(31,w);if(t<a)return;const x=560+i*180;g+=big(String(i+1),x,420,150,t,a,['#ffd34d','#7fc8ec','#f4a6c6','#9fe08a'][i]);for(let j=0;j<=i;j++)g+=`<circle cx="${x-((i)*14)+j*28}" cy="480" r="10" fill="${K}" opacity="${pop(t,a)}"/>`});
 g+=card('SAYI BİLEN KUŞ!',640,110,48,t,W(31,'sayıları'),{bg:'#ffd34d'});if(t>W(31,'gaklayarak'))g+=caw(420,260,.9,t,W(31,'gaklayarak'),'GAK GAK');return g}
function sTool(t){const n=at(t);let g='';
 if(n<=32){g+=`<rect width="1280" height="720" fill="#5fb3e0"/>`;for(let i=0;i<10;i++){const x=(i*157+t*20)%1400-60,y=80+(i*71)%580;g+=`<path d="M${x},${y} q20,-10 40,0 t40,0" stroke="#bfe6ff" stroke-width="5" fill="none"/>`}
  g+=`<path d="M300,520 C380,440 520,380 700,330 C860,290 980,240 1040,260 C1060,290 980,340 860,380 C700,440 520,520 380,580 C320,600 270,570 300,520Z" fill="#9fd77e" stroke="${K}" stroke-width="6"/>`;
  g+=tree(560,470,.22,{nest:0})+tree(780,380,.2,{nest:0});g+=crow(680,430,.45,t,{});g+=card('YENİ KALEDONYA',640,620,44,t,W(32,'Yeni Kaledonya'),{bg:'#fffdf6'});
  g+=card('UZAK BİR ADA',640,110,46,t,W(32,'Uzak'),{until:W(32,'aletlerini')});if(t>W(32,'aletlerini'))g+=card('KENDİ ALETİNİ YAPAR!',640,110,46,t,W(32,'aletlerini'),{bg:'#ffd34d'})}
 else{g+=bgFlat('#e8f8df','#d8f0cc',t);g+=`<rect x="960" y="0" width="320" height="720" fill="${BRN}" stroke="${K}" stroke-width="6"/><path d="M1000,100 L1010,260 M1200,300 L1190,520 M1060,560 L1070,700" stroke="#5a3a22" stroke-width="6"/><ellipse cx="1010" cy="420" rx="40" ry="70" fill="#3a2414" stroke="${K}" stroke-width="5"/>`;
  const d=W(33,'dışarı'),q=ph(t,W(33,'şeritler'),d),pull=ph(t,d,d+1);
  if(pull<.6)g+=larva(1010,lerp(450,420,q),.9);
  g+=crow(lerp(560,620,q)-pull*120,640,1.1,t,{hr:-28,hold:`<g transform="rotate(-6)">${hook(0,0,1.2)}${pull>.4?`<g transform="translate(236,-30)">${larva(0,0,.8)}</g>`:''}</g>`});
  if(t>W(33,'Dallardan'))g+=ring(1000,400,t,W(33,'kanca'),'#ffd34d',50);
  if(t>W(33,'yapraklardan'))g+=`<g transform="translate(220,240) scale(${pop(t,W(33,'yapraklardan'))})"><path d="M-60,40 L-40,-60 L-20,-60 L-10,0 L10,0 L20,40Z" fill="#7fbf5a" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>`+card('YAPRAK ŞERİT',220,340,30,t,W(33,'yapraklardan'));
  g+=card('DALDAN KANCA',640,110,46,t,W(33,'kanca'),{bg:'#e0b98a',until:d});if(t>d)g+=card('BÖCEK YAKALANDI!',640,110,46,t,d,{bg:'#ffd34d'})}
 return g}
function sNut(t){const n=at(t);let g=city(t);g+=card('JAPONYA',1120,110,38,t,ST[34]+.1,{bg:'#fff'});
 const dr=W(34,'yola'),c=W(35,'tekerleği'),e=W(35,'gelip'),y=W(35,'sakın');
 if(n<=34){const q=ph(t,ST[34],dr);g+=crowFly(lerp(100,620,q),lerp(160,300,q),.5,t,{hold:t<dr?NUTH:''});if(t>dr){const f=ph(t,dr,dr+.6);g+=walnut(640,lerp(320,630,f),1);g+=crowFly(lerp(620,1100,ph(t,dr,E(34)+.6)),lerp(300,240,ph(t,dr,E(34)+.6)),.5,t,{})}
  g+=card('SERT CEVİZ',640,110,46,t,W(34,'ceviz'),{until:dr});if(t>dr)g+=card('YOLA BIRAK!',640,110,46,t,dr,{bg:'#ffd34d'})}
 else{const cx=lerp(-200,1500,ph(t,c-1,c+1.2));const broken=cx>600;g+=walnut(640,630,1,broken);g+=car(cx,700,1.1);
  if(t>e){g+=crow(580,650,.6,t,{hr:30})}
  if(broken&&t<c+1.2)g+=spark(640,600,.6,t,c);
  g+=card('ÇITIR!',640,110,52,t,c,{bg:'#ffd34d',until:e});if(t>e)g+=card('AFİYETLE YER!',640,110,46,t,e,{bg:'#bff0d8',until:y});if(t>y)g+=card('SEN SAKIN YOLA YAKLAŞMA!',640,110,42,t,y,{bg:'#ffb3b3'})}
 return g}
function sFace(t){const n=at(t);let g='';
 if(n<=36){g+=park(t);g+=branch(640,520,500);g+=crow(640,520,1,t,{});const y=W(36,'yüzleri');
  g+=card('1 YAŞINDA',640,110,50,t,ST[36]+.1,{until:y});if(t>y){g+=card('YÜZLERİ HATIRLAR',640,110,46,t,y,{bg:'#ffd34d'});g+=person(200,700,.9,'#e0a04f')+person(1080,700,.9,'#9b6cd6',{hair:'#e8c96a'})}}
 else if(n===37){g+=bgFlat('#eef6ff','#e2eefc',t);const P=[[300,'#e04f5f','#5a3a22'],[640,'#5cb85c','#2a2a2a'],[980,'#4f8fe0','#e8c96a']];
  P.forEach(([x,c,h],i)=>g+=person(x,690,1.2,c,{hair:h}));const k=Math.max(0,Math.floor((t-ST[37])*1.2))%3;g+=`<rect x="${[300,640,980][k]-70}" y="370" width="140" height="120" rx="20" fill="none" stroke="#ffd34d" stroke-width="8" stroke-dasharray="20 12"/>`;
  g+=crow(640,250,.5,t,{hr:(k-1)*-14});g+=card('İNSAN YÜZLERİNİ TANIR!',640,110,44,t,W(37,'yüzlerini'),{bg:'#ffd34d'})}
 else if(n===38){g+=park(t);g+=person(900,700,1.3,'#e04f5f',{frown:1,hat:'#3d4250'});g+=crow(380,650,1.1,t,{brow:1,open:t>W(38,'gaklarsın')});if(t>W(38,'gaklarsın'))g+=caw(560,330,1,t,W(38,'gaklarsın'));
  g+=card('YILLARCA UNUTMAZ!',640,110,46,t,W(38,'yıllarca'),{bg:'#ffb3b3'})}
 else if(n===39){g+=park(t);g+=person(980,700,1.3,'#e04f5f',{frown:1,hat:'#3d4250'});[[200,620,.8],[420,650,.9],[620,600,.7]].forEach(([x,y,s],i)=>{const a=ST[39]+.4+i*.6;if(t>a)g+=crow(x,y,s,t,{brow:1,open:1,ph:i});if(t>a+.3)g+=caw(x+130,y-280*s,.6,t,a+.3)});
  g+=card('ARKADAŞLARINA DA ÖĞRETİR',640,110,42,t,W(39,'öğrenir'),{bg:'#ffd34d'})}
 else{g+=park(t);g+=person(900,700,1.3,'#5cb85c',{arms:1});for(let i=0;i<5;i++)g+=`<circle cx="${700+i*30}" cy="${690-(i%2)*10}" r="7" fill="#e0a85a" stroke="${K}" stroke-width="2"/>`;g+=crow(480,690,1,t,{hr:20});g+=heart(640,300,1,t,W(40,'iyi'));
  g+=card('İYİLİĞİ DE UNUTMAZ',640,110,46,t,W(40,'iyi'),{bg:'#bff0d8'})}
 return g}
function sMob(t){const n=at(t);let g=park(t);g+=branch(900,420,500);
 if(n<=41){g+=owl(900,420,.9,t);g+=crow(330,640,1.1,t,{open:t>W(41,'gak'),brow:1});if(t>W(41,'gak'))g+=caw(520,330,1,t,W(41,'gak'),'GAK GAK!');
  g+=card('BİR BAYKUŞ!',640,110,48,t,W(41,'baykuş'),{bg:'#ffb3b3',until:W(41,'uyarırsın')});if(t>W(41,'uyarırsın'))g+=card('HERKESİ UYAR!',640,110,48,t,W(41,'uyarırsın'),{bg:'#ffd34d'})}
 else{const u=W(42,'uzaklaştırırsınız');const ox=lerp(900,1500,ph(t,u,E(42)+.6));g+=owl(ox,420-(ox-900)*.3,.9,t);
  for(let i=0;i<6;i++){const a=t*1.6+i*1.05,r=230+(i%2)*60;g+=crowFly(ox+Math.cos(a)*r,300+Math.sin(a)*r*.5,.38,t,{ph:i,flip:Math.sin(a)>0})}
  g+=card('HEP BİRLİKTE!',640,110,50,t,W(42,'hep birlikte'),{bg:'#ffd34d',until:u});if(t>u)g+=card('GÜLE GÜLE BAYKUŞ!',640,110,46,t,u,{bg:'#bff0d8'})}
 return g}
function sRoost(t){const n=at(t);let g=`<rect width="1280" height="720" fill="#3b3f6b"/><rect y="420" width="1280" height="300" fill="#e8946a" opacity=".55"/>`+stars(t,20)+moon(1100,120,40);
 g+=`<path d="M0,620 Q640,580 1280,630 L1280,720 L0,720Z" fill="#2a2d4a" stroke="${K}" stroke-width="5"/>`;
 [[330,1.05],[900,1.15]].forEach(([x,s])=>g+=tree(x,700,s,{nest:0,c:'#2f4a3a'}));
 const k=n===43?W(43,'binlerce'):0;let N=n===43?Math.floor(lerp(8,60,ph(t,ST[43],k+1.2))):60;
 for(let i=0;i<N;i++){const x=(i*137)%1180+50,y=120+(i*61)%380;g+=crow(x,y,.17,t,{ph:i,still:1})}
 for(let i=0;i<5;i++){const q=((t*.2+i/5)%1);g+=crowFly(lerp(-100,1400,q),80+i*40,.12,t,{ph:i})}
 if(n<=43){g+=card('KIŞ GELİNCE',640,110,46,t,ST[43]+.1,{until:k});if(t>k)g+=card('BİNLERCE KARGA BİR ARADA!',640,110,42,t,k,{bg:'#ffd34d'})}
 else{g+=card('DAHA GÜVENLİ',640,110,48,t,W(44,'güvenli'),{bg:'#bff0d8',until:W(44,'Bilim')});if(t>W(44,'Bilim'))g+=card('BİLGİ DE PAYLAŞIYOR OLABİLİR',640,110,40,t,W(44,'Bilim'),{bg:'#fff3c8'})}
 return g}
function sCache(t){const n=at(t);let g=skyBg(t,{sx:1100});g+=`<rect x="0" y="470" width="1280" height="250" fill="#8a6038" stroke="${K}" stroke-width="5"/><path d="M0,470 Q640,450 1280,470" stroke="#7cc55a" stroke-width="22" fill="none"/>`;
 for(let i=0;i<12;i++)g+=`<circle cx="${(i*113)%1280}" cy="${560+(i*41)%140}" r="${6+i%3*3}" fill="#6e4a2a"/>`;
 if(n<=45){const s2=W(45,'saklarsın'),q=ph(t,ST[45]+.5,s2);g+=walnut(760,lerp(400,510,q),1);g+=crow(580,470,1,t,{hr:lerp(0,40,q)});
  if(t>s2)[[720,470,-20,'#e0a03a'],[770,462,10,'#c9702e'],[800,474,-40,'#d9b25e']].forEach(([x,y,r,c],i)=>g+=`<g opacity="${ph(t,s2+i*.2,s2+i*.2+.3)}">${leaf(x,y,1.2,r,c)}</g>`);
  g+=card('KARNIN TOKSA...',640,110,46,t,ST[45]+.1,{until:s2});if(t>s2)g+=card('GİZLİ ZULA!',640,110,50,t,s2,{bg:'#ffd34d'})}
 else{const h=W(46,'hatırlar'),b=W(46,'bulursun');g+=clock(1080,300,.7,t,ST[46]+.1);const dug=t>b;
  if(!dug)[[720,470,-20,'#e0a03a'],[770,462,10,'#c9702e'],[800,474,-40,'#d9b25e']].forEach(([x,y,r,c])=>g+=leaf(x,y,1.2,r,c));
  g+=walnut(760,510,1);g+=crow(lerp(200,580,ph(t,h,b)),470,1,t,{hr:dug?40:0,hold:t>b+.6?NUTH:''});if(t>h)g+=`<g opacity=".9">${brain(330,240,.5,t)}</g>`;
  g+=card('GÜNLER SONRA',640,110,46,t,ST[46]+.1,{until:h});if(t>h)g+=card('NEREYE SAKLADIĞINI HATIRLAR!',640,110,40,t,h,{bg:'#ffd34d'})}
 return g}
function sMate(t){const n=at(t);let g='';
 if(n<=47){g+=park(t);g+=crow(420,640,1,t,{});const e=W(47,'eş');if(t>e)g+=`<g transform="translate(860,640) scale(${pop(t,e)}) translate(-860,-640)">${crow(860,640,.95,t,{flip:1})}</g>`;
  g+=card('2 YAŞINDA',640,110,50,t,ST[47]+.1,{until:e});if(t>e)g+=card('EŞ BULMA ZAMANI',640,110,46,t,e,{bg:'#f4a6c6'})}
 else if(n===48){g+=park(t);g+=branch(640,560,800);g+=crow(530,560,1,t,{hr:10});g+=crow(760,560,.95,t,{flip:1,hr:10});g+=heart(645,250,1.1,t,ST[48]+.3);
  g+=card('YILLARCA BİRLİKTE',640,110,48,t,W(48,'yıllarca'),{bg:'#f4a6c6'})}
 else if(n===49){let inner=treeScene(t);const p=ph(t,ST[49],E(49));for(let i=0;i<2;i++){const q=(p*2+i*.5)%1;inner+=crowFly(lerp(i?1400:-140,640,q),lerp(260,200,q),.22,t,{flip:!!i,hold:STICK,ph:i})}
  g+=cam([[ST[49],640,360,1],[E(49)+.6,640,230,1.8]],t,inner);g+=card('YEPYENİ BİR YUVA',640,110,46,t,W(49,'yuva'),{bg:'#e0b98a'})}
 else if(n===50){g+=treeTop(t);const k=W(50,'mavimsi');[540,610,680,750].forEach((x,i)=>{const a=k+i*.3;if(t>a)g+=`<g transform="translate(${x},${540-(i%2)*6}) scale(${pop(t,a)})">${cegg(0,0,1)}</g>`});
  g+=card('BAHAR GELİNCE',640,110,46,t,ST[50]+.1,{until:k});if(t>k)g+=card('MAVİMSİ YEŞİL, BENEKLİ',640,110,44,t,k,{bg:'#a9d4c0'})}
 else if(n===51){g+=treeTop(t);g+=cchick(560,580,.85,t,{open:1});g+=cchick(700,580,.8,t,{open:1,ph:2});const fd=Math.sin(t*3)>0;g+=crow(920,560,.9,t,{flip:1,hr:fd?18:0,hold:fd?`<g transform="translate(-6,0)">${WORM}</g>`:''});
  g+=card('SIRA SENDE!',640,110,52,t,W(51,'sıra'),{bg:'#ffd34d'})}
 else{g+=park(t);g+=branch(500,560,600);g+=crow(500,560,1.05,t,{});g+=clock(1000,360,.9,t,ST[52]+.1);
  g+=card('10 YIL YA DA DAHA FAZLA',640,110,44,t,W(52,'on yıl'),{until:W(52,'yirmi')});if(t>W(52,'yirmi'))g+=card('BAZILARI 20 YILA YAKIN!',640,110,44,t,W(52,'yirmi'),{bg:'#ffd34d'})}
 return g}
const REC=[[sEgg,()=>W(7,'merhaba')+1,54,'doğdun'],[sFamily,()=>E(18)-.3,54,'büyüdün'],[sExplore,()=>E(21)-.3,54,'öğrendin'],[sWater,()=>W(30,'Afiyet')+.6,55,'bulmaca'],[sFace,()=>W(38,'gaklarsın')+.8,55,'yüzleri'],[sMob,()=>W(42,'hep birlikte')+.6,55,'tehlikeye']];
function sRecap(t){let g=bgFlat('#fff3dc','#ffe9c4',t);const sc=t<ST[55]-.3?54:55;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const n=arr.length,gap=400,ww=gap-40,hh=ww*9/16,x=(1280-n*gap)/2+i*gap+20,y=250;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[53]);g+=crowFly(640,620,.3,t,{});return g}
function sProtect(t){const n=at(t);let g='';
 if(n<=56){g+=bgFlat('#eceff2','#e0e4e8',t);g+=crow(640,640,1.2,t,{});const a=W(56,'gürültücü'),b=W(56,'kötü şans');g+=qmark(330,380,.7,t,a)+qmark(960,380,.7,t,b);
  g+=card('GÜRÜLTÜCÜ?',330,560,36,t,a,{bg:'#fffdf6'})+card('KÖTÜ ŞANS?',960,560,36,t,b,{bg:'#fffdf6'});g+=card('KARGALARI SEVMEYENLER VAR',640,110,42,t,ST[56]+.1,{bg:'#d6dbe6'})}
 else if(n===57){g+=park(t,{city:1});g+=trash(1040,690,1.1);const d=W(57,'doğru değil');g+=xmark(1100,250,.8,t,d);
  for(let i=0;i<3;i++)g+=`<path d="M${700+i*60},${680-i*6} l30,-8 l6,12Z" fill="${['#e04f5f','#ffd34d','#7fc8ec'][i]}" stroke="${K}" stroke-width="3"/>`;
  g+=crow(520,680,1,t,{hr:Math.sin(t*3)>0?30:0});g+=card('BU DOĞRU DEĞİL!',640,110,48,t,d,{bg:'#ffb3b3',until:W(57,'temizlikçileridir')});if(t>W(57,'temizlikçileridir'))g+=card('DOĞANIN TEMİZLİKÇİSİ',640,110,44,t,W(57,'temizlikçileridir'),{bg:'#bff0d8'})}
 else if(n===58){g+=park(t,{g:'#c9e07a'});for(let i=0;i<6;i++)g+=`<path d="M${100+i*200},720 L${100+i*200},600 M${100+i*200},640 l-20,-20 M${100+i*200},620 l20,-20" stroke="#5d9a45" stroke-width="8" stroke-linecap="round"/>`;
  g+=crow(560,670,1,t,{hr:Math.sin(t*3)>0?40:0});g+=beetle(760,680,.8);g+=xmark(760,660,.6,t,W(58,'Zararlı')+.5);
  g+=card('ÇİFTÇİNİN YARDIMCISI',640,110,44,t,W(58,'çiftçilere'),{bg:'#ffd34d'})}
 else{g+=treeScene(t);g+=person(170,700,.9,'#5cb85c');g+=crow(640,182,.22,t,{});const k=W(59,'kovalama'),y=W(59,'yuvasına'),u=W(59,'uzaktan');
  g+=xmark(1000,300,.5,t,k)+xmark(1120,300,.5,t,y);if(t>u)g+=tick(170,370,.8,t,u)+`<path d="M220,450 L560,230" stroke="#fff" stroke-width="6" stroke-dasharray="14 14" stroke-dashoffset="${-t*30}"/>`;
  g+=card('KOVALAMA',1000,400,30,t,k,{bg:'#ffb3b3'})+card('YUVAYA DOKUNMA',1080,470,30,t,y,{bg:'#ffb3b3'});g+=card('UZAKTAN SESSİZCE İZLE',640,110,44,t,u,{bg:'#bff0d8'})}
 return g}
function sFinal(t){const C=[[ST[60],640,380,1],[E(60),640,360,1.06],[TOT,640,350,1.12]];const a=t*.5;
 let inner=`<rect x="-600" y="-600" width="2480" height="1920" fill="#bfe3ff"/>`+park(t,{sx:1080});inner+=branch(300,560,400)+crow(300,560,.8,t,{});inner+=crowFly(700+Math.cos(a)*240,300+Math.sin(a)*60,.6,t,{flip:Math.sin(a)>0});
 let g=cam(C,t,inner);if(t<ST[61]-.2)g+=card('BELKİ SENİ HATIRLAR!',640,110,46,t,ST[60]+.2,{bg:'#bff0d8'});g+=card('SEN BİR KARGASIN!',640,110,54,t,W(61,'Çünkü'),{bg:'#ffd34d'});return g}
function kartResmi(){const t=3;return `${park(t)}${branch(640,600,800)}${crow(640,600,1.25,t,{hr:6})}${big('SEN BİR KARGASIN!',640,130,72,t,0,'#ffd34d')}`}
function LBL(t){const L=[2,5,8,11,14,17,19,22,25,28,31,32,34,36,41,43,45,47];if(t<B(2))return 'GİRİŞ';if(t>=B(60))return 'FİNAL';if(t>=B(53)&&t<B(56))return 'ÖZET';let k=0;for(let i=0;i<L.length;i++)if(t>=B(L[i]))k=i+1;return 'SEVİYE '+k}
// ================= kurgu =================
const SH=[[0,sIntro],[B(2),sNest,'fade'],[B(5),sEgg,'iris'],[B(8),sChick,'fade'],[B(11),sGrow,'push'],[B(14),sFly,'fade'],[B(17),sFamily,'iris'],[B(19),sExplore,'fade'],[B(22),sLook,'push'],[B(25),sBrain,'zoom'],[B(28),sWater,'fade'],[B(31),sCount,'push'],[B(32),sTool,'iris'],[B(34),sNut,'fade'],[B(36),sFace,'push'],[B(41),sMob,'fade'],[B(43),sRoost,'iris'],[B(45),sCache,'fade'],[B(47),sMate,'push'],[B(53),sRecap,'iris'],[B(56),sProtect,'fade'],[B(60),sFinal,'fade']];
