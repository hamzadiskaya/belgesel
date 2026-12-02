// ================= su aygırı (Hippopotamus amphibius) =================
const at=t=>{let i=1;while(i<DUR.length&&t>=ST[i+1]-.3)i++;return i};
const HB='#8f86a8',HB2='#6f6790',HP='#e8a7a8',HM='#c45a6a',BRN='#8a6038',WA='#5fb3c9',WA2='#3f8fae';
function person(x,y,s,c='#5aa5c9',o={}){const hair=o.hair||'#5a3a22';const A=o.arms?`<path d="M-30,-160 L-110,${o.arms===2?-230:-160} M30,-160 L110,${o.arms===2?-230:-160}" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M-30,-160 L-110,${o.arms===2?-230:-160} M30,-160 L110,${o.arms===2?-230:-160}" stroke="#f3c9a0" stroke-width="12" stroke-linecap="round"/>`:'';
 const lg=o.run?Math.sin(o.run*14)*24:0;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})">${A}<circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="${hair}" stroke="${K}" stroke-width="3"/>${o.hat?`<path d="M-44,-232 L44,-232 L30,-262 L-30,-262Z" fill="${o.hat}" stroke="${K}" stroke-width="4"/>`:''}<circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L${-18-lg},0 M16,-72 L${18+lg},0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L${-18-lg},0 M16,-72 L${18+lg},0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function say(x,y,s,t,a,txt='HOMM!'){const p=pop(t,a,.3);if(p<=0)return '';const w=Math.sin((t-a)*10)*3;const L=Math.max(80,txt.length*16);return `<g transform="translate(${x},${y}) scale(${s*p}) rotate(${w})"><path d="M${-L},-40 Q0,-70 ${L},-40 Q${L+20},0 ${L},30 Q20,50 -10,40 L-40,70 L-34,36 Q${-L-10},30 ${-L-16},0 Q${-L-20},-24 ${-L},-40Z" fill="#fff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><text y="12" text-anchor="middle" font-size="38" fill="${K}">${txt}</text></g>`}
function bubbles(x,y,t,n=6,sp=1){let g='';for(let i=0;i<n;i++){const q=((t*.6*sp+i/n)%1);g+=`<circle cx="${x+Math.sin(t*3+i)*14+(i%3-1)*16}" cy="${y-q*220}" r="${5+(i%3)*4}" fill="#e8f8ff" stroke="${K}" stroke-width="2.5" opacity="${1-q}"/>`}return g}
// ---------- arka planlar ----------
function sky(t,o={}){const n=o.night;let g=`<rect width="1280" height="720" fill="${n?'#2f3566':(o.sky||'#bfe3ff')}"/>`;
 if(n)g+=stars(t,24)+moon(1100,110,40);else{if(o.sun!==0)g+=`<circle cx="${o.sx||1100}" cy="${o.sy||100}" r="${o.sr||54}" fill="#fff3a6" stroke="${K}" stroke-width="4"/>`;
 for(let i=0;i<3;i++)g+=`<ellipse cx="${((i*470+t*14)%1700)-200}" cy="${70+i*50}" rx="110" ry="24" fill="#fff" opacity=".85"/>`}return g}
