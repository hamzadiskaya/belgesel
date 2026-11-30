function acacia(x,y,s,c='#5f8f3a'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-8,0 L-4,-110 L-40,-170 M-4,-110 L30,-180 M-4,-120 L-2,-190" stroke="${K}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M-8,0 L-4,-110 L-40,-170 M-4,-110 L30,-180 M-4,-120 L-2,-190" stroke="#7a5534" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="-4" cy="-200" rx="150" ry="34" fill="${c}" stroke="${K}" stroke-width="5"/><ellipse cx="-30" cy="-212" rx="70" ry="14" fill="${lc(c,'#ffffff',.2)}"/></g>`}
function tuft(x,y,s,t,c='#8fbf4a'){let d='';for(let i=0;i<5;i++){const a=(i-2)*.32+Math.sin(t*1.6+x*.02+i)*.06;d+=`M0,0 Q${(Math.sin(a)*40).toFixed(1)},-40 ${(Math.sin(a)*70).toFixed(1)},${(-Math.cos(a)*90).toFixed(1)} `}
 return `<g transform="translate(${x},${y}) scale(${s})"><path d="${d}" stroke="${K}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`}
function savanna(t,o={}){const dry=o.dry||0,night=o.night,dawn=o.dawn;let sky=night?'#1d2650':(dawn?'#ffd2a1':lc('#9fdcff','#f3dca5',dry*.6));if(o.grey)sky='#b8c0c8';
 let g=`<rect width="1280" height="720" fill="${sky}"/>`;
 if(night)g+=stars(t,40)+moon(1060,120,46);else if(!o.grey)g+=`<circle cx="${dawn?250:1080}" cy="${dawn?360:110}" r="${dawn?80:56}" fill="${dawn?'#ffb36b':'#fff3a6'}" stroke="${K}" stroke-width="4"/>`;
 if(!night&&!dry)for(let i=0;i<3;i++)g+=`<ellipse cx="${((i*470+t*12)%1700)-200}" cy="${70+i*45}" rx="110" ry="24" fill="#fff" opacity="${o.grey?.5:.8}"/>`;
 const gc=night?'#3d5a3a':lc(lc('#b8d66a','#e2c56f',dry),'#8a9a8a',o.grey?.5:0),hc=night?'#2f4a3a':lc(lc('#8fb85a','#d0ad5c',dry),'#7a8a7a',o.grey?.5:0);
 g+=`<path d="M0,420 C200,380 360,400 520,410 C720,380 900,395 1280,400 V720 H0Z" fill="${hc}"/>`;
 if(o.trees!==0)g+=acacia(180,430,.7,night?'#2c4a2a':lc('#5f8f3a','#8f8a4a',dry))+acacia(1120,425,.55,night?'#2c4a2a':lc('#5f8f3a','#8f8a4a',dry));
 g+=`<path d="M0,440 C300,430 700,450 1280,436 V720 H0Z" fill="${gc}" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<18;i++)g+=`<path d="M${(i*137)%1280},${480+(i*53)%200} l-6,-16 M${(i*137)%1280+8},${480+(i*53)%200} l4,-18" stroke="${lc(gc,'#000000',.25)}" stroke-width="4" stroke-linecap="round"/>`;
 return g}
function lion(x,y,s,t,o={}){const pose=o.pose||'stand';const col=o.col||'#d9a35a',dk=lc(col,'#000000',.2);let w=0;if(pose==='run')w=Math.sin(t*13)*.7;if(pose==='walk')w=Math.sin(t*4)*.3;
 const lg=(lx,a,b)=>`<g transform="translate(${lx},-90) rotate(${(a*57).toFixed(1)})"><rect x="-13" y="-6" width="26" height="${pose==='crouch'?60:96}" rx="12" fill="${b?dk:col}" stroke="${K}" stroke-width="4"/></g>`;
 const cy=pose==='crouch'?-60:-100;
 let g=lg(-70,-w*.6,1)+lg(80,w*.6,1)+`<path d="M-120,${cy} Q-180,${cy-10} -190,${cy-60}" stroke="${K}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-120,${cy} Q-180,${cy-10} -190,${cy-60}" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-190" cy="${cy-66}" r="12" fill="${dk}" stroke="${K}" stroke-width="3"/>`;
 g+=`<ellipse cx="0" cy="${cy}" rx="130" ry="50" fill="${col}" stroke="${K}" stroke-width="${SW}"/>`;
 if(o.hyena)for(let i=0;i<8;i++)g+=`<circle cx="${-90+i*24}" cy="${cy-14+(i%2)*20}" r="8" fill="#6a5434"/>`;
 g+=lg(-50,w,0)+lg(95,-w,0);
 const hx=135,hy=cy-50;
 if(o.mane)g+=`<circle cx="${hx}" cy="${hy}" r="66" fill="#a8652e" stroke="${K}" stroke-width="5"/>`;
 g+=`<circle cx="${hx-14}" cy="${hy-40}" r="15" fill="${col}" stroke="${K}" stroke-width="4"/><circle cx="${hx+26}" cy="${hy-40}" r="15" fill="${col}" stroke="${K}" stroke-width="4"/><ellipse cx="${hx}" cy="${hy}" rx="50" ry="44" fill="${col}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="${hx+30}" cy="${hy+16}" rx="26" ry="18" fill="${lc(col,'#ffffff',.35)}" stroke="${K}" stroke-width="3"/><path d="M${hx+42},${hy+4} l10,0 l-5,7Z" fill="${K}"/><circle cx="${hx+6}" cy="${hy-10}" r="7" fill="${K}"/><circle cx="${hx+30}" cy="${hy-12}" r="7" fill="${K}"/>`;
 if(o.dizzy)g+=`<circle cx="${hx}" cy="${hy-70}" r="30" fill="none" stroke="#ffd34d" stroke-width="6" stroke-dasharray="14 10" transform="rotate(${t*200} ${hx} ${hy-70})"/>`;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
function person(x,y,s,c='#5aa5c9',o={}){const arm=o.wave?`<path d="M30,-160 L70,${-220+Math.sin((o.t||0)*8)*10}" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M30,-160 L70,${-220+Math.sin((o.t||0)*8)*10}" stroke="#f3c9a0" stroke-width="10" stroke-linecap="round"/>`:'';
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})">${arm}<circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="${o.hair||'#5a3a22'}"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/>${o.talk?`<ellipse cx="0" cy="-194" rx="7" ry="${3+Math.abs(Math.sin((o.t||0)*10))*6}" fill="${K}"/>`:`<path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/>`}<rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function car(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-120,-30 L-110,-70 Q-100,-90 -60,-92 L40,-92 Q70,-90 90,-60 L130,-50 Q150,-46 150,-20 L150,-10 L-120,-10Z" fill="#e04f5f" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-90,-62 L-80,-84 L-20,-84 L-20,-62Z M0,-62 L0,-84 L36,-84 Q56,-82 70,-62Z" fill="#cfeaff" stroke="${K}" stroke-width="4"/><circle cx="-70" cy="-8" r="26" fill="#333" stroke="${K}" stroke-width="5"/><circle cx="90" cy="-8" r="26" fill="#333" stroke="${K}" stroke-width="5"/><circle cx="-70" cy="-8" r="9" fill="#bbb"/><circle cx="90" cy="-8" r="9" fill="#bbb"/></g>`}
function speedo(x,y,s,t,a,txt){const p=pop(t,a);if(p<=0)return '';const ang=-120+lerp(0,200,ph(t,a,a+1.2))+Math.sin(t*20)*2;return `<g transform="translate(${x},${y}) scale(${s*p})"><path d="M-110,30 A110,110 0 1 1 110,30" fill="#fffdf6" stroke="${K}" stroke-width="6"/>${[...Array(9)].map((_,i)=>{const r=(-210+i*30)*Math.PI/180;return `<line x1="${Math.cos(r)*84}" y1="${Math.sin(r)*84}" x2="${Math.cos(r)*100}" y2="${Math.sin(r)*100}" stroke="${K}" stroke-width="5"/>`}).join('')}<line x1="0" y1="0" x2="0" y2="-84" stroke="#e04f5f" stroke-width="9" stroke-linecap="round" transform="rotate(${ang})"/><circle r="12" fill="${K}"/><text y="70" text-anchor="middle" font-size="40" fill="${K}">${txt}</text></g>`}
function dust(x,y,s,t,a){if(t<a)return '';let g='';for(let i=0;i<8;i++){const q=((t-a)*.8+i/8)%1;g+=`<circle cx="${x+Math.cos(i*.8)*120*q*s}" cy="${y-60*q*s-Math.abs(Math.sin(i))*30*s}" r="${(20+q*40)*s}" fill="#d9bd7a" opacity="${.6*(1-q)}"/>`}return g}
function zz(x,y,s,t,a){if(t<a)return '';let g='';for(let i=0;i<3;i++){const q=((t-a)*.5+i/3)%1;g+=`<text x="${x+q*60}" y="${y-q*120}" font-size="${(30+q*30)*s}" fill="#fff" stroke="${K}" stroke-width="3" paint-order="stroke" opacity="${1-q}">Z</text>`}return g}
function fence(x1,x2,y){let g=`<path d="M${x1},${y-70} H${x2} M${x1},${y-40} H${x2}" stroke="${K}" stroke-width="8"/><path d="M${x1},${y-70} H${x2} M${x1},${y-40} H${x2}" stroke="#bbb" stroke-width="3" stroke-dasharray="10 6"/>`;for(let x=x1;x<=x2;x+=110)g+=`<rect x="${x-8}" y="${y-100}" width="16" height="100" fill="#8a5a36" stroke="${K}" stroke-width="4"/>`;return g}
function sign(x,y,s,txt,c='#5cb85c'){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-8" y="-150" width="16" height="150" fill="#8a5a36" stroke="${K}" stroke-width="4"/><rect x="-${txt.length*16+30}" y="-220" width="${txt.length*32+60}" height="80" rx="14" fill="${c}" stroke="${K}" stroke-width="5"/><text y="-166" text-anchor="middle" font-size="44" fill="#fff" stroke="${K}" stroke-width="3" paint-order="stroke">${txt}</text></g>`}
function bubble(x,y,s,t,a,txt,until){const p=pop(t,a);if(p<=0||(until&&t>until))return '';const w=txt.length*30+60;return `<g transform="translate(${x},${y}) scale(${s*p})"><path d="M${-w/2},-50 H${w/2} Q${w/2+20},-50 ${w/2+20},-30 V30 Q${w/2+20},50 ${w/2},50 H20 L-10,90 L-6,50 H${-w/2} Q${-w/2-20},50 ${-w/2-20},30 V-30 Q${-w/2-20},-50 ${-w/2},-50Z" fill="#fffdf6" stroke="${K}" stroke-width="5"/><text y="16" text-anchor="middle" font-size="46" fill="${K}">${txt}</text></g>`}
function scaleBal(x,y,s,t,L,R){const tl=Math.sin(t*2)*2;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,0 L0,-260 L40,0Z" fill="#c9a06a" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><g transform="translate(0,-260) rotate(${tl})"><rect x="-360" y="-10" width="720" height="20" rx="10" fill="#8a5a36" stroke="${K}" stroke-width="5"/><g transform="translate(-280,-10)"><rect x="-120" y="-8" width="240" height="16" rx="6" fill="#fffdf6" stroke="${K}" stroke-width="4"/>${L}</g><g transform="translate(280,-10)"><rect x="-120" y="-8" width="240" height="16" rx="6" fill="#fffdf6" stroke="${K}" stroke-width="4"/>${R}</g></g></g>`}
function drop(x,y,s,c){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-90 C30,-40 60,-10 60,30 C60,70 30,90 0,90 C-30,90 -60,70 -60,30 C-60,-10 -30,-40 0,-90Z" fill="${c}" stroke="${K}" stroke-width="6"/><ellipse cx="-24" cy="20" rx="10" ry="22" fill="#fff" opacity=".45"/></g>`}
const BK='#26262b',SV='#e9e8e2',SVD='#b9b8b0';
function badger(x,y,s,t,o={}){const ph0=o.ph||0;const w=o.walk?Math.sin(t*10+ph0):0;const dg=o.dig?Math.sin(t*22+ph0):0;const br=Math.sin(t*3+ph0)*1.5;
 const leg=(lx,a,front)=>`<g transform="translate(${lx},-44) rotate(${a})"><path d="M0,0 L0,40" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="M0,0 L0,40" stroke="${BK}" stroke-width="24" stroke-linecap="round"/>${front?`<path d="M6,44 q14,2 18,12 M2,46 q12,4 14,14 M-4,46 q8,6 8,16" fill="none" stroke="#d8d4c4" stroke-width="5" stroke-linecap="round"/>`:''}</g>`;
 let g='';
 // kuyruk
 g+=`<path d="M-122,-86 Q-170,${-96+Math.sin(t*5+ph0)*6} -186,${-70+Math.sin(t*5+ph0)*6}" fill="none" stroke="${K}" stroke-width="28" stroke-linecap="round"/><path d="M-122,-86 Q-170,${-96+Math.sin(t*5+ph0)*6} -186,${-70+Math.sin(t*5+ph0)*6}" fill="none" stroke="${SVD}" stroke-width="18" stroke-linecap="round"/>`;
 // arka bacaklar (uzak)
 g+=leg(-84,w*26,0)+leg(70,o.dig?-40+dg*40:-w*26,1);
 // gövde
 g+=`<ellipse cx="0" cy="${-78+br}" rx="132" ry="56" fill="${BK}" stroke="${K}" stroke-width="${SW}"/>`;
 // gümüş sırt
 const sp=o.puff?`${[...Array(9)].map((_,i)=>{const xx=-110+i*26;return `L${xx+13},${-150-(i%2)*6+br} L${xx+26},${-136+br}`}).join(' ')}`:'';
 g+=`<path d="M-132,${-84+br} C-126,${-132+br} -40,${-140+br} 40,${-132+br} C90,${-126+br} 120,${-116+br} 134,${-104+br} L120,${-88+br} C60,${-96+br} 0,${-98+br} -60,${-92+br} C-100,${-88+br} -120,${-82+br} -132,${-84+br}Z" fill="${SV}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
 if(o.puff)g+=`<path d="M-110,${-136+br} ${sp}" fill="none" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
 // yakın bacaklar
 g+=leg(-54,-w*26,0)+leg(100,o.dig?-50-dg*45:w*26,1);
 // baş
 const hy=(o.dig?-58:o.sniff?-66:-88)+br,hr=o.dig?28:o.sniff?18:0;const sn=o.sniff?Math.sin(t*16)*3:0;
 let h=`<path d="M-30,-6 C-34,-34 0,-44 30,-38 C56,-34 72,-20 84,-8 C76,4 60,14 30,20 C0,26 -30,18 -30,-6Z" fill="${BK}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 h+=`<path d="M-30,-14 C-24,-42 20,-46 50,-34 C64,-28 72,-22 78,-14 C60,-20 30,-24 -6,-20 C-16,-18 -26,-14 -30,-14Z" fill="${SV}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`;
 h+=o.earClosed?`<path d="M-14,-34 q8,-6 16,0" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<path d="M-18,-30 q4,-18 18,-12" fill="${SVD}" stroke="${K}" stroke-width="4"/>`;
 h+=`<ellipse cx="${86+sn}" cy="-8" rx="9" ry="8" fill="#555" stroke="${K}" stroke-width="3"/>`;
 if(o.ko)h+=`<path d="M30,-14 l12,10 M42,-14 l-12,10" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
 else if(o.sleep)h+=`<path d="M28,-8 q8,6 16,0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
 else{const bl=((t*.4+ph0)%3.1)<.08?.15:1;h+=`<ellipse cx="38" cy="-9" rx="8" ry="${8*bl}" fill="#fff"/><ellipse cx="40" cy="-9" rx="5" ry="${5*bl}" fill="${K}"/><circle cx="42" cy="-11" r="${1.8*bl}" fill="#fff"/>`}
 if(o.snarl){h+=`<path d="M40,14 Q62,26 80,8" fill="#c2414f" stroke="${K}" stroke-width="4"/><path d="M48,15 l4,8 l4,-7 M62,17 l4,7 l4,-8" fill="#fff" stroke="${K}" stroke-width="2"/>`}
 else h+=`<path d="M56,12 q10,4 22,-6" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;
 if(o.carry!=null)h+=`<g transform="translate(70,30) rotate(10)">${pinkCub(0,0,.36,t,{fur:o.carry,still:1})}</g>`;
 if(o.hold)h+=`<g transform="translate(84,18)">${o.hold}</g>`;
 g+=`<g transform="translate(118,${hy}) rotate(${hr})">${h}</g>`;
 let tr=`translate(${x},${y}) scale(${o.flip?-s:s},${s*(o.puff?1.06:1)})`;
 if(o.ko)tr+=` translate(0,-150) rotate(180) translate(0,-30)`;
 const r=(o.rot||0)+(o.shake?Math.sin(t*40)*6:0);
 return `<g transform="${tr} rotate(${r})">${g}</g>`}
function bars(x,y,vals,p,col){let g=`<rect x="${x-30}" y="${y-260}" width="${vals.length*90+40}" height="300" rx="20" fill="#fffdf6" stroke="${K}" stroke-width="5"/>`;vals.forEach((v,i)=>{const q=cl(p*vals.length-i);if(q<=0)return;g+=`<rect x="${x+i*90}" y="${y-v*220*q}" width="60" height="${v*220*q}" fill="${col}" stroke="${K}" stroke-width="4"/>`});return g}
function house(x,y,s,c='#e88a5a'){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-60" y="-90" width="120" height="90" fill="#fffdf6" stroke="${K}" stroke-width="5"/><path d="M-75,-90 L0,-150 L75,-90Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="-15" y="-50" width="30" height="50" fill="#a0582a" stroke="${K}" stroke-width="4"/></g>`}
function cow(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-60 V0 M-30,-60 V0 M40,-60 V0 M70,-60 V0" stroke="${K}" stroke-width="14" stroke-linecap="round"/><ellipse cx="0" cy="-80" rx="100" ry="42" fill="#fff" stroke="${K}" stroke-width="5"/><circle cx="-30" cy="-90" r="16" fill="${K}"/><circle cx="30" cy="-70" r="12" fill="${K}"/><ellipse cx="110" cy="-100" rx="34" ry="26" fill="#fff" stroke="${K}" stroke-width="5"/><circle cx="116" cy="-106" r="4" fill="${K}"/></g>`}
// ================= çita (Acinonyx jubatus) =================
const at=t=>{let i=1;while(i<DUR.length&&t>=ST[i+1]-.3)i++;return i};
const CC='#eab64e',CUBC='#c9a66e';
// çita: orijin ayak altı ortası, baş sağda. o: cub, mantle(0-1), spots(0-1), run, rs(koşu hızı), walk, crouch, lie, closed, chirp, pant, carry, flip, op, ph, spineHl, tailHl, tearHl, pawHl, col, turn(kuyruk yana)
function cheetah(x,y,s,t,o={}){const cub=o.cub;const C=o.col||(cub?CUBC:CC),dk=lc(C,'#000000',.25),lt='#fbf0d6';const p0=o.ph||0;
 const q=o.run?Math.sin(t*(o.rs||13)+p0):0,q2=o.run?Math.sin(t*(o.rs||13)+p0-.6):0,w=o.walk?Math.sin(t*6+p0):0;
 const by=o.lie?92:(o.crouch?42:0);const L=(cub?95:118)+q*20;const cy=(cub?-98:-150)+by;const a=o.run?-q*24:(o.crouch?-6:0);
 const LL=-(cy+12);let g='';
 // kuyruk
 const tw=Math.sin(t*2.5+p0)*10;const te=o.run?[-L-185,cy-20+tw*.5]:(o.lie?[-L-150,cy+40+tw]:[-L-120,cy+70+tw]);
 const tp=o.turn?`M${-L+8},${cy-12} C${-L-60},${cy-40} ${-L-110},${cy-110} ${-L-120},${cy-170+tw}`:`M${-L+8},${cy-12} C${-L-60},${cy-20} ${-L-100},${cy+(o.run?-30:30)} ${te[0]},${te[1]}`;
 const tend=o.turn?[-L-120,cy-170+tw]:te;
 if(o.tailHl)g+=`<path d="${tp}" fill="none" stroke="#fff36b" stroke-width="40" stroke-linecap="round" opacity=".8"/>`;
 g+=`<path d="${tp}" fill="none" stroke="${K}" stroke-width="${cub?20:18}" stroke-linecap="round"/><path d="${tp}" fill="none" stroke="${C}" stroke-width="${cub?11:10}" stroke-linecap="round"/><path d="${tp}" fill="none" stroke="#2a2018" stroke-width="10" stroke-dasharray="9 17" stroke-dashoffset="-60"/><circle cx="${tend[0]}" cy="${tend[1]}" r="${cub?10:9}" fill="#fff" stroke="${K}" stroke-width="3.5"/>`;
 // bacaklar
 const leg=(lx,ang,far,front)=>{const lc2=far?dk:C;const len=o.lie?0:LL;if(o.lie)return '';
  let s2=`<g transform="translate(${lx},${cy+10}) rotate(${ang.toFixed(1)})"><rect x="-11" y="-8" width="22" height="${len+4}" rx="10" fill="${lc2}" stroke="${K}" stroke-width="4"/><ellipse cx="${front?6:4}" cy="${len-2}" rx="16" ry="9" fill="${lc2}" stroke="${K}" stroke-width="3.5"/>`;
  if(!far&&!cub)s2+=`<circle cx="-2" cy="${len*.3}" r="4" fill="#2a2018"/><circle cx="3" cy="${len*.55}" r="3.5" fill="#2a2018"/>`;
  if(o.pawHl&&front&&!far)s2+=`<path d="M14,${len-6} l9,6 M16,${len-1} l9,5 M12,${len+4} l8,5" stroke="${K}" stroke-width="4" stroke-linecap="round"/><circle cx="12" cy="${len}" r="26" fill="none" stroke="#fff36b" stroke-width="5"/>`;
  return s2+'</g>'};
 const fA=o.run?-q*55:w*20,hA=o.run?q*55:-w*20,fA2=o.run?-q2*55:-w*20,hA2=o.run?q2*55:w*20;
 g+=leg(-L+28,hA2,1,0)+leg(L-30,fA2,1,1);
 if(o.lie)g+=`<ellipse cx="${L+58}" cy="-12" rx="50" ry="12" fill="${dk}" stroke="${K}" stroke-width="4"/><ellipse cx="${L+36}" cy="-9" rx="52" ry="13" fill="${C}" stroke="${K}" stroke-width="4"/>`;
 // gövde
 const body=`M${-L},${cy} C${-L},${cy-46-a} ${L},${cy-50-a} ${L+12},${cy-8} C${L+8},${cy+44} ${-L*.2},${cy+30} ${-L},${cy+10}Z`;
 g+=`<path d="${body}" fill="${C}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 g+=`<path d="M${-L*.6},${cy+24} Q${L*.3},${cy+40} ${L-6},${cy+22}" fill="none" stroke="${lt}" stroke-width="12" opacity=".75" stroke-linecap="round"/>`;
 const sp=o.spots==null?1:o.spots;if(sp>0){let d='';for(let i=0;i<34;i++){const px=-L+14+((i*41)%(2*L-20)),py=cy-30-a*.5+((i*23)%52);if((px/(L+6))**2+((py-cy+6+a*.4)/40)**2<.78)d+=`<circle cx="${px}" cy="${py}" r="${cub?5:6.5}"/>`}g+=`<g fill="#2a2018" opacity="${sp}">${d}</g>`}
 if(o.spineHl)g+=`<path d="M${-L+10},${cy-30-a*.8} C${-L*.3},${cy-46-a} ${L*.3},${cy-48-a} ${L-10},${cy-34}" fill="none" stroke="#fff36b" stroke-width="12" stroke-linecap="round" filter="url(#gl)"/>`;
 // pelerin
 const m=o.mantle==null?(cub?1:0):o.mantle;if(m>0){let d=`M${-L+4},${cy-14}`;const n=12;for(let i=0;i<=n;i++){const xx=-L+4+i*(2*L+30)/n;const yy=cy-40-a*(1-Math.abs(i/n-.5)*2)*.9+Math.abs(i/n-.5)*28;d+=` L${(xx-((2*L+30)/n)/2).toFixed(1)},${(yy-(18+(i%2)*10)*m).toFixed(1)} L${xx.toFixed(1)},${yy.toFixed(1)}`}d+=` L${L+26},${cy-14} Q0,${cy-22-a} ${-L+4},${cy-14}Z`;g+=`<path d="${d}" fill="#dcdcd4" stroke="${K}" stroke-width="3.5" stroke-linejoin="round" opacity="${(.35+.65*m).toFixed(2)}"/>`}
 // yakın bacaklar
 g+=leg(-L+46,hA,0,0)+leg(L-12,fA,0,1);
 // boyun ve baş
 const hr=cub?44:34;const hx=L+(o.run?44:30),hy=cy-(o.run?22:(o.lie?44:50))-(cub?6:0);
 g+=`<path d="M${L-40},${cy-30} L${hx-10},${hy-16} L${hx+6},${hy+20} L${L-6},${cy+16}Z" fill="${C}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
 g+=`<circle cx="${hx-16}" cy="${hy-hr*.82}" r="${hr*.3}" fill="${dk}" stroke="${K}" stroke-width="3.5"/><circle cx="${hx+8}" cy="${hy-hr*.9}" r="${hr*.3}" fill="${C}" stroke="${K}" stroke-width="3.5"/><circle cx="${hx+8}" cy="${hy-hr*.9}" r="${hr*.14}" fill="${lt}"/>`;
 g+=`<circle cx="${hx}" cy="${hy}" r="${hr}" fill="${C}" stroke="${K}" stroke-width="${SW}"/>`;
 if(m>0)g+=`<path d="M${hx-hr*.7},${hy-hr*.6} l6,-14 l8,10 l6,-14 l8,10 l6,-12 l6,12" fill="#dcdcd4" stroke="${K}" stroke-width="3" stroke-linejoin="round" opacity="${(.35+.65*m).toFixed(2)}"/>`;
 g+=`<g fill="#2a2018" opacity="${sp}"><circle cx="${hx-14}" cy="${hy-14}" r="3.5"/><circle cx="${hx-4}" cy="${hy-24}" r="3.5"/><circle cx="${hx-22}" cy="${hy+2}" r="3.5"/></g>`;
 g+=`<ellipse cx="${hx+hr*.62}" cy="${hy+hr*.36}" rx="${hr*.52}" ry="${hr*.38}" fill="${lt}" stroke="${K}" stroke-width="3.5"/><path d="M${hx+hr*.98},${hy+hr*.12} l9,0 l-5,8Z" fill="#2a2018" stroke="${K}" stroke-width="2"/>`;
 // gözyaşı çizgisi
 if(o.tearHl)g+=`<path d="M${hx+hr*.42},${hy-hr*.02} Q${hx+hr*.36},${hy+hr*.4} ${hx+hr*.62},${hy+hr*.72}" fill="none" stroke="#fff36b" stroke-width="16" stroke-linecap="round" opacity=".9"/>`;
 g+=`<path d="M${hx+hr*.42},${hy-hr*.02} Q${hx+hr*.36},${hy+hr*.4} ${hx+hr*.62},${hy+hr*.72}" fill="none" stroke="#1a1410" stroke-width="6" stroke-linecap="round"/>`;
 if(o.closed)g+=`<path d="M${hx+hr*.22},${hy-hr*.2} q${hr*.2},${hr*.16} ${hr*.4},0" stroke="${K}" stroke-width="4" fill="none"/>`;
 else{const er=cub?9:7;g+=`<circle cx="${hx+hr*.42}" cy="${hy-hr*.22}" r="${er}" fill="#ffe08a" stroke="${K}" stroke-width="3"/><circle cx="${hx+hr*.46}" cy="${hy-hr*.22}" r="${er*.55}" fill="${K}"/><circle cx="${hx+hr*.42}" cy="${hy-hr*.28}" r="${er*.22}" fill="#fff"/>`}
 if(o.pant||o.chirp){const op=o.chirp?(.4+.6*Math.abs(Math.sin(t*9))):(.7+.3*Math.abs(Math.sin(t*10)));g+=`<ellipse cx="${hx+hr*.7}" cy="${hy+hr*.66}" rx="${hr*.2}" ry="${hr*.22*op}" fill="#7a1f2a" stroke="${K}" stroke-width="3"/>`;if(o.pant)g+=`<ellipse cx="${hx+hr*.74}" cy="${hy+hr*.86}" rx="${hr*.12}" ry="${hr*.18}" fill="#f08aa0" stroke="${K}" stroke-width="2.5"/>`}
 else g+=`<path d="M${hx+hr*.56},${hy+hr*.6} q${hr*.14},${hr*.12} ${hr*.28},0" stroke="${K}" stroke-width="3" fill="none"/>`;
 if(o.carry)g+=`<g transform="translate(${hx+hr*.7},${hy+hr*1.9})">${cheetah(0,0,.32,t,{cub:1,lie:1,closed:1})}</g>`;
 const bob=o.run?-Math.abs(q)*16:(o.walk?-Math.abs(w)*4:0);
 return `<g transform="translate(${x},${(y+bob*s).toFixed(1)}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
const ccub=(x,y,s,t,o={})=>cheetah(x,y,s,t,Object.assign({cub:1},o));
// önden büyük çita yüzü
function face(x,y,s,t,o={}){const C=o.col||CC,lt='#fbf0d6';let g='';
 g+=`<circle cx="-110" cy="-120" r="44" fill="${C}" stroke="${K}" stroke-width="7"/><circle cx="110" cy="-120" r="44" fill="${C}" stroke="${K}" stroke-width="7"/><circle cx="-110" cy="-120" r="20" fill="#3a2a20"/><circle cx="110" cy="-120" r="20" fill="#3a2a20"/>`;
 g+=`<ellipse cx="0" cy="0" rx="170" ry="160" fill="${C}" stroke="${K}" stroke-width="8"/>`;
 for(let i=0;i<14;i++)g+=`<circle cx="${-80+(i*37)%160}" cy="${-120+(i*29)%60}" r="7" fill="#2a2018"/>`;
 g+=`<ellipse cx="0" cy="80" rx="96" ry="70" fill="${lt}" stroke="${K}" stroke-width="6"/>`;
 const bl=o.blink&&Math.sin(t*2)>.95;
 [-1,1].forEach(sg=>{if(o.tearHl)g+=`<path d="M${sg*40},-10 Q${sg*48},50 ${sg*70},100" fill="none" stroke="#fff36b" stroke-width="34" stroke-linecap="round" opacity=".85"/>`;
  g+=`<path d="M${sg*40},-10 Q${sg*48},50 ${sg*70},100" fill="none" stroke="#1a1410" stroke-width="14" stroke-linecap="round"/>`;
  g+=bl?`<path d="M${sg*62-24},-34 q24,14 48,0" stroke="${K}" stroke-width="7" fill="none"/>`:`<ellipse cx="${sg*62}" cy="-36" rx="28" ry="${o.squint?12:24}" fill="#ffe08a" stroke="${K}" stroke-width="6"/><circle cx="${sg*62}" cy="-36" r="${o.squint?8:12}" fill="${K}"/><circle cx="${sg*62-6}" cy="-44" r="5" fill="#fff"/>`});
 g+=`<path d="M-26,40 L26,40 L0,66Z" fill="#2a2018" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M0,66 V86 M0,86 Q-24,110 -44,96 M0,86 Q24,110 44,96" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`;
 if(o.chirp){const op=.4+.6*Math.abs(Math.sin(t*9));g+=`<ellipse cx="0" cy="106" rx="22" ry="${20*op}" fill="#7a1f2a" stroke="${K}" stroke-width="5"/>`}
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function gazelle(x,y,s,t,o={}){const imp=o.impala,baby=o.baby;const C=imp?'#c9783e':'#d39a5a',dk=lc(C,'#000000',.2);const p0=o.ph||0;
 const q=o.run?Math.sin(t*12+p0):0,w=o.walk?Math.sin(t*5+p0):0;const cy=baby?-96:-140,L=baby?62:(imp?100:88);const LL=-(cy+10);
 const leg=(lx,ang,far)=>`<g transform="translate(${lx},${cy+8}) rotate(${ang.toFixed(1)})"><rect x="-6" y="-6" width="12" height="${LL+2}" rx="5" fill="${far?dk:C}" stroke="${K}" stroke-width="3.5"/><rect x="-6" y="${LL-8}" width="12" height="10" rx="3" fill="#2a2018"/></g>`;
 const fa=o.run?-q*45:w*18,ha=o.run?q*45:-w*18;
 let g=leg(-L+20,ha*.7,1)+leg(L-20,fa*.7,1);
 g+=`<path d="M${-L-6},${cy-14} q-14,${-4+Math.sin(t*8)*6} -18,10" stroke="${K}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M${-L-6},${cy-14} q-14,${-4+Math.sin(t*8)*6} -18,10" stroke="#2a2018" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 g+=`<ellipse cx="0" cy="${cy}" rx="${L}" ry="${baby?30:38}" fill="${C}" stroke="${K}" stroke-width="${SW}"/><path d="M${-L+14},${cy+16} Q0,${cy+(baby?34:44)} ${L-14},${cy+16}" fill="#fff" stroke="none"/>`;
 if(!imp&&!baby)g+=`<path d="M${-L+18},${cy+8} Q0,${cy+18} ${L-18},${cy+8}" stroke="#2a2018" stroke-width="9" fill="none" stroke-linecap="round"/>`;
 g+=leg(-L+34,ha,0)+leg(L-30,fa,0);
 const hx=L+(o.graze?20:24),hy=o.graze?cy+40:cy-(baby?44:62);
 g+=`<path d="M${L-30},${cy-20} L${hx-10},${hy-6} L${hx+6},${hy+14} L${L-8},${cy+10}Z" fill="${C}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
 if(!baby)g+=imp?`<path d="M${hx-6},${hy-18} C${hx-30},${hy-50} ${hx-4},${hy-70} ${hx-20},${hy-96} M${hx+4},${hy-18} C${hx-14},${hy-52} ${hx+14},${hy-70} ${hx},${hy-96}" fill="none" stroke="#3a2a20" stroke-width="7" stroke-linecap="round"/>`:`<path d="M${hx-4},${hy-18} C${hx-14},${hy-50} ${hx-12},${hy-60} ${hx-2},${hy-76} M${hx+6},${hy-18} C${hx-2},${hy-50} ${hx},${hy-60} ${hx+10},${hy-74}" fill="none" stroke="#3a2a20" stroke-width="6" stroke-linecap="round"/>`;
 g+=`<path d="M${hx-14},${hy-16} l-10,-16 l16,6Z" fill="${C}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="${hx+8}" cy="${hy}" rx="${baby?28:26}" ry="${baby?18:16}" fill="${C}" stroke="${K}" stroke-width="4"/><circle cx="${hx+10}" cy="${hy-5}" r="${baby?5:4}" fill="${K}"/><circle cx="${hx+30}" cy="${hy+4}" r="3" fill="${K}"/>`;
 const bob=o.run?-Math.abs(q)*14:0;
 return `<g transform="translate(${x},${(y+bob*s).toFixed(1)}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
function hyena(x,y,s,t,o={}){return lion(x,y,s,t,Object.assign({hyena:1,col:'#b59a6a'},o))}
function grassFront(t,n=40,y=720,h=1,c='#d8b050'){let g='';for(let i=0;i<n;i++){const x=(i*37)%1300-10,hh=(120+(i*53)%100)*h;const d=`M${x},${y} Q${x+Math.sin(t+i)*8},${y-hh*.6} ${x+12+Math.sin(t*1.5+i)*14},${y-hh}`;g+=`<path d="${d}" fill="none" stroke="#9a7a2a" stroke-width="9" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`}return g}
function sav(t,o={}){return savanna(t,Object.assign({dry:.75},o))}
function speedLines(t,n=9,y0=230,c='#fff'){let g='';for(let i=0;i<n;i++){const q=((t*2.2+i/n)%1);g+=`<path d="M${1400-q*1700},${y0+i*44} h${180+(i%3)*60}" stroke="${c}" stroke-width="7" opacity=".7" stroke-linecap="round"/>`}return g}
function apple(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-70 C-30,-96 -78,-74 -72,-24 C-66,24 -26,40 0,26 C26,40 66,24 72,-24 C78,-74 30,-96 0,-70Z" fill="#e04f5f" stroke="${K}" stroke-width="5"/><path d="M0,-70 q4,-22 14,-30" stroke="#6a4420" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M8,-88 q24,-20 40,-4 q-20,12 -40,4Z" fill="#5cb85c" stroke="${K}" stroke-width="3"/><ellipse cx="-38" cy="-40" rx="10" ry="16" fill="#fff" opacity=".5"/></g>`}
function mound(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-160,0 C-120,-40 -70,-150 -10,-160 C50,-150 110,-50 160,0Z" fill="#b97a4a" stroke="${K}" stroke-width="5"/><path d="M-60,-90 q20,-10 30,6 M40,-60 q14,-8 24,8" stroke="#8a5a36" stroke-width="5" fill="none"/></g>`}
function meat(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-20 C-70,-60 20,-70 50,-40 C70,-20 50,20 10,20 C-30,24 -54,10 -60,-20Z" fill="#c0504d" stroke="${K}" stroke-width="5"/><path d="M40,-30 L80,-50" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M40,-30 L80,-50" stroke="#fffdf6" stroke-width="9" stroke-linecap="round"/><circle cx="84" cy="-56" r="10" fill="#fffdf6" stroke="${K}" stroke-width="4"/><circle cx="88" cy="-44" r="10" fill="#fffdf6" stroke="${K}" stroke-width="4"/></g>`}
function shoe(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-120,0 L-120,-60 Q-110,-90 -70,-90 L-20,-90 Q0,-60 40,-50 L100,-40 Q130,-34 130,-10 L130,0Z" fill="#3a7bd5" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-60,-86 l20,30 M-36,-86 l20,30" stroke="#fff" stroke-width="6"/><rect x="-124" y="-4" width="258" height="14" rx="6" fill="#fffdf6" stroke="${K}" stroke-width="4"/>${[...Array(7)].map((_,i)=>`<path d="M${-100+i*34},10 l6,22 l6,-22" fill="#bbb" stroke="${K}" stroke-width="3"/>`).join('')}</g>`}
function bigPaw(x,y,s,t){let g=`<ellipse cx="0" cy="0" rx="150" ry="120" fill="${CC}" stroke="${K}" stroke-width="8"/>`;for(let i=0;i<10;i++)g+=`<circle cx="${-90+(i*47)%180}" cy="${-70+(i*31)%60}" r="10" fill="#2a2018"/>`;
 g+=`<ellipse cx="0" cy="54" rx="56" ry="40" fill="#3a2a20" stroke="${K}" stroke-width="5"/>`;[-90,-34,34,90].forEach((px,i)=>{const py=i%3?84:64;g+=`<ellipse cx="${px}" cy="${py}" rx="26" ry="24" fill="#3a2a20" stroke="${K}" stroke-width="5"/><path d="M${px-8},${py+18} L${px},${py+58} L${px+10},${py+18}Z" fill="#f4efe4" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`});
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function thermo(x,y,s,p){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-22" y="-200" width="44" height="220" rx="22" fill="#fffdf6" stroke="${K}" stroke-width="6"/><circle cx="0" cy="40" r="44" fill="#e04f5f" stroke="${K}" stroke-width="6"/><rect x="-10" y="${10-180*p}" width="20" height="${180*p+20}" rx="10" fill="#e04f5f"/></g>`}
function heartLung(x,y,s,t){const b=1+.06*Math.sin(t*10);return `<g transform="translate(${x},${y}) scale(${s})"><g transform="scale(${b})"><path d="M-90,-60 C-130,-60 -140,40 -100,70 C-70,90 -40,60 -40,10 L-40,-50 Q-50,-64 -90,-60Z M90,-60 C130,-60 140,40 100,70 C70,90 40,60 40,10 L40,-50 Q50,-64 90,-60Z" fill="#f2a0b0" stroke="${K}" stroke-width="6"/></g><g transform="translate(0,30) scale(${1+.12*Math.abs(Math.sin(t*8))})"><path d="M0,30 C-50,0 -40,-40 -14,-36 C-4,-34 0,-26 0,-20 C0,-26 4,-34 14,-36 C40,-40 50,0 0,30Z" fill="#e04f5f" stroke="${K}" stroke-width="5"/></g></g>`}
function wmap(t){let g=`<rect width="1280" height="720" fill="#bfe3f5"/>`;
 g+=`<path d="M330,250 C380,220 470,230 520,250 C560,270 600,300 600,350 C600,400 560,430 540,480 C520,540 490,610 450,630 C420,640 400,600 390,550 C380,500 340,470 300,440 C260,410 250,330 280,290 C295,270 310,258 330,250Z" fill="#e8c26a" stroke="${K}" stroke-width="6"/>`;
 g+=`<path d="M560,240 C600,180 700,120 820,110 C940,100 1060,140 1120,200 C1150,240 1100,280 1040,300 C980,320 940,380 880,390 C840,396 800,360 760,350 C720,340 690,310 650,300 C610,290 570,280 560,240Z" fill="#e8c26a" stroke="${K}" stroke-width="6"/>`;
 g+=`<path d="M200,180 C240,150 330,140 380,170 C400,190 360,220 320,230 C280,236 220,220 200,180Z" fill="#e8c26a" stroke="${K}" stroke-width="6"/>`;
 return g}
const OLD=[[330,300],[380,280],[440,270],[500,290],[540,330],[560,380],[520,430],[480,470],[460,520],[440,570],[400,500],[340,420],[300,350],[420,350],[470,400],[600,280],[640,260],[690,290],[740,320],[790,340],[720,260]],NOW=[[480,470],[460,520],[500,430],[440,570],[530,380]];
function LBL(t){const L=[[2,'GİRİŞ'],[11,'SEVİYE 1'],[14,'SEVİYE 2'],[19,'SEVİYE 3'],[23,'SEVİYE 4'],[29,'SEVİYE 5'],[36,'SEVİYE 6'],[42,'SEVİYE 7'],[46,'SEVİYE 8'],[50,'SEVİYE 9'],[54,'SEVİYE 10'],[60,'SON']];for(const [n,l] of L)if(t<B(n))return l;return 'FİNAL'}
// ================= sahneler =================
function sIntro(t){let g=sav(t);g+=cheetah(420,600,.95,t,{lie:1});g+=ccub(800,610,.8,t,{});g+=big('ÇİTA',640,150,110,t,W(1,'çita'),'#ffd34d');return g}
function sNest(t){const n=at(t);let g='';
 if(n===2){g+=sav(t);g+=cheetah(640,600,.8,t,{lie:1});g+=ccub(820,630,.45,t,{lie:1,closed:1});g+=grassFront(t,48,720,1.1);g+=card('AFRİKA SAVANI',640,110,46,t,W(2,'Afrika'),{until:W(2,'gizli')-.35});if(t>W(2,'gizli'))g+=card('OTLARDA GİZLİ BİR YUVA',640,110,44,t,W(2,'gizli'))}
 else if(n===3){g+=sav(t,{trees:0});g+=cheetah(560,620,1,t,{lie:1});for(let i=0;i<4;i++)g+=ccub(560+i*120,650,.38,t,{lie:1,closed:1,ph:i});g+=card('YAKLAŞIK 3 AY',640,110,48,t,W(3,'üç ay'),{until:W(3,'kardeş')-.3-.35});g+=heart(1080,330,.9,t,W(3,'kardeş'));if(t>W(3,'kardeş')-.3)g+=card('4 KARDEŞ',640,110,50,t,W(3,'kardeş')-.3,{bg:'#ffd34d'})}
 else if(n===4){g+=bgFlat('#fff3dc','#ffe9c4',t);g+=scaleBal(640,620,1,t,`<g transform="translate(0,-8)">${ccub(0,0,.42,t,{lie:1,closed:1})}</g>`,apple(0,-34,.75));g+=card('GÖZLER KAPALI',640,110,46,t,ST[4]+.2,{until:W(4,'elma')-.35-.2});if(t>W(4,'elma')-.2)g+=card('BİR ELMA KADAR HAFİF!',640,110,46,t,W(4,'elma'),{bg:'#ffd34d'})}
 else if(n===5){g+=sav(t,{trees:0});const op=t>W(5,'açıyor');g+=ccub(600,600,1.5,t,{lie:1,closed:!op});for(let i=0;i<5;i++)g+=spark(380+i*130,250+(i%2)*60,.8,t,W(5,'açıyor')+i*.12);g+=card('GÖZLER AÇILDI!',640,110,48,t,W(5,'açıyor'),{bg:'#ffd34d'})}
 else if(n===6){g+=sav(t,{trees:0});g+=ccub(600,620,1.7,t,{});g+=ring(560,330,t,W(6,'gri'),'#fff',90);g+=card('GRİ PELERİN',640,110,50,t,W(6,'pelerin'),{bg:'#e6e6e0'})}
 else if(n===7){g+=sav(t,{trees:0});g+=ccub(360,600,1.1,t,{});g+=badger(930,600,1.05,t,{});g+=qmark(640,380,1,t,W(7,'benzet'));g+=card('BAL PORSUĞUNA BENZİYOR MU?',640,110,40,t,W(7,'porsuğu'));if(t>W(7,'bulaşmak'))g+=card('KİMSE BULAŞMAZ!',640,210,38,t,W(7,'bulaşmak'),{bg:'#ffd34d'})}
 else if(n===8){g+=sav(t);g+=cheetah(lerp(760,1300,ph(t,ST[8],E(8))),470,.5,t,{walk:1});g+=ccub(380,650,.5,t,{lie:1})+ccub(560,660,.45,t,{lie:1,ph:1})+ccub(740,655,.45,t,{lie:1,ph:2});g+=grassFront(t,50,720,.9);g+=card('SESSİZCE BEKLE',640,110,46,t,W(8,'sessizce'))}
 else if(n===9){g+=sav(t);g+=lion(900,560,.55,t,{pose:'walk',flip:1})+hyena(1120,580,.5,t,{pose:'walk',flip:1});g+=ccub(300,660,.45,t,{lie:1,closed:1})+ccub(460,665,.42,t,{lie:1,closed:1,ph:1});g+=grassFront(t,30,720,.8);g+=card('SAVAN TEHLİKELİ!',640,110,46,t,W(9,'tehlikeli'),{bg:'#ffb3b3'})}
 else{g+=sav(t);g+=cheetah(lerp(300,820,ph(t,ST[10],E(10))),600,.85,t,{walk:1,carry:1});g+=grassFront(t,24,720,.6);g+=card('AĞZIYLA TEK TEK TAŞIR',640,110,44,t,W(10,'ağzıyla'),{until:W(10,'yeni')-.35});if(t>W(10,'yeni'))g+=card('YENİ SAKLANMA YERİ',640,110,44,t,W(10,'yeni'),{bg:'#bff0d8'})}
 return g}
function sMilk(t){const n=at(t);let g=sav(t);
 if(n===11){const p=ph(t,ST[11],E(11));g+=cheetah(lerp(400,900,p),600,.8,t,{walk:1});g+=ccub(lerp(140,640,p),620,.55,t,{walk:1,ph:1});g+=card('1,5 AYLIK',640,110,48,t,ST[11]+.1,{until:W(11,'peşinden')-.35});if(t>W(11,'peşinden'))g+=card('ANNENİN PEŞİNDEN',640,110,46,t,W(11,'peşinden'))}
 else if(n===12){g+=cheetah(380,600,.8,t,{lie:1});g+=meat(770,610,.9);g+=ccub(1000,630,.7,t,{flip:1});g+=card('İLK ET!',640,110,52,t,W(12,'et'),{bg:'#ffd34d'})}
 else{g+=cheetah(380,600,1,t,{chirp:1});g+=ccub(980,620,.75,t,{flip:1,chirp:t>W(13,'Sen de')});g+=bubble(560,270,.8,t,W(13,'cıvıld'),'CIVIL CIVIL!');
  g+=card('KÜKREMEZ!',640,110,48,t,ST[13]+.2,{until:W(13,'Sen de')-.35});if(t>W(13,'Sen de')&&t<W(13,'mırla'))g+=card('SEN DE CIVILDARSIN',640,110,44,t,W(13,'Sen de'));if(t>W(13,'mırla')){g+=card('VE MIRLARSIN',640,110,46,t,W(13,'mırla'),{bg:'#ffd34d'});g+=heart(1040,330,.9,t,W(13,'mırla'))}}
 return g}
function sSpots(t){const n=at(t);let g='';
 if(n===14){g+=sav(t,{trees:0});g+=ccub(600,620,1.5,t,{mantle:1-ph(t,ST[14]+.5,E(14))*.6});g+=card('3 AYLIK',640,110,48,t,ST[14]+.1,{until:W(14,'pelerin')-.35});if(t>W(14,'pelerin'))g+=card('PELERİN KISALIYOR',640,110,46,t,W(14,'pelerin'))}
 else if(n===15){g+=sav(t,{trees:0});const p=ph(t,ST[15],E(15));g+=cheetah(600,620,1.3,t,{cub:1,mantle:.4-.25*p,col:lc(CUBC,CC,p),spots:.5+.5*p});g+=card('YUVARLAK SİYAH BENEKLER',640,110,44,t,W(15,'benek'))}
 else if(n===16){g+=sav(t);g+=cheetah(640,640,1,t,{crouch:1,mantle:.15});g+=grassFront(t,60,720,1.2);g+=card('NEREDEYSE GÖRÜNMEZ!',640,110,46,t,W(16,'görünmez'),{bg:'#ffd34d'})}
 else if(n===17){g+=bgFlat('#ffe9b0','#ffdf96',t);g+=face(640,430,1.4,t,{tearHl:t>W(17,'çizgi'),blink:1});g+=card('GÖZYAŞI ÇİZGİLERİ',640,90,46,t,W(17,'çizgi'))}
 else{g+=rays('#ffe08a','#fff0b8',t,1120,90);g+=`<circle cx="1120" cy="90" r="70" fill="#fff3a6" stroke="${K}" stroke-width="5"/>`;g+=face(560,440,1.2,t,{tearHl:1});g+=gazelle(1110,600,.5,t,{flip:1,graze:1});g+=card('PARLAMAYI AZALTABİLİR',560,90,42,t,W(18,'kamaştır'))}
 return g}
function sPlay(t){const n=at(t);let g=sav(t);
 if(n===19){const j=Math.abs(Math.sin(t*3));g+=ccub(lerp(400,520,j),620-j*80,.75,t,{run:1,mantle:.2});g+=ccub(lerp(880,760,j),620,.75,t,{flip:1,run:1,ph:1,mantle:.2});g+=card('6 AYLIK: OYUN ZAMANI!',640,110,46,t,ST[19]+.1)}
 else if(n===20){const pj=W(20,'atlayıp');const j=t>pj?Math.sin(cl((t-pj)/.8)*Math.PI):0;g+=ccub(lerp(300,600,ph(t,ST[20],pj))+(t>pj?lerp(0,200,cl((t-pj)/.8)):0),640-j*160,.7,t,{crouch:t<pj,walk:t<pj,run:t>pj,mantle:.2});g+=ccub(940,640,.7,t,{flip:1,mantle:.2});g+=grassFront(t,20,720,.5);
  g+=card('GİZLİCE YAKLAŞ, ATLA!',640,110,44,t,ST[20]+.2,{until:W(20,'oyun değil')-.35});if(t>W(20,'oyun değil'))g+=card('AVCILIK DERSİ!',640,110,48,t,W(20,'oyun değil'),{bg:'#ffd34d'})}
 else if(n===21){g+=cheetah(380,600,.9,t,{walk:t<W(21,'bırakıyor')});g+=gazelle(lerp(540,760,ph(t,W(21,'bırakıyor'),E(21))),620,.6,t,{baby:1,walk:t>W(21,'bırakıyor')});g+=ccub(1080,640,.55,t,{flip:1,mantle:.2,crouch:1});g+=card('ANNE DERS VERİYOR',640,110,46,t,W(21,'öğretmek'))}
 else{const p=(t-ST[22])*.25;g+=gazelle(640+Math.sin(p*3)*360,630,.6,t,{baby:1,run:1,flip:Math.cos(p*3)<0});g+=ccub(640+Math.sin(p*3-.7)*360,640,.6,t,{run:1,flip:Math.cos(p*3-.7)<0,mantle:.2});g+=ccub(640+Math.sin(p*3-1.2)*320,660,.55,t,{run:1,flip:Math.cos(p*3-1.2)<0,mantle:.2,ph:1});
  g+=card('ÇOĞU ZAMAN KAÇIRIRSIN',640,110,44,t,W(22,'kaçırıyor'),{until:W(22,'her seferinde')-.35});if(t>W(22,'her seferinde'))g+=card('HER SEFERİNDE DAHA İYİ!',640,110,44,t,W(22,'her seferinde'),{bg:'#bff0d8'})}
 return g}
function sHunt(t){const n=at(t);let g='';
 if(n===23){g+=sav(t);g+=cheetah(600,640,1.25,t,{mantle:0});g+=card('1 YAŞINDA',640,110,48,t,ST[23]+.1,{until:W(23,'Bacak')-.35});if(t>W(23,'Bacak'))g+=card('UPUZUN BACAKLAR, İNCE VÜCUT',640,110,40,t,W(23,'Bacak'))}
 else if(n===24){g+=sav(t);g+=mound(640,640,1.6);g+=cheetah(640,390,.75,t,{});g+=cheetah(250,640,.6,t,{lie:1});g+=card('TEPEDEN ETRAFI İZLE',640,110,46,t,W(24,'tepeciğin'))}
 else if(n===25){g+=sav(t);for(let i=0;i<4;i++)g+=gazelle(880+i*110,500+(i%2)*20,.38,t,{flip:1,graze:i%2,ph:i});g+=cheetah(lerp(220,520,ph(t,ST[25],E(25))),660,.75,t,{crouch:1,walk:1});g+=grassFront(t,36,720,.7);g+=card('CEYLAN SÜRÜSÜ',640,110,46,t,W(25,'ceylan'),{until:W(25,'Otların')-.35});if(t>W(25,'Otların'))g+=card('SESSİZCE YAKLAŞ',640,110,46,t,W(25,'Otların'))}
 else if(n===26){g+=sav(t,{trees:0});g+=speedLines(t);g+=cheetah(600,640,1.05,t,{run:1});g+=dust(220,650,1,t,ST[26]);g+=big('FIRLA!',640,330,90,t,W(26,'fırlıyorsun'),'#ffd34d');g+=card('EN HIZLI KARA HAYVANI!',640,110,44,t,W(26,'en hızlı'),{bg:'#ffd34d'})}
 else if(n===27){g+=sav(t,{trees:0});g+=speedLines(t);g+=car(820,600,.9);g+=cheetah(360,640,.75,t,{run:1});g+=clock(1120,250,.8,t*4,ST[27]+.3);g+=card('3-4 SANİYEDE ARABA HIZI',640,110,44,t,W(27,'saniye'))}
 else{g+=sav(t,{trees:0});g+=speedLines(t,10,200);g+=cheetah(420,640,.85,t,{run:1});g+=speedo(980,330,1.1,t,W(28,'yüz'),'~100');g+=card('SAATTE 100 KM\'YE YAKIN',640,110,44,t,W(28,'yüz'),{bg:'#ffd34d'})}
 return g}
function sBody(t){const n=at(t);let g=bgFlat('#e8f4ff','#d8ecff',t);
 if(n===29){g+=cheetah(600,620,1.25,t,{});g+=qmark(1060,280,1.1,t,ST[29]+.3);g+=card('SIRRI NE?',640,110,50,t,W(29,'Sırrı'),{bg:'#ffd34d'})}
 else if(n===30){g+=cheetah(600,630,1.2,t,{run:1,rs:3.5,spineHl:1});g+=card('YAY GİBİ OMURGA',640,110,48,t,W(30,'yay'),{until:W(30,'büzülüyor')-.35});if(t>W(30,'büzülüyor'))g+=card('BÜZÜL... UZA!',640,110,48,t,W(30,'büzülüyor'),{bg:'#ffd34d'})}
 else if(n===31){g+=cheetah(640,560,1,t,{run:1,rs:4});g+=ruler(260,1020,650,t,W(31,'yedi'),'~7 METRE');g+=card('BİR ADIMDA ~7 METRE',640,110,44,t,W(31,'yedi'),{until:W(31,'dört ayağın')-.35});if(t>W(31,'dört ayağın'))g+=card('DÖRT AYAK HAVADA!',640,110,46,t,W(31,'dört ayağın'),{bg:'#ffd34d'})}
 else if(n===32){g+=bigPaw(640,420,1.35,t);g+=card('TIRNAKLAR HEP DIŞARIDA',640,110,44,t,W(32,'tırnaklarını'))}
 else if(n===33){g+=bigPaw(330,420,.95,t);g+=shoe(930,470,1.4);g+=big('=',640,460,110,t,W(33,'çivili'),'#ffd34d');g+=card('ÇİVİLİ AYAKKABI GİBİ',640,110,46,t,W(33,'çivili'))}
 else if(n===34){g=sav(t,{trees:0});const turn=t>W(34,'dönünce');g+=gazelle(turn?lerp(1000,780,ph(t,W(34,'dönünce'),E(34))):1000,560+(turn?-40:0),.55,t,{run:1,flip:turn});g+=cheetah(520,640,.95,t,{run:1,tailHl:1,turn:turn});g+=card('KUYRUK = DÜMEN',640,110,48,t,W(34,'dümen'),{bg:'#ffd34d'})}
 else{g+=cheetah(560,640,1.25,t,{pant:1});g+=heartLung(410,470,.55,t);for(let i=0;i<3;i++){const q=((t*1.2+i/3)%1);g+=`<path d="M${1000-q*140},${300+i*24} h-60" stroke="#7ac4f0" stroke-width="10" stroke-linecap="round" opacity="${(1-q).toFixed(2)}"/>`}g+=card('GENİŞ BURUN, BÜYÜK KALP',640,110,44,t,W(35,'Burun'))}
 return g}
function sTired(t){const n=at(t);let g='';
 if(n===36){g+=sav(t,{trees:0});g+=`<rect width="1280" height="720" fill="#ff6040" opacity="${.25*ph(t,ST[36],E(36))}"/>`;g+=speedLines(t);g+=cheetah(560,640,.95,t,{run:1,pant:1});g+=thermo(1110,470,1,ph(t,ST[36]+.5,E(36)));g+=card('ÇOK ISINIR, ÇABUK YORULUR',640,110,42,t,W(36,'ısınıyor'),{bg:'#ffb3b3'})}
 else if(n===37){g+=bgFlat('#fff3dc','#ffe9c4',t);g+=clock(640,400,1.6,t*6,ST[37]+.2);g+=card('1 DAKİKADAN KISA',640,110,46,t,W(37,'dakika'),{bg:'#ffd34d'})}
 else if(n===38){g+=sav(t);g+=cheetah(600,620,1.15,t,{lie:1,pant:1});for(let i=0;i<3;i++)g+=drop(900+i*50,330+((t*60+i*30)%80),.18,'#9fd8ff');g+=card('ÖNCE DİNLENMELİSİN',640,110,44,t,W(38,'dinlen'))}
 else if(n===39){g+=sav(t);const p=ph(t,W(39,'çekilip'),E(39));g+=hyena(lerp(1300,980,ph(t,ST[39],W(39,'çekilip'))),600,.6,t,{pose:'walk',flip:1})+lion(lerp(1450,1140,ph(t,ST[39],W(39,'çekilip'))),570,.55,t,{pose:'walk',flip:1});g+=cheetah(lerp(620,200,p),630,.8,t,{walk:p>0,flip:p>0});g+=card('YEMEĞİNİ ÇALABİLİRLER',640,110,44,t,W(39,'çalabilir'),{bg:'#ffb3b3',until:W(39,'kavga')-.35});if(t>W(39,'kavga'))g+=card('KAVGA YOK, ÇEKİL GİT',640,110,44,t,W(39,'kavga'))}
 else if(n===40){g+=sav(t);g+=cheetah(640,630,1.15,t,{});g+=tick(1060,300,1.2,t,W(40,'koşamazsın'));g+=card('YARALANMA = AÇ KALMA',640,110,44,t,W(40,'yaralanırsan'),{bg:'#ffd34d'})}
 else{const cut=`<clipPath id="lh"><rect width="640" height="720"/></clipPath><clipPath id="rh"><rect x="640" width="640" height="720"/></clipPath>`;g+=cut+`<g clip-path="url(#lh)">${sav(t,{night:1})}${lion(330,620,.6,t,{pose:'walk'})}</g><g clip-path="url(#rh)">${sav(t)}${cheetah(960,640,.65,t,{walk:1})}</g><path d="M640,0 V720" stroke="${K}" stroke-width="8"/>`;g+=card('ASLAN: GECE',320,200,40,t,W(41,'Aslanlar'))+card('SEN: GÜNDÜZ',960,200,40,t,W(41,'Sen ise'),{bg:'#ffd34d'})}
 return g}
function sGrow(t){const n=at(t);let g=sav(t);
 if(n===42){const p=ph(t,W(42,'ayrılma'),E(42));g+=cheetah(380,620,.85,t,{});g+=cheetah(lerp(760,1000,p),630,.75,t,{walk:p>0&&p<1});g+=card('1,5 YAŞINDA: VEDA',640,110,46,t,ST[42]+.1)}
 else if(n===43){const p=ph(t,ST[43],E(43));for(let i=0;i<3;i++)g+=cheetah(lerp(200,700,p)+i*190,610+i*12,.6,t,{walk:1,ph:i});g+=card('KARDEŞLERLE BİRLİKTE',640,110,44,t,W(43,'Kardeş'))}
 else if(n===44){g+=cheetah(300,620,.75,t,{});g+=cheetah(850,610,.7,t,{ph:1})+cheetah(1050,630,.7,t,{ph:2});g+=card('DİŞİ: YALNIZ',300,230,38,t,W(44,'Dişi'));g+=card('ERKEKLER: TAKIM',950,230,38,t,W(44,'Erkek'),{bg:'#ffd34d'});g+=heart(950,340,.7,t,W(44,'takım'))}
 else{g=sav(t,{dawn:1});g+=cheetah(lerp(400,900,ph(t,ST[45],E(45))),640,.8,t,{walk:1});g+=card('KENDİ YOLUNU ÇİZ',640,110,46,t,W(45,'kendi'))}
 return g}
function sAdult(t){const n=at(t);let g='';
 if(n===46){g+=bgFlat('#fff3dc','#ffe9c4',t);g+=cheetah(640,640,1.3,t,{});g+=card('2 YAŞINDA: YETİŞKİN',640,110,46,t,ST[46]+.1,{until:W(46,'Otuz')-.35});if(t>W(46,'Otuz'))g+=card('35-45 KİLO',640,110,50,t,W(46,'Otuz'),{bg:'#ffd34d'})}
 else if(n===47){g+=sav(t);g+=cheetah(330,630,.8,t,{});g+=gazelle(780,610,.6,t,{flip:1,graze:1})+gazelle(1060,620,.7,t,{flip:1,impala:1});g+=card('CEYLAN',780,260,38,t,W(47,'ceylan'))+card('İMPALA',1060,230,38,t,W(47,'impala'));g+=card('ORTA BOY AVLAR',640,110,46,t,W(47,'orta'))}
 else if(n===48){g+=sav(t);g+=cheetah(500,630,1,t,{});g+=drop(1000,330,.8,'#6fc3f0');g+=card('AZ SU YETER',640,110,48,t,W(48,'az su'))}
 else{g+=sav(t,{dawn:1});g+=cheetah(520,630,1,t,{lie:1});g+=card('~10 YIL',640,110,52,t,W(49,'on'),{bg:'#ffd34d'});g+=clock(1040,320,.9,t,W(49,'on'))}
 return g}
function sMap(t){const n=at(t);let g=wmap(t);
 if(n===50){OLD.forEach((p,i)=>g+=`<g transform="translate(${p[0]},${p[1]}) scale(${pop(t,ST[50]+i*.08)})"><circle r="13" fill="#e2a84b" stroke="${K}" stroke-width="4"/></g>`);g+=card('ESKİDEN ÇOK YAYGINDI',640,660,44,t,W(50,'Bir zamanlar'))+card('AFRİKA',440,380,30,t,W(50,'Afrika'))+card('ASYA',900,200,30,t,W(50,'Asya'))}
 else if(n===51){const p=ph(t,ST[51],ST[51]+2);OLD.forEach(q=>{const keep=NOW.some(k=>k[0]===q[0]&&k[1]===q[1]);const s=keep?1:1-p;if(s>0)g+=`<circle cx="${q[0]}" cy="${q[1]}" r="${13*s}" fill="#e2a84b" stroke="${K}" stroke-width="4"/>`});g+=card('~6.500 YETİŞKİN',640,660,46,t,W(51,'altı bin'),{bg:'#ffb3b3'})}
 else if(n===52){NOW.forEach(q=>g+=`<circle cx="${q[0]}" cy="${q[1]}" r="13" fill="#e2a84b" stroke="${K}" stroke-width="4"/>`);g+=`<circle cx="660" cy="285" r="10" fill="#e04f5f" stroke="${K}" stroke-width="4"/>`+ring(660,285,t,ST[52],'#e04f5f',70);g+=card('İRAN',760,250,34,t,W(52,'İran'),{bg:'#ffb3b3'});g+=card('ASYA ÇİTASI: ÇOK AZ KALDI',640,660,42,t,W(52,'eşiğinde'),{bg:'#ffb3b3'})}
 else{g=sav(t,{trees:0});const p=ph(t,ST[53],W(53,'Bazı'));for(let i=0;i<5;i++)if(i/5<p)g+=house(860+i*85,470,.55,['#e88a5a','#3a7bd5','#5cb85c'][i%3]);g+=cheetah(380,630,.75,t,{});g+=card('ALANLAR DARALIYOR',640,110,44,t,W(53,'daralıyor'),{bg:'#ffb3b3',until:W(53,'evcil')-.35});if(t>W(53,'evcil')){g+=ccub(980,660,.5,t,{flip:1})+xmark(980,560,1.2,t,W(53,'evcil'));g+=card('EVCİL HAYVAN DEĞİL!',640,110,44,t,W(53,'evcil'),{bg:'#ffb3b3'})}}
 return g}
const REC=[[sNest,()=>W(6,'pelerin')+.5,55,'Gri'],[sPlay,()=>ST[19]+1.2,55,'oynayarak'],[sBody,()=>W(30,'büzülüyor')+.4,56,'Yay'],[sHunt,()=>ST[28]+1.5,56,'en hızlı']];
function sRecap(t){let g=bgFlat('#fff3dc','#ffe9c4',t);const sc=t<ST[56]-.3?55:56;
 if(t>=ST[55]-.3)REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const n=arr.length,gap=520,ww=gap-40,hh=ww*9/16,x=(1280-n*gap)/2+i*gap+20,y=230;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 else g+=cheetah(640,620,1.1,t,{});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[54]+.1);return g}
function sHelp(t){const n=at(t);let g=sav(t);
 if(n===57){g+=person(300,640,1,'#7a8a4a');g+=cheetah(800,630,.85,t,{});g+=heart(560,330,1,t,W(57,'korumak'));g+=card('SAVANLAR KORUNUYOR',640,110,44,t,W(57,'savanlar'),{bg:'#bff0d8',until:W(57,'çiftçi')-.35});if(t>W(57,'çiftçi'))g+=card('ÇİFTÇİLERLE BİRLİKTE',640,110,44,t,W(57,'çiftçi'),{bg:'#bff0d8'})}
 else{g=rays('#ffe9a8','#fff3c8',t);g+=house(330,560,1.1);g+=xmark(330,420,1.1,t,W(58,'evde'));g+=cheetah(860,620,.9,t,{});g+=tick(860,300,1.1,t,W(58,'doğada'));g+=card('DOĞADA YAŞASINLAR!',640,110,46,t,W(58,'doğada'),{bg:'#ffd34d'})}
 return g}
function sFinal(t){const n=at(t);let g=sav(t,{trees:0});
 if(n===59){g+=speedLines(t,12,190);g+=cheetah(620,640,1.05,t,{run:1});g+=card('RÜZGÂR BİLE ZOR YETİŞİR!',640,110,44,t,W(59,'rüzgâr'))}
 else{const C=[[ST[60],640,380,1],[TOT,640,360,1.1]];g=cam(C,t,`<rect x="-600" y="-600" width="2480" height="1920" fill="#f3dca5"/>`+sav(t,{trees:0})+cheetah(620,640,1.25,t,{}));g+=card('SEN BİR ÇİTASIN!',640,110,54,t,W(60,'Çünkü'),{bg:'#ffd34d'})}
 return g}
function kartResmi(){const t=3;return `${sav(t)}${cheetah(600,640,1.25,t,{})}${big('SEN BİR ÇİTASIN!',640,140,76,t,0,'#ffd34d')}`}
const SH=[[0,sIntro],[B(2),sNest,'fade'],[B(11),sMilk,'iris'],[B(14),sSpots,'fade'],[B(19),sPlay,'push'],[B(23),sHunt,'fade'],[B(29),sBody,'iris'],[B(36),sTired,'push'],[B(42),sGrow,'fade'],[B(46),sAdult,'fade'],[B(50),sMap,'iris'],[B(54),sRecap,'iris'],[B(57),sHelp,'fade'],[B(59),sFinal,'fade']];
