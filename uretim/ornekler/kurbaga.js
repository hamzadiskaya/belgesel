// ================= kurbağa (adi kurbağa, Rana temporaria) =================
const at=t=>{let i=1;while(i<DUR.length&&t>=ST[i+1]-.3)i++;return i};
const f1=v=>(+v).toFixed(1);
const num=n=>Math.round(n).toLocaleString('tr-TR');
const YL='#ffd34d',RD='#ffb3b3',GR='#bff0d8',BL='#cfe9ff';
const FR='#7bb84a',FRD='#4f8a2e',FRB='#e8f0b0',TAD='#4a4232';
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function person(x,y,s,c='#5aa5c9',o={}){const arm=o.wave?`<path d="M30,-160 L74,${f1(-224+Math.sin((o.t||0)*8)*12)}" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M30,-160 L74,${f1(-224+Math.sin((o.t||0)*8)*12)}" stroke="#f3c9a0" stroke-width="10" stroke-linecap="round"/>`:o.point?`<path d="M30,-160 L90,-150" stroke="${K}" stroke-width="16" stroke-linecap="round"/>`:'';
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="#5a3a22"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/>${arm}</g>`}

// ---- kurbağa (önden, oturan). origin: yer, gövde altı ortası.
// o: jump(0..1 bacak açık), tongue:[dx,dy] (yerel), sac(0..1), eyesIn(0..1), sleep, croak, flip, col, wet, shed(0..1), fat, female, op, rot
function frog(x,y,s,t,o={}){const c=o.col||(o.female?'#9aa84a':FR),cd=lc(c,'#000000',.3),bl=o.belly||FRB;let g='';
 const J=o.jump||0;
 // arka bacaklar
 if(J>.3){g+=[-1,1].map(d=>`<path d="M${d*60},-50 L${d*90},10 L${d*70},90" fill="none" stroke="${K}" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/><path d="M${d*60},-50 L${d*90},10 L${d*70},90" fill="none" stroke="${c}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M${d*70},90 l${d*-30},34 l${d*24},-6 l${d*12},20 l${d*12},-22 l${d*26},4Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`).join('')}
 else{g+=[-1,1].map(d=>`<ellipse cx="${d*100}" cy="-44" rx="54" ry="40" fill="${c}" stroke="${K}" stroke-width="${SW}"/><path d="M${d*96},-6 l${d*30},4 l${d*8},-14 l${d*14},16 l${d*20},-6 l${d*-4},14 L${d*80},6Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`).join('')}
 // gövde
 const fx=1+(o.fat||0)*.25;
 g+=`<ellipse cx="0" cy="-86" rx="${f1(112*fx)}" ry="84" fill="${c}" stroke="${K}" stroke-width="${SW}"/>`;
 g+=`<ellipse cx="0" cy="-58" rx="${f1(70*fx)}" ry="50" fill="${bl}"/>`;
 g+=`<circle cx="-70" cy="-110" r="9" fill="${cd}" opacity=".7"/><circle cx="74" cy="-96" r="7" fill="${cd}" opacity=".7"/><circle cx="-84" cy="-74" r="6" fill="${cd}" opacity=".7"/>`;
 // ön bacaklar
 g+=[-1,1].map(d=>`<path d="M${d*46},-60 L${d*54},-6" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M${d*46},-60 L${d*54},-6" stroke="${c}" stroke-width="14" stroke-linecap="round"/><path d="M${d*54},-4 l${d*-14},6 M${d*54},-4 l${d*2},10 M${d*54},-4 l${d*16},6" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`).join('');
 // ses kesesi
 if(o.sac>0){const r=14+46*o.sac;g+=`<circle cx="0" cy="${f1(-88+r*.5)}" r="${f1(r)}" fill="#f0f4d8" stroke="${K}" stroke-width="4" opacity=".95"/>`}
 // gözler
 const ei=o.eyesIn||0;const ey=-160+ei*34;
 g+=[-1,1].map(d=>`<circle cx="${d*56}" cy="${f1(ey)}" r="38" fill="${c}" stroke="${K}" stroke-width="${SW}"/>`).join('');
 g+=`<ellipse cx="0" cy="-130" rx="96" ry="30" fill="${c}"/>`;
 if(o.sleep||ei>.6)g+=[-1,1].map(d=>`<path d="M${d*56-18},${f1(ey)} q18,12 36,0" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`).join('');
 else{const blk=Math.sin(t*1.1+(o.ph||0))>.985;g+=[-1,1].map(d=>blk?`<path d="M${d*56-18},${f1(ey)} h36" stroke="${K}" stroke-width="5"/>`:`<circle cx="${d*56}" cy="${f1(ey)}" r="25" fill="#ffe680" stroke="${K}" stroke-width="3"/><ellipse cx="${d*56+(o.look||0)*8}" cy="${f1(ey+1)}" rx="15" ry="10" fill="${K}"/><circle cx="${d*56+6}" cy="${f1(ey-8)}" r="5" fill="#fff"/>`).join('')}
 // ağız
 if(o.croak||o.tongue)g+=`<path d="M-62,-112 Q0,-70 62,-112 Q0,-92 -62,-112Z" fill="#a03a3a" stroke="${K}" stroke-width="4"/>`;
 else g+=`<path d="M-66,-114 Q0,-88 66,-114" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`;
 g+=`<circle cx="-14" cy="-134" r="3" fill="${K}"/><circle cx="14" cy="-134" r="3" fill="${K}"/>`;
 if(o.tongue){const [dx,dy]=o.tongue;g+=`<path d="M0,-96 L${f1(dx)},${f1(dy)}" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M0,-96 L${f1(dx)},${f1(dy)}" stroke="#ff7a8a" stroke-width="14" stroke-linecap="round"/><circle cx="${f1(dx)}" cy="${f1(dy)}" r="16" fill="#ff7a8a" stroke="${K}" stroke-width="4"/>`}
 if(o.wet)for(let i=0;i<5;i++){const q=Math.sin(t*3+i*1.7)*.5+.5;g+=`<path d="M${-80+i*40},${-150+(i%2)*40} l6,-12 l6,12 a6,6 0 1 1 -12,0Z" fill="#bfe6ff" stroke="${K}" stroke-width="2" opacity="${f1(.4+q*.6)}"/>`}
 if(o.shed>0)g+=`<path d="M-120,-60 Q-130,-170 0,-176 Q130,-170 120,-60" fill="none" stroke="#f4f4e8" stroke-width="12" stroke-dasharray="20 10" opacity="${f1(o.shed)}"/>`;
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})" opacity="${o.op??1}">${g}</g>`}
// ---- iribaş (yandan, sağa bakar). origin: kafa ortası. o: hind(0..1), front(0..1), tail(0..1), gill, col, belly(gut), mouth, lung, sw(yüzme hızı), flip
function tad(x,y,s,t,o={}){const c=o.col||TAD,tl=o.tail??1,sw=o.sw??6,ph0=o.ph||0;let g='';
 const L=40+160*tl,w=Math.sin(t*sw+ph0)*30*tl;
 if(tl>.02)g+=`<path d="M-40,-24 Q${f1(-40-L*.5)},${f1(-40+w*.5)} ${f1(-40-L)},${f1(w)} Q${f1(-40-L*.5)},${f1(40+w*.5)} -40,24Z" fill="${lc(c,'#ffffff',.25)}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-40,0 Q${f1(-40-L*.5)},${f1(w*.5)} ${f1(-40-L*.9)},${f1(w*.95)}" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round"/>`;
 const hd=o.hind||0;if(hd>0){const ln=20+60*hd;g+=`<path d="M-40,30 L${f1(-40-ln*.4)},${f1(30+ln*.6)} L${f1(-40-ln)},${f1(30+ln*.7)}" fill="none" stroke="${K}" stroke-width="${f1(10+8*hd)}" stroke-linecap="round" stroke-linejoin="round"/><path d="M-40,30 L${f1(-40-ln*.4)},${f1(30+ln*.6)} L${f1(-40-ln)},${f1(30+ln*.7)}" fill="none" stroke="${c}" stroke-width="${f1(4+6*hd)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(hd>.6)g+=`<path d="M${f1(-40-ln)},${f1(30+ln*.7)} l-16,-8 m16,8 l-14,8 m14,-8 l-4,16" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`}
 const fr=o.front||0;if(fr>0){const ln=10+34*fr;g+=`<path d="M24,36 L${f1(30+ln*.3)},${f1(36+ln)}" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M24,36 L${f1(30+ln*.3)},${f1(36+ln)}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`}
 g+=`<ellipse cx="0" cy="0" rx="62" ry="48" fill="${c}" stroke="${K}" stroke-width="${SW}"/>`;
 if(o.gill)g+=`<g opacity="${f1(o.gill)}"><path d="M-6,-30 q-14,-22 -2,-34 M2,-34 q-4,-24 12,-30 M-14,-26 q-26,-10 -24,-28" fill="none" stroke="#e8707a" stroke-width="8" stroke-linecap="round"/></g>`;
 if(o.belly)g+=`<ellipse cx="-4" cy="10" rx="40" ry="30" fill="#f4e8c8" stroke="${K}" stroke-width="3"/><path d="M-4,10 m-26,0 a26,18 0 1,0 52,0 a20,13 0 1,0 -40,0 a14,9 0 1,0 28,0 a8,5 0 1,0 -16,0" fill="none" stroke="#c86a3a" stroke-width="5"/>`;
 if(o.lung)g+=`<g opacity="${f1(o.lung)}"><ellipse cx="-14" cy="0" rx="12" ry="20" fill="#ff9aa8" stroke="${K}" stroke-width="3"/><ellipse cx="12" cy="0" rx="12" ry="20" fill="#ff9aa8" stroke="${K}" stroke-width="3"/></g>`;
 const ey=o.froggy?-36:-12;g+=`<circle cx="34" cy="${ey}" r="13" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="38" cy="${ey}" r="7" fill="${K}"/>`;
 const mw=o.mouth||0;g+=mw?`<path d="M44,20 Q${f1(52+mw*6)},${f1(26+mw*8)} 60,${f1(12+mw*4)}" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`:`<ellipse cx="56" cy="14" rx="6" ry="5" fill="#2a2018"/>`;
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})" opacity="${o.op??1}">${g}</g>`}
// ---- yumurtalar
function eggOne(x,y,r,o={}){const st=o.st||0;let e;if(st<.3)e=`<circle r="${f1(r*.32)}" fill="#1a1612"/>`;else{const k=r*.32;e=`<g transform="rotate(${f1(-30+st*60)})"><ellipse cx="${f1(k*.3)}" cy="0" rx="${f1(k*1.1)}" ry="${f1(k*.85)}" fill="#1a1612"/><path d="M${f1(-k*.6)},0 Q${f1(-k*1.6)},${f1(k*.8)} ${f1(-k*(1+st*1.5))},${f1(k*.2)}" stroke="#1a1612" stroke-width="${f1(k*.6)}" fill="none" stroke-linecap="round"/>${st>.6?`<circle cx="${f1(k*.8)}" cy="${f1(-k*.3)}" r="${f1(k*.22)}" fill="#fff"/>`:''}</g>`}
 return `<g transform="translate(${f1(x)},${f1(y)})"><circle r="${r}" fill="#e8f6ff" fill-opacity=".75" stroke="${K}" stroke-width="${f1(Math.max(2,r*.06))}"/><circle cx="${f1(-r*.4)}" cy="${f1(-r*.4)}" r="${f1(r*.15)}" fill="#fff" opacity=".9"/>${e}</g>`}
function eggs(x,y,s,t,o={}){const n=o.n??40;let g='';for(let i=0;i<n;i++){const a=i*2.39996,rr=Math.sqrt(i)*28;g+=eggOne(rr*Math.cos(a),rr*Math.sin(a)*.6+Math.sin(t*1.5+i)*2,22,{st:o.st})}return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})">${g}</g>`}
// ---- arka planlar
function under(t,o={}){const dk=o.dark?'#1e4a5a':'#5ab0c8',lt=o.dark?'#2e6a7a':'#8fd4e0';let g=`<defs><linearGradient id="uw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lt}"/><stop offset="1" stop-color="${dk}"/></linearGradient></defs><rect width="1280" height="720" fill="url(#uw)"/>`;
 if(!o.dark)for(let i=0;i<5;i++)g+=`<path d="M${120+i*260},0 L${200+i*260},0 L${120+i*260+Math.sin(t*.5+i)*40},720 L${20+i*260},720Z" fill="#ffffff" opacity=".07"/>`;
 g+=`<path d="M0,640 Q200,610 420,640 T860,630 T1280,640 V720 H0Z" fill="#6a5238" stroke="${K}" stroke-width="5"/>`;
 if(!o.noweed)[[80,1],[220,.8],[1080,1],[1200,.7],[640,.5]].forEach(([wx,ws],i)=>{const sw=Math.sin(t*1.2+i)*20;g+=`<path d="M${wx},650 Q${f1(wx-30+sw)},${f1(650-180*ws)} ${f1(wx+sw*1.5)},${f1(650-360*ws)}" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M${wx},650 Q${f1(wx-30+sw)},${f1(650-180*ws)} ${f1(wx+sw*1.5)},${f1(650-360*ws)}" fill="none" stroke="#4fa04a" stroke-width="14" stroke-linecap="round"/>`});
 for(let i=0;i<6;i++){const q=((t*.25+i/6)%1);g+=`<circle cx="${f1(150+i*190+Math.sin(t*2+i)*10)}" cy="${f1(660-q*680)}" r="${6+i%3*3}" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>`}
 if(o.surf)g+=`<path d="M0,0 H1280 V40 Q1120,60 960,40 T640,40 T320,40 T0,40Z" fill="#cfeef8" opacity=".8"/>`;
 return g}
