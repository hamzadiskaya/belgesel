// ================= sincap =================
const SQ='#d4622a',SQL='#f6e3c4',GR='#8f9399';
function tailS(c,cd){return `<path d="M-10,-14 C-115,-8 -155,-120 -112,-202 C-86,-252 -18,-270 6,-226 C24,-194 -6,-168 -40,-178 C-72,-150 -62,-92 -10,-52Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-30,-42 C-100,-52 -122,-140 -96,-196" fill="none" stroke="${cd}" stroke-width="7" stroke-linecap="round" opacity=".55"/>`}
// oturan sincap (sağa bakar), orijin ayak altı. o: eat, hold(svg), chew, teeth, flick, tailA, tufts, sleep, col, flip, umb(kuyruk şemsiye), sniff
function squirrel(x,y,s,t,o={}){const c=o.col||SQ,cd=lc(c,'#000000',.28),cb=o.belly||SQL;const br=Math.sin(t*3+(o.ph||0))*1.5;
 const fl=(o.flick?Math.sin(t*24)*16:0)+(o.tailA||0)+(o.umb?28:0);let g='';
 g+=`<g transform="rotate(${fl} -20 -20)">${tailS(c,cd)}</g>`;
 g+=`<ellipse cx="0" cy="-36" rx="46" ry="36" fill="${c}" stroke="${K}" stroke-width="5"/>`;
 g+=`<g transform="rotate(14 22 -88)"><ellipse cx="22" cy="${-88+br}" rx="40" ry="62" fill="${c}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="34" cy="${-80+br}" rx="20" ry="44" fill="${cb}"/></g>`;
 g+=`<ellipse cx="34" cy="-7" rx="34" ry="9" fill="${cd}" stroke="${K}" stroke-width="4"/>`;
 const sn=o.sniff?Math.sin(t*16)*3:0;
 g+=`<g transform="translate(58,${-160+br}) rotate(${o.headR||0})">`;
 g+=`<path d="M-22,-24 L-14,-62 L8,-32Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-16,-30 L-13,-50 L0,-32Z" fill="#f2a88a"/>`;
 if(o.tufts)g+=`<path d="M-14,-60 l-10,-24 M-14,-60 l0,-28 M-14,-60 l10,-22" stroke="${cd}" stroke-width="6" stroke-linecap="round"/>`;
 g+=`<circle r="36" fill="${c}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="${30+sn}" cy="10" rx="24" ry="19" fill="${c}" stroke="${K}" stroke-width="5"/><ellipse cx="20" cy="6" rx="18" ry="16" fill="${c}"/><ellipse cx="24" cy="20" rx="18" ry="10" fill="${cb}"/>`;
 g+=`<ellipse cx="${52+sn}" cy="6" rx="7" ry="6" fill="${K}"/><path d="M${50+sn},12 l26,-6 M${50+sn},15 l26,5" stroke="${K}" stroke-width="2"/>`;
 if(o.sleep)g+=`<path d="M4,-8 q8,7 16,0" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`;
 else{const bl=((t*.4+(o.ph||0))%3.1)<.08?.15:1;g+=`<ellipse cx="12" cy="-8" rx="9" ry="${9*bl}" fill="${K}"/><circle cx="15" cy="-11" r="${3*bl}" fill="#fff"/>`}
 const ch=o.chew?Math.abs(Math.sin(t*14))*4:0;
 if(o.teeth||o.chew)g+=`<rect x="38" y="${22+ch}" width="10" height="${o.teethL||11}" rx="2" fill="#fff8e0" stroke="${K}" stroke-width="2.5"/>`;
 g+=`<path d="M46,${22+ch} q-6,5 -12,1" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/></g>`;
 const px=o.eat?92:68,py=(o.eat?-126:-100)+br;
 g+=`<path d="M40,${-118+br} Q${px-10},${py+20} ${px},${py}" fill="none" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M40,${-118+br} Q${px-10},${py+20} ${px},${py}" fill="none" stroke="${c}" stroke-width="16" stroke-linecap="round"/>`;
 if(o.hold)g+=`<g transform="translate(${px+8},${py-6})">${o.hold}</g>`;
 g+=`<circle cx="${px+4}" cy="${py+2}" r="9" fill="${cd}" stroke="${K}" stroke-width="3"/>`;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})">${g}</g>`}
// koşan / zıplayan sincap (sağa). o: run, spread, carry, nut, col, flip, tufts, tailUp
function squirrelRun(x,y,s,t,o={}){const c=o.col||SQ,cd=lc(c,'#000000',.28),cb=SQL;const w=o.run?Math.sin(t*14+(o.ph||0)):0;const wv=Math.sin(t*6+(o.ph||0))*10;
 const leg=(lx,a)=>`<g transform="translate(${lx},-36) rotate(${a})"><path d="M0,0 L0,34" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M0,0 L0,34" stroke="${c}" stroke-width="12" stroke-linecap="round"/><ellipse cx="8" cy="36" rx="12" ry="6" fill="${cd}" stroke="${K}" stroke-width="3"/></g>`;
 let g=`<g transform="rotate(${o.tailUp||0} -50 -46)"><path d="M-50,-56 C-110,-66 -150,${-112+wv} -212,${-92+wv} C-246,${-82+wv} -236,${-36+wv} -204,${-42+wv} C-150,-38 -110,-20 -50,-30Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-60,-44 C-120,-50 -160,${-80+wv} -205,${-66+wv}" fill="none" stroke="${cd}" stroke-width="6" opacity=".55" stroke-linecap="round"/></g>`;
 const sa=o.spread?1:0;
 g+=leg(-40,sa?55:w*38)+leg(40,sa?-55:-w*38);
 g+=`<ellipse cx="0" cy="-50" rx="66" ry="30" fill="${c}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="8" cy="-34" rx="42" ry="11" fill="${cb}"/>`;
 g+=leg(-24,sa?45:-w*38)+leg(54,sa?-45:w*38);
 g+=`<g transform="translate(66,-66)"><path d="M-14,-18 L-8,-50 L8,-24Z" fill="${c}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>${o.tufts?`<path d="M-8,-48 l-8,-18 M-8,-48 l2,-20 M-8,-48 l10,-16" stroke="${cd}" stroke-width="5" stroke-linecap="round"/>`:''}<circle r="28" fill="${c}" stroke="${K}" stroke-width="5"/><ellipse cx="24" cy="8" rx="18" ry="14" fill="${c}" stroke="${K}" stroke-width="4"/><ellipse cx="16" cy="4" rx="14" ry="12" fill="${c}"/><ellipse cx="42" cy="4" rx="6" ry="5" fill="${K}"/><ellipse cx="9" cy="-6" rx="7" ry="7" fill="${K}"/><circle cx="11" cy="-8" r="2.4" fill="#fff"/>${o.nut?hazel(40,18,.7):''}${o.carry?`<g transform="translate(34,30)">${pinkBaby(0,0,.32,t,{fur:o.carryFur||0})}</g>`:''}</g>`;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})">${g}</g>`}
