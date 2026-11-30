// ================= yarasa (cüce yarasa, Pipistrellus pipistrellus) =================
const at=t=>{let i=1;while(i<DUR.length&&t>=ST[i+1]-.3)i++;return i};
const f1=v=>(+v).toFixed(1);
const num=n=>Math.round(n).toLocaleString('tr-TR');
const YL='#ffd34d',RD='#ffb3b3',GR='#bff0d8',BL='#cfe9ff';
const FUR='#8a5a3a',MEM='#4a3028',PINK='#f2b0a8';
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function person(x,y,s,c='#5aa5c9',o={}){const arm=o.wave?`<path d="M30,-160 L74,${f1(-224+Math.sin((o.t||0)*8)*12)}" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M30,-160 L74,${f1(-224+Math.sin((o.t||0)*8)*12)}" stroke="#f3c9a0" stroke-width="10" stroke-linecap="round"/>`:o.lamp?`<path d="M30,-160 L80,-170" stroke="${K}" stroke-width="16" stroke-linecap="round"/><rect x="74" y="-182" width="40" height="22" rx="5" fill="#ffd34d" stroke="${K}" stroke-width="4"/>`:o.point?`<path d="M30,-160 L90,-150" stroke="${K}" stroke-width="16" stroke-linecap="round"/>`:'';
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="#5a3a22"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/>${arm}</g>`}

// yarasa. origin: gövde ortası (hang: ayak ucu). o: fly, flap(-1..1), f(hız), fold, hang, baby, grow(0..1 tüy), open(göz), call(ağız açık), fat, fox, flip, rot, op, ph, sleep
function wing(fur,mem){const S='30,-20',El='100,-62',Wr='150,-100';
 return `<path d="M${S} L${El} L${Wr} L300,-110 Q262,-62 310,-22 Q246,8 262,58 Q206,46 172,90 Q118,52 34,62Z" fill="${mem}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`+
 `<path d="M${S} L${El} L${Wr} M${Wr} L300,-110 M${Wr} L310,-22 M${Wr} L262,58 M${Wr} L172,90" fill="none" stroke="${lc(mem,'#000000',.45)}" stroke-width="5" stroke-linecap="round"/>`+
 `<path d="M${Wr} q-14,-20 -2,-34" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`}
function bat(x,y,s,t,o={}){const ph0=o.ph||0,gr=o.grow||0;
 const fur=o.fox?'#c0702e':o.baby?lc(PINK,FUR,gr):FUR,mem=o.baby?lc('#e0928c',MEM,gr):MEM,head=o.fox?'#d08a3a':fur;
 let fl=o.flap!=null?o.flap:(o.fly?Math.sin(t*(o.f||9)+ph0):0);const a=fl*34;let g='';
 if(!o.fold){g+=`<g transform="rotate(${f1(-a)} 30 -20)">${wing(fur,mem)}</g><g transform="scale(-1,1) rotate(${f1(-a)} 30 -20)">${wing(fur,mem)}</g>`}
 const fx=1+(o.fat||0)*.4;
 g+=`<path d="M-14,56 l-4,18 l-6,-4 M14,56 l4,18 l6,-4" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
 g+=`<ellipse cx="0" cy="4" rx="${f1(40*fx)}" ry="56" fill="${fur}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="0" cy="14" rx="${f1(24*fx)}" ry="34" fill="${lc(fur,'#ffffff',.25)}"/>`;
 if(o.fold)g+=`<path d="M-30,-40 Q-80,0 -54,70 Q-36,92 -12,74 Q-30,20 -30,-40Z" fill="${mem}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M30,-40 Q80,0 54,70 Q36,92 12,74 Q30,20 30,-40Z" fill="${mem}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 // kulaklar
 const er=o.fox?.6:1;g+=`<path d="M-30,-98 L${-48*er-6},${-150*er+10} L-6,-112Z M30,-98 L${48*er+6},${-150*er+10} L6,-112Z" fill="${head}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-28,-104 L${-40*er-4},${-136*er+10} L-14,-112Z M28,-104 L${40*er+4},${-136*er+10} L14,-112Z" fill="#e89a96"/>`;
 g+=`<ellipse cx="0" cy="-80" rx="44" ry="40" fill="${head}" stroke="${K}" stroke-width="${SW}"/>`;
 if(o.fox)g+=`<ellipse cx="0" cy="-58" rx="22" ry="24" fill="${head}" stroke="${K}" stroke-width="${SW}"/>`;
 const shut=o.sleep||(o.baby&&!o.open);
 if(shut)g+=`<path d="M-26,-86 q10,8 20,0 M6,-86 q10,8 20,0" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`;
 else{const bl=Math.sin(t*1.3+ph0)>.97?1:0;g+=bl?`<path d="M-26,-86 h20 M6,-86 h20" stroke="${K}" stroke-width="4"/>`:`<circle cx="-16" cy="-86" r="10" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="16" cy="-86" r="10" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="-14" cy="-85" r="5.5" fill="${K}"/><circle cx="18" cy="-85" r="5.5" fill="${K}"/>`}
 g+=`<ellipse cx="0" cy="${o.fox?-44:-64}" rx="9" ry="6" fill="${lc(fur,'#000000',.5)}" stroke="${K}" stroke-width="3"/>`;
 if(o.call)g+=`<ellipse cx="0" cy="${o.fox?-30:-50}" rx="9" ry="${f1(6+3*Math.abs(Math.sin(t*12)))}" fill="#7a2a2a" stroke="${K}" stroke-width="3"/>`;
 else g+=`<path d="M-9,${o.fox?-32:-52} q9,7 18,0" fill="none" stroke="${K}" stroke-width="3"/>`+(o.baby?'':`<path d="M-6,${o.fox?-30:-50} l2,6 l2,-5 M4,${o.fox?-30:-50} l2,6 l2,-5" fill="#fff" stroke="${K}" stroke-width="1.5"/>`);
 let tr=`translate(${x},${y}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})`;if(o.hang)tr+=' rotate(180) translate(0,-72)';
 return `<g transform="${tr}" opacity="${o.op??1}">${g}</g>`}
function bug(x,y,s,t,o={}){const w=Math.sin(t*40+(o.ph||0))*.5+.5;let g='';
 if(o.moth)g=`<ellipse cx="-26" cy="${f1(-10-w*8)}" rx="34" ry="${f1(20+w*6)}" fill="#e8d6a8" stroke="${K}" stroke-width="4"/><ellipse cx="26" cy="${f1(-10-w*8)}" rx="34" ry="${f1(20+w*6)}" fill="#e8d6a8" stroke="${K}" stroke-width="4"/><ellipse rx="10" ry="26" fill="#a08a60" stroke="${K}" stroke-width="4"/><path d="M-4,-24 q-10,-18 -20,-20 M4,-24 q10,-18 20,-20" fill="none" stroke="${K}" stroke-width="3"/>`;
 else g=`<ellipse cx="-14" cy="-14" rx="22" ry="${f1(8+w*4)}" fill="#eef8ff" fill-opacity=".8" stroke="${K}" stroke-width="3" transform="rotate(-30 -14 -14)"/><ellipse cx="14" cy="-14" rx="22" ry="${f1(8+w*4)}" fill="#eef8ff" fill-opacity=".8" stroke="${K}" stroke-width="3" transform="rotate(30 14 -14)"/><path d="M-6,4 l-20,26 M0,6 l0,30 M6,4 l20,26" stroke="${K}" stroke-width="3"/><ellipse rx="7" ry="20" fill="#6a6a6a" stroke="${K}" stroke-width="3"/><path d="M0,-20 l0,-22" stroke="${K}" stroke-width="3"/>`;
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s})">${g}</g>`}
// tiz ses yayları (dir: 1 sağa, -1 sola)
function calls(x,y,t,a,dir=1,col='#ffffff',sp=.9,D=360,n=4){if(t<a)return '';let g='';for(let i=0;i<n;i++){const q=((t-a)*sp+i/n)%1,r=24+q*46;const cx=x+dir*q*D;
 g+=`<path d="M${f1(cx)},${f1(y-r)} Q${f1(cx+dir*r*.7)},${y} ${f1(cx)},${f1(y+r)}" fill="none" stroke="${col}" stroke-width="${f1(9*(1-q)+3)}" stroke-linecap="round" opacity="${f1(1-q*.8)}"/>`}return g}
