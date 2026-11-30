// ================= timsah (Nil timsahı, Crocodylus niloticus) =================
const at=t=>{let i=1;while(i<DUR.length&&t>=ST[i+1]-.3)i++;return i};
const f1=v=>(+v).toFixed(1);
const YL='#ffd34d',RD='#ffb3b3',GR='#bff0d8',BL='#cfe9ff';
const CR='#6b8e3a',CRB='#e0d89a',CRY='#8aa64a';
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function person(x,y,s,c='#5aa5c9',o={}){const arm=o.point?`<path d="M30,-160 L90,-150" stroke="${K}" stroke-width="16" stroke-linecap="round"/>`:'';
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="#5a3a22"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/>${arm}</g>`}
const rp=(px,py,cx,cy,a)=>{const r=a*Math.PI/180,dx=px-cx,dy=py-cy;return [cx+dx*Math.cos(r)-dy*Math.sin(r),cy+dx*Math.sin(r)+dy*Math.cos(r)]};
const bz=(a,b,c,u)=>(1-u)*(1-u)*a+2*(1-u)*u*b+u*u*c;

// ---- timsah (yandan, sağa bakar). origin: karın altı, yer.
// o: open(0..1), swim(0..1), walk, high, baby, col, flip, rot, op, memb(0..1), glow, sleep, snout('wide'|'thin'), spots, belly, dots, sp, ph, stomach, stones
function croc(x,y,s,t,o={}){const c=o.col||(o.baby?CRY:CR),cd=lc(c,'#000000',.35),bl=o.belly||CRB;
 const sw=o.swim||0,w=Math.sin(t*(o.sp||4)+(o.ph||0))*30*sw,H=o.high?40:0,by=-H;
 const L=o.snout==='thin'?1.55:o.snout==='wide'?.85:1,Th=o.snout==='thin'?.6:o.snout==='wide'?1.15:1,eS=o.baby?1.35:1;
 let g='';
 const leg=(lx,far)=>{const col=far?cd:c;if(sw>.5)return `<ellipse cx="${lx-34}" cy="${-34+by}" rx="38" ry="12" fill="${col}" stroke="${K}" stroke-width="4" transform="rotate(12 ${lx-34} ${-34+by})"/>`;
  const st=o.walk?Math.sin(t*7+(far?Math.PI:0)+lx*.02)*16:0;
  return `<path d="M${lx},${-30+by} L${f1(lx+st)},-10" stroke="${K}" stroke-width="36" stroke-linecap="round"/><path d="M${lx},${-30+by} L${f1(lx+st)},-10" stroke="${col}" stroke-width="25" stroke-linecap="round"/><ellipse cx="${f1(lx+st+12)}" cy="-6" rx="26" ry="9" fill="${col}" stroke="${K}" stroke-width="4"/>`};
 g+=leg(-50,1)+leg(100,1);
 // kuyruk
 const T0=[-100,-84+by],T1=[-235,-64+by+w*.5],T2=[-370,-30+by+w],B0=[-100,-12+by],B1=[-235,-24+by+w*.5];
 g+=`<path d="M${T0[0]},${T0[1]} Q${T1[0]},${f1(T1[1])} ${T2[0]},${f1(T2[1])} Q${B1[0]},${f1(B1[1])} ${B0[0]},${B0[1]}Z" fill="${c}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 for(let k=0;k<7;k++){const u=.08+k*.12,px=bz(T0[0],T1[0],T2[0],u),py=bz(T0[1],T1[1],T2[1],u),h=16*(1-u*.8);g+=`<path d="M${f1(px-10)},${f1(py+3)} L${f1(px)},${f1(py-h)} L${f1(px+10)},${f1(py+3)}Z" fill="${cd}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`}
 if(o.baby)for(let k=0;k<4;k++){const u=.2+k*.17,px=bz(T0[0],T1[0],T2[0],u),py=bz(T0[1],T1[1],T2[1],u),pb=bz(B0[1],B1[1],T2[1],u);g+=`<path d="M${f1(px)},${f1(py+4)} L${f1(px+4)},${f1(pb-4)}" stroke="${cd}" stroke-width="12" stroke-linecap="round"/>`}
 // gövde
 g+=`<ellipse cx="10" cy="${-48+by}" rx="142" ry="44" fill="${c}" stroke="${K}" stroke-width="${SW}"/>`;
 g+=`<path d="M-118,${-26+by} Q10,${4+by} 140,${-26+by}" fill="none" stroke="${bl}" stroke-width="14" stroke-linecap="round"/>`;
 if(o.stomach){g+=`<circle cx="20" cy="${-46+by}" r="34" fill="#ffd6a0" stroke="${K}" stroke-width="4"/>`;for(let i=0;i<5;i++){const q=((t*.8+i/5)%1);g+=`<circle cx="${f1(4+i*8)}" cy="${f1(-40+by-q*20)}" r="${3+i%2*2}" fill="#9be06a" opacity="${f1(1-q)}"/>`}}
 if(o.stones){g+=`<circle cx="20" cy="${-46+by}" r="34" fill="#ffe0c8" stroke="${K}" stroke-width="4"/>`;[[8,-50],[28,-38],[30,-58],[12,-34]].forEach(([a,b])=>g+=`<ellipse cx="${a}" cy="${b+by}" rx="9" ry="7" fill="#9a9a9a" stroke="${K}" stroke-width="3"/>`)}
 for(let i=0;i<9;i++){const cx=-100+i*26,u=(cx-10)/142,cy=-48+by-44*Math.sqrt(Math.max(0,1-u*u));g+=`<circle cx="${cx}" cy="${f1(cy+4)}" r="${o.plates?11:8}" fill="${o.plates?'#e8d070':cd}" stroke="${K}" stroke-width="3"/>`}
 if(o.baby)[-80,-30,20,70].forEach(px=>g+=`<path d="M${px},${-82+by} q6,30 0,56" stroke="${cd}" stroke-width="12" fill="none" stroke-linecap="round"/>`);
 else[[-60,-56],[0,-66],[60,-54],[-20,-40],[40,-38]].forEach(([a,b])=>g+=`<circle cx="${a}" cy="${b+by}" r="5" fill="${cd}" opacity=".6"/>`);
 g+=leg(-80,0)+leg(72,0);
 // kafa
 const hx=140,hy=-50+by,tip=170*L,op=o.open||0,ua=-op*30,la=op*14;
 const ut=rp(hx+tip,hy,hx,hy,ua),lt=rp(hx+tip,hy+6,hx,hy,la);
 if(op>.02)g+=`<path d="M${hx-6},${hy} L${f1(ut[0])},${f1(ut[1])} L${f1(lt[0])},${f1(lt[1])}Z" fill="#e88a8a" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`+(o.flap?`<ellipse cx="${hx+16}" cy="${hy}" rx="10" ry="${f1(18*op)}" fill="#c84a5a" stroke="${K}" stroke-width="3"/>`:'');
 let lw=`<path d="M${hx-14},${hy-2} L${f1(hx+tip)},${hy+2} Q${f1(hx+tip+12)},${hy+10} ${f1(hx+tip-6)},${f1(hy+16*Th)} L${hx+14},${f1(hy+26*Th)} Q${hx-16},${hy+22} ${hx-14},${hy-2}Z" fill="${c}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 for(let xx=hx+26;xx<hx+tip-8;xx+=22)lw+=`<path d="M${f1(xx)},${hy+3} l6,-13 l6,13Z" fill="#fff" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`;
 if(o.dots)for(let xx=hx+20;xx<hx+tip-10;xx+=18)lw+=`<circle cx="${f1(xx)}" cy="${f1(hy+14*Th)}" r="4" fill="${K}"/>`;
 g+=`<g transform="rotate(${f1(la)} ${hx} ${hy})">${lw}</g>`;
 let uw=`<path d="M${hx-34},${hy+4} Q${hx-26},${f1(hy-52*Th)} ${hx+50},${f1(hy-46*Th)} L${f1(hx+tip-20)},${f1(hy-24*Th)} Q${f1(hx+tip+16)},${f1(hy-22*Th)} ${f1(hx+tip+8)},${hy} L${hx-34},${hy+6}Z" fill="${c}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 for(let xx=hx+16;xx<hx+tip-6;xx+=22)uw+=`<path d="M${f1(xx)},${hy-1} l6,14 l6,-14Z" fill="#fff" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`;
 const nr=o.snout==='thin'?16:10;uw+=`<circle cx="${f1(hx+tip-6)}" cy="${f1(hy-24*Th)}" r="${nr}" fill="${c}" stroke="${K}" stroke-width="4"/><ellipse cx="${f1(hx+tip-4)}" cy="${f1(hy-28*Th)}" rx="4" ry="3" fill="${K}"/>`;
 uw+=`<path d="M${hx+4},${f1(hy-36*Th)} q10,-6 20,0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 const ex=hx+46,ey=hy-48*Th;uw+=`<circle cx="${ex}" cy="${f1(ey)}" r="${f1(22*eS)}" fill="${c}" stroke="${K}" stroke-width="${SW}"/>`;
 if(o.sleep)uw+=`<path d="M${f1(ex-12*eS)},${f1(ey-2)} q${f1(12*eS)},10 ${f1(24*eS)},0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 else{const blk=Math.sin(t*1.1+(o.ph||0))>.985;
  if(o.glow)uw+=`<circle cx="${ex}" cy="${f1(ey-2)}" r="${f1(30*eS)}" fill="#ff4a3a" opacity=".35"/>`;
  uw+=blk?`<path d="M${f1(ex-12*eS)},${f1(ey-2)} h${f1(24*eS)}" stroke="${K}" stroke-width="4"/>`:`<circle cx="${ex}" cy="${f1(ey-2)}" r="${f1(14*eS)}" fill="${o.glow?'#ff5a3a':'#e8d14a'}" stroke="${K}" stroke-width="3"/><ellipse cx="${ex+2}" cy="${f1(ey-2)}" rx="${f1(3.5*eS)}" ry="${f1(11*eS)}" fill="${K}"/><circle cx="${f1(ex+5*eS)}" cy="${f1(ey-8*eS)}" r="3" fill="#fff"/>`;
  if(o.memb>0)uw+=`<ellipse cx="${f1(ex+14*eS*(1-o.memb))}" cy="${f1(ey-2)}" rx="${f1(15*eS*o.memb)}" ry="${f1(15*eS)}" fill="#bfe6ff" opacity=".75" stroke="#5aa5e8" stroke-width="2"/>`}
 g+=`<g transform="rotate(${f1(ua)} ${hx} ${hy})">${uw}</g>`;
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})" opacity="${o.op??1}">${g}</g>`}
// su yüzeyi örtüsü (timsahın üstüne çizilir)
function waterOver(y0,t,o={}){const c=o.col||'#4a9ab0';return `<path d="M0,${y0} ${[...Array(9)].map((_,i)=>`Q${i*160+80},${f1(y0+Math.sin(t*2+i)*8-10)} ${(i+1)*160},${y0}`).join(' ')} V720 H0Z" fill="${c}" opacity="${o.op??.88}" stroke="${K}" stroke-width="4"/><path d="M40,${y0+30} h120 M500,${y0+50} h90 M900,${y0+28} h140" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>`}
// ---- arka planlar
function acacia(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 L-6,-120 M-4,-90 L-50,-150 M-4,-100 L40,-160" stroke="#6a4a2a" stroke-width="16" stroke-linecap="round"/><ellipse cx="-10" cy="-170" rx="120" ry="34" fill="#5a9a3a" stroke="${K}" stroke-width="5"/></g>`}
function bank(t,o={}){const sky=o.night?'#1d2a4a':o.dusk?'#f4a86a':o.morning?'#ffd8a8':'#bfe6ff';let g=`<rect width="1280" height="720" fill="${sky}"/>`;
 if(o.night)g+=stars(t,26)+moon(1100,100,40);else if(o.morning)g+=`<circle cx="1080" cy="${f1(300-ph(t,ST[o.mi||1],ST[o.mi||1]+4)*120)}" r="70" fill="#ffb84d" stroke="${K}" stroke-width="5"/>`;else if(o.dusk)g+=`<circle cx="1050" cy="250" r="80" fill="#ff8a4d" stroke="${K}" stroke-width="5"/>`;else g+=`<circle cx="1120" cy="100" r="56" fill="#ffd34d" stroke="${K}" stroke-width="5"/><ellipse cx="220" cy="100" rx="90" ry="30" fill="#fff"/><ellipse cx="280" cy="80" rx="60" ry="30" fill="#fff"/>`;
 g+=`<path d="M0,330 Q320,290 640,320 T1280,310 V720 H0Z" fill="${o.night?'#3a3a2a':'#d8c070'}" stroke="${K}" stroke-width="5"/>`;
 if(!o.notree)g+=acacia(180,340,.9)+acacia(1150,330,.7);
 g+=`<path d="M0,${o.wl||470} Q320,${(o.wl||470)-20} 640,${o.wl||470} T1280,${(o.wl||470)-6} V720 H0Z" fill="${o.night?'#1e3a5a':'#5a9ab0'}" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<4;i++){const q=((t*.3+i/4)%1);g+=`<ellipse cx="${200+i*280}" cy="${(o.wl||470)+60+(i%2)*60}" rx="${f1(30+q*60)}" ry="${f1(6+q*12)}" fill="none" stroke="#fff" stroke-width="3" opacity="${f1(.6*(1-q))}"/>`}
 for(let i=0;i<10;i++){const x=40+i*135;g+=`<path d="M${x},${336+(i%3)*8} q${f1(Math.sin(t+i)*6)},-40 ${f1(Math.sin(t+i)*8+6)},-48" stroke="#a89040" stroke-width="7" fill="none" stroke-linecap="round"/>`}
 return g}
function sandBg(t,o={}){let g=`<rect width="1280" height="720" fill="${o.night?'#1d2a4a':'#bfe6ff'}"/>`;if(!o.night)g+=`<circle cx="1120" cy="90" r="50" fill="#ffd34d" stroke="${K}" stroke-width="5"/>`;else g+=stars(t,20);
 g+=`<path d="M0,300 Q640,260 1280,300 V720 H0Z" fill="#e8cf8a" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<30;i++)g+=`<circle cx="${(i*197)%1280}" cy="${330+(i*71)%380}" r="${2+i%3}" fill="#c8a860"/>`;return g}
