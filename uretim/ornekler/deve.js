// ================= deve (tek hörgüçlü) =================
const CB='#d9a35f',CF='#f6d38f';
// yandan deve, sağa bakar; orijin ayakların ortası (yer).
// o: calf, walk, fast, ph, shake, kneel(0-1), hump(0-1), droop(0-1), two(iki hörgüç), wool, pads, drink(0-1 baş yerde), chew, mouth(ağız açık), load, hl(yakın bacaklar sarı), col, flip, rot
function camel(x,y,s,t,o={}){const calf=!!o.calf,LL=calf?230:190,bs=calf?.68:1;const kn=o.kneel||0;const L=lerp(LL,40,kn);
 const c=o.col||CB,d=lc(c,'#000000',.2);const p0=o.ph||0;const w=o.walk?Math.sin(t*(o.fast?13:5.5)+p0):0;const bob=o.walk?-Math.abs(w)*(o.fast?10:5):0;const sh=o.shake?Math.sin(t*34)*3:0;
 const leg=(lx,a,col)=>{if(kn>.6)return `<ellipse cx="${lx}" cy="-16" rx="${44*bs}" ry="16" fill="${col}" stroke="${K}" stroke-width="4"/>`;const l=L;
  return `<g transform="rotate(${a} ${lx} ${-l})"><path d="M${lx-16},${-l} L${lx-9},${-l*.45} L${lx-7},-8 L${lx+7},-8 L${lx+9},${-l*.45} L${lx+16},${-l}Z" fill="${col}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="${lx}" cy="${-l*.45}" r="10" fill="${col}" stroke="${K}" stroke-width="4"/><ellipse cx="${lx+5}" cy="-7" rx="19" ry="8" fill="${lc(col,'#000000',.25)}" stroke="${K}" stroke-width="4"/></g>`};
 const A=w*(o.fast?30:18)+(o.shake?Math.sin(t*28)*4:0);const nc=o.hl?'#ffd34d':c;
 let g=leg(-70*bs,-A,d)+leg(90*bs,-A,d);
 // gövde grubu
 let b='';const hd=o.drink||0;const hm=o.hump!=null?o.hump:(calf?0:1);const dr=o.droop||0;
 // kuyruk
 const ts=Math.sin(t*2.5+p0)*8;b+=`<path d="M-145,-55 Q${-170+ts},-20 ${-160+ts},30" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M-145,-55 Q${-170+ts},-20 ${-160+ts},30" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><ellipse cx="${-160+ts}" cy="34" rx="9" ry="16" fill="${lc(c,'#000000',.45)}"/>`;
 // hörgüç(ler)
 if(o.two){const h2=hm;b+=`<path d="M-110,-80 C-100,${-80-120*h2} -30,${-80-120*h2} -20,-80Z" fill="${c}" stroke="${K}" stroke-width="${SW}"/><path d="M0,-80 C10,${-80-120*h2} 80,${-80-120*h2} 90,-80Z" fill="${c}" stroke="${K}" stroke-width="${SW}"/>`}
 else if(hm>.02){const hy=-85-150*hm+dr*95;b+=`<path d="M-95,-80 C-80,${hy} ${30+dr*80},${hy-dr*10} ${80+dr*30},-78Z" fill="${o.humpc||c}" stroke="${K}" stroke-width="${SW}"/>`}
 // yün
 if(o.wool){let wl='';for(let i=0;i<26;i++){const a=i/26*Math.PI*2;wl+=`<circle cx="${Math.cos(a)*150}" cy="${-45+Math.sin(a)*62}" r="${16+(i%3)*3}" fill="${lc(c,'#7a4a20',.35)}" stroke="${K}" stroke-width="4"/>`}b+=wl;
  b+=`<ellipse cx="0" cy="-45" rx="150" ry="62" fill="${lc(c,'#7a4a20',.35)}"/>`}
 else b+=`<ellipse cx="0" cy="-45" rx="150" ry="62" fill="${c}" stroke="${K}" stroke-width="${SW}"/>`;
 b+=`<path d="M-110,-8 Q0,22 110,-8" fill="none" stroke="${lc(c,'#ffffff',.35)}" stroke-width="10" stroke-linecap="round" opacity=".7"/>`;
 if(o.pads)b+=`<ellipse cx="95" cy="10" rx="34" ry="14" fill="#6b4426" stroke="${K}" stroke-width="4"/>`;
 if(o.load){b+=`<rect x="-120" y="-150" width="90" height="80" rx="10" fill="#c0392b" stroke="${K}" stroke-width="4"/><rect x="40" y="-150" width="90" height="80" rx="10" fill="#2e86c1" stroke="${K}" stroke-width="4"/><path d="M-120,-130 h90 M40,-130 h90" stroke="#ffd34d" stroke-width="6"/><path d="M-75,-150 Q0,-210 85,-150" fill="none" stroke="#7a4a20" stroke-width="6"/>`}
 // boyun ve baş
 const hx=lerp(215,250,hd),hy=lerp(-200,L/bs-34,hd);const cx2=lerp(215,250,hd),cy2=lerp(-40,-60,hd);
 b+=`<path d="M95,-55 Q${cx2},${cy2} ${hx},${hy}" fill="none" stroke="${K}" stroke-width="58" stroke-linecap="round"/><path d="M95,-55 Q${cx2},${cy2} ${hx},${hy}" fill="none" stroke="${o.wool?lc(c,'#7a4a20',.35):c}" stroke-width="48" stroke-linecap="round"/>`;
 const hs=calf?1.3:1;const ch=o.chew?Math.abs(Math.sin(t*8))*7:0;const bl=((t*.4+p0)%3.1)<.09?.15:1;
 let h=`<ellipse cx="-12" cy="-26" rx="10" ry="18" fill="${d}" stroke="${K}" stroke-width="4" transform="rotate(-25 -12 -26)"/>`;
 h+=`<ellipse cx="${36}" cy="${14+ch}" rx="30" ry="12" fill="${d}" stroke="${K}" stroke-width="4"/>`;
 if(o.mouth)h+=`<ellipse cx="62" cy="18" rx="20" ry="${10+Math.abs(Math.sin(t*10))*6}" fill="#7a2a36" stroke="${K}" stroke-width="4"/>`;
 h+=`<path d="M-20,-14 Q0,-34 40,-26 Q76,-20 84,2 Q84,18 66,18 L10,18 Q-24,16 -20,-14Z" fill="${c}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 h+=`<ellipse cx="18" cy="-12" rx="8" ry="${7*bl}" fill="#fff" stroke="${K}" stroke-width="2"/><circle cx="20" cy="-12" r="${4*bl}" fill="#3b2617"/><path d="M8,-20 l-4,-8 M14,-21 l-1,-9 M20,-21 l2,-9 M26,-19 l5,-7" stroke="${K}" stroke-width="2.5" stroke-linecap="round"/>`;
 h+=`<path d="M74,-6 q6,-4 8,2" fill="none" stroke="${K}" stroke-width="3.5" stroke-linecap="round"/><path d="M84,8 l-10,0" stroke="${K}" stroke-width="3"/>`;
 if(calf)h+=`<ellipse cx="44" cy="4" rx="8" ry="5" fill="#ffb3a0" opacity=".6"/>`;
 b+=`<g transform="translate(${hx},${hy}) rotate(${hd*70}) scale(${hs})">${h}</g>`;
 g+=`<g transform="translate(${sh},${-L+bob}) scale(${bs})">${b}</g>`;
 g+=leg(-100*bs,A,nc)+leg(120*bs,A,nc);
 if(o.pads&&kn>.6)g+=`<ellipse cx="${-100*bs}" cy="-16" rx="20" ry="10" fill="#6b4426"/><ellipse cx="${120*bs}" cy="-16" rx="20" ry="10" fill="#6b4426"/>`;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})">${g}</g>`}