function acacia(x,y,s,c='#5f9a45'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-8,0 L-4,-110 L-50,-160 M-4,-110 L40,-170" stroke="${K}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-8,0 L-4,-110 L-50,-160 M-4,-110 L40,-170" stroke="${BRN}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-130,-160 Q-110,-205 -20,-200 Q60,-215 130,-185 Q150,-160 110,-150 L-110,-148 Q-140,-150 -130,-160Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>`}
function reeds(x,y,s,t,c='#6aa84f'){let g='';for(let i=0;i<7;i++){const dx=i*16-48,h=110+(i*37)%60,w=Math.sin(t*1.5+i)*6;g+=`<path d="M${dx},0 Q${dx+w},${-h/2} ${dx+w*2},${-h}" stroke="${K}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${dx},0 Q${dx+w},${-h/2} ${dx+w*2},${-h}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/>`;if(i%2)g+=`<ellipse cx="${dx+w*2}" cy="${-h+6}" rx="6" ry="16" fill="#8a5a30" stroke="${K}" stroke-width="3"/>`}return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function waves(y,t,c='#fff',o=.8){let d=`M0,${y}`;for(let x=0;x<=1280;x+=80)d+=` q20,${-8} 40,0 t40,0`;return `<path d="${d}" transform="translate(${-(t*20)%80},0)" stroke="${c}" stroke-width="4" fill="none" opacity="${o}"/>`}
// nehir: gökyüzü + karşı kıyı + su (wy: su çizgisi)
function river(t,o={}){const n=o.night,wy=o.wy||430;let g=sky(t,o);
 g+=`<path d="M0,${wy-60} Q200,${wy-100} 420,${wy-70} T860,${wy-80} T1280,${wy-70} L1280,${wy} L0,${wy}Z" fill="${n?'#3f5a3a':'#c9c56a'}" stroke="${K}" stroke-width="4"/>`;
 if(o.trees!==0)g+=acacia(220,wy-70,.8,n?'#2f4a32':'#5f9a45')+acacia(1000,wy-75,1,n?'#2f4a32':'#5f9a45');
 g+=`<rect x="0" y="${wy}" width="1280" height="${720-wy}" fill="${n?'#2c5a78':(o.dry?'#9fb3a0':WA)}" stroke="${K}" stroke-width="5"/>`;
 g+=waves(wy+40,t,'#fff',.5)+waves(wy+120,t*.7,'#fff',.35);
 if(o.reeds!==0)g+=reeds(70,720,1.1,t,n?'#3f6a3f':'#6aa84f')+reeds(1210,720,1.2,t,n?'#3f6a3f':'#6aa84f');return g}
// önde su: hayvanın alt kısmını örter
function front(y,t,o={}){y+=25;return `<path d="M0,${y} q40,-10 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 L1520,720 L0,720Z" transform="translate(${-(t*20)%160},0)" fill="${o.c||WA}" opacity="${o.op||1}" stroke="${K}" stroke-width="5"/>`}
// su altı görünümü
function under(t,o={}){let g=`<rect width="1280" height="720" fill="${WA2}"/><rect width="1280" height="110" fill="#bfe3ff"/>`;
 g+=`<rect y="110" width="1280" height="610" fill="${WA}" opacity=".7"/>`;
 for(let i=0;i<5;i++)g+=`<path d="M${120+i*260},110 L${60+i*260},640 L${180+i*260},640Z" fill="#fff" opacity=".07"/>`;
 g+=waves(110,t,'#fff',.9);g+=`<path d="M0,640 Q320,610 640,640 T1280,630 L1280,720 L0,720Z" fill="#c9a86a" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<9;i++){const x=(i*151)%1280;g+=`<circle cx="${x}" cy="${670+(i*23)%40}" r="${5+i%3*3}" fill="#a58a52"/>`}
 if(o.plants!==0)[[90,1],[1190,1.2],[300,.7]].forEach(([x,s],i)=>{const w=Math.sin(t*1.4+i)*10;g+=`<path d="M${x},650 q${w},-60 0,-120 q${-w},-60 0,-120 M${x+20},650 q${-w},-50 0,-90" stroke="${K}" stroke-width="${12*s}" fill="none" stroke-linecap="round"/><path d="M${x},650 q${w},-60 0,-120 q${-w},-60 0,-120 M${x+20},650 q${-w},-50 0,-90" stroke="#4f9a4a" stroke-width="${7*s}" fill="none" stroke-linecap="round"/>`});return g}
// kara: otlak
function land(t,o={}){const n=o.night;let g=sky(t,o);
 g+=`<path d="M0,450 Q300,410 640,440 T1280,430 L1280,720 L0,720Z" fill="${n?'#3a5a3a':(o.g||'#b9d36a')}" stroke="${K}" stroke-width="5"/>`;
 if(o.trees!==0)g+=acacia(1060,450,1.1,n?'#2f4a32':'#5f9a45')+acacia(180,445,.8,n?'#2f4a32':'#5f9a45');
 for(let i=0;i<16;i++){const x=(i*89)%1280,y=480+(i*43)%220;g+=`<path d="M${x},${y} l6,-18 l6,18 M${x+12},${y} l6,-13" stroke="${n?'#2f4a2f':'#6d9a3a'}" stroke-width="4" fill="none" stroke-linecap="round"/>`}return g}
// ---------- su aygırı ----------
// orijin: ayakların altı, sağa bakar. o: open(0..1), tusk(0..1), baby, sleep, sweat, walk, spin, flip, c, eyesUp
function hippo(x,y,s,t,o={}){const c=o.c||HB,c2=o.c2||HB2;const op=o.open||0;const bob=o.still?0:Math.sin(t*2+(o.ph||0))*3;
 const lw=o.walk?Math.sin(t*(o.ws||6)+(o.ph||0)):0;let g='';
 // bacaklar (arka sıra)
 const leg=(lx,d)=>`<path d="M${lx-26},-90 L${lx-26},${-4+d} Q${lx-26},${6+d} ${lx-14},${6+d} L${lx+16},${6+d} Q${lx+28},${6+d} ${lx+28},${-4+d} L${lx+28},-90Z" fill="${c2}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M${lx-16},${4+d} l0,-10 M${lx},${4+d} l0,-10 M${lx+16},${4+d} l0,-10" stroke="${K}" stroke-width="3"/>`;
 g+=leg(-110,lw>0?-lw*14:0)+leg(130,lw<0?lw*14:0);
 // kuyruk
 if(o.spin){const a=t*900;g+=`<g transform="translate(-232,-170) rotate(${a%360})"><path d="M0,0 L-40,-8 M0,0 L-40,8 M0,0 L-8,-40 M0,0 L8,40" stroke="${K}" stroke-width="8" stroke-linecap="round"/></g><circle cx="-232" cy="-170" r="10" fill="${c}" stroke="${K}" stroke-width="4"/>`}
 else g+=`<path d="M-226,-172 Q-262,-160 -258,-124" stroke="${K}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-226,-172 Q-262,-160 -258,-124" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 // gövde
 g+=`<path d="M-230,-150 C-236,-250 -120,-290 20,-284 C150,-280 230,-250 240,-170 C246,-110 200,-70 120,-64 L-140,-64 C-210,-70 -228,-100 -230,-150Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 g+=`<path d="M-190,-90 C-120,-62 120,-60 200,-90 C190,-72 150,-64 120,-64 L-140,-64 C-170,-68 -186,-78 -190,-90Z" fill="${HP}" opacity=".8"/>`;
 g+=`<path d="M-120,-250 C-60,-268 20,-270 80,-262" stroke="#fff" stroke-width="8" fill="none" opacity=".35" stroke-linecap="round"/>`;
 if(o.sweat){const sw=o.sweat;g+=`<path d="M-230,-150 C-236,-250 -120,-290 20,-284 C150,-280 230,-250 240,-170 C246,-110 200,-70 120,-64 L-140,-64 C-210,-70 -228,-100 -230,-150Z" fill="#e0603a" opacity="${.35*sw}"/>`;
  [[-150,-220],[-60,-250],[40,-235],[120,-210],[-100,-160],[10,-170],[160,-150]].forEach(([dx,dy],i)=>{const q=((t*.5+i*.17)%1);g+=`<path d="M${dx},${dy+q*40} q-8,12 0,18 q8,-6 0,-18Z" fill="#e8552e" stroke="${K}" stroke-width="2.5" opacity="${sw*(1-q*.6)}"/>`})}
 // bacaklar (ön sıra)
 g+=leg(-60,lw<0?lw*14:0)+leg(190,lw>0?-lw*14:0);
 // baş
 const hs=o.baby?1.25:1;g+=`<g transform="translate(200,${-170+bob}) scale(${hs}) translate(-200,170)">`;
 const a1=-op*48,a2=op*30;
 // ağız içi
 if(op>.02)g+=`<path d="M232,-150 L${232+150*Math.cos(a1*Math.PI/180)},${-150+150*Math.sin(a1*Math.PI/180)} Q${300+60*op},-150 ${232+140*Math.cos(a2*Math.PI/180)},${-150+140*Math.sin(a2*Math.PI/180)}Z" fill="${HM}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 // alt çene
 g+=`<g transform="rotate(${a2} 232 -150)"><path d="M210,-150 L352,-150 Q380,-148 378,-122 Q372,-92 330,-90 L236,-96 Q206,-110 210,-150Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 const tk=o.tusk||0;if(tk>0)g+=`<path d="M326,-148 L${334},${-148-62*tk} L346,-148Z M286,-148 L292,${-148-30*tk} L300,-148Z" fill="#fffbe8" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
 if(op>.1)g+=`<ellipse cx="300" cy="-140" rx="44" ry="8" fill="#e98a9a"/>`;
 g+=`</g>`;
 // üst baş
 g+=`<g transform="rotate(${a1} 232 -150)">`;
 g+=`<path d="M150,-200 C150,-262 210,-286 250,-268 C300,-262 350,-262 372,-232 C392,-206 388,-160 362,-150 L222,-150 C180,-150 150,-170 150,-200Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 if(op>.02)g+=`<path d="M250,-152 L254,-170 L262,-152Z M330,-152 L334,-166 L342,-152Z" fill="#fffbe8" stroke="${K}" stroke-width="3"/>`;
 g+=`<ellipse cx="335" cy="-196" rx="30" ry="18" fill="${HP}" opacity=".7"/>`;
 // burun delikleri
 const nc=o.nclose?`<path d="M342,-252 l16,4 M364,-244 l14,6" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`:`<ellipse cx="350" cy="-250" rx="9" ry="6" fill="${K}"/><ellipse cx="372" cy="-240" rx="8" ry="6" fill="${K}"/>`;
 g+=`<ellipse cx="358" cy="-246" rx="28" ry="16" fill="${c}" stroke="${K}" stroke-width="4"/>${nc}`;
 // kulak
 const ew=o.still?0:Math.sin(t*5+(o.ph||0))*(o.wig||6);
 g+=`<g transform="rotate(${ew} 196 -272)"><ellipse cx="190" cy="-288" rx="14" ry="22" transform="rotate(-20 190 -288)" fill="${c}" stroke="${K}" stroke-width="4"/><ellipse cx="190" cy="-286" rx="6" ry="12" transform="rotate(-20 190 -288)" fill="${o.eclose?K:HP}"/></g>`;
 // göz
 g+=`<ellipse cx="240" cy="-262" rx="26" ry="20" fill="${c}" stroke="${K}" stroke-width="4"/>`;
 if(o.sleep||(!o.noblink&&(t+(o.ph||0))%4<.12))g+=`<path d="M226,-262 q14,8 28,0" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 else g+=`<circle cx="242" cy="-264" r="13" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${245+(o.look||0)}" cy="-264" r="7.5" fill="${K}"/><circle cx="${247+(o.look||0)}" cy="-267" r="2.5" fill="#fff"/>`;
 if(o.angry)g+=`<path d="M222,-284 L258,-276" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`;
 g+=`</g></g>`;
 return `<g transform="translate(${x},${y}) rotate(${o.rot||0}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
// ---------- diğer canlılar ve nesneler ----------
function croc(x,y,s,t,o={}){const j=o.open?Math.abs(Math.sin(t*5))*14:0;return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><path d="M-200,0 Q-260,-10 -300,10 Q-250,0 -200,14Z" fill="#5f8a3a" stroke="${K}" stroke-width="5"/><path d="M-210,10 C-200,-40 60,-46 120,-26 L250,-20 Q270,-14 250,${-4+j*0} L120,0 C60,20 -180,30 -210,10Z" fill="#6f9a45" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><g transform="rotate(${-j} 120 -10)"><path d="M120,-30 L262,-24 Q276,-18 262,-12 L120,-12Z" fill="#6f9a45" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>${[150,180,210,240].map(a=>`<path d="M${a},-12 l6,10 l6,-10" fill="#fff" stroke="${K}" stroke-width="2"/>`).join('')}</g>${[-120,-60,0,60].map(a=>`<path d="M${a},-34 l14,-16 l14,16" fill="#5f8a3a" stroke="${K}" stroke-width="4"/>`).join('')}<circle cx="110" cy="-40" r="16" fill="#6f9a45" stroke="${K}" stroke-width="4"/><circle cx="114" cy="-42" r="8" fill="#ffd34d" stroke="${K}" stroke-width="2"/><rect x="112" y="-50" width="4" height="16" fill="${K}"/></g>`}
function lion(x,y,s,t,o={}){const tw=Math.sin(t*3)*10;return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><path d="M-110,-110 Q-170,-${130+tw} -160,-190" stroke="${K}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-110,-110 Q-170,-${130+tw} -160,-190" stroke="#d9a24a" stroke-width="5" fill="none"/><path d="M-90,-60 L-90,0 M-50,-60 L-50,0 M60,-60 L60,0 M100,-60 L100,0" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M-90,-60 L-90,0 M-50,-60 L-50,0 M60,-60 L60,0 M100,-60 L100,0" stroke="#d9a24a" stroke-width="17" stroke-linecap="round"/><ellipse cx="0" cy="-100" rx="130" ry="60" fill="#e0b060" stroke="${K}" stroke-width="5"/><circle cx="130" cy="-150" r="72" fill="#a0602a" stroke="${K}" stroke-width="5"/><circle cx="140" cy="-145" r="46" fill="#e0b060" stroke="${K}" stroke-width="4"/><circle cx="130" cy="-160" r="6" fill="${K}"/><circle cx="160" cy="-160" r="6" fill="${K}"/><path d="M138,-138 l14,0 l-7,8Z" fill="${K}"/><path d="M134,-124 q11,8 22,0" stroke="${K}" stroke-width="3" fill="none"/></g>`}
function whale(x,y,s,t){const f=Math.sin(t*2)*8;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-180,-10 L-250,${-60+f} L-230,-10 L-250,${40+f}Z" fill="#4f7fbf" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-190,0 C-160,-80 80,-100 170,-40 C200,-20 200,30 160,46 C60,80 -140,60 -190,0Z" fill="#5f8fd0" stroke="${K}" stroke-width="5"/><path d="M-120,40 C-40,66 80,66 160,40" stroke="#bfd6f0" stroke-width="14" fill="none"/><circle cx="110" cy="-10" r="9" fill="${K}"/><path d="M130,20 q20,8 40,0" stroke="${K}" stroke-width="4" fill="none"/></g>`}
function dolphin(x,y,s,t){const f=Math.sin(t*3)*6;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-150,0 L-200,${-40+f} L-185,0 L-200,${36+f}Z" fill="#8a9bb0" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-160,0 C-120,-60 60,-70 120,-30 L190,-14 Q196,0 186,6 L120,12 C40,40 -120,40 -160,0Z" fill="#9aabc2" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-20,-50 L10,-100 L40,-46Z" fill="#8a9bb0" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="100" cy="-16" r="8" fill="${K}"/><path d="M-100,20 C-40,34 40,30 120,12" stroke="#e0e8f0" stroke-width="10" fill="none"/></g>`}
function fish(x,y,s,c='#ffb84d',fl=0){return `<g transform="translate(${x},${y}) scale(${fl?-s:s},${s})"><path d="M-30,0 L-54,-18 L-50,0 L-54,18Z" fill="${c}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><ellipse rx="36" ry="20" fill="${c}" stroke="${K}" stroke-width="4"/><circle cx="18" cy="-5" r="4" fill="${K}"/></g>`}
function car(x,y,s,c='#4f8fe0'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-110,-20 L-100,-60 L-50,-64 L-20,-100 L60,-100 L90,-62 L120,-56 L124,-20Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-12,-90 L54,-90 L76,-62 L-36,-62Z" fill="#bfe6ff" stroke="${K}" stroke-width="4"/><circle cx="-60" cy="-16" r="22" fill="#3d4250" stroke="${K}" stroke-width="5"/><circle cx="74" cy="-16" r="22" fill="#3d4250" stroke="${K}" stroke-width="5"/></g>`}
function grass(x,y,s){let g='';for(let i=0;i<7;i++){const a=-50+i*16;g+=`<path d="M0,0 Q${a*.4},-40 ${a},-80" stroke="${K}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M0,0 Q${a*.4},-40 ${a},-80" stroke="#7cc55a" stroke-width="5" fill="none" stroke-linecap="round"/>`}return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function crown(x,y,s,t,a){const p=pop(t,a);if(p<=0)return '';return `<g transform="translate(${x},${y+Math.sin(t*3)*5}) scale(${s*p})"><path d="M-50,20 L-60,-30 L-30,-5 L0,-45 L30,-5 L60,-30 L50,20Z" fill="#ffd34d" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="0" cy="0" r="8" fill="#e04f5f" stroke="${K}" stroke-width="3"/></g>`}
function zzz(x,y,t){let g='';for(let i=0;i<3;i++){const q=((t*.5+i/3)%1);g+=`<text x="${x+q*60}" y="${y-q*120}" font-size="${30+q*30}" fill="#fff" stroke="${K}" stroke-width="5" paint-order="stroke" opacity="${1-q}">Z</text>`}return g}
function tap(x,y,s,t){const q=(t*1.2)%1;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-120,-40 L40,-40 Q80,-40 80,0 L80,30 L40,30 L40,10 Q40,0 30,0 L-120,0Z" fill="#c7cfdb" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><rect x="-30" y="-80" width="30" height="40" fill="#c7cfdb" stroke="${K}" stroke-width="5"/><rect x="-60" y="-96" width="90" height="20" rx="8" fill="#e04f5f" stroke="${K}" stroke-width="5"/><path d="M60,${44+q*80} q-14,20 0,28 q14,-8 0,-28Z" fill="#7fc8ec" stroke="${K}" stroke-width="3" opacity="${1-q}"/></g>`}
function trash(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-50,-90 L-40,0 L40,0 L50,-90Z" fill="#7fb87a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="-60" y="-110" width="120" height="22" rx="6" fill="#5c9a58" stroke="${K}" stroke-width="5"/><path d="M-20,-70 L-16,-20 M0,-70 L0,-20 M20,-70 L16,-20" stroke="#4a7a46" stroke-width="5"/></g>`}
function sign(x,y,s,txt){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-10" y="-160" width="20" height="160" fill="${BRN}" stroke="${K}" stroke-width="5"/><rect x="-150" y="-240" width="300" height="100" rx="12" fill="#7a5530" stroke="${K}" stroke-width="6"/><text y="-176" text-anchor="middle" font-size="40" fill="#fff">${txt}</text></g>`}
function sunBig(x,y,r,t){let g='';for(let i=0;i<12;i++){const a=i*30+t*20;g+=`<path d="M0,${-r-14} L10,${-r-50} L-10,${-r-50}Z" transform="translate(${x},${y}) rotate(${a})" fill="#ffd34d" stroke="${K}" stroke-width="4"/>`}return g+`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffe36a" stroke="${K}" stroke-width="5"/>`}
function waveArcs(x,y,t,dir,col){let g='';for(let i=0;i<4;i++){const q=((t*.8+i/4)%1),r=40+q*220;g+=`<path d="M${x-r*.7},${y+dir*r*.7*-.2} A${r},${r} 0 0 ${dir>0?0:1} ${x+r*.7},${y+dir*r*.7*-.2}" transform="translate(0,${-dir*r*.55})" stroke="${col}" stroke-width="7" fill="none" opacity="${1-q}" stroke-linecap="round"/>`}return g}
function dung(x,y,t,a){if(t<a)return '';let g='';for(let i=0;i<14;i++){const ang=(i*47)%360*Math.PI/180,q=((t-a)*.9+i*.07)%1,r=40+q*260;g+=`<circle cx="${x+Math.cos(ang)*r}" cy="${y+Math.sin(ang)*r*.6}" r="${7+i%3*3}" fill="#7a5a30" stroke="${K}" stroke-width="2" opacity="${1-q}"/>`}return g}
function bank(t,o={}){return `<path d="M-20,720 L-20,560 Q300,520 560,560 Q760,590 820,720Z" fill="#d8b878" stroke="${K}" stroke-width="5"/>`}
// ================= sahneler =================
function sIntro(t){const n=at(t);let g=river(t);
 if(n<=1){g+=hippo(560,760,1.4,t,{});g+=front(470,t);g+=big('SU AYGIRI',640,190,120,t,W(1,'su aygırı'),'#ffd34d')}
 else{g+=hippo(820,700,.8,t,{ph:1});g+=hippo(420,720,.55,t,{flip:1,ph:2});g+=front(540,t);g+=card("AFRİKA'DA BİR NEHİR",640,110,46,t,W(2,'Afrika'),{bg:'#ffd34d',until:W(2,'sazlar')});
  if(t>W(2,'sazlar'))g+=card('SAZLAR VE UZUN OTLAR',640,110,44,t,W(2,'sazlar'),{bg:'#bff0d8'})}
 return g}
function sBirth(t){const n=at(t);let g='';
 if(n<=3){g+=river(t);const d=W(3,'doğurmak'),p=ph(t,d,E(3)+.4);g+=hippo(lerp(500,800,p),640,.8,t,{walk:p>0&&p<1?1:0});g+=front(560,t,{op:.55});g+=clock(1090,300,.75,t,W(3,'sekiz'));
  g+=card('YAKLAŞIK 8 AY',640,110,48,t,W(3,'sekiz'),{bg:'#ffd34d',until:d});if(t>d)g+=card('SIĞ VE SAKİN BİR YER',640,110,44,t,d,{bg:'#bff0d8'})}
 else if(n===4){g+=under(t);g+=hippo(380,640,.85,t,{});const u=W(4,'yüzeye'),q=ph(t,u-.3,W(4,'nefes'));g+=hippo(820,lerp(640,330,q),.4,t,{baby:1});g+=bubbles(900,lerp(500,300,q),t,6);
  g+=card('SUYUN İÇİNDE DOĞDUN!',640,190,44,t,ST[4]+.2,{bg:'#ffd34d',until:W(4,'İlk')});if(t>W(4,'İlk'))g+=card('İLK NEFES!',640,190,50,t,W(4,'İlk'),{bg:'#bff0d8'})}
 else{g+=bgFlat('#eaf6ff','#dcefff',t);g+=hippo(420,620,.85,t,{baby:1});const k=W(5,'otuz'),i=W(5,'ilkokul');
  if(t>i)g+=`<g transform="translate(1000,620) scale(${pop(t,i)}) translate(-1000,-620)">${person(1000,620,1.1,'#f0a04a',{})}</g>`;
  g+=card('30-50 KİLO',640,110,52,t,k,{bg:'#ffd34d',until:i});if(t>i)g+=card('BİR İLKOKUL ÖĞRENCİSİ KADAR!',640,110,42,t,i,{bg:'#bff0d8'})}
 return g}
function sMilk(t){const n=at(t);let g='';
 if(n<=6){g+=under(t);g+=hippo(560,640,1.1,t,{});g+=hippo(470,640,.36,t,{baby:1,still:1});g+=bubbles(560,500,t,4);g+=heart(900,250,1,t,W(6,'emmeye'));
  g+=card('SÜT ZAMANI',640,180,46,t,W(6,'emmeye'),{until:W(6,'suyun altında')});if(t>W(6,'suyun altında'))g+=card('HEM DE SUYUN ALTINDA!',640,180,44,t,W(6,'suyun altında'),{bg:'#ffd34d'})}
 else if(n===7){g+=under(t,{plants:0});const k=W(7,'kulaklarını'),b=W(7,'burun'),bo=W(7,'Böylece');g+=hippo(150,900,2,t,{baby:1,still:1,eclose:t>k+.4,nclose:t>b+.4});g+=bubbles(1060,330,t,5);
  if(t>k&&t<bo)g+=ring(525,266,t,k,'#ffd34d',70);if(t>b&&t<bo)g+=ring(955,372,t,b,'#ffd34d',70);
  g+=card('KULAKLAR KAPANIR',640,200,44,t,k,{until:b});if(t>b)g+=card('BURUN DELİKLERİ KAPANIR',640,200,42,t,b,{until:bo});if(t>bo)g+=card('İÇERİ SU KAÇMAZ!',640,200,48,t,bo,{bg:'#bff0d8'})}
 else if(n===8){g+=under(t);g+=hippo(360,640,.95,t,{});const q=Math.max(0,Math.sin((t-ST[8])*2.2));g+=hippo(860,lerp(640,330,q),.4,t,{baby:1});if(q>.9)g+=bubbles(940,300,t,5,2);
  g+=card('SIK SIK NEFES AL!',640,190,46,t,W(8,'Sık'),{bg:'#ffd34d'})}
 else{g+=river(t);g+=hippo(600,700,1.1,t,{still:1});g+=hippo(560,402,.4,t,{baby:1});g+=front(490,t);
  g+=card('ANNENİN SIRTINDA',640,110,46,t,W(9,'sırtına'),{until:W(9,'adan')});if(t>W(9,'adan'))g+=card('GÜVENLİ KÜÇÜK ADAN',640,110,44,t,W(9,'adan'),{bg:'#bff0d8'})}
 return g}
function sHerd(t){const n=at(t);let g=river(t);
 if(n<=10){const s=W(10,'sürüye'),p=ph(t,s,E(10)+.4);[[960,.6],[1110,.65],[1040,.5]].forEach(([x,sc],i)=>g+=hippo(x,600+i*30,sc,t,{ph:i,flip:1}));
  g+=hippo(lerp(150,560,p),700,.8,t,{});g+=hippo(lerp(40,420,p),710,.38,t,{baby:1,ph:1});g+=front(540,t);
  g+=card('2 HAFTALIK',640,110,50,t,ST[10]+.1,{until:s});if(t>s)g+=card('SÜRÜYE KATIL!',640,110,50,t,s,{bg:'#ffd34d'})}
 else if(n===11){const N=[[200,600,.45],[380,620,.5],[560,600,.42],[760,630,.5],[960,600,.45],[1120,630,.48],[290,700,.6],[650,710,.62],[1000,700,.6],[470,690,.3,1],[850,700,.3,1]];
  N.forEach(([x,y,sc,b],i)=>g+=hippo(x,y,sc,t,{ph:i,flip:i%2,baby:b}));g+=front(580,t);
  g+=card('TEYZELER, ABLALAR, YAVRULAR',640,110,40,t,W(11,'teyzeler'),{until:W(11,'otuzdan')});if(t>W(11,'otuzdan'))g+=card("BAZEN 30'DAN FAZLA!",640,110,46,t,W(11,'otuzdan'),{bg:'#ffd34d'})}
 else{g+=hippo(640,700,1.25,t,{open:.25+.15*Math.sin(t*2),tusk:1,angry:1});g+=front(560,t,{op:.6});g+=crown(870,310,1.1,t,W(12,'patronu'));
  g+=card('NEHRİN PATRONU',640,110,48,t,W(12,'patronu'),{bg:'#ffd34d',until:W(12,'bölgesi')});if(t>W(12,'bölgesi'))g+=card('BURASI ONUN BÖLGESİ',640,110,44,t,W(12,'bölgesi'),{bg:'#bff0d8'})}
 return g}
function sHead(t){const n=at(t);let g='';
 if(n<=13){g+=river(t,{sr:70});g+=bank(t);g+=hippo(330,660,.75,t,{still:1});g+=hippo(620,670,.36,t,{baby:1,still:1,sleep:1});g+=spark(1100,100,1.2,t,W(13,'Güneşli'));
  g+=card('1 AYLIK',640,110,50,t,ST[13]+.1,{until:W(13,'Güneşli')});if(t>W(13,'Güneşli'))g+=card('NEHİR KENARINDA DİNLENME',640,110,42,t,W(13,'Güneşli'),{bg:'#fff3c8'})}
 else{g+=river(t,{wy:430,trees:0});g+=hippo(400,860,1.8,t,{still:1,noblink:1});g+=front(445,t);
  const A=[['Gözlerin','GÖZ',832,388],['kulakların','KULAK',742,342],['burun','BURUN',1044,417]];
  A.forEach(([w,l,x,y],i)=>{const a=W(14,w);if(t<a)return;g+=ring(x,y,t,a,'#ffd34d',60);g+=card(l,x,y-120-(i===1?40:0),32,t,a,{bg:'#fff3c8'})});
  if(t>W(14,'Bu sayede'))g+=card('HEPSİ BAŞININ TEPESİNDE!',640,110,42,t,W(14,'Bu sayede'),{bg:'#ffd34d'})}
 return g}
function sName(t){const n=at(t);let g=bgFlat('#fff3dc','#ffe9c4',t);
 if(n<=15){g+=hippo(560,650,1,t,{});g+=qmark(1080,330,.7,t,ST[15]+.2);
  g+=card('HİPOPOTAM',640,110,52,t,W(15,'hipopotam'),{bg:'#fffdf6'});if(t>W(15,'nehir atı'))g+=card('= NEHİR ATI',640,200,50,t,W(15,'nehir atı'),{bg:'#ffd34d'})}
 else{g+=hippo(250,650,.6,t,{});const a=W(16,'at değilsin');g+=card('AT',600,280,60,t,ST[16]+.1)+xmark(600,280,1,t,a+.3);
  const b=W(16,'balinalar'),y=W(16,'yunuslar');if(t>b)g+=`<g transform="translate(900,330) scale(${pop(t,b)})">${whale(0,0,.9,t)}</g>`;if(t>y)g+=`<g transform="translate(920,560) scale(${pop(t,y)})">${dolphin(0,0,.9,t)}</g>`;
  if(t>W(16,'akrabaların'))g+=card('EN YAKIN AKRABALARIN',640,110,44,t,W(16,'akrabaların'),{bg:'#bff0d8'})}
 return g}
function sDive(t){const n=at(t);let g=under(t);
 if(n<=17){const d=W(17,'dalmayı'),q=ph(t,d,E(17)+.3);g+=hippo(500,lerp(520,640,q),.8,t,{});g+=hippo(840,lerp(480,640,q),.36,t,{baby:1,ph:1});g+=bubbles(560,lerp(260,500,q),t,5);
  g+=card('2 AYLIK',640,190,50,t,ST[17]+.1,{until:d});if(t>d)g+=card('DALMAYI ÖĞREN!',640,190,48,t,d,{bg:'#ffd34d'})}
 else if(n===18){g+=hippo(560,640,1,t,{});const y=W(18,'yüzme');g+=xmark(1020,300,.9,t,y+.4);
  g+=card('YÜZME BİLMEZ!',640,190,48,t,y,{bg:'#ffb3b3',until:W(18,'ağır')});if(t>W(18,'ağır')){g+=card('ÇOK AĞIR!',640,190,50,t,W(18,'ağır'),{bg:'#ffd34d'});g+=arrow(1020,260,1020,500,'#ffd34d')}}
 else if(n===19){const x=lerp(150,1050,ph(t,ST[19],E(19)+.5)),hp=Math.abs(Math.sin(t*2.6))*110;g+=hippo(x,640-hp,.7,t,{walk:1,ws:10});
  for(let i=0;i<3;i++)g+=`<ellipse cx="${x-120-i*170}" cy="645" rx="${30-i*6}" ry="8" fill="#a58a52" opacity="${.8-i*.2}"/>`;
  g+=card('DİPTE YÜRÜ, ZIPLA!',640,190,46,t,W(19,'dibinde'),{bg:'#ffd34d',until:W(19,'astronot')});if(t>W(19,'astronot'))g+=card('BİR ASTRONOT GİBİ!',640,190,46,t,W(19,'astronot'),{bg:'#d6dbe6'})}
 else if(n===20){g+=hippo(500,640,1,t,{});g+=clock(1060,380,.85,t,W(20,'beş'));g+=bubbles(860,400,t,3,.5);
  g+=card('NEFES TUTMA ŞAMPİYONU',640,190,42,t,W(20,'Büyüdükçe'),{until:W(20,'beş')});if(t>W(20,'beş'))g+=card('YAKLAŞIK 5 DAKİKA!',640,190,46,t,W(20,'beş'),{bg:'#ffd34d'})}
 else{const c=((t-ST[21])%4)/4,bp=c<.5?Math.sin(c*2*Math.PI):0;g+=hippo(560,640-bp*330,.75,t,{sleep:1,still:1});g+=zzz(800,420-bp*330,t);if(bp>.9)g+=bubbles(860,300,t,4,2);
  g+=card('UYURKEN BİLE NEFES ALIR!',640,190,42,t,W(21,'uyurken'),{bg:'#c9c4ff'})}
 return g}
function sSun(t){const n=at(t);let g='';
 if(n<=22){g+=land(t,{sun:0,sky:'#ffe9b0'});g+=sunBig(1040,160,80,t);g+=hippo(500,660,.9,t,{sleep:1,still:1});
  g+=card('3 AYLIK',640,110,50,t,ST[22]+.1,{until:W(22,'Gündüz')});if(t>W(22,'Gündüz'))g+=card('GÜNEŞ ÇOK YAKICI!',540,110,46,t,W(22,'Gündüz'),{bg:'#ffb36a'})}
 else if(n===23){g+=land(t,{sun:0,sky:'#ffe9b0'});g+=sunBig(1100,130,60,t);g+=hippo(560,660,1,t,{});const c=W(23,'çatlayabilir');
  if(t>c)[[380,450],[480,420],[600,440],[700,470]].forEach(([x,y],i)=>g+=`<path d="M${x},${y} l14,20 l-10,14 l16,22" stroke="${K}" stroke-width="5" fill="none" opacity="${ph(t,c+i*.15,c+i*.15+.3)}"/>`);
  g+=card('KALIN AMA HASSAS',640,110,46,t,W(23,'Cildin'),{until:W(23,'Uzun')});if(t>W(23,'Uzun'))g+=card('GÜNEŞTE KURUR, ÇATLAR!',640,110,44,t,W(23,'Uzun'),{bg:'#ffb3b3'})}
 else if(n===24){g+=river(t);g+=hippo(600,760,1.3,t,{});g+=front(500,t);g+=bubbles(980,600,t,4);g+=card('SUDA SERİNLE!',640,110,48,t,W(24,'serinliyorsun'),{bg:'#bff0d8'})}
 else if(n===25){g+=land(t);g+=hippo(560,660,1.1,t,{sweat:ph(t,ST[25],W(25,'sıvı')+.5)});
  g+=card('KIRMIZIMSI TURUNCU SIVI',640,110,42,t,W(25,'kırmızımsı'),{bg:'#ffc09a',until:W(25,'kan teri')});if(t>W(25,'kan teri')){g+=card('"KAN TERİ" Mİ?',640,110,46,t,W(25,'kan teri'));g+=qmark(1120,330,.7,t,W(25,'kan teri'))}}
 else{g+=bgFlat('#fff3dc','#ffe9c4',t);g+=hippo(470,660,.95,t,{sweat:1});const k=W(26,'güneş kremi');
  g+=card('KAN',980,250,40,t,ST[26]+.1,{until:k})+xmark(980,250,.7,t,W(26,'ne kan')+.3,{})+card('TER',1140,250,40,t,ST[26]+.3,{until:k})+xmark(1140,250,.7,t,W(26,'ter')+.3);
  if(t>k){g+=sunBig(1100,170,50,t);g+=`<path d="M780,260 Q900,200 1020,250" stroke="#7fc8ec" stroke-width="16" fill="none" stroke-linecap="round" opacity="${ph(t,k,k+.4)}"/>`;g+=card('GÜNEŞ KREMİ GİBİ!',640,110,48,t,k,{bg:'#ffd34d',until:W(26,'mikroplara')})}
  if(t>W(26,'mikroplara'))g+=card('MİKROPLARA KARŞI DA OLABİLİR',640,110,40,t,W(26,'mikroplara'),{bg:'#bff0d8'})}
 return g}
function sNight(t){const n=at(t);let g='';
 if(n<=27){g+=land(t);const e=Math.sin(t*3)>0;g+=hippo(420,640,.8,t,{rot:e?6:0});g+=grass(720,560,.8);g+=hippo(820,660,.45,t,{baby:1,rot:e?0:8});g+=grass(1060,610,.7);
  g+=card('6 AYLIK',640,110,50,t,ST[27]+.1,{until:W(27,'ot')});if(t>W(27,'ot'))g+=card('SÜT VE OT',640,110,48,t,W(27,'ot'),{bg:'#bff0d8'})}
 else if(n===28){g+=river(t,{night:1,wy:500});const p=ph(t,ST[28]+.3,E(28)+.5);g+=hippo(lerp(300,180,p),lerp(760,560,p),.7,t,{flip:1,walk:1});g+=hippo(lerp(760,880,p),lerp(780,580,p),.6,t,{walk:1,ph:1});g+=hippo(lerp(560,520,p),lerp(800,600,p),.32,t,{baby:1,walk:1});g+=front(620,t,{c:'#2c5a78'});
  g+=card('HAVA KARARINCA',640,110,46,t,ST[28]+.1,{until:W(28,'Akşam')});if(t>W(28,'Akşam'))g+=card('AKŞAM YEMEĞİ VAKTİ!',640,110,46,t,W(28,'Akşam'),{bg:'#ffd34d'})}
 else if(n===29){g+=land(t,{night:1});const x=lerp(250,1000,ph(t,ST[29],E(29)+.5));g+=`<path d="M100,600 Q640,560 1180,600" stroke="#c9b27a" stroke-width="10" fill="none" stroke-dasharray="20 18"/>`;g+=hippo(x,580,.5,t,{walk:1});g+=hippo(x-150,600,.25,t,{baby:1,walk:1});
  g+=ruler(150,1130,680,t,W(29,'on kilometre'),'10 KM');g+=card('BÜTÜN GECE OTLA, YÜRÜ',640,110,44,t,W(29,'Bütün'),{bg:'#d6dbe6'})}
 else if(n===30){g+=land(t,{night:1,trees:0});const m=.15*Math.abs(Math.sin(t*4));g+=hippo(-150,900,2.1,t,{open:m,still:1});g+=grass(860,720,1.6)+grass(1060,720,1.4);
  g+=card('DİŞLERLE DEĞİL',640,110,46,t,W(30,'dişlerinle'),{bg:'#ffb3b3',until:W(30,'dudaklarınla')});if(t>W(30,'dudaklarınla'))g+=card('DUDAKLARLA KOPAR!',640,110,48,t,W(30,'dudaklarınla'),{bg:'#ffd34d'})}
 else if(n===31){g+=land(t,{night:1});g+=hippo(380,620,.85,t,{});const k=W(31,'kırk');if(t>k)g+=`<g transform="translate(900,600) scale(${pop(t,k)})"><path d="M-150,0 Q-140,-130 0,-140 Q140,-130 150,0Z" fill="#7cc55a" stroke="${K}" stroke-width="6"/>${grass(-60,-60,.7)}${grass(60,-50,.7)}</g>`;
  g+=card('YAKLAŞIK 40 KİLO OT',640,110,46,t,k,{bg:'#bff0d8',until:W(31,'az bir')});if(t>W(31,'az bir'))g+=card('BU BOYA GÖRE AZ!',640,110,48,t,W(31,'az bir'),{bg:'#ffd34d'})}
 else if(n===32){g+=river(t);g+=hippo(450,740,1,t,{sleep:1,still:1});g+=hippo(900,750,.9,t,{sleep:1,still:1,flip:1});g+=front(500,t);g+=zzz(700,330,t);
  g+=card('DİNLEN, ENERJİNİ KORU',640,110,44,t,W(32,'dinlenerek'),{bg:'#c9c4ff'})}
 else{g+=river(t,{sky:'#ffc89a',sy:400,sx:200});g+=hippo(500,760,1,t,{still:1});g+=hippo(760,740,.45,t,{baby:1,sleep:t>W(33,'uyuyorsun'),still:1});g+=front(520,t);if(t>W(33,'uyuyorsun'))g+=zzz(880,380,t);
  g+=card('SABAH NEHRE DÖNÜŞ',640,110,46,t,ST[33]+.1,{until:W(33,'uyuyorsun')});if(t>W(33,'uyuyorsun'))g+=card('İYİ UYKULAR!',640,110,48,t,W(33,'uyuyorsun'),{bg:'#c9c4ff'})}
 return g}
function sDanger(t){const n=at(t);let g='';
 if(n<=34){g+=land(t);g+=hippo(420,650,.85,t,{});g+=hippo(860,660,.5,t,{baby:1,flip:1});
  g+=card('1 YAŞINDA',640,110,50,t,ST[34]+.1,{until:W(34,'sütünü')});if(t>W(34,'sütünü'))g+=card('SÜTE YAVAŞ YAVAŞ VEDA',640,110,44,t,W(34,'sütünü'),{bg:'#bff0d8'})}
 else if(n===35){g+=river(t);const c=W(35,'timsahlar'),l=W(35,'aslanlar');if(t>l)g+=`<g transform="translate(260,400) scale(${pop(t,l)}) translate(-260,-400)">${lion(260,400,.6,t,{})}</g>`;
  g+=hippo(620,700,.75,t,{});g+=hippo(780,710,.36,t,{baby:1});g+=front(600,t,{op:.85});if(t>c)g+=croc(lerp(1500,1060,ph(t,c,c+1.5)),640,.8,t,{flip:1});
  if(t>c)g+=card('TİMSAH',1060,500,34,t,c,{bg:'#ffb3b3'});if(t>l)g+=card('ASLAN',260,190,34,t,l,{bg:'#ffb3b3'});g+=card('ANNEN SENİ KORUYOR',640,110,44,t,ST[35]+.1,{bg:'#bff0d8'})}
 else{g+=river(t);const s=W(36,'saldırıyor'),q=ph(t,s,s+1.6);g+=hippo(lerp(500,640,q),700,.9,t,{open:t>s?.8:0,tusk:1,angry:1});g+=hippo(260,710,.36,t,{baby:1});g+=front(600,t,{op:.85});g+=croc(lerp(1060,1500,q),640,.8,t,{});
  g+=card('ANNE ÇOK ÖFKELİ!',640,110,46,t,W(36,'öfkeyle'),{bg:'#ffb3b3',until:W(36,'timsahlar')});if(t>W(36,'timsahlar'))g+=card('TİMSAHLAR BİLE BULAŞMAZ!',640,110,42,t,W(36,'timsahlar'),{bg:'#ffd34d'})}
 return g}
function sTalk(t){const n=at(t);let g='';
 if(n<=37){g+=river(t);g+=hippo(380,720,.9,t,{open:Math.abs(Math.sin(t*3))*.4});g+=hippo(900,720,.9,t,{flip:1,open:Math.abs(Math.sin(t*3+1))*.4});g+=front(560,t);
  g+=say(560,280,.9,t,W(37,'Homurdanır'),'HIMMM!')+say(780,200,.9,t,W(37,'böğürür'),'HÖ-HÖ-HÖ!');g+=card('SU AYGIRLARI KONUŞUR',640,110,44,t,ST[37]+.1,{bg:'#fff3c8'})}
 else if(n===38){g+=`<rect width="1280" height="720" fill="#bfe3ff"/><rect y="380" width="1280" height="340" fill="${WA2}"/>`;g+=hippo(260,800,1.6,t,{open:.25});g+=`<rect y="380" width="1280" height="340" fill="${WA}" opacity=".55"/>`+waves(380,t,'#fff',.9);
  const a=W(38,'havaya'),b=W(38,'suya');if(t>a)g+=waveArcs(900,330,t,1,'#3f6aa0');if(t>b)g+=waveArcs(860,430,t,-1,'#ffd34d');
  if(t>a)g+=card('HAVADA',1120,250,36,t,a);if(t>b)g+=card('SUDA',1120,600,36,t,b,{bg:'#ffd34d'});if(t>W(38,'Yani'))g+=card('HEM HAVADA HEM SUDA!',640,80,42,t,W(38,'Yani'),{bg:'#bff0d8'})}
 else{g+=river(t);g+=hippo(300,720,.75,t,{look:3});g+=hippo(1000,720,.7,t,{flip:1,open:Math.abs(Math.sin(t*3))*.3});g+=front(570,t);
  for(let i=0;i<4;i++){const q=((t*.7+i/4)%1);g+=`<path d="M${820-q*400},${380-30} q-20,30 0,60" stroke="#3f6aa0" stroke-width="7" fill="none" opacity="${1-q}" stroke-linecap="round"/>`}
  const k=W(39,'tanıyabildiğini');if(t>k)g+=tick(420,300,.9,t,k);g+=card('KOMŞUNUN SESİNİ TANIR!',640,110,44,t,W(39,'komşularının'),{bg:'#ffd34d'})}
 return g}
function sTeeth(t){const n=at(t);let g='';
 if(n<=40){g+=bgFlat('#fff3dc','#ffe9c4',t);const d=W(40,'dişler');g+=hippo(380,640,1.15,t,{open:.8,tusk:ph(t,d,E(40)+.5)});
  g+=card('3 YAŞINDA',640,110,50,t,ST[40]+.1,{until:d});if(t>d)g+=card('KOCAMAN DİŞLER BÜYÜYOR',640,110,44,t,d,{bg:'#ffd34d'})}
 else if(n===41){g+=bgFlat('#fff3dc','#ffe9c4',t);g+=hippo(300,640,1.2,t,{open:.9,tusk:1});const y=W(41,'yarım');
  g+=ruler(820,1180,560,t,y,'50 CM');g+=card('HİÇ DURMADAN UZAR',640,110,46,t,W(41,'uzuyor'),{until:y});if(t>y)g+=card('YARIM METREYE KADAR!',640,110,46,t,y,{bg:'#ffd34d'})}
 else if(n===42){g+=river(t);const o=Math.abs(Math.sin(t*2));g+=hippo(300,720,.85,t,{open:o*.9,tusk:1,angry:1});g+=hippo(980,720,.85,t,{flip:1,open:(1-o)*.9,tusk:1,angry:1});g+=front(590,t);
  g+=card('YEMEK İÇİN DEĞİL',640,110,46,t,W(42,'yemek'),{bg:'#ffb3b3',until:W(42,'göz dağı')});if(t>W(42,'göz dağı'))g+=card('GÖZ DAĞI VERMEK İÇİN!',640,110,44,t,W(42,'göz dağı'),{bg:'#ffd34d'})}
 else if(n===43){g+=river(t);const a=W(43,'Ağzını');g+=hippo(420,740,1.2,t,{open:t>a?.95:ph(t,ST[43],ST[43]+1)*.5,tusk:1});g+=front(560,t);g+=say(960,250,1,t,W(43,'Benden'),'BENDEN UZAK DUR!');
  g+=card('UYKUN MU GELDİ?',640,110,46,t,ST[43]+.1,{until:a})}
 else{g+=bgFlat('#eaf6ff','#dcefff',t);g+=hippo(300,660,1.25,t,{open:1,tusk:1});const k=W(44,'yüz elli'),p=ph(t,k,k+.8);
  const hx=300+232*1.25,hy=660-170*1.25-0;g+=`<path d="M${hx},${hy} L${hx+200},${hy} A200,200 0 0 0 ${hx+200*Math.cos(-p*1.2)},${hy+200*Math.sin(-p*1.2)}Z" fill="#ffd34d" opacity=".0"/>`;
  g+=card('YAKLAŞIK 150 DERECE!',640,110,46,t,k,{bg:'#ffd34d',until:W(44,'kapı')});if(t>W(44,'kapı'))g+=card('AÇIK BİR KAPI GİBİ!',640,110,46,t,W(44,'kapı'),{bg:'#bff0d8'});
  if(t>k)g+=big('150°',1060,420,110,t,k,'#ffd34d')}
 return g}
function sDung(t){const n=at(t);let g='';
 if(n<=46){g+=land(t);const k=n===45?W(45,'kuyruklarını'):0,s=n===45?W(45,'saçılır'):0;g+=hippo(700,640,1,t,{spin:n===46||t>k});g+=dung(468,470,t,n===46?0:s);
  if(n===45){g+=card('PERVANE GİBİ KUYRUK!',640,110,44,t,W(45,'pervane'),{bg:'#ffd34d'})}
  else{g+=card('BİRAZ İĞRENÇ...',640,110,46,t,ST[46]+.1,{until:W(46,'Burası')});if(t>W(46,'Burası'))g+=card('"BURASI BENİM BÖLGEM!"',640,110,44,t,W(46,'Burası'),{bg:'#ffd34d'})}}
 else{g+=under(t);for(let i=0;i<10;i++)g+=`<circle cx="${300+(i*97)%700}" cy="${300+(i*61)%300+Math.sin(t+i)*10}" r="${6+i%3*3}" fill="#7a5a30" opacity=".85"/>`;
  [[0,'#ffb84d'],[1,'#7fd0a0'],[2,'#f48ab0'],[3,'#ffd34d'],[4,'#9ab0ff']].forEach(([i,c])=>{const a=t*.6+i*1.3;g+=fish(640+Math.cos(a)*320,420+Math.sin(a*1.3)*140,1,c,Math.sin(a)>0)});
  g+=card('BALIKLARA BESİN!',640,190,48,t,W(47,'balıklar'),{bg:'#bff0d8'})}
 return g}
function sAdult(t){const n=at(t);let g='';
 if(n<=48){g+=river(t);g+=hippo(lerp(500,700,ph(t,ST[48],E(48))),660,1.2,t,{walk:1,tusk:1});g+=front(590,t,{op:.6});
  g+=card('7-8 YAŞINDA',640,110,50,t,ST[48]+.1,{until:W(48,'Kocaman')});if(t>W(48,'Kocaman'))g+=card('KOCAMAN VE GÜÇLÜ!',640,110,48,t,W(48,'Kocaman'),{bg:'#ffd34d'})}
 else if(n===49){g+=bgFlat('#eaf6ff','#dcefff',t);g+=hippo(330,620,.95,t,{});const c=W(49,'iki küçük');if(t>c){g+=`<g transform="translate(980,450) scale(${pop(t,c)})">${car(0,0,1)}</g>`;g+=`<g transform="translate(980,640) scale(${pop(t,c+.3)})">${car(0,0,1,'#e04f5f')}</g>`}
  g+=card('1,5 - 3 TON!',640,110,52,t,W(49,'bir buçuk'),{bg:'#ffd34d'})}
 else if(n===50){g+=bgFlat('#fff3dc','#ffe9c4',t);const B2=[[340,330,'FİL','#c7cfdb'],[640,250,'GERGEDAN','#d9c6b0'],[940,200,'SU AYGIRI','#c9c4ff']];
  B2.forEach(([x,h,l,c],i)=>{const a=ST[50]+.3+i*.6;const p=ph(t,a,a+.5);g+=`<rect x="${x-120}" y="${680-h*p}" width="240" height="${h*p}" fill="${c}" stroke="${K}" stroke-width="5"/>`;g+=card(l,x,650,30,t,a+.3)});
  g+=hippo(940,480,.4,t,{});g+=card('KARANIN EN BÜYÜKLERİNDEN',640,110,42,t,W(50,'en büyük'),{bg:'#ffd34d'})}
 else if(n===51){g+=land(t);const b=Math.abs(Math.sin(t*8))*14;g+=hippo(820,640-b,.8,t,{walk:1,ws:16});g+=person(260,660,.9,'#5aa5c9',{run:t});
  for(let i=0;i<4;i++)g+=`<path d="M${560-i*20},${470+i*40} l-${90+i*20},0" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;
  g+=card('ÇOĞU İNSANDAN HIZLI!',640,110,46,t,W(51,'çoğu'),{bg:'#ffd34d'})}
 else if(n===52){g+=river(t);g+=hippo(420,720,.9,t,{});g+=hippo(660,730,.38,t,{baby:1});const b=W(52,'babasın');if(t>b)g+=hippo(1000,720,.95,t,{flip:1,tusk:1});g+=front(570,t);g+=heart(560,300,1,t,W(52,'anne'));
  g+=card('ŞEFKATLİ BİR ANNE',640,110,46,t,W(52,'anne'),{bg:'#f4a6c6',until:b});if(t>b)g+=card('GÜÇLÜ BİR BABA',640,110,46,t,b,{bg:'#bff0d8'})}
 else{g+=river(t);g+=hippo(480,740,1.05,t,{sleep:1,still:1});g+=front(560,t);g+=clock(1050,330,.85,t,ST[53]+.2);g+=card('DOĞADA 40 YILA KADAR',640,110,44,t,W(53,'kırk'),{bg:'#ffd34d'})}
 return g}
const REC=[[sBirth,()=>W(4,'İlk')+.6,55,'doğdun'],[sMilk,()=>E(9)-.3,55,'sırtına'],[sDive,()=>W(19,'astronot'),55,'zıplayarak'],[sSun,()=>W(26,'güneş kremi')+.6,55,'güneş kremini'],[sNight,()=>E(29)-.3,56,'Geceleri'],[sNight,()=>E(32)-.3,56,'suda dinlendin'],[sAdult,()=>E(48)-.3,56,'en güçlü']];
function sRecap(t){let g=bgFlat('#fff3dc','#ffe9c4',t);const sc=t<ST[56]-.3?55:56;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const n=arr.length,gap=n>3?305:400,ww=gap-40,hh=ww*9/16,x=(1280-n*gap)/2+i*gap+20,y=260;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[54]);g+=hippo(560,720,.4,t,{});return g}
function sProtect(t){const n=at(t);let g='';
 if(n<=57){g+=sky(t,{sky:'#f3e3b0'});g+=`<rect y="420" width="1280" height="300" fill="#c9a86a" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<10;i++){const x=(i*137)%1240+20,y=470+(i*53)%220;g+=`<path d="M${x},${y} l30,10 l20,-14 l30,8 M${x+30},${y+10} l-6,26" stroke="#8a6a3a" stroke-width="5" fill="none"/>`}
  g+=`<ellipse cx="640" cy="640" rx="260" ry="40" fill="#8aa0a0" stroke="${K}" stroke-width="4"/>`;g+=hippo(560,650,.85,t,{});
  g+=card('NEHİRLER KURUYOR',640,110,46,t,W(57,'kuruyor'),{bg:'#ffb3b3',until:W(57,'avlıyor')});if(t>W(57,'avlıyor'))g+=card('BAZI İNSANLAR AVLIYOR',640,110,44,t,W(57,'avlıyor'),{bg:'#ffb3b3'})}
 else if(n===58){g+=river(t);g+=sign(1000,420,.8,'MİLLİ PARK');g+=person(800,420,.6,'#6f8a4a',{hat:'#c9a86a'});g+=hippo(300,720,.7,t,{});g+=hippo(560,730,.34,t,{baby:1});g+=front(590,t);
  g+=card('KORUMA ALTINDA',640,110,48,t,W(58,'koruma altında'),{bg:'#bff0d8'})}
 else{g+=bgFlat('#eaf6ff','#dcefff',t);g+=tap(400,360,1.4,t);const i=W(59,'israf'),k=W(59,'temiz');g+=tick(560,250,.9,t,i+.5);
  if(t>k){g+=`<g transform="translate(980,560) scale(${pop(t,k)})">${trash(0,0,1.3)}</g>`;g+=tick(1100,330,.9,t,k+.5)}
  g+=card('SUYU İSRAF ETME',640,110,46,t,i,{bg:'#bff0d8',until:k});if(t>k)g+=card('NEHİRLERİ TEMİZ TUT',640,110,46,t,k,{bg:'#ffd34d'})}
 return g}
function sFinal(t){const C=[[ST[60],640,380,1],[E(60),640,360,1.06],[TOT,640,350,1.12]];
 let inner=river(t);inner+=hippo(470,730,1,t,{});inner+=hippo(800,690,.45,t,{baby:1,ph:1});inner+=front(580,t);
 let g=cam(C,t,inner);if(t<ST[61]-.2){g+=card('KOCAMAN BİR KALP!',640,110,46,t,W(60,'sevgi'),{bg:'#f4a6c6'});g+=heart(1060,260,1.2,t,W(60,'sevgi'))}
 g+=card('SEN BİR SU AYGIRISIN!',640,110,52,t,W(61,'Çünkü'),{bg:'#ffd34d'});return g}
function kartResmi(){const t=3;return `${river(t)}${hippo(520,760,1.2,t,{})}${hippo(880,700,.5,t,{baby:1})}${front(540,t)}<rect y="640" width="1280" height="400" fill="${WA}"/>${big('SU AYGIRI',640,150,100,t,0,'#ffd34d')}`}
function LBL(t){const L=[3,6,10,13,15,17,22,27,34,37,40,45,48];if(t<B(3))return 'GİRİŞ';if(t>=B(60))return 'FİNAL';if(t>=B(54)&&t<B(57))return 'ÖZET';let k=0;for(let i=0;i<L.length;i++)if(t>=B(L[i]))k=i+1;return 'SEVİYE '+k}
// ================= kurgu =================
const SH=[[0,sIntro],[B(3),sBirth,'fade'],[B(6),sMilk,'iris'],[B(10),sHerd,'fade'],[B(13),sHead,'push'],[B(15),sName,'zoom'],[B(17),sDive,'fade'],[B(22),sSun,'iris'],[B(27),sNight,'fade'],[B(34),sDanger,'push'],[B(37),sTalk,'fade'],[B(40),sTeeth,'zoom'],[B(45),sDung,'fade'],[B(48),sAdult,'iris'],[B(54),sRecap,'iris'],[B(57),sProtect,'fade'],[B(60),sFinal,'fade']];