function pad(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 L-10,-40 A150,50 0 1,0 30,-38Z" fill="#5aae4a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>`}
function bank(t,o={}){const sky=o.night?'#1d2a4a':o.dusk?'#f4a86a':o.aut?'#f0d8a0':o.hot?'#ffe9a0':'#bfe6ff';let g=`<rect width="1280" height="720" fill="${sky}"/>`;
 if(o.night){g+=stars(t,26)+moon(1100,110,44)}else if(o.hot)g+=`<circle cx="1120" cy="110" r="70" fill="#ffd34d" stroke="${K}" stroke-width="5"/>`;else if(!o.aut&&!o.dusk)g+=`<ellipse cx="200" cy="110" rx="90" ry="34" fill="#fff"/><ellipse cx="260" cy="90" rx="60" ry="34" fill="#fff"/>`;
 g+=`<path d="M0,380 Q320,340 640,370 T1280,360 V720 H0Z" fill="${o.night?'#2a4a2a':o.aut?'#b8a050':'#6cbf4a'}" stroke="${K}" stroke-width="5"/>`;
 g+=`<ellipse cx="640" cy="560" rx="${o.dry?360:620}" ry="${o.dry?70:150}" fill="${o.dry?'#a8885a':o.night?'#1e3a5a':'#5ab0d8'}" stroke="${K}" stroke-width="6"/>`;
 if(!o.dry){for(let i=0;i<4;i++){const q=((t*.3+i/4)%1);g+=`<ellipse cx="${200+i*280}" cy="${560+(i%2)*40}" rx="${f1(30+q*60)}" ry="${f1(8+q*16)}" fill="none" stroke="#fff" stroke-width="3" opacity="${f1(.7*(1-q))}"/>`}
  if(!o.nopad){g+=pad(260,600,.9)+pad(1010,560,.8)}}
 for(let i=0;i<12;i++){const x=20+i*110,h=60+(i*37)%50;g+=`<path d="M${x},${400+(i%3)*8} q${f1(Math.sin(t+i)*6)},${-h} ${f1(Math.sin(t+i)*10+8)},${-h-10}" stroke="${o.aut?'#8a7030':'#3a8a32'}" stroke-width="8" fill="none" stroke-linecap="round"/>`}
 return g}
function rock(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-120,0 Q-110,-90 -20,-100 Q90,-110 120,0Z" fill="#9a9a9a" stroke="${K}" stroke-width="6"/><path d="M-60,-60 q30,-16 60,-10" stroke="#c8c8c8" stroke-width="10" fill="none" stroke-linecap="round"/></g>`}
function bug(x,y,s,t,o={}){const w=Math.sin(t*40+(o.ph||0))*.5+.5;
 const g=`<ellipse cx="-14" cy="-14" rx="22" ry="${f1(8+w*4)}" fill="#eef8ff" fill-opacity=".8" stroke="${K}" stroke-width="3" transform="rotate(-30 -14 -14)"/><ellipse cx="14" cy="-14" rx="22" ry="${f1(8+w*4)}" fill="#eef8ff" fill-opacity=".8" stroke="${K}" stroke-width="3" transform="rotate(30 14 -14)"/><path d="M-6,4 l-20,26 M0,6 l0,30 M6,4 l20,26" stroke="${K}" stroke-width="3"/><ellipse rx="12" ry="20" fill="#3a4a5a" stroke="${K}" stroke-width="3"/><circle cy="-20" r="10" fill="#c84a3a" stroke="${K}" stroke-width="3"/>`;
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})">${g}</g>`}
function fish(x,y,s,o={}){return `<g transform="translate(${f1(x)},${f1(y)}) scale(${o.flip?-s:s},${s})"><path d="M-60,0 Q0,-40 50,0 Q0,40 -60,0Z M-60,0 L-100,-30 L-100,30Z" fill="#f0a040" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="30" cy="-6" r="5" fill="${K}"/></g>`}
function heron(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-10,0 L-20,140 M10,0 L20,140" stroke="${K}" stroke-width="8"/><ellipse cx="0" cy="-30" rx="70" ry="44" fill="#b8c4d0" stroke="${K}" stroke-width="5"/><path d="M40,-50 Q70,-130 40,-170" fill="none" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M40,-50 Q70,-130 40,-170" fill="none" stroke="#dfe6ee" stroke-width="13" stroke-linecap="round"/><circle cx="44" cy="-178" r="22" fill="#dfe6ee" stroke="${K}" stroke-width="5"/><path d="M62,-184 L130,-170 L62,-168Z" fill="#f0b030" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="-182" r="4" fill="${K}"/></g>`}
function snake(x,y,s,t){const w=Math.sin(t*3)*14;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-160,0 Q-120,${f1(-40+w)} -80,0 T0,0 T80,0" fill="none" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="M-160,0 Q-120,${f1(-40+w)} -80,0 T0,0 T80,0" fill="none" stroke="#6a9a3a" stroke-width="24" stroke-linecap="round"/><ellipse cx="100" cy="-4" rx="34" ry="22" fill="#6a9a3a" stroke="${K}" stroke-width="5"/><circle cx="110" cy="-12" r="5" fill="${K}"/><path d="M134,0 l20,-4 m-20,4 l20,6" stroke="#e04f5f" stroke-width="4"/></g>`}
function beetle(x,y,s,o={}){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,-20 l-30,-20 M-30,20 l-30,20 M0,-30 l0,-30 M0,30 l0,30" stroke="${K}" stroke-width="6"/><ellipse rx="60" ry="36" fill="${o.larva?'#8a7a4a':'#2a3a2a'}" stroke="${K}" stroke-width="5"/>${o.larva?'<path d="M-30,-30 v60 M0,-34 v68 M30,-30 v60" stroke="#5a4a2a" stroke-width="4"/>':'<path d="M-50,0 H50" stroke="#5a7a5a" stroke-width="4"/>'}<circle cx="60" cy="0" r="22" fill="${o.larva?'#8a7a4a':'#2a3a2a'}" stroke="${K}" stroke-width="5"/><circle cx="68" cy="-8" r="6" fill="#ffe680"/></g>`}
function worm(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,0 q20,-30 40,0 t40,0 t40,0" fill="none" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M-60,0 q20,-30 40,0 t40,0 t40,0" fill="none" stroke="#e88a8a" stroke-width="16" stroke-linecap="round"/></g>`}
function snail(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-70,20 H60 q20,0 20,-20 l10,-30" fill="#d8c08a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="-10" cy="-20" r="44" fill="#c8843a" stroke="${K}" stroke-width="5"/><path d="M-10,-20 m-22,0 a22,22 0 1,1 22,22 a12,12 0 1,1 -12,-12" fill="none" stroke="${K}" stroke-width="4"/></g>`}
function spider(x,y,s){let l='';for(let i=0;i<4;i++)l+=`<path d="M0,0 l${-40-i*6},${-30+i*20} l-14,24 M0,0 l${40+i*6},${-30+i*20} l14,24" fill="none" stroke="${K}" stroke-width="5"/>`;return `<g transform="translate(${x},${y}) scale(${s})">${l}<ellipse cx="0" cy="10" rx="26" ry="30" fill="#3a2a2a" stroke="${K}" stroke-width="4"/><circle cy="-18" r="16" fill="#3a2a2a" stroke="${K}" stroke-width="4"/></g>`}
function leaf(x,y,s,c='#5aae4a',r=0){return `<g transform="translate(${x},${y}) scale(${s}) rotate(${r})"><path d="M-160,0 Q0,-110 160,0 Q0,110 -160,0Z" fill="${c}" stroke="${K}" stroke-width="6"/><path d="M-150,0 H150" stroke="${lc(c,'#000000',.3)}" stroke-width="5"/></g>`}
function log(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-200" y="-60" width="400" height="120" rx="60" fill="#8a5a32" stroke="${K}" stroke-width="6"/><ellipse cx="200" cy="0" rx="40" ry="60" fill="#c8945a" stroke="${K}" stroke-width="6"/><ellipse cx="200" cy="0" rx="20" ry="30" fill="none" stroke="#8a5a32" stroke-width="4"/></g>`}
function leaves(t,n=16){let g='';for(let i=0;i<n;i++){const x=((i*157+t*40)%1400)-60,y=((i*89+t*60*(1+i%3*.2))%800)-40;g+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="16" ry="9" fill="${['#e0882e','#c84a2a','#f0b030'][i%3]}" stroke="${K}" stroke-width="3" transform="rotate(${f1(t*90+i*40)} ${f1(x)} ${f1(y)})"/>`}return g}
function snow(t,n=40){let g='';for(let i=0;i<n;i++){const x=((i*157+t*30*(1+i%3*.3))%1400)-60,y=((i*89+t*50*(1+i%4*.2))%800)-40;g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${4+i%3*2}" fill="#fff" opacity=".9"/>`}return g}
function rain(t,n=40){let g='';for(let i=0;i<n;i++){const x=((i*157)%1300),y=((i*89+t*500)%800)-40;g+=`<path d="M${f1(x)},${f1(y)} l-6,24" stroke="#5a8ac8" stroke-width="4" stroke-linecap="round" opacity=".7"/>`}return g}
function zz(x,y,t){return [0,1,2].map(i=>{const q=((t*.6+i/3)%1);return `<text x="${f1(x+q*60)}" y="${f1(y-q*90)}" font-size="${40+i*10}" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${f1(1-q)}">Z</text>`}).join('')}
function notes(x,y,t,a){if(t<a)return '';return [0,1,2].map(i=>{const q=((t*.7+i/3)%1);return `<text x="${f1(x+Math.sin(q*6+i)*30+i*30)}" y="${f1(y-q*140)}" font-size="${50+i*6}" fill="#ffd34d" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${f1(1-q)}">♪</text>`}).join('')}
function thermo(x,y,p){return `<g transform="translate(${x},${y})"><rect x="-18" y="-140" width="36" height="200" rx="18" fill="#fffdf6" stroke="${K}" stroke-width="5"/><circle cy="80" r="34" fill="${p>.5?'#e04f5f':'#5aa5e8'}" stroke="${K}" stroke-width="5"/><rect x="-9" y="${f1(60-180*p)}" width="18" height="${f1(180*p+10)}" fill="${p>.5?'#e04f5f':'#5aa5e8'}"/></g>`}
function heartbeat(x,y,t,sp){const q=((t*sp)%1);const s=1+.25*Math.max(0,Math.sin(q*Math.PI*2));return `<g transform="translate(${x},${y}) scale(${f1(s*2)})"><path d="M0,22 C-40,-6 -30,-40 0,-22 C30,-40 40,-6 0,22Z" fill="#e04f5f" stroke="${K}" stroke-width="3" stroke-linejoin="round"/></g>`}
function flower(x,y,s,c='#ff7eb6'){let p='';for(let k=0;k<6;k++)p+=`<ellipse cx="0" cy="-26" rx="16" ry="26" fill="${c}" stroke="${K}" stroke-width="4" transform="rotate(${k*60})"/>`;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 V160" stroke="#3a8a32" stroke-width="10"/>${p}<circle r="16" fill="#ffd34d" stroke="${K}" stroke-width="4"/></g>`}
function hop(x1,y1,x2,y2,h,p){return [lerp(x1,x2,p),lerp(y1,y2,p)-Math.sin(p*Math.PI)*h]}
function panel(x,y,w,h,c){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="${c}" stroke="${K}" stroke-width="6"/>`}

function LBL(t){const L=[[7,'GİRİŞ'],[13,'SEVİYE 1'],[17,'SEVİYE 2'],[21,'SEVİYE 3'],[27,'SEVİYE 4'],[31,'SEVİYE 5'],[36,'SEVİYE 6'],[40,'SEVİYE 7'],[42,'SEVİYE 8'],[47,'SEVİYE 9'],[53,'SEVİYE 10'],[59,'SEVİYE 11']];for(const [i,l] of L)if(t<B(i))return l;return 'FİNAL'}

// ================= sahneler =================
function sIntro(t){let g=bank(t);const fo=ph(t,W(1,'Ama dur')-.2,W(1,'Ama dur')+.4);
 g+=pad(640,560,1.4);g+=frog(640,540,1.1,t,{op:1-fo});
 if(fo>0)g+=eggOne(640,450,90*pop(t,W(1,'Ama dur')+.2,.5)+.01,{});
 g+=big('KURBAĞA!',640,180,110,t,W(1,'kurbağa'),YL);if(t>W(1,'Ama dur'))g+=qmark(980,380,1.1,t,W(1,'Ama dur'));return g}
function sEgg(t){const n=at(t);let g='';
 if(n===2){g+=under(t,{noweed:1});g+=eggOne(640,380,210*pop(t,ST[2],.6)+.01,{});g+=card('MİNİCİK SİYAH NOKTA',640,90,46,t,W(2,'siyah'),{until:W(2,'jöle')-.2});if(t>W(2,'jöle'))g+=card('ŞEFFAF JÖLE',640,90,50,t,W(2,'jöle'),{bg:BL})+ring(780,240,t,W(2,'jöle'),'#ffd23f',70)}
 else if(n===3){g+=bank(t,{nopad:1});for(let i=0;i<5;i++)g+=flower(80+i*60,420,.5,['#ff7eb6','#ffffff','#ffd34d'][i%3]);const k=ph(t,W(3,'binlerce')-.3,E(3));g+=eggs(640,560,.7,t,{n:Math.max(1,Math.floor(60*k))});g+=frog(980,470,.7,t,{female:1});
  g+=card('İLKBAHAR',640,100,50,t,W(3,'Bahar'),{until:W(3,'binlerce')-.3});if(t>W(3,'binlerce')-.3)g+=card('BİNLERCE YUMURTA!',640,100,50,t,W(3,'binlerce')-.3,{bg:YL})}
 else if(n===4){g+=under(t,{surf:1});g+=eggs(640,260,1.3,t,{n:70});g+=`<g opacity=".8"><circle cx="1150" cy="-20" r="90" fill="#ffd34d"/></g>`;
  g+=card('KORUR',220,560,40,t,W(4,'korur'))+card('SICAK TUTAR',640,560,40,t,W(4,'sıcaklığını'))+card('ISLAK TUTAR',1060,560,40,t,W(4,'ıslak'));if(t>W(4,'küme'))g+=card('KOCAMAN BİR KÜME',640,660,44,t,W(4,'küme'),{bg:YL})}
 else if(n===5){g+=under(t,{noweed:1});const st=ph(t,ST[5],E(5));g+=eggOne(640,380,200,{st});g+=card('KAFA',360,600,44,t,W(5,'kafa'))+card('KUYRUK',920,600,44,t,W(5,'kuyruk'));g+=card('BÜYÜYORSUN',640,90,48,t,ST[5]+.2)}
 else{g+=under(t);const hp=ph(t,W(6,'kıvrılarak')-.2,W(6,'Merhaba'));g+=eggs(380,300,.9,t,{n:24,st:1});g+=tad(lerp(420,760,hp),lerp(300,400,hp),lerp(.4,1,hp),t,{sw:12,gill:1});
  g+=card('YAKLAŞIK 2-3 HAFTA',640,90,46,t,ST[6]+.2,{until:W(6,'Merhaba')-.2});if(t>W(6,'Merhaba'))g+=big('MERHABA DÜNYA!',640,120,80,t,W(6,'Merhaba'),YL)}
 return g}
function sTad(t){const n=at(t);let g=under(t);
 if(n===7){g+=tad(640,360,2.2,t,{sw:4});g+=big('İRİBAŞ',640,120,96,t,W(7,'iribaşsın'),YL);g+=card('KOCA KAFA',900,560,40,t,W(7,'kafa'))+card('UZUN KUYRUK',340,560,40,t,W(7,'kuyruk'));if(t>W(7,'Bacak'))g+=card('BACAK YOK!',640,660,44,t,W(7,'Bacak'),{bg:RD})}
 else if(n===8){g+=tad(520,380,2,t,{sw:4,gill:1});g+=fish(1040,300,1.1,{flip:1});g+=card('BALIK GİBİ',640,90,48,t,W(8,'balık'),{until:W(8,'solungaç')-.2});if(t>W(8,'solungaç')){g+=ring(500,300,t,W(8,'solungaç'),'#e04f5f',80);g+=card('SOLUNGAÇLAR',640,90,50,t,W(8,'solungaç'),{bg:YL})}}
 else if(n===9){const p=((t-ST[9])*.12)%1;g+=tad(lerp(-150,1430,p),380+Math.sin(t*2)*40,1.4,t,{sw:14});g+=big('VIZ VIZ!',640,140,90,t,W(9,'Vız'),YL);if(t>W(9,'Gölet'))g+=card('KOCAMAN BİR DÜNYA',640,620,44,t,W(9,'Gölet'))}
 else if(n===10){g+=rock(780,640,2.2);for(let i=0;i<8;i++)g+=`<circle cx="${640+i*36}" cy="${470+(i%3)*14}" r="16" fill="#3aa04a" stroke="${K}" stroke-width="3"/>`;g+=tad(500,430,1.5,t,{sw:5,rot:10});g+=card('YEŞİL YOSUN',640,100,48,t,W(10,'yosun'));g+=qmark(240,240,.8,t,ST[10]+.2)}
 else if(n===11){g+=`<g transform="translate(640,380)"><ellipse rx="300" ry="220" fill="${TAD}" stroke="${K}" stroke-width="8"/><ellipse rx="190" ry="130" fill="#e8c8a0" stroke="${K}" stroke-width="6"/>${[-80,-40,0,40,80].map((yy,i)=>`<path d="M${-150+Math.abs(yy)*.6},${yy} H${150-Math.abs(yy)*.6}" stroke="${K}" stroke-width="10" stroke-dasharray="8 8"/>`).join('')}<ellipse rx="60" ry="36" fill="#2a1a12"/></g>`;
  g+=card('DİŞ GİBİ SIRALAR',640,90,46,t,W(11,'dişe'),{until:W(11,'kazıyorsun')-.2});if(t>W(11,'kazıyorsun'))g+=card('KAZI KAZI!',640,90,50,t,W(11,'kazıyorsun'),{bg:YL})}
 else{g+=tad(640,380,3,t,{sw:3,belly:1});g+=ring(628,410,t,W(12,'Bağırsağın'),'#ffd23f',110);g+=card('UZUN BAĞIRSAK',640,90,48,t,W(12,'Bağırsağın'),{until:W(12,'sindir')-.3});if(t>W(12,'sindir')-.3)g+=card('BİTKİYİ İYİ SİNDİRİR',640,90,44,t,W(12,'sindir')-.3,{bg:GR})}
 return g}
function sDanger1(t){const n=at(t);let g=under(t,{dark:n===13||n===14});
 if(n===13){g+=tad(640,380,1.6,t,{sw:16,flip:Math.sin(t*2)>0});g+=big('DİKKAT!',640,150,110,t,W(13,'dikkat'),'#ff6a6a')}
 else if(n===14){const P=[['SU BÖCEĞİ','böcekleri',230,250,(x,y)=>beetle(x,y,1)],['YUSUFÇUK LARVASI','yusufçuk',640,250,(x,y)=>beetle(x,y,.9,{larva:1})],['BALIK','balıklar',1050,250,(x,y)=>fish(x,y,1.1,{flip:1})],['KUŞ','kuşlar',380,520,(x,y)=>heron(x,y+40,.6)],['YILAN','yılanlar',900,540,(x,y)=>snake(x,y,.8,t)]];
  P.forEach(([l,w,x,y,f])=>{const p=pop(t,W(14,w),.4);if(p<=0)return;g+=`<g transform="translate(${x},${y}) scale(${f1(p)}) translate(${-x},${-y})">${f(x,y)}</g>`+card(l,x,y+(y<400?100:110),32,t,W(14,w))});g+=tad(640,420,.6,t,{sw:16})}
 else if(n===15){const k=ph(t,W(15,'çok azı')-.3,E(15));for(let i=0;i<40;i++){const keep=i%13===0;const op=keep?1:1-k;if(op<=0)continue;g+=tad(80+(i*157)%1120,140+(i*71)%420,.45,t,{sw:8,ph:i,op})}
  g+=card('BİNLERCE KARDEŞ',640,640,46,t,ST[15]+.2,{until:W(15,'çok azı')-.2});if(t>W(15,'çok azı'))g+=card('ÇOK AZI KURBAĞA OLUR',640,640,44,t,W(15,'çok azı'),{bg:RD})}
 else{if(t<W(16,'sürüler')-.3){g+=tad(560,600,1.2,t,{sw:3});g+=card('SAKLAN!',640,100,54,t,W(16,'saklanmayı'))}else{const p=ph(t,W(16,'sürüler')-.3,E(16)+.5);for(let i=0;i<14;i++)g+=tad(lerp(-100,900,p)+(i%5)*70,300+Math.floor(i/5)*70+Math.sin(t*3+i)*10,.45,t,{sw:12,ph:i});g+=card('SÜRÜ HALİNDE YÜZ',640,100,50,t,W(16,'sürüler')-.3,{bg:YL})}}
 return g}
function sLegs(t){const n=at(t);let g=under(t);
 const hind=n===17?0:n===18?.3*pop(t,W(18,'tomurcuk'),.5):n===19?lerp(.3,1,ph(t,ST[19],W(19,'parmakların'))):1;const front=n===20?pop(t,W(20,'bir anda')-.2,.5):0;
 g+=tad(660,360,2.3,t,{sw:4,hind,front});
 if(n===17){g+=card('YAKLAŞIK 6-7 HAFTALIK',640,90,44,t,ST[17]+.2);g+=qmark(260,300,1,t,W(17,'fark'))}
 else if(n===18){g+=ring(520,460,t,W(18,'tomurcuk'),'#ffd23f',70);g+=card('ARKA BACAKLAR',640,90,50,t,W(18,'arka bacak'))}
 else if(n===19){g+=card('UZUYOR!',640,90,50,t,ST[19]+.2,{until:W(19,'parmakların')-.2});if(t>W(19,'parmakların'))g+=card('PARMAKLAR BİLE VAR!',640,90,48,t,W(19,'parmakların'),{bg:YL})}
 else{g+=card('YAKLAŞIK 2 AYLIK',640,90,46,t,ST[20]+.2,{until:W(20,'ön bacak')-.2});if(t>W(20,'ön bacak'))g+=card('ÖN BACAKLAR!',640,90,50,t,W(20,'ön bacak'),{bg:YL});if(t>W(20,'bir anda'))g+=ring(750,480,t,W(20,'bir anda'),'#e04f5f',60)}
 return g}
function sChange(t){const n=at(t);let g=under(t,{surf:n===23});
 if(n===21){g+=tad(640,380,2.2,t,{sw:4,hind:1,front:1});g+=spark(300,220,1,t,W(21,'büyük'))+spark(1000,240,.9,t,W(21,'büyük')+.3);g+=card('İÇİNDE BÜYÜK DEĞİŞİM',640,90,46,t,W(21,'değişim'))}
 else if(n===22){const k=ph(t,ST[22],E(22));g+=tad(640,380,2.6,t,{sw:3,hind:1,front:1,gill:1-k,lung:ph(t,W(22,'akciğer')-.3,W(22,'akciğer')+.6)});
  g+=card('SOLUNGAÇ GİDİYOR',300,620,34,t,W(22,'Solungaç'),{bg:RD});if(t>W(22,'akciğer'))g+=card('AKCİĞER GELİYOR',980,620,34,t,W(22,'akciğer'),{bg:GR})}
 else if(n===23){const p=ph(t,ST[23],W(23,'yudum'));const y=lerp(500,110,p);g+=tad(640,y,1.6,t,{sw:8,hind:1,front:1,rot:-70*Math.min(1,p*3)});if(t>W(23,'yudum'))g+=`<circle cx="640" cy="60" r="${f1(30*pop(t,W(23,'yudum'),.4))}" fill="#fff" stroke="${K}" stroke-width="4"/>`;g+=card('BİR YUDUM HAVA!',640,640,48,t,W(23,'yudum'))}
 else if(n===24){const m=ph(t,ST[24],W(24,'genişliyor')+.6);g+=tad(520,380,2.4,t,{sw:4,hind:1,front:1,mouth:m});g+=card('AĞIZ GENİŞLİYOR',640,90,46,t,W(24,'genişliyor'),{until:W(24,'Yosun')-.2});
  if(t>W(24,'Yosun')){g+=`<circle cx="980" cy="260" r="40" fill="#3aa04a" stroke="${K}" stroke-width="4"/>`+xmark(980,260,.8,t,W(24,'bırakıp'));g+=bug(980,480,1.4,t);g+=tick(1110,480,.7,t,W(24,'böcekleri'));g+=card('YOSUN YERİNE BÖCEK',640,90,44,t,W(24,'Yosun'),{bg:YL})}}
 else{const tl=n===25?lerp(1,.6,ph(t,W(25,'içine')-.2,E(25))):lerp(.6,.2,ph(t,ST[26],E(26)));g+=tad(700,380,2.2,t,{sw:3,hind:1,front:1,tail:tl,col:lc(TAD,FR,(1-tl)*.6)});
  if(n===25){g+=qmark(250,250,1,t,ST[25]+.2);g+=card('KUYRUK NEREYE GİDİYOR?',640,90,44,t,ST[25]+.3,{until:W(25,'içine')-.2});if(t>W(25,'içine'))g+=card('VÜCUDA ÇEKİLİYOR',640,90,46,t,W(25,'içine'),{bg:YL})}
  else{g+=card('BESİN DEPOSU',640,90,48,t,W(26,'besinleri'),{until:W(26,'boşa')-.2});if(t>W(26,'boşa'))g+=card('HİÇBİR ŞEY BOŞA GİTMEZ!',640,90,44,t,W(26,'boşa'),{bg:GR})}}
 return g}
function sLand(t){const n=at(t);let g='';
 if(n===27){g+=under(t);g+=tad(640,380,2.4,t,{sw:2,hind:1,front:1,tail:.12,col:FR,froggy:1});g+=card('YAKLAŞIK 3 AYLIK',640,90,46,t,ST[27]+.2,{until:W(27,'minicik')-.2});if(t>W(27,'minicik'))g+=big('MİNİK KURBAĞA!',640,130,84,t,W(27,'minicik'),YL)}
 else if(n===28){g+=bank(t,{nopad:1});g+=rock(560,560,1.3);const p=ph(t,W(28,'adım')-.6,W(28,'adım')+.3);const [x,y]=hop(700,640,560,450,90,p);g+=frog(x,y,.45,t,{jump:p>0&&p<1?1:0});if(t>W(28,'yağmuru'))g+=rain(t);
  g+=card('KARAYA İLK ADIM!',640,100,50,t,W(28,'karaya'),{until:W(28,'yağmuru')-.2});if(t>W(28,'yağmuru'))g+=card('ILIK YAZ YAĞMURU',640,100,48,t,W(28,'yağmuru'),{bg:BL})}
 else if(n===29){g+=bgFlat('#eaf7e0','#d6efc8',t);const C=[[640,180,(x,y)=>eggOne(x,y,60,{})],[1000,380,(x,y)=>tad(x,y,.8,t,{sw:6})],[640,580,(x,y)=>tad(x,y,.8,t,{sw:3,hind:1,front:1})],[280,400,(x,y)=>frog(x,y+60,.5,t)]];
  C.forEach(([x,y,f],i)=>{const p=pop(t,ST[29]+.3+i*.5,.4);if(p<=0)return;g+=`<g transform="translate(${x},${y}) scale(${f1(p)}) translate(${-x},${-y})"><circle cx="${x}" cy="${y}" r="120" fill="#fffdf6" stroke="${K}" stroke-width="5"/>${f(x,y)}</g>`});
  if(t>ST[29]+2.3)g+=arrow(760,230,920,300)+arrow(960,500,780,560)+arrow(510,560,360,500)+arrow(320,280,500,200);
  if(t>W(29,'hem suda'))g+=card('SUDA + KARADA',640,390,40,t,W(29,'hem suda'),{bg:YL})}
 else{g+=rays('#fff0c8','#ffe0a0',t);g+=frog(640,620,1,t);g+=big('BAŞKALAŞIM',640,150,96,t,W(30,'başkalaşım'),YL);if(t>W(30,'amfibi'))g+=card('AMFİBİ',640,270,56,t,W(30,'amfibi'),{bg:GR})}
 return g}
function sHunt(t){const n=at(t);let g='';
 if(n===31){g+=bank(t);g+=pad(640,600,1.3);g+=frog(640,580,1,t);g+=card('YENİ HAYAT',640,100,50,t,ST[31]+.2,{until:W(31,'menü')-.2});if(t>W(31,'menü'))g+=card('YEPYENİ MENÜ!',640,100,52,t,W(31,'menü'),{bg:YL})}
 else if(n===32){g+=bank(t);g+=pad(640,600,1.3);g+=frog(640,580,1,t,{look:1});const p=ph(t,ST[32],E(32));g+=bug(lerp(1200,900,p)+Math.sin(t*5)*20,lerp(150,300,p)+Math.cos(t*4)*20,1,t);
  g+=card('KIPIRDAMA...',640,100,50,t,W(32,'kıpırdamadan'),{until:W(32,'yaklaşıyor')-.2});if(t>W(32,'yaklaşıyor'))g+=card('YAKLAŞIYOR...',640,100,50,t,W(32,'yaklaşıyor'))}
 else if(n===33){if(t<W(33,'Sinekler')-.2){g+=bank(t);g+=pad(640,600,1.3);const s0=W(33,'şlap'),tp=t<s0?0:t<s0+.25?(t-s0)/.25:t<s0+.6?1-(t-s0-.25)/.35:0;const bx=lerp(640,880,tp>0?tp:0);g+=frog(640,580,1,t,{tongue:tp>0?[240*tp,-96-160*tp]:null});if(t<s0+.25)g+=bug(880+(t<s0?Math.sin(t*5)*16:0),300,1,t);else if(tp>0)g+=bug(640+240*tp,580-96-160*tp,.8,t);g+=big('ŞLAP!',640,140,110,t,s0,YL)}
  else{g+=bgFlat('#eaf7e0','#d6efc8',t);const M=[['SİNEK','Sinekler',220,(x,y)=>bug(x,y,1.3,t)],['SOLUCAN','solucanlar',500,(x,y)=>worm(x-20,y,1.3)],['SALYANGOZ','salyangozlar',780,(x,y)=>snail(x,y,1.1)],['ÖRÜMCEK','örümcekler',1060,(x,y)=>spider(x,y,1.3)]];
   M.forEach(([l,w,x,f])=>{const p=pop(t,W(33,w),.4);if(p<=0)return;g+=`<g transform="translate(${x},330) scale(${f1(p)}) translate(${-x},-330)">${f(x,330)}</g>`+card(l,x,480,32,t,W(33,w))});g+=card('KURBAĞA MENÜSÜ',640,100,50,t,W(33,'Sinekler')-.2,{bg:YL})}}
 else if(n===34){g+=bgFlat('#eef6ff','#dce9ff',t);const a=(Math.sin((t-ST[34])*2.2)*.5+.5);const ang=lerp(180,-20,a);
  g+=`<path d="M200,560 Q200,300 520,300 L760,330 L760,420 L300,560Z" fill="${FR}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><circle cx="420" cy="280" r="50" fill="${FR}" stroke="${K}" stroke-width="6"/><circle cx="430" cy="276" r="26" fill="#ffe680" stroke="${K}" stroke-width="3"/><ellipse cx="438" cy="276" rx="14" ry="10" fill="${K}"/><path d="M760,380 L330,470" stroke="${K}" stroke-width="5"/>`;
  g+=`<g transform="translate(740,385) rotate(${f1(ang)})"><path d="M0,0 L220,0" stroke="${K}" stroke-width="34" stroke-linecap="round"/><path d="M0,0 L220,0" stroke="#ff7a8a" stroke-width="24" stroke-linecap="round"/></g>`;g+=ring(740,385,t,W(34,'ön tarafına'),'#ffd23f',40);
  g+=card('DİL ÖNDEN BAĞLI',640,90,48,t,W(34,'ön tarafına'),{until:W(34,'fırlat')-.2});if(t>W(34,'fırlat'))g+=card('İLERİ FIRLAT!',640,90,50,t,W(34,'fırlat'),{bg:YL})}
 else{g+=bgFlat('#ffe9f0','#ffd8e4',t);g+=`<path d="M100,420 Q600,380 1000,400" stroke="${K}" stroke-width="64" stroke-linecap="round" fill="none"/><path d="M100,420 Q600,380 1000,400" stroke="#ff7a8a" stroke-width="52" stroke-linecap="round" fill="none"/><circle cx="1020" cy="400" r="60" fill="#ff7a8a" stroke="${K}" stroke-width="6"/>`;for(let i=0;i<6;i++)g+=`<circle cx="${200+i*140}" cy="${400+Math.sin(t*3+i)*4}" r="8" fill="#ffd0dc"/>`;
  g+=bug(1030,340,1.2*(t>W(35,'Böcek')?1:0)+.01,t);g+=card('YUMUŞAK',300,600,40,t,W(35,'yumuşak'))+card('YAPIŞKAN',640,600,40,t,W(35,'yapışkan'),{bg:YL});if(t>W(35,'kurtulamaz'))g+=card('KURTULAMAZ!',980,600,40,t,W(35,'kurtulamaz'),{bg:RD})}
 return g}
function sEyes(t){const n=at(t);let g='';
 if(n===36||n===37){g+=bgFlat('#eaf7e0','#d6efc8',t);const bt=(t-ST[36]);const ei=n===36?ph(t,W(36,'Gözlerini')-.1,W(36,'Gözlerini')+.4)*(.5+.5*Math.abs(Math.sin(bt*1.5))):.5+.5*Math.abs(Math.sin(bt*1.5));
  g+=frog(640,640,1.9,t,{eyesIn:ei});if(n===36){g+=card('YUTARKEN...',640,100,50,t,ST[36]+.2,{until:W(36,'Gözlerini')-.2});if(t>W(36,'Gözlerini'))g+=card('GÖZLER İÇERİ!',640,100,52,t,W(36,'Gözlerini'),{bg:YL})}
  else{g+=arrow(380,180,450,280,'#ffd34d')+arrow(900,180,830,280,'#ffd34d');g+=card('LOKMAYI İTER!',640,100,52,t,W(37,'itmeye'),{bg:YL});g+=card('GÖZLE YUTMA',1060,560,36,t,ST[37]+.3)}}
 else if(n===38){g+=bank(t);g+=`<path d="M640,430 L60,120 A700,700 0 0,1 1220,120Z" fill="#fff6a0" opacity="${f1(.5*ph(t,W(38,'geniş')-.3,W(38,'geniş')+.4))}"/>`;g+=frog(640,600,1,t);g+=ring(584,440,t,W(38,'çıkık'),'#e04f5f',40)+ring(696,440,t,W(38,'çıkık'),'#e04f5f',40);
  g+=card('ÇIKIK GÖZLER',640,100,48,t,W(38,'çıkık'),{until:W(38,'geniş')-.2});if(t>W(38,'geniş'))g+=card('ÇOK GENİŞ GÖRÜŞ',640,100,48,t,W(38,'geniş'),{bg:YL})}
 else{g+=bank(t,{nopad:1});g+=`<g transform="translate(640,${f1(560+Math.sin(t*1.5)*4)}) scale(1.2)">${[-1,1].map(d=>`<circle cx="${d*40}" cy="0" r="28" fill="${FR}" stroke="${K}" stroke-width="5"/><circle cx="${d*40}" cy="-2" r="17" fill="#ffe680" stroke="${K}" stroke-width="3"/><ellipse cx="${d*40+Math.sin(t)*5}" cy="-2" rx="10" ry="7" fill="${K}"/>`).join('')}<rect x="-90" y="6" width="180" height="40" fill="#5ab0d8"/></g>`;
  g+=card('SADECE GÖZLER DIŞARIDA',640,100,46,t,W(39,'gözlerini'),{until:W(39,'gözetle')-.2});if(t>W(39,'gözetle'))g+=card('GİZLİ GÖZCÜ!',640,100,52,t,W(39,'gözetle'),{bg:YL})}
 return g}
function sBody(t){const n=at(t);let g='';
 if(n===40){g+=bank(t,{nopad:1});const hp=ph(t,W(40,'hop')-.2,W(40,'hop')+.6);const dv=ph(t,W(40,'dalıp')-.2,W(40,'dalıp')+.5);g+=heron(220,470,.9);if(dv<1){const [x,y]=hop(380,470,800,560,240,hp);g+=frog(x,y+dv*80,.55,t,{jump:hp>0&&hp<1?1:0,op:1-dv})}else g+=`<ellipse cx="800" cy="580" rx="${f1(40+((t*60)%60))}" ry="16" fill="none" stroke="#fff" stroke-width="4"/>`;
  g+=card('GÜÇLÜ ARKA BACAKLAR',640,90,46,t,W(40,'Arka'),{until:W(40,'hop')-.3});if(t>W(40,'hop')-.3)g+=big('HOP!',800,170,110,t,W(40,'hop')-.2,YL)}
 else{g+=under(t,{noweed:1});const k=Math.sin(t*3)*.15;g+=`<g transform="translate(640,400) scale(2.4) rotate(${f1(k*40)})"><path d="M0,-60 L-90,40 Q-45,20 -40,60 Q-10,30 0,70 Q10,30 40,60 Q45,20 90,40Z" fill="${FR}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M0,-60 L-90,40 M0,-60 L-40,60 M0,-60 L0,70 M0,-60 L40,60 M0,-60 L90,40" stroke="${FRD}" stroke-width="6" stroke-linecap="round"/><path d="M0,-60 V-140" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M0,-60 V-140" stroke="${FR}" stroke-width="16" stroke-linecap="round"/></g>`;
  g+=card('PERDELİ AYAKLAR',640,90,48,t,W(41,'perdeler'),{until:W(41,'yüzücü')-.2});if(t>W(41,'yüzücü'))g+=card('HARİKA YÜZÜCÜ!',640,90,50,t,W(41,'yüzücü'),{bg:YL})}
 return g}
function sSkin(t){const n=at(t);let g='';
 if(n===42){g+=bgFlat('#eaf7e0','#d6efc8',t);g+=frog(640,640,1.6,t,{wet:1});g+=card('İNCE VE NEMLİ DERİ',640,90,46,t,W(42,'İnce'),{until:W(42,'Kurumaması')-.2});if(t>W(42,'Kurumaması'))g+=card('KURUMAMALI!',640,90,52,t,W(42,'Kurumaması'),{bg:RD})}
 else if(n===43){g+=bank(t,{nopad:1});g+=frog(640,600,1.1,t,{wet:1});for(let i=0;i<6;i++){const q=((t*.8+i/6)%1);const a=i/6*Math.PI-Math.PI;g+=`<circle cx="${f1(640+Math.cos(a)*(260-q*150))}" cy="${f1(500+Math.sin(a)*(200-q*120))}" r="12" fill="#5aa5e8" stroke="${K}" stroke-width="3" opacity="${f1(1-q*.5)}"/>`}
  g+=`<g transform="translate(1100,300)"><path d="M-50,-70 L-40,70 H40 L50,-70Z" fill="#dff2ff" stroke="${K}" stroke-width="5"/><rect x="-44" y="0" width="88" height="66" fill="#8ac8f0"/></g>`+xmark(1100,300,.8,t,W(43,'içmez'));g+=card('AĞIZLA SU İÇMEZ',640,90,46,t,W(43,'içmez'),{until:W(43,'emer')-.2});if(t>W(43,'emer'))g+=card('DERİDEN SU EMER!',640,90,48,t,W(43,'emer'),{bg:BL})}
 else if(n===44){g+=under(t,{noweed:1});g+=frog(640,600,1.4,t);for(let i=0;i<7;i++){const q=((t*.6+i/7)%1);const a=i/7*Math.PI*2;g+=`<text x="${f1(640+Math.cos(a)*(380-q*200))}" y="${f1(440+Math.sin(a)*(260-q*140))}" font-size="34" text-anchor="middle" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${f1(1-q*.6)}">O₂</text>`}
  g+=card('DERİDEN NEFES!',640,90,52,t,W(44,'nefes'),{bg:YL})}
 else if(n===45){g+=bank(t,{hot:1,nopad:1});g+=leaf(640,330,1.4,'#4fae4a',-6);g+=`<ellipse cx="640" cy="590" rx="260" ry="40" fill="#000" opacity=".2"/>`;g+=frog(640,600,.8,t,{wet:1});g+=thermo(1120,420,.85);g+=card('SICAKTA GÖLGEDE KAL',640,90,44,t,W(45,'gölgede'))}
 else{g+=bgFlat('#eaf7e0','#d6efc8',t);const sh=ph(t,W(46,'değiştirirsin')-.2,W(46,'değiştirirsin')+.8);const ea=ph(t,W(46,'yersin')-.3,W(46,'yersin')+.3);g+=frog(640,640,1.5,t,{shed:sh*(1-ea),croak:ea>0&&ea<1});
  g+=card('DERİ DEĞİŞTİRME',640,90,48,t,W(46,'değiştirirsin'),{until:W(46,'yersin')-.3});if(t>W(46,'yersin')-.3)g+=card('ESKİ DERİYİ YER!',640,90,50,t,W(46,'yersin')-.3,{bg:YL})}
 return g}
function sWinter(t){const n=at(t);let g='';
 if(n===47){g+=bank(t,{aut:1});g+=leaves(t);g+=frog(640,560,.9,t);g+=card('SONBAHAR',640,100,50,t,ST[47]+.2,{until:W(47,'altı aylık')-.2});if(t>W(47,'altı aylık'))g+=card('6 AYLIK',640,100,52,t,W(47,'altı aylık'),{bg:YL})}
 else if(n===48){g+=bgFlat('#eef6ff','#dce9ff',t);const k=.5+.5*Math.sin((t-ST[48])*1.6);g+=thermo(1060,380,k);g+=frog(520,620,1.3,t,{col:lc('#5a8ac8',FR,k)});g+=card('SOĞUKKANLI',640,90,52,t,W(48,'soğukkanlı'));if(t>W(48,'ısınır'))g+=card('DIŞARISI GİBİ',1060,620,36,t,W(48,'ısınır'))}
 else if(n===49){g+=bank(t,{aut:1,nopad:1});g+=snow(t,24);g+=frog(640,580,1,t,{sleep:1});g+=zz(760,360,t);g+=card('KIŞ UYKUSU',640,100,52,t,W(49,'kış uykusuna'))}
 else if(n===50){g+=`<rect width="1280" height="720" fill="#e0ecf6"/>`;g+=`<g>`+panel(40,140,580,520,'#3a6a8a')+`<rect x="44" y="520" width="572" height="136" rx="20" fill="#5a4230"/>`+frog(330,600,.55,t,{sleep:1,col:'#6a8a4a'})+`</g>`;
  g+=panel(660,140,580,520,'#f0f4f8')+`<rect x="664" y="540" width="572" height="116" rx="20" fill="#7a6a4a"/>`+log(1010,520,.8)+frog(800,600,.5,t,{sleep:1});g+=snow(t,14);
  g+=card('GÖLET DİBİNDE ÇAMUR',330,90,34,t,W(50,'çamura'))+card('KÜTÜK, YAPRAK ALTI',950,90,34,t,W(50,'kütük'))}
 else if(n===51){g+=bgFlat('#dfe8f2','#cbd8e6',t);g+=snow(t,20);g+=frog(480,620,1.2,t,{sleep:1});g+=heartbeat(1000,360,t,.35);g+=zz(600,320,t);g+=card('HER ŞEY YAVAŞLAR',640,90,46,t,W(51,'yavaşlar'),{until:W(51,'enerji')-.2});if(t>W(51,'enerji'))g+=card('ENERJİ TASARRUFU',640,90,46,t,W(51,'enerji'),{bg:YL})}
 else{g+=bank(t);for(let i=0;i<7;i++)g+=flower(100+i*180,470,.6,['#ff7eb6','#b57bff','#ffffff','#ffd34d'][i%4]);g+=frog(640,560,.9,t,{sleep:t<W(52,'uyanır')});g+=card('BAHAR! UYAN!',640,100,48,t,W(52,'uyanır'),{until:W(52,'iki üç kışı')-.2});if(t>W(52,'iki üç kışı'))g+=card('2-3 KIŞ DAHA',640,100,50,t,W(52,'iki üç kışı'),{bg:YL})}
 return g}
function sAdult(t){const n=at(t);let g='';
 if(n===53){g+=rays('#eaf7c8','#d6efa8',t);g+=frog(640,660,2,t);g+=card('2-3 YAŞINDA',640,90,50,t,W(53,'iki üç'),{until:W(53,'yetişkin')-.2});if(t>W(53,'yetişkin'))g+=big('YETİŞKİN!',640,130,90,t,W(53,'yetişkin'),YL)}
 else if(n===54){g+=bank(t,{dusk:1});const p=ph(t,ST[54]+.3,E(54));const k=Math.floor(p*5),q=(p*5)%1;const x=lerp(80,640,p),y=470-Math.sin(q*Math.PI)*70;g+=`<path d="M80,470 Q360,420 640,480" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="14 16"/>`;g+=frog(x,y,.4,t,{jump:q>.1&&q<.9?1:0});g+=heart(640,380,.8,t,W(54,'dönmek'));
  g+=card('EVE DÖNÜŞ',640,90,52,t,W(54,'gölete'),{bg:YL})}
 else if(n===55||n===56){g+=bank(t,{night:1});const big1=n===56;
  if(!big1){[[260,560,.5],[640,600,.7],[1010,560,.5]].forEach(([x,y,s],i)=>{const on=Math.sin(t*5+i*2)>0;g+=pad(x,y+20,s*1.4)+frog(x,y,s,t,{croak:on,sac:on?.7:0,ph:i});g+=notes(x+40,y-120*s,t,ST[55]+i*.3)});g+=big('VRAK VRAK!',640,170,90,t,W(55,'Vrak'),YL);if(t<W(55,'Vrak'))g+=card('ERKEKLER ŞARKI SÖYLER',640,120,44,t,W(55,'şarkı'))}
  else{const s=.5+.5*Math.sin(t*4);g+=pad(640,620,1.6)+frog(640,600,1.3,t,{croak:s>.3,sac:s});g+=notes(760,300,t,ST[56]);g+=card('SES KESESİ',640,100,52,t,W(56,'ses kesesi'),{until:W(56,'yükseltir')-.2});if(t>W(56,'yükseltir'))g+=card('DAHA YÜKSEK SES!',640,100,50,t,W(56,'yükseltir'),{bg:YL})}}
 else if(n===57){g+=bank(t,{night:1});const s=.5+.5*Math.sin(t*4);g+=frog(900,560,.8,t,{croak:s>.3,sac:s});g+=notes(980,400,t,ST[57]);const p=ph(t,W(57,'dinler'),E(57));g+=frog(lerp(200,620,p),560,.7,t,{female:1});g+=heart(760,360,.9,t,W(57,'beğendikleri'));g+=card('DİŞİ DİNLER VE SEÇER',640,100,46,t,W(57,'dişiler'))}
 else{g+=under(t,{surf:1});g+=eggs(640,300,1.2,t,{n:Math.max(1,Math.floor(80*ph(t,ST[58],W(58,'Binlerce')+.5)))});g+=card('YENİ YUMURTALAR',640,560,48,t,W(58,'yumurtalar'),{until:W(58,'Tıpkı')-.2});if(t>W(58,'Tıpkı'))g+=big('TIPKI SENİN GİBİ!',640,580,80,t,W(58,'Tıpkı'),YL)}
 return g}
const REC=[[sEgg,()=>ST[2]+1.5,59,'yumurta'],[sTad,()=>W(7,'Bacak'),59,'iribaş'],[sLegs,()=>W(20,'bir anda')+1,59,'bacakların'],[sChange,()=>E(26)-.3,59,'kuyruğun'],
 [sChange,()=>W(22,'akciğer')+.8,60,'Solungaç'],[sHunt,()=>W(33,'şlap')+.2,60,'Yapışkan'],[sWinter,()=>W(49,'kış uykusuna')+.5,60,'kışı'],[sAdult,()=>ST[55]+1,60,'gölete']];
function sRecap(t){let g=bgFlat('#ffe9a0','#ffdd70',t);const sc=t<ST[60]-.3?59:60;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const ww=280,hh=ww*9/16,gap=ww+24,x=(1280-arr.length*gap)/2+i*gap+12,y=270;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[59]);return g}
function sThreat(t){const n=at(t);let g='';
 if(n===61){g+=bgFlat('#eef6ff','#dce9ff',t);for(let i=0;i<10;i++){const p=pop(t,ST[61]+.3+i*.12,.4);if(p<=0)continue;const x=170+(i%5)*235,y=i<5?330:560,red=i>=6&&t>W(61,'her on');g+=`<g transform="translate(${x},${y}) scale(${f1(p)})"><circle r="92" fill="${red?'#ffb3b3':'#fffdf6'}" stroke="${K}" stroke-width="5"/>${frog(0,70,.42,t,{ph:i})}</g>`}
  g+=card('10 TÜRDEN YAKLAŞIK 4\'Ü TEHLİKEDE',640,110,40,t,W(61,'her on'),{bg:RD})}
 else{const P=[['GÖLETLER KURUYOR','kuruyor',230],['SULAR KİRLENİYOR','kirleniyor',640],['HASTALIKLAR','hastalıklar',1050]];g+=bgFlat('#f4ece0','#e8dcc8',t);
  P.forEach(([l,w,x],i)=>{const p=pop(t,W(62,w),.5);if(p<=0)return;g+=`<g transform="translate(${x},380) scale(${f1(p)})"><circle r="160" fill="${['#e8c890','#8a9a7a','#f0d0e0'][i]}" stroke="${K}" stroke-width="6"/>`+
   (i===0?`<path d="M-100,40 L-40,0 L-60,-40 M-40,0 L40,20 L80,-30 M40,20 L60,80" stroke="#7a5a3a" stroke-width="8" fill="none"/>`:i===1?`<rect x="-50" y="-70" width="100" height="130" rx="10" fill="#5a5a5a" stroke="${K}" stroke-width="5"/><path d="M-50,-20 H50" stroke="#f0d030" stroke-width="12"/><path d="M-90,90 q40,-30 80,0 t80,0" stroke="#6a3a8a" stroke-width="10" fill="none"/>`:[0,1,2,3,4,5].map(k=>`<path d="M0,0 L${f1(Math.cos(k)*80)},${f1(Math.sin(k)*80)}" stroke="#a03a6a" stroke-width="8"/>`).join('')+`<circle r="56" fill="#d84a8a" stroke="${K}" stroke-width="5"/><circle cx="-18" cy="-10" r="8" fill="${K}"/><circle cx="18" cy="-10" r="8" fill="${K}"/>`)+`</g>`+card(l,x,600,32,t,W(62,w),{bg:RD})})}
 return g}
function sHelp(t){const n=at(t);let g='';
 if(n===63){g+=bank(t,{nopad:1});for(let i=0;i<6;i++)g+=tad(400+i*90,560+(i%2)*30,.3,t,{sw:10,ph:i});g+=person(1100,640,1.3,'#e9a94a');g+=hand(260,300,1)+xmark(260,300,.9,t,W(63,'yerinde'));
  g+=card('YERİNDE BIRAK',640,90,48,t,W(63,'yerinde'),{until:W(63,'izle')-.2,bg:GR});if(t>W(63,'izle'))g+=card('SADECE İZLE!',640,90,52,t,W(63,'izle'),{bg:YL})}
 else{g+=bank(t);g+=flower(120,500,.6)+flower(1180,500,.6,'#b57bff');g+=person(1100,640,1.3,'#6cbf4a',{point:1});g+=frog(lerp(-100,420,ph(t,W(64,'gelmeyi')-.5,W(64,'gelmeyi')+.6)),560,.5,t);
  if(t>W(64,'balık')&&t<W(64,'Kurbağalar'))g+=fish(760,560,.8)+xmark(760,560,.8,t,W(64,'balık'));
  g+=card('BAHÇEDE MİNİ GÖLET',640,90,46,t,W(64,'gölet'),{until:W(64,'balık')-.2,bg:GR});if(t>W(64,'balık')&&t<W(64,'Kurbağalar')-.2)g+=card('BALIK KOYMA!',640,90,52,t,W(64,'balık'),{bg:RD});if(t>W(64,'Kurbağalar'))g+=card('KURBAĞALAR GELİR!',640,90,50,t,W(64,'Kurbağalar'),{bg:YL})}
 return g}
function sFinal(t){let g=bank(t,{dusk:1});g+=pad(640,600,1.4);const q=((t-ST[65])*.4)%1;const jp=q<.25?q/.25:0;g+=frog(640,580-Math.sin(jp*Math.PI)*120,1,t,{jump:jp>0?1:0});
 g+=card('SUDA DOĞDUN, KARADA YAŞIYORSUN',640,660,36,t,ST[65]+.2,{until:W(65,'Çünkü')-.2});if(t>W(65,'Çünkü'))g+=big('SEN BİR KURBAĞASIN!',640,170,84,t,W(65,'Çünkü'),YL)+spark(180,260,1,t,W(65,'Çünkü')+.3)+spark(1100,240,.9,t,W(65,'Çünkü')+.6);return g}
function kartResmi(){const t=3;return `${bank(t)}${pad(640,640,1.4)}${frog(640,620,1.05,t)}${big('SEN BİR KURBAĞASIN!',640,140,72,t,0,YL)}`}

// ================= kurgu =================
const SH=[[0,sIntro],[B(2),sEgg,'zoom'],[B(7),sTad,'fade'],[B(13),sDanger1,'push'],[B(17),sLegs,'iris'],[B(21),sChange,'fade'],[B(27),sLand,'zoom'],
 [B(31),sHunt,'push'],[B(36),sEyes,'iris'],[B(40),sBody,'fade'],[B(42),sSkin,'push'],[B(47),sWinter,'fade'],[B(53),sAdult,'iris'],[B(59),sRecap,'iris'],[B(61),sThreat,'fade'],[B(63),sHelp,'push'],[B(65),sFinal,'fade']];