// yakın plan deve başı (sağa bakar). o: lid(0-1 3. göz kapağı), nose(0-1 kapalı), lip(0-1 dudak ayrık), chew, lash(vurgu)
let CHID=0;
function camelHead(x,y,s,t,o={}){const id=++CHID;const c=CB,d=lc(c,'#000000',.2);const ch=o.chew?Math.abs(Math.sin(t*7))*14:0;const lp=o.lip||0;
 let g=`<path d="M-260,320 Q-240,100 -170,40 L-60,90 Q-120,200 -110,320Z" fill="${c}" stroke="${K}" stroke-width="6"/>`;
 g+=`<g transform="rotate(-20 -150 -90)"><ellipse cx="-150" cy="-90" rx="30" ry="56" fill="${d}" stroke="${K}" stroke-width="6"/><ellipse cx="-150" cy="-84" rx="16" ry="36" fill="#7a4a20"/>${[...Array(7)].map((_,i)=>`<path d="M${-162+i*4},-60 q${-4+i},-30 ${2-i*.5},-52" fill="none" stroke="#fff3d6" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`;
 g+=`<ellipse cx="190" cy="${110+ch}" rx="110" ry="40" fill="${d}" stroke="${K}" stroke-width="6"/>`;
 g+=`<path d="M-190,0 Q-170,-130 0,-120 Q180,-110 270,-30 Q310,10 300,70 Q290,110 250,110 L60,110 Q-160,120 -190,0Z" fill="${c}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`;
 // dudak: üst dudak iki lob
 g+=`<g transform="translate(${282},${88})"><ellipse cx="0" cy="${-lp*10}" rx="28" ry="22" fill="${lc(c,'#000000',.1)}" stroke="${K}" stroke-width="5"/><ellipse cx="${-8}" cy="${16+lp*16}" rx="26" ry="20" fill="${lc(c,'#000000',.1)}" stroke="${K}" stroke-width="5"/>${lp>0?`<path d="M-30,6 L${30},${6+lp*4}" stroke="#7a2a36" stroke-width="${3+lp*9}" stroke-linecap="round"/>`:''}</g>`;
 // göz
 g+=`<defs><clipPath id="ce${id}"><ellipse cx="-20" cy="-40" rx="40" ry="32"/></clipPath></defs><ellipse cx="-20" cy="-40" rx="40" ry="32" fill="#fff" stroke="${K}" stroke-width="5"/><circle cx="-12" cy="-38" r="18" fill="#3b2617"/><circle cx="-6" cy="-44" r="6" fill="#fff"/>`;
 if(o.lid)g+=`<g clip-path="url(#ce${id})"><rect x="-62" y="-80" width="${84*o.lid}" height="80" fill="#cfe9ff" opacity=".75"/></g>`;
 g+=`<path d="M-62,-48 Q-20,-84 22,-50" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`;
 const lc1=o.lash?'#e04f5f':K;for(let i=0;i<8;i++){const a=-62+i*11,yy=-56-Math.sin(i/7*Math.PI)*14;g+=`<path d="M${a},${yy} q${-4+i},-26 ${i*2-6},-38" fill="none" stroke="${lc1}" stroke-width="4" stroke-linecap="round"/>`;g+=`<path d="M${a+5},${yy+4} q${-2+i},-16 ${i*2-2},-24" fill="none" stroke="${o.lash?'#ffd34d':'#5a3a20'}" stroke-width="3.5" stroke-linecap="round"/>`}
 // burun deliği
 const nz=o.nose||0;g+=`<ellipse cx="250" cy="10" rx="${22}" ry="${12*(1-nz)+2.5}" fill="#3b2617" stroke="${K}" stroke-width="4" transform="rotate(-25 250 10)"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}

function dog(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-40 v40 M-40,-40 v40 M40,-40 v40 M60,-40 v40" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M-60,-40 v40 M-40,-40 v40 M40,-40 v40 M60,-40 v40" stroke="#c98b4a" stroke-width="9" stroke-linecap="round"/><ellipse cx="0" cy="-60" rx="80" ry="34" fill="#c98b4a" stroke="${K}" stroke-width="5"/><path d="M-78,-66 q-30,-20 -26,-50" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/><circle cx="84" cy="-96" r="32" fill="#c98b4a" stroke="${K}" stroke-width="5"/><ellipse cx="70" cy="-120" rx="12" ry="22" fill="#8a5a2a" stroke="${K}" stroke-width="4"/><circle cx="94" cy="-102" r="4.5" fill="${K}"/><ellipse cx="116" cy="-90" rx="8" ry="6" fill="${K}"/></g>`}
function person(x,y,s,c='#5aa5c9'){return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
function scale2(x,y,s,tilt,L,R){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-10" y="-200" width="20" height="200" fill="#9aa1a8" stroke="${K}" stroke-width="4"/><path d="M-60,0 L60,0 L40,-20 L-40,-20Z" fill="#7a8592" stroke="${K}" stroke-width="4"/><g transform="translate(0,-200) rotate(${tilt})"><rect x="-240" y="-8" width="480" height="16" rx="8" fill="#c9cdd2" stroke="${K}" stroke-width="4"/><g transform="translate(-220,0) rotate(${-tilt})"><path d="M-80,60 L80,60 L60,90 L-60,90Z" fill="#c9cdd2" stroke="${K}" stroke-width="4"/><path d="M0,0 L-70,60 M0,0 L70,60" stroke="${K}" stroke-width="3"/>${L}</g><g transform="translate(220,0) rotate(${-tilt})"><path d="M-80,60 L80,60 L60,90 L-60,90Z" fill="#c9cdd2" stroke="${K}" stroke-width="4"/><path d="M0,0 L-70,60 M0,0 L70,60" stroke="${K}" stroke-width="3"/>${R}</g></g></g>`}
function palm(x,y,s,t){const sw=Math.sin(t*1.3+x)*4;let g=`<path d="M-14,0 Q-30,-140 10,-300 L30,-296 Q-6,-140 14,0Z" fill="#a0703a" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<6;i++){const a=-160+i*28;g+=`<g transform="translate(20,-298) rotate(${a+sw})"><path d="M0,0 Q70,-30 150,10 Q70,0 0,10Z" fill="${i%2?'#5fa845':'#78c25a'}" stroke="${K}" stroke-width="4"/></g>`}
 return `<g transform="translate(${x},${y}) scale(${s})">${g}<circle cx="10" cy="-286" r="10" fill="#7a4a20"/><circle cx="30" cy="-284" r="10" fill="#7a4a20"/></g>`}
function thorn(x,y,s){let g='';for(let i=0;i<7;i++){const a=-150+i*20;g+=`<g transform="rotate(${a+90})"><path d="M0,0 L0,-${90+(i%3)*20}" stroke="#7a5a30" stroke-width="7" stroke-linecap="round"/>${[30,55,80].map(k=>`<path d="M0,-${k} l12,-10 M0,-${k+10} l-12,-10" stroke="#5a3a20" stroke-width="3"/>`).join('')}<circle cx="0" cy="-${70+(i%3)*20}" r="10" fill="#8fbf5a" stroke="${K}" stroke-width="3"/></g>`}return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function desert(t,o={}){const st=o.storm||0,nt=o.night||0;
 let sky=o.dusk?'#ffb37a':lc('#bfe6f5','#1d2747',nt);sky=lc(sky,'#e0b578',st);
 let g=`<rect x="-2000" y="-1500" width="6000" height="2000" fill="${sky}"/>`;
 if(nt>.3){g+=stars(t,40)+moon(1170,235,44)}else if(!st)g+=`<circle cx="1170" cy="235" r="${o.dusk?70:55}" fill="${o.dusk?'#ffde7a':'#fff3a0'}" stroke="${K}" stroke-width="5"/>`;
 const sn=o.snow||0;const f1=lc(lc('#efc07a','#3a3f5e',nt*.7),'#eef4f8',sn),f2=lc(lc(CF,'#5a5470',nt*.7),'#ffffff',sn);
 g+=`<path d="M-2000,470 Q-1600,350 -1200,450 Q-800,330 -400,440 Q0,320 400,440 Q800,340 1200,440 Q1600,330 2000,440 Q2500,330 3000,460 L3000,1500 L-2000,1500Z" fill="${f1}" stroke="${K}" stroke-width="4"/>`;
 if(o.oasis){const [ox,oy,op]=o.oasis;g+=`<g opacity="${op==null?1:op}"><ellipse cx="${ox}" cy="${oy}" rx="230" ry="50" fill="#5ab8e0" stroke="${K}" stroke-width="5"/>${palm(ox-200,oy-10,.8,t)}${palm(ox+180,oy-20,.9,t)}${palm(ox+40,oy-40,.6,t)}</g>`}
 g+=`<path d="M-2000,540 Q-1000,500 0,540 Q600,560 1280,530 Q2000,500 3000,540 L3000,1500 L-2000,1500Z" fill="${f2}" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<14;i++)g+=`<path d="M${-1400+i*330},${600+(i%3)*40} q40,-12 80,0" fill="none" stroke="${lc(f2,'#000000',.15)}" stroke-width="5" stroke-linecap="round"/>`;
 if(o.bushes)o.bushes.forEach(([bx,by,bs])=>g+=thorn(bx,by,bs));
 if(o.oasis2){const [ox,oy]=o.oasis2;g+=`<ellipse cx="${ox}" cy="${oy}" rx="260" ry="46" fill="#5ab8e0" stroke="${K}" stroke-width="5"/><ellipse cx="${ox-40}" cy="${oy-8}" rx="120" ry="12" fill="#a8e0f5" opacity=".7"/>`}
 if(o.inner)g+=o.inner;
 if(o.heat)for(let i=0;i<6;i++){const q=((t*.5+i/6)%1);g+=`<path d="M${120+i*200},${640-q*120} q15,-15 0,-30 q-15,-15 0,-30" fill="none" stroke="#fff" stroke-width="5" opacity="${.6*(1-q)}"/>`}
 if(sn)for(let i=0;i<50;i++){const x=((i*157+t*30)%1500)-100,y=((i*89+t*50*(1+i%4*.2))%800)-40;g+=`<circle cx="${x}" cy="${y}" r="${2+i%3*1.5}" fill="#fff"/>`}
 if(st>0){g+=`<rect x="-2000" y="-1500" width="6000" height="3000" fill="#d8a85a" opacity="${.45*st}"/>`;for(let i=0;i<60;i++){const x=((i*211+t*700)%1700)-200,y=(i*67)%720;g+=`<path d="M${x},${y} l${-60-i%4*20},${4}" stroke="#fff3d6" stroke-width="${2+i%3}" stroke-linecap="round" opacity="${.7*st}"/>`}}
 return g}
function sandBg(t){return desert(t,{storm:1})}
function bathtub(x,y,s,f){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-160,-90 L160,-90 L140,10 Q130,40 100,40 L-100,40 Q-130,40 -140,10Z" fill="#fff" stroke="${K}" stroke-width="6"/><defs><clipPath id="tub"><path d="M-155,-85 L155,-85 L136,8 Q126,35 100,35 L-100,35 Q-126,35 -136,8Z"/></clipPath></defs><g clip-path="url(#tub)"><rect x="-170" y="${lerp(40,-80,f)}" width="340" height="140" fill="#5ab8e0"/></g><rect x="-175" y="-104" width="350" height="18" rx="9" fill="#e8eef2" stroke="${K}" stroke-width="5"/><path d="M-110,40 l-10,26 M110,40 l10,26" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M130,-104 L130,-160 Q130,-180 110,-180 L90,-180" fill="none" stroke="#9aa1a8" stroke-width="14" stroke-linecap="round"/>${f>0&&f<1?`<rect x="84" y="-172" width="12" height="${90}" fill="#5ab8e0" opacity=".8"/>`:''}</g>`}
function cell(x,y,s,ov,r=0){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><ellipse rx="${ov?46:34}" ry="${ov?24:34}" fill="#e04f5f" stroke="${K}" stroke-width="4"/><ellipse rx="${ov?26:16}" ry="${ov?10:16}" fill="#c0392b" opacity=".6"/></g>`}
function drop(x,y,s,c='#5ab8e0'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-40 C20,-10 30,6 30,18 A30,30 0 0 1 -30,18 C-30,6 -20,-10 0,-40Z" fill="${c}" stroke="${K}" stroke-width="4"/><ellipse cx="-10" cy="14" rx="6" ry="10" fill="#fff" opacity=".7"/></g>`}
function thermo(x,y,s,v){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-22" y="-200" width="44" height="200" rx="22" fill="#fff" stroke="${K}" stroke-width="5"/><rect x="-10" y="${-20-v*160}" width="20" height="${30+v*160}" fill="#e04f5f"/><circle cx="0" cy="20" r="36" fill="#e04f5f" stroke="${K}" stroke-width="5"/></g>`}
function foot(x,y,s,sp){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-70,-300 L-60,-110 L60,-110 L70,-300Z" fill="${CB}" stroke="${K}" stroke-width="6"/><ellipse cx="0" cy="-40" rx="${140*(1+sp*.3)}" ry="${70*(1-sp*.2)}" fill="#c48a4a" stroke="${K}" stroke-width="6"/><path d="M0,-100 L0,-10" stroke="${K}" stroke-width="6"/><ellipse cx="${-60*(1+sp*.3)}" cy="-20" rx="50" ry="22" fill="#8a5a36" opacity=".55"/><ellipse cx="${60*(1+sp*.3)}" cy="-20" rx="50" ry="22" fill="#8a5a36" opacity=".55"/><path d="M-30,-104 l-10,-20 M30,-104 l10,-20" stroke="${K}" stroke-width="6"/></g>`}
function bottle(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-40" y="-110" width="80" height="140" rx="20" fill="#fff" stroke="${K}" stroke-width="5"/><rect x="-20" y="-150" width="40" height="44" rx="8" fill="#ffb3c6" stroke="${K}" stroke-width="5"/><rect x="-34" y="-60" width="68" height="84" rx="14" fill="#f6f1e4"/></g>`}
function ship(x,y,s,t){const r=Math.sin(t*2)*8;return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M-90,0 L90,0 L60,40 L-60,40Z" fill="#c0392b" stroke="${K}" stroke-width="5"/><rect x="-6" y="-120" width="12" height="120" fill="#7a4a20" stroke="${K}" stroke-width="3"/><path d="M6,-110 L80,-20 L6,-20Z" fill="#fff" stroke="${K}" stroke-width="4"/></g>`}
function faucet(x,y,s,t,on){let g=`<rect x="-160" y="-30" width="160" height="50" rx="10" fill="#b8c0c8" stroke="${K}" stroke-width="5"/><path d="M0,-30 L60,-30 Q90,-30 90,0 L90,40 L50,40 L50,10 L0,20Z" fill="#b8c0c8" stroke="${K}" stroke-width="5"/><rect x="-60" y="-70" width="20" height="40" fill="#9aa1a8" stroke="${K}" stroke-width="4"/><rect x="-100" y="-86" width="100" height="22" rx="10" fill="#e04f5f" stroke="${K}" stroke-width="5"/>`;
 if(on>0)for(let i=0;i<4;i++){const q=((t*1.4+i/4)%1);g+=drop(70,60+q*260,.5*on)}return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function bush(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><circle cx="-30" cy="-30" r="36" fill="#7cc35a" stroke="${K}" stroke-width="4"/><circle cx="20" cy="-44" r="40" fill="#8fd16a" stroke="${K}" stroke-width="4"/><circle cx="50" cy="-20" r="28" fill="#7cc35a" stroke="${K}" stroke-width="4"/></g>`}
function LBL(t){if(t<B(4))return 'GİRİŞ';if(t<B(11))return 'SEVİYE 1';if(t<B(20))return 'SEVİYE 2';if(t<B(25))return 'SEVİYE 3';if(t<B(32))return 'SEVİYE 4';if(t<B(36))return 'SEVİYE 5';if(t<B(45))return 'SEVİYE 6';if(t<B(51))return 'SEVİYE 7';if(t<B(57))return 'SEVİYE 8';return 'FİNAL'}

// ================= sahneler =================
function sBirth(t){const a=ST[1];let g='';
 if(t<ST[3]){g+=desert(t,{heat:t>W(2,'yakıcı')});g+=camel(470,650,.95,t,{});g+=camel(860,650,.62,t,{calf:1,kneel:1});
  g+=card('YENİ DOĞDUN!',640,110,52,t,a+.2,{until:ST[2]});if(t>ST[2]){g+=card('ÇÖL',640,110,56,t,W(2,'çölün'),{until:W(2,'yakıcı')});g+=ring(1060,130,t,W(2,'yakıcı'),'#fff',90);g+=card('YAKICI GÜNEŞ',640,110,50,t,W(2,'yakıcı'))}}
 else{g+=bgFlat('#fff3d6','#ffe9b8',t);g+=camel(420,670,.9,t,{});const n=Math.round(lerp(0,13,ph(t,a+ (ST[3]-a)+.2,W(3,'karnında'))));g+=big(n+' AY',950,300,120,t,ST[3]+.2,'#ffd34d');g+=card('İNSAN BEBEĞİ: 9 AY',950,470,38,t,W(3,'insan'));g+=card('KARINDA',640,110,50,t,ST[3]+.2)}
 return g}
function sStand(t){let g='';
 if(t<ST[5]){g+=desert(t,{});g+=camel(330,650,.9,t,{});g+=camel(780,650,.85,t,{calf:1,shake:1});g+=card('TİTREK BACAKLAR',640,110,48,t,W(4,'Upuzun'))}
 else if(t<ST[6]){g+=desert(t,{});const d1=W(5,'düşüyorsun'),d2=W(5,'Bir daha'),d3=W(5,'ayaktasın');let k;if(t<d1-.3)k=1-ph(t,ST[5],d1-.3);else if(t<d2)k=ph(t,d1-.3,d1+.1);else k=1-ph(t,d2,d3);
  g+=camel(330,650,.9,t,{});g+=camel(780,650,.85,t,{calf:1,kneel:k,shake:k>.05&&k<.95});if(t>d1-.2&&t<d2)g+=big('PAT!',780,250,70,t,d1-.2,'#ffb3b3');g+=big('HOP!',780,200,90,t,d3,'#ffd34d');if(t>d3)g+=spark(620,300,1,t,d3+.2)+spark(960,260,.8,t,d3+.4)}
 else{const a=ST[6],v=80;const x1=440+(t-a)*v;const C=[[a,640,360,1],[E(6)+.4,640+(E(6)+.4-a)*v,360,1]];
  g+=cam(C,t,desert(t,{inner:camel(x1,640,.9,t,{walk:1})+camel(x1-360,640,.55,t,{calf:1,walk:1,ph:1})}));g+=card('BİRKAÇ SAAT SONRA',640,110,46,t,W(6,'birkaç saat'))}
 return g}
function sKosek(t){let g=bgFlat('#fff3d6','#ffe9b8',t);const a=ST[7],m=W(7,'ama yine');
 if(t<m){g+=camel(640,670,.9,t,{calf:1});g+=card('KÖŞEK',640,110,62,t,W(7,'köşek'),{bg:'#ffd34d'})}
 else{const tl=14*ph(t,m+.3,m+1.2);g+=scale2(640,640,1,tl,`<g transform="translate(0,60) scale(.24)">${camel(0,0,1,t,{calf:1})}</g>`,`<g transform="translate(-20,60) scale(.55)">${dog(0,0,1)}</g>`);g+=card('KÖPEKTEN AĞIR!',640,110,50,t,W(7,'köpekten'))}
 return g}
function sHump(t){let g='';
 if(t<ST[9]){g+=bgFlat('#fff3d6','#ffe9b8',t);g+=camel(560,680,1,t,{calf:1});g+=ring(560,330,t,W(8,'hörgüç'),'#e04f5f',90);g+=qmark(1000,330,.9,t,W(8,'nerede'));g+=card('HÖRGÜÇ YOK!',640,110,52,t,W(8,'Henüz'))}
 else if(t<ST[10]){g+=bgFlat('#fff3d6','#ffe9b8',t);const p=ph(t,ST[9]+.3,E(9));g+=camel(560,680,1,t,{calf:1,hump:lerp(0,.6,p)});g+=bush(980,620,1.2*pop(t,ST[9]+.2));g+=card('YAĞ BİRİKTİKÇE BÜYÜR',640,110,44,t,W(9,'yağ'))}
 else{g+=desert(t,{});g+=camel(500,650,1,t,{});g+=camel(790,650,.6,t,{calf:1,flip:true});g+=heart(870,330,1,t,ST[10]+.4)+heart(990,280,.7,t,ST[10]+.8);g+=card('ANNE SÜTÜ',640,110,52,t,W(10,'sütünü'))}
 return g}
function sHerd(t){let g='';
 if(t<ST[12]){g+=desert(t,{});const x=700+Math.sin((t-ST[11])*1.4)*300,dir=Math.cos((t-ST[11])*1.4);g+=camel(240,650,.85,t,{});g+=camel(x,650,.6,t,{calf:1,walk:1,fast:1,flip:dir<0});g+=card('1 AYLIK',1080,130,46,t,ST[11]+.2);g+=card('OYUN ZAMANI!',600,110,48,t,W(11,'koşturup'))}
 else if(t<ST[13]){const a=ST[12],v=70,x0=(t-a)*v;const C=[[a,640,360,.9],[E(12)+.4,640+(E(12)+.4-a)*v,360,.9]];let inner='';
  [[300,1,0],[700,1,.6],[1060,1,1.3],[-80,1,2]].forEach(([x,s,p])=>inner+=camel(x+x0,630,.8*s,t,{walk:1,ph:p}));[[500,.5],[880,.5],[140,.5]].forEach(([x,s],i)=>inner+=camel(x+x0,640,s,t,{calf:1,walk:1,ph:i}));
  g+=cam(C,t,desert(t,{inner}));g+=card('SÜRÜ',640,110,56,t,W(12,'Sürüde'))}
 else{g+=desert(t,{});const s1=W(13,'seslenince');const mx=lerp(300,620,ph(t,s1+.3,E(13)));g+=camel(mx,650,.9,t,{walk:t>s1+.3&&t<E(13)});g+=camel(1000,650,.6,t,{calf:1,flip:true,mouth:t>s1&&t<s1+1.2});
  g+=big('ANNE!',1000,240,64,t,s1,'#fff');g+=card('SESİNDEN TANIR',640,110,48,t,ST[13]+.2);if(t>s1+1)g+=heart(820,300,1,t,s1+1)}
 return g}
function sStorm(t){let g='';
 if(t<ST[15]){const st=ph(t,ST[14],W(14,'Bir kum'));g+=desert(t,{storm:st,inner:camel(420,650,.9,t,{walk:1})+camel(760,650,.55,t,{calf:1,walk:1,ph:1})});g+=card('KUM FIRTINASI!',640,110,52,t,W(14,'Bir kum'),{bg:'#ffd9a0',until:W(14,'Ama endişelenme')});g+=card('VÜCUDUN HAZIR!',640,110,50,t,W(14,'Ama endişelenme'))}
 else if(t<ST[19]){g+=sandBg(t);let o={};
  if(t<ST[16]){o.lash=t>W(15,'iki sıra')}else if(t<ST[17]){const q=t>W(16,'üçüncü')?((t-W(16,'üçüncü'))%1.6)/1.6:0;o.lid=q<.5?q*2:2-q*2}else if(t<ST[18]){o.nose=ph(t,W(17,'kapatabiliyorsun'),W(17,'kapatabiliyorsun')+.5)}else o.nose=1;
  g+=camelHead(560,400,1,t,o);
  if(t<ST[16]){g+=card('ÇİFT SIRA KİRPİK',640,110,48,t,W(15,'iki sıra'))}
  else if(t<ST[17]){g+=ring(540,360,t,W(16,'üçüncü'),'#fff',80);g+=card('ÜÇÜNCÜ GÖZ KAPAĞI',640,110,46,t,W(16,'üçüncü'))}
  else if(t<ST[18]){g+=ring(810,410,t,W(17,'kapatabiliyorsun'),'#fff',70);g+=card('BURUN KAPANIR',640,110,50,t,W(17,'kapatabiliyorsun'))}
  else{g+=ring(410,310,t,W(18,'tüylerle'),'#fff',80);g+=card('TÜYLÜ KULAKLAR',640,110,48,t,W(18,'tüylerle'))}}
 else{const st=1-ph(t,ST[19],ST[19]+2);g+=desert(t,{storm:st,inner:camel(lerp(300,700,ph(t,ST[19],E(19)+.5)),650,.9,t,{walk:1})+camel(lerp(0,400,ph(t,ST[19],E(19)+.5)),650,.55,t,{calf:1,walk:1,ph:1})});g+=tick(1080,240,1.3,t,W(19,'hiçbir'));g+=card('FIRTINA GEÇTİ',640,110,48,t,ST[19]+.2)}
 return g}
function sFood(t){let g='';
 if(t<ST[21]){const e=W(20,'ama artık');g+=desert(t,{bushes:[[1050,640,.9]]});g+=camel(380,650,.95,t,{});g+=camel(t<e?560:820,650,.72,t,{calf:1,flip:t<e,drink:t<e?0:ph(t,e,e+.6),chew:t>e+.6});g+=card('6 AYLIK',1080,130,46,t,ST[20]+.2);g+=card('BİTKİ YEMEYİ ÖĞREN',600,110,44,t,W(20,'bitki'))}
 else if(t<ST[22]){g+=desert(t,{bushes:[[920,650,1.1],[200,640,.7],[1180,620,.6]]});g+=camel(620,650,.9,t,{drink:ph(t,ST[21],ST[21]+.6),chew:1,hump:.5});g+=card('ÇİMEN YOK',640,110,48,t,ST[21]+.2,{until:W(21,'Ama sen')});g+=card('DİKENLİ ÇALI BİLE!',640,110,46,t,W(21,'dikenli'))}
 else if(t<ST[24]){g+=bgFlat('#e8f6dd','#d6efc6',t);const sp=t<ST[23];const lp=sp?0:.5+.5*Math.sin(t*4);g+=camelHead(500,420,1,t,{chew:sp,lip:lp});
  if(sp)g+=`<g transform="translate(830,520) rotate(-20)"><path d="M-60,0 L120,0" stroke="#7a5a30" stroke-width="8" stroke-linecap="round"/>${[0,40,80].map(k=>`<path d="M${k},0 l10,-18 M${k+16},0 l10,18" stroke="#5a3a20" stroke-width="4"/>`).join('')}</g>`;
  else g+=`<g transform="translate(${880+Math.sin(t*4)*8},470)"><path d="M0,0 q40,-50 100,-20 q-40,40 -100,20Z" fill="#8fd16a" stroke="${K}" stroke-width="4"/></g>`+ring(782,510,t,W(23,'ikiye'),'#e04f5f',70);
  g+=sp?card('SERT, KALIN AĞIZ',640,110,46,t,ST[22]+.2):card('İKİYE AYRILAN DUDAK',640,110,44,t,W(23,'ikiye'))}
 else{g+=desert(t,{});const kx=520;g+=camel(kx,650,1,t,{kneel:1,chew:t>W(24,'sonra')});const back=t>W(24,'sonra');const q=back?ph(t,W(24,'sonra'),W(24,'çiğniyorsun')):1-ph(t,ST[24],W(24,'sonra'));
  const bx=lerp(kx+70,kx+250,q),by=lerp(560,400,q);g+=`<circle cx="${bx}" cy="${by}" r="18" fill="#8fd16a" stroke="${K}" stroke-width="4"/>`;g+=card('GEVİŞ GETİRMEK',640,110,48,t,W(24,'geviş'));if(t<W(24,'geviş'))g+=big(back?'YUKARI!':'AŞAĞI!',1040,300,56,t,ST[24]+.2,'#fff')}
 return g}
function sHump2(t){let g='';const hx=545,hy=330;
 if(t<ST[26]){g+=desert(t,{});g+=camel(560,660,1,t,{hump:.6});g+=ring(hx,hy+40,t,W(25,'Hörgücün'),'#e04f5f',100);g+=card('1 YAŞ',1080,130,48,t,ST[25]+.2);g+=card('HÖRGÜÇ ÇIKTI!',600,110,48,t,W(25,'Hörgücün'))}
 else if(t<ST[27]){g+=bgFlat('#fff3d6','#ffe9b8',t);g+=camel(560,660,1,t,{});g+=drop(hx,hy,1.3*pop(t,ST[26]+.3));g+=xmark(hx,hy,1.1,t,W(26,'Ama bu'));g+=card('İÇİ SU MU?',640,110,48,t,ST[26]+.2,{until:W(26,'Ama bu')});g+=card('HAYIR!',640,110,56,t,W(26,'Ama bu')+.35,{bg:'#ffb3b3'})}
 else if(t<ST[28]){g+=bgFlat('#fff3d6','#ffe9b8',t);g+=camel(560,660,1,t,{humpc:'#ffe27a'});for(let i=0;i<6;i++)g+=`<circle cx="${hx-40+(i%3)*40}" cy="${hy-10+Math.floor(i/3)*40}" r="16" fill="#fff6b0" stroke="#d9b02a" stroke-width="3"/>`;
  g+=card('YAĞ DEPOSU',640,110,52,t,W(27,'yağ deposu'));if(t>W(27,'Yiyecek'))for(let i=0;i<3;i++)g+=bolt(hx-60+i*70,hy+150+((t*80+i*40)%120),1.2,t,W(27,'Yiyecek')+i*.15)}
 else if(t<ST[29]){g+=desert(t,{});const b2=W(28,'Bol bol');const k=t<b2?ph(t,ST[28]+.3,b2-.2):1-ph(t,b2+.3,E(28));g+=camel(560,660,1,t,{hump:lerp(1,.45,k),droop:k});
  g+=card('SARKIYOR',640,110,50,t,W(28,'sarkıyor'),{until:b2});g+=card('YENİDEN DİKİLİYOR!',640,110,46,t,b2+.3);if(t>b2)g+=bush(980,640,1.1)}
 else{g+=desert(t,{});g+=camel(560,660,1,t,{humpc:'#ffe27a'});for(let i=0;i<5;i++){const q=((t*.6+i/5)%1);g+=`<path d="M${430+i*55},${560-q*120} q14,-14 0,-28 q-14,-14 0,-28" fill="none" stroke="#e04f5f" stroke-width="6" stroke-linecap="round" opacity="${1-q}"/>`}g+=card('VÜCUT KOLAY SERİNLER',640,110,44,t,W(29,'serinliyor'))}
 return g}
function sJourney(t){let g='';
 if(t<ST[31]){g+=desert(t,{});g+=camel(380,650,.95,t,{});g+=camel(760,650,.85,t,{hump:.75});g+=bottle(1100,560,.8*pop(t,ST[30]+.2))+xmark(1100,520,.9,t,W(30,'bırakıyorsun'));g+=card('1,5 - 2 YAŞ',640,110,46,t,ST[30]+.2,{until:W(30,'Artık')});g+=card('ARTIK BİR GENÇSİN!',640,110,46,t,W(30,'Artık'))}
 else{const a=ST[31],v=90,x0=(t-a)*v;const C=[[a,640,360,.8],[E(31)+.6,640+(E(31)+.6-a)*v,360,.8]];let inner='';for(let i=0;i<5;i++)inner+=camel(-200+i*320+x0,630,.75,t,{walk:1,ph:i*.7});g+=cam(C,t,desert(t,{inner}));g+=card('UZUN YOLCULUKLAR',640,110,46,t,ST[31]+.2)}
 return g}
function sFeet(t){let g='';
 if(t<ST[34]){g+=bgFlat('#ffd08a','#ffc06a',t)+`<rect y="560" width="1280" height="160" fill="${CF}" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<6;i++){const q=((t*.5+i/6)%1);g+=`<path d="M${120+i*210},${620-q*100} q15,-15 0,-30 q-15,-15 0,-30" fill="none" stroke="#fff" stroke-width="5" opacity="${.7*(1-q)}"/>`}
  if(t<ST[33]){g+=foot(640,600,1,0);g+=qmark(1060,300,.8,t,ST[32]+.2);g+=tick(240,300,1.4,t,W(32,'Hayır'));g+=card('YUMUŞAK YASTIK TABAN',640,110,44,t,W(32,'Ayak tabanların'))}
  else{const sp=.5+.5*Math.sin((t-ST[33])*3);g+=foot(640,600+sp*8,1,sp);g+=`<path d="M380,560 l-60,0 M900,560 l60,0" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M320,560 l20,-14 M320,560 l20,14 M960,560 l-20,-14 M960,560 l-20,14" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`;g+=card('KUMA GÖMÜLMEZ',640,110,48,t,W(33,'gömülmüyorsun'))}}
 else{g+=desert(t,{heat:t>ST[35]});const k=t<ST[35]?1:ph(t,ST[35],W(35,'çöktüğünde')+.6);g+=camel(560,650,1.1,t,{kneel:t<ST[35]?1:k,pads:1});
  if(t<ST[35]){g+=ring(560+120*1.1,634,t,W(34,'Göğsünde'),'#e04f5f',70)+ring(560-110*1.1,634,t,W(34,'dizlerinde'),'#e04f5f',70);g+=card('NASIR YASTIKLAR',640,110,48,t,W(34,'nasır'))}
  else g+=card('KIZGIN KUM? SORUN YOK!',640,110,42,t,W(35,'korur'))}
 return g}
function sWater(t){let g='';
 if(t<ST[37]){g+=desert(t,{heat:1});g+=camel(600,650,1,t,{});g+=qmark(260,300,1,t,ST[36]+.2)+qmark(1040,300,1,t,ST[36]+.5);g+=card('SUSUZ NASIL DAYANIR?',640,110,44,t,ST[36]+.2)}
 else if(t<ST[38]){g+=bgFlat('#fff3d6','#ffe9b8',t);g+=camel(560,670,1,t,{});for(let i=0;i<5;i++)g+=drop(470+i*50,560-(i%2)*30,.6*pop(t,ST[37]+.2+i*.1));g+=drop(1000,300,.9,'#bfe6f5')+xmark(1000,300,1,t,W(37,'terlemiyorsun'));g+=card('AZ TER • AZ ÇİŞ',640,110,48,t,W(37,'terlemiyorsun'))}
 else if(t<ST[39]){g+=`<rect width="640" height="720" fill="#ffe08a"/><rect x="640" width="640" height="720" fill="#1d2747"/>`+`<circle cx="160" cy="220" r="60" fill="#fff3a0" stroke="${K}" stroke-width="5"/>`+moon(1120,200,44)+`<rect y="580" width="1280" height="140" fill="${CF}" stroke="${K}" stroke-width="5"/>`;
  const night=t>W(38,'gece');g+=camel(night?900:380,640,.8,t,{});g+=thermo(night?420:860,480,1,night?lerp(.85,.35,ph(t,W(38,'gece'),W(38,'gece')+1.2)):lerp(.3,.85,ph(t,ST[38]+.3,W(38,'gece'))));g+=card('GÜNDÜZ ISIN',320,110,42,t,W(38,'gündüz'));g+=card('GECE SERİNLE',960,110,42,t,W(38,'gece'))}
 else if(t<ST[40]){g+=bgFlat('#e8f4ff','#d6ebff',t);g+=camelHead(480,420,1,t,{});for(let i=0;i<4;i++){const q=((t*.7+i/4)%1);const out=Math.floor((t*.7+i/4))%2===0;g+=`<circle cx="${lerp(800,1100,out?q:1-q)}" cy="${lerp(420,330,out?q:1-q)}" r="${out?18:10}" fill="${out?'#fff':'#5ab8e0'}" stroke="${K}" stroke-width="3" opacity=".85"/>`}g+=card('NEMİ GERİ ALIR',640,110,48,t,W(39,'nemi'))}
 else{g+=desert(t,{heat:1});const sv=W(40,'Serin');const n=Math.floor(lerp(0,7.99,ph(t,ST[40]+.3,sv-.3)));for(let i=0;i<7;i++){const x=250+i*130;g+=`<rect x="${x-50}" y="200" width="100" height="90" rx="12" fill="#fffdf6" stroke="${K}" stroke-width="5"/>`;if(i<n)g+=xmark(x,245,.45,t,0)}
  g+=camel(lerp(200,1000,ph(t,ST[40],E(40))),680,.6,t,{walk:1});g+=card(t<sv?'1 HAFTA SUSUZ':'SERİNDE DAHA UZUN!',640,110,46,t,t<sv?W(40,'bir hafta'):sv)}
 return g}
function sOasis(t){let g='';
 if(t<ST[42]){const op=ph(t,W(41,'ufukta'),W(41,'ufukta')+1);g+=desert(t,{oasis:[940,520,op],inner:camel(lerp(260,520,ph(t,ST[41],E(41))),650,.85,t,{walk:1})});g+=big('SU!',640,200,110,t,W(41,'Su!'),'#7fd3ff');if(t<W(41,'Su!'))g+=card('VAHA',640,110,56,t,W(41,'vahaya'))}
 else if(t<ST[43]){g+=desert(t,{oasis2:[620,650]});g+=camel(380,650,.9,t,{drink:1});const n=Math.round(lerp(0,100,ph(t,ST[42]+.4,W(42,'yüz litreden')+.4)));
  const tb=W(42,'Bu, neredeyse');if(t<tb){g+=big(n+(n>=100?'+':'')+' LİTRE',960,260,80,t,ST[42]+.4,'#fff');g+=card('10 DAKİKADA',960,380,44,t,W(42,'On dakika'))}else{g+=bathtub(960,330,1,ph(t,tb,tb+2))+card('NEREDEYSE BİR KÜVET!',960,110,40,t,tb)}}
 else if(t<ST[44]){g+=bgFlat('#fff3d6','#ffe9b8',t);const am=W(43,'Ama senin');g+=dog(260,600,1)+xmark(260,420,.9,t,W(43,'hastalanabilir'));if(t>am)g+=camel(760,670,1,t,{})+tick(1120,240,1.3,t,am+.3);g+=card('KANIN DAYANIKLI',640,110,48,t,W(43,'kanın'))}
 else{g+=`<rect width="1280" height="720" fill="#ffe0e0"/><rect x="0" y="300" width="1280" height="260" fill="#ffc9c9" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<9;i++){const x=((i*170+t*150)%1500)-120;g+=cell(x,360+(i%3)*70,1,true,Math.sin(t*2+i)*10)}
  g+=cell(220,190,1.2,false)+xmark(220,190,.6,t,W(44,'yuvarlak'))+cell(1060,190,1.4,true)+tick(1180,150,.8,t,W(44,'oval'));g+=card('OVAL HÜCRELER',640,110,48,t,W(44,'oval'));if(t>W(44,'patlamıyorlar'))g+=card('PATLAMAZ!',640,640,50,t,W(44,'patlamıyorlar'),{bg:'#c8f0c0'})}
 return g}
function sBig(t){let g='';
 if(t<ST[46]){g+=bgFlat('#fff3d6','#ffe9b8',t)+`<rect y="640" width="1280" height="80" fill="${CF}" stroke="${K}" stroke-width="5"/>`;g+=camel(480,640,1,t,{});g+=person(960,640,1.4,'#e04f5f');
  const r=pop(t,W(45,'iki metre'));if(r>0)g+=`<g opacity="${cl(r)}"><path d="M150,640 L150,${640-400}" stroke="${K}" stroke-width="8"/><path d="M130,640 h40 M130,240 h40" stroke="${K}" stroke-width="8"/></g>`+big('2 M',150,220,54,t,W(45,'iki metre'),'#ffd34d');
  g+=card('4 YAŞ',1080,110,46,t,ST[45]+.2);g+=card('500 KİLO',640,110,52,t,W(45,'beş yüz'))}
 else if(t<ST[47]){const gm=W(46,'gemi');g+=desert(t,{});const x=lerp(250,900,ph(t,ST[46],E(46)));g+=`<g transform="rotate(${t>gm?Math.sin(t*5.5)*5:0} ${x} 640)">${camel(x,650,.95,t,{walk:1,hl:1})}</g>`;
  g+=card('AYNI TARAF BİRLİKTE!',640,110,44,t,W(46,'aynı taraftaki'),{until:gm});if(t>gm)g+=ship(200,250,1,t);g+=card('ÇÖLÜN GEMİSİ',640,110,50,t,W(46,'çölün gemisi'),{bg:'#ffd34d'})}
 else{g+=desert(t,{});const x=((t-ST[47])*600)%1700-200;for(let i=0;i<6;i++)g+=`<path d="M${x-260-i*30},${400+i*40} l-160,0" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>`;g+=camel(x,650,.85,t,{walk:1,fast:1});g+=big('40+ KM/SAAT',640,200,80,t,W(47,'kırk'),'#ffd34d')}
 return g}
function sPeople(t){let g='';
 if(t<ST[49]){g+=desert(t,{});g+=person(320,650,1.3,'#3a7bd5');g+=`<path d="M350,450 Q450,480 560,370" fill="none" stroke="#7a4a20" stroke-width="5"/>`;g+=camel(560,650,.9,t,{load:1});g+=card('İNSANLARIN DOSTU',640,110,46,t,ST[48]+.2,{until:W(48,'Develer yük')});g+=card('YÜK',920,110,48,t,W(48,'yük'))+card('SÜT',1120,110,48,t,W(48,'süt'));if(t>W(48,'süt'))g+=bottle(1100,560,.9)}
 else if(t<ST[50]){const a=ST[49],v=70,x0=(t-a)*v;const C=[[a,640,360,.85],[E(49)+.5,640+(E(49)+.5-a)*v,360,.85]];let inner='';for(let i=0;i<4;i++)inner+=camel(-100+i*330+x0,630,.75,t,{walk:1,load:1,ph:i})+person(-100+i*330+x0+230,640,.9,'#e8b04a');g+=cam(C,t,desert(t,{dusk:1,inner}));g+=card('İPEK VE BAHARAT',640,110,46,t,W(49,'ipek'))}
 else{g+=desert(t,{});const sp=W(50,'püskürtüyorsun');g+=camel(460,650,1.1,t,{mouth:t>W(50,'böğürüyorsun')});g+=big('BÖÖÖ!',260,230,80,t,W(50,'böğürüyorsun'),'#fff');if(t>sp){for(let i=0;i<8;i++){const q=((t-sp)*1.2+i/8)%1;g+=`<circle cx="${460+270*1.1+q*400}" cy="${650-405*1.1+q*q*200}" r="${10+i%3*6}" fill="#9acd32" stroke="${K}" stroke-width="3" opacity="${1-q*.5}"/>`}}
  g+=card('TÜKÜRÜK?',640,110,48,t,W(50,'tükürmek'),{until:W(50,'kusmaya')});g+=card('ASLINDA KUSMUK GİBİ!',640,110,44,t,W(50,'kusmaya'),{bg:'#d9f5b0'})}
 return g}
function sWool(t){let g='';
 if(t<ST[52]){g+=desert(t,{night:1});g+=camel(600,650,1,t,{wool:1});g+=card('KALIN YÜN',640,110,52,t,W(51,'yün'))}
 else{g+=desert(t,{});const f=ph(t,ST[52]+.3,E(52));g+=camel(600,650,1,t,{wool:f<.5});for(let i=0;i<10;i++){const q=cl((t-ST[52]-i*.12)*.6);if(q>0)g+=`<circle cx="${480+(i%5)*60+q*30}" cy="${lerp(440,640,q)}" r="16" fill="#a8743a" stroke="${K}" stroke-width="3"/>`}g+=card('YÜNLER DÖKÜLÜR',640,110,48,t,W(52,'dökülüyor'))}
 return g}
function sAdult(t){let g='';
 if(t<ST[54]){g+=desert(t,{});g+=camel(450,650,1.05,t,{});g+=camel(860,650,.6,t,{calf:1,flip:true});g+=heart(700,330,1,t,W(53,'köşeğin'));g+=card('5 YAŞ',1080,110,46,t,ST[53]+.2,{until:W(53,'Altı yedi')});g+=card('YETİŞKİN',540,110,50,t,W(53,'yetişkin'),{until:W(53,'Altı yedi')});g+=card('6-7 YAŞ: TAM BOY',640,110,46,t,W(53,'Altı yedi'))}
 else{g+=rays('#ffd08a','#ffc06a',t);g+=camel(640,690,1,t,{});const n=Math.round(lerp(0,40,ph(t,ST[54]+.2,W(54,'Kırk')+.6)));g+=big(n+' YIL',640,170,110,t,ST[54]+.2,'#fff')}
 return g}
function sWorld(t){let g='';
 if(t<ST[56]){const bz=t>W(55,'buz gibi');g+=`<defs><clipPath id="lh"><rect width="640" height="720"/></clipPath><clipPath id="rh"><rect x="640" width="640" height="720"/></clipPath></defs>`;
  g+=`<g clip-path="url(#lh)">${desert(t,{})}${camel(330,650,.75,t,{})}</g><g clip-path="url(#rh)">${desert(t,{snow:t>W(55,'Asya')?1:0})}${camel(960,650,.75,t,{two:1,wool:bz,col:'#b98a52'})}</g><line x1="640" y1="0" x2="640" y2="720" stroke="${K}" stroke-width="8"/>`;
  g+=card('TEK HÖRGÜÇ',320,110,44,t,ST[55]+.2);g+=card('İKİ HÖRGÜÇ',960,110,44,t,W(55,'iki hörgüçlü'));if(t>W(55,'Asya'))g+=card('ASYA',960,200,40,t,W(55,'Asya'))}
 else{g+=`<rect width="1280" height="720" fill="#5ab8e0"/>`;for(let i=0;i<8;i++)g+=`<path d="M${(i*190+t*20)%1400-60},${80+i*80} q20,-10 40,0" fill="none" stroke="#bfe6f5" stroke-width="5"/>`;
  g+=`<path d="M300,330 Q340,220 470,240 Q520,170 600,200 Q640,150 700,210 Q760,130 820,230 Q900,250 960,330 Q1010,440 920,540 Q860,600 760,560 Q700,610 620,560 Q540,520 460,550 Q360,560 330,480 Q270,420 300,330Z" fill="#e8b04a" stroke="${K}" stroke-width="6"/>`;
  for(let i=0;i<4;i++)g+=camel(((420+i*130+(t-ST[56])*30)%560)+380,430+(i%2)*60,.22,t,{walk:1,ph:i});g+=card('AVUSTRALYA',640,110,50,t,W(56,'Avustralya'));if(t>W(56,'yabani'))g+=card('YABANİ DEVELER',640,640,44,t,W(56,'yabani'))}
 return g}
const REC=[[sStand,()=>E(6)-.3,58,'Minik'],[sStorm,()=>W(14,'Ama endişelenme')+.6,58,'kum fırtınalarına'],[sFood,()=>W(21,'dikenli')+.8,58,'dikenli'],[sHump2,()=>W(27,'yağ deposu')+.8,59,'Hörgücünde'],[sOasis,()=>W(42,'yüz litreden')+.6,59,'vahada']];
function sRecap(t){let g=bgFlat('#fff3d6','#ffe9b8',t);const sc=t<ST[59]-.3?58:59;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const ww=380,hh=ww*9/16,x=(1280-arr.length*410)/2+i*410+15,y=220;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,100,50,t,ST[57]);return g}
function sProtect(t){let g='';
 if(t<ST[61]){const ab=W(60,'ama iki');if(t<ab){g+=desert(t,{});for(let i=0;i<12;i++)g+=camel(120+(i%6)*210,470+Math.floor(i/6)*190,.32,t,{ph:i,walk:1});g+=card('EVCİL DEVE: ÇOK!',640,110,46,t,ST[60]+.2)}
  else{g+=desert(t,{snow:.6});g+=camel(600,650,.9,t,{two:1,col:'#b98a52'});g+=qmark(1000,320,1,t,ab+.3);g+=card('YABANİ İKİ HÖRGÜÇLÜ: ÇOK AZ!',640,110,38,t,ab,{bg:'#ffb3b3'});if(t>W(60,'korunmazsa'))g+=`<g transform="translate(240,300) scale(${1.4*pop(t,W(60,'korunmazsa'),.4)})"><path d="M0,-50 L44,-30 L40,20 Q20,50 0,60 Q-20,50 -40,20 L-44,-30Z" fill="#3a7bd5" stroke="${K}" stroke-width="5"/><path d="M-14,6 l10,12 l22,-24" stroke="#fff" stroke-width="7" fill="none"/></g>`}}
 else{g+=bgFlat('#e8f4ff','#d6ebff',t);const off=W(61,'boşa');const on=1-ph(t,off+.5,off+1.2);g+=faucet(600,240,1.3,t,on);g+=hand(560,lerp(380,170,ph(t,off,off+.6)),.8);if(on<.1)g+=heart(880,420,1.5,t,off+1.2)+drop(720,560,1.2);g+=card('HER DAMLA DEĞERLİ',640,110,46,t,W(61,'her damlanın'))}
 return g}
function sFinal(t){const a=ST[62];const C=[[a-.3,640,330,.7],[ST[63],640,380,1],[E(63)+1,700,380,1.1]];
 let g=cam(C,t,desert(t,{dusk:1,inner:camel(lerp(380,700,ph(t,a,E(63)+1)),640,.9,t,{walk:1})+camel(lerp(80,400,ph(t,a,E(63)+1)),640,.55,t,{calf:1,walk:1,ph:1})}));
 g+=card('DURDURAMAZ!',640,110,50,t,W(62,'durduramaz'),{until:ST[63]});g+=card('SEN BİR DEVESİN!',640,110,50,t,W(63,'Çünkü sen'),{bg:'#ffd34d'});return g}
function kartResmi(){const t=20;return `${desert(t,{dusk:1})}${camel(470,700,1,t,{})}${camel(900,700,.62,t,{calf:1,flip:true})}${big('SEN BİR DEVESİN!',640,130,76,t,0,'#ffd34d')}`}

// ================= kurgu =================
const SH=[[0,sBirth],[B(4),sStand,'fade'],[B(7),sKosek,'push'],[B(8),sHump,'iris'],[B(11),sHerd,'fade'],[B(14),sStorm,'fade'],[B(20),sFood,'fade'],[B(25),sHump2,'push'],
 [B(30),sJourney,'fade'],[B(32),sFeet,'iris'],[B(36),sWater,'push'],[B(41),sOasis,'fade'],[B(45),sBig,'push'],[B(48),sPeople,'fade'],[B(51),sWool,'fade'],[B(53),sAdult,'push'],
 [B(55),sWorld,'iris'],[B(57),sRecap,'iris'],[B(60),sProtect,'fade'],[B(62),sFinal,'fade']];
