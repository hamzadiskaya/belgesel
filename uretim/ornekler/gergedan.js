// ================= gergedan (Ceratotherium simum) =================
const at=t=>{let i=1;while(i<DUR.length&&t>=ST[i+1]-.3)i++;return i};
const RG='#a9a39b',RG2='#8d877f',MUD='#7a5232',GR='#e8c96a',GR2='#d9b25e',BRN='#8a6038';
function person(x,y,s,c='#5aa5c9',o={}){const hair=o.hair||'#5a3a22';const A=o.arms?`<path d="M-30,-160 L-110,${o.arms===2?-230:-160} M30,-160 L110,${o.arms===2?-230:-160}" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M-30,-160 L-110,${o.arms===2?-230:-160} M30,-160 L110,${o.arms===2?-230:-160}" stroke="#f3c9a0" stroke-width="12" stroke-linecap="round"/>`:'';
 const mouth=`<path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})">${A}<circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="${hair}" stroke="${K}" stroke-width="3"/>${o.hat?`<path d="M-46,-232 L46,-232 L30,-238 L24,-266 L-24,-266 L-30,-238Z" fill="${o.hat}" stroke="${K}" stroke-width="4"/>`:''}<circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/>${mouth}<rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function bubble(x,y,s,t,a,txt){const p=pop(t,a,.3);if(p<=0)return '';const w=Math.sin((t-a)*10)*3;return `<g transform="translate(${x},${y}) scale(${s*p}) rotate(${w})"><path d="M-90,-40 Q0,-70 90,-40 Q110,0 90,30 Q20,50 -10,40 L-40,70 L-34,36 Q-100,30 -106,0 Q-110,-24 -90,-40Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><text y="12" text-anchor="middle" font-size="40" fill="${K}">${txt}</text></g>`}
// ---------- arka planlar ----------
function sky(t,o={}){let g=`<rect width="1280" height="720" fill="${o.sky||'#ffe9b8'}"/>`;if(o.sun!==0)g+=`<circle cx="${o.sx||1110}" cy="${o.sy||110}" r="56" fill="#fff3a6" stroke="${K}" stroke-width="4"/>`;
 for(let i=0;i<3;i++)g+=`<ellipse cx="${((i*470+t*12)%1700)-200}" cy="${70+i*50}" rx="110" ry="24" fill="#fff" opacity=".8"/>`;return g}
function acacia(x,y,s,c='#6a9a3a'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-14,0 L-8,-150 L-70,-230 M-8,-150 L60,-240 M-6,-120 L8,-250" stroke="${K}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-14,0 L-8,-150 L-70,-230 M-8,-150 L60,-240 M-6,-120 L8,-250" stroke="${BRN}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-200,-240 C-190,-300 -60,-310 0,-300 C60,-316 190,-300 200,-246 C150,-226 -150,-222 -200,-240Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>`}
function shrub(x,y,s,c='#7aa04a'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-110,0 C-140,-50 -90,-100 -40,-80 C-20,-130 60,-130 70,-80 C120,-100 150,-40 110,0Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>`}
function grass(n,y0,col='#b8952e'){let g='';for(let i=0;i<n;i++){const x=(i*97)%1280,y=y0+(i*37)%(720-y0);g+=`<path d="M${x},${y} l6,-20 l6,20 M${x+12},${y} l7,-15" stroke="${col}" stroke-width="4" fill="none" stroke-linecap="round"/>`}return g}
function savanna(t,o={}){let g=sky(t,o);
 g+=`<path d="M0,450 Q200,410 420,440 T840,430 T1280,425 L1280,600 L0,600Z" fill="${o.far||'#d9c27a'}" stroke="${K}" stroke-width="4"/>`;
 if(o.trees!==0)[[150,470,.6],[1080,455,.7],[620,440,.38]].forEach(a=>g+=acacia(a[0],a[1],a[2]));
 g+=`<path d="M0,540 Q320,515 640,545 T1280,535 L1280,720 L0,720Z" fill="${o.g||GR}" stroke="${K}" stroke-width="5"/>`;
 g+=grass(16,580);return g}
function mudPool(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="380" ry="70" fill="${MUD}" stroke="${K}" stroke-width="6"/><ellipse cx="-80" cy="-14" rx="120" ry="16" fill="#9a6a44" opacity=".7"/><ellipse cx="140" cy="10" rx="60" ry="10" fill="#9a6a44" opacity=".6"/></g>`}
function dung(x,y,s){let g='';[[-60,0,50],[10,-6,60],[70,4,44],[-20,-40,40],[40,-44,36]].forEach(p=>g+=`<ellipse cx="${p[0]}" cy="${p[1]}" rx="${p[2]}" ry="${p[2]*.6}" fill="#6e4a2a" stroke="${K}" stroke-width="4"/>`);
 g+=`<path d="M-90,10 L-70,-20 M30,-30 L50,-60 M80,0 L100,-14" stroke="#c9a85a" stroke-width="4" stroke-linecap="round"/>`;return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
// ---------- gergedan ----------
// o: h (boynuz 0..1), calf, walk, run, sp, flip, mud (0..1), c (renk), kind:'white'|'black'|'indian'|'javan'|'sumatra'|'woolly', eat (baş eğik 0..1), ear, open (ağız), op
function rhino(x,y,s,t,o={}){const kind=o.kind||'white';const c=o.c||({white:RG,black:'#7f776d',indian:'#9a948c',javan:'#8f8f86',sumatra:'#8a6a55',woolly:'#8a6038'})[kind],c2=o.c2||lc(c,'#000',.18);
 const sp=o.sp||(o.run?14:6);const walk=o.run?1.6:(o.walk?1:0);const sw=k=>walk?Math.sin(t*sp+k)*16*walk:0;const bob=walk?Math.abs(Math.sin(t*sp))*(o.run?10:4):0;
 const h=o.h==null?1:o.h;const calf=!!o.calf;let g='';
 const leg=(lx,ang,col)=>`<g transform="rotate(${ang.toFixed(1)} ${lx} -120)"><path d="M${lx-28},-130 L${lx-26},-6 Q${lx},6 ${lx+26},-6 L${lx+28},-130Z" fill="${col}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M${lx-18},-8 l0,-10 M${lx},-6 l0,-10 M${lx+18},-8 l0,-10" stroke="${K}" stroke-width="3"/></g>`;
 const LL=calf?-12:0;
 g+=leg(-100,sw(0),c2)+leg(120,sw(Math.PI),c2);
 g+=`<g transform="translate(0,${-bob})">`;
 // kuyruk
 g+=`<path d="M-190,-190 Q-216,-150 -206,-110" stroke="${K}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-212,-118 l-6,22 l14,-4 l2,18 l10,-24Z" fill="${K}"/>`;
 // gövde
 g+=`<path d="M-200,-170 C-210,-250 -120,-290 -10,-282 C60,-300 140,-300 180,-250 C210,-210 200,-130 170,-100 C120,-70 -120,-66 -170,-96 C-196,-112 -200,-140 -200,-170Z" fill="${c}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
 if(kind==='indian')g+=`<path d="M60,-292 C40,-230 40,-150 70,-82 M-120,-276 C-140,-210 -140,-140 -110,-80 M-160,-130 C-60,-150 60,-150 170,-130" stroke="${K}" stroke-width="5" fill="none"/>`+[[-60,-200],[-20,-160],[20,-210],[100,-190],[-100,-150],[130,-150]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="${c2}" stroke="${K}" stroke-width="2"/>`).join('');
 else g+=`<path d="M100,-286 C80,-240 82,-170 100,-110 M-130,-250 C-150,-200 -150,-150 -130,-104" stroke="${c2}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 if(kind==='sumatra'||kind==='woolly'){const n=kind==='woolly'?40:22;for(let i=0;i<n;i++){const xx=-180+(i*53)%350,yy=-270+(i*29)%170;g+=`<path d="M${xx},${yy} q-6,14 2,26" stroke="${kind==='woolly'?'#5a3a1e':'#b0603a'}" stroke-width="${kind==='woolly'?6:4}" fill="none" stroke-linecap="round"/>`}}
 if(o.mud)g+=`<path d="M-200,-150 C-170,-170 -120,-130 -60,-160 C0,-190 60,-140 120,-170 C150,-180 190,-160 196,-140 C200,-120 180,-100 170,-100 C120,-70 -120,-66 -170,-96 C-196,-112 -200,-130 -200,-150Z" fill="${MUD}" opacity="${o.mud}"/>`;
 g+=leg(-150,sw(Math.PI)+LL*0,c)+leg(80,sw(0),c);
 // baş
 const eat=o.eat||0;const hr=(kind==='white'?12:-6)+eat*22+(o.hr||0)+(calf?-6:0);const hs=calf?1.22:1;
 g+=`<g transform="translate(150,-230) rotate(${hr}) scale(${hs}) translate(-150,230)">`;
 const ea=(o.ear||0)+Math.sin(t*2+(o.ph||0))*6;
 g+=`<g transform="rotate(${ea} 178 -262)"><path d="M168,-262 C150,-300 160,-332 178,-344 C196,-330 200,-296 190,-262Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M178,-332 L178,-276" stroke="${c2}" stroke-width="4"/></g>`;
 g+=`<path d="M140,-270 C200,-276 260,-240 300,-190 C320,-166 336,-140 340,-118 C342,-96 326,-84 300,-84 L210,-92 C170,-100 140,-150 136,-200 Z" fill="${c}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
 if(o.mud)g+=`<path d="M150,-140 C200,-150 260,-120 320,-110 C334,-98 326,-86 300,-84 L210,-92 C180,-98 160,-116 150,-140Z" fill="${MUD}" opacity="${o.mud}"/>`;
 // dudak
 if(kind==='black'||kind==='sumatra')g+=`<path d="M318,-120 C342,-120 356,-104 348,-86 C340,-94 330,-96 320,-94Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 else g+=`<path d="M318,-126 L344,-124 L346,-86 L314,-86Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M320,-100 L344,-100" stroke="${K}" stroke-width="3"/>`;
 if(o.open)g+=`<path d="M300,-86 L340,-86 L332,-74 L304,-76Z" fill="#c45a5a" stroke="${K}" stroke-width="4"/>`;
 g+=`<path d="M318,-140 q8,-4 14,2" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 // göz
 const bl=(t+(o.ph||0))%3.7<.13;g+=bl?`<path d="M232,-188 q10,6 20,0" stroke="${K}" stroke-width="4" fill="none"/>`:`<ellipse cx="242" cy="-188" rx="10" ry="11" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="245" cy="-187" r="6" fill="${K}"/><circle cx="247" cy="-190" r="2" fill="#fff"/>`;
 g+=`<path d="M226,-206 q16,-8 30,0" stroke="${c2}" stroke-width="4" fill="none"/>`;
 // boynuzlar
 const hc=kind==='woolly'?'#5a4636':'#cfc2a6';
 if(h<=.02)g+=`<ellipse cx="300" cy="-150" rx="20" ry="9" fill="#e8c4b0" stroke="${K}" stroke-width="4"/>`;
 else{const one=kind==='indian'||kind==='javan';const L1=(kind==='woolly'?220:kind==='indian'?80:kind==='javan'?40:kind==='sumatra'?60:kind==='black'?100:130)*h*(o.hs||1),L2=(kind==='sumatra'?24:kind==='woolly'?70:55)*h;
  const tipCut=o.cut?.55:1;
  g+=`<path d="M282,-150 C286,${-150-L1*.6*tipCut} ${300-L1*.2},${-150-L1*tipCut} ${296-L1*.22},${-152-L1*tipCut} C${310},${-150-L1*.5*tipCut} 318,${-150-L1*.2*tipCut} 322,-136Z" fill="${hc}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
  if(!one)g+=`<path d="M240,-176 C244,${-176-L2*.6} ${252},${-176-L2} ${250},${-178-L2} C262,${-176-L2*.5} 266,-178 270,-166Z" fill="${hc}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`}
 g+='</g></g>';
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
function oxpecker(x,y,s,t,o={}){const f=o.fly?Math.sin(t*20+(o.ph||0)):0;const peck=o.fly?0:Math.max(0,Math.sin(t*5+(o.ph||0)))*14;let g='';
 if(!o.fly)g+=`<path d="M-6,0 L-10,18 M8,0 L10,18" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`;
 g+=`<path d="M-30,-14 L-66,-4 L-62,8 L-26,0Z" fill="#7a5a3a" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`;
 g+=`<ellipse cx="0" cy="-12" rx="32" ry="20" fill="#9a7a52" stroke="${K}" stroke-width="4"/><ellipse cx="6" cy="-6" rx="18" ry="10" fill="#e8d2a0"/>`;
 g+=`<g transform="rotate(${peck} 26 -26)"><circle cx="26" cy="-26" r="15" fill="#9a7a52" stroke="${K}" stroke-width="4"/><circle cx="31" cy="-29" r="5.5" fill="#ffd34d" stroke="${K}" stroke-width="2"/><circle cx="32" cy="-29" r="2.5" fill="${K}"/><path d="M38,-28 L58,-22 L38,-18Z" fill="#e8483a" stroke="${K}" stroke-width="3" stroke-linejoin="round"/></g>`;
 g+=`<g transform="translate(-4,-20) scale(1,${o.fly?f.toFixed(2):.4}) rotate(${o.fly?-90:-10})"><path d="M0,0 C14,-6 40,-6 52,0 C40,8 14,10 0,6Z" fill="#6e5236" stroke="${K}" stroke-width="3"/></g>`;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})">${g}</g>`}
function fly(x,y,t,ph=0){const xx=x+Math.sin(t*7+ph)*30,yy=y+Math.cos(t*9+ph)*20;return `<g transform="translate(${xx},${yy})"><ellipse cx="-6" cy="-8" rx="8" ry="5" fill="#fff" opacity=".8" stroke="${K}" stroke-width="2"/><ellipse cx="6" cy="-8" rx="8" ry="5" fill="#fff" opacity=".8" stroke="${K}" stroke-width="2"/><circle r="6" fill="#2a2a2a"/></g>`}
function car(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-110,-20 L-100,-60 L-50,-64 L-20,-100 L60,-100 L90,-62 L120,-56 L124,-20Z" fill="#4f8fe0" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-12,-90 L54,-90 L76,-62 L-36,-62Z" fill="#bfe6ff" stroke="${K}" stroke-width="4"/><circle cx="-60" cy="-16" r="22" fill="#3d4250" stroke="${K}" stroke-width="5"/><circle cx="74" cy="-16" r="22" fill="#3d4250" stroke="${K}" stroke-width="5"/></g>`}
function elephant(x,y,s){const c='#9aa3ad';return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-110,-150 L-110,0 L-70,0 L-70,-100 M70,-100 L70,0 L110,0 L110,-150" fill="${c}" stroke="${K}" stroke-width="6"/><ellipse cx="0" cy="-200" rx="170" ry="120" fill="${c}" stroke="${K}" stroke-width="6"/><circle cx="160" cy="-260" r="80" fill="${c}" stroke="${K}" stroke-width="6"/><path d="M220,-230 C260,-180 250,-90 220,-40" stroke="${K}" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M220,-230 C260,-180 250,-90 220,-40" stroke="${c}" stroke-width="28" fill="none" stroke-linecap="round"/><path d="M110,-310 C40,-330 30,-200 100,-190Z" fill="#b8c0c8" stroke="${K}" stroke-width="5"/><circle cx="190" cy="-275" r="7" fill="${K}"/></g>`}
function nail(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,60 L-40,-30 C-40,-80 40,-80 40,-30 L40,60Z" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-28,-10 C-28,-56 28,-56 28,-10 L28,10 L-28,10Z" fill="#fde3e3" stroke="${K}" stroke-width="4"/></g>`}
function hair(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})">${[-30,-15,0,15,30].map((d,i)=>`<path d="M${d},50 C${d+20},10 ${d-20},-20 ${d+6},-60" stroke="#5a3a22" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}</g>`}
function bone(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-10 L60,-10 L60,10 L-60,10Z" fill="#fffdf6" stroke="${K}" stroke-width="5"/><circle cx="-66" cy="-14" r="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><circle cx="-66" cy="14" r="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><circle cx="66" cy="-14" r="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><circle cx="66" cy="14" r="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><rect x="-58" y="-8" width="116" height="16" fill="#fffdf6"/></g>`}
function scale2(x,y,s,tilt){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,0 L30,0 L10,-260 L-10,-260Z" fill="#c7cfdb" stroke="${K}" stroke-width="5"/><g transform="translate(0,-260) rotate(${tilt})"><rect x="-420" y="-10" width="840" height="20" rx="8" fill="#e0a85a" stroke="${K}" stroke-width="5"/></g><circle cy="-260" r="18" fill="#ffd34d" stroke="${K}" stroke-width="5"/></g>`}
function calendar(x,y,s,txt1,txt2,col='#e04f5f'){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-110" y="-110" width="220" height="220" rx="18" fill="#fffdf6" stroke="${K}" stroke-width="6"/><rect x="-110" y="-110" width="220" height="64" rx="18" fill="${col}" stroke="${K}" stroke-width="6"/><text y="-64" text-anchor="middle" font-size="36" fill="#fff">${txt2}</text><text y="60" text-anchor="middle" font-size="100" fill="${K}">${txt1}</text></g>`}
function sniff(x,y,t,a,flip=0){if(t<a)return '';let g='';for(let i=0;i<3;i++){const p=((t-a)*.8+i/3)%1;const xx=x+(flip?-1:1)*(40+p*200);g+=`<path d="M${xx},${y-40} q14,20 0,40 q-14,20 0,40" stroke="#7fbf5a" stroke-width="7" fill="none" stroke-linecap="round" opacity="${1-p}"/>`}return g}
function scrollBg(t,v){let g=savanna(t,{trees:0});[0,520,1040].forEach((b,i)=>{const x=((b-t*v)%1560+1560)%1560-140;g+=acacia(x,560,[.6,.7,.55][i])});return g}
// ================= sahneler =================
function sIntro(t){let g=savanna(t);g+=rhino(560,640,1.15,t,{});
 g+=big('GERGEDAN',640,170,110,t,W(1,'gergedan'),'#ffd34d');if(t>W(1,'burnunun'))g+=ring(560+322*1.15*1.0-20,640-330,t,W(1,'burnunun'),'#fff',70);
 g+=card('BURNUNDA BİR SÜRPRİZ!',640,670,40,t,W(1,'sürprizle'),{bg:'#bff0d8'});return g}
function sLand(t){const n=at(t);let g='';
 if(n<=2){const C=[[ST[2],640,360,1.6],[E(2)+.6,640,360,1]];g+=cam(C,t,savanna(t));
  const a=W(2,'sarı'),b=W(2,'dikenli'),c=W(2,'güneş');g+=card('AFRİKA',640,110,56,t,ST[2]+.1,{bg:'#ffd34d',until:a});
  g+=card('SARI ÇİMENLER',300,620,36,t,a,{bg:'#fff3c8'})+card('DİKENLİ AĞAÇLAR',980,620,36,t,b,{bg:'#bff0d8'});if(t>c)g+=card('SICACIK GÜNEŞ',640,110,44,t,c,{bg:'#ffd34d'})}
 else{g+=savanna(t,{trees:0});g+=acacia(1050,560,.9);const q=ph(t,ST[3],W(3,'saklı'));g+=rhino(lerp(-200,560,q),660,.9,t,{walk:q<1,c:RG});
  g+=shrub(330,700,1.2,'#6a9a3a')+shrub(840,700,1.3,'#7aa04a')+shrub(600,720,1.1,'#5f8f3a');
  g+=card('SESSİZ VE SAKLI BİR YER',640,110,44,t,W(3,'sessiz'),{bg:'#bff0d8'})}
 return g}
function sBirth(t){const n=at(t);let g='';
 if(n<=4){g+=bgFlat('#fff3dc','#ffe9c4',t);g+=rhino(330,560,.75,t,{});const a=W(4,'on altı'),b=W(4,'insan');
  const bar=(y,w,col,lbl,tt)=>{const p=ph(t,tt,tt+1);return `<rect x="700" y="${y}" width="${w*p}" height="70" rx="12" fill="${col}" stroke="${K}" stroke-width="5"/>`+card(lbl,700+w*p+0,y-40,30,t,tt+.6)};
  if(t>a)g+=bar(260,500,'#ffd34d','16 AY',a);if(t>b)g+=bar(440,280,'#7fc8ec','İNSAN: 9 AY',b);
  g+=card('16 AY!',640,110,56,t,a,{bg:'#ffd34d',until:b});if(t>b)g+=card('NEREDEYSE İKİ KATI!',640,110,46,t,b+.8,{bg:'#bff0d8'})}
 else if(n===5){g+=savanna(t);g+=rhino(330,650,.85,t,{h:1});g+=rhino(820,660,.55,t,{calf:1,h:0});const k=W(5,'elli');
  g+=card('YAKLAŞIK 50 KİLO',820,330,40,t,k,{bg:'#ffd34d'});g+=card('KOCA BİR ÇOCUK KADAR',640,110,44,t,W(5,'koca'),{bg:'#bff0d8'})}
 else{const C=[[ST[6],640,360,1],[ST[6]+1.4,880,500,2.2]];g+=cam(C,t,savanna(t)+rhino(640,640,.9,t,{calf:1,h:0}));
  const k=W(6,'tümsek');g+=card('HENÜZ BOYNUZ YOK',640,110,46,t,W(6,'henüz'),{until:k});if(t>k){g+=ring(680,360,t,k,'#fff',80);g+=card('KÜÇÜK BİR TÜMSEK',640,110,46,t,k,{bg:'#f4a6c6'})}}
 return g}
function sStand(t){const n=at(t);let g='';
 if(n<=7){g+=savanna(t);g+=rhino(300,650,.85,t,{eat:.4});const k=W(7,'ayağa'),p=ph(t,ST[7],k+.6);const wob=p<1?Math.sin(t*14)*6:Math.sin(t*6)*1.5;
  g+=`<g transform="translate(800,660) rotate(${wob}) scale(1,${lerp(.55,1,p)}) translate(-800,-660)">${rhino(800,660,.55,t,{calf:1,h:0})}</g>`;
  g+=card('TİTREK BACAKLAR',640,110,46,t,W(7,'titrek'),{until:k});if(t>k)g+=card('AYAĞA KALK!',640,110,52,t,k,{bg:'#ffd34d'})}
 else{g+=scrollBg(t,60);
  g+=rhino(760,650,.85,t,{walk:1});g+=rhino(320,660,.55,t,{calf:1,h:0,walk:1,sp:8});
  const k=W(8,'tehlikeli');g+=card('BİRKAÇ SAAT SONRA',640,110,46,t,ST[8]+.1,{until:k});if(t>k)g+=card('OYALANMAK TEHLİKELİ!',640,110,46,t,k,{bg:'#ffb3b3'})}
 return g}
function sMilk(t){const n=at(t);let g='';
 if(n<=9){g+=savanna(t);g+=rhino(560,640,1,t,{eat:.5});g+=rhino(470,670,.5,t,{calf:1,h:0,flip:1,hr:-18});g+=heart(470,380,.8,t,W(9,'sütünü'));
  g+=card('ANNE SÜTÜ',640,110,52,t,W(9,'sütünü'),{bg:'#fffdf6'})}
 else{g+=savanna(t);const k=W(10,'Annen'),q=ph(t,k,E(10)+.3);g+=rhino(lerp(1500,920,q),640,.85,t,{flip:1,run:q<1});
  g+=rhino(420,660,.55,t,{calf:1,h:0,open:t<k+.5});g+=bubble(560,330,.9,t,W(10,'ince'),'İİİK!');
  g+=card('İNCE BİR SES',640,110,46,t,W(10,'ince'),{until:k});if(t>k)g+=card('ANNEN KOŞA KOŞA GELİR',640,110,44,t,k,{bg:'#bff0d8'})}
 return g}
function sGrass(t){const n=at(t);let g='';
 if(n<=11){g+=savanna(t);g+=rhino(640,650,.75,t,{calf:1,h:.05,eat:1});const a=W(11,'taze'),b=W(11,'Süt'),c=W(11,'Hımm');
  g+=card('2 AYLIK',640,110,52,t,ST[11]+.1,{until:a});if(t>a)g+=card('TAZE OTLAR',640,110,48,t,a,{bg:'#bff0d8',until:b});if(t>b)g+=card('SÜT DE DEVAM!',640,110,48,t,b,{bg:'#fffdf6',until:c});if(t>c)g+=card('HIMM, FENA DEĞİL!',640,110,48,t,c,{bg:'#ffd34d'})}
 else if(n===12){g+=bgFlat('#eef2f6','#e2e8ee',t);g+=rhino(560,640,1.15,t,{});const k=W(12,'gri');
  g+=big('BEYAZ?',640,150,100,t,W(12,'beyaz'),'#fff');if(t>k){g+=xmark(950,160,.9,t,k);g+=card('RENGİN GRİ!',640,670,48,t,k,{bg:'#d6dbe6'})}}
 else{g+=bgFlat('#f6eefc','#ece0f6',t);g+=rhino(560,640,1.15,t,{});g+=qmark(980,250,1,t,ST[13]+.2)+qmark(220,280,.7,t,ST[13]+.8);
  g+=card('İSMİN GİZEMİ',640,110,50,t,ST[13]+.1,{until:W(13,'Bilim')});if(t>W(13,'Bilim'))g+=card('HÂLÂ ARAŞTIRILIYOR',640,110,46,t,W(13,'Bilim'),{bg:'#fff3c8'})}
 return g}
function mower(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-60" width="180" height="60" rx="14" fill="#e04f5f" stroke="${K}" stroke-width="5"/><path d="M60,-60 L140,-170 L170,-170" stroke="${K}" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="-60" cy="4" r="24" fill="#3d4250" stroke="${K}" stroke-width="5"/><circle cx="60" cy="4" r="24" fill="#3d4250" stroke="${K}" stroke-width="5"/></g>`}
function sLip(t){const n=at(t);let g='';
 if(n<=14){const C=[[ST[14],640,360,1],[ST[14]+1.2,860,515,1.8]];g+=cam(C,t,savanna(t,{trees:0})+rhino(560,660,1,t,{eat:.6}));
  const k=W(14,'çim');if(t>W(14,'geniş'))g+=ring(720,400,t,W(14,'geniş'),'#fff',80);
  if(t>k)g+=`<g transform="translate(1060,600) scale(${pop(t,k)})">${mower(0,0,1)}</g>`;
  g+=card('GENİŞ VE DÜMDÜZ AĞIZ',640,110,44,t,W(14,'geniş'),{until:k});if(t>k)g+=card('ÇİM BİÇME MAKİNESİ!',640,110,46,t,k,{bg:'#ffd34d'})}
 else if(n===15){g+=savanna(t);const sw=Math.sin(t*.8);g+=rhino(560+sw*60,650,1,t,{eat:1,walk:0});const k=W(15,'et yemez');
  g+=card('SAATLERCE OTLARSIN',640,110,46,t,W(15,'saatlerce'),{until:k});if(t>k){g+=card('SADECE BİTKİ!',640,110,50,t,W(15,'sadece'),{bg:'#bff0d8'});g+=xmark(1080,280,.7,t,k)+`<g transform="translate(1080,280)" opacity="${pop(t,k)}"><path d="M-40,-10 C-40,-40 40,-40 40,-10 C40,20 -40,20 -40,-10Z" fill="#e88a7a" stroke="${K}" stroke-width="4"/></g>`+xmark(1080,280,.7,t,k)}}
 else{g+=savanna(t,{trees:0,sx:640,sy:100});g+=`<ellipse cx="640" cy="640" rx="360" ry="60" fill="#000" opacity=".18"/>`;g+=acacia(640,640,1.5);g+=rhino(520,660,.8,t,{eat:.3,h:.25});
  const k=W(16,'serinleyince');g+=card('EN SICAK SAATLER: GÖLGE',640,110,42,t,W(16,'sıcak'),{until:k});if(t>k)g+=card('SERİNLEYİNCE YİNE OTLA',640,110,42,t,k,{bg:'#bff0d8'})}
 return g}
function sBlack(t){let g=savanna(t,{trees:0});g+=acacia(980,620,1.3,'#5f8f3a');g+=rhino(560,660,.95,t,{kind:'black',hr:-28,open:Math.sin(t*4)>0});
 const k=W(17,'sivri');if(t>k)g+=ring(560+330*.95,660-330*.95+60,t,k,'#fff',70);
 g+=card('KARA GERGEDAN',640,110,50,t,W(17,'kara'),{bg:'#d6dbe6',until:k});if(t>k)g+=card('SİVRİ ÜST DUDAK',640,110,48,t,k,{bg:'#ffd34d'});return g}
function sFront(t){let g=scrollBg(t,80);
 g+=rhino(840,670,.55,t,{calf:1,h:.15,walk:1,sp:8});g+=rhino(360,650,.85,t,{walk:1});
 const a=W(18,'önden'),b=W(18,'arkadan');if(t>a)g+=card('SEN ÖNDE',840,300,38,t,a,{bg:'#ffd34d'});if(t>b)g+=card('ANNEN ARKADA',360,240,38,t,b,{bg:'#bff0d8'});
 g+=card('ANNEN SENİ İZLER',640,110,46,t,W(18,'korumak'),{bg:'#fffdf6'});return g}
function sMud(t){const n=at(t);let g=savanna(t);g+=mudPool(640,640,1.2);
 const m=n<=19?ph(t,W(19,'çamur'),E(19)+.5)*.6:n===20?lerp(.6,.95,ph(t,ST[20],E(20))):.95;const roll=n===20?Math.sin(t*3)*8:0;
 g+=`<g transform="rotate(${roll} 640 640)">${rhino(640,650,.75,t,{h:.3,mud:m,calf:1})}</g>`;
 for(let i=0;i<5;i++){const p=((t*.9+i/5)%1);g+=`<circle cx="${640+Math.cos(i*1.3)*(140+p*120)}" cy="${640-p*90}" r="${10-p*6}" fill="${MUD}" stroke="${K}" stroke-width="2" opacity="${(n>=20?1:0)*(1-p)}"/>`}
 if(n<=19){g+=card('6 AYLIK',640,110,52,t,ST[19]+.1,{until:W(19,'çamur')});if(t>W(19,'çamur'))g+=card('ÇAMUR BANYOSU!',640,110,52,t,W(19,'çamur'),{bg:'#e0b98a'})}
 else if(n===20){g+=card('YUVARLAN YUVARLAN',640,110,46,t,ST[20]+.1,{until:W(20,'Peki')});if(t>W(20,'Peki')){g+=card('NEDEN?',640,110,52,t,W(20,'Peki'),{bg:'#fff3c8'});g+=qmark(1050,300,.8,t,W(20,'Peki'))}}
 else if(n===21){const a=W(21,'güneş kremi'),b=W(21,'serinletir');g+=card('GÜNEŞ KREMİ',300,300,38,t,a,{bg:'#ffd34d'});if(t>b)g+=card('SERİNLETİR',980,300,38,t,b,{bg:'#bff0d8'});g+=card('ÇAMUR NE İŞE YARAR?',640,110,44,t,ST[21]+.1,{bg:'#e0b98a'})}
 else if(n===22){const k=W(22,'sinekleri');for(let i=0;i<4;i++){const away=ph(t,k+.4,k+1.6);g+=fly(lerp(700,700+Math.cos(i*1.6)*600,away),lerp(450,450-300*Math.sin(i*1.1+.5),away),t,i)}
  if(t>k+.4)g+=xmark(1050,250,.6,t,k+.6);g+=card('SİNEKLERE KALKAN!',640,110,48,t,k,{bg:'#bff0d8'})}
 else{const k=W(23,'hassastır');g+=card('KALIN AMA HASSAS DERİ',640,110,44,t,ST[23]+.1,{until:W(23,'Bu yüzden')});if(t>W(23,'Bu yüzden')){g+=card('ÇAMUR EN İYİ ARKADAŞIN',640,110,44,t,W(23,'Bu yüzden'),{bg:'#e0b98a'});g+=heart(1050,280,.9,t,W(23,'Bu yüzden'))}}
 return g}
function sBirds(t){const n=at(t);let g=savanna(t);
 const S=.95,rx=600,ry=660;g+=rhino(rx,ry,S,t,{h:.35,ear:n===25?20:0});
 const P=[[-80,-285],[20,-295],[110,-285]];
 if(n<=24){const a=W(24,'öküzkuşları');P.forEach(([dx,dy],i)=>{const tt=a+i*.4;if(t<tt)return;const q=ph(t,tt,tt+1);g+=oxpecker(lerp(1400,rx+dx*S,q),lerp(150,ry+dy*S,q),.9,t,{fly:q<1,ph:i,flip:i===1})});
  g+=card('ÖKÜZKUŞLARI!',640,110,50,t,a,{bg:'#ffd34d',until:W(24,'keneleri')});if(t>W(24,'keneleri'))g+=card('KENE AVCILARI',640,110,48,t,W(24,'keneleri'),{bg:'#bff0d8'})}
 else{const a=W(25,'ötüp');P.forEach(([dx,dy],i)=>{const q=ph(t,a,a+1.4);g+=oxpecker(rx+dx*S+q*(i-1)*300,ry+dy*S-q*350,.9,t,{fly:q>0,ph:i})});
  if(t>a)g+=bubble(900,330,.8,t,a,'CİK CİK!');
  g+=card('TEHLİKE!',640,110,52,t,a,{bg:'#ffb3b3',until:W(25,'dikkatli')});if(t>W(25,'dikkatli'))g+=card('DİKKATLİ OL!',640,110,50,t,W(25,'dikkatli'),{bg:'#ffd34d'})}
 return g}
function sSense(t){const n=at(t);let g='';
 if(n<=26){g+=savanna(t,{trees:0});g+=rhino(320,660,.8,t,{h:.4});const k=W(26,'ağacı');
  g+=`<g filter="url(#bl)"><defs><filter id="bl"><feGaussianBlur stdDeviation="${lerp(0,8,ph(t,ST[26],ST[26]+1))}"/></filter></defs>${shrub(950,600,1.1,'#5f8f3a')}<path d="M920,600 L940,700 M990,600 L980,700" stroke="${K}" stroke-width="18"/></g>`;
  if(t>k)g+=qmark(950,320,.8,t,k);g+=card('GÖZLER PEK İYİ GÖRMEZ',640,110,44,t,ST[26]+.1,{until:k});if(t>k)g+=card('BU BİR HAYVAN MI?',640,110,46,t,k,{bg:'#fff3c8'})}
 else{g+=savanna(t);const a=W(27,'Kokuları'),b=W(27,'kulaklarını');g+=rhino(480,660,.95,t,{h:.4,ear:t>b?Math.sin(t*4)*40:0});g+=sniff(480+330*.95,660-110*.95,t,a);
  if(t>b)g+=ring(480+178*.95,660-330*.95,t,b,'#fff',60);
  g+=card('SÜPER BURUN',640,110,48,t,W(27,'burnun'),{bg:'#bff0d8',until:b});if(t>b)g+=card('KULAKLAR HER YÖNE DÖNER',640,110,42,t,b,{bg:'#ffd34d'})}
 return g}
function sHorn(t){const n=at(t);let g='';
 if(n<=29){const hh=n===28?lerp(.15,.45,ph(t,ST[28],E(28))):lerp(.45,.7,ph(t,ST[29],E(29)));const C=[[ST[28],640,360,1],[ST[28]+1.3,800,420,1.5]];
  g+=cam(C,t,savanna(t,{trees:0})+rhino(560,660,1,t,{h:hh}));
  if(n===28)g+=card('1 YAŞINDA',640,110,52,t,ST[28]+.1,{until:W(28,'iki')});if(n===28&&t>W(28,'iki'))g+=card('İKİ BOYNUZ!',640,110,52,t,W(28,'iki'),{bg:'#ffd34d'});
  if(n===29){g+=card('ÖNDEKİ UZUN',1000,200,34,t,W(29,'Öndeki'),{bg:'#ffd34d'})+card('ARKADAKİ KISA',420,250,34,t,W(29,'arkadaki'),{bg:'#bff0d8'});g+=card('BÜYÜDÜKÇE BÜYÜR',640,110,44,t,W(29,'büyüdükçe'),{bg:'#fffdf6'})}}
 else if(n===30){g+=bgFlat('#f6eefc','#ece0f6',t);g+=`<g transform="translate(640,420) scale(2.4)"><path d="M-40,60 C-30,0 0,-80 -10,-110 C20,-60 40,0 40,60Z" fill="#cfc2a6" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>`;
  const a=W(30,'Kemikten'),b=W(30,'Hayır'),c=W(30,'Keratinden');if(t>a&&t<c+.2)g+=bone(1000,380,1.1)+xmark(1000,380,.9,t,b);
  g+=card('NEYDEN YAPILMIŞ?',640,110,46,t,ST[30]+.1,{until:a});if(t>a)g+=card('KEMİK Mİ?',640,110,48,t,a,{until:c});if(t>c)g+=card('KERATİN!',640,110,56,t,c,{bg:'#ffd34d'})}
 else if(n===31){g+=bgFlat('#fff3dc','#ffe9c4',t);const a=W(31,'saçının'),b=W(31,'tırnaklarının');g+=card('KERATİN',640,110,52,t,ST[31]+.1,{bg:'#ffd34d'});
  if(t>a)g+=`<g transform="translate(400,400) scale(${pop(t,a)*1.6})">${hair(0,0,1)}</g>`+card('SAÇ',400,580,40,t,a);if(t>b)g+=`<g transform="translate(880,400) scale(${pop(t,b)*1.6})">${nail(0,0,1)}</g>`+card('TIRNAK',880,580,40,t,b)}
 else if(n===32){g+=bgFlat('#fff3dc','#ffe9c4',t);g+=`<g transform="translate(640,430) scale(2.6)"><path d="M-40,60 C-30,0 0,-80 -10,-110 C20,-60 40,0 40,60Z" fill="#cfc2a6" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>${[-24,-12,0,12,24].map(d=>`<path d="M${d},58 C${d+4},20 ${d*0.4},-30 ${-6+d*0.15},-90" stroke="#a89a7e" stroke-width="2.5" fill="none"/>`).join('')}</g>`;
  g+=hair(300,420,1)+nail(990,420,1);g+=card('SIKICA YAPIŞMIŞ SAÇ VE TIRNAK',640,110,40,t,W(32,'sıkıca'),{bg:'#ffd34d'})}
 else if(n===33){g+=savanna(t,{trees:0});const hh=lerp(.7,1,ph(t,ST[33],E(33)+.5));g+=rhino(560,660,1,t,{h:hh});g+=arrow(1000,420,1000,220,'#ffd34d');
  g+=card('HAYAT BOYU UZAR',640,110,48,t,W(33,'hayatın'),{bg:'#bff0d8'})}
 else{g+=savanna(t,{trees:0});const k=W(34,'kırılsa'),r=W(34,'yeniden');g+=rhino(560,660,1,t,{h:1,cut:t>k&&t<r+1.2?1:0});
  if(t>r+1.2)g+=spark(890,280,.7,t,r+1.2);g+=card('UCU KIRILSA BİLE',640,110,46,t,k,{until:r,bg:'#ffb3b3'});if(t>r)g+=card('YENİDEN UZAR!',640,110,50,t,r,{bg:'#bff0d8'})}
 return g}
function sUse(t){let g=bgFlat('#eef6ff','#e2eefc',t);const A=[['korumak','KORUNMAK',230],['kazmak','KAZMAK',640],['itmek','DAL İTMEK',1050]];
 A.forEach(([w,l,x],i)=>{const a=W(35,w);if(t<a)return;const p=pop(t,a);
  let inner=savanna(t,{trees:0});if(i===0)inner+=rhino(640,660,1,t,{h:1,hr:-10})+`<g transform="translate(950,450)">${xmark(0,0,1,t,0)}</g>`;else if(i===1)inner+=rhino(640,680,1,t,{h:1,eat:1.5})+`<ellipse cx="1000" cy="680" rx="120" ry="30" fill="#8a6038"/>`;else inner+=acacia(1050,700,1.2)+rhino(560,680,1,t,{h:1,hr:-20});
  g+=`<g transform="translate(${x},380) scale(${p}) rotate(${i%2?2:-2})"><rect x="-190" y="-115" width="380" height="230" rx="14" fill="#fff" stroke="${K}" stroke-width="5"/><svg x="-180" y="-105" width="360" height="210" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">${inner}</svg></g>`;g+=card(l,x,570,34,t,a)});
 g+=card('BOYNUZ NE İŞE YARAR?',640,110,44,t,ST[35]+.1,{bg:'#ffd34d'});return g}
function sRun(t){const n=at(t);let g=scrollBg(t,n<=36?300:420);
 g+=rhino(600,660,.9,t,{h:.8,run:1});for(let i=0;i<5;i++){const y=380+i*55,p=((t*3+i*.3)%1);g+=`<path d="M${200-p*200},${y} L${330-p*200},${y}" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="${1-p}"/>`}
 for(let i=0;i<3;i++){const p=((t*2+i/3)%1);g+=`<circle cx="${380-p*260}" cy="${660-p*40}" r="${20+p*30}" fill="#e8d2a0" opacity="${.7*(1-p)}"/>`}
 if(n<=36){g+=card('2 YAŞINDA',640,110,52,t,ST[36]+.1,{until:W(36,'hızlısın')});if(t>W(36,'hızlısın'))g+=card('ŞAŞIRTICI DERECEDE HIZLI!',640,110,44,t,W(36,'hızlısın'),{bg:'#ffd34d'})}
 else{const k=W(37,'kırk');g+=car(1080,670,.9);g+=card('SAATTE 40 KM!',640,110,52,t,k,{bg:'#ffd34d'})}
 return g}
function sDung(t){const n=at(t);let g=savanna(t);g+=dung(900,650,1.2);
 if(n<=38){const k=W(38,'aynı');g+=rhino(420,660,.85,t,{h:.85});g+=card('İLGİNÇ BİR ALIŞKANLIK',640,110,44,t,ST[38]+.1,{until:k});if(t>k)g+=card('HEP AYNI TUVALET!',640,110,48,t,k,{bg:'#e0b98a'})}
 else if(n===39){g+=rhino(420,660,.85,t,{h:.85});const k=W(39,'mesaj');if(t>k)g+=`<g transform="translate(900,330) scale(${pop(t,k)})"><rect x="-150" y="-90" width="300" height="180" rx="14" fill="#c79a5a" stroke="${K}" stroke-width="6"/>${[[-100,-50],[20,-60],[-60,20],[60,10]].map((p,i)=>`<rect x="${p[0]}" y="${p[1]}" width="80" height="50" fill="${['#ffd34d','#bff0d8','#f4a6c6','#fffdf6'][i]}" stroke="${K}" stroke-width="3" transform="rotate(${i*5-8} ${p[0]+40} ${p[1]+25})"/>`).join('')}</g>`;
  g+=card('MESAJ PANOSU!',640,110,50,t,k,{bg:'#ffd34d'})}
 else{const q=ph(t,ST[40],W(40,'koklar'));g+=rhino(lerp(-200,620,q),660,.85,t,{h:1,walk:q<1,eat:q>=1?1:0});g+=sniff(620+300*.85,600,t,W(40,'koklar'));
  const a=W(40,'kimin'),b=W(40,'erkek');if(t>a)g+=qmark(400,300,.7,t,a);g+=card('KOKLA VE ANLA',640,110,48,t,W(40,'koklar'),{until:b});if(t>b)g+=card('KİM GEÇMİŞ? ERKEK Mİ, DİŞİ Mİ?',640,110,38,t,b,{bg:'#bff0d8'})}
 return g}
function sGrow(t){const n=at(t);let g='';
 if(n<=41){g+=savanna(t);const k=W(41,'kendi');g+=rhino(330,650,.85,t,{h:1});g+=heart(330,300,.7,t,W(41,'kardeş'));const q=ph(t,k,E(41)+.4);g+=rhino(lerp(800,1100,q),660,.7,t,{h:.85,walk:q>0&&q<1});
  g+=card('3 YAŞINDA',640,110,52,t,ST[41]+.1,{until:W(41,'kardeş')});if(t>W(41,'kardeş'))g+=card('YENİ BİR KARDEŞ GELİYOR',640,110,44,t,W(41,'kardeş'),{until:k});if(t>k)g+=card('KENDİ YOLUNU BUL!',640,110,48,t,k,{bg:'#ffd34d'})}
 else{g+=savanna(t);[[150,.5,0],[470,.55,1],[790,.52,2],[1130,.5,3]].forEach(([x,s,i])=>g+=rhino(x,640+i%2*30,s,t,{h:.85,eat:(Math.sin(t+i)>0)?1:.2,ph:i,flip:i===3}));
  if(n<=42){g+=card('ARKADAŞ CANLISI',640,110,48,t,W(42,'arkadaş'),{bg:'#bff0d8',until:W(42,'Genç')});if(t>W(42,'Genç'))g+=card('KÜÇÜK GRUPLAR',640,110,48,t,W(42,'Genç'),{bg:'#fffdf6'})}
  else{g+=card('BİR GRUP GERGEDAN',640,110,46,t,ST[43]+.1,{until:W(43,'crash')});if(t>W(43,'crash'))g+=big('CRASH!',640,160,100,t,W(43,'crash'),'#ffd34d')}}
 return g}
function sBig(t){const n=at(t);let g='';
 if(n<=44){g+=bgFlat('#eef6ff','#e2eefc',t);const k=W(44,'iki tondan');const tilt=lerp(0,-8,ph(t,k,k+1));g+=scale2(640,700,1,tilt);
  const sn=Math.sin(tilt*Math.PI/180);g+=rhino(400,432-sn*240,.6,t,{h:1});g+=car(900,436+sn*260,.9);
  g+=card('KOCAMAN!',640,110,52,t,ST[44]+.1,{until:k});if(t>k)g+=card('İKİ TONDAN AĞIR',640,110,48,t,k,{bg:'#ffd34d'})}
 else{g+=savanna(t);const k=W(45,'filler');g+=rhino(330,660,.85,t,{h:1});if(t>k)g+=`<g transform="translate(900,670) scale(${pop(t,k)}) translate(-900,-670)">${elephant(900,670,1)}</g>`;
  g+=card('BİR ARABADAN AĞIR!',640,110,48,t,ST[45]+.1,{until:k});if(t>k)g+=card('SADECE FİLLER DAHA İRİ',640,110,46,t,k,{bg:'#bff0d8'})}
 return g}
function panel(x,y,s,t,a,inner,lbl){const p=pop(t,a);if(p<=0)return '';return `<g transform="translate(${x},${y}) scale(${p*s}) rotate(${(x%3)-1})"><rect x="-190" y="-115" width="380" height="230" rx="14" fill="#fff" stroke="${K}" stroke-width="5"/><svg x="-180" y="-105" width="360" height="210" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">${inner}</svg></g>`+card(lbl,x,y+115*s+20,30,t,a)}
function sSpecies(t){const n=at(t);let g='';
 if(n<=47){g+=bgFlat('#fff3dc','#ffe9c4',t);const sv=savanna(t,{trees:0,sun:0}),fo=`<rect width="1280" height="720" fill="#bfe0a8"/>${shrub(200,600,2,'#4f9248')}${shrub(1100,600,2,'#4f9248')}<rect y="600" width="1280" height="120" fill="#7fbf5a"/>`;
  g+=big('5 TÜR',640,140,70,t,W(46,'beş'),'#ffd34d');
  g+=card('AFRİKA',335,190,30,t,W(46,"Afrika'da"),{bg:'#ffd34d'});g+=card('ASYA',945,190,30,t,W(47,"Asya'da"),{bg:'#bff0d8'});
  g+=panel(190,330,.72,t,W(46,'beyaz'),sv+rhino(640,680,1.4,t,{h:1}),'BEYAZ');
  g+=panel(480,330,.72,t,W(46,'kara'),sv+rhino(640,680,1.4,t,{kind:'black',h:1}),'KARA');
  g+=panel(800,330,.72,t,W(47,'Hint'),fo+rhino(640,680,1.4,t,{kind:'indian',h:1}),'HİNT');
  g+=panel(1090,330,.72,t,W(47,'Cava'),fo+rhino(640,680,1.4,t,{kind:'javan',h:1}),'CAVA');
  g+=panel(945,560,.66,t,W(47,'Sumatra'),fo+rhino(640,680,1.2,t,{kind:'sumatra',h:1}),'SUMATRA');
  if(t>W(47,'tek'))g+=card('TEK BOYNUZ',400,560,34,t,W(47,'tek'),{bg:'#fffdf6'})}
 else if(n===48){g+=`<rect width="1280" height="720" fill="#bfe0a8"/>`+shrub(160,620,2,'#4f9248')+shrub(1150,620,2.2,'#4f9248')+`<path d="M0,620 Q640,600 1280,630 L1280,720 L0,720Z" fill="#7fbf5a" stroke="${K}" stroke-width="5"/>`;
  g+=rhino(600,680,.85,t,{kind:'sumatra',h:1});const k=W(48,'kızıl');if(t>k)g+=ring(560,450,t,k,'#e8946a',80);
  g+=card('EN KÜÇÜK GERGEDAN',640,110,46,t,W(48,'küçük'),{until:k});if(t>k)g+=card('KIZIL TÜYLER',640,110,48,t,k,{bg:'#e8946a'})}
 else{g+=`<rect width="1280" height="720" fill="#dbe8f4"/><path d="M0,500 L200,280 L380,460 L560,240 L800,480 L1000,300 L1280,470 L1280,720 L0,720Z" fill="#fff" stroke="${K}" stroke-width="5"/><path d="M0,580 Q640,550 1280,590 L1280,720 L0,720Z" fill="#f3f8ff" stroke="${K}" stroke-width="5"/>`;
  for(let i=0;i<30;i++){const x=(i*173+t*30)%1280,y=(i*97+t*60)%720;g+=`<circle cx="${x}" cy="${y}" r="${3+i%3*2}" fill="#fff" stroke="#b8c6d9" stroke-width="1"/>`}
  g+=rhino(560,670,.9,t,{kind:'woolly',h:1,walk:1,sp:4});g+=card('BUZ ÇAĞI',640,110,52,t,W(49,'Buz'),{bg:'#bfe3ff',until:W(49,'kalın')});if(t>W(49,'kalın'))g+=card('KALIN TÜYLÜ GERGEDAN',640,110,44,t,W(49,'kalın'),{bg:'#e0b98a'})}
 return g}
function sAdult(t){const n=at(t);let g=savanna(t);
 if(n<=50){g+=rhino(560,660,1,t,{h:1});g+=card('7 YAŞINDA',640,110,52,t,ST[50]+.1,{until:W(50,'yetişkinsin')});if(t>W(50,'yetişkinsin'))g+=card('ARTIK YETİŞKİNSİN!',640,110,48,t,W(50,'yetişkinsin'),{bg:'#ffd34d'})}
 else if(n===51){g+=rhino(400,650,.95,t,{h:1,eat:.5});const k=W(51,'minik');if(t>k){g+=`<g transform="translate(900,670) scale(${pop(t,k)}) translate(-900,-670)">${rhino(900,670,.5,t,{calf:1,h:0})}</g>`;g+=heart(900,420,.8,t,k+.3)}
  g+=card('YEPYENİ BİR GERGEDAN',640,110,46,t,k,{bg:'#f4a6c6'})}
 else{g+=rhino(450,660,.95,t,{h:1});g+=clock(1000,330,.9,t,ST[52]+.1);const k=W(52,'kırk');g+=card('40 YILA KADAR!',640,110,52,t,k,{bg:'#ffd34d'})}
 return g}
const REC=[[sBirth,()=>W(5,'koca')+1,54,'doğdun'],[sStand,()=>ST[8]+2,54,'yürüdün'],[sMud,()=>E(20)-.3,54,'yuvarlandın'],[sBirds,()=>E(24)-.3,54,'dost'],[sHorn,()=>E(29)-.2,55,'boynuzun'],[sDung,()=>E(40)-.3,55,'mesajlaştın'],[sBig,()=>E(45)-.3,55,'dev']];
function sRecap(t){let g=bgFlat('#fff3dc','#ffe9c4',t);const sc=t<ST[55]-.3?54:55;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const n=arr.length,gap=n>3?310:400,ww=gap-40,hh=ww*9/16,x=(1280-n*gap)/2+i*gap+20,y=260;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[53]);g+=rhino(640,700,.45,t,{h:1,walk:1});return g}
function sProtect(t){const n=at(t);let g='';
 if(n<=56){g+=bgFlat('#e6e8ec','#dcdfe4',t);g+=rhino(560,650,1.05,t,{h:1,hr:8});g+=card('BÜYÜK BİR TEHLİKE',640,110,48,t,W(56,'tehlike'),{bg:'#ffb3b3'})}
 else if(n===57){g+=bgFlat('#e6e8ec','#dcdfe4',t);g+=rhino(420,650,.9,t,{h:1});const a=W(57,'ilaç'),b=W(57,'yasa dışı');
  if(t>a)g+=`<g transform="translate(980,330) scale(${pop(t,a)})"><rect x="-50" y="-70" width="100" height="140" rx="16" fill="#fff" stroke="${K}" stroke-width="5"/><rect x="-56" y="-90" width="112" height="30" rx="8" fill="#e04f5f" stroke="${K}" stroke-width="5"/><path d="M0,-30 L0,30 M-30,0 L30,0" stroke="#e04f5f" stroke-width="14"/></g>`+qmark(1120,250,.6,t,a);
  g+=card('İLAÇ DEĞİL!',640,110,48,t,a,{bg:'#fff3c8',until:b});if(t>b)g+=card('YASA DIŞI AVLANMA',640,110,46,t,b,{bg:'#ffb3b3'})}
 else if(n===58){g+=bgFlat('#fff3dc','#ffe9c4',t);g+=`<g transform="translate(380,420) scale(2)"><path d="M-40,60 C-30,0 0,-80 -10,-110 C20,-60 40,0 40,60Z" fill="#cfc2a6" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>`;const a=W(58,'tırnağın'),b=W(58,'Hiçbir');
  if(t>a)g+=`<text x="640" y="440" text-anchor="middle" font-size="110" fill="${K}">=</text>`+nail(900,420,1.4*pop(t,a));if(t>b)g+=xmark(640,600,.7,t,b);
  g+=card('BOYNUZ = TIRNAK',640,110,48,t,W(58,'keratindir'),{bg:'#ffd34d',until:b});if(t>b)g+=card('HASTALIK İYİLEŞTİRMEZ',640,110,44,t,b,{bg:'#ffb3b3'})}
 else if(n===59){g+=savanna(t);g+=rhino(380,660,.8,t,{h:.9,eat:.4});g+=rhino(860,660,.8,t,{h:.9,flip:1,ph:1});const k=W(59,'iki');
  g+=big('SADECE 2',640,170,90,t,k,'#ffd34d');g+=card('KUZEY BEYAZ GERGEDAN',640,300,36,t,W(59,'Kuzey'),{bg:'#fffdf6'});g+=card('İKİSİ DE DİŞİ',640,690,38,t,W(59,'dişi'),{bg:'#f4a6c6'})}
 else if(n===60){g+=savanna(t);g+=person(260,690,.95,'#6a8a4a',{hat:'#8a7a4a'});g+=rhino(640,660,.85,t,{h:1});g+=person(1080,690,.95,'#fffdf6',{hair:'#2a2a2a'});const a=W(60,'korucular'),b=W(60,'bilim');
  if(t>a)g+=tick(260,380,.8,t,a);if(t>b)g+=tick(1080,380,.8,t,b);g+=card('KORUCULAR',260,470,32,t,a,{bg:'#bff0d8'});if(t>b)g+=card('BİLİM İNSANLARI',1080,470,30,t,b,{bg:'#fff3c8'});
  g+=card('GECE GÜNDÜZ KORUMA',640,110,46,t,W(60,'gece'),{bg:'#ffd34d'})}
 else{g+=savanna(t);const k=W(61,'artmaya');let N=Math.floor(lerp(1,5,ph(t,k,k+2)));for(let i=0;i<N;i++)g+=rhino(180+i*230,660-(i%2)*20,.45,t,{h:i%3?.9:.2,calf:i%3===0,eat:i%2,ph:i});
  if(t>k)g+=arrow(1080,420,1180,240,'#5cb85c');g+=card('SAYILARI ARTIYOR!',640,110,48,t,k,{bg:'#bff0d8',until:W(61,'güzel')});if(t>W(61,'güzel'))g+=card('ÇOK GÜZEL BİR HABER!',640,110,46,t,W(61,'güzel'),{bg:'#ffd34d'})}
 return g}
function sHelp(t){const n=at(t);let g='';
 if(n<=62){g+=bgFlat('#eef6ff','#e2eefc',t);const k=W(62,'yirmi');if(t>k)g+=`<g transform="translate(400,400) scale(${pop(t,k)*1.3})">${calendar(0,0,1,'22','EYLÜL')}</g>`;g+=rhino(900,640,.6,t,{h:1});
  g+=card('SEN DE YARDIM EDEBİLİRSİN',640,110,42,t,ST[62]+.1,{until:W(62,'Dünya')});if(t>W(62,'Dünya'))g+=card('DÜNYA GERGEDAN GÜNÜ',640,110,44,t,W(62,'Dünya'),{bg:'#ffd34d'})}
 else{g+=bgFlat('#fff3dc','#ffe9c4',t);const k=W(63,'resim');g+=person(260,690,1,'#e04f5f');
  if(t>k)g+=`<g transform="translate(720,390) scale(${pop(t,k)}) rotate(-3)"><rect x="-300" y="-200" width="600" height="400" rx="10" fill="#fffdf6" stroke="${K}" stroke-width="6"/><svg x="-280" y="-180" width="560" height="360" viewBox="0 0 1280 720"><rect width="1280" height="720" fill="#fffdf6"/>${rhino(620,640,1.1,t,{h:1})}<circle cx="1120" cy="110" r="60" fill="#ffd34d" stroke="${K}" stroke-width="6"/></svg></g>`;
  g+=card('BİR RESİM ÇİZ',640,110,48,t,k,{bg:'#ffd34d',until:W(63,'arkadaşlarına')});if(t>W(63,'arkadaşlarına'))g+=card('ARKADAŞLARINA ANLAT',640,110,46,t,W(63,'arkadaşlarına'),{bg:'#bff0d8'})}
 return g}
function sFinal(t){const C=[[ST[64],640,380,1],[E(64),640,360,1.06],[TOT,640,350,1.12]];
 let inner=`<rect x="-600" y="-600" width="2480" height="1920" fill="#ffe9b8"/>`+savanna(t,{sx:1080});inner+=rhino(520,660,1,t,{h:1});inner+=rhino(1000,680,.45,t,{calf:1,h:0,flip:1});inner+=oxpecker(520-80,660-285,.9,t,{});
 let g=cam(C,t,inner);const a=W(64,'Kocaman'),b=W(64,'boynuzun'),c=W(64,'kalbin');
 if(t<ST[65]-.2){g+=card('KOCAMAN BEDEN',300,250,32,t,a,{bg:'#fffdf6'})+card('SERT BOYNUZ',640,170,32,t,b,{bg:'#fffdf6'});if(t>c)g+=heart(980,250,1,t,c)}
 g+=card('SEN BİR GERGEDANSIN!',640,110,54,t,W(65,'Çünkü'),{bg:'#ffd34d'});return g}
function kartResmi(){const t=3;return `${savanna(t)}${rhino(560,650,1.05,t,{h:1})}${big('SEN BİR GERGEDANSIN!',640,130,64,t,0,'#ffd34d')}`}
function LBL(t){const L=[2,4,7,9,11,14,17,19,24,26,28,30,35,36,38,41,44,46,50];if(t<B(2))return 'GİRİŞ';if(t>=B(64))return 'FİNAL';if(t>=B(53)&&t<B(56))return 'ÖZET';let k=0;for(let i=0;i<L.length;i++)if(t>=B(L[i]))k=i+1;return 'SEVİYE '+k}
// ================= kurgu =================
const SH=[[0,sIntro],[B(2),sLand,'fade'],[B(4),sBirth,'iris'],[B(7),sStand,'fade'],[B(9),sMilk,'push'],[B(11),sGrass,'fade'],[B(14),sLip,'zoom'],[B(17),sBlack,'push'],[B(18),sFront,'fade'],[B(19),sMud,'iris'],[B(24),sBirds,'fade'],[B(26),sSense,'push'],[B(28),sHorn,'zoom'],[B(35),sUse,'fade'],[B(36),sRun,'push'],[B(38),sDung,'fade'],[B(41),sGrow,'iris'],[B(44),sBig,'push'],[B(46),sSpecies,'fade'],[B(50),sAdult,'iris'],[B(53),sRecap,'iris'],[B(56),sProtect,'fade'],[B(62),sHelp,'push'],[B(64),sFinal,'fade']];