function under(t,o={}){let g=`<defs><linearGradient id="uw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.dark?'#2a5a5a':'#7ac0b0'}"/><stop offset="1" stop-color="${o.dark?'#14302e':'#3a7a6a'}"/></linearGradient></defs><rect width="1280" height="720" fill="url(#uw)"/>`;
 if(!o.dark)for(let i=0;i<5;i++)g+=`<path d="M${120+i*260},0 L${200+i*260},0 L${f1(120+i*260+Math.sin(t*.5+i)*40)},720 L${20+i*260},720Z" fill="#ffffff" opacity=".07"/>`;
 g+=`<path d="M0,650 Q200,620 420,650 T860,640 T1280,650 V720 H0Z" fill="#6a5238" stroke="${K}" stroke-width="5"/>`;
 [[80,1],[220,.7],[1080,.9],[1200,.6]].forEach(([wx,ws],i)=>{const sw=Math.sin(t*1.2+i)*18;g+=`<path d="M${wx},660 Q${f1(wx-30+sw)},${f1(660-160*ws)} ${f1(wx+sw*1.5)},${f1(660-320*ws)}" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M${wx},660 Q${f1(wx-30+sw)},${f1(660-160*ws)} ${f1(wx+sw*1.5)},${f1(660-320*ws)}" fill="none" stroke="#5a9a4a" stroke-width="12" stroke-linecap="round"/>`});
 for(let i=0;i<6;i++){const q=((t*.25+i/6)%1);g+=`<circle cx="${f1(150+i*190+Math.sin(t*2+i)*10)}" cy="${f1(660-q*680)}" r="${6+i%3*3}" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>`}
 if(o.surf)g+=`<path d="M0,0 H1280 V50 Q1120,70 960,50 T640,50 T320,50 T0,50Z" fill="#cfeef8" opacity=".85"/>`;return g}