// yeni doğan yavru. o: fur(0-1), open(göz açık)
function pinkBaby(x,y,s,t,o={}){const f=o.fur||0;const c=lc('#f4b3b8',SQ,f);const wg=o.still?0:Math.sin(t*4+(o.ph||0))*3;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s}) rotate(${wg})"><path d="M-58,4 q-34,-6 -40,-44" fill="none" stroke="${K}" stroke-width="${lerp(14,30,f)}" stroke-linecap="round"/><path d="M-58,4 q-34,-6 -40,-44" fill="none" stroke="${c}" stroke-width="${lerp(8,22,f)}" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="62" ry="40" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-30,36 l-4,14 M24,36 l4,14" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M-30,36 l-4,14 M24,36 l4,14" stroke="${c}" stroke-width="6" stroke-linecap="round"/><circle cx="54" cy="-16" r="32" fill="${c}" stroke="${K}" stroke-width="5"/><ellipse cx="38" cy="-46" rx="9" ry="7" fill="${c}" stroke="${K}" stroke-width="4"/>${o.open?`<circle cx="62" cy="-22" r="7" fill="${K}"/><circle cx="64" cy="-24" r="2.4" fill="#fff"/>`:`<path d="M56,-20 q8,5 14,0" fill="none" stroke="${K}" stroke-width="3.5" stroke-linecap="round"/>`}<ellipse cx="86" cy="-10" rx="6" ry="5" fill="${lc('#d9788c',K,f)}"/></g>`}
// ---- nesneler ----
function hazel(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-24 C18,-24 22,-4 20,6 C18,20 8,26 0,26 C-8,26 -18,20 -20,6 C-22,-4 -18,-24 0,-24Z" fill="#b9773a" stroke="${K}" stroke-width="4"/><ellipse cx="0" cy="16" rx="13" ry="8" fill="#e0b47a"/><path d="M-4,-12 q-4,10 0,18" stroke="#8a5424" stroke-width="3" fill="none"/></g>`}
function walnut(x,y,s,hole=0){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="34" ry="30" fill="#c9a06a" stroke="${K}" stroke-width="4"/><path d="M0,-30 V30 M-20,-18 q8,10 0,20 q-8,10 2,18 M20,-18 q-8,10 0,20 q8,10 -2,18" fill="none" stroke="#9a7444" stroke-width="3"/>${hole?`<ellipse cx="6" cy="-4" rx="${12*hole}" ry="${10*hole}" fill="#5a3a1c" stroke="${K}" stroke-width="3"/>`:''}</g>`}
function acorn(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-18,-4 C-18,20 -6,32 0,34 C6,32 18,20 18,-4Z" fill="#c48a3a" stroke="${K}" stroke-width="4"/><path d="M-22,-4 Q0,-30 22,-4Z" fill="#7a5230" stroke="${K}" stroke-width="4"/><path d="M0,-18 v-10" stroke="${K}" stroke-width="4"/></g>`}
function cone(x,y,s,st=0){let g=`<rect x="-6" y="-70" width="12" height="140" rx="6" fill="#d8b47a" stroke="${K}" stroke-width="3"/>`;for(let r=0;r<7;r++){if(r/7<st)continue;const yy=-58+r*19,ww=lerp(18,34,Math.sin(Math.PI*(r+.5)/7));g+=`<path d="M${-ww},${yy} Q0,${yy+18} ${ww},${yy} Q0,${yy+28} ${-ww},${yy}Z" fill="#9a6a3c" stroke="${K}" stroke-width="3"/>`}return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function mushroom(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-12,0 L-10,-40 L10,-40 L12,0Z" fill="#f4ecd8" stroke="${K}" stroke-width="4"/><path d="M-42,-36 Q-40,-80 0,-80 Q40,-80 42,-36Z" fill="#b5713a" stroke="${K}" stroke-width="4"/></g>`}
function bud(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,30 L0,0" stroke="#6b4426" stroke-width="5"/><path d="M0,0 C-16,-10 -10,-36 0,-44 C10,-36 16,-10 0,0Z" fill="#9edb6e" stroke="${K}" stroke-width="4"/></g>`}
function seeds(x,y,s){let g='';for(let i=0;i<7;i++)g+=`<ellipse cx="${(i%4)*16-24}" cy="${Math.floor(i/4)*14-6}" rx="7" ry="5" fill="#e8d29a" stroke="${K}" stroke-width="2.5" transform="rotate(${i*40} ${(i%4)*16-24} ${Math.floor(i/4)*14-6})"/>`;return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function apple(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-30 C30,-44 46,-10 34,14 C24,36 8,34 0,28 C-8,34 -24,36 -34,14 C-46,-10 -30,-44 0,-30Z" fill="#e04f5f" stroke="${K}" stroke-width="4"/><path d="M0,-30 q2,-14 8,-20" stroke="${K}" stroke-width="4" fill="none"/><path d="M6,-42 q16,-10 22,2 q-12,6 -22,-2Z" fill="#7cc35a" stroke="${K}" stroke-width="3"/></g>`}
function hawk(x,y,s,t){const f=Math.sin(t*3)*14;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 C-60,${-20-f} -140,${-30-f} -200,${-10-f} C-150,${0-f/2} -80,12 0,14 C80,12 150,${0-f/2} 200,${-10-f} C140,${-30-f} 60,${-20-f} 0,0Z" fill="#6b4a2e" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="0" cy="8" rx="26" ry="54" fill="#8a6440" stroke="${K}" stroke-width="5"/><path d="M-22,56 L0,96 L22,56Z" fill="#6b4a2e" stroke="${K}" stroke-width="4"/><circle cx="0" cy="-40" r="20" fill="#8a6440" stroke="${K}" stroke-width="4"/><path d="M-6,-56 L0,-72 L6,-56Z" fill="#ffd34d" stroke="${K}" stroke-width="3"/></g>`}
function sapling(x,y,s,gr){if(gr<=0)return '';const h=lerp(10,300,gr);let g=`<path d="M0,0 L0,${-h}" stroke="#7a4e2d" stroke-width="${lerp(4,22,gr)}" stroke-linecap="round"/>`;
 if(gr<.5)g+=`<path d="M0,${-h} q-24,-14 -34,0 q14,12 34,0Z M0,${-h} q24,-14 34,0 q-14,12 -34,0Z" fill="#9edb6e" stroke="${K}" stroke-width="3"/>`;else{const r=lerp(30,150,(gr-.5)*2);g+=`<circle cx="0" cy="${-h}" r="${r}" fill="#7cc35a" stroke="${K}" stroke-width="5"/><circle cx="${-r*.5}" cy="${-h+r*.3}" r="${r*.6}" fill="#86c560" stroke="${K}" stroke-width="4"/><circle cx="${r*.5}" cy="${-h+r*.25}" r="${r*.55}" fill="#6fb04f" stroke="${K}" stroke-width="4"/>`}
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function drey(x,y,s,o={}){let g=`<ellipse rx="86" ry="66" fill="#8a5a36" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<16;i++){const a=i*2.4,r=40+(i%3)*14;g+=`<path d="M${Math.cos(a)*r-26},${Math.sin(a)*r*.7} l52,${(i%2?-1:1)*14}" stroke="${i%2?'#5e3b1f':'#b07a48'}" stroke-width="6" stroke-linecap="round"/>`}
 g+=`<path d="M-60,-40 q20,-10 30,6 M40,-50 q18,4 22,22" stroke="#6fa24a" stroke-width="8" stroke-linecap="round" fill="none"/>`;if(o.hole)g+=`<ellipse cx="54" cy="4" rx="22" ry="20" fill="#2b1a0e" stroke="${K}" stroke-width="4"/>`;if(o.inner)g+=o.inner;
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function nestIn(t,o={}){const b=o.bed==null?1:o.bed;let g=`<rect width="1280" height="720" fill="#3b2617"/><ellipse cx="640" cy="380" rx="600" ry="380" fill="#4d3320"/>`;
 for(let i=0;i<34;i++){const a=i*.37,R=560+(i%3)*30;g+=`<path d="M${640+Math.cos(a)*R*.9},${380+Math.sin(a)*R*.55} l${60*Math.cos(a+1.7)},${30*Math.sin(a+1.7)}" stroke="${i%2?'#6b4426':'#8a5a36'}" stroke-width="12" stroke-linecap="round"/>`}
 if(o.light)g+=`<path d="M1080,60 L1180,60 L780,700 L520,700Z" fill="#fff6c8" opacity="${.35*o.light}"/>`;
 if(b>0){g+=`<g opacity="${b}"><ellipse cx="640" cy="720" rx="640" ry="190" fill="#9bb36a" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<26;i++)g+=`<path d="M${30+i*48},${600+(i%3)*18} q20,-18 40,-2" stroke="${i%2?'#d8c27a':'#c7a660'}" stroke-width="6" fill="none" stroke-linecap="round"/>`;g+=`</g>`}
 return g}
function seasonC(se){return se==='autumn'?{sky:'#f8dfb8',far:'#e2b57a',can:['#e8892e','#d9652b','#f2b134'],gr:'#c9a25a'}:se==='winter'?{sky:'#dfe8ef',far:'#eef3f6',can:['#f4f8fa','#e9f0f4','#ffffff'],gr:'#f4f8fa'}:{sky:'#cfeaf5',far:'#a9c7c2',can:['#7cc35a','#6fb04f','#86c560'],gr:'#8cc063'}}
function bigTree(x,y,s,se='spring',o={}){const C=seasonC(se);let g=`<path d="M-70,0 C-60,-300 -64,-700 -50,-1000 L50,-1000 C64,-700 60,-300 70,0Z" fill="#7a4e2d" stroke="${K}" stroke-width="6"/>`;
 g+=`<path d="M40,-560 C200,-600 360,-590 560,-640 L566,-614 C360,-560 200,-570 44,-520Z" fill="#7a4e2d" stroke="${K}" stroke-width="5"/><path d="M-40,-720 C-180,-760 -300,-750 -460,-800 L-466,-776 C-300,-722 -180,-730 -44,-680Z" fill="#7a4e2d" stroke="${K}" stroke-width="5"/>`;
 g+=`<path d="M-20,-200 q16,40 0,80 M22,-420 q-16,40 0,80 M-12,-820 q14,30 0,60" stroke="#5e3b1f" stroke-width="6" fill="none"/>`;
 if(!o.bare)[[-300,-900,170],[0,-1060,220],[300,-920,180],[500,-700,120],[-460,-860,110]].forEach(([cx,cy,r],i)=>g+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.can[i%3]}" stroke="${K}" stroke-width="5"/>`);
 if(se==='winter')g+=`<path d="M60,-592 C200,-628 360,-618 560,-668 L560,-640 C360,-590 200,-600 50,-566Z" fill="#fff" stroke="${K}" stroke-width="3"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function forestBg(t,o={}){const se=o.se||'spring',C=seasonC(se);let g=`<rect x="-1500" y="-1800" width="4300" height="2300" fill="${C.sky}"/>`;
 g+=`<path d="M-1500,470 L-1000,200 L-600,330 L-200,150 L200,320 L600,170 L1000,320 L1400,160 L1900,330 L2800,470Z" fill="${C.far}" stroke="${K}" stroke-width="4" opacity=".8"/>`;
 for(let i=0;i<4;i++)g+=`<ellipse cx="${((i*520+t*14)%3000)-900}" cy="${120+i*40}" rx="200" ry="30" fill="#fff" opacity=".5"/>`;
 g+=`<path d="M-1500,480 Q640,450 2800,480 L2800,1500 L-1500,1500Z" fill="${C.gr}" stroke="${K}" stroke-width="5"/>`;
 if(!o.noTrees)for(let i=0;i<12;i++){const x=-1100+i*300+(i%3)*50;if(o.skip&&Math.abs(x-o.skip)<300)continue;g+=`<rect x="${x-18}" y="${200+(i%2)*20}" width="36" height="${290-(i%2)*20}" fill="#7a4e2d" stroke="${K}" stroke-width="4"/><circle cx="${x}" cy="${190+(i%2)*20}" r="${110+(i%3)*20}" fill="${C.can[i%3]}" stroke="${K}" stroke-width="5"/>`}
 if(o.tree)g+=bigTree(o.tree[0],o.tree[1],o.tree[2]||1,se,{bare:o.bare});
 if(o.inner)g+=o.inner;
 if(se==='autumn')for(let i=0;i<22;i++){const x=((i*173+t*30)%1600)-160,yy=((i*97+t*70*(1+i%3*.3))%820)-60;g+=`<path d="M${x},${yy} q10,-12 20,0 q-10,12 -20,0Z" fill="${C.can[i%3]}" stroke="${K}" stroke-width="2" transform="rotate(${t*90+i*30} ${x+10} ${yy})"/>`}
 if(se==='winter'&&!o.noSnow)for(let i=0;i<50;i++){const x=((i*157+t*30*(1+i%3*.3))%1500)-100,yy=((i*89+t*50*(1+i%4*.2))%800)-40;g+=`<circle cx="${x}" cy="${yy}" r="${2+i%3*1.5}" fill="#fff" stroke="#c9d6df" stroke-width="1"/>`}
 return g}
function branchH(x1,x2,y,w=30){return `<path d="M${x1},${y} L${x2},${y-6}" stroke="${K}" stroke-width="${w+10}" stroke-linecap="round"/><path d="M${x1},${y} L${x2},${y-6}" stroke="#7a4e2d" stroke-width="${w}" stroke-linecap="round"/>`}
function stump(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,0 L-34,-50 L34,-50 L40,0Z" fill="#8a5a36" stroke="${K}" stroke-width="4"/><ellipse cx="0" cy="-50" rx="34" ry="10" fill="#d9b07a" stroke="${K}" stroke-width="4"/></g>`}
function person(x,y,s,c='#5aa5c9'){return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
function scale2(x,y,s,tilt,L,R){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-10" y="-200" width="20" height="200" fill="#9aa1a8" stroke="${K}" stroke-width="4"/><path d="M-60,0 L60,0 L40,-20 L-40,-20Z" fill="#7a8592" stroke="${K}" stroke-width="4"/><g transform="translate(0,-200) rotate(${tilt})"><rect x="-240" y="-8" width="480" height="16" rx="8" fill="#c9cdd2" stroke="${K}" stroke-width="4"/><g transform="translate(-220,0) rotate(${-tilt})"><path d="M-80,60 L80,60 L60,90 L-60,90Z" fill="#c9cdd2" stroke="${K}" stroke-width="4"/><path d="M0,0 L-70,60 M0,0 L70,60" stroke="${K}" stroke-width="3"/>${L}</g><g transform="translate(220,0) rotate(${-tilt})"><path d="M-80,60 L80,60 L60,90 L-60,90Z" fill="#c9cdd2" stroke="${K}" stroke-width="4"/><path d="M0,0 L-70,60 M0,0 L70,60" stroke="${K}" stroke-width="3"/>${R}</g></g></g>`}
function spoon(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="40" y="-10" width="200" height="20" rx="10" fill="#c9cdd2" stroke="${K}" stroke-width="4"/><ellipse cx="0" cy="0" rx="70" ry="40" fill="#dfe3e7" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="-8" rx="54" ry="24" fill="#fff" stroke="${K}" stroke-width="3"/>${[...Array(9)].map((_,i)=>`<rect x="${-40+(i%5)*18}" y="${-22+Math.floor(i/5)*12}" width="10" height="10" fill="#fff" stroke="#c9cdd2" stroke-width="2"/>`).join('')}</g>`}
function germ(x,y,s,t){const r=Math.sin(t*4+x)*8;return `<g transform="translate(${x},${y}) scale(${s}) rotate(${r})"><circle r="26" fill="#a6d36a" stroke="${K}" stroke-width="4"/>${[0,1,2,3,4,5].map(i=>`<path d="M${Math.cos(i)*26},${Math.sin(i)*26} l${Math.cos(i)*14},${Math.sin(i)*14}" stroke="${K}" stroke-width="4"/>`).join('')}<circle cx="-8" cy="-4" r="4" fill="${K}"/><circle cx="8" cy="-4" r="4" fill="${K}"/></g>`}
function bread(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-50,30 L-50,-10 C-70,-20 -60,-50 -30,-48 C-10,-64 10,-64 30,-48 C60,-50 70,-20 50,-10 L50,30Z" fill="#e8b46a" stroke="${K}" stroke-width="5"/><path d="M-40,26 L-40,-4 L40,-4 L40,26Z" fill="#f8e2b0"/></g>`}
function LBL(t){if(t<B(5))return 'GİRİŞ';if(t<B(10))return 'SEVİYE 1';if(t<B(17))return 'SEVİYE 2';if(t<B(24))return 'SEVİYE 3';if(t<B(30))return 'SEVİYE 4';if(t<B(34))return 'SEVİYE 5';if(t<B(42))return 'SEVİYE 6';if(t<B(50))return 'SEVİYE 7';if(t<B(54))return 'SEVİYE 8';if(t<B(58))return 'SEVİYE 9';return 'FİNAL'}

// ================= sahneler =================
function sBirth(t){let g=nestIn(t);
 if(t<ST[2]){g+=`<g transform="translate(0,${-40*(1-pop(t,ST[1],.5))})">${pinkBaby(640,470,2,t)}</g>`;g+=spark(330,250,1,t,ST[1]+.3)+spark(960,230,.8,t,ST[1]+.6)}
 else if(t<ST[3]){g+=pinkBaby(440,480,1.5,t);const sp=pop(t,W(2,'kaşık'),.5);if(sp>0)g+=`<g transform="translate(930,470) scale(${sp})">${spoon(0,0,1)}</g>`;
  g+=card('TÜYSÜZ VE PEMBE',640,110,46,t,W(2,'Tüysüz'),{until:W(2,'ağırlığın')});g+=card('10-15 GRAM',640,110,52,t,W(2,'ağırlığın'));g+=card('BİR KAŞIK ŞEKER!',930,330,36,t,W(2,'kaşık')+.2)}
 else if(t<ST[4]){g+=pinkBaby(560,520,3,t,{still:1});g+=card('GÖZLER KAPALI',380,110,40,t,ST[3]+.1)+card('KULAKLAR KAPALI',900,110,40,t,W(3,'kulakların'));g+=xmark(1100,300,.7,t,W(3,'göremiyor'))}
 else{g+=pinkBaby(470,540,1.2,t,{ph:0})+pinkBaby(720,560,1.15,t,{ph:1,flip:1})+pinkBaby(600,450,1.1,t,{ph:2});g+=card('KARDEŞLER',640,110,50,t,W(4,'kardeşin'));
  if(t>W(4,'mışıl'))g+=[0,1,2].map(i=>{const q=((t*.6+i/3)%1);return `<text x="${800+q*60}" y="${360-q*120}" font-size="${36+i*10}" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${1-q}">Z</text>`}).join('')}
 return g}
function sWhere(t){let g='';
 if(t<ST[6]){const C=[[ST[5]-.3,840,-150,2.2],[ST[5]+1.2,840,-150,2.2],[E(5),640,-200,.62]];g+=cam(C,t,forestBg(t,{tree:[640,480,1],skip:640,inner:drey(840,-150,1,{hole:1})}));g+=card('AĞACIN TEPESİNDE!',640,110,48,t,W(5,'ağacın'))}
 else if(t<ST[7]){g+=bgFlat('#cfeaf5','#bfe0ee',t)+branchH(-40,1320,560,46);const n=Math.floor(lerp(0,18,ph(t,ST[6]+.4,E(6))));let d=`<ellipse rx="190" ry="150" fill="none" stroke="#8a5a36" stroke-width="4" stroke-dasharray="14 12"/>`;
  for(let i=0;i<n;i++){const a=i*2.4,r=60+(i%3)*45;d+=`<path d="M${Math.cos(a)*r-70},${Math.sin(a)*r*.75} l140,${(i%2?-1:1)*30}" stroke="${i%2?'#5e3b1f':'#b07a48'}" stroke-width="16" stroke-linecap="round"/>`}
  g+=`<g transform="translate(640,400)">${d}</g>`;g+=squirrel(1060,560,.9,t,{flip:1,hold:'<path d="M-30,0 l60,-10" stroke="#8a5a36" stroke-width="10" stroke-linecap="round"/>',eat:1});g+=card('DALLARDAN TOP',640,110,50,t,W(6,'dallarla'))}
 else{const b=ph(t,ST[7]+.3,W(7,'Burası'));g+=nestIn(t,{bed:b});const L=[['YOSUN',W(7,'yosun'),300],['KURU OT',W(7,'kuru ot'),640],['KABUK',W(7,'ağaç kabuğuyla'),980]];L.forEach(([s2,tm,x])=>g+=card(s2,x,230,40,t,tm,{until:W(7,'Burası')}));
  if(t>W(7,'Burası'))g+=heart(640,330,1.4,t,W(7,'Burası'))+card('SICACIK BEŞİK',640,110,50,t,W(7,'Burası'))}
 return g}
function sMilk(t){let g='';
 if(t<ST[9]){g+=nestIn(t);g+=`<g transform="translate(640,610) rotate(90)">${''}</g>`;g+=squirrel(520,640,1.4,t,{sleep:0,flip:0,tailA:-20});g+=pinkBaby(740,600,.75,t,{ph:0,flip:1})+pinkBaby(820,640,.7,t,{ph:1,flip:1});g+=heart(660,270,1,t,W(8,'sütünü'))+heart(900,320,.7,t,W(8,'sütünü')+.4);g+=card('ANNE SÜTÜ',640,110,50,t,W(8,'sütünü'));
  const gr=ph(t,W(8,'doydukça'),E(8));if(gr>0)g+=`<g transform="translate(1060,480)"><path d="M0,60 L0,-60 M-20,-36 L0,-60 L20,-36" stroke="#3a7bd5" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${gr}"/></g>`}
 else{const go=ph(t,W(9,'kavrayıp'),E(9));const rx=lerp(0,360,go);const inner=drey(20,-140,.8,{hole:1})+drey(390,-200,.7,{hole:1})+(go<.98?squirrelRun(rx,lerp(-88,-148,(rx+80)/520),.6,t,{run:go>0&&go<1,carry:1}):'');
  g+=cam([[ST[9]-.3,200,-140,1.25],[E(9)+.4,220,-150,1.25]],t,forestBg(t,{tree:[-120,480,1],skip:-120,inner}));g+=card('TEHLİKE!',640,110,48,t,W(9,'tehlike'),{until:W(9,'kavrayıp'),bg:'#ffb3b3'});g+=card('YENİ YUVAYA!',640,110,48,t,W(9,'kavrayıp'))}
 return g}
function sGrowUp(t){let g='';
 if(t<ST[11]){g+=nestIn(t);const f=ph(t,W(10,'Pembe'),E(10));g+=pinkBaby(640,520,2.2,t,{fur:f*.85});g+=card('3 HAFTALIK',1060,130,44,t,ST[10]+.1);g+=card('KIZIL TÜYLER',640,640,44,t,W(10,'kızıl'))}
 else if(t<ST[12]){const l=ph(t,W(11,'İlk kez'),E(11));g+=nestIn(t,{light:l});g+=pinkBaby(640,520,2.2,t,{fur:.85,open:t>W(11,'gözlerini')});g+=card('4 HAFTALIK',1060,130,44,t,ST[11]+.1);g+=card('GÖZLER AÇILDI!',640,110,46,t,W(11,'gözlerini'));if(t>W(11,'gözlerini'))g+=spark(860,300,.8,t,W(11,'gözlerini')+.2)}
 else if(t<ST[13]){g+=bgFlat('#fff3d6','#ffe9b8',t);g+=`<g transform="translate(-420,140)">${squirrel(640,560,2.4,t,{teeth:1,teethL:lerp(4,14,ph(t,ST[12]+.3,W(12,'ön dişlerin')))})}</g>`;g+=ring(640-420+(58+38+4)*2.4,140+560+(-160+22+6)*2.4,t,W(12,'dişler'),'#e04f5f',70);g+=card('MİNİK DİŞLER',900,110,44,t,W(12,'dişler'),{until:W(12,'Bunlar')});g+=card('ÖN DİŞLER',900,110,48,t,W(12,'Bunlar'))}
 else{g+=bgFlat('#fff3d6','#ffe9b8',t);const k=t>W(13,'kemirmen');g+=squirrel(560,640,1.5,t,{eat:k,chew:k,teeth:!k,teethL:12,hold:k?'<g transform="rotate(-30)"><rect x="-8" y="-60" width="16" height="110" rx="6" fill="#b07a48" stroke="#111" stroke-width="4"/></g>':''});
  if(k)for(let i=0;i<5;i++){const q=((t*1.2+i/5)%1);g+=`<rect x="${740+q*120}" y="${380+q*200}" width="10" height="6" fill="#d9b07a" stroke="${K}" stroke-width="2" opacity="${1-q}"/>`}
  if(!k){const up=ph(t,W(13,'Sincapların'),W(13,'O yüzden'));g+=`<g transform="translate(1000,560)"><rect x="-30" y="${-60-200*up}" width="60" height="${60+200*up}" rx="10" fill="#fff8e0" stroke="${K}" stroke-width="5"/><path d="M60,-40 L60,${-80-200*up} M44,${-60-200*up} L60,${-80-200*up} L76,${-60-200*up}" stroke="#3a7bd5" stroke-width="8" fill="none" stroke-linecap="round"/></g>`}
  g+=card('HİÇ DURMADAN UZAR!',640,110,46,t,W(13,'Sincapların'),{until:W(13,'O yüzden')});g+=card('KEMİR KEMİR!',640,110,50,t,W(13,'O yüzden'))}
 return g}
function sOut(t){let g='';
 if(t<ST[15]){g+=bgFlat('#cfeaf5','#bfe0ee',t)+branchH(-40,1320,600,50);const p=ph(t,W(14,'başını'),E(14));g+=drey(560,470,2.4,{hole:1,inner:`<g transform="translate(${lerp(30,64,p)},6)"><circle r="18" fill="${SQ}" stroke="${K}" stroke-width="3" opacity="${p}"/><circle cx="6" cy="-4" r="4" fill="${K}" opacity="${p}"/><ellipse cx="18" cy="2" rx="4" ry="3" fill="${K}" opacity="${p}"/></g>`});g+=card('7 HAFTALIK',1060,130,44,t,ST[14]+.1);g+=card('DIŞARI BAK!',640,110,48,t,W(14,'dışarı'))}
 else if(t<ST[16]){g+=forestBg(t,{});g+=branchH(-40,1320,560,46);const x=lerp(380,820,ph(t,ST[15],E(15)));g+=`<g transform="rotate(${Math.sin(t*9)*5} ${x} 540)">${squirrelRun(x,538,.9,t,{run:Math.sin(t*2)>0})}</g>`;g+=card('İLK ADIMLAR',640,110,48,t,W(15,'ilk adımlarını'));g+=qmark(x+90,300,.7,t,W(15,'korkak'))}
 else{g+=forestBg(t,{});g+=branchH(-40,1320,420,40)+branchH(-40,1320,620,40);const q=(t-ST[16])*.35;
  [0,.5].forEach((o2,i)=>{const p=(q+o2)%1;const up=p<.5;const x=up?lerp(-200,1480,p*2):lerp(1480,-200,(p-.5)*2);g+=squirrelRun(x,up?398:598,.75,t,{run:1,flip:!up,ph:i})});
  g+=card('KOVALAMACA!',640,110,50,t,W(16,'kovalamaca'),{until:W(16,'Bu oyunlar')});g+=card('ANTRENMAN',640,110,50,t,W(16,'Bu oyunlar'))}
 return g}
function jumpScene(t,a,b,o={}){const p=ph(t,a,b);const x=lerp(260,1020,p),y=lerp(300,300,p)-Math.sin(Math.PI*p)*170;return squirrelRun(x,y,.8,t,{spread:p>0&&p<1,rot:lerp(-18,18,p),tailUp:o.tail?-10+Math.sin(t*8)*10:0})}
function trees2(t){return forestBg(t,{noTrees:1})+`<rect x="80" y="-20" width="110" height="760" fill="#7a4e2d" stroke="${K}" stroke-width="6"/><rect x="1090" y="-20" width="110" height="760" fill="#7a4e2d" stroke="${K}" stroke-width="6"/>`+branchH(150,340,310,34)+branchH(940,1130,310,34)}
function sTail(t){let g='';
 if(t<ST[18]){g+=trees2(t);g+=squirrel(300,292,.8,t,{});g+=ruler(360,940,240,t,W(17,'ağaçtan'),'');g+=qmark(640,420,1,t,W(17,'ağaçtan')+.3);g+=card('AĞAÇTAN AĞACA',640,110,48,t,W(17,'ağaçtan'))}
 else if(t<ST[19]){g+=rays('#ffd9a8','#ffcb8a',t);g+=squirrel(560,650,1.6,t,{flick:t>W(18,'kocaman')});g+=ring(560-90*1.6,650-140*1.6,t,W(18,'kocaman'),'#fff',140);g+=big('KUYRUK!',980,230,90,t,W(18,'kuyruğun'),'#ffd34d')}
 else if(t<ST[20]){g+=trees2(t);const a=ST[19]+.2;g+=jumpScene(t,a,E(19),{tail:1});g+=card('DENGE',360,110,44,t,W(19,'denge'))+card('DÜMEN',920,110,44,t,W(19,'dümen'))}
 else if(t<ST[21]){g+=trees2(t);g+=jumpScene(t,W(20,'hop')-.2,W(20,'hop')+1.4);g+=big('HOP!',640,250,90,t,W(20,'hop'),'#ffd34d');if(t>W(20,'Kendi'))g+=ruler(290,1000,660,t,W(20,'Kendi'),'BİRKAÇ METRE')}
 else{g+=forestBg(t,{});const p=ph(t,W(21,'Bacaklarını'),E(21));const y=lerp(180,560,p);g+=`<g transform="translate(640,${y})">${squirrelRun(0,0,1.1,t,{spread:1,tailUp:-20})}</g>`;
  for(let i=0;i<4;i++){const q=((t*1.4+i/4)%1);g+=`<path d="M${560+i*40},${y-60+q*-120}" stroke="#fff" stroke-width="6" opacity="${1-q}"/><path d="M${560+i*50},${y+40-q*160} v-50" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="${(1-q)*.8}"/>`}
  g+=qmark(980,240,.9,t,ST[21]+.1);g+=card('YAVAŞLA, İN!',640,110,48,t,W(21,'Bacaklarını'))}
 return g}
function sDown(t){let g='';
 if(t<ST[23]){g+=bgFlat('#e8f6dd','#d6efc6',t);const r=lerp(0,180,ph(t,W(22,'ters'),W(22,'ters')+1.2));
  g+=`<g transform="translate(640,400)"><rect x="-200" y="-60" width="120" height="140" rx="40" fill="${SQ}" stroke="${K}" stroke-width="6"/><g transform="rotate(${r} -140 70)"><path d="M-170,70 L-110,70 L-60,150 L-200,150 Z" fill="${lc(SQ,'#000000',.28)}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>${[0,1,2,3].map(i=>`<path d="M${-190+i*40},150 l-6,26" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`).join('')}</g><path d="M60,0 A100,100 0 1,1 60,-1" fill="none" stroke="#3a7bd5" stroke-width="10" stroke-dasharray="20 14" opacity="${ph(t,W(22,'ters'),W(22,'ters')+.4)}"/></g>`;
  g+=card('SİHİRLİ BİLEKLER',640,110,48,t,W(22,'sihirli'),{until:W(22,'Arka')});g+=card('BİLEK TERS DÖNER!',640,110,48,t,W(22,'Arka'))}
 else{g+=forestBg(t,{noTrees:1});g+=`<rect x="560" y="-20" width="160" height="760" fill="#7a4e2d" stroke="${K}" stroke-width="6"/><path d="M600,100 q16,40 0,80 M680,400 q-16,40 0,80" stroke="#5e3b1f" stroke-width="6" fill="none"/>`;const y=lerp(60,560,ph(t,ST[23]+.2,E(23)));g+=`<g transform="translate(650,${y}) rotate(90)">${squirrelRun(0,0,1.1,t,{run:1})}</g>`;g+=card('BAŞ AŞAĞI!',980,110,46,t,W(23,'başın'));g+=card('PENÇELER',300,110,40,t,W(23,'pençelerinle'))}
 return g}
function sFood(t){let g='';
 if(t<ST[25]){g+=forestBg(t,{});g+=squirrel(640,640,1.4,t,{sniff:1});g+=card('10 HAFTALIK',1060,130,44,t,ST[24]+.1);g+=card('KENDİ YEMEĞİN',640,110,48,t,W(24,'yemeğini'))}
 else if(t<ST[26]){g+=bgFlat('#e8f6dd','#d6efc6',t);const F=[['KOZALAK','Çam',(x,y)=>cone(x,y,.9,0)],['FINDIK','fındık',(x,y)=>hazel(x,y,1.6)],['CEVİZ','ceviz',(x,y)=>walnut(x,y,1.3)],['PALAMUT','palamut',(x,y)=>acorn(x,y,1.5)],['TOHUM','tohumlar',(x,y)=>seeds(x,y,1.5)],['TOMURCUK','tomurcuklar',(x,y)=>bud(x,y,1.4)],['MANTAR','mantarlar',(x,y)=>mushroom(x,y,1.2)]];
  F.forEach(([n,w2,f],i)=>{const x=i<4?220+i*280:360+(i-4)*280,y=i<4?300:560;const p=pop(t,W(25,w2),.4);if(p<=0)return;g+=`<g transform="translate(${x},${y}) scale(${p})">${f(0,0)}<text y="110" text-anchor="middle" font-size="30" fill="${K}">${n}</text></g>`});g+=card('NELER Mİ?',640,90,40,t,ST[25]+.1,{until:W(25,'Çam')})}
 else if(t<ST[27]){g+=forestBg(t,{});const st=ph(t,W(26,'pullarını'),E(26));g+=squirrel(560,660,1.6,t,{eat:1,chew:1,hold:`<g transform="rotate(-70) translate(0,-20)">${cone(0,0,.9,st)}</g>`});
  if(t>W(26,'pullarını'))for(let i=0;i<6;i++){const q=((t*1.1+i/6)%1);g+=`<path d="M${800+q*160},${300+q*260+Math.sin(i)*30} q10,-8 20,0 q-10,10 -20,0Z" fill="#9a6a3c" stroke="${K}" stroke-width="2" opacity="${1-q}"/>`}
  g+=card('KOZALAK',640,110,48,t,W(26,'kozalağını'),{until:W(26,'tohumları')});g+=card('MİNİK TOHUMLAR',640,110,48,t,W(26,'tohumları'))}
 else{g+=forestBg(t,{});const h=ph(t,W(27,'kemirip'),W(27,'delik')+.5);g+=squirrel(520,660,1.6,t,{eat:1,chew:t>W(27,'kemirip'),hold:walnut(0,-10,.9,h)});g+=big('KITIR!',980,240,80,t,W(27,'kemirip'),'#ffd34d');g+=card('SERT CEVİZ',640,110,48,t,ST[27]+.2,{until:W(27,'kemirip')});if(t>W(27,'afiyetle'))g+=heart(980,420,1,t,W(27,'afiyetle'))}
 return g}
function sAlone(t){let g='';
 if(t<ST[29]){const go=ph(t,W(28,'ayrılıp'),E(28)+.3);g+=forestBg(t,{});g+=squirrelRun(lerp(760,1500,go),640,1,t,{run:go>0})+squirrel(420,650,1.2,t,{headR:10});g+=card('3 AYLIK',1060,130,44,t,ST[28]+.1);g+=card('KENDİ YOLUN',640,110,48,t,W(28,'kendi yolunu'))}
 else{g+=forestBg(t,{});const D=[[230,330],[640,250],[1050,340]];D.forEach(([x,y],i)=>{const p=pop(t,i?W(29,i===1?'birkaç':'Biri'):W(29,'ilk'),.5);if(p>0)g+=`<g transform="translate(${x},${y}) scale(${p})">${drey(0,0,.9,{hole:1})}</g>`+tick(x+70,y-70,.5,t,(i?W(29,i===1?'birkaç':'Biri'):W(29,'ilk'))+.3)});
  g+=squirrel(640,660,1.1,t,{});g+=card('İLK YUVAN',640,110,46,t,W(29,'ilk'),{until:W(29,'Hem de')});g+=card('BİRKAÇ YUVA!',640,110,48,t,W(29,'Hem de'))}
 return g}
function sHawk(t){let g='';
 if(t<ST[31]){g+=forestBg(t,{});g+=branchH(-40,1320,600,46);const sx=lerp(-300,1600,ph(t,ST[30],E(30)));g+=`<ellipse cx="${sx}" cy="610" rx="220" ry="30" fill="#000" opacity=".25"/>`;g+=squirrelRun(640,578,.9,t,{run:t<W(30,'gölge')});
  if(t>W(30,'Tepede'))g+=hawk(lerp(1400,800,ph(t,W(30,'Tepede'),E(30))),220,.9,t);g+=card('BİR GÖLGE!',640,110,48,t,W(30,'gölge'),{until:W(30,'Tepede')});g+=card('YIRTICI KUŞ!',640,110,48,t,W(30,'Tepede'),{bg:'#ffb3b3'})}
 else if(t<ST[32]){g+=forestBg(t,{});g+=branchH(-40,1320,620,46);g+=squirrel(540,600,1.4,t,{flick:1});g+=big('ÇUK ÇUK ÇUK!',940,250,70,t,W(31,'Çuk'),'#fff');g+=card('DİKKAT, TEHLİKE!',640,110,46,t,W(31,'Dikkat'),{bg:'#ffb3b3'})}
 else if(t<ST[33]){g+=forestBg(t,{noTrees:1});const a=(t-ST[32])*2.2;const sx=640+Math.sin(a)*120,front=Math.cos(a)>0;const sq=`<g transform="translate(${sx},400) rotate(90)">${squirrelRun(0,0,.6,t,{run:1})}</g>`;
  g+=(front?'':sq)+`<rect x="540" y="-20" width="200" height="760" fill="#7a4e2d" stroke="${K}" stroke-width="6"/><path d="M580,100 q16,40 0,80 M690,450 q-16,40 0,80" stroke="#5e3b1f" stroke-width="6" fill="none"/>`+(front?sq:'');
  g+=hawk(640-Math.sin(a)*400,170,.6,t);g+=card('AĞACIN ARKASINA!',640,640,44,t,W(32,'arkasına'))}
 else{g+=bgFlat('#fff3d6','#ffe9b8',t);const p=ph(t,W(33,'Böylece'),W(33,'Böylece')+1);{const a0=-Math.PI/2-2.9*p,a1=-Math.PI/2+2.9*p,r=900;if(p>0)g+=`<path d="M640,380 L${640+r*Math.cos(a0+Math.PI/2)},${380+r*Math.sin(a0+Math.PI/2)} A${r},${r} 0 ${p>.55?1:0},1 ${640+r*Math.cos(a1+Math.PI/2)},${380+r*Math.sin(a1+Math.PI/2)}Z" fill="#fff6a0" stroke="#e8b04a" stroke-width="6" stroke-dasharray="20 14" opacity=".8"/>`}
  g+=`<g transform="translate(640,420) scale(2.2) translate(-58,160)">${squirrel(0,0,1,t,{})}</g>`;g+=card('GÖZLER YANLARDA',640,110,46,t,ST[33]+.1,{until:W(33,'Böylece')});g+=card('NEREDEYSE HER YÖNÜ GÖRÜR!',640,110,40,t,W(33,'Böylece'))}
 return g}
function sAutumn(t){let g='';const A={se:'autumn'};
 if(t<ST[35]){g+=forestBg(t,A);g+=squirrel(640,650,1.3,t,{headR:-10});g+=card('6 AYLIK',1060,130,44,t,ST[34]+.1);g+=card('SONBAHAR!',640,110,50,t,W(34,'Sonbahar'))}
 else if(t<ST[36]){g+=forestBg(t,A);g+=squirrelRun(lerp(200,1080,((t-ST[35])*.35)%1),640,.9,t,{run:1,nut:1});g+=clock(1080,260,1,t,ST[35]+.3);g+=card('KIŞA HAZIRLIK!',640,110,48,t,W(35,'kış için'))}
 else if(t<ST[37]){g+=forestBg(t,A);const a1=W(36,'çukur'),a2=W(36,'içine'),a3=W(36,'kapatıyorsun');const dig=ph(t,a1,a2);g+=`<ellipse cx="760" cy="650" rx="${60*dig}" ry="${20*dig}" fill="#5a3a1c" stroke="${K}" stroke-width="4"/>`;
  if(t>a2&&t<a3)g+=hazel(760,640,lerp(.9,.7,ph(t,a2,a3)));if(t>a3)g+=`<ellipse cx="760" cy="646" rx="62" ry="18" fill="#a07a3a" stroke="${K}" stroke-width="4"/>`;
  g+=squirrel(600,660,1.2,t,{headR:20,eat:t<a2,hold:t<a2?hazel(0,0,.8):''});if(t>a1&&t<a2)for(let i=0;i<4;i++){const q=((t*1.6+i/4)%1);g+=`<circle cx="${760+q*90}" cy="${620-Math.sin(q*3)*80}" r="8" fill="#8a6a3a"/>`}
  g+=card('1) BUL',260,110,36,t,ST[36]+.1)+card('2) KAZ',520,110,36,t,a1)+card('3) GÖM',780,110,36,t,a2)+card('4) KAPAT',1040,110,36,t,a3)}
 else if(t<ST[38]){g+=bgFlat('#e8cf9a','#dcc188',t);const n=Math.floor(lerp(0,60,ph(t,ST[37]+.2,E(37))));for(let i=0;i<n;i++){const x=80+((i*137)%1120),y=200+((i*71)%460);g+=`<path d="M${x-12},${y-12} l24,24 M${x+12},${y-12} l-24,24" stroke="#a8461b" stroke-width="7" stroke-linecap="round"/>`}
  g+=squirrel(640,680,1,t,{});g+=card('YÜZLERCE SAKLAMA YERİ!',640,110,44,t,W(37,'onlarca'))}
 else if(t<ST[39]){g+=forestBg(t,A);g+=squirrel(820,660,1.2,t,{flip:1,headR:-6,col:GR,belly:'#f2f2f2'});const fk=t>W(38,'gömüyormuş');if(fk)g+=`<ellipse cx="660" cy="652" rx="50" ry="14" fill="#a07a3a" stroke="${K}" stroke-width="4"/>`;
  g+=squirrel(240,660,.8,t,{headR:10,col:SQ});g+=`<g transform="translate(360,420)">${[0,1,2].map(i=>`<circle cx="${i*30}" cy="${-i*24}" r="${6+i*3}" fill="#fff" stroke="${K}" stroke-width="3"/>`).join('')}</g>`;
  if(t>W(38,'aslında'))g+=`<g transform="translate(1060,330) scale(${pop(t,W(38,'aslında'),.4)})"><circle r="70" fill="#fff" stroke="${K}" stroke-width="5"/>${hazel(0,0,1.4)}</g>`;
  g+=card('GRİ SİNCAP',820,250,38,t,W(38,'Gri'),{until:W(38,'gömüyormuş')});g+=card('SAHTE GÖMME!',640,110,48,t,W(38,'gömüyormuş'));if(t>W(38,'kurnaz'))g+=big('NE KURNAZ!',640,260,64,t,W(38,'kurnaz'),'#ffd34d')}
 else if(t<ST[40]){g+=forestBg(t,A);g+=squirrel(640,660,1.3,t,{headR:Math.sin(t*3)*12});g+=qmark(320,280,1,t,ST[39]+.1)+qmark(960,260,1,t,ST[39]+.4)+qmark(640,190,.8,t,ST[39]+.7);g+=card('NEREDEYDİ?',640,110,50,t,ST[39]+.2)}
 else if(t<ST[41]){g+=forestBg(t,{se:'winter',noSnow:1});g+=`<rect x="0" y="560" width="1280" height="160" fill="#f4f8fa" stroke="${K}" stroke-width="4"/>`;g+=`<g opacity=".5">${hazel(900,650,1.1)}</g>`;g+=squirrel(560,600,1.3,t,{sniff:1,headR:24});
  for(let i=0;i<3;i++){const q=((t*.8+i/3)%1);g+=`<path d="M${lerp(900,700,q)},${lerp(640,450,q)} q15,-15 0,-30 q-15,-15 0,-30" fill="none" stroke="#c99bff" stroke-width="6" opacity="${1-q}"/>`}
  g+=card('GÜÇLÜ HAFIZA',360,110,40,t,W(40,'hafızan'))+card('KESKİN BURUN',920,110,40,t,W(40,'burnun'))}
 else{g+=forestBg(t,A);g+=branchH(-40,1320,420,46);const p=pop(t,W(41,'dalın'),.5);if(p>0)g+=`<g transform="translate(700,404) scale(${p})">${mushroom(0,0,1.3)}</g>`;g+=squirrel(380,400,1,t,{});
  if(t>W(41,'kurutuyorsun'))g+=`<circle cx="1000" cy="180" r="${70+Math.sin(t*3)*4}" fill="#ffd34d" stroke="${K}" stroke-width="5"/>`;g+=card('MANTAR KURUTMA',640,110,46,t,W(41,'Mantar'),{until:W(41,'atıştırmalık')});g+=card('KIŞLIK ATIŞTIRMALIK!',640,110,44,t,W(41,'atıştırmalık'))}
 return g}
function sWinter(t){let g='';const A={se:'winter'};
 if(t<ST[43]){g+=forestBg(t,A);g+=card('KIŞ GELDİ!',640,110,50,t,ST[42]+.2);g+=squirrelRun(lerp(100,900,ph(t,ST[42],E(42)+.3)),640,.8,t,{run:1,tufts:1})}
 else if(t<ST[44]){g+=forestBg(t,A);g+=squirrel(820,660,1.3,t,{tufts:1});g+=`<g transform="translate(300,560)"><ellipse rx="120" ry="70" fill="#c9d6df" stroke="${K}" stroke-width="5"/><text x="-10" y="-90" font-size="50" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke">Zzz</text></g>`;
  g+=card('KIŞ UYKUSU',300,110,40,t,W(43,'kış uykusuna'));if(t>W(43,'yatmıyorsun'))g+=xmark(820,280,.8,t,W(43,'yatmıyorsun'));g+=card('UYANIKSIN!',880,110,44,t,W(43,'uyanıksın'))}
 else if(t<ST[45]){g+=forestBg(t,{se:'winter'});g+=`<g transform="translate(-300,260)">${squirrel(640,560,2.5,t,{tufts:t>W(44,'püskülleri')-.3})}</g>`;g+=ring(-300+(58-14)*2.5+640,260+560+(-160-80)*2.5,t,W(44,'püskülleri'),'#ffd34d',80);g+=card('KULAK PÜSKÜLLERİ',900,110,42,t,W(44,'püskülleri'),{until:W(44,'Kürkün')});g+=card('KALIN KÜRK',900,110,46,t,W(44,'Kürkün'))}
 else if(t<ST[46]){g+=nestIn(t);g+=`<g transform="translate(640,560)">${squirrel(0,0,1.6,t,{sleep:1,tailA:t>W(45,'kuyruğunu')?lerp(0,95,ph(t,W(45,'kuyruğunu'),W(45,'battaniye'))):0,tufts:1})}</g>`;
  g+=[0,1,2].map(i=>{const q=((t*.6+i/3)%1);return `<text x="${820+q*60}" y="${300-q*100}" font-size="${36+i*10}" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${1-q}">Z</text>`}).join('');g+=card('KUYRUK BATTANİYE',640,110,46,t,W(45,'battaniye'))}
 else{g+=forestBg(t,{se:'winter',noSnow:1});g+=`<circle cx="1080" cy="160" r="70" fill="#ffd34d" stroke="${K}" stroke-width="5"/>`;const d=ph(t,W(46,'karı'),W(46,'gömdüğün'));g+=`<ellipse cx="760" cy="660" rx="${70*d}" ry="${22*d}" fill="#8a6a3a" stroke="${K}" stroke-width="4"/>`;if(t>W(46,'gömdüğün'))g+=hazel(760,640,pop(t,W(46,'gömdüğün'),.4));
  g+=squirrel(560,670,1.2,t,{tufts:1,headR:24});if(t>W(46,'gömdüğün'))g+=tick(900,330,.8,t,W(46,'yiyecekleri'));g+=card('BULDUN!',640,110,48,t,W(46,'yiyecekleri'))}
 return g}
function sGarden(t){let g='';
 if(t<ST[48]){g+=bgFlat('#cfeaf5','#bfe0ee',t)+`<rect x="0" y="380" width="1280" height="340" fill="#8a6a3a" stroke="${K}" stroke-width="5"/><rect x="0" y="360" width="1280" height="30" fill="#8cc063" stroke="${K}" stroke-width="4"/>`;[[300,560],[640,600],[980,540]].forEach(([x,y],i)=>g+=hazel(x,y,1)+qmark(x,y-120,.6,t,ST[47]+.2+i*.3));g+=card('UNUTULAN TOHUMLAR?',640,110,44,t,ST[47]+.1)}
 else if(t<ST[49]){g+=bgFlat('#cfeaf5','#bfe0ee',t)+`<rect x="0" y="560" width="1280" height="160" fill="#8cc063" stroke="${K}" stroke-width="5"/>`;const gr=ph(t,W(48,'filizleniyor'),E(48));g+=hazel(640,600,.8);g+=sapling(640,580,1.25,gr);g+=card('FİLİZLENİYOR!',640,110,48,t,W(48,'filizleniyor'),{until:W(48,'yepyeni')});g+=card('YEPYENİ AĞAÇ!',640,110,48,t,W(48,'yepyeni'))}
 else{g+=rays('#bfe8a0','#a8dc88',t);for(let i=0;i<6;i++)g+=sapling(140+i*200,690,.55+(i%2)*.15,pop(t,ST[49]+.2+i*.25,.6)*.9+.05);g+=squirrel(640,690,1,t,{});g+=card('ORMANIN BAHÇIVANI',640,110,48,t,W(49,'bahçıvanı'))}
 return g}
function sAdult(t){let g='';
 if(t<ST[51]){g+=forestBg(t,{});g+=squirrel(640,650,1.5,t,{});g+=card('1 YAŞ',1060,130,48,t,W(50,'bir yaşındasın'));g+=card('BAHAR GELDİ!',640,110,48,t,ST[50]+.1)}
 else if(t<ST[52]){g+=bgFlat('#e8f6dd','#d6efc6',t);g+=`<g transform="translate(160,440) scale(1.5)">${squirrelRun(260,0,1,t,{})}</g>`;g+=ruler(150,780,600,t,W(51,'kırk'),'40 CM');if(t>W(51,'yarısı'))g+=`<rect x="150" y="200" width="${300*pop(t,W(51,'yarısı'),.4)}" height="240" rx="20" fill="#ffd34d" opacity=".35" stroke="#e8892e" stroke-width="5" stroke-dasharray="14 10"/>`;g+=card('YARISI KUYRUK!',900,110,46,t,W(51,'yarısı'))}
 else if(t<ST[53]){g+=bgFlat('#fff3d6','#ffe9b8',t);g+=scale2(640,640,1,0,`<g transform="translate(0,58) scale(.4)">${squirrel(0,0,1,t,{})}</g>`,apple(-36,32,.9)+apple(36,32,.9));g+=card('~300 GRAM',640,110,52,t,W(52,'üç yüz'),{until:W(52,'iki elma')});g+=card('İKİ ELMA KADAR',640,110,48,t,W(52,'iki elma'))}
 else{g+=rays('#ffe08a','#ffd36a',t);g+=`<circle cx="1080" cy="140" r="80" fill="#ffd34d" stroke="${K}" stroke-width="5"/>`;const u=t>W(53,'Çünkü');g+=squirrel(560,680,1.5,t,{umb:u,chew:0});if(u)g+=`<ellipse cx="520" cy="700" rx="220" ry="24" fill="#000" opacity=".15"/>`;
  g+=card('GÖLGE KUYRUK',640,110,50,t,W(53,'gölge kuyruk'));if(u)g+=card('ŞEMSİYE!',980,330,40,t,W(53,'şemsiye'))}
 return g}
function sThreat(t){let g='';
 if(t<ST[55]){g+=forestBg(t,{noTrees:1});const cut=ph(t,W(54,'kesiliyor'),E(54));for(let i=0;i<9;i++){const x=80+i*140;g+=i/9<cut?stump(x,520+(i%2)*30,1):`<rect x="${x-18}" y="${210+(i%2)*30}" width="36" height="${310}" fill="#7a4e2d" stroke="${K}" stroke-width="4"/><circle cx="${x}" cy="${200+(i%2)*30}" r="110" fill="#7cc35a" stroke="${K}" stroke-width="5"/>`}g+=squirrel(1080,660,.9,t,{flip:1});g+=qmark(1080,400,.8,t,W(54,'kesiliyor')+.6);g+=card('TEHLİKE!',640,110,54,t,ST[54]+.2,{bg:'#ffb3b3'})}
 else if(t<ST[56]){g+=forestBg(t,{});g+=squirrel(820,660,1.4,t,{col:GR,belly:'#f2f2f2',flip:1,eat:1,hold:hazel(0,0,.9)});g+=squirrel(300,660,1,t,{});g+=card('GRİ SİNCAP',820,250,38,t,W(55,'gri sincaplar'),{until:W(55,'yiyeceğini')});
  if(t>W(55,'yiyeceğini'))g+=card('YİYECEĞİ ALIYOR',640,110,44,t,W(55,'yiyeceğini'),{until:W(55,'hastalık')});if(t>W(55,'hastalık'))g+=germ(420,300,1,t)+germ(330,380,.7,t)+card('HASTALIK',640,110,48,t,W(55,'hastalık'),{until:W(55,'Bu yüzden')});if(t>W(55,'Bu yüzden'))g+=card('KIZIL SİNCAPLAR AZALDI',640,110,42,t,W(55,'Bu yüzden'),{bg:'#ffb3b3'})}
 else if(t<ST[57]){g+=forestBg(t,{noTrees:1});g+=`<rect x="0" y="560" width="1280" height="160" fill="#5f6670" stroke="${K}" stroke-width="5"/><path d="M0,640 H1280" stroke="#fff" stroke-width="8" stroke-dasharray="50 40"/>`;
  g+=`<rect x="40" y="-20" width="110" height="600" fill="#7a4e2d" stroke="${K}" stroke-width="6"/><rect x="1130" y="-20" width="110" height="600" fill="#7a4e2d" stroke="${K}" stroke-width="6"/>`;const br=ph(t,W(56,'ip köprüler')-.4,W(56,'ip köprüler')+.6);
  if(br>0)g+=`<path d="M150,240 Q640,${300} ${lerp(150,1130,br)},240" fill="none" stroke="#c9a06a" stroke-width="14" stroke-linecap="round"/><path d="M150,200 Q640,260 ${lerp(150,1130,br)},200" fill="none" stroke="#c9a06a" stroke-width="6"/>`;
  const cx=((t*400)%2200)-400;g+=`<g transform="translate(${cx},610)"><rect x="-90" y="-60" width="180" height="60" rx="16" fill="#3a7bd5" stroke="${K}" stroke-width="5"/><rect x="-50" y="-96" width="100" height="40" rx="10" fill="#9fd3ff" stroke="${K}" stroke-width="5"/><circle cx="-50" cy="0" r="18" fill="#333" stroke="${K}" stroke-width="4"/><circle cx="50" cy="0" r="18" fill="#333" stroke="${K}" stroke-width="4"/></g>`;
  if(br>=1)g+=squirrelRun(lerp(180,1100,ph(t,W(56,'ip köprüler')+.6,E(56)+.2)),256,.6,t,{run:1});g+=card('YENİ AĞAÇLAR',640,110,46,t,W(56,'Yeni'),{until:W(56,'ip köprüler')});g+=card('İP KÖPRÜLER!',640,110,48,t,W(56,'ip köprüler'))}
 else{g+=forestBg(t,{});const sep=W(57,'Sincapları');if(t<sep){g+=person(420,690,1.6,'#e04f5f');g+=`<ellipse cx="640" cy="680" rx="70" ry="16" fill="#5a3a1c" stroke="${K}" stroke-width="4"/>`+acorn(640,640,1);g+=sapling(860,690,.7,ph(t,W(57,'ağaç'),sep));g+=card('BİR PALAMUT EK!',640,110,48,t,W(57,'palamut'))}
  else{g+=person(260,690,1.5,'#5aa5c9');g+=squirrel(900,660,1.1,t,{flip:1});g+=bread(620,560,1.2)+xmark(620,560,1,t,W(57,'ekmek'));g+=card('UZAKTAN İZLE',640,110,46,t,sep,{until:W(57,'ekmek')});g+=card('EKMEK VERME!',640,110,48,t,W(57,'ekmek'),{bg:'#ffb3b3'})}}
 return g}
const REC=[[sBirth,()=>ST[2]+1,58,'Pembe'],[sWhere,()=>E(5)-.2,58,'yuvanda'],[sGrowUp,()=>E(13)-.3,58,'dişlerinle'],[sTail,()=>W(20,'hop')+.4,59,'Kuyruğunla'],[sAutumn,()=>W(36,'içine')+.3,59,'gömdün'],[sGarden,()=>E(48)-.2,59,'ağaç diktin']];
function sRecap(t){let g=bgFlat('#ffe9c8','#ffdcae',t);const sc=t<ST[59]-.3?58:59;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const ww=380,hh=ww*9/16,x=(1280-arr.length*410)/2+i*410+15,y=220;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,100,50,t,ST[58]);return g}
function sFinal(t){const C=[[ST[60]-.3,640,330,.7],[E(60),640,380,1.1],[E(61)+1,640,390,1.15]];
 const inner=branchH(-200,1500,560,46)+squirrel(600,538,1.3,t,{eat:1,chew:t>W(60,'kıtır'),hold:hazel(0,0,.8),tufts:0});
 let g=cam(C,t,forestBg(t,{se:'autumn',inner}));g+=card('SEN BİR SİNCAPSIN!',640,110,48,t,W(61,'Çünkü sen'),{bg:'#ffd34d'});return g}

// ================= kurgu =================
const SH=[[0,sBirth],[B(5),sWhere,'fade'],[B(8),sMilk,'fade'],[B(10),sGrowUp,'fade'],[B(14),sOut,'fade'],[B(17),sTail,'push'],[B(22),sDown,'iris'],
 [B(24),sFood,'fade'],[B(28),sAlone,'push'],[B(30),sHawk,'fade'],[B(34),sAutumn,'zoom'],[B(42),sWinter,'fade'],[B(47),sGarden,'iris'],[B(50),sAdult,'fade'],
 [B(54),sThreat,'push'],[B(58),sRecap,'iris'],[B(60),sFinal,'fade']];
