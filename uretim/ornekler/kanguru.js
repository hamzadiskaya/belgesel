const at=t=>{let i=1;while(i<DUR.length&&t>=ST[i+1]-.3)i++;return i};
function person(x,y,s,c='#5aa5c9',o={}){return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="#5a3a22"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/>${o.hat?`<path d="M-44,-232 L44,-232 L30,-252 L-30,-252Z" fill="#8a7a4a" stroke="${K}" stroke-width="4"/>`:''}</g>`}
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function drop(x,y,s,c){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-90 C30,-40 60,-10 60,30 C60,70 30,90 0,90 C-30,90 -60,70 -60,30 C-60,-10 -30,-40 0,-90Z" fill="${c}" stroke="${K}" stroke-width="6"/><ellipse cx="-24" cy="20" rx="10" ry="22" fill="#fff" opacity=".45"/></g>`}
function waves(x,y,t,a,o={}){if(t<a)return '';let g='';const n=o.n||4,col=o.col||'#fff',sp=o.sp||1;for(let i=0;i<n;i++){const q=((t-a)*.6*sp+i/n)%1,r=40+q*(o.R||260);g+=`<path d="M${x+(o.dir||1)*r*Math.cos(.6)},${y-r*Math.sin(.6)} A${r},${r} 0 0 ${(o.dir||1)>0?1:0} ${x+(o.dir||1)*r*Math.cos(.6)},${y+r*Math.sin(.6)}" fill="none" stroke="${col}" stroke-width="${8*(1-q)+2}" opacity="${(1-q).toFixed(2)}" stroke-linecap="round"/>`}return g}
// ================= kanguru (Red kangaroo) =================
const KF='#c96a3e',KB='#f2d3ae',KGR='#9c98a8',KPK='#f4a3a8';
const rotP=(px,py,d,cx,cy)=>{const a=d*Math.PI/180,dx=px-cx,dy=py-cy;return [cx+dx*Math.cos(a)-dy*Math.sin(a),cy+dx*Math.sin(a)+dy*Math.cos(a)]};
// yandan kanguru (sağa bakar). origin: ayak altı. o: hop(hız), air(0-1), lean, graze, box, lick, chew, closed, joey(0-1 kese başı), legs(kafa üstü dalmış yavru), baby, col, belly, flip, ph, op, ear:[a,b], thump, rest
function kang(x,y,s,t,o={}){const f=o.col||KF,dk=lc(f,'#000000',.28),bl=o.belly||KB,ph0=o.ph||0;
 let air=o.air||0,yo=0;if(o.hop){const q=((t*o.hop*1.4+ph0)%1);air=Math.sin(Math.PI*q);yo=-air*95}
 let lean=(o.lean||0)+air*22;if(o.graze)lean=58;if(o.box)lean=-14;
 const H=[-30,-110];let g='';
 // kuyruk
 const ty=lerp(-8,-120,air)+(o.box?0:0),tx=-285+air*20;
 g+=`<path d="M-55,-150 Q-150,${-70+air*-30} ${tx},${ty} Q${tx+8},${ty+14} ${tx+30},${ty+10} Q-140,${-20+air*-50} -30,-62Z" fill="${f}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 // arka bacak
 const fr=air*42+(o.thump?Math.max(0,Math.sin(t*9))*-18:0);
 g+=`<g transform="rotate(${fr.toFixed(1)} -40 -16)"><ellipse cx="25" cy="-12" rx="88" ry="15" fill="${dk}" stroke="${K}" stroke-width="${SW}"/></g>`;
 g+=`<ellipse cx="-28" cy="-80" rx="74" ry="58" fill="${f}" stroke="${K}" stroke-width="${SW}" transform="rotate(-12 -28 -80)"/>`;
 // üst gövde
 let u=`<ellipse cx="22" cy="-195" rx="62" ry="108" fill="${f}" stroke="${K}" stroke-width="${SW}" transform="rotate(16 22 -195)"/>`;
 u+=`<ellipse cx="48" cy="-178" rx="32" ry="78" fill="${bl}" transform="rotate(16 48 -178)"/>`;
 const hs=o.baby?1.35:1;let hd='';
 const e1=(o.ear&&o.ear[0])||0,e2=(o.ear&&o.ear[1])||0;
 hd+=`<g transform="rotate(${-18+e1} 66 -322)"><ellipse cx="62" cy="-356" rx="14" ry="36" fill="${f}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="62" cy="-352" rx="6" ry="22" fill="${KPK}"/></g>`;
 hd+=`<g transform="rotate(${8+e2} 86 -322)"><ellipse cx="86" cy="-358" rx="14" ry="36" fill="${f}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="86" cy="-354" rx="6" ry="22" fill="${KPK}"/></g>`;
 const ch=o.chew?Math.abs(Math.sin(t*9))*6:0;
 hd+=`<ellipse cx="82" cy="-300" rx="42" ry="32" fill="${f}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="124" cy="${-288+ch*.3}" rx="36" ry="${20+ch*.4}" fill="${f}" stroke="${K}" stroke-width="${SW}" transform="rotate(14 124 -288)"/><ellipse cx="86" cy="-296" rx="40" ry="28" fill="${f}"/>`;
 hd+=`<ellipse cx="156" cy="-280" rx="10" ry="8" fill="${K}"/><path d="M128,${-270+ch} q14,6 26,-2" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 if(o.closed)hd+=`<path d="M86,-308 q9,7 18,0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 else hd+=`<circle cx="96" cy="-308" r="9" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="99" cy="-308" r="5.5" fill="#2a1a10"/><circle cx="101" cy="-310" r="1.8" fill="#fff"/>`;
 if(o.lick)hd+=`<ellipse cx="150" cy="-262" rx="9" ry="13" fill="#e8707a" stroke="${K}" stroke-width="3"/>`;
 u+=`<g transform="translate(70,-270) scale(${hs}) translate(-70,270)">${hd}</g>`;
 // yavru kesede
 if(o.joey>0||o.legs){u+=`<path d="M14,-150 Q50,-128 92,-158 Q100,-96 52,-74 Q12,-90 14,-150Z" fill="${bl}" stroke="${K}" stroke-width="4"/>`;
  if(o.legs){const w=Math.sin(t*14)*10;u+=`<path d="M40,-152 L${30+w},-205 M60,-154 L${66-w},-205" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M40,-152 L${30+w},-205 M60,-154 L${66-w},-205" stroke="${lc(f,'#ffffff',.25)}" stroke-width="12" stroke-linecap="round"/><path d="M52,-150 Q20,-190 ${4+w},-215" stroke="${K}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M52,-150 Q20,-190 ${4+w},-215" stroke="${lc(f,'#ffffff',.25)}" stroke-width="6" fill="none" stroke-linecap="round"/>`}
  else{const jy=-150-o.joey*40,jf=lc(f,'#ffffff',.22);u+=`<g transform="translate(56,${jy})"><ellipse cx="-10" cy="-30" rx="7" ry="18" fill="${jf}" stroke="${K}" stroke-width="3" transform="rotate(-15 -10 -30)"/><ellipse cx="6" cy="-32" rx="7" ry="18" fill="${jf}" stroke="${K}" stroke-width="3" transform="rotate(10 6 -32)"/><ellipse cx="0" cy="0" rx="22" ry="18" fill="${jf}" stroke="${K}" stroke-width="3"/><ellipse cx="22" cy="5" rx="16" ry="10" fill="${jf}" stroke="${K}" stroke-width="3"/><circle cx="34" cy="6" r="4" fill="${K}"/><circle cx="6" cy="-3" r="4" fill="${K}"/><circle cx="7" cy="-4" r="1.3" fill="#fff"/></g>`}
  u+=`<path d="M12,-152 Q52,-124 96,-160" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M14,-150 Q30,-100 52,-74 Q90,-90 98,-150" fill="${bl}" stroke="${K}" stroke-width="4"/>`}
 else u+=`<path d="M22,-140 Q55,-124 86,-150" fill="none" stroke="${lc(bl,'#000000',.25)}" stroke-width="4" stroke-linecap="round"/>`;
 // kollar
 const sh=[78,-232];let pw=[110,-182],el=[112,-222];
 if(o.box){const k=Math.sin(t*7+ph0);pw=[150+k*22,-262];el=[130,-210]}
 else if(o.lick){pw=[132,-262];el=[118,-200]}
 const arm=(p,e,c)=>`<path d="M${sh[0]},${sh[1]} Q${e[0]},${e[1]} ${p[0]},${p[1]}" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M${sh[0]},${sh[1]} Q${e[0]},${e[1]} ${p[0]},${p[1]}" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round"/>`;
 if(!o.graze){u+=arm([pw[0]-14,pw[1]+6],[el[0]-10,el[1]],dk)+arm(pw,el,f)}
 g+=`<g transform="rotate(${lean.toFixed(1)} ${H[0]} ${H[1]})">${u}</g>`;
 if(o.graze){const S=rotP(sh[0],sh[1],lean,H[0],H[1]);g+=arm2(S,[S[0]+30,-6],f,dk)}
 if(o.lick)g+=`<g transform="rotate(${lean} ${H[0]} ${H[1]})">${[0,1,2].map(i=>{const q=((t*.8+i/3)%1);return `<circle cx="${140+i*8}" cy="${-235+q*40}" r="${5-q*3}" fill="#9fd8ff" stroke="${K}" stroke-width="2" opacity="${(1-q).toFixed(2)}"/>`}).join('')}</g>`;
 return `<g transform="translate(${x},${y+yo*s}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
function arm2(S,P,f,dk){const m=[(S[0]+P[0])/2+20,(S[1]+P[1])/2];return `<path d="M${S[0]},${S[1]} Q${m[0]},${m[1]} ${P[0]},${P[1]}" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M${S[0]},${S[1]} Q${m[0]},${m[1]} ${P[0]},${P[1]}" fill="none" stroke="${f}" stroke-width="13" stroke-linecap="round"/><path d="M${S[0]-14},${S[1]} Q${m[0]-24},${m[1]} ${P[0]-26},${P[1]}" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M${S[0]-14},${S[1]} Q${m[0]-24},${m[1]} ${P[0]-26},${P[1]}" fill="none" stroke="${dk}" stroke-width="11" stroke-linecap="round"/>`}
// yeni doğmuş minik yavru (pembe fasulye). o: rot, wig(kol hareketi), fur(0-1), open
function newb(x,y,s,t,o={}){const w=o.wig?Math.sin(t*10)*14:0,c=o.fur?lc(KPK,'#d9a080',o.fur):KPK;
 let g=`<path d="M-50,10 Q-80,30 -70,44" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M-50,10 Q-80,30 -70,44" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`;
 g+=`<ellipse cx="-30" cy="20" rx="14" ry="10" fill="${c}" stroke="${K}" stroke-width="4"/>`;
 g+=`<ellipse cx="0" cy="0" rx="58" ry="34" fill="${c}" stroke="${K}" stroke-width="5"/><circle cx="46" cy="-14" r="30" fill="${c}" stroke="${K}" stroke-width="5"/><ellipse cx="72" cy="-8" rx="10" ry="8" fill="${lc(c,'#000000',.2)}"/>`;
 g+=o.open?`<circle cx="52" cy="-22" r="6" fill="${K}"/><circle cx="54" cy="-24" r="2" fill="#fff"/>`:`<path d="M44,-22 q8,5 16,0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 if(o.fur)g+=`<ellipse cx="34" cy="-42" rx="7" ry="16" fill="${c}" stroke="${K}" stroke-width="3" transform="rotate(-20 34 -42)"/>`;
 [[20,w],[34,-w]].forEach(([ax,ww])=>{g+=`<path d="M${ax},20 L${ax+10+ww},48" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M${ax},20 L${ax+10+ww},48" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M${ax+6+ww},50 l-4,8 M${ax+10+ww},50 l0,9 M${ax+14+ww},50 l4,8" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`});
 return `<g transform="translate(${x},${y}) rotate(${o.rot||0}) scale(${s})">${g}</g>`}
function bean(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-10 Q-60,-40 -20,-38 Q10,-36 20,-20 Q30,-40 56,-30 Q76,-10 56,20 Q30,44 -20,36 Q-62,28 -60,-10Z" fill="#c0392b" stroke="${K}" stroke-width="5"/><ellipse cx="-20" cy="-14" rx="16" ry="7" fill="#fff" opacity=".4"/></g>`}
function tuft(x,y,s,c='#e8c45a',t=0){let g='';for(let i=0;i<5;i++){const a=-40+i*20+Math.sin(t*2+x+i)*4;g+=`<path d="M0,0 Q${a*.4},-30 ${a*.9},-60" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M0,0 Q${a*.4},-30 ${a*.9},-60" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`}return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function gum(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-20,0 L-14,-200 L-60,-290 M-14,-200 L30,-300 M-14,-150 L60,-230" stroke="${K}" stroke-width="26" stroke-linecap="round" fill="none"/><path d="M-20,0 L-14,-200 L-60,-290 M-14,-200 L30,-300 M-14,-150 L60,-230" stroke="#e8e0d0" stroke-width="16" stroke-linecap="round" fill="none"/><ellipse cx="-70" cy="-310" rx="100" ry="50" fill="#7a9a5a" stroke="${K}" stroke-width="5"/><ellipse cx="50" cy="-320" rx="110" ry="56" fill="#8aaa62" stroke="${K}" stroke-width="5"/><ellipse cx="70" cy="-245" rx="80" ry="38" fill="#7a9a5a" stroke="${K}" stroke-width="5"/></g>`}
function outback(t,o={}){const n=o.night,du=o.dusk,dr=o.dry;
 let g=`<rect width="1280" height="720" fill="${n?'#1a2440':du?'#ffb67a':dr?'#cfe6f0':'#9fd8f5'}"/>`;
 if(n)g+=moon(1080,110,44)+stars(t,30);else g+=`<circle cx="${du?1000:1080}" cy="${du?330:110}" r="${du?80:56}" fill="${du?'#ffe08a':'#fff0a0'}" stroke="${K}" stroke-width="4"/>`;
 g+=`<path d="M720,420 Q740,330 820,320 L1040,322 Q1110,330 1130,420Z" fill="${n?'#4a2a2a':du?'#b8502e':'#c8603a'}" stroke="${K}" stroke-width="5"/>`;
 g+=`<path d="M0,420 Q320,400 640,418 T1280,412 V720 H0Z" fill="${n?'#5a3426':du?'#c46a3a':dr?'#e09a62':'#d9763e'}" stroke="${K}" stroke-width="5"/>`;
 if(dr){for(let i=0;i<9;i++)g+=`<path d="M${80+i*140},${520+(i%3)*50} l30,20 l-10,30 l40,14 M${110+i*140},${540+(i%3)*50} l26,-14" stroke="#9a5a30" stroke-width="4" fill="none"/>`}
 else{for(let i=0;i<10;i++)g+=tuft(60+i*130+(i%2)*30,470+(i%3)*24,.6,n?'#8a7a40':'#e8c45a',t)}
 if(o.tree)g+=gum(o.tree,450,1.1);
 return g}
function car(x,y,s,o={}){return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><path d="M-150,-30 L-150,-80 Q-140,-100 -100,-100 L-60,-150 L70,-150 L120,-100 L160,-90 Q175,-80 170,-30Z" fill="${o.c||'#4f8fd8'}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-50,-140 L-90,-100 L0,-100 L0,-140Z M15,-140 L15,-100 L105,-100 L65,-140Z" fill="#cfeeff" stroke="${K}" stroke-width="4"/><circle cx="-90" cy="-30" r="32" fill="#333" stroke="${K}" stroke-width="5"/><circle cx="100" cy="-30" r="32" fill="#333" stroke="${K}" stroke-width="5"/><circle cx="-90" cy="-30" r="12" fill="#aaa"/><circle cx="100" cy="-30" r="12" fill="#aaa"/>${o.light?`<path d="M170,-75 L520,-140 L520,10Z" fill="#fff6b0" opacity=".45"/>`:''}<rect x="152" y="-84" width="18" height="14" rx="4" fill="#ffe27a" stroke="${K}" stroke-width="3"/></g>`}
function spring(x,y1,y2,w,col='#ffd34d'){let d=`M${x},${y1}`;const n=7;for(let i=1;i<=n;i++){const yy=lerp(y1,y2,i/n);d+=` L${x+(i%2?w:-w)},${yy-(y2-y1)/n/2} L${x},${yy}`}return `<path d="${d}" fill="none" stroke="${K}" stroke-width="14" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="7" stroke-linejoin="round"/>`}
function pouchIn(t){let g=`<rect width="1280" height="720" fill="#5a2a22"/>`;for(let i=0;i<14;i++)g+=`<circle cx="${(i*197)%1280}" cy="${(i*131)%720}" r="${60+i%4*30}" fill="#6e3428" opacity=".6"/>`;
 g+=`<path d="M0,0 H1280 V120 Q640,${200+Math.sin(t*1.5)*10} 0,120Z" fill="#f2d3ae" stroke="${K}" stroke-width="6"/><path d="M380,${150+Math.sin(t)*4} Q640,230 900,150" fill="none" stroke="#ffd34d" stroke-width="4" opacity=".6"/>`;return g}
function teat(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,0 Q0,-30 40,0 Q20,40 0,60 Q-20,40 -40,0Z" fill="#f0a0a0" stroke="${K}" stroke-width="5"/></g>`}
function aus(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-300,-40 L-240,-120 L-150,-140 L-110,-200 L-40,-190 L0,-230 L40,-170 L90,-250 L140,-150 L210,-90 L260,0 L250,90 L180,170 L90,190 L40,150 L-40,120 L-140,130 L-240,150 L-300,100 L-310,20Z" fill="#e8955a" stroke="${K}" stroke-width="7" stroke-linejoin="round"/><path d="M110,230 L160,225 L150,270 L115,265Z" fill="#e8955a" stroke="${K}" stroke-width="5"/></g>`}
function LBL(t){const L=[[2,'GİRİŞ'],[7,'SEVİYE 1'],[11,'SEVİYE 2'],[16,'SEVİYE 3'],[22,'SEVİYE 4'],[26,'SEVİYE 5'],[34,'SEVİYE 6'],[37,'SEVİYE 7'],[42,'SEVİYE 8'],[48,'SEVİYE 9'],[51,'SEVİYE 10'],[55,'SEVİYE 11']];for(const [n,l] of L)if(t<B(n))return l;return 'FİNAL'}
const YL='#ffd34d',RD='#ffb3b3',GR='#bff0d8';
// ================= sahneler =================
function sIntro(t){let g=outback(t);g+=kang(640,660,1.2,t,{});g+=big('KANGURU',640,150,100,t,W(1,'kanguru'),YL);g+=card('KIZIL KANGURU',640,250,40,t,W(1,'Hem de'),{bg:'#ffe0c8'});return g}
function sBorn(t){const n=at(t);let g=bgFlat('#ffeef0','#ffdfe4',t);
 if(n===2){g+=newb(640,420,2.6,t,{wig:1});g+=bean(1020,570,1.1);g+=card('FASULYE KADAR!',640,110,46,t,W(2,'fasulye'),{until:W(2,'boyun'),bg:YL});if(t>W(2,'boyun'))g+=card('2 SANTİM, 1 GRAMDAN AZ',640,110,44,t,W(2,'boyun'),{bg:YL});g+=ruler(500,800,600,t,W(2,'iki santim'),'2 cm')}
 else{g+=newb(640,420,2.6,t,{wig:1});g+=card('GÖZLER KAPALI',330,620,36,t,W(3,'Gözlerin'))+card('TÜY YOK',640,620,36,t,W(3,'tüylerin'))+card('MİNİK BACAKLAR',950,620,36,t,W(3,'arka'));g+=card('DAHA ÇOK MİNİKSİN',640,110,46,t,ST[3]+.1)}
 return g}
function belly(t){let g=bgFlat('#ffe9d4','#ffdcbc',t);g+=`<rect x="140" y="-40" width="1000" height="820" rx="300" fill="${KF}" stroke="${K}" stroke-width="7"/><rect x="260" y="40" width="760" height="720" rx="260" fill="${KB}"/>`;for(let i=0;i<30;i++)g+=`<path d="M${300+(i*83)%680},${80+(i*61)%640} q6,-14 12,0" stroke="#d8b08a" stroke-width="4" fill="none"/>`;
 g+=`<path d="M400,230 Q640,330 880,230" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M410,236 Q640,330 870,236 Q640,290 410,236Z" fill="#4a2a20"/>`;return g}
function sClimb(t){const n=at(t);let g=belly(t);
 if(n===4){g+=newb(620,640,1,t,{rot:-80,wig:1});g+=arrow(620,560,640,330,'#ffd34d');g+=card('KESEYE YOLCULUK!',640,110,46,t,W(4,'keseye'),{bg:YL})}
 else if(n===5){const p=ph(t,ST[5],E(5)+.6);g+=newb(lerp(620,630,p),lerp(640,420,p),1,t,{rot:-80,wig:1});g+=card('TEK BAŞINA TIRMAN!',640,110,46,t,W(5,'tek başına'),{bg:YL})}
 else{const p=ph(t,ST[6]+.3,W(6,'sonunda')+.8);if(p<1)g+=newb(630,lerp(420,300,p),1,t,{rot:-80,wig:1,});else g+=heart(640,250,1.2,t,W(6,'sıcacık'));g+=clock(1000,520,1,t,W(6,'birkaç'));g+=card('SADECE BİRKAÇ DAKİKA',640,110,44,t,W(6,'birkaç'),{bg:YL})}
 return g}
function sPouch(t){const n=at(t);let g='';
 if(n<=9){g+=pouchIn(t);g+=teat(640,560,1.4);const fur=n===9?.2:0;g+=newb(560,480+Math.sin(t*2)*4,1.4,t,{rot:30,fur,closed:1});
  if(n===7)g+=card('SÜT KAYNAĞI: MEME',640,300,40,t,W(7,'meme'),{bg:YL});
  if(n===8){g+=card('SICAK',300,320,38,t,W(8,'sıcak'))+card('GÜVENLİ',980,320,38,t,W(8,'güvenli'));g+=heart(640,330,1.2,t,W(8,'süt dolu'))}
  if(n===9){for(let i=0;i<3;i++){const q=((t*.5+i/3)%1);g+=drop(800+i*60,600-q*200,.18,'#fff')}g+=card('1 AYLIK',640,300,46,t,ST[9]+.1,{bg:YL})}}
 else{g+=outback(t);g+=kang(640,660,1.15,t,{joey:0,lean:12,col:KGR,belly:'#e8e4ee'});for(let i=0;i<4;i++)g+=spark(560+i*50,470-(i%2)*30,.8,t,W(10,'temizliyor')+i*.15);g+=card('KESE TEMİZLİĞİ',640,110,46,t,W(10,'yalayarak'),{bg:YL});g+=card('ANNE',380,300,34,t,ST[10]+.2)}
 return g}
function sPeek(t){const n=at(t);let g='';
 if(n===11){g+=pouchIn(t);g+=teat(640,560,1.4);g+=newb(560,470,1.6,t,{rot:25,fur:.8,open:1});g+=card('4 AYLIK',640,300,46,t,ST[11]+.1,{bg:YL,until:W(11,'Gözlerin')});if(t>W(11,'Gözlerin'))g+=card('GÖZLER AÇILIYOR, TÜYLER ÇIKIYOR',640,300,36,t,W(11,'Gözlerin'),{bg:YL})}
 else if(n===12){g+=outback(t);g+=kang(640,660,1.3,t,{col:KGR,belly:'#e8e4ee',joey:ph(t,W(12,'kafanı'),W(12,'kafanı')+1.2)});g+=card('5-6 AYLIK: İLK BAKIŞ!',640,110,44,t,ST[12]+.1,{bg:YL})}
 else if(n===13){const C=[[ST[13],760,300,2],[E(13),640,360,1]];g+=cam(C,t,outback(t)+kang(640,660,1.3,t,{col:KGR,belly:'#e8e4ee',joey:1}));g+=card('KIRMIZI TOPRAK',300,560,34,t,W(13,'kıpkırmızı'))+card('SARI OTLAR',640,620,34,t,W(13,'sarı'))+card('MAVİ GÖKYÜZÜ',980,200,34,t,W(13,'masmavi'))}
 else if(n===14){g+=bgFlat('#e8f7ff','#d6efff',t);g+=aus(640,420,1.3);g+=kang(660,500,.45,t,{});g+=card('AVUSTRALYA',640,110,50,t,W(14,'Avustralya'),{bg:YL})}
 else{g+=outback(t);g+=kang(640,660,1.3,t,{col:KGR,belly:'#e8e4ee',joey:1,lean:28});g+=tuft(780,470,.9,'#9ad06a',t);g+=big('MMM!',980,330,80,t,W(15,'Mmm'),YL);g+=card('İLK OTLAR',640,110,46,t,W(15,'ilk otlarını'),{bg:YL})}
 return g}
function sOut(t){const n=at(t);let g=outback(t);const M={col:KGR,belly:'#e8e4ee'};
 if(n===16){const p=ph(t,W(16,'ilk kez'),W(16,'ilk kez')+1.2);g+=kang(420,660,1.2,t,{...M,joey:p<.05?1:0});if(p>.05)g+=kang(lerp(500,860,p),660-Math.sin(Math.PI*p)*260,.5,t,{baby:1,air:Math.sin(Math.PI*p)});g+=card('7 AYLIK: DIŞARI ATLA!',640,110,44,t,ST[16]+.1,{bg:YL})}
 else if(n===17){g+=kang(300,660,1,t,M);g+=kang(780,660,.5,t,{baby:1,hop:.9,lean:Math.sin(t*5)*10});g+=card('BİRAZ SAKAR',640,110,46,t,W(17,'sakar'),{until:W(17,'ama')});if(t>W(17,'ama'))g+=card('HER SEFERDE DAHA İYİ!',640,110,44,t,W(17,'ama'),{bg:GR})}
 else if(n===18){const d=W(18,'kafa üstü');g+=t<d?kang(640,660,1.2,t,M)+kang(900,660,.5,t,{baby:1})+qmark(900,380,1,t,W(18,'korkarsan')):kang(640,660,1.2,t,{...M,legs:1});g+=card('HOOP, KESEYE!',640,110,46,t,d,{bg:YL})}
 else if(n===19){g+=kang(520,660,1.2,t,M);g+=kang(850,660,.62,t,{baby:1});g+=xmark(560,470,.8,t,W(19,'sığmıyorsun'));g+=card('8 AYLIK: KESEYE SIĞMIYORSUN',640,110,40,t,ST[19]+.1,{bg:YL})}
 else if(n===20){g+=kang(560,660,1.2,t,M);g+=kang(720,660,.6,t,{baby:1,lean:40,flip:1});g+=drop(880,330,.3,'#fff');g+=card('HÂLÂ SÜT İÇİYORSUN',640,110,44,t,W(20,'süt'),{bg:YL})}
 else{const q=ph(t,ST[21],E(21));g+=kang(lerp(400,900,q),660,1,t,{...M,hop:.9});g+=kang(lerp(130,630,q),660,.55,t,{baby:1,hop:.9,ph:.3});g+=heart(640,280,1,t,W(21,'peşinden'));g+=card('1 YAŞINA KADAR ANNENLE',640,110,44,t,ST[21]+.1,{bg:YL})}
 return g}
function sMilk(t){const n=at(t);let g='';
 if(n===22){g+=pouchIn(t);g+=teat(480,560,1.2)+teat(840,560,1.2);g+=newb(420,470,1,t,{rot:30,closed:1,wig:1});g+=qmark(980,330,1.2,t,W(22,'kim var'));g+=card('YENİ BİR KARDEŞ!',640,300,44,t,W(22,'Yeni doğmuş'),{bg:YL})}
 else if(n<=24){g+=bgFlat('#fff8ec','#ffefd6',t);const a=n===23?ST[23]+.5:W(24,'Kardeşinin'),b2=n===23?ST[23]+.9:W(24,'seninkinden');
  g+=newb(330,420,.9,t,{closed:1})+kang(950,560,.5,t,{baby:1,col:KGR});g+=drop(330,560,.4,'#ffffff')+drop(950,600,.5,'#ffe9a0');
  if(n===24){g+=card('HAFİF SÜT',330,680,34,t,a)+card('YAĞLI SÜT',950,680,34,t,b2,{bg:YL})}
  g+=card('AYNI ANDA İKİ SÜT!',640,110,46,t,n===23?W(23,'iki farklı'):ST[24],{bg:YL});if(n===23)g+=big('İNANILMAZ!',640,320,70,t,W(23,'inanılmaz'),YL)}
 else{g+=pouchIn(t);const gr=t>W(25,'yer açılınca');g+=clock(1000,420,.9,t,ST[25]+.4);const s=gr?lerp(.3,1,ph(t,W(25,'yer açılınca'),E(25))):.3;g+=newb(560,460,s,t,{closed:1});g+=card('BEKLEYEN BEBEK',640,300,42,t,W(25,'bekletebilir'),{until:W(25,'yer açılınca')});if(gr)g+=card('ŞİMDİ BÜYÜME ZAMANI!',640,300,42,t,W(25,'yer açılınca'),{bg:GR})}
 return g}
function sHop(t){const n=at(t);let g='';
 if(n===26){const q=(t*.12)%1;g+=outback(t);g+=kang(lerp(-100,1400,q),640,.8,t,{hop:1.1});g+=card('1 YAŞINDA: ZIPLAMA USTASI',640,110,42,t,ST[26]+.1,{bg:YL})}
 else if(n===27){g+=outback(t);g+=kang(560,640,1.25,t,{});g+=ruler(500,760,690,t,W(27,'upuzun'),'');g+=card('UPUZUN AYAKLAR',640,110,46,t,W(27,'upuzun'),{until:W(27,'Ailenin')});if(t>W(27,'Ailenin'))g+=card('"BÜYÜK AYAK"',640,110,50,t,W(27,'Ailenin'),{bg:YL})}
 else if(n===28){g+=outback(t);g+=kang(640,640,1.1,t,{hop:.9});g+=card('İKİ AYAK BİRLİKTE!',640,110,46,t,W(28,'hep birlikte'),{bg:YL})}
 else if(n<=30){g+=bgFlat('#fff8ec','#ffefd6',t);const q=Math.abs(Math.sin(t*3));g+=kang(460,640,1.1,t,{air:q*.7});g+=spring(1000,300+q*60,620,40);g+=`<rect x="920" y="620" width="160" height="22" rx="8" fill="#7a5a3a" stroke="${K}" stroke-width="5"/>`;
  g+=n===29?card('KİRİŞLER = YAY',640,110,48,t,W(29,'yay'),{bg:YL}):card('ENERJİ DEPOLA, FIRLA!',640,110,44,t,W(30,'enerji'),{bg:YL});if(n===30)g+=bolt(1000,240,1,t,W(30,'fırlatıyor'))}
 else if(n===31){g+=outback(t);const q=(t*.12)%1;g+=kang(lerp(-100,1400,q),640,.8,t,{hop:1.1});g+=card('AZ YORULARAK UZUN YOL',640,110,44,t,W(31,'uzun yolları'),{bg:GR})}
 else if(n===32){g+=outback(t);const p=ph(t,ST[32]+.3,W(32,'sekiz')+.6);g+=`<path d="M200,630 Q640,${330} 1080,630" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="16 14"/>`;g+=kang(lerp(200,1080,p),630-Math.sin(Math.PI*p)*300+(1-Math.sin(Math.PI*p))*0,.55,t,{air:Math.sin(Math.PI*p)});g+=ruler(200,1080,690,t,W(32,'sekiz'),'8 METRE');g+=card('TEK ZIPLAYIŞTA',640,110,46,t,ST[32]+.2,{bg:YL})}
 else{g+=outback(t);const q=(t*.3)%1;const xx=lerp(-200,1500,q);g+=car(xx-150,690,.8);g+=kang(xx+260,640,.75,t,{hop:2});for(let i=0;i<4;i++)g+=`<path d="M${xx-380-i*20},${520+i*30} h-120" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>`;g+=card('SAATTE 50 KM’DEN FAZLA!',640,110,44,t,W(33,'elli'),{bg:YL})}
 return g}
function sTail(t){const n=at(t);let g=outback(t);
 if(n===34){g+=kang(700,650,1.2,t,{});const p=pop(t,W(34,'Kalın'));if(p>0)g+=`<ellipse cx="${700-190*1.2}" cy="${650-55*1.2}" rx="${190*p}" ry="${70*p}" fill="none" stroke="#ffd34d" stroke-width="10" stroke-dasharray="20 12"/>`;g+=card('GÜÇLÜ KUYRUK = DENGE',640,110,44,t,W(34,'dengeni'),{bg:YL})}
 else if(n===35){const q=ph(t,ST[35],E(35));g+=kang(lerp(500,760,q),650,1.1,t,{graze:1});g+=card('BEŞİNCİ BACAK!',640,110,48,t,W(35,'beşinci'),{bg:YL});g+=big('5',300,330,140,t,W(35,'beşinci'),YL)}
 else{g+=kang(640,650,1.1,t,{});g+=arrow(380,450,180,450);g+=xmark(280,450,1,t,W(36,'çok zor'));g+=arrow(900,450,1100,450,'#bff0d8');g+=tick(1000,450,1,t,W(36,'ileri'));g+=card('HEP İLERİ!',640,110,48,t,W(36,'ileri'),{bg:YL})}
 return g}
function mob(t,o={}){let g='';const P=[[220,640,.6,{col:KGR,belly:'#e8e4ee',joey:1}],[420,670,.45,{baby:1,ph:1}],[620,630,.55,{col:KGR,belly:'#e8e4ee',ph:2,graze:o.graze}],[900,640,.85,{ph:3}],[1110,670,.5,{baby:1,ph:4,graze:o.graze}]];P.forEach(([x,y,s,oo])=>{g+=kang(x,y,s,t,{...oo,...(o.k||{})})});return g}
function sMob(t){const n=at(t);let g=outback(t);
 if(n===37){g+=mob(t);g+=card('SÜRÜ = "MOB"',640,110,48,t,W(37,'mob'),{bg:YL})}
 else if(n===38){g+=mob(t);g+=card('ANNELER',220,330,32,t,W(38,'anneler'))+card('YAVRULAR',430,450,32,t,W(38,'yavrular'))+card('BÜYÜK ERKEK',900,300,34,t,W(38,'büyük erkek'),{bg:YL});g+=card('KOCAMAN BİR AİLE',640,110,44,t,ST[38]+.2)}
 else if(n===39){const e1=Math.sin(t*2)*35,e2=Math.sin(t*2+2)*35;g+=kang(560,660,1.25,t,{ear:[e1,e2]});g+=waves(820,240,t,ST[39]+.3,{R:200})+waves(380,240,t,ST[39]+.3,{R:200,dir:-1});g+=card('RADAR KULAKLAR',640,110,46,t,W(39,'radar'),{bg:YL})}
 else if(n===40){g+=kang(640,660,1.2,t,{thump:1});g+=ring(660,650,t,W(40,'güm'),'#fff',120);g+=big('GÜM!',940,450,90,t,W(40,'güm'),YL);g+=card('TEHLİKE VAR!',640,110,48,t,W(40,'tehlike'),{bg:RD})}
 else{const q=ph(t,W(41,'Sürü'),E(41)+.5);g+=`<g transform="translate(${q*900},0)">${mob(t,{k:{hop:q>0?1.2:0}})}</g>`;g+=card('"DİKKAT EDİN!"',640,110,48,t,W(41,'Dikkat'),{bg:RD})}
 return g}
function sFood(t){const n=at(t);let g='';
 if(n===42){g+=outback(t);g+=kang(560,650,1.1,t,{graze:1,chew:1});g+=tuft(840,650,1,'#9ad06a',t)+tuft(900,660,.8,'#9ad06a',t);g+=card('OT, YAPRAK, ÇALI',640,110,46,t,W(42,'en çok'),{bg:YL})}
 else if(n===43){g+=bgFlat('#fff8ec','#ffefd6',t);g+=kang(640,660,1.2,t,{chew:1});g+=`<path d="M780,330 Q860,300 860,420" fill="none" stroke="${K}" stroke-width="6" stroke-dasharray="12 10"/>`;g+=arrow(860,420,860,330,'#ffd34d');g+=card('YENİDEN ÇİĞNE',640,110,48,t,W(43,'yeniden'),{bg:YL,until:W(43,'Bilim')});if(t>W(43,'Bilim'))g+=card('BİLİM İNSANLARI ARAŞTIRIYOR',640,110,38,t,W(43,'Bilim'),{bg:GR})}
 else if(n===44){g+=outback(t,{dry:1});const dg=t>W(44,'kazıp');g+=kang(560,650,1.05,t,{graze:dg?1:0,lean:dg?0:30});if(!dg)g+=drop(800,420,.4,'#7fc8ff')+tuft(780,650,1,'#9ad06a',t);else{g+=`<ellipse cx="760" cy="660" rx="80" ry="20" fill="#5fb7e8" stroke="${K}" stroke-width="4"/>`;for(let i=0;i<4;i++){const q=((t*1.5+i/4)%1);g+=`<circle cx="${760+q*120}" cy="${640-Math.sin(q*3)*80}" r="10" fill="#b06a3a" stroke="${K}" stroke-width="3"/>`}}
  g+=card('SUYU BİTKİLERDEN AL',640,110,44,t,W(44,'suyun'),{bg:YL,until:W(44,'kazıp')});if(dg)g+=card('GEREKİRSE SU KAZ!',640,110,46,t,W(44,'kazıp'),{bg:YL})}
 else if(n===45){g+=outback(t,{tree:700});g+=`<ellipse cx="700" cy="660" rx="300" ry="40" fill="#8a4a2a" opacity=".5"/>`;g+=kang(700,660,1,t,{closed:1,lean:-5});g+=card('GÖLGEDE DİNLEN',640,110,46,t,W(45,'gölgesinde'),{bg:YL})}
 else if(n===46){g+=bgFlat('#fff3e0','#ffe6c4',t);g+=kang(600,660,1.3,t,{lick:1});g+=card('KOLLARINI YALA, SERİNLE',640,110,44,t,W(46,'yalıyorsun'),{bg:YL});g+=big('OH!',1000,320,70,t,W(46,'serinliyorsun'),'#bff0ff')}
 else{g+=outback(t,{dusk:1});g+=mob(t,{graze:1});g+=card('AKŞAM YEMEĞİ VAKTİ',640,110,46,t,W(47,'otlamaya'),{bg:YL})}
 return g}
function sBox(t){const n=at(t);let g=outback(t);
 if(n===48){g+=kang(460,650,.85,t,{box:1})+kang(820,650,.85,t,{box:1,flip:1,ph:1.5});g+=card('2 YAŞ: OYUN KAVGASI',640,110,46,t,ST[48]+.1,{bg:YL})}
 else if(n===49){g+=kang(470,650,.95,t,{box:1})+kang(810,650,.95,t,{box:1,flip:1,ph:1.5});g+=card('İT!',300,300,44,t,W(49,'itişiyor'),{bg:YL})+card('TEKME!',980,300,44,t,W(49,'tekme'),{bg:YL});g+=card('KUYRUK ÜSTÜNDE DİK DUR',640,110,42,t,ST[49]+.2)}
 else{g+=kang(460,650,.85,t,{box:1})+kang(820,650,.85,t,{box:1,flip:1,ph:1.5});g+=heart(640,300,1.2,t,W(50,'gerçek'));g+=card('BU BİR ANTRENMAN',640,110,46,t,W(50,'antrenman'),{bg:GR})}
 return g}
function sAdult(t){const n=at(t);let g='';
 if(n===51){g+=outback(t);g+=kang(640,660,1.35,t,{});for(let i=0;i<5;i++)g+=spark(420+i*110,300-(i%2)*40,.9,t,ST[51]+.6+i*.15);g+=card('EN BÜYÜK KESELİ HAYVAN',640,110,44,t,W(51,'en büyük'),{bg:YL})}
 else if(n===52){g+=bgFlat('#fff8ec','#ffefd6',t);g+=kang(520,660,1.35,t,{box:0,lean:-14});g+=person(900,660,2.1,'#5aa5c9');g+=`<path d="M1060,660 V200" stroke="${K}" stroke-width="6" stroke-dasharray="14 10"/>`;g+=card('BİR İNSAN BOYUNDA',640,110,44,t,W(52,'insan'),{until:W(52,'doksan'),bg:YL});if(t>W(52,'doksan'))g+=card('90 KİLOYA KADAR',640,110,48,t,W(52,'doksan'),{bg:YL})}
 else if(n===53){g+=outback(t);g+=kang(640,660,1.25,t,{col:KGR,belly:'#e8e4ee',joey:1});g+=heart(860,330,1.2,t,W(53,'anne'));g+=card('SEN DE ANNE OLURSUN',640,110,46,t,W(53,'anne'),{bg:YL})}
 else{g+=outback(t,{dusk:1});g+=kang(560,660,1.15,t,{});g+=clock(960,360,1,t,ST[54]+.3);g+=card('DOĞADA ~10 YIL',640,110,48,t,W(54,'on yıl'),{bg:YL,until:W(54,'bakım')});if(t>W(54,'bakım'))g+=card('BAKIMDA 20 YILI GEÇEBİLİR',640,110,42,t,W(54,'bakım'))}
 return g}
const REC=[[sBorn,()=>E(2)-.3,55,'Fasulye'],[sClimb,()=>E(5)-.3,55,'tırmandın'],[sPeek,()=>E(12)-.3,55,'aylarca'],[sHop,()=>E(29)-.3,56,'yay gibi'],[sMob,()=>E(37)-.3,56,'sürüyle'],[sFood,()=>E(46)-.3,56,'serinlemeyi']];
function sRecap(t){let g=bgFlat('#fff0dc','#ffe4c0',t);const sc=t<ST[56]-.3?55:56;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const n=arr.length,gap=410,ww=gap-30,hh=ww*9/16,x=(1280-n*gap)/2+i*gap+15,y=250;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[55],{bg:YL});g+=kang(640,712,.42,t,{});return g}
function sDanger(t){const n=at(t);let g='';
 if(n===57){g+=outback(t);g+=mob(t);g+=tick(640,330,1.3,t,W(57,'tehlikede değil'));g+=card('TEHLİKEDE DEĞİL AMA...',640,110,44,t,W(57,'tehlikede değil'),{bg:GR})}
 else if(n===58){g+=outback(t,{dusk:1});g+=`<rect x="0" y="560" width="1280" height="110" fill="#4a4a52" stroke="${K}" stroke-width="5"/><path d="M0,615 H1280" stroke="#fff" stroke-width="8" stroke-dasharray="50 40"/>`;g+=kang(1000,560,.6,t,{ear:[Math.sin(t*3)*25,Math.sin(t*3+1)*25]});const q=ph(t,ST[58],E(58));g+=car(lerp(-200,420,q),660,.9,{light:1});g+=card('YOLDA DİKKAT!',640,110,48,t,W(58,'arabalar'),{bg:RD})}
 else if(n===59){g+=outback(t,{dry:1});g+=`<rect width="1280" height="720" fill="#ffb060" opacity=".15"/>`;g+=kang(640,650,1.1,t,{closed:1,lean:10});g+=drop(950,380,.4,'#cfe6f0')+xmark(950,380,.8,t,W(59,'su bulmak'));g+=card('KURAKLIK',640,110,50,t,W(59,'Kuraklık'),{bg:RD})}
 else if(n===60){g+=outback(t);g+=person(220,690,1.3,'#5f7d3a',{hat:1});g+=`<path d="M290,450 H700" stroke="#fff" stroke-width="6" stroke-dasharray="14 12"/>`;g+=kang(900,660,1,t,{});g+=card('UZAKTAN BAK',640,110,48,t,W(60,'uzaktan'),{bg:GR,until:W(60,'yiyecek')});if(t>W(60,'yiyecek')){g+=card('YİYECEK VERME',640,110,48,t,W(60,'yiyecek'),{bg:GR});g+=xmark(560,560,.9,t,W(60,'yiyecek'))}}
 else{g+=outback(t,{dusk:1});g+=`<rect x="0" y="560" width="1280" height="110" fill="#4a4a52" stroke="${K}" stroke-width="5"/><path d="M0,615 H1280" stroke="#fff" stroke-width="8" stroke-dasharray="50 40"/>`;const q=ph(t,ST[61],E(61));g+=car(lerp(200,420,q),660,.9,{light:1,c:'#5cb85c'});g+=kang(1000,560,.55,t,{});g+=`<g transform="translate(760,520)"><rect x="-6" y="0" width="12" height="40" fill="#888"/><circle cy="-30" r="44" fill="#fff" stroke="#e04f5f" stroke-width="12"/><text y="-16" text-anchor="middle" font-size="40" fill="${K}">40</text></g>`;g+=card('YAVAŞ GİDELİM!',640,110,48,t,W(61,'yavaş'),{bg:GR})}
 return g}
function sFinal(t){const C=[[ST[62],640,380,1],[TOT,640,360,1.1]];const bt=t>W(62,'Çünkü');let g=cam(C,t,`<rect x="-600" y="-600" width="2480" height="1920" fill="#9fd8f5"/>`+outback(t)+kang(640,660,1.25,t,{hop:bt?1:0}));g+=card('SEN BİR KANGURUSUN!',640,110,52,t,W(62,'Çünkü'),{bg:YL});return g}
function kartResmi(){const t=3;return `${outback(t)}${kang(640,680,1.25,t,{col:KGR,belly:'#e8e4ee',joey:1})}${big('SEN BİR KANGURUSUN!',640,140,72,t,0,YL)}`}
const SH=[[0,sIntro],[B(2),sBorn,'fade'],[B(4),sClimb,'iris'],[B(7),sPouch,'fade'],[B(11),sPeek,'fade'],[B(16),sOut,'push'],[B(22),sMilk,'fade'],[B(26),sHop,'iris'],[B(34),sTail,'fade'],[B(37),sMob,'push'],[B(42),sFood,'fade'],[B(48),sBox,'iris'],[B(51),sAdult,'fade'],[B(55),sRecap,'iris'],[B(57),sDanger,'fade'],[B(62),sFinal,'fade']];