function mound(x,y,s,o={}){let g=`<path d="M-220,0 Q-150,-130 0,-140 Q150,-130 220,0Z" fill="#d8b870" stroke="${K}" stroke-width="6"/>`;
 if(o.cut){g+=`<path d="M-160,-6 Q-110,-100 0,-108 Q110,-100 160,-6Z" fill="#b8955a" stroke="${K}" stroke-width="4"/>`;const n=o.n??12;for(let i=0;i<n;i++){const a=i%4,b=Math.floor(i/4);g+=egg(-75+a*50+(b%2)*24,-14-b*30,.55,0,{})}}
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
// ---- diğer hayvanlar
function monitor(x,y,s,t){const w=Math.sin(t*4)*10;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-20 Q-160,${f1(-10+w)} -240,${f1(10+w)}" fill="none" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M-60,-20 Q-160,${f1(-10+w)} -240,${f1(10+w)}" fill="none" stroke="#7a7a4a" stroke-width="16" stroke-linecap="round"/><path d="M-40,-14 l-20,30 M40,-14 l20,30" stroke="${K}" stroke-width="14" stroke-linecap="round"/><ellipse cx="0" cy="-28" rx="80" ry="28" fill="#7a7a4a" stroke="${K}" stroke-width="5"/><circle cx="-30" cy="-34" r="5" fill="#e8d870"/><circle cx="10" cy="-40" r="5" fill="#e8d870"/><circle cx="40" cy="-30" r="5" fill="#e8d870"/><ellipse cx="100" cy="-36" rx="40" ry="18" fill="#7a7a4a" stroke="${K}" stroke-width="5"/><circle cx="112" cy="-42" r="4" fill="${K}"/><path d="M138,-34 l22,-4 m-22,4 l22,6" stroke="#e04f5f" stroke-width="4"/></g>`}
function heron(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-10,0 L-20,140 M10,0 L20,140" stroke="${K}" stroke-width="8"/><ellipse cx="0" cy="-30" rx="70" ry="44" fill="#b8c4d0" stroke="${K}" stroke-width="5"/><path d="M40,-50 Q70,-130 40,-170" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M40,-50 Q70,-130 40,-170" fill="none" stroke="#dfe6ee" stroke-width="13" stroke-linecap="round"/><circle cx="44" cy="-178" r="22" fill="#dfe6ee" stroke="${K}" stroke-width="5"/><path d="M62,-184 L130,-170 L62,-168Z" fill="#f0b030" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="-182" r="4" fill="${K}"/></g>`}
function eagle(x,y,s,t){const f=Math.sin(t*6)*30;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-10,0 Q-80,${f1(-40-f)} -160,${f1(-20-f)} Q-90,10 -10,20Z" fill="#6a4a2a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M10,0 Q80,${f1(-40-f)} 160,${f1(-20-f)} Q90,10 10,20Z" fill="#6a4a2a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="0" cy="10" rx="34" ry="44" fill="#7a5232" stroke="${K}" stroke-width="5"/><circle cx="0" cy="-34" r="26" fill="#fff" stroke="${K}" stroke-width="5"/><path d="M-6,-28 l6,20 l6,-20Z" fill="#f0b030" stroke="${K}" stroke-width="3"/><circle cx="-9" cy="-38" r="4" fill="${K}"/><circle cx="9" cy="-38" r="4" fill="${K}"/></g>`}
function fish(x,y,s,o={}){return `<g transform="translate(${f1(x)},${f1(y)}) scale(${o.flip?-s:s},${s})"><path d="M-60,0 Q0,-40 50,0 Q0,40 -60,0Z M-60,0 L-100,-30 L-100,30Z" fill="${o.c||'#f0a040'}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="30" cy="-6" r="5" fill="${K}"/></g>`}
function bug(x,y,s,t){const w=Math.sin(t*40)*.5+.5;return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})"><ellipse cx="-14" cy="-14" rx="22" ry="${f1(8+w*4)}" fill="#eef8ff" fill-opacity=".8" stroke="${K}" stroke-width="3" transform="rotate(-30 -14 -14)"/><ellipse cx="14" cy="-14" rx="22" ry="${f1(8+w*4)}" fill="#eef8ff" fill-opacity=".8" stroke="${K}" stroke-width="3" transform="rotate(30 14 -14)"/><ellipse rx="12" ry="20" fill="#3a4a5a" stroke="${K}" stroke-width="3"/><circle cy="-20" r="10" fill="#c84a3a" stroke="${K}" stroke-width="3"/></g>`}
function frogM(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-40" rx="60" ry="40" fill="#7bb84a" stroke="${K}" stroke-width="5"/><circle cx="-26" cy="-80" r="18" fill="#7bb84a" stroke="${K}" stroke-width="5"/><circle cx="26" cy="-80" r="18" fill="#7bb84a" stroke="${K}" stroke-width="5"/><circle cx="-26" cy="-80" r="8" fill="${K}"/><circle cx="26" cy="-80" r="8" fill="${K}"/><path d="M-30,-50 q30,16 60,0" stroke="${K}" stroke-width="4" fill="none"/></g>`}
function quad(x,y,s,t,o={}){const c=o.zebra?'#fff':'#c8884a',dr=o.drink||0,ny=lerp(-200,-90,dr),nx=lerp(110,140,dr);let st='';
 if(o.zebra)st=[-60,-30,0,30,60].map(a=>`<path d="M${a},-150 q8,30 0,60" stroke="${K}" stroke-width="10" fill="none"/>`).join('');
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${o.flip?-s:s},${s})"><path d="M-60,-110 L-66,0 M-30,-110 L-26,0 M50,-110 L46,0 M74,-110 L80,0" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M-60,-110 L-66,0 M-30,-110 L-26,0 M50,-110 L46,0 M74,-110 L80,0" stroke="${c}" stroke-width="9" stroke-linecap="round"/><ellipse cx="0" cy="-130" rx="100" ry="44" fill="${c}" stroke="${K}" stroke-width="5"/>${st}<path d="M80,-150 L${f1(nx)},${f1(ny)}" stroke="${K}" stroke-width="40" stroke-linecap="round"/><path d="M80,-150 L${f1(nx)},${f1(ny)}" stroke="${c}" stroke-width="30" stroke-linecap="round"/><ellipse cx="${f1(nx+20)}" cy="${f1(ny+10)}" rx="36" ry="20" fill="${c}" stroke="${K}" stroke-width="5" transform="rotate(${f1(30+dr*40)} ${f1(nx+20)} ${f1(ny+10)})"/>${o.zebra?'':`<path d="M${f1(nx)},${f1(ny-10)} q-10,-40 6,-60 M${f1(nx+14)},${f1(ny-10)} q0,-40 18,-56" stroke="${K}" stroke-width="7" fill="none" stroke-linecap="round"/>`}<circle cx="${f1(nx+16)}" cy="${f1(ny+2)}" r="5" fill="${K}"/><path d="M-100,-140 q-30,20 -20,60" stroke="${K}" stroke-width="7" fill="none"/></g>`}
function birdS(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-10,30 l-6,30 M10,30 l6,30" stroke="${K}" stroke-width="6"/><ellipse cx="0" cy="0" rx="60" ry="44" fill="#5aa5e8" stroke="${K}" stroke-width="5"/><path d="M-20,-10 Q-60,10 -30,30 Q0,20 -20,-10Z" fill="#3a85c8" stroke="${K}" stroke-width="4"/><circle cx="44" cy="-34" r="28" fill="#5aa5e8" stroke="${K}" stroke-width="5"/><path d="M68,-38 l30,8 l-30,8Z" fill="#f0b030" stroke="${K}" stroke-width="4"/><circle cx="52" cy="-40" r="5" fill="${K}"/></g>`}
function dino(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200,-60 Q-100,-140 0,-120 Q60,-110 100,-200 Q110,-250 150,-250 Q180,-246 170,-220 Q130,-200 120,-110 Q110,-40 60,-40 L60,0 L30,0 L30,-36 L-40,-36 L-40,0 L-70,0 L-70,-40 Q-140,-40 -200,-60Z" fill="#8a7ab0" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><circle cx="156" cy="-236" r="5" fill="${K}"/></g>`}
function car(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200,-30 L-200,-90 Q-190,-110 -120,-110 L-80,-170 L80,-170 L130,-110 Q200,-110 200,-80 L200,-30Z" fill="#e04f5f" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-60,-160 L-90,-114 L-6,-114 L-6,-160Z M10,-160 L10,-114 L110,-114 L74,-160Z" fill="#cfe9ff" stroke="${K}" stroke-width="4"/><circle cx="-120" cy="-24" r="34" fill="#333" stroke="${K}" stroke-width="5"/><circle cx="120" cy="-24" r="34" fill="#333" stroke="${K}" stroke-width="5"/></g>`}
function crown(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-50,0 L-60,-60 L-30,-30 L0,-70 L30,-30 L60,-60 L50,0Z" fill="#ffd34d" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="0" cy="-20" r="8" fill="#e04f5f"/></g>`}
function thermo(x,y,p){return `<g transform="translate(${x},${y})"><rect x="-18" y="-140" width="36" height="200" rx="18" fill="#fffdf6" stroke="${K}" stroke-width="5"/><circle cy="80" r="34" fill="${p>.5?'#e04f5f':'#5aa5e8'}" stroke="${K}" stroke-width="5"/><rect x="-9" y="${f1(60-180*p)}" width="18" height="${f1(180*p+10)}" fill="${p>.5?'#e04f5f':'#5aa5e8'}"/></g>`}
function notes(x,y,t,a,txt='♪'){if(t<a)return '';return [0,1,2].map(i=>{const q=((t*.7+i/3)%1);return `<text x="${f1(x+Math.sin(q*6+i)*30+i*30)}" y="${f1(y-q*140)}" font-size="${44+i*6}" fill="#ffd34d" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${f1(1-q)}">${txt}</text>`}).join('')}
function zz(x,y,t){return [0,1,2].map(i=>{const q=((t*.6+i/3)%1);return `<text x="${f1(x+q*60)}" y="${f1(y-q*90)}" font-size="${40+i*10}" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${f1(1-q)}">Z</text>`}).join('')}
function ripples(x,y,t,n=3,col='#fff'){let g='';for(let i=0;i<n;i++){const q=((t*.6+i/n)%1);g+=`<ellipse cx="${x}" cy="${y}" rx="${f1(20+q*160)}" ry="${f1(6+q*40)}" fill="none" stroke="${col}" stroke-width="4" opacity="${f1(1-q)}"/>`}return g}
function popIn(x,y,t,a,inner){const p=pop(t,a,.4);if(p<=0)return '';return `<g transform="translate(${x},${y}) scale(${f1(p)}) translate(${-x},${-y})">${inner}</g>`}
function circ(x,y,r,c){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${K}" stroke-width="5"/>`}
function panel(x,y,w,h,c){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${c}" stroke="${K}" stroke-width="6"/>`}

function LBL(t){const L=[[10,'GİRİŞ'],[15,'SEVİYE 1'],[23,'SEVİYE 2'],[29,'SEVİYE 3'],[35,'SEVİYE 4'],[38,'SEVİYE 5'],[42,'SEVİYE 6'],[50,'SEVİYE 7'],[58,'SEVİYE 8']];for(const [i,l] of L)if(t<B(i))return l;return 'FİNAL'}

// ================= sahneler =================
function sIntro(t){let g=bank(t);g+=croc(640,560,1,t,{open:.25+.25*Math.sin(t*1.5)});g+=waterOver(560,t,{op:.55});g+=big('TİMSAH!',640,190,110,t,ST[1]+.6,YL);return g}
function sEgg(t){const n=at(t);let g='';
 if(n===2){g+=bgFlat('#fff3d6','#ffe9b8',t);g+=egg(760,520,4*pop(t,ST[2],.6)+.01,t,{});if(t>W(2,'tavuk'))g+=egg(420,520,2.6*pop(t,W(2,'tavuk'),.5)+.01,t,{})+card('TAVUK',420,590,32,t,W(2,'tavuk'))+card('TİMSAH',760,590,32,t,W(2,'tavuk')+.3,{bg:GR});
  g+=card('SERT KABUKLU YUMURTA',640,90,46,t,W(2,'sert kabuklu'),{bg:YL})}
 else if(n===3){g+=sandBg(t);g+=`<path d="M0,620 Q640,580 1280,620 V720 H0Z" fill="#5a9ab0" stroke="${K}" stroke-width="5"/>`;g+=mound(640,560,1.6,{cut:1,n:12});
  g+=card('NİL NEHRİ, AFRİKA',640,90,46,t,W(3,'Afrika'),{until:W(3,'elliye')-.3});if(t>W(3,'elliye')-.3)g+=card('ELLİYE YAKIN KARDEŞ!',640,90,46,t,W(3,'elliye')-.3,{bg:YL})}
 else if(n===4){g+=sandBg(t);g+=mound(420,560,1.3);g+=croc(860,600,.75,t,{});g+=clock(1120,200,.9,t,W(4,'üç ay'));
  g+=card('ANNE NÖBETTE',520,90,48,t,W(4,'nöbet')-1.2>ST[4]?ST[4]+.3:ST[4]+.3,{bg:GR});if(t>W(4,'üç ay'))g+=card('3 AY BOYUNCA',520,180,40,t,W(4,'üç ay'),{bg:YL})}
 else if(n===5){g+=bgFlat('#ffe9d6','#ffdcc0',t);g+=mound(560,620,1.5,{cut:1,n:12});g+=thermo(1080,380,.6+.1*Math.sin(t*2));
  g+=card('SICACIK YUVA',640,90,48,t,W(5,'sıcacık'),{until:W(5,'kız mı')-.3});if(t>W(5,'kız mı')-.3){g+=card('KIZ MI? ERKEK Mİ?',640,90,48,t,W(5,'kız mı')-.3,{bg:YL});g+=qmark(260,280,1,t,W(5,'kız mı'))}
  if(t>W(5,'karar'))g+=card('SICAKLIK KARAR VERİR!',640,200,40,t,W(5,'karar'),{bg:RD})}
 else if(n===6){g+=bgFlat('#ffe9f0','#ffd8e4',t);g+=egg(640,560,3.4,t,{wob:2});g+=heart(640,250,1.2,t,W(6,'kız timsah'));g+=thermo(1060,420,.5);g+=card('KIZ TİMSAH!',640,640,52,t,W(6,'kız timsah'),{bg:YL})}
 else if(n===7){g+=sandBg(t);g+=mound(640,600,1.6,{cut:1,n:12});g+=card('YAKLAŞIK 3 AY SONRA',640,90,44,t,ST[7]+.2,{until:W(7,'Iink')-.3});if(t>W(7,'Iink')-.3){g+=big('IINK! IINK!',640,150,90,t,W(7,'Iink')-.2,YL);g+=notes(860,420,t,W(7,'Iink'))}}
 else if(n===8){g+=sandBg(t);const p=ph(t,W(8,'kazıp')-.3,E(8));g+=mound(460,600,1.4*(1-p*.4),{cut:p>.3?1:0,n:12});g+=croc(900,640,.7,t,{walk:p>0&&p<1,flip:1});
  for(let i=0;i<8&&p>0&&p<1;i++){const q=((t*2+i/8)%1);g+=`<circle cx="${f1(640+q*200*Math.cos(i))}" cy="${f1(520-q*200*Math.abs(Math.sin(i+1)))}" r="8" fill="#c8a860" stroke="${K}" stroke-width="2" opacity="${f1(1-q)}"/>`}
  g+=notes(400,380,t,ST[8]);g+=card('ANNE SESİ DUYDU',640,90,48,t,W(8,'cıvıltıları'),{until:W(8,'kazıp')-.3});if(t>W(8,'kazıp')-.3)g+=card('KAZ KAZ!',640,90,52,t,W(8,'kazıp')-.3,{bg:YL})}
 else{g+=bgFlat('#fff3d6','#ffe9b8',t);const p=ph(t,W(9,'kabuğu')-.3,W(9,'yumurta dişi'));g+=eggOpen(640,660,4.2,p);
  if(p>.2)g+=croc(620,600-p*120,.45,t,{baby:1,op:p});if(t>W(9,'çıkıntıyla'))g+=ring(620+.45*306,600-p*120-.45*72,t,W(9,'çıkıntıyla'),'#e04f5f',40);
  g+=card('YUMURTA DİŞİ',640,90,50,t,W(9,'yumurta dişi'),{bg:YL})}
 return g}
function sBaby(t){const n=at(t);let g='';
 if(n===10){g+=sandBg(t);g+=croc(640,560,1.1,t,{baby:1});g+=big('MERHABA DÜNYA!',640,150,84,t,W(10,'Merhaba'),YL);if(t>W(10,'karıştan'))g+=ruler(260,1000,640,t,W(10,'karıştan'),'YAKLAŞIK 30 CM')}
 else if(n===11){g+=bgFlat('#eaf7e0','#d6efc8',t);g+=croc(560,560,1.7,t,{baby:1});
  g+=ring(940,470,t,W(11,'sivri'),'#e04f5f',70);g+=card('SİVRİ DİŞLER',640,90,48,t,W(11,'sivri'),{until:W(11,'pul pul')-.3});if(t>W(11,'pul pul')-.3){g+=ring(560,400,t,W(11,'pul pul'),'#ffd23f',90);g+=card('PUL PUL DERİ',640,90,48,t,W(11,'pul pul')-.3,{bg:GR})}}
 else if(n===12){g+=sandBg(t);const o=ph(t,W(12,'kocaman')-.3,W(12,'kocaman')+.6);g+=croc(380,640,1.6,t,{open:o});
  g+=croc(1100,660,.4,t,{baby:1,flip:1});if(t>W(12,'Korkma'))g+=big('KORKMA!',900,200,90,t,W(12,'Korkma'),YL)}
 else if(n===13){g+=sandBg(t);g+=croc(440,640,1.5,t,{open:.18});[0,1,2].forEach(i=>g+=croc(780+i*50,560-i*8,.3,t,{baby:1,col:'#b8d060',rot:-8}));
  g+=heart(1100,300,1,t,W(13,'nazikçe'));g+=card('NAZİKÇE TAŞIYOR',640,90,48,t,W(13,'nazikçe'),{until:W(13,'zarar')-.3});if(t>W(13,'zarar')-.3)g+=card('HİÇ ZARAR VERMEZ',640,90,46,t,W(13,'zarar')-.3,{bg:GR})}
 else{g+=bank(t,{wl:500});const p=ph(t,ST[14]+.2,E(14)-.5);g+=croc(lerp(200,760,p),lerp(470,560,p),.6,t,{walk:p<1,swim:p>.8?1:0});g+=waterOver(500,t,{op:.6});
  for(let i=0;i<4;i++)if(p>.5)g+=croc(900+i*90,580+(i%2)*20,.16,t,{baby:1,swim:1,ph:i});
  g+=card('NEHRE!',640,90,52,t,W(14,'nehre'),{until:W(14,'İlk yüzme')-.3});if(t>W(14,'İlk yüzme')-.3)g+=card('İLK YÜZME DERSİ!',640,90,50,t,W(14,'İlk yüzme')-.3,{bg:YL})}
 return g}
function sSwim(t){const n=at(t);let g='';
 if(n===15){g+=under(t,{surf:1});const x=((t-ST[15])*80)%1600-200;g+=croc(x,420,.8,t,{baby:1,swim:1,sp:7});
  g+=card('KUYRUKLA YÜZ!',640,620,48,t,W(15,'kuyruğunu'),{until:W(15,'Bacaklarını')-.3});if(t>W(15,'Bacaklarını')-.3)g+=card('BACAKLAR YANDA',640,620,48,t,W(15,'Bacaklarını')-.3,{bg:YL})}
 else if(n===16){g+=under(t);g+=croc(760,420,1.2,t,{baby:1,swim:1,sp:5});g+=ring(380,420,t,ST[16]+.3,'#ffd23f',120);
  g+=card('PERVANE',320,140,44,t,W(16,'pervanen'),{bg:YL});if(t>W(16,'dümenin'))g+=card('DÜMEN',960,140,44,t,W(16,'dümenin'),{bg:GR})}
 else if(n===17){g+=bank(t,{wl:420});for(let i=0;i<6;i++)g+=croc(180+i*190,560+(i%2)*60,.22,t,{baby:1,swim:1,ph:i,sp:3});g+=waterOver(560,t,{op:.25});
  g+=card('1 AYLIK',640,90,52,t,W(17,'Bir aylıksın'),{until:W(17,'yavru grubunda')-.3});if(t>W(17,'yavru grubunda')-.3)g+=card('YAVRU GRUBU',640,90,50,t,W(17,'yavru grubunda')-.3,{bg:YL})}
 else if(n===18){g+=bank(t,{wl:420});g+=croc(400,600,.8,t,{swim:1,sp:2});g+=waterOver(570,t,{op:.6});const p=ph(t,W(18,'annen hemen')-.2,E(18));g+=croc(lerp(1100,700,p),560,.22,t,{baby:1,swim:1,flip:1});
  if(t>W(18,'Tehlike'))g+=notes(1080,460,t,W(18,'Tehlike'),'!');g+=card('TEHLİKE!',640,90,52,t,W(18,'Tehlike'),{until:W(18,'annen hemen')-.3,bg:RD});if(t>W(18,'annen hemen')-.3)g+=card('ANNE YETİŞİR!',640,90,50,t,W(18,'annen hemen')-.3,{bg:GR})}
 else if(n===19){g+=bgFlat('#eef6ff','#dce9ff',t);const P=[['VARAN','varanlar',260,280,(x,y)=>monitor(x+40,y+30,.9,t)],['BALIKÇIL','balıkçıllar',640,300,(x,y)=>heron(x,y,.75)],['KARTAL','kartallar',1020,240,(x,y)=>eagle(x,y,.8,t)],['İRİ BALIK','iri balıklar',640,560,(x,y)=>fish(x,y,1.6,{flip:1,c:'#8a9aa8'})]];
  P.forEach(([l,w,x,y,f])=>{g+=popIn(x,y,t,W(19,w),f(x,y));if(t>W(19,w))g+=card(l,x,y+(y<400?150:110),32,t,W(19,w),{bg:RD})});g+=croc(1060,620,.2,t,{baby:1});g+=card('AVCILAR',640,70,44,t,ST[19]+.2)}
 else if(n===20){g+=under(t);const k=ph(t,W(20,'çoğu')-.2,W(20,'çoğu')+1.2);for(let i=0;i<20;i++){const keep=i%7===0;const op=keep?1:1-k;if(op<=0)continue;g+=croc(120+(i*157)%1040,140+(i*71)%420,.14,t,{baby:1,swim:1,ph:i,op,sp:5})}
  g+=card('ÇOK AZI BÜYÜR',640,640,46,t,W(20,'çoğu'),{until:W(20,'saklanmayı')-.3,bg:RD});if(t>W(20,'saklanmayı')-.3)g+=card('SAKLAN!',640,640,52,t,W(20,'saklanmayı')-.3,{bg:YL})}
 else if(n===21){g+=bank(t,{night:1,wl:400});g+=`<path d="M1280,230 L560,520 L620,620Z" fill="#fff6a0" opacity="${f1(.35*ph(t,W(21,'el feneri')-.2,W(21,'el feneri')+.4))}"/>`;
  [[360,540],[520,600],[700,560],[880,620]].forEach(([x,y],i)=>{const on=t>W(21,'kırmızımsı')-.3+i*.15;g+=`<circle cx="${x}" cy="${y}" r="${on?14:6}" fill="${on?'#ff4a3a':'#333'}" opacity="${on?.95:.6}"/><circle cx="${x+36}" cy="${y}" r="${on?14:6}" fill="${on?'#ff4a3a':'#333'}" opacity="${on?.95:.6}"/>`+(on?`<circle cx="${x+18}" cy="${y}" r="50" fill="#ff4a3a" opacity=".15"/>`:'')});
  g+=card('EL FENERİ',640,90,48,t,W(21,'el feneri'),{until:W(21,'kırmızımsı')-.3});if(t>W(21,'kırmızımsı')-.3)g+=card('KIRMIZI PARLAYAN GÖZLER',640,90,44,t,W(21,'kırmızımsı')-.3,{bg:RD})}
 else{g+=bgFlat('#eaf7e0','#d6efc8',t);const M=[['BÖCEK','Böcekler',300,(x,y)=>bug(x,y,1.8,t)],['KURBAĞA','kurbağalar',640,(x,y)=>frogM(x,y+60,1)],['BALIK','küçük balıklar',980,(x,y)=>fish(x,y,1.1)]];
  M.forEach(([l,w,x,f])=>{g+=popIn(x,330,t,W(22,w),f(x,330));if(t>W(22,w))g+=card(l,x,480,36,t,W(22,w))});g+=croc(640,690,.45,t,{baby:1,open:.3});g+=card('YAVRU MENÜSÜ',640,90,50,t,ST[22]+.2,{bg:YL})}
 return g}
function sHide(t){const n=at(t);let g='';
 if(n===23){g+=bank(t,{wl:400,notree:0});g+=croc(640,620,.9,t,{swim:1,sp:1});g+=waterOver(520,t,{op:.9});g+=card('6 AYLIK',640,90,52,t,W(23,'Altı aylık'),{until:W(23,'gizlenmenin')-.3});if(t>W(23,'gizlenmenin')-.3)g+=card('GİZLENME USTASI',640,90,50,t,W(23,'gizlenmenin')-.3,{bg:YL})}
 else if(n===24){g+=bgFlat('#eaf7e0','#d6efc8',t);g+=croc(160,640,2.1,t,{});const hx=160+140*2.1,hy=640-50*2.1;
  g+=popIn(hx+46*2.1,hy-48*2.1,t,W(24,'Gözlerin'),`<circle cx="${hx+46*2.1}" cy="${hy-48*2.1}" r="62" fill="none" stroke="#e04f5f" stroke-width="8"/>`)+card('GÖZ',hx+46*2.1,140,36,t,W(24,'Gözlerin'));
  g+=popIn(hx+14*2.1,hy-36*2.1,t,W(24,'kulakların'),`<circle cx="${hx+14*2.1}" cy="${hy-38*2.1}" r="34" fill="none" stroke="#ffd23f" stroke-width="8"/>`)+card('KULAK',hx-90,180,36,t,W(24,'kulakların'),{bg:YL});
  g+=popIn(hx+164*2.1,hy-24*2.1,t,W(24,'burun'),`<circle cx="${hx+164*2.1}" cy="${hy-26*2.1}" r="40" fill="none" stroke="#5aa5e8" stroke-width="8"/>`)+card('BURUN',hx+164*2.1-40,180,36,t,W(24,'burun'),{bg:BL});
  if(t>W(24,'en üstünde'))g+=card('HEPSİ KAFANIN ÜSTÜNDE!',640,690,40,t,W(24,'en üstünde'),{bg:YL})}
 else if(n===25){g+=bank(t,{wl:380,notree:1});g+=croc(560,610,1.2,t,{swim:1,sp:1});g+=waterOver(500,t,{op:.92});
  g+=tick(300,240,.8,t,W(25,'görebiliyor'))+card('GÖRÜR',300,330,34,t,W(25,'görebiliyor'));g+=tick(640,240,.8,t,W(25,'duyabiliyor'))+card('DUYAR',640,330,34,t,W(25,'duyabiliyor'));g+=tick(980,240,.8,t,W(25,'nefes'))+card('NEFES ALIR',980,330,34,t,W(25,'nefes'))}
 else if(n===26){g+=under(t,{surf:1});const p=ph(t,ST[26],W(26,'kapanıyor'));g+=croc(600,lerp(200,420,p),1.2,t,{swim:1,sp:2});
  if(t>W(26,'kapanıyor'))g+=xmark(600+1.2*304,lerp(200,420,p)-1.2*74,.6,t,W(26,'kapanıyor'))+xmark(600+1.2*154,lerp(200,420,p)-1.2*86,.5,t,W(26,'kapanıyor')+.2);
  g+=card('DAL!',640,620,52,t,W(26,'Daldığında'),{until:W(26,'kapanıyor')-.3});if(t>W(26,'kapanıyor')-.3)g+=card('BURUN VE KULAK KAPANIR',640,620,42,t,W(26,'kapanıyor')-.3,{bg:YL})}
 else if(n===27){g+=under(t);const m=ph(t,W(27,'saydam')-.2,W(27,'saydam')+.8);g+=`<g transform="translate(640,400)"><circle r="230" fill="${CR}" stroke="${K}" stroke-width="10"/><circle r="160" fill="#e8d14a" stroke="${K}" stroke-width="8"/><ellipse rx="34" ry="130" fill="${K}"/><circle cx="50" cy="-70" r="22" fill="#fff"/>${m>0?`<ellipse cx="${f1(160*(1-m))}" rx="${f1(165*m)}" ry="165" fill="#bfe6ff" opacity=".7" stroke="#5aa5e8" stroke-width="6"/>`:''}</g>`;
  g+=card('SAYDAM GÖZ KAPAĞI',640,80,46,t,W(27,'saydam'),{until:W(27,'dalgıç')-.3});if(t>W(27,'dalgıç')-.3)g+=card('DALGIÇ GÖZLÜĞÜ!',640,80,50,t,W(27,'dalgıç')-.3,{bg:YL})}
 else{g+=under(t);g+=croc(420,470,1.3,t,{swim:1,sp:2,open:.7,flap:1});const fx=420+1.3*156,fy=470-1.3*50;g+=ring(fx,fy,t,W(28,'Boğazında'),'#ffd23f',70);
  g+=card('BOĞAZ KAPAĞI',640,90,50,t,W(28,'Boğazında'),{until:W(28,'ciğerlerine')-.3});if(t>W(28,'ciğerlerine')-.3)g+=card('SU İÇERİ KAÇMAZ!',640,90,48,t,W(28,'ciğerlerine')-.3,{bg:GR})}
 return g}
function sGrow(t){const n=at(t);let g='';
 if(n===29){g+=bgFlat('#fff3d6','#ffe9b8',t);g+=croc(640,520,.85,t,{baby:1});if(t>W(29,'yarım metre'))g+=ruler(320,960,600,t,W(29,'yarım metre'),'YARIM METRE');g+=card('1 YAŞINDA',640,100,52,t,W(29,'Bir yaşına'))}
 else if(n===30){g+=bank(t,{wl:450});g+=croc(300,600,.7,t,{swim:1,sp:2});const p=ph(t,ST[30]+.3,E(30));g+=croc(lerp(640,1080,p),600,.35,t,{swim:1,baby:1,sp:5});g+=waterOver(580,t,{op:.5});
  g+=card('KENDİ BAŞINA',640,90,50,t,W(30,'kendi başının'),{bg:YL})}
 else if(n===31){g+=bgFlat('#eaf7e0','#d6efc8',t);g+=croc(600,560,1.4,t,{plates:t>W(31,'kemikten')});g+=ring(560,420,t,W(31,'kemikten'),'#e04f5f',110);
  g+=card('KEMİK PLAKALAR',640,90,48,t,W(31,'kemikten'),{until:W(31,'zırh')-.3});if(t>W(31,'zırh')-.3)g+=card('DOĞAL ZIRH!',640,90,52,t,W(31,'zırh')-.3,{bg:YL})}
 else if(n===32){g+=sandBg(t);const p=ph(t,ST[32]+.2,E(32));const sp=t>W(32,'hızlısın')-.3;g+=croc(lerp(-300,1500,p*(sp?1:.6)),600,.8,t,{walk:1,high:1});
  if(sp)for(let i=0;i<4;i++)g+=`<path d="M${f1(lerp(-300,1500,p)-420-i*30)},${520+i*22} h-120" stroke="${K}" stroke-width="6" stroke-linecap="round" opacity=".5"/>`;
  g+=card('DİMDİK YÜRÜYÜŞ',640,90,48,t,W(32,'dimdik'),{until:W(32,'hızlısın')-.3});if(t>W(32,'hızlısın')-.3)g+=card('ŞAŞIRTICI DERECEDE HIZLI!',640,90,44,t,W(32,'hızlısın')-.3,{bg:YL})}
 else if(n===33){g+=bgFlat('#eef6ff','#dce9ff',t);g+=croc(-40,600,2.4,t,{dots:1});g+=ring(-40+2.4*240,600-2.4*36,t,W(33,'minik noktalar'),'#ffd23f',120);
  g+=card('ÇENEDE BİR SIR',640,90,48,t,W(33,'Çenende'),{until:W(33,'minik noktalar')-.3});if(t>W(33,'minik noktalar')-.3)g+=card('DUYU NOKTALARI',640,90,48,t,W(33,'minik noktalar')-.3,{bg:YL});
  if(t>W(33,'kıpırtıyı'))g+=ripples(1080,300,t,3,'#5aa5e8')+card('KIPIRTIYI HİSSEDER',1000,180,32,t,W(33,'kıpırtıyı'),{bg:GR})}
 else{g+=bank(t,{night:1,wl:380});const d=W(34,'suya düşen');const bt=t<d?0:t-d;g+=croc(520,620,.9,t,{swim:1,sp:1,open:t>W(34,'hemen')?.5:0});g+=waterOver(520,t,{op:.92,col:'#1e3a5a'});
  if(t<d+.6)g+=bug(900,lerp(160,500,ph(t,d-.6,d)),1,t);else g+=ripples(900,520,t,3);g+=card('KARANLIKTA BİLE BULUR!',640,90,44,t,W(34,'hemen'),{bg:YL})}
 return g}
function sSun(t){const n=at(t);let g='';
 if(n===35){g+=bgFlat('#eef6ff','#dce9ff',t);const k=.5+.5*Math.sin((t-ST[35])*1.6);g+=thermo(1080,380,k);g+=croc(520,560,1,t,{col:lc('#5a7a9a',CR,k)});
  g+=card('SOĞUKKANLI',640,90,52,t,W(35,'soğukkanlı'),{until:W(35,'ısıtamıyor')-.3});if(t>W(35,'ısıtamıyor')-.3)g+=card('KENDİNİ ISITAMAZ',640,90,48,t,W(35,'ısıtamıyor')-.3,{bg:BL})}
 else if(n===36){g+=bank(t,{morning:1,mi:36,wl:560});g+=croc(600,520,1,t,{sleep:t<W(36,'enerjin')});if(t>W(36,'enerjin'))g+=bolt(900,260,2,t,W(36,'enerjin'))+bolt(980,320,1.4,t,W(36,'enerjin')+.3);
  g+=card('GÜNEŞLENME',640,90,50,t,W(36,'güneşleniyorsun'),{until:W(36,'enerjin')-.3});if(t>W(36,'enerjin')-.3)g+=card('ENERJİ GELDİ!',640,90,50,t,W(36,'enerjin')-.3,{bg:YL})}
 else{g+=bank(t,{wl:560});g+=`<circle cx="1120" cy="110" r="90" fill="#ffb84d" opacity=".5"/>`;g+=croc(560,520,1,t,{open:ph(t,W(37,'ağzını')-.3,W(37,'ağzını')+.5)*.8});g+=thermo(1120,400,.9);
  g+=card('AĞZI AÇIK SERİNLER',640,90,48,t,W(37,'ağzını'),{bg:BL})}
 return g}
function sHunt(t){const n=at(t);let g='';
 if(n===38){g+=bgFlat('#eaf7e0','#d6efc8',t);const M=[['BALIK','balıklar',300,(x,y)=>fish(x,y,1.3)],['KUŞ','kuşlar',640,(x,y)=>birdS(x,y,1.1)],['MEMELİ','memeliler',980,(x,y)=>quad(x-10,y+110,.7,t)]];
  M.forEach(([l,w,x,f])=>{g+=popIn(x,320,t,W(38,w),f(x,320));if(t>W(38,w))g+=card(l,x,490,36,t,W(38,w))});g+=card('3 YAŞINDA',640,90,52,t,W(38,'Üç yaşındasın'),{bg:YL})}
 else if(n===39){g+=bank(t,{wl:440});g+=croc(640,600,1,t,{swim:1,sp:.5});g+=waterOver(520,t,{op:.93});g+=clock(1100,200,.8,t,W(39,'sabırla'));
  g+=card('SABIRLA BEKLE',640,90,48,t,W(39,'sabırla'),{until:W(39,'kütük')-.3});if(t>W(39,'kütük')-.3)g+=card('KÜTÜK GİBİ!',640,90,52,t,W(39,'kütük')-.3,{bg:YL})}
 else if(n===40){g+=under(t,{surf:1});g+=croc(560,560,1,t,{swim:1,sp:.6,sleep:1});g+=zz(760,400,t);g+=clock(1100,240,.9,t,W(40,'nefesini'));
  g+=card('NEFESİNİ TUTAR',640,140,48,t,W(40,'nefesini'),{until:W(40,'bir saatten')-.3});if(t>W(40,'bir saatten')-.3)g+=card('1 SAATTEN FAZLA!',640,140,50,t,W(40,'bir saatten')-.3,{bg:YL})}
 else{g+=bank(t,{wl:500});const s0=W(41,'şimşek')-.2,p=ph(t,s0,s0+.4),jb=ph(t,s0+.1,s0+.7);g+=quad(lerp(900,1120,jb),480-Math.sin(jb*Math.PI)*80,.8,t,{drink:1-jb});
  g+=croc(lerp(380,560,p),lerp(640,560,p),1,t,{swim:p<.3?1:0,open:p>0?(t<s0+.8?.8:0):0,rot:-10*p*(1-ph(t,s0+.6,s0+1))});g+=waterOver(560,t,{op:.7});
  g+=card('SU İÇMEYE GELDİ...',640,90,46,t,W(41,'su içmeye'),{until:s0});if(t>W(41,'Hap'))g+=big('HAP!',640,170,120,t,W(41,'Hap'),YL)}
 return g}
function sJaw(t){const n=at(t);let g='';
 if(n===42){g+=rays('#fff0c8','#ffe0a0',t);const o=.8*(.5+.5*Math.cos((t-ST[42])*3));g+=croc(-60,620,2.2,t,{open:o});if(o<.1)g+=bolt(900,330,2.2,t,ST[42]+.4);g+=card('EN GÜÇLÜ ISIRIKLARDAN!',640,90,46,t,W(42,'en güçlü'),{bg:YL})}
 else if(n===43){g+=bgFlat('#eef6ff','#dce9ff',t);g+=croc(-40,640,2,t,{open:.35});
  g+=popIn(1010,250,t,W(43,'açan'),arrow(1010,330,1010,170,'#5aa5e8'))+card('AÇAN KAS: ZAYIF',1010,110,34,t,W(43,'açan'),{bg:BL});
  if(t>W(43,'kapatan'))g+=`<g transform="translate(1010,420)">${arrow(0,-60,0,130,'#e04f5f')}</g>`+card('KAPATAN KAS: ÇOK GÜÇLÜ',900,660,36,t,W(43,'kapatan'),{bg:RD})}
 else if(n===44){g+=bgFlat('#f4ece0','#e8dcc8',t);g+=croc(-20,620,2,t,{});g+=xmark(1050,200,.9,t,W(44,'çiğneyemezsin'));
  g+=card('ÇİĞNEYEMEZ!',640,90,50,t,W(44,'çiğneyemezsin'),{until:W(44,'yakalar')-.3,bg:RD});if(t>W(44,'yakalar')-.3)g+=card('YAKALA VE TUT',640,90,50,t,W(44,'yakalar')-.3,{bg:YL})}
 else if(n===45){g+=under(t);const a=(t-ST[45])*260;g+=`<g transform="translate(640,400) rotate(${f1(a)} 0 -40)">${croc(0,0,.9,t,{swim:1})}</g>`;for(let i=0;i<3;i++)g+=`<path d="M${400+i*240},${640} a80,30 0 1,1 120,0" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>`;
  g+=card('FIRIL FIRIL!',640,90,52,t,W(45,'fırıl fırıl'),{until:W(45,'ölüm yuvarlanması')-.3});if(t>W(45,'ölüm yuvarlanması')-.3)g+=card('ÖLÜM YUVARLANMASI',640,90,46,t,W(45,'ölüm yuvarlanması')-.3,{bg:YL})}
 else if(n===46){g+=bgFlat('#ffe9f0','#ffd8e4',t);g+=croc(560,580,1.5,t,{stomach:t>W(46,'asit')-.3});g+=ring(590,510,t,W(46,'asit'),'#7ad04a',80);
  g+=card('ÇİĞNEMEDEN YUT',640,90,48,t,W(46,'çiğnemeden'),{until:W(46,'asit')-.3});if(t>W(46,'asit')-.3)g+=card('GÜÇLÜ MİDE ASİDİ',640,90,48,t,W(46,'asit')-.3,{bg:GR});if(t>W(46,'kemikleri'))g+=card('KEMİKLER BİLE ERİR!',640,680,40,t,W(46,'kemikleri'),{bg:YL})}
 else if(n===47){g+=bgFlat('#f4ece0','#e8dcc8',t);g+=croc(560,580,1.5,t,{stones:1});g+=qmark(1100,260,1,t,W(47,'araştırıyor'));
  g+=card('TAŞ YUTAR',640,90,50,t,W(47,'taşlar'),{until:W(47,'araştırıyor')-.3});if(t>W(47,'araştırıyor')-.3)g+=card('NEDEN? HÂLÂ ARAŞTIRILIYOR',640,90,42,t,W(47,'araştırıyor')-.3,{bg:YL})}
 else if(n===48){g+=bgFlat('#eaf7e0','#d6efc8',t);const d=ph(t,W(48,'kırılırsa'),W(48,'kırılırsa')+1),u=ph(t,W(48,'yenisi')-.2,W(48,'yenisi')+1);
  g+=`<rect x="240" y="180" width="800" height="200" rx="40" fill="#e88a9a" stroke="${K}" stroke-width="8"/>`;
  [380,520,760,900].forEach(x=>g+=`<path d="M${x-50},380 L${x},560 L${x+50},380Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`);
  g+=`<g transform="translate(0,${f1(d*300)}) rotate(${f1(d*30)} 640 470)" opacity="${f1(1-d*.8)}"><path d="M590,380 L640,560 L690,380Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`;
  g+=`<path d="M600,${f1(300-u*-80)} L640,${f1(300+u*260)} L680,${f1(300-u*-80)}Z" fill="#fffde8" stroke="${K}" stroke-width="6" stroke-linejoin="round" opacity="${f1(.4+u*.6)}"/>`;
  g+=card('DİŞ KIRILDI',640,90,48,t,W(48,'kırılırsa'),{until:W(48,'yenisi')-.3,bg:RD});if(t>W(48,'yenisi')-.3)g+=card('YENİSİ ÇIKAR!',640,90,50,t,W(48,'yenisi')-.3,{bg:YL,until:W(48,'defalarca')-.3});if(t>W(48,'defalarca')-.3)g+=card('DEFALARCA!',640,90,52,t,W(48,'defalarca')-.3,{bg:GR})}
 else{g+=bank(t,{wl:560});g+=croc(600,520,1,t,{sleep:1});g+=zz(820,300,t);g+=clock(1100,200,.8,t,W(49,'haftalarca'));
  g+=card('KARIN TOK',640,90,50,t,W(49,'Karnın'),{until:W(49,'haftalarca')-.3});if(t>W(49,'haftalarca')-.3)g+=card('HAFTALARCA, AYLARCA',640,90,46,t,W(49,'haftalarca')-.3,{bg:YL})}
 return g}
function sAdult(t){const n=at(t);let g='';
 if(n===50){g+=rays('#eaf7c8','#d6efa8',t);g+=croc(640,520,1.05,t,{});if(t>W(50,'üç metre'))g+=ruler(260,1000,600,t,W(50,'üç metre'),'YAKLAŞIK 3 METRE');
  g+=card('10 YAŞINDA',640,90,52,t,W(50,'On yaşına'),{until:W(50,'yetişkinsin')-.3});if(t>W(50,'yetişkinsin')-.3)g+=big('YETİŞKİN!',640,140,90,t,W(50,'yetişkinsin')-.3,YL)}
 else if(n===51){g+=bank(t,{wl:500});g+=quad(360,500,.7,t,{zebra:1,drink:.3*(.5+.5*Math.sin(t))})+quad(760,490,.6,t,{flip:0,drink:.2});g+=croc(980,660,.6,t,{swim:1,sp:.5,flip:1});g+=waterOver(560,t,{op:.92});
  g+=card('ZEBRALAR, ANTİLOPLAR',640,90,46,t,W(51,'zebralar'),{until:W(51,'tetikte')-.3});if(t>W(51,'tetikte')-.3){g+=card('HEP TETİKTE!',640,90,50,t,W(51,'tetikte')-.3,{bg:YL});g+=notes(400,300,t,W(51,'tetikte'),'!')}}
 else if(n===52){g+=sandBg(t);g+=croc(560,620,1.15,t,{col:'#5a7a32'});const c=pop(t,W(52,'arabadan')-.2,.5);if(c>0)g+=`<g opacity="${f1(c)}">${car(640,330,.9)}</g>`;
  g+=card('ERKEK TİMSAH',640,90,48,t,W(52,'Erkek'),{until:W(52,'beş metreyi')-.3});if(t>W(52,'beş metreyi')-.3)g+=card('5 METREDEN UZUN!',640,90,50,t,W(52,'beş metreyi')-.3,{bg:YL})}
 else if(n===53){g+=bank(t,{wl:430});const s=W(53,'gürleme');g+=croc(640,640,1,t,{swim:1,sp:.4,col:'#5a7a32'});g+=waterOver(600,t,{op:.85});
  if(t>s)for(let i=0;i<10;i++){const q=((t*1.6+i/10)%1);g+=`<circle cx="${560+i*24}" cy="${f1(570-Math.abs(Math.sin(q*Math.PI))*90)}" r="8" fill="#bfe6ff" stroke="${K}" stroke-width="2"/>`}
  if(t>s)g+=notes(800,440,t,s,'~');g+=card('GÜRLEME!',640,90,52,t,s,{until:W(53,'damlalar')-.3});if(t>W(53,'damlalar')-.3)g+=card('DAMLALAR DANS EDİYOR!',640,90,46,t,W(53,'damlalar')-.3,{bg:YL})}
 else if(n===54){g+=sandBg(t);const p=ph(t,W(54,'yumurtalarını')-.3,E(54));g+=mound(400,600,1.3,{cut:p>0?1:0,n:Math.floor(12*p)});g+=croc(880,640,.7,t,{flip:1});
  g+=card('BİRKAÇ AY SONRA',640,90,48,t,W(54,'Birkaç ay'),{until:W(54,'kumu kazıp')-.3});if(t>W(54,'kumu kazıp')-.3)g+=card('SENİN YUVAN!',640,90,52,t,W(54,'kumu kazıp')-.3,{bg:YL})}
 else if(n===55){g+=sandBg(t,{});g+=mound(420,600,1.3);g+=croc(860,640,.75,t,{flip:1});g+=heart(420,300,1,t,ST[55]+.4);g+=card('ŞİMDİ NÖBET SENDE',640,90,48,t,W(55,'nöbet'),{bg:GR})}
 else if(n===56){g+=bgFlat('#eef6ff','#dce9ff',t);g+=popIn(320,380,t,W(56,'dinozorlar'),dino(320,520,1));g+=card('DİNOZORLAR ZAMANINDAN',640,90,46,t,W(56,'dinozorlar'),{until:W(56,'kuşlar')-.3});
  g+=croc(860,640,.55,t,{});if(t>W(56,'kuşlar')-.3){g+=popIn(1080,300,t,W(56,'kuşlar'),birdS(1080,300,1));g+=heart(980,420,.7,t,W(56,'kuşlar')+.3);g+=card('EN YAKIN AKRABA: KUŞLAR!',640,90,44,t,W(56,'kuşlar')-.3,{bg:YL})}}
 else{g+=bank(t,{dusk:1,wl:560});g+=croc(600,520,1,t,{});g+=popIn(780,345,t,W(57,'kraliçesi'),crown(788,355,.9));g+=card('YAKLAŞIK 70 YIL',640,90,50,t,W(57,'yetmiş'),{until:W(57,'kraliçesi')-.3});
  if(t>W(57,'kraliçesi')-.3)g+=card('NEHRİN KRALİÇESİ',640,90,50,t,W(57,'kraliçesi')-.3,{bg:YL})}
 return g}
const REC=[[sEgg,()=>W(3,'elliye')+.5,59,'yumurtadan'],[sBaby,()=>W(13,'nazikçe')+.5,59,'annenin ağzında'],[sHunt,()=>W(41,'Hap')+.2,59,'avcıya'],
 [sHide,()=>W(25,'nefes')+.6,60,'Gözlerin'],[sJaw,()=>ST[42]+1.2,60,'ısırığın'],[sJaw,()=>W(48,'yenisi')+.8,60,'dişlerin'],[sSun,()=>W(36,'enerjin')+.6,60,'güneşte']];
function sRecap(t){let g=bgFlat('#ffe9a0','#ffdd70',t);const sc=t<ST[60]-.3?59:60;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const ww=arr.length>3?270:320,hh=ww*9/16,gap=ww+24,x=(1280-arr.length*gap)/2+i*gap+12,y=280;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[58]);return g}
function sThreat(t){let g=bgFlat('#eef6ff','#dce9ff',t);const P=[['TİMSAH','Timsahlar',200,{}],['ALİGATÖR','aligatörler',490,{snout:'wide',col:'#4a5a3a'}],['KAYMAN','kaymanlar',790,{snout:'wide',col:'#7a8a4a'}],['GAVYAL','gavyallarla',1080,{snout:'thin',col:'#7a8a6a'}]];
 P.forEach(([l,w,x,o])=>{const p=pop(t,W(61,w),.45);if(p<=0)return;const red=l==='GAVYAL'&&t>W(61,'tehlike altında');g+=`<g transform="translate(${x},380) scale(${f1(p)})"><circle r="130" fill="${red?'#ffb3b3':'#fffdf6'}" stroke="${K}" stroke-width="5"/>${croc(-6,40,.34,t,o)}</g>`+card(l,x,560,32,t,W(61,w),{bg:red?RD:'#fff'})});
 g+=card('20+ AKRABA TÜR',640,110,46,t,W(61,'yirmiden'),{until:W(61,'tehlikede değil')-.3,bg:YL});if(t>W(61,'tehlikede değil')-.3)g+=card('NİL TİMSAHI: GÜVENDE',640,110,44,t,W(61,'tehlikede değil')-.3,{bg:GR,until:W(61,'tehlike altında')-.3});
 if(t>W(61,'tehlike altında')-.3)g+=card('BAZI AKRABALAR TEHLİKEDE',640,110,42,t,W(61,'tehlike altında')-.3,{bg:RD});return g}
function sHelp(t){const n=at(t);let g='';
 if(n===62){g+=bank(t,{wl:500});const p=ph(t,ST[62]+.3,E(62));[[500,560],[760,600],[980,570]].forEach(([x,y],i)=>{if(p<(i+1)/4)g+=`<g transform="translate(${x},${y})"><rect x="-26" y="-34" width="52" height="60" rx="8" fill="#c0c0c0" stroke="${K}" stroke-width="4"/><path d="M-26,-10 H26" stroke="#e04f5f" stroke-width="8"/></g>`});
  g+=person(240,640,1.2,'#e9a94a');g+=croc(860,700,.5,t,{swim:1,sp:2,flip:1});g+=waterOver(640,t,{op:.6});if(p>.8)g+=spark(700,560,1.2,t,ST[62]+.3+(E(62)-ST[62])*.8);
  g+=card('NEHİRLERİ TEMİZ TUT',640,90,48,t,W(62,'temiz'),{bg:GR})}
 else{g+=bank(t,{wl:520});g+=croc(780,520,.8,t,{});g+=waterOver(600,t,{op:.6});g+=`<rect x="0" y="560" width="1280" height="160" fill="none"/>`;for(let x=20;x<1280;x+=40)g+=`<path d="M${x},700 V500" stroke="#6a6a6a" stroke-width="6"/>`;g+=`<path d="M0,520 H1280 M0,620 H1280" stroke="#6a6a6a" stroke-width="8"/>`;
  g+=person(200,720,1.1,'#5aa5c9',{point:1});g+=card('HAYVANAT BAHÇESİNDE',640,90,46,t,W(63,'hayvanat'),{until:W(63,'uzaktan')-.3});if(t>W(63,'uzaktan')-.3)g+=card('UZAKTAN VE GÜVENLE İZLE',640,90,44,t,W(63,'uzaktan')-.3,{bg:YL,until:W(63,'tanıyorsun')-.3});if(t>W(63,'tanıyorsun')-.3)g+=card('ARTIK ONU TANIYORSUN!',640,90,46,t,W(63,'tanıyorsun')-.3,{bg:GR})}
 return g}
function sGuard(t){let g=bank(t,{dusk:1,wl:430});g+=croc(640,640,1.1,t,{swim:1,sp:.4});g+=waterOver(560,t,{op:.92,col:'#4a7a9a'});g+=card('NEHRİN SESSİZ BEKÇİSİ',640,110,48,t,W(64,'bekçisisin'),{bg:YL});return g}
function sFinal(t){let g=bank(t,{dusk:1,wl:560});g+=croc(620,540,1,t,{open:.2+.2*Math.sin(t*2)});
 g+=card('MİLYONLARCA YILDIR NEHİRLERDE',640,670,34,t,ST[65]+.1,{until:W(65,'Çünkü')-.2});if(t>W(65,'Çünkü'))g+=big('SEN BİR TİMSAHSIN!',640,170,84,t,W(65,'Çünkü'),YL)+spark(180,260,1,t,W(65,'Çünkü')+.3)+spark(1100,240,.9,t,W(65,'Çünkü')+.6);return g}
function kartResmi(){const t=3;return `${bank(t,{wl:520})}${croc(620,560,1,t,{open:.35})}${waterOver(580,t,{op:.5})}${big('SEN BİR TİMSAHSIN!',640,150,72,t,0,YL)}`}

// ================= kurgu =================
const SH=[[0,sIntro],[B(2),sEgg,'zoom'],[B(10),sBaby,'fade'],[B(15),sSwim,'push'],[B(23),sHide,'iris'],[B(29),sGrow,'fade'],[B(35),sSun,'zoom'],
 [B(38),sHunt,'push'],[B(42),sJaw,'iris'],[B(50),sAdult,'fade'],[B(58),sRecap,'iris'],[B(61),sThreat,'fade'],[B(62),sHelp,'push'],[B(64),sGuard,'fade'],[B(65),sFinal,'fade']];