function stars(t,n=30){let g='';for(let i=0;i<n;i++)g+=`<circle cx="${(i*197)%1280}" cy="${(i*83)%320}" r="${1.5+i%3}" fill="#fff6c8" opacity="${f1(.5+.4*Math.sin(t*2+i))}"/>`;return g}
function houses(c='#16203a',w='#ffd86a'){let g='';[[0,520,220],[200,470,180],[360,540,200],[540,490,170],[700,520,220],[900,480,180],[1060,530,240]].forEach(([x,y,wd],i)=>{g+=`<path d="M${x},720 V${y} L${x+wd/2},${y-70} L${x+wd},${y} V720Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;if(i%2===0)g+=`<rect x="${x+wd/2-20}" y="${y+40}" width="40" height="44" fill="${w}" stroke="${K}" stroke-width="4"/>`});return g}
function streetLamp(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-400" r="130" fill="#fff3a0" opacity=".25"/><rect x="-10" y="-400" width="20" height="400" fill="#3a3f4a" stroke="${K}" stroke-width="5"/><path d="M-40,-400 L40,-400 L24,-440 L-24,-440Z" fill="#ffe680" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>`}
function night(t,o={}){const sky=o.dawn?'#f4b88a':o.dusk?'#3a3a6a':'#1d2a4a';let g=`<rect width="1280" height="720" fill="${sky}"/>`;
 if(!o.dawn){g+=stars(t,26);if(!o.nomoon)g+=moon(1100,110,44)}else g+=`<circle cx="1100" cy="700" r="120" fill="#ffd86a" stroke="${K}" stroke-width="5"/>`;
 if(o.lamp!=null)g+=streetLamp(o.lamp,720,1,t);
 if(!o.nohouse)g+=houses(o.dawn?'#6a4a5a':'#16203a');if(o.trees)g+=tree(140,720,.8,{dark:!o.dawn})+tree(1150,720,.7,{dark:!o.dawn});return g}
function roost(t,o={}){let g=`<rect width="1280" height="720" fill="#3e2c20"/>`;const day=o.day;
 g+=`<rect x="1010" y="230" width="180" height="140" rx="8" fill="${day?'#a8d8f0':'#1d2a4a'}" stroke="${K}" stroke-width="6"/>`;if(!day)g+=`<circle cx="1150" cy="270" r="20" fill="#fff6c8"/>`;g+=`<path d="M1100,230 V370 M1010,300 H1190" stroke="${K}" stroke-width="5"/>`;
 g+=`<path d="M-20,620 L640,-40 L1300,620" fill="none" stroke="${K}" stroke-width="54" stroke-linejoin="round"/><path d="M-20,620 L640,-40 L1300,620" fill="none" stroke="#7a5232" stroke-width="40" stroke-linejoin="round"/>`;
 g+=`<path d="M60,${o.by||150} H1220" stroke="${K}" stroke-width="44"/><path d="M60,${o.by||150} H1220" stroke="#8a6040" stroke-width="32"/>`;
 g+=`<rect x="0" y="660" width="1280" height="60" fill="#6a4a2e" stroke="${K}" stroke-width="5"/>`;if(o.warm)g+=`<rect width="1280" height="720" fill="#ff9a40" opacity="${o.warm*.18}"/>`;return g}
function cave(t,o={}){let g=`<rect width="1280" height="720" fill="#2e2a30"/>`;g+=`<path d="M0,0 H1280 V120 L1220,170 L1160,110 L1090,200 L1020,120 L940,160 L860,100 L780,190 L700,110 L620,150 L540,100 L460,200 L380,120 L300,160 L220,100 L140,180 L60,110 L0,150Z" fill="#4a4450" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;
 g+=`<path d="M0,620 Q320,580 640,610 T1280,600 V720 H0Z" fill="#4a4450" stroke="${K}" stroke-width="6"/>`;if(o.ice)for(let i=0;i<8;i++)g+=`<path d="M${120+i*150},${130+(i%3)*20} l8,40 l8,-40" fill="#cfe9ff" stroke="${K}" stroke-width="3"/>`;return g}
function tree(x,y,s,o={}){const c=o.dark?'#2a5a3a':o.aut?'#d8892e':'#4fae4a';return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,0 L-30,-260 L30,-260 L40,0Z" fill="#7a5232" stroke="${K}" stroke-width="6"/><circle cx="0" cy="-330" r="130" fill="${c}" stroke="${K}" stroke-width="6"/><circle cx="-90" cy="-280" r="80" fill="${c}" stroke="${K}" stroke-width="6"/><circle cx="90" cy="-280" r="80" fill="${c}" stroke="${K}" stroke-width="6"/>${o.hole?`<ellipse cx="0" cy="-150" rx="18" ry="28" fill="#1a1410" stroke="${K}" stroke-width="4"/>`:''}${o.box?batBox(0,-140,1):''}</g>`}
function batBox(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-46,-60 L46,-60 L46,60 L-46,60Z" fill="#c8945a" stroke="${K}" stroke-width="5"/><path d="M-58,-56 L0,-90 L58,-56Z" fill="#8a5a32" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="-34" y="48" width="68" height="10" fill="#1a1410"/><path d="M-30,-30 H30 M-30,-6 H30 M-30,18 H30" stroke="#a87a48" stroke-width="3"/></g>`}
function sugar(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-50,-30 L0,-56 L50,-30 L50,30 L0,56 L-50,30Z" fill="#ffffff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-50,-30 L0,-4 L50,-30 M0,-4 V56" fill="none" stroke="${K}" stroke-width="4"/><path d="M0,-4 L50,-30 L50,30 L0,56Z" fill="#e6eef5"/><path d="M-50,-30 L0,-56 L50,-30 L0,-4Z" fill="#f8fbff"/></g>`}
function bird(x,y,s,t){const a=Math.sin(t*8)*18;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-10,0 Q-60,${f1(-40-a)} -110,${f1(-20-a)} Q-60,10 -10,10Z" fill="#7ab8e8" stroke="${K}" stroke-width="5"/><ellipse rx="60" ry="34" fill="#9ad0f4" stroke="${K}" stroke-width="5"/><circle cx="54" cy="-30" r="28" fill="#9ad0f4" stroke="${K}" stroke-width="5"/><path d="M78,-34 L108,-26 L78,-18Z" fill="#ffb03a" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="62" cy="-36" r="5" fill="${K}"/></g>`}
function umbrella(x,y,s){let r='';for(let i=-2;i<=2;i++)r+=`<path d="M0,-150 L${i*70},-40" stroke="#2a5a8a" stroke-width="5"/>`;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-180,-40 Q-160,-170 0,-170 Q160,-170 180,-40 Q150,-60 110,-40 Q70,-60 35,-40 Q0,-60 -35,-40 Q-70,-60 -110,-40 Q-150,-60 -180,-40Z" fill="#5aa5e8" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>${r}<path d="M0,-170 V80 Q0,110 -30,100" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/></g>`}
function leaves(t,n=16){let g='';for(let i=0;i<n;i++){const x=((i*157+t*40)%1400)-60,y=((i*89+t*60*(1+i%3*.2))%800)-40;g+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="16" ry="9" fill="${['#e0882e','#c84a2a','#f0b030'][i%3]}" stroke="${K}" stroke-width="3" transform="rotate(${f1(t*90+i*40)} ${f1(x)} ${f1(y)})"/>`}return g}
function snow(t,n=40){let g='';for(let i=0;i<n;i++){const x=((i*157+t*30*(1+i%3*.3))%1400)-60,y=((i*89+t*50*(1+i%4*.2))%800)-40;g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${4+i%3*2}" fill="#fff" opacity=".9"/>`}return g}
function zz(x,y,t){return [0,1,2].map(i=>{const q=((t*.6+i/3)%1);return `<text x="${f1(x+q*60)}" y="${f1(y-q*90)}" font-size="${40+i*10}" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${f1(1-q)}">Z</text>`}).join('')}
function fruit(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="40" fill="#ff9d1e" stroke="${K}" stroke-width="5"/><path d="M0,-40 q10,-24 30,-26 q-6,22 -30,26Z" fill="#6cbf4a" stroke="${K}" stroke-width="4"/></g>`}
function fish(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,0 Q0,-40 50,0 Q0,40 -60,0Z M50,0 L90,-30 L90,30Z" fill="#7ac0e8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="-34" cy="-6" r="5" fill="${K}"/></g>`}
function flower(x,y,s,c='#ff7eb6'){let p='';for(let k=0;k<6;k++)p+=`<ellipse cx="0" cy="-26" rx="16" ry="26" fill="${c}" stroke="${K}" stroke-width="4" transform="rotate(${k*60})"/>`;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 V160" stroke="#3a8a32" stroke-width="10"/>${p}<circle r="16" fill="#ffd34d" stroke="${K}" stroke-width="4"/></g>`}
function trMap(){return `<path d="M60,220 Q300,160 600,200 Q900,160 1220,210 Q1240,370 1220,400 Q1000,460 800,420 Q620,440 450,400 Q250,420 80,380Z" fill="#e8d4a0" stroke="${K}" stroke-width="6"/><text x="640" y="395" text-anchor="middle" font-size="56" fill="${K}">TÜRKİYE</text>`}
function amMap(hi){return `<path d="M180,120 Q300,80 420,140 Q460,220 380,280 Q340,320 300,300 Q220,290 180,120Z" fill="#8ad06a" stroke="${K}" stroke-width="5"/><path d="M300,300 Q340,320 360,360 Q420,380 440,440 Q420,560 360,640 Q320,580 320,480 Q300,400 300,300Z" fill="${hi?'#ff8a6a':'#8ad06a'}" stroke="${K}" stroke-width="5"/>`}
function heartbeat(x,y,t,sp){const q=((t*sp)%1);const s=1+.25*Math.max(0,Math.sin(q*Math.PI*2));return `<g transform="translate(${x},${y}) scale(${f1(s*2)})"><path d="M0,22 C-40,-6 -30,-40 0,-22 C30,-40 40,-6 0,22Z" fill="#e04f5f" stroke="${K}" stroke-width="3" stroke-linejoin="round"/></g>`}
function fatBar(x,y,p,lbl='YAĞ'){return `<g transform="translate(${x},${y})"><rect x="-30" y="-150" width="60" height="300" rx="14" fill="#fffdf6" stroke="${K}" stroke-width="5"/><rect x="-22" y="${f1(142-284*p)}" width="44" height="${f1(284*p)}" rx="10" fill="#ffc533"/><text y="196" text-anchor="middle" font-size="34" fill="#fff" stroke="${K}" stroke-width="5" paint-order="stroke">${lbl}</text></g>`}
function thermo(x,y,p){return `<g transform="translate(${x},${y})"><rect x="-18" y="-140" width="36" height="200" rx="18" fill="#fffdf6" stroke="${K}" stroke-width="5"/><circle cy="80" r="34" fill="#5aa5e8" stroke="${K}" stroke-width="5"/><rect x="-9" y="${f1(60-180*p)}" width="18" height="${f1(180*p+10)}" fill="${p>.5?'#e04f5f':'#5aa5e8'}"/></g>`}

function LBL(t){const L=[[7,'GİRİŞ'],[10,'SEVİYE 1'],[13,'SEVİYE 2'],[15,'SEVİYE 3'],[19,'SEVİYE 4'],[22,'SEVİYE 5'],[28,'SEVİYE 6'],[32,'SEVİYE 7'],[36,'SEVİYE 8'],[39,'SEVİYE 9'],[44,'SEVİYE 10'],[48,'SEVİYE 11'],[53,'SEVİYE 12']];for(const [i,l] of L)if(t<B(i))return l;return 'FİNAL'}

// ================= sahneler =================
function sIntro(t){let g=night(t,{trees:1});const p=ph(t,ST[1]-.3,E(1)+.8);g+=bat(lerp(-200,640,p),lerp(500,380,p)+Math.sin(t*3)*20,1,t,{fly:1});g+=big('YARASA!',640,170,110,t,W(1,'yarasa'),YL);return g}
function sBirth(t){const n=at(t);let g=roost(t);
 if(n===2){g+=bat(640,172,1.3,t,{hang:1,fold:1});const bp=pop(t,W(2,'doğdun'),.5);if(bp>0)g+=bat(640,520,.45*bp,t,{baby:1,fold:1});g+=card('HAZİRAN GECESİ',640,600,44,t,ST[2]+.2,{until:W(2,'çatı')-.2});if(t>W(2,'çatı'))g+=card('ÇATI ARASI',640,600,46,t,W(2,'çatı'),{until:W(2,'baş aşağı')-.2});if(t>W(2,'baş aşağı'))g+=card('ANNEN BAŞ AŞAĞI!',640,600,44,t,W(2,'baş aşağı'))}
 else{g+=bat(470,420,1.2,t,{baby:1,fold:1});g+=card('TÜYSÜZ',900,250,40,t,W(3,'tüysüz'))+card('PEMBE',900,330,40,t,W(3,'pembe'))+card('GÖZLER KAPALI',900,410,40,t,W(3,'gözleri'));
  if(t>W(3,'şeker')-.3){g+=`<rect x="0" y="0" width="1280" height="720" fill="#fff3d6" opacity="${f1(ph(t,W(3,'şeker')-.3,W(3,'şeker')))}"/>`;const q=ph(t,W(3,'şeker')-.3,W(3,'şeker'));g+=`<g opacity="${f1(q)}">${bat(380,430,.7,t,{baby:1,fold:1})}${sugar(900,450,1.6)}<path d="M180,620 H1100" stroke="${K}" stroke-width="8"/></g>`;g+=card('ŞEKER KÜPÜNDEN HAFİF!',640,110,46,t,W(3,'şeker'))}}
 return g}
function sMilk(t){const n=at(t);let g='';
 if(n===4){g+=roost(t,{warm:.6});g+=bat(640,172,1.5,t,{hang:1,fold:1});g+=bat(640,470,.42,t,{baby:1,fold:1,hang:1,rot:0});g+=heart(780,420,.8,t,W(4,'sütünü'))+heart(500,450,.6,t,W(4,'sütünü')+.3);g+=card('İLK SÜT',640,640,48,t,W(4,'sütünü'))}
 else if(n===5){g+=bgFlat('#eef6ff','#dce9ff',t);g+=bird(360,330,1.3,t);g+=xmark(360,330,1.4,t,W(5,'kuş'));g+=bat(920,360,.7,t,{fly:1});
  g+=card('KUŞ DEĞİL!',640,100,52,t,W(5,'kuş'),{until:W(5,'memelidir')-.3});if(t>W(5,'memelidir')-.3)g+=card('MEMELİ!',640,100,56,t,W(5,'memelidir')-.2,{bg:YL});
  g+=card('KEDİ',220,620,36,t,W(5,'kediler'))+card('AT',420,620,36,t,W(5,'atlar'))+card('İNSAN',620,620,36,t,W(5,'insanlar'))}
 else{g+=night(t,{nohouse:1});const p=ph(t,ST[6],E(6)+.5);g+=bat(lerp(300,900,p),360+Math.sin(t*2)*30,1.2,t,{fly:1});g+=big('UÇABİLEN TEK MEMELİ!',640,640,72,t,W(6,'tek memeliler'),YL);g+=card('ÇOK ÖZEL',640,100,48,t,ST[6]+.3)}
 return g}
function colony(t,cnt){let g='';for(let i=0;i<cnt;i++){const x=110+(i%12)*96,row=Math.floor(i/12);g+=bat(x,172,.42,t,{hang:1,fold:1,ph:i,rot:Math.sin(t+i)*3})+(i%3===0?bat(x,172+90,.18,t,{hang:1,fold:1,baby:1}):'')}return g}
function sColony(t){const n=at(t);let g=roost(t);
 if(n===7){const c=Math.floor(lerp(1,12,ph(t,ST[7],W(7,'yüzlerce')+.6)));g+=colony(t,c);g+=card('ONLARCA, HATTA YÜZLERCE!',640,520,44,t,W(7,'onlarca'),{until:W(7,'doğumevi')-.2});if(t>W(7,'doğumevi'))g+=big('YARASA DOĞUMEVİ',640,560,80,t,W(7,'doğumevi'),YL)}
 else if(n===8){g+=roost(t,{warm:ph(t,ST[8],E(8))});g+=colony(t,12);for(let i=0;i<5;i++){const q=((t*.5+i/5)%1);g+=`<path d="M${200+i*220},${600-q*200} q20,-30 0,-60 q-20,-30 0,-60" fill="none" stroke="#ff9a40" stroke-width="8" stroke-linecap="round" opacity="${f1(1-q)}"/>`}g+=card('SOKUL, ISIN!',640,560,48,t,W(8,'sokulup'),{until:W(8,'sıcacık')-.2});if(t>W(8,'sıcacık'))g+=card('SICACIK!',640,560,54,t,W(8,'sıcacık'),{bg:YL})}
 else{g+=roost(t,{by:60});g+=bat(560,82,1.6,t,{hang:1,fold:1});g+=bat(800,420,.8,t,{baby:1,fold:1,rot:-20});g+=ring(800,480,t,W(9,'ayaklarınla'),'#ffd23f',70);g+=card('1 GÜNLÜK',1060,560,44,t,ST[9]+.2);g+=card('SIMSIKI TUTUN!',640,640,48,t,W(9,'sımsıkı'))}
 return g}
function sMom(t){const n=at(t);let g='';
 if(n===10){g+=roost(t);g+=colony(t,0);for(let i=0;i<5;i++)g+=bat(260+i*120,172,.2,t,{hang:1,fold:1,baby:1,ph:i});const p=ph(t,W(10,'uçuyor')-.3,E(10));g+=bat(lerp(520,1100,p),lerp(390,290,p),.5,t,{fly:p>0,fold:p<=0,hang:p<=0,op:p>.9?Math.max(0,1-(p-.9)*10):1});if(p<=0)g+=bat(520,172,.5,t,{hang:1,fold:1});
  g+=card('ANNE AVA ÇIKTI',640,560,48,t,W(10,'yemek'))}
 else if(n===11){g+=roost(t);const P=[];for(let i=0;i<10;i++)g+=bat(200+i*95,172,.22,t,{hang:1,fold:1,baby:1,ph:i});const p=ph(t,ST[11],W(11,'bulmayı'));g+=bat(lerp(1100,770,p),lerp(300,420,p),.5,t,{fly:1});g+=ring(770,250,t,W(11,'bulmayı'),'#ffd23f',60);g+=card('YÜZLERCE YAVRU',640,600,44,t,ST[11]+.3,{until:W(11,'bulmayı')-.2});if(t>W(11,'bulmayı'))g+=card('BULDU!',640,600,54,t,W(11,'bulmayı'),{bg:GR})}
 else{g+=bgFlat('#fff3d6','#ffe9b8',t);g+=bat(380,520,.9,t,{baby:1,fold:1,call:t>W(12,'cıvıltını')&&t<W(12,'kokunu')});g+=bat(900,420,1,t,{fly:1,f:4});
  if(t>W(12,'cıvıltını'))g+=calls(470,380,t,W(12,'cıvıltını'),1,'#e04f5f',.8,300);if(t>W(12,'kokunu'))for(let i=0;i<3;i++){const q=((t*.7+i/3)%1);g+=`<path d="M${f1(470+q*300)},${f1(560-q*30+i*16)} q20,-14 40,0 t40,0" fill="none" stroke="#c99bff" stroke-width="8" stroke-linecap="round" opacity="${f1(1-q)}"/>`}
  g+=card('SESİNİ TANIR',640,110,48,t,W(12,'cıvıltını'),{until:W(12,'kokunu')-.2});if(t>W(12,'kokunu'))g+=card('SES + KOKU',640,110,52,t,W(12,'kokunu'),{bg:YL})}
 return g}
function sGrow(t){const n=at(t);let g=bgFlat('#fff3d6','#ffe9b8',t);
 if(n===13){const gr=ph(t,W(13,'tüylerle')-.3,E(13));g+=bat(640,400,1.4,t,{baby:1,fold:1,grow:gr,open:t>W(13,'gözlerin')});g+=card('YAKLAŞIK 1 HAFTALIK',640,100,44,t,ST[13]+.2);g+=card('GÖZLER AÇILDI',360,620,38,t,W(13,'gözlerin'))+card('TÜYLER ÇIKTI',920,620,38,t,W(13,'tüylerle'))}
 else{const w=ph(t,ST[14],W(14,'yakından'));g+=`<g transform="translate(640,400) scale(${f1(lerp(.5,1.1,w))}) translate(-640,-400)">${bat(640,400,1,t,{baby:1,grow:1,open:1,flap:.2})}</g>`;g+=card('KANATLAR BÜYÜYOR',640,100,46,t,W(14,'kanatların'),{until:W(14,'yakından')-.2});if(t>W(14,'yakından'))g+=card('YAKINDAN BAKALIM!',640,100,46,t,W(14,'yakından'))}
 return g}
function bigWing(t,o={}){let g=`<g transform="translate(260,440) scale(2.4)">${wing(FUR,'#6a4a3e')}</g>`;return g}
function sWing(t){const n=at(t);let g=bgFlat('#eef6ff','#dce9ff',t);g+=`<ellipse cx="200" cy="450" rx="90" ry="120" fill="${FUR}" stroke="${K}" stroke-width="5"/>`+bigWing(t);
 if(n===15){g+=hand(1100,560,1.4*pop(t,W(15,'eldir'),.5));g+=card('KOCAMAN BİR EL!',640,90,50,t,W(15,'eldir'));if(t>W(15,'uzun'))g+=ring(820,160,t,W(15,'uzun'),'#e04f5f',80)+card('UZUN PARMAKLAR',820,290,38,t,W(15,'uzun'))}
 else if(n===16){g+=ring(800,300,t,W(16,'deri'),'#ffd23f',110);g+=card('İNCE, ESNEK DERİ',640,90,48,t,W(16,'deri'),{until:W(16,'şemsiye')-.2});if(t>W(16,'şemsiye')){g+=umbrella(1080,420,.9*pop(t,W(16,'şemsiye'),.5));g+=card('ŞEMSİYE GİBİ!',640,90,50,t,W(16,'şemsiye'))}}
 else if(n===17){g+=ring(608,200,t,W(17,'Başparmağın'),'#e04f5f',60);g+=card('BAŞPARMAK',640,90,52,t,W(17,'Başparmağın'),{until:W(17,'tırmanıyorsun')-.2});if(t>W(17,'tutunuyor'))g+=card('TUTUN, TIRMAN!',640,90,50,t,W(17,'tutunuyor'))}
 else{g+=big('EL KANATLILAR!',780,150,92,t,W(18,'el kanatlılar'),YL);g+=hand(1100,560,1.2*pop(t,W(18,'el kanatlılar')+.3,.5))}
 return g}
function sFly(t){const n=at(t);let g='';
 if(n===19){g+=roost(t);g+=bat(640,172,.9,t,{hang:1,flap:Math.sin(t*10)*.8});g+=card('YAKLAŞIK 3 HAFTALIK',640,600,44,t,ST[19]+.2,{until:W(19,'deneme')-.2});if(t>W(19,'deneme'))g+=card('DENEME UÇUŞU!',640,600,50,t,W(19,'deneme'))}
 else if(n===20){g+=roost(t);const s=ph(t,W(20,'güçleniyor')-.3,E(20));const wob=(1-s);g+=bat(640+Math.sin(t*3)*200,400+Math.sin(t*7)*80*wob,.7,t,{fly:1,f:12,rot:Math.sin(t*6)*30*wob});
  g+=card('BİRAZ SAKAR',640,620,48,t,W(20,'sakar'),{until:W(20,'güçleniyor')-.2,bg:RD});if(t>W(20,'güçleniyor'))g+=card('GÜÇLENİYORSUN!',640,620,48,t,W(20,'güçleniyor'),{bg:GR})}
 else{g+=night(t,{trees:1});const p=ph(t,ST[21],E(21));g+=bat(lerp(200,700,p),320+Math.sin(t*2)*20,.8,t,{fly:1,f:8});g+=bat(lerp(100,520,p),420+Math.sin(t*2+1)*20,.55,t,{fly:1,f:10,ph:1});
  g+=card('1 AYLIK',640,100,48,t,ST[21]+.2,{until:W(21,'zifiri')-.2});if(t>W(21,'zifiri')){g+=`<rect width="1280" height="720" fill="#000" opacity="${f1(.55*ph(t,W(21,'zifiri'),W(21,'zifiri')+.6))}"/>`;g+=card('ZİFİRİ KARANLIK!',640,100,48,t,W(21,'zifiri'))}}
 return g}
function sBlind(t){const n=at(t);let g=night(t,{nomoon:1});g+=`<rect width="1280" height="720" fill="#000" opacity=".45"/>`;
 if(n===22){g+=bat(640,380,1.1,t,{fly:1,f:7});g+=qmark(1040,360,1.2,t,ST[22]+.4);g+=card('NASIL YOL BULUYOR?',640,100,46,t,ST[22]+.2,{until:W(22,'kör')-.2});if(t>W(22,'kör'))g+=card('KÖR MÜ?',640,100,54,t,W(22,'kör'))}
 else{g+=bat(640,380,1.1,t,{fly:1,f:7});g+=ring(624,294,t,W(23,'gözleri'),'#ffd23f',70);g+=tick(1040,360,1.2,t,W(23,'gözleri'));g+=card('HAYIR, GÖZLERİ GÖRÜR!',640,100,46,t,W(23,'doğru'),{until:W(23,'harika')-.2,bg:GR});if(t>W(23,'harika'))g+=card('BİR YETENEK DAHA!',640,100,50,t,W(23,'harika'),{bg:YL})}
 return g}
function sEcho(t){const n=at(t);let g='';
 if(n===24){g+=night(t,{nomoon:1,nohouse:1});g+=bat(360,380,1,t,{fly:1,f:7,call:1});g+=calls(420,316,t,ST[24],1,'#ffffff',.9,500);
  g+=card('ÇOK TİZ SESLER',640,100,48,t,W(24,'tiz'),{until:W(24,'duyamıyor')-.4});if(t>W(24,'duyamıyor')-.4){g+=person(1060,700,1.3,'#e9a94a');g+=xmark(1060,330,.8,t,W(24,'duyamıyor')-.2);g+=card('İNSANLAR DUYAMAZ',640,100,46,t,W(24,'duyamıyor')-.4)}}
 else if(n===25){g+=night(t,{nomoon:1,nohouse:1});g+=bat(280,380,.9,t,{fly:1,f:7,call:1});g+=bug(980,330,1.4,t,{moth:1});g+=calls(340,322,t,ST[25],1,'#ffffff',.8,560);
  if(t>W(25,'yansıyor'))g+=calls(920,330,t,W(25,'yansıyor'),-1,'#ffd34d',.8,540);g+=card('SES GİDER',640,100,46,t,ST[25]+.3,{until:W(25,'yansıyor')-.2});if(t>W(25,'yansıyor'))g+=card('YANKI GERİ GELİR!',640,100,48,t,W(25,'yansıyor'),{bg:YL})}
 else if(n===26){g+=bgFlat('#eef6ff','#dce9ff',t);g+=bat(640,560,2.2,t,{fold:1});g+=calls(1100,250,t,ST[26],-1,'#e8a800',.8,300);g+=calls(180,250,t,ST[26]+.2,1,'#e8a800',.8,300);g+=ring(560,250,t,W(26,'kulakların'),'#e04f5f',60)+ring(720,250,t,W(26,'kulakların'),'#e04f5f',60);
  g+=card('KULAKLARIN DİNLİYOR',640,90,46,t,W(26,'kulakların'),{until:W(26,'ne kadar')-.2});if(t>W(26,'ne kadar'))g+=card('NE? NE KADAR UZAK?',640,90,46,t,W(26,'ne kadar'))}
 else{g+=night(t,{nomoon:1,nohouse:1});g+=`<rect width="1280" height="720" fill="#000" opacity=".4"/>`;g+=`<path d="M0,250 Q640,330 1280,250" fill="none" stroke="#ddd" stroke-width="3" opacity=".7"/>`;g+=bat(500,450,.8,t,{fly:1,f:8,call:1});g+=calls(560,390,t,ST[27],1,'#ffffff',.9,400);
  g+=big('EKOLOKASYON',640,150,86,t,W(27,'ekolokasyon'),YL);if(t>W(27,'ince'))g+=card('ÇOK İNCE ENGELLER BİLE!',640,640,42,t,W(27,'ince'))}
 return g}
function sHunt(t){const n=at(t);let g='';
 if(n===28){g+=night(t,{nohouse:1,trees:1});const p=ph(t,ST[28],E(28));const bx=lerp(200,760,p);g+=bat(bx,380,.8,t,{fly:1,f:10,call:1});g+=bug(1000,360,1.2,t,{});const sp=t>W(28,'tıktıktıktık')?3.2:t>W(28,'hızlandırıyorsun')?1.8:.8;g+=calls(bx+60,330,t,ST[28],1,'#ffffff',sp,1000-bx,sp>2?8:4);
  if(t>W(28,'tık'))g+=big('TIK TIK TIK!',640,140,80,t,W(28,'tık'),YL);else g+=card('BÖCEĞE YAKLAŞ',640,100,48,t,ST[28]+.2)}
 else if(n===29){g+=night(t,{nohouse:1,trees:1});const hp=ph(t,ST[29],W(29,'hop')+.4);if(t<W(29,'hop')+.3)g+=bug(1000-hp*100,360,1.2*(1-hp*.5),t,{});g+=bat(lerp(760,900,hp),380,.9,t,{fly:1,f:10,flap:t>W(29,'Bazen')?-.8:undefined});
  g+=big('HOP!',640,140,110,t,W(29,'hop'),YL);if(t>W(29,'Bazen'))g+=card('KANAT VE KUYRUK DERİSİYLE',640,640,40,t,W(29,'Bazen'))}
 else if(n===30){g+=night(t,{nohouse:1});const k=lerp(0,1000,ph(t,W(30,'yüzlerce')-.3,W(30,'binlerce')+.5));for(let i=0;i<Math.floor(k/40);i++)g+=bug(80+(i*137)%1120,200+(i*71)%300,.35,t,{ph:i});g+=bat(640,430,1.1,t,{fly:1,f:9,call:1});g+=big(num(k)+'+',640,180,96,t,W(30,'yüzlerce')-.3,'#fff');g+=card('BİR GECEDE!',640,650,48,t,W(30,'gecede'));if(t<W(30,'yüzlerce'))g+=card('ÇOK OBURSUN!',640,100,48,t,ST[30]+.1)}
 else{g+=night(t,{trees:1,nohouse:1});g+=bug(240,330,1.2,t,{})+bug(640,330,1.2,t,{moth:1,ph:2})+bug(1040,330,.9,t,{ph:4});g+=card('SİVRİSİNEK',240,470,36,t,W(31,'Sivrisinekler'))+card('GÜVE',640,470,36,t,W(31,'güveler'))+card('TATARCIK',1040,470,36,t,W(31,'tatarcıklar'));
  if(t>W(31,'çiftçilerin'))g+=card('ÇİFTÇİLERİN DOSTU!',640,620,48,t,W(31,'çiftçilerin'),{bg:GR})+heart(640,140,1,t,W(31,'dostu'))}
 return g}
function sRoost(t){const n=at(t);let g='';
 if(n===32){g+=night(t,{dawn:1});const p=ph(t,ST[32],E(32));g+=bat(lerp(200,1100,p),lerp(300,200,p),.6,t,{fly:1});g+=card('SABAH OLUYOR',640,100,48,t,ST[32]+.2,{until:W(32,'uyku')-.2});if(t>W(32,'uyku'))g+=card('UYKU VAKTİ!',640,100,52,t,W(32,'uyku'))}
 else if(n===33){g+=roost(t,{day:1});g+=bat(640,172,1.2,t,{hang:1,fold:1,sleep:1});g+=bat(300,172,.6,t,{hang:1,fold:1,sleep:1,ph:2});g+=bat(980,172,.6,t,{hang:1,fold:1,sleep:1,ph:3});g+=zz(760,440,t);g+=card('BAŞ AŞAĞI!',640,620,52,t,W(33,'baş aşağı'))}
 else if(n===34){g+=bgFlat('#eef6ff','#dce9ff',t);g+=`<path d="M0,120 H1280" stroke="${K}" stroke-width="70"/><path d="M0,120 H1280" stroke="#8a6040" stroke-width="56"/>`;
  const L=ph(t,W(34,'Ağırlığın')-.2,W(34,'kapatıyor')+.2);g+=`<g transform="translate(640,150) scale(3)"><path d="M-30,60 L-24,10 M30,60 L24,10" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M-30,60 L-24,10 M30,60 L24,10" stroke="${FUR}" stroke-width="8" stroke-linecap="round"/>`+[-1,1].map(d=>`<path d="M${d*24},10 q${d*f1(14-8*L)},${f1(-18-6*L)} ${d*f1(4-10*L)},${f1(-34+6*L)}" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`).join('')+`</g>`;
  g+=`<g transform="translate(640,330) scale(1.1)">${bat(0,0,1,t,{fold:1,sleep:1,rot:180})}</g>`;g+=card('YORUCU DEĞİL',640,640,46,t,ST[34]+.2,{until:W(34,'Ağırlığın')-.2});if(t>W(34,'Ağırlığın'))g+=card('TIRNAKLAR KİLİTLENİR!',640,640,44,t,W(34,'Ağırlığın'),{bg:YL});if(t>W(34,'düşmüyor'))g+=tick(1040,360,1,t,W(34,'düşmüyor'))}
 else{g+=roost(t,{day:1});const d=ph(t,W(35,'bırakıyorsun'),W(35,'süzülüyor')+.3);const o=ph(t,W(35,'açıyorsun')-.2,W(35,'açıyorsun')+.3);
  if(o<=0)g+=bat(640,172+d*120,1,t,{hang:1,fold:1});else g+=bat(640+o*200,430-o*80,1,t,{fly:1,f:9});g+=card('KALKIŞ!',640,620,56,t,W(35,'Kalkış'))}
 return g}
function sSolo(t){let g=night(t,{trees:1});const p=((t-ST[36])*.15)%1;g+=bat(lerp(200,1080,p),300+Math.sin(t*2)*60,.75,t,{fly:1,f:9,call:1});g+=bug(lerp(320,1160,p),280,.8,t,{});
 g+=card('YAKLAŞIK 6 HAFTALIK',640,100,44,t,ST[36]+.2,{until:W(36,'kendi')-.2});if(t>W(36,'kendi'))g+=card('KENDİ BAŞINA!',640,100,52,t,W(36,'kendi'));if(t>W(36,'sütüne'))g+=card('SÜT YOK, BÖCEK VAR',640,620,42,t,W(36,'sütüne'));return g}
function sAutumn(t){const n=at(t);let g=night(t,{dusk:1,nohouse:1})+tree(200,720,.9,{aut:1})+tree(1100,720,.8,{aut:1})+leaves(t);
 const fat=n===37?ph(t,W(37,'bol'),E(37))*.5:.5+ph(t,ST[38],W(38,'yağ')+.6)*.5;
 g+=bat(640,360,1.1,t,{fly:1,f:7,fat:fat});for(let i=0;i<4;i++){const q=((t*.5+i/4)%1);g+=bug(lerp(1200,700,q),300+i*40,.5*(1-q*.6),t,{ph:i,moth:i%2})}
 if(n===37){g+=card('SONBAHAR',640,100,50,t,W(37,'sonbahar'),{until:W(37,'bol')-.2});if(t>W(37,'bol'))g+=card('BOL BOL YE!',640,100,52,t,W(37,'bol'))}
 else{g+=fatBar(1180,340,fat);g+=card('YAĞ DEPOLA',640,100,52,t,W(38,'yağ'),{until:W(38,'azalıyor')-.3});if(t>W(38,'azalıyor')-.3)g+=card('KIŞIN BÖCEK AZ!',640,100,50,t,W(38,'azalıyor')-.3,{bg:BL})}
 return g}
function sHib(t){const n=at(t);let g='';
 if(n===39){g+=bgFlat('#e0ecf6','#cfe0f0',t);g+=snow(t,20);const P=[['MAĞARA','mağara',280],['MAHZEN','mahzen',640],['AĞAÇ KOVUĞU','kovuğu',1000]];
  P.forEach(([l,w,x],i)=>{const p=pop(t,W(39,w),.5);if(p<=0)return;g+=`<g transform="translate(${x},380) scale(${f1(p)})"><rect x="-150" y="-140" width="300" height="240" rx="20" fill="${i===0?'#4a4450':i===1?'#6a4a2e':'#2a5a3a'}" stroke="${K}" stroke-width="6"/>${i===0?`<path d="M-90,100 Q-90,-60 0,-60 Q90,-60 90,100Z" fill="#1a1418"/>`:i===1?`<rect x="-60" y="-40" width="120" height="140" fill="#3a2a1a" stroke="${K}" stroke-width="5"/>`:`<path d="M-40,100 L-30,-120 L30,-120 L40,100Z" fill="#7a5232" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="-10" rx="18" ry="28" fill="#1a1410"/>`}</g>`+card(l,x,560,36,t,W(39,w))});
  g+=card('SERİN VE SESSİZ',640,100,48,t,W(39,'serin'))}
 else{g+=cave(t,{ice:1});const ws=n===43&&t>W(43,'uyandırırsa');g+=bat(640,150,1.2,t,{hang:1,fold:1,sleep:!ws,fat:n<42?.5:n===42?.5-ph(t,ST[42],E(42))*.3:.2});
  if(n===40){g+=zz(780,420,t);g+=card('KIŞ UYKUSU',640,560,52,t,W(40,'kış uykusuna'));g+=card('6 AYLIK',1080,580,42,t,W(40,'Altı aylıksın'))}
  else if(n===41){g+=thermo(220,400,lerp(.7,.15,ph(t,W(41,'soğuyor')-.2,W(41,'soğuyor')+1)));g+=heartbeat(1060,360,t,t>W(41,'kalbin')?.4:1.6);g+=card('SOĞUK VÜCUT',220,600,34,t,W(41,'soğuyor'))+card('YAVAŞ KALP',1060,600,34,t,W(41,'kalbin'))+card('SEYREK NEFES',640,620,38,t,W(41,'nefes'));g+=zz(780,420,t)}
  else if(n===42){g+=fatBar(1080,380,.9-ph(t,ST[42],E(42))*.5);g+=card('YAĞ BÜTÜN KIŞ YETER',640,620,44,t,W(42,'yağ'));g+=zz(780,420,t)}
  else{const pp=ph(t,ST[43],W(43,'uyandırırsa'));g+=person(lerp(1400,1060,pp),640,1.3,'#e9a94a',{lamp:1});if(ws){g+=`<rect width="1280" height="720" fill="#ffd34d" opacity=".12"/>`;g+=fatBar(220,360,lerp(.5,.1,ph(t,W(43,'harcarsın')-.3,W(43,'harcarsın')+1)))}
   g+=card('UYANDIRMA!',640,560,52,t,W(43,'uyandırırsa'),{bg:RD,until:W(43,'rahatsız')-.2});if(t>W(43,'rahatsız'))g+=card('RAHATSIZ ETME!',640,560,50,t,W(43,'rahatsız'),{bg:RD})}}
 return g}
function sSpring(t){const n=at(t);let g='';
 if(n===44){g+=night(t,{dusk:1,nohouse:1});for(let i=0;i<7;i++)g+=flower(100+i*180,560,.7,['#ff7eb6','#b57bff','#ffffff','#5aa5ff'][i%4]);for(let i=0;i<5;i++)g+=bug(200+i*220,250+(i%2)*80,.5,t,{ph:i,moth:i%2});g+=bat(640,330,1,t,{fly:1});g+=card('İLKBAHAR!',640,100,52,t,ST[44]+.2,{until:W(44,'Neredeyse')-.2});if(t>W(44,'Neredeyse'))g+=card('NEREDEYSE 1 YAŞINDA!',640,100,48,t,W(44,'Neredeyse'),{bg:YL})}
 else if(n===45){g+=roost(t,{warm:.5});g+=colony(t,6);g+=bat(760,172,1.2,t,{hang:1,fold:1});g+=bat(760,450,.4*pop(t,W(45,'yavrunu'),.5),t,{baby:1,fold:1,hang:1});g+=heart(900,380,.9,t,W(45,'yavrunu'));g+=card('ŞİMDİ ANNE SENSİN!',640,620,46,t,W(45,'yavrunu'))}
 else if(n===46){g+=bgFlat('#fff3d6','#ffe9b8',t);g+=bat(500,420,1.1,t,{fold:1});g+=bat(820,520,.5,t,{baby:1,fold:1,open:1});g+=big('YILDA 1 YAVRU',640,150,80,t,W(46,'bir yavru'),YL);if(t>W(46,'uzun'))g+=card('UZUN ÖMÜR',640,640,46,t,W(46,'uzun'))}
 else{g+=rays('#fff0c8','#ffe0a0',t);g+=bat(440,400,1,t,{fly:1,f:5});g+=clock(980,300,1,t,ST[47]+.2);g+=big('10+ YIL',980,520,90,t,W(47,'on yıldan'),YL)}
 return g}
function sWorld(t){const n=at(t);let g='';
 if(n===48){g+=bgFlat('#eef6ff','#dce9ff',t);g+=big('1.400+ TÜR',640,170,96,t,W(48,'bin dört'),YL);
  for(let i=0;i<5;i++){const p=pop(t,W(48,'Memeli')+i*.15,.4);if(p<=0)continue;const x=240+i*200;g+=`<g transform="translate(${x},460) scale(${f1(p)})"><circle r="80" fill="${i===2?YL:'#fffdf6'}" stroke="${K}" stroke-width="5"/>${i===2?bat(0,20,.28,t,{fly:1}):`<text y="14" text-anchor="middle" font-size="30" fill="${K}">${['KEDİ','AT','','FİL','FARE'][i]}</text>`}</g>`}
  if(t>W(48,'beşte'))g+=card('HER 5 MEMELİDEN 1\'İ!',640,640,44,t,W(48,'beşte'))}
 else if(n===49){g+=bgFlat('#eef6ff','#dce9ff',t);if(t<W(49,'En büyükleri')-.2){g+=bug(500,380,2.2,t,{});g+=bat(840,380,.3,t,{fly:1,f:12});g+=card('YABAN ARISI KADAR!',640,600,46,t,W(49,'yaban'));g+=card('EN KÜÇÜĞÜ',640,100,48,t,ST[49]+.2)}
  else{g+=person(280,690,1.6,'#6cbf4a');g+=bat(820,360,1.15,t,{fly:1,f:4,fox:1});g+=ruler(500,1140,610,t,W(49,'kanatlarını'),'');g+=card('UÇAN TİLKİ',640,100,48,t,W(49,'En büyükleri'))}}
 else if(n===50){g+=night(t,{nohouse:1,trees:1});g+=fruit(1000,300,1.2);g+=bat(640,360,.9,t,{fly:1,f:5,fox:1});g+=card('MEYVE YER',640,100,48,t,W(50,'meyve'),{until:W(50,'tohumları')-.2});
  if(t>W(50,'tohumları')){for(let i=0;i<6;i++){const q=((t*.4+i/6)%1);g+=`<ellipse cx="${f1(640+(i-3)*60)}" cy="${f1(420+q*260)}" rx="8" ry="5" fill="#5a3a1a" opacity="${f1(1-q)}"/>`}g+=card('TOHUM TAŞIR',640,100,48,t,W(50,'tohumları'),{until:W(50,'tozlaştırır')-.2})}
  if(t>W(50,'tozlaştırır')){g+=flower(220,520,1);g+=card('ÇİÇEKLERE YARDIM',640,100,46,t,W(50,'tozlaştırır'),{bg:GR})}}
 else if(n===51){g+=bgFlat('#eef6ff','#dce9ff',t);if(t<W(51,'vampir')-.2){g+=fish(340,380,1.6*pop(t,W(51,'balık'),.4))+card('BALIK',340,520,40,t,W(51,'balık'));g+=flower(940,330,1.1*pop(t,W(51,'çiçek'),.4))+card('ÇİÇEK BALI',940,560,40,t,W(51,'çiçek'))}
  else{g+=`<g transform="translate(160,20) scale(1.05)">${amMap(1)}</g>`;g+=bat(1000,360,.6,t,{fly:1,f:8});g+=card('VAMPİR YARASA',640,100,48,t,W(51,'vampir'));g+=card('ORTA VE GÜNEY AMERİKA',800,620,40,t,W(51,'Orta'))}}
 else{g+=bgFlat('#eef6ff','#dce9ff',t);g+=trMap();for(let i=0;i<8;i++){const p=pop(t,ST[52]+.3+i*.15,.4);if(p>0)g+=bat(200+(i*131)%880,250+(i*53)%60,.14*p,t,{fly:1,ph:i})}g+=big('KIRKA YAKIN TÜR',640,560,78,t,W(52,'kırka'),YL);if(t>W(52,'meyve'))g+=fruit(1040,380,.7)+card('1 TÜR MEYVE YER',640,660,40,t,W(52,'meyve'))}
 return g}
const REC=[[sBirth,()=>W(3,'gözleri')+.6,54,'tüysüz'],[sMilk,()=>W(4,'sütünü')+.6,54,'sütüyle'],[sFly,()=>W(21,'gece')+.2,54,'uçmayı'],
 [sEcho,()=>W(25,'yansıyor')+1,55,'Yankıyla'],[sHunt,()=>W(30,'binlerce')+.8,55,'binlerce'],[sRoost,()=>W(33,'baş aşağı')+.6,55,'baş aşağı'],[sHib,()=>W(40,'kış uykusuna')+.6,55,'kışı']];
function sRecap(t){let g=bgFlat('#ffe9a0','#ffdd70',t);const sc=t<ST[55]-.3?54:55;
 if(t>ST[54]-.3)REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const ww=arr.length>3?280:370,hh=ww*9/16,gap=ww+24,x=(1280-arr.length*gap)/2+i*gap+12,y=260;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[53]);return g}
function sDanger(t){const n=at(t);let g='';
 if(n===56){const dr=ph(t,W(56,'yok'),W(56,'yok')+1.2);g+=night(t,{dusk:1,nohouse:1});g+=`<g opacity="${f1(1-dr)}">${tree(220,720,.8,{dark:1,hole:1})}${tree(1060,720,.8,{dark:1})}</g>`;if(dr>0)g+=`<g opacity="${f1(dr)}"><rect x="150" y="620" width="140" height="100" fill="#6a4a2e" stroke="${K}" stroke-width="5"/><rect x="990" y="620" width="140" height="100" fill="#6a4a2e" stroke="${K}" stroke-width="5"/></g>`;g+=bat(640,330,.9,t,{fly:1,f:6});
  g+=card('ZOR DURUMDALAR',640,100,48,t,ST[56]+.2,{until:W(56,'yok')-.2,bg:RD});if(t>W(56,'yok'))g+=card('EVLERİ YOK OLUYOR',640,100,46,t,W(56,'yok'),{bg:RD})}
 else{g+=night(t,{dusk:1,nohouse:1});const k=1-ph(t,ST[57]+.4,E(57));for(let i=0;i<Math.floor(12*k)+1;i++)g+=bug(150+(i*97)%1000,220+(i*61)%260,.5,t,{ph:i});g+=`<g transform="translate(1080,560) scale(1.2)"><rect x="-40" y="-90" width="80" height="140" rx="14" fill="#8a3ad8" stroke="${K}" stroke-width="5"/><rect x="-16" y="-120" width="32" height="34" fill="#555" stroke="${K}" stroke-width="5"/></g>`;g+=bat(520,420,.8,t,{fly:1,f:6});g+=card('İLAÇLAR BÖCEKLERİ AZALTIYOR',640,100,40,t,W(57,'ilaçları'),{bg:RD})}
 return g}
function sHelp(t){const n=at(t);let g='';
 if(n===58){g+=night(t,{dusk:1,nohouse:1});g+=tree(900,720,1.2,{box:1});g+=person(400,700,1.4,'#e9a94a',{point:1});g+=bat(lerp(1200,900,ph(t,ST[58],W(58,'yarasa evi')+1)),lerp(200,470,ph(t,ST[58],W(58,'yarasa evi')+1)),.25,t,{fly:1});
  g+=card('YARASA EVİ AS!',640,100,50,t,W(58,'yarasa evi'),{until:W(58,'kışın')-.2,bg:GR});if(t>W(58,'kışın'))g+=card('KIŞIN RAHATSIZ ETME',640,100,46,t,W(58,'kışın'),{bg:GR})}
 else{g+=bgFlat('#eef6ff','#dce9ff',t);g+=`<path d="M0,600 H1280 V720 H0Z" fill="#9a8a70" stroke="${K}" stroke-width="5"/>`;g+=bat(440,560,.5,t,{fold:1,rot:80});g+=hand(700,380,1.3);g+=xmark(700,380,1.2,t,W(59,'dokunma'));
  g+=person(1060,690,1.5,'#5aa5c9');g+=card('DOKUNMA!',640,100,54,t,W(59,'dokunma'),{until:W(59,'haber')-.2,bg:RD});if(t>W(59,'haber'))g+=card('BİR BÜYÜĞÜNE HABER VER',640,100,44,t,W(59,'haber'),{bg:YL})}
 return g}
function sFinal(t){const n=at(t);let g=night(t,{lamp:640});const a=t*1.6;g+=bat(640+Math.cos(a)*260,300+Math.sin(a)*90,.42,t,{fly:1,f:12,flip:Math.sin(a)>0});for(let i=0;i<5;i++){const q=t*2+i;g+=bug(640+Math.cos(q)*120,300+Math.sin(q*1.3)*60,.25,t,{ph:i,moth:1})}
 g+=person(1000,700,1.4,'#6cbf4a',{wave:1,t});
 if(n===60)g+=card('EL SALLA!',640,640,48,t,W(60,'el salla'),{until:W(60,'Belki')-.2});if(n===60&&t>W(60,'Belki'))g+=card('BELKİ DE O SENSİN!',640,640,46,t,W(60,'Belki'));
 if(n===61)g+=big('SEN BİR YARASASIN!',600,190,80,t,W(61,'Çünkü'),YL)+spark(240,260,1,t,ST[61]+.3)+spark(1040,240,.9,t,ST[61]+.6);return g}
function kartResmi(){const t=3;return `${night(t,{trees:1})}${bat(640,400,1.15,t,{flap:.3})}${big('SEN BİR YARASASIN!',640,140,72,t,0,YL)}`}

// ================= kurgu =================
const SH=[[0,sIntro],[B(2),sBirth,'zoom'],[B(4),sMilk,'fade'],[B(7),sColony,'iris'],[B(10),sMom,'fade'],[B(13),sGrow,'push'],[B(15),sWing,'zoom'],[B(19),sFly,'fade'],
 [B(22),sBlind,'iris'],[B(24),sEcho,'push'],[B(28),sHunt,'fade'],[B(32),sRoost,'iris'],[B(36),sSolo,'push'],[B(37),sAutumn,'fade'],[B(39),sHib,'iris'],[B(44),sSpring,'fade'],
 [B(48),sWorld,'push'],[B(53),sRecap,'iris'],[B(56),sDanger,'fade'],[B(58),sHelp,'push'],[B(60),sFinal,'fade']];
