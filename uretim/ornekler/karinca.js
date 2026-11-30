// ================= karınca (siyah bahçe karıncası, Lasius niger) =================
const num=n=>Math.round(n).toLocaleString('tr-TR');
const HX={};function hexD(r){if(HX[r])return HX[r];let d='';for(let k=0;k<6;k++){const a=(-90+60*k)*Math.PI/180;d+=(k?'L':'M')+(r*Math.cos(a)).toFixed(1)+','+(r*Math.sin(a)).toFixed(1)}return HX[r]=d+'Z'}
const AB='#2a2320',AH='#5a4a40',PALE='#e6d3b0';
const f1=v=>(+v).toFixed(1);
// yandan karınca (sağa bakar). origin: gövde ortası, ayaklar y=+72. o: walk, sp, pale(0..1), queen, crown, wings, fly, male, carry(svg), crop(0..1), acid(0..1), touch, flip, rot, op, ph
function ant(x,y,s,t,o={}){const pl=o.pale||0,ph0=o.ph||0;const bc=lc(AB,PALE,pl),hc=lc(AH,'#fff6e4',pl);
 const qn=o.queen,ml=o.male;const gx=qn?-128:-108,grx=qn?84:ml?50:60,gry=qn?60:ml?38:44;const hr=ml?24:qn?34:32;
 const walk=o.walk?1:0,sp=o.sp||11;let g='';
 const leg=(far)=>{let l='';[[-12,-1],[12,0],[34,1]].forEach(([lx,d],k)=>{const q=Math.sin(t*sp+k*2.1+(far?Math.PI:0)+ph0)*walk;const kx=lx+d*26+q*12,fx=lx+d*50+q*20,fy=72-(q>0?q*8:0);
  l+=`<path d="M${lx},4 L${f1(kx)},32 L${f1(fx)},${f1(fy)}" fill="none" stroke="${far?lc('#444444',PALE,pl*.5):K}" stroke-width="${far?6:7}" stroke-linecap="round" stroke-linejoin="round"/>`});return l};
 g+=leg(1);
 // kanatlar (arkada)
 const fa=o.fly?Math.sin(t*50+ph0)*28:0;
 if(o.wings)g+=`<g transform="translate(0,-26) rotate(${f1(-12+fa)})"><path d="M0,0 C-40,-60 -170,-90 -200,-50 C-210,-20 -80,8 0,0Z" fill="#eef8ff" fill-opacity=".72" stroke="${K}" stroke-width="4"/><path d="M-10,-6 C-60,-34 -120,-50 -170,-48" stroke="#9ac4dc" stroke-width="3" fill="none"/></g>`;
 // karın (gaster)
 const ac=o.acid||0;let gs=`<ellipse cx="${gx}" cy="0" rx="${grx}" ry="${gry}" fill="${bc}" stroke="${K}" stroke-width="${SW}"/>`;
 for(let k=1;k<4;k++)gs+=`<path d="M${gx-grx+k*grx*.5},${-gry*.92+(k===2?-2:4)} q8,${gry} 0,${gry*1.84}" stroke="${hc}" stroke-width="3" fill="none" opacity=".7"/>`;
 gs+=`<ellipse cx="${gx+grx*.2}" cy="${-gry*.45}" rx="${grx*.35}" ry="${gry*.18}" fill="#fff" opacity=".25"/>`;
 if(o.crop){gs+=`<circle cx="${gx+8}" cy="4" r="${gry*.62}" fill="#fff6c8" stroke="${K}" stroke-width="3" stroke-dasharray="7 5"/><circle cx="${gx+8}" cy="${4+gry*.62*(1-o.crop)}" r="${gry*.58*o.crop}" fill="#ffc533"/>`}
 g+=`<g transform="rotate(${f1(ac*-75)} -42 -2)">${gs}</g>`;
 // bel düğümü
 g+=`<circle cx="-42" cy="-4" r="13" fill="${bc}" stroke="${K}" stroke-width="4"/>`;
 // göğüs
 g+=`<ellipse cx="12" cy="-8" rx="${qn?54:48}" ry="${qn?28:24}" transform="rotate(-10 12 -8)" fill="${bc}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="18" cy="-22" rx="20" ry="6" transform="rotate(-10 18 -22)" fill="#fff" opacity=".22"/>`;
 g+=leg(0);
 // antenler (dirsekli)
 const aw=Math.sin(t*3+ph0)*6;const tch=o.touch?1:0;
 const antn=(dx,col)=>{const ex=96+dx,ey=tch?-80:-100,tx=tch?175+dx:140+dx,ty=tch?-58+aw*.4:-114+aw;return `<path d="M${80+dx},${-24-hr+8} L${ex},${ey} L${f1(tx)},${f1(ty)}" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${f1(tx)}" cy="${f1(ty)}" r="5" fill="${col}"/>`};
 g+=antn(-8,lc('#444444',PALE,pl*.5));
 // baş
 const hx=86,hy=-24;g+=`<circle cx="${hx}" cy="${hy}" r="${hr}" fill="${bc}" stroke="${K}" stroke-width="${SW}"/>`;
 const bl=((t*.35+ph0)%3.3)<.09?.15:1;
 g+=`<ellipse cx="${hx+12}" cy="${hy-8}" rx="${ml?13:11}" ry="${12*bl}" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${hx+16}" cy="${hy-7}" r="${6*bl}" fill="${K}"/><circle cx="${hx+18}" cy="${hy-10}" r="2" fill="#fff"/>`;
 g+=`<path d="M${hx+12},${hy+14} q8,6 16,-2" stroke="${pl>.5?K:'#fff'}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 if(!ml)g+=`<path d="M${hx+hr-6},${hy+8} q22,0 26,18 q-12,-4 -24,-4Z" fill="${bc}" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`;
 g+=antn(0,K);
 if(qn&&o.crown!==0)g+=`<path d="M${hx-26},${hy-26} L${hx-22},${hy-54} L${hx-12},${hy-38} L${hx},${hy-60} L${hx+12},${hy-38} L${hx+22},${hy-54} L${hx+26},${hy-26}Z" fill="#ffd23f" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
 if(o.wings)g+=`<g transform="translate(10,-28) rotate(${f1(-4+fa*.8)})"><path d="M0,0 C-30,-40 -120,-62 -140,-34 C-146,-12 -50,6 0,0Z" fill="#eef8ff" fill-opacity=".6" stroke="${K}" stroke-width="3.5"/></g>`;
 if(o.carry)g+=`<g transform="translate(150,-6)">${o.carry}</g>`;
 const bob=walk?Math.abs(Math.sin(t*sp+ph0))*3:0;
 return `<g transform="translate(${f1(x)},${f1(y-bob*s)}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})"${o.op!=null?` opacity="${f1(o.op)}"`:''}>${g}</g>`}
const GA=72;// ayak altı (s=1)
function eggA(x,y,s){if(s<=0)return '';return `<g transform="translate(${x},${y}) scale(${s}) rotate(-18)"><ellipse rx="22" ry="32" fill="#fffdf5" stroke="${K}" stroke-width="4"/><ellipse cx="-7" cy="-12" rx="5" ry="9" fill="#fff"/></g>`}
function larva(x,y,s,t,o={}){if(s<=0)return '';const w=Math.sin(t*2.5+(o.ph||0))*5;let seg='';for(let a=200;a<=340;a+=28){const r=a*Math.PI/180;seg+=`<path d="M${(Math.cos(r)*24).toFixed(1)},${(-3+Math.sin(r)*24).toFixed(1)} L${(Math.cos(r)*56).toFixed(1)},${(-3+Math.sin(r)*56).toFixed(1)}" stroke="#c9bfa6" stroke-width="3"/>`}
 return `<g transform="translate(${x},${y}) scale(${s}) rotate(${w})"><path d="M-34,18 A40,40 0 1 1 34,18" fill="none" stroke="${K}" stroke-width="46" stroke-linecap="round"/><path d="M-34,18 A40,40 0 1 1 34,18" fill="none" stroke="#fbf5e6" stroke-width="36" stroke-linecap="round"/>${seg}<circle cx="30" cy="24" r="3.5" fill="${K}"/></g>`}
function cocoon(x,y,s,o={}){if(s<=0)return '';let l='';for(let k=-3;k<=3;k++)l+=`<path d="M${k*22},${-58+Math.abs(k)*6} q6,${58-Math.abs(k)*6} 0,${116-Math.abs(k)*12}" stroke="#c9a86a" stroke-width="3" fill="none"/>`;
 return `<g transform="translate(${x},${y}) scale(${s}) rotate(${o.rot||-80})"${o.op!=null?` opacity="${o.op}"`:''}><ellipse rx="${o.rx||86}" ry="62" fill="#ecd9a8" stroke="${K}" stroke-width="5"/>${l}<ellipse cx="-30" cy="-30" rx="22" ry="10" fill="#fff" opacity=".4"/><circle cx="${(o.rx||86)-8}" cy="0" r="7" fill="#7a5a3a"/></g>`}
function crumb(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-30 L-20,-56 L40,-48 L66,-10 L54,34 L0,48 L-54,30Z" fill="#e0a85a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="-20" cy="-14" r="9" fill="#5a3418"/><circle cx="22" cy="10" r="8" fill="#5a3418"/><circle cx="30" cy="-26" r="6" fill="#5a3418"/><circle cx="-30" cy="18" r="5" fill="#5a3418"/></g>`}
function seed(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="22" ry="14" fill="#c98a4a" stroke="${K}" stroke-width="4"/><ellipse cx="-14" cy="0" rx="8" ry="10" fill="#fff3c0" stroke="${K}" stroke-width="3"/></g>`}
function soilBall(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="20" fill="#8a5a32" stroke="${K}" stroke-width="4"/><circle cx="-6" cy="-6" r="4" fill="#a87a4a"/></g>`}
function aphid(x,y,s,t,o={}){const b=Math.sin(t*2+(o.ph||0))*2;return `<g transform="translate(${x},${y+b}) scale(${o.flip?-s:s},${s})"><path d="M-10,20 l-14,22 M10,22 l0,24 M28,18 l14,22" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M-48,-10 l-18,-18 M-40,-24 l-10,-22" stroke="${K}" stroke-width="5" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="48" ry="34" fill="#9cd65a" stroke="${K}" stroke-width="5"/><circle cx="40" cy="-6" r="18" fill="#9cd65a" stroke="${K}" stroke-width="4"/><circle cx="46" cy="-10" r="4" fill="${K}"/><path d="M50,-22 Q70,-60 96,-56" stroke="${K}" stroke-width="3.5" fill="none"/><ellipse cx="-10" cy="-14" rx="14" ry="6" fill="#fff" opacity=".4"/></g>`}
function ladybug(x,y,s,t,o={}){return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><path d="M-30,30 l-10,24 M0,34 l0,24 M30,30 l10,24" stroke="${K}" stroke-width="6" stroke-linecap="round"/><path d="M-70,30 C-70,-50 70,-50 70,30Z" fill="#e8333f" stroke="${K}" stroke-width="5"/><path d="M0,-30 L0,30" stroke="${K}" stroke-width="4"/><circle cx="-34" cy="0" r="11" fill="${K}"/><circle cx="30" cy="-8" r="10" fill="${K}"/><circle cx="-12" cy="14" r="8" fill="${K}"/><circle cx="40" cy="16" r="8" fill="${K}"/><circle cx="84" cy="14" r="24" fill="${K}"/><circle cx="92" cy="6" r="6" fill="#fff"/><circle cx="94" cy="7" r="3" fill="${K}"/><ellipse cx="-30" cy="-16" rx="12" ry="6" fill="#fff" opacity=".4"/></g>`}
function spider(x,y,s,t,o={}){let l='';for(let k=0;k<4;k++){const a=Math.sin(t*(o.walk?14:2)+k)*6;l+=`<path d="M${-10+k*14},0 Q${-40+k*30+a},-70 ${-80+k*50+a},40" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`}
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})">${l}<ellipse cx="-50" cy="-10" rx="60" ry="48" fill="#6a4a3a" stroke="${K}" stroke-width="5"/><path d="M-80,-30 q20,-10 40,0 M-90,0 q30,-10 60,0" stroke="#a87a5a" stroke-width="5" fill="none"/><circle cx="30" cy="-6" r="34" fill="#7a5a4a" stroke="${K}" stroke-width="5"/>${[[44,-22,7],[58,-14,6],[40,-6,5],[54,0,5]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${K}"/><circle cx="${a+2}" cy="${b-2}" r="1.6" fill="#fff"/>`).join('')}<path d="M56,14 l6,14 M46,16 l2,14" stroke="${K}" stroke-width="5" stroke-linecap="round"/></g>`}
function sun(x,y,r,t){let g='';for(let k=0;k<10;k++){const a=k*36+t*20;g+=`<path d="M0,${-r-12} L10,${-r-40} L-10,${-r-40}Z" fill="#ffd23f" stroke="${K}" stroke-width="3" transform="rotate(${a})"/>`}return `<g transform="translate(${x},${y})">${g}<circle r="${r}" fill="#ffd23f" stroke="${K}" stroke-width="5"/></g>`}
const FC=['#ff7eb6','#b57bff','#ffffff','#5aa5ff','#ff9d1e'];
function flower(x,y,s,t,c='#ff7eb6',o={}){const sw=Math.sin(t*1.3+x*.02)*3;const st=o.st??160;const wl=o.wilt||0;const cc=lc(c,'#9a8a62',wl);let g='';
 if(st)g+=`<path d="M0,0 Q-8,${st/2} 0,${st}" stroke="${K}" stroke-width="12" fill="none"/><path d="M0,0 Q-8,${st/2} 0,${st}" stroke="${lc('#4f9a3a','#8a7a4a',wl)}" stroke-width="6" fill="none"/>`;
 let h='';for(let k=0;k<6;k++)h+=`<ellipse cx="0" cy="-38" rx="22" ry="38" fill="${cc}" stroke="${K}" stroke-width="4" transform="rotate(${k*60})"/>`;
 h+=`<circle r="22" fill="${lc('#ffd23f','#a8975a',wl)}" stroke="${K}" stroke-width="4"/>`;
 return `<g transform="translate(${x},${y}) scale(${s}) rotate(${sw})">${g}${h}</g>`}
// yüzey: ufuk ~470, ön çimen 580+, karıncalar G=660
const G=660;
function meadow(t,o={}){const dr=o.dry||0,au=o.aut||0;let g=`<rect x="-1000" y="-800" width="3300" height="2300" fill="${lc(o.sky||'#bfe6ff','#e9dcc0',dr)}"/>`;
 if(o.sun!==0)g+=sun(o.sx??1120,o.sy??110,o.sr||50,t);
 for(let i=0;i<4;i++)g+=`<ellipse cx="${((i*390+t*14)%1800)-250}" cy="${90+i*45}" rx="${110+i*20}" ry="30" fill="#fff" opacity=".8"/>`;
 g+=`<path d="M-1000,470 Q-300,360 300,450 T1500,430 T2400,460 L2400,1500 L-1000,1500Z" fill="${lc(lc('#9fd36b','#d9a84a',au),'#c9b77a',dr)}" stroke="${K}" stroke-width="5"/>`;
 g+=`<path d="M-1000,580 Q200,540 700,580 T2400,570 L2400,1500 L-1000,1500Z" fill="${lc(lc('#c8a06a','#b8905a',au),'#c9b07a',dr)}" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<26;i++){const x=(i*53)%1320-20,h=30+(i*17)%40;g+=`<path d="M${x},590 q${4+(i%3)*3},${-h/2} ${-4+(i%5)*3},${-h}" stroke="${lc(lc('#4f9a3a','#b8862a',au),'#9a8a52',dr)}" stroke-width="6" fill="none" stroke-linecap="round"/>`}
 if(o.hole)g+=`<ellipse cx="${o.hole}" cy="${G-2}" rx="70" ry="20" fill="#2b1a0e" stroke="${K}" stroke-width="4"/><path d="M${o.hole-110},${G} Q${o.hole},${G-60} ${o.hole+110},${G}" fill="#a87a4a" stroke="${K}" stroke-width="4" opacity=".0"/>`;
 if(o.fl){for(let i=0;i<o.fl;i++)g+=flower(((i*113+37*(i%4))%1400)-60,520+(i%3)*25,.32+(i%3)*.06,t,FC[i%5],{st:90,wilt:dr})}
 return g}
// yeraltı odası; zemin y~600
function nest(t,o={}){let g=`<rect x="-800" y="-600" width="2880" height="1920" fill="#5e3b20"/>`;
 for(let i=0;i<40;i++)g+=`<ellipse cx="${(i*197)%1400-60}" cy="${(i*131)%780-30}" rx="${6+i%4*3}" ry="${4+i%3*2}" fill="#4a2d16"/>`;
 g+=`<path d="M-40,620 C-40,120 1320,120 1320,620 C1320,700 -40,700 -40,620Z" fill="#9a6a40" stroke="${K}" stroke-width="6"/>`;
 for(let i=0;i<14;i++)g+=`<circle cx="${60+i*90}" cy="${640+(i%3)*8}" r="${8+i%3*3}" fill="#7a5030"/>`;
 g+=`<path d="M1120,230 Q1220,120 1260,-40" stroke="#9a6a40" stroke-width="70" fill="none"/><path d="M160,230 Q60,140 20,-40" stroke="#9a6a40" stroke-width="60" fill="none"/>`;
 if(o.dim)g+=`<rect x="-800" y="-600" width="2880" height="1920" fill="#000" opacity="${o.dim}"/>`;
 return g}
function person(x,y,s,c='#5aa5c9',o={}){const arm=o.up?`<path d="M-30,-160 L-50,-250 M30,-160 L50,-250" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-30,-160 L-50,-250 M30,-160 L50,-250" stroke="#f3c9a0" stroke-width="11" stroke-linecap="round"/>`:o.mag?`<path d="M30,-150 L90,-120" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M90,-120 L120,-60" stroke="#7a5a3a" stroke-width="14" stroke-linecap="round"/><circle cx="140" cy="-20" r="44" fill="#cfeaff" fill-opacity=".5" stroke="${K}" stroke-width="8"/>`:'';
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="#5a3a22"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/>${arm}</g>`}
function smell(x,y,t,col='#c99bff',dir=1){let g='';for(let i=0;i<3;i++){const q=((t*.7+i/3)%1);g+=`<path d="M${x+dir*q*120},${y-q*40+i*14} q${dir*20},-20 0,-40 q${-dir*20},-20 0,-40" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" opacity="${1-q}"/>`}return g}
function snow(t,n=50){let g='';for(let i=0;i<n;i++){const x=((i*157+t*30*(1+i%3*.3))%1400)-60,y=((i*89+t*50*(1+i%4*.2))%800)-40;g+=`<circle cx="${x}" cy="${y}" r="${2+i%3*1.5}" fill="#fff"/>`}return g}
function leaves(t,n=16){let g='';for(let i=0;i<n;i++){const x=((i*157+t*40)%1400)-60,y=((i*89+t*60*(1+i%3*.2))%800)-40;g+=`<ellipse cx="${x}" cy="${y}" rx="16" ry="8" fill="${['#e07a2a','#d9a42a','#b8552a'][i%3]}" stroke="${K}" stroke-width="2.5" transform="rotate(${(t*80+i*40)%360} ${x} ${y})"/>`}return g}
function spray(x,y,s,p,t){if(p<=0)return '';let c='';for(let k=0;k<7;k++){const q=((t*.8+k/7)%1);c+=`<circle cx="${80+q*260}" cy="${-110-q*40+Math.sin(k)*30}" r="${14+q*40}" fill="#b8c48a" opacity="${.6*(1-q)}"/>`}
 return `<g transform="translate(${x},${y}) scale(${s*p})">${c}<rect x="-40" y="-150" width="80" height="150" rx="14" fill="#9aa1a8" stroke="${K}" stroke-width="5"/><rect x="-40" y="-110" width="80" height="50" fill="#e04f5f" stroke="${K}" stroke-width="4"/><rect x="-14" y="-176" width="28" height="26" fill="#55606e" stroke="${K}" stroke-width="4"/><rect x="14" y="-170" width="40" height="10" fill="#55606e" stroke="${K}" stroke-width="3"/></g>`}
function piano(x,y,s){let k='';for(let i=0;i<10;i++)k+=`<rect x="${-100+i*20}" y="10" width="20" height="40" fill="#fff" stroke="${K}" stroke-width="2"/>`;for(let i=0;i<9;i++)if(i%7!==2&&i%7!==6)k+=`<rect x="${-86+i*20}" y="10" width="12" height="24" fill="${K}"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-120" width="240" height="140" rx="10" fill="#2b2b33" stroke="${K}" stroke-width="5"/><rect x="-110" y="0" width="220" height="56" fill="#3a3a44" stroke="${K}" stroke-width="4"/>${k}<rect x="-110" y="56" width="16" height="70" fill="#2b2b33" stroke="${K}" stroke-width="4"/><rect x="94" y="56" width="16" height="70" fill="#2b2b33" stroke="${K}" stroke-width="4"/></g>`}
function dino(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-120,0 Q-260,-10 -330,40" stroke="${K}" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M-120,0 Q-260,-10 -330,40" stroke="#7cb86a" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M90,-30 Q170,-200 220,-250" stroke="${K}" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M90,-30 Q170,-200 220,-250" stroke="#7cb86a" stroke-width="34" fill="none" stroke-linecap="round"/><ellipse cx="250" cy="-256" rx="46" ry="26" fill="#7cb86a" stroke="${K}" stroke-width="5"/><circle cx="264" cy="-264" r="5" fill="${K}"/>${[-90,-40,40,90].map(a=>`<rect x="${a-18}" y="30" width="36" height="110" rx="12" fill="#6aa65a" stroke="${K}" stroke-width="5"/>`).join('')}<ellipse cx="0" cy="0" rx="150" ry="90" fill="#7cb86a" stroke="${K}" stroke-width="6"/><path d="M-60,-60 q30,-16 60,0 M20,-70 q30,-10 50,8" stroke="#5a9a4a" stroke-width="6" fill="none"/></g>`}
function bird(x,y,s,t){const a=Math.sin(t*8)*20;return `<g transform="translate(${x},${y}) scale(${s})" opacity=".55"><path d="M0,0 Q-60,${-30-a} -120,${-10-a} Q-60,${-6} 0,10 Q60,-6 120,${-10-a} Q60,${-30-a} 0,0Z" fill="#2b2b33"/></g>`}
function warm(t){return bgFlat('#fff3d6','#ffe9b8',t)}

function LBL(t){const L=[[6,'GİRİŞ'],[11,'SEVİYE 1'],[15,'SEVİYE 2'],[20,'SEVİYE 3'],[28,'SEVİYE 4'],[30,'SEVİYE 5'],[38,'SEVİYE 6'],[43,'SEVİYE 7'],[46,'SEVİYE 8'],[52,'SEVİYE 9'],[58,'SEVİYE 10']];for(const [i,l] of L)if(t<B(i))return l;return 'FİNAL'}

// ================= sahneler =================
function sIntro(t){const a=ST[1];let g=meadow(t,{fl:8,hole:1050});const p=ph(t,a-.3,E(1)+.6);g+=ant(lerp(-150,560,p),G-GA*1.3,1.3,t,{walk:p<1});g+=big('KARINCA!',640,190,110,t,W(1,'karınca'),'#ffd23f');return g}
function sEgg(t){let g='';
 if(t<ST[3]){g+=nest(t,{dim:.2});g+=eggA(520,400,4*pop(t,ST[2]+.1,.5));
  const sp=pop(t,W(2,'kum'),.5);if(sp>0)g+=`<g transform="translate(980,420) scale(${sp})"><path d="M-60,-40 L10,-70 L70,-20 L50,50 L-30,60 L-70,10Z" fill="#e8c98a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="-10" cy="-10" r="6" fill="#c9a86a"/><circle cx="20" cy="20" r="5" fill="#c9a86a"/></g>`+card('KUM TANESİ',980,580,40,t,W(2,'kum')+.2);
  g+=card('YUMURTA',640,110,52,t,ST[2]+.3,{until:W(2,'kum')-.2});if(t>W(2,'kum'))g+=card('MİNİCİK!',640,110,52,t,W(2,'kum')+.1)}
 else if(t<ST[4]){g+=nest(t);const n=Math.floor(lerp(0,60,ph(t,ST[3]+.2,W(3,'yüzlerce')+.8)));for(let i=0;i<n;i++)g+=eggA(160+(i%15)*68+(Math.floor(i/15)%2)*30,420+Math.floor(i/15)*52,.9);
  g+=card('YERALTI ODASI',640,110,50,t,ST[3]+.2,{until:W(3,'yüzlerce')-.2});if(t>W(3,'yüzlerce'))g+=card('YÜZLERCE YUMURTA',640,110,50,t,W(3,'yüzlerce'))}
 else if(t<ST[5]){g+=nest(t);for(let i=0;i<20;i++)g+=eggA(100+(i%10)*50,560+Math.floor(i/10)*40,.8);const lp=ph(t,ST[4]+.6,E(4));const ne=Math.floor(lp*4);for(let i=0;i<ne;i++)g+=eggA(520-i*48,600,.8);
  g+=ant(820,600-GA*1.5,1.5,t,{queen:1});g+=card('KRALİÇE KARINCA',640,110,52,t,W(4,'kraliçe'));g+=card('TEK BİR ANNE',820,250,40,t,W(4,'tek bir'))}
 else{g+=nest(t);const P=[];for(let i=0;i<16;i++)P.push([((i*173)%1100)+90,250+((i*97)%330)]);P.forEach(([x,y],i)=>{const m=Math.sin(t*.8+i)*24;g+=ant(x+m,y,.42,t,{walk:1,flip:i%2,ph:i})});
  const n=lerp(0,5000,ph(t,ST[5]+.2,W(5,'kardeşin')));g+=big(num(n)+'+',640,200,110,t,ST[5]+.2,'#fff');g+=card('HEPSİ KARDEŞİN!',640,660,48,t,W(5,'kardeşin'))}
 return g}
function sLarva(t){let g='';
 if(t<ST[7]){const th=W(6,'yumurtadan')+.4;g+=nest(t,{dim:.15});g+=t<th?eggA(640,420,4):larva(640,420,2.4*pop(t,th,.5),t);
  g+=card('BİRKAÇ HAFTA SONRA',640,110,46,t,ST[6]+.2,{until:W(6,'ama')-.2});if(t>W(6,'ama'))g+=card('BU NE?',640,110,52,t,W(6,'ama'));if(t>W(6,'ama'))g+=qmark(980,360,1,t,W(6,'ama')+.2)}
 else if(t<ST[8]){g+=nest(t,{dim:.15});g+=larva(560,420,2.6,t);g+=xmark(980,300,.9,t,W(7,'Bacakları')+.4)+card('BACAK YOK',980,440,40,t,W(7,'Bacakları')+.4);g+=card('LARVA',640,110,56,t,W(7,'larva'))}
 else if(t<ST[9]){g+=nest(t,{dim:.15});const gr=ph(t,ST[8]+.3,E(8));g+=larva(600,420,lerp(1.2,2.8,gr),t);g+=card('YE, BÜYÜ!',640,110,56,t,W(8,'yemek'))}
 else if(t<ST[10]){g+=nest(t);g+=larva(520,560,1.4,t);g+=larva(300,580,1,t,{ph:2});g+=ant(840,600-GA*1.1,1.1,t,{flip:1});const q=((t*1.1)%1);if(t>W(9,'besliyor'))g+=`<circle cx="${lerp(660,560,q)}" cy="${lerp(560,520,q)}" r="12" fill="#ffe27a" stroke="${K}" stroke-width="3" opacity="${1-q*.5}"/>`;
  g+=heart(520,380,.7,t,W(9,'yalıyor'));g+=card('ABLALARIN BAKIYOR',640,110,48,t,ST[9]+.2)}
 else{g+=nest(t);const p=ph(t,ST[10]+.3,E(10));for(let i=0;i<12;i++){const q=((t*.9+i/12)%1);g+=`<path d="M${(i*103)%1280},${q*400+80} l0,18" stroke="#6fc3ee" stroke-width="6" stroke-linecap="round" opacity="${1-q}"/>`}
  g+=ant(lerp(200,1040,p),600-GA*1.2,1.2,t,{walk:p<1,carry:larva(30,10,.55,t)});g+=card('ISLANDI!',640,110,52,t,W(10,'ıslanırsa'),{until:W(10,'taşıyıp')-.2,bg:'#cfeaff'});if(t>W(10,'taşıyıp'))g+=card('GÜVENLİ ODAYA!',640,110,50,t,W(10,'taşıyıp'))}
 return g}
function sPupa(t){let g='';
 if(t<ST[12]){g+=nest(t,{dim:.15});const gr=ph(t,ST[11],W(11,'kocaman')+.5);g+=larva(640,420,lerp(1.6,3.2,gr),t);g+=card('BİRKAÇ HAFTALIK',1040,130,40,t,ST[11]+.2);g+=card('KOCAMAN!',640,640,56,t,W(11,'kocaman'))}
 else if(t<ST[13]){g+=`<rect width="1280" height="720" fill="#3a220c"/>`;const c=ph(t,W(12,'ipekten'),W(12,'örüyorsun')+.8);g+=larva(640,380,2.4,t);g+=cocoon(640,380,2.6,{op:c});
  if(t>W(12,'kıpırdamadan'))g+=[0,1,2].map(i=>{const q=((t*.6+i/3)%1);return `<text x="${860+q*60}" y="${240-q*90}" font-size="${40+i*10}" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${1-q}">Z</text>`}).join('');
  g+=card('İPEK KOZA',640,110,52,t,W(12,'ipekten'))}
 else if(t<ST[14]){g+=`<rect width="1280" height="720" fill="#3a220c"/>`;const lp=ph(t,ST[13]+.3,W(13,'gözler')+.3);g+=`<g opacity="${f1(1-lp)}">${larva(640,380,2.2,t)}</g><g opacity="${f1(lp)}">${ant(600,380,1.5,t,{pale:1})}</g>`;g+=cocoon(640,380,2.8,{op:.28,rx:120});
  g+=ring(640,470,t,W(13,'bacaklar'),'#ffd23f',70)+ring(800,215,t,W(13,'antenler'),'#ffd23f',60)+ring(747,332,t,W(13,'gözler'),'#ffd23f',40);
  g+=card('BACAK',360,620,38,t,W(13,'bacaklar'))+card('ANTEN',1010,170,38,t,W(13,'antenler'))+card('GÖZ',1040,400,38,t,W(13,'gözler'));g+=card('DEĞİŞİYORSUN!',640,90,48,t,ST[13]+.2)}
 else{g+=nest(t,{dim:.1});const op=ph(t,W(14,'yırtıp'),W(14,'çıkmana')+.6);const em=ph(t,W(14,'çıkmana'),E(14)+.3);g+=cocoon(560,440,2.2,{op:1-op});g+=`<g opacity="${f1(Math.min(1,op*1.5))}">${ant(lerp(520,600,em),600-GA*1.1,1.1,t,{pale:1})}</g>`;
  g+=ant(1000,600-GA*1,1,t,{flip:1});g+=ant(220,600-GA*.9,.9,t,{});g+=card('YAKLAŞIK 2 AYLIK',640,110,48,t,ST[14]+.2)}
 return g}
function sAdult(t){let g='';
 if(t<ST[16]){g+=rays('#fff0c8','#ffe0a0',t);g+=ant(620,400,1.6,t,{pale:1});g+=big('MERHABA DÜNYA!',640,140,90,t,W(15,'Merhaba'),'#ffd23f');g+=spark(300,300,1,t,W(15,'karınca'))+spark(1000,260,.9,t,W(15,'karınca')+.3)}
 else if(t<ST[17]){g+=warm(t);g+=ant(640,400,1.8,t,{pale:.4});
  g+=card('6 BACAK',640,640,40,t,W(16,'Altı'))+card('2 ANTEN',960,140,40,t,W(16,'iki'));
  g+=card('BAŞ',940,470,34,t,W(16,'baş'))+card('GÖĞÜS',640,270,34,t,W(16,'göğüs'))+card('KARIN',430,270,34,t,W(16,'karın'));
  g+=ring(795,357,t,W(16,'baş')-.2,'#e04f5f',70)+ring(662,385,t,W(16,'göğüs')-.2,'#e04f5f',80)+ring(446,400,t,W(16,'karın')-.2,'#e04f5f',100)}
 else if(t<ST[18]){g+=warm(t);const d=ph(t,W(17,'koyulaşıp')-.3,E(17));g+=ant(640,400,1.8,t,{pale:1-d});g+=card('SOLUK',640,110,52,t,ST[17]+.2,{until:W(17,'koyulaşıp')-.2});if(t>W(17,'koyulaşıp'))g+=card('PARLAK SİYAH!',640,110,52,t,W(17,'koyulaşıp'))}
 else if(t<ST[19]){g+=nest(t);[[300,560,.7],[980,560,.7],[440,300,.55],[860,300,.55]].forEach(([x,y,s],i)=>g+=ant(x,y,s,t,{flip:x>640,ph:i}));g+=ant(640,470,1.2,t,{});
  g+=card('İŞÇİ KARINCA',640,110,52,t,W(18,'işçi'),{until:W(18,'dişi')-.2});if(t>W(18,'dişi'))g+=card('HEPSİ KIZ KARDEŞ!',640,110,50,t,W(18,'dişi'));g+=heart(400,180,.7,t,W(18,'kız'))+heart(880,180,.7,t,W(18,'kız')+.2)}
 else{g+=nest(t);g+=ant(560,470,1.4,t,{});g+=`<g opacity=".35">${ant(560,470,1.4,t,{wings:1,op:1})}</g>`;g+=xmark(520,300,.8,t,W(19,'kanadı')+.3);g+=card('KANAT YOK',520,170,44,t,W(19,'kanadı'),{until:W(19,'ama')-.2});
  if(t>W(19,'ama'))g+=card('BÜTÜN İŞLER ONLARDA!',640,110,46,t,W(19,'ama'));g+=soilBall(980,560,1.4*pop(t,W(19,'işlerini'),.4))+larva(1100,560,.7*pop(t,W(19,'işlerini')+.2,.4),t)}
 return g}
function sNurse(t){let g='';
 if(t<ST[21]){g+=nest(t);for(let i=0;i<5;i++)g+=larva(180+i*110,580,.6,t,{ph:i});for(let i=0;i<6;i++)g+=eggA(820+i*60,600,.7);g+=ant(640,400,1.2,t,{});g+=big('BAKICI!',640,170,96,t,W(20,'bakıcılık'),'#fff');g+=card('YUVANIN DERİNLİKLERİ',640,90,40,t,ST[20]+.2,{until:W(20,'bakıcılık')-.2})}
 else{g+=nest(t);g+=larva(420,560,1.2,t);for(let i=0;i<4;i++)g+=eggA(160+i*60,600,.8);g+=ant(760,600-GA*1.1,1.1,t,{flip:1});const q=((t*1.1)%1);if(t>W(21,'besliyor'))g+=`<circle cx="${lerp(590,450,q)}" cy="${lerp(560,520,q)}" r="12" fill="#ffe27a" stroke="${K}" stroke-width="3"/>`;
  if(t>W(21,'temizliyorsun'))g+=spark(200,520,.8,t,W(21,'temizliyorsun'))+spark(320,540,.6,t,W(21,'temizliyorsun')+.3);g+=card('BİRKAÇ GÜNLÜK',1090,210,38,t,ST[21]+.2);g+=card('BESLE, TEMİZLE',640,110,46,t,W(21,'besliyor'))}
 return g}
function sAntenna(t){let g='';
 if(t<ST[23]){g+=nest(t,{dim:.6});g+=ant(560,420,1.6,t,{});g+=`<circle cx="${560+140*1.6}" cy="${420-114*1.6}" r="${40+6*Math.sin(t*5)}" fill="#fff6a0" opacity="${.7*ph(t,W(22,'Antenlerinle')-.3,W(22,'Antenlerinle'))}" filter="url(#gl)"/>`;g+=card('KARANLIK!',640,110,52,t,ST[22]+.2,{until:W(22,'Antenlerinle')-.2});if(t>W(22,'Antenlerinle'))g+=card('ANTENLERİNLE!',640,110,52,t,W(22,'Antenlerinle'))}
 else if(t<ST[24]){g+=warm(t);g+=ant(420,470,1.4,t,{});g+=smell(640,300,t,'#c99bff',1);
  g+=card('KOKU',1000,220,42,t,W(23,'koku'))+card('DOKUNMA',1000,350,42,t,W(23,'dokunuyor'))+card('KONUŞMA',1000,480,42,t,W(23,'konuşuyorsun'));g+=card('BURUN + PARMAK',640,90,46,t,ST[23]+.3)}
 else{g+=nest(t);const p=ph(t,ST[24],ST[24]+1.4);g+=ant(lerp(150,380,p),600-GA*1.3,1.3,t,{touch:p>=1,walk:p<1});g+=ant(lerp(1130,900,p),600-GA*1.3,1.3,t,{flip:1,touch:p>=1,walk:p<1,ph:1});
  if(t>W(24,'kokusundan'))g+=smell(560,300,t,'#c99bff',1);g+=tick(640,190,1,t,W(24,'yuvandan'));g+=card('ANTEN SELAMI',640,90,48,t,W(24,'antenlerinizi'))}
 return g}
function sShare(t){let g='';
 if(t<ST[26]){g+=warm(t);g+=ant(680,420,1.8,t,{crop:ph(t,W(25,'paylaşma'),W(25,'paylaşma')+1)});g+=ring(680-100*1.8,420,t,W(25,'paylaşma'),'#e04f5f',100);g+=card('PAYLAŞMA KESESİ',640,110,50,t,W(25,'paylaşma'))}
 else if(t<ST[27]){g+=nest(t);const cp=1-ph(t,W(26,'ağızdan')-.2,E(26));g+=ant(360,600-GA*1.4,1.4,t,{crop:cp});g+=ant(920,600-GA*1.4,1.4,t,{flip:1,ph:2,crop:1-cp});
  if(t>W(26,'ağızdan')-.2){const q=((t*1.4)%1);g+=`<circle cx="${lerp(600,680,q)}" cy="${600-GA*1.4-30}" r="13" fill="#ffc533" stroke="${K}" stroke-width="3"/>`}
  g+=card('AÇ KARDEŞ',920,140,40,t,ST[26]+.2,{until:W(26,'ağızdan')-.2});if(t>W(26,'ağızdan'))g+=card('AĞIZDAN AĞIZA',640,110,50,t,W(26,'ağızdan'))}
 else{g+=nest(t);const P=[[200,300],[420,520],[640,300],[860,520],[1080,300]];P.forEach(([x,y],i)=>g+=ant(x,y,.6,t,{flip:i%2,ph:i,crop:ph(t,ST[27]+i*.4,ST[27]+i*.4+.5)}));
  for(let i=0;i<4;i++){const s0=ST[27]+i*.4;const q=ph(t,s0,s0+.4);if(q>0&&q<1)g+=`<circle cx="${lerp(P[i][0],P[i+1][0],q)}" cy="${lerp(P[i][1],P[i+1][1],q)-30}" r="12" fill="#ffc533" stroke="${K}" stroke-width="3"/>`}
  g+=card('KİMSE AÇ KALMAZ!',640,110,50,t,W(27,'kimse'))}
 return g}
function sWork(t){let g='';
 if(t<ST[29]){g+=nest(t);g+=ant(640,600-GA*1.4,1.4,t,{});g+=card('BİRKAÇ HAFTALIK',1080,210,38,t,ST[28]+.2);g+=card('YENİ İŞLER!',640,110,52,t,W(28,'yeni'))}
 else{g+=nest(t);const p=ph(t,ST[29],W(29,'çöpleri'));const p2=ph(t,W(29,'çöpleri'),W(29,'Karıncalar'));
  g+=`<path d="M1100,600 Q1200,500 1240,300" stroke="#5e3b20" stroke-width="10" fill="none" stroke-dasharray="20 14"/>`;
  if(t<W(29,'çöpleri'))g+=ant(lerp(150,1000,p),600-GA,1,t,{walk:p<1,carry:soilBall(20,0,1)});else g+=ant(lerp(150,1000,p2),600-GA,1,t,{walk:p2<1,carry:`<path d="M-10,-20 l30,10 l-10,24 l-24,-6Z" fill="#8a8a7a" stroke="${K}" stroke-width="3"/>`});
  for(let i=0;i<6;i++)g+=`<path d="M${1040+i*18},${590-(i%3)*12} l14,-10 l8,14Z" fill="#8a8a7a" stroke="${K}" stroke-width="2"/>`;g+=card('ÇÖPLÜK',1110,430,32,t,W(29,'çöplüğe'));
  g+=card('TÜNEL KAZ!',640,110,50,t,ST[29]+.2,{until:W(29,'Karıncalar')-.2});if(t>W(29,'Karıncalar'))g+=card('TERTEMİZ!',640,110,52,t,W(29,'Karıncalar'));if(t>W(29,'Karıncalar'))g+=spark(400,300,1,t,W(29,'Karıncalar'))}
 return g}
function sOut(t){let g='';
 if(t<ST[31]){g+=meadow(t,{fl:8,hole:640});const p=ph(t,W(30,'dışarı')-.4,E(30)+.4);g+=ant(lerp(640,800,p),lerp(G+60,G-GA*1.1,Math.min(1,p*2)),1.1,t,{walk:1,op:Math.min(1,p*3)});g+=`<rect x="540" y="${G+8}" width="200" height="80" fill="#c8a06a"/>`;g+=card('DIŞARI ÇIKMA ZAMANI!',640,110,46,t,W(30,'büyük gün'))}
 else if(t<ST[32]){g+=meadow(t,{fl:6});g+=ant(640,G-GA*1.2,1.2,t,{walk:1});g+=bird(lerp(-200,1500,ph(t,ST[31],E(31))),200,1.2,t);g+=card('TEHLİKELİ!',640,110,52,t,W(31,'tehlikelerle'),{until:W(31,'yaşça')-.2,bg:'#ffb3b3'});if(t>W(31,'yaşça'))g+=card('YAŞÇA BÜYÜK İŞÇİLERİN İŞİ',640,110,40,t,W(31,'yaşça'))}
 else if(t<ST[33]){g+=`<rect width="1280" height="720" fill="#bfe6ff"/>`+sun(1100,110,60,t);for(let i=0;i<14;i++){const x=i*98-20,h=520+(i*37)%160;g+=`<path d="M${x},740 Q${x+40},${740-h/2} ${x+(i%2?60:-30)},${740-h}" stroke="${K}" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M${x},740 Q${x+40},${740-h/2} ${x+(i%2?60:-30)},${740-h}" stroke="${['#5fae45','#78c35a','#4f9a3a'][i%3]}" stroke-width="24" fill="none" stroke-linecap="round"/>`}
  const p=ph(t,ST[32],E(32));g+=ant(lerp(300,900,p),690-GA*.45,.45,t,{walk:1});g+=card('DEV BİR ORMAN!',640,110,52,t,W(32,'Çimenler'))}
 else{g+=warm(t);let hx='';for(let i=0;i<9;i++)for(let j=0;j<9;j++)hx+=`<path d="${hexD(12)}" transform="translate(${-80+i*20+(j%2)*10},${-80+j*18})" fill="none" stroke="#8a7a6a" stroke-width="2"/>`;
  const zp=pop(t,W(33,'yüzlerce'),.6);g+=ant(360,470,1.3,t,{});if(zp>0)g+=`<path d="M${360+98*1.3},${470-32*1.3} L800,200 M${360+98*1.3},${470-32*1.3} L800,560" stroke="${K}" stroke-width="3" stroke-dasharray="10 8"/><g transform="translate(920,380) scale(${zp})"><circle r="180" fill="#3a2f28" stroke="${K}" stroke-width="8"/><g clip-path="url(#eyc)"><defs><clipPath id="eyc"><circle r="170"/></clipPath></defs>${hx}</g></g>`;
  g+=card('YÜZLERCE MİNİK GÖZ',640,110,46,t,W(33,'yüzlerce'),{until:W(33,'antenlerine')-.2});if(t>W(33,'antenlerine'))g+=card('AMA ANTENLER DAHA ÖNEMLİ!',640,110,40,t,W(33,'antenlerine'))}
 return g}
function trail(x1,x2,y,p,col='#c99bff',w=8){if(p<=0)return '';let g='';const n=Math.floor((x2-x1)/34*p);for(let i=0;i<n;i++)g+=`<circle cx="${x1+i*34*Math.sign(x2-x1||1)}" cy="${y+Math.sin(i*.8)*6}" r="${w}" fill="${col}" opacity=".7"/>`;return g}
function sTrail(t){let g='';
 if(t<ST[35]){g+=meadow(t,{fl:6});g+=crumb(860,G-30,1.5*pop(t,W(34,'kurabiye')-.3,.6));const p=ph(t,ST[34],W(34,'birden'));g+=ant(lerp(100,560,p),G-GA,1,t,{walk:p<1});g+=card('HAZİNE!',640,110,56,t,W(34,'hazine'));if(t>W(34,'hazine'))g+=spark(860,500,1,t,W(34,'hazine'))}
 else if(t<ST[36]){g+=meadow(t,{fl:6,hole:120});g+=crumb(1100,G-30,1.2);const p=ph(t,ST[35]+.2,E(35));const ax=lerp(980,220,p);g+=`<path d="M1040,${G+10} L${ax},${G+10}" stroke="#c99bff" stroke-width="12" stroke-linecap="round" opacity=".6" stroke-dasharray="4 16"/>`;
  g+=ant(ax,G-GA*.9,.9,t,{walk:p<1,flip:1,carry:crumb(10,0,.25)});g+=card('KOKU İZİ',640,110,56,t,W(35,'iz'))}
 else if(t<ST[37]){g+=meadow(t,{fl:6,hole:120});g+=crumb(1100,G-30,1.2);g+=`<path d="M1040,${G+10} L160,${G+10}" stroke="#c99bff" stroke-width="12" stroke-linecap="round" opacity=".6" stroke-dasharray="4 16"/>`;
  for(let i=0;i<5;i++){const q=ph(t,ST[36]+i*.5,ST[36]+i*.5+3);if(q>0)g+=ant(lerp(160,1000,q),G-GA*.6,.6,t,{walk:q<1,ph:i})}g+=card('İZİ TAKİP ET!',640,110,52,t,W(36,'takip'))}
 else{g+=meadow(t,{fl:4,hole:120});g+=crumb(1100,G-30,1.2);const s=ph(t,ST[37],W(37,'güçleniyor')+.5);g+=`<path d="M1040,${G+10} L160,${G+10}" stroke="#c99bff" stroke-width="${12+30*s}" stroke-linecap="round" opacity="${.4+.3*s}"/>`;
  for(let i=0;i<10;i++){const q=((t*.12+i/10)%1);g+=ant(lerp(160,1040,q),G-GA*.5,.5,t,{walk:1,ph:i})}g+=card('KOKU GÜÇLENİYOR',640,110,48,t,W(37,'güçleniyor'),{until:W(37,'sıra')-.2});if(t>W(37,'sıra'))g+=card('SIRA SIRA!',640,110,56,t,W(37,'sıra'))}
 return g}
function sStrong(t){let g='';
 if(t<ST[39]){g+=rays('#fff0c8','#ffe0a0',t);const lp=ph(t,W(38,'güçlüsün')-.2,W(38,'güçlüsün')+.8);g+=ant(560,520-GA*1.2,1.2,t,{carry:`<g transform="translate(-60,${lerp(0,-150,lp)})">${crumb(0,0,1.6)}</g>`});g+=big('10 KAT+',640,140,96,t,W(38,'on katından'),'#ffd23f');g+=card('ÇOK GÜÇLÜSÜN!',640,660,46,t,W(38,'güçlüsün'))}
 else{g+=meadow(t,{fl:5});const pp=pop(t,ST[39]+.3,.6);g+=person(640,690,1.6,'#5aa5c9',{up:1});if(pp>0)g+=`<g transform="translate(640,170) scale(${pp})">${piano(0,0,1.15)}</g>`;g+=card('KOCA BİR PİYANO!',640,90,50,t,W(39,'piyano'))}
 return g}
function plant(t){let g=`<path d="M560,800 Q600,400 640,-40" stroke="${K}" stroke-width="44" fill="none"/><path d="M560,800 Q600,400 640,-40" stroke="#6cbf4a" stroke-width="32" fill="none"/>`;g+=`<path d="M600,300 q200,-120 360,-40 q-180,90 -360,40Z" fill="#7cc35a" stroke="${K}" stroke-width="5"/><path d="M590,520 q-200,-100 -340,-20 q170,80 340,20Z" fill="#7cc35a" stroke="${K}" stroke-width="5"/>`;return g}
function sFarm(t){let g='';const sky=`<rect width="1280" height="720" fill="#bfe6ff"/>`+sun(1120,110,50,t);
 if(t<ST[41]){g+=sky+plant(t);[[588,560,.6],[598,450,.55],[610,360,.5],[625,200,.5]].forEach(([x,y,s],i)=>g+=aphid(x,y,s,t,{ph:i,flip:1}));g+=ant(780,250,.9,t,{rot:15,flip:0});g+=card('ÇİFTÇİ KARINCA!',640,90,50,t,W(40,'çiftçilik'),{until:W(40,'yaprak bitlerine')-.2});if(t>W(40,'yaprak bitlerine'))g+=card('YAPRAK BİTLERİ',640,90,50,t,W(40,'yaprak bitlerine'))}
 else if(t<ST[42]){g+=warm(t);g+=aphid(820,440,2,t,{flip:1});g+=ant(380,480-GA*1.4+40,1.4,t,{touch:1});const dp=ph(t,W(41,'tatlı'),W(41,'tatlı')+1);if(dp>0)g+=`<path d="M${940},${470+40*dp} q20,30 0,46 q-20,-16 0,-46Z" transform="translate(-2,0)" fill="#ffd24a" stroke="${K}" stroke-width="4"/>`;
  g+=card('TATLI DAMLA',640,110,52,t,W(41,'tatlı'))}
 else{g+=sky+plant(t);[[588,560,.6],[598,450,.55],[610,360,.5]].forEach(([x,y,s],i)=>g+=aphid(x,y,s,t,{ph:i,flip:1}));const lp=ph(t,W(42,'uğur')-.6,W(42,'koruyorsun'));const rp=ph(t,W(42,'koruyorsun'),E(42));
  g+=ladybug(lerp(1300,900,lp)+rp*500,lerp(220,330,lp),.9,t,{flip:1});g+=ant(lerp(700,820,rp),400,.9,t,{rot:-10});g+=card('İNEK SAĞAN ÇİFTÇİ GİBİ!',640,90,44,t,ST[42]+.2,{until:W(42,'uğur')-.2});if(t>W(42,'uğur'))g+=card('KORUMA GÖREVİ!',640,90,48,t,W(42,'koruyorsun')-.4)}
 return g}
function sSpider(t){let g='';
 if(t<ST[44]){g+=meadow(t,{fl:5});const p=ph(t,ST[43],E(43));g+=spider(lerp(1400,940,p),G-60,1.3,t,{flip:1,walk:p<1});g+=ant(400,G-GA*1.3,1.3,t,{});g+=card('ÖRÜMCEK!',640,110,56,t,W(43,'örümcek'),{bg:'#ffb3b3'})}
 else if(t<ST[45]){g+=meadow(t,{fl:5});const a=ph(t,ST[44],W(44,'asit'));g+=spider(940,G-60,1.3,t,{flip:1});g+=ant(400,G-GA*1.3,1.3,t,{acid:a});
  if(t>W(44,'asit')){for(let i=0;i<10;i++){const q=((t*1.6+i/10)%1);g+=`<circle cx="${lerp(560,880,q)}" cy="${G-120-Math.sin(q*Math.PI)*90+i%3*8}" r="${6+q*10}" fill="#d6f05a" stroke="${K}" stroke-width="2" opacity="${1-q*.6}"/>`}}
  g+=card('KARINCA ASİDİ!',640,110,54,t,W(44,'karınca asidi'))}
 else{g+=meadow(t,{fl:5});const p=ph(t,ST[45],ST[45]+1.6);g+=spider(lerp(940,1500,p),G-60,1.3,t,{walk:1});g+=ant(400,G-GA*1.2,1.2,t,{});if(t>W(45,'kokular'))g+=smell(520,G-180,t,'#ff6b6b',-1);
  [[120,G-GA*.6],[230,G-GA*.6]].forEach(([x,y],i)=>{const q=ph(t,W(45,'yardıma')+i*.3,W(45,'yardıma')+i*.3+1);if(q>0)g+=ant(lerp(-100,x,q),y,.6,t,{walk:q<1,ph:i})});
  g+=card('KAÇTI!',640,110,52,t,ST[45]+.2,{until:W(45,'kokular')-.2});if(t>W(45,'kokular'))g+=card('İMDAT KOKUSU!',640,110,50,t,W(45,'kokular'),{bg:'#ffb3b3'})}
 return g}
function sFlight(t){let g='';
 if(t<ST[47]){g+=meadow(t,{fl:6,hole:640,sky:'#ffe8b0'});[[380,1],[900,0],[640,1]].forEach(([x,f],i)=>{const q=pop(t,ST[46]+.6+i*.4,.5);if(q>0)g+=ant(x,G-GA*.8-20,.8*q,t,{wings:1,queen:i===2,crown:0,male:i===1,flip:f,ph:i})});g+=card('KANATLI KARINCALAR!',640,110,48,t,W(46,'kanatlı'))}
 else if(t<ST[48]){g+=meadow(t,{fl:6,hole:640,sky:'#ffe8b0'});for(let i=0;i<14;i++){const q=((t*.25+i/14)%1);g+=ant(640+Math.sin(i*2.3)*(80+q*500),G-60-q*620,.45,t,{wings:1,fly:1,queen:i%3===0,crown:0,male:i%3!==0,rot:-30,ph:i})}
  g+=card('KRALİÇELER + ERKEKLER',640,90,44,t,W(47,'kraliçeler'),{until:W(47,'düğün')-.2});if(t>W(47,'düğün'))g+=card('DÜĞÜN UÇUŞU!',640,90,54,t,W(47,'düğün'))}
 else if(t<ST[49]){g+=meadow(t,{fl:4});const wp=ph(t,W(48,'koparıyor')-.2,W(48,'koparıyor')+.8);const dp=ph(t,W(48,'kazıp'),E(48));
  g+=`<g transform="translate(${-wp*120},${wp*70}) rotate(${-wp*40} 640 400)" opacity="${f1(1-wp*.3)}"><g transform="translate(640,${G-GA*1.3}) scale(1.3)"><g transform="translate(0,-26) rotate(-12)"><path d="M0,0 C-40,-60 -170,-90 -200,-50 C-210,-20 -80,8 0,0Z" fill="#eef8ff" fill-opacity=".72" stroke="${K}" stroke-width="4"/></g></g></g>`;
  g+=ant(640,lerp(G-GA*1.3,G+20,dp),1.3,t,{queen:1,wings:0,rot:dp*20});g+=`<rect x="300" y="${G+40}" width="700" height="120" fill="#c8a06a"/>`;for(let i=0;i<5;i++)g+=soilBall(560+i*40,G+20-(i%2)*20,.6*pop(t,W(48,'kazıp')+i*.2,.3));
  g+=card('KANATLARI ÇIKARDI!',640,110,48,t,W(48,'koparıyor'),{until:W(48,'kazıp')-.2});if(t>W(48,'kazıp'))g+=card('YENİ YUVA!',640,110,54,t,W(48,'kazıp'))}
 else if(t<ST[50]){g+=nest(t);const fp=ph(t,ST[49]+.3,W(49,'Yuvayı'));g+=ant(640,280,.8,t,{wings:1,male:1,op:1-fp});
  [[300,560],[520,580],[760,580],[980,560]].forEach(([x,y],i)=>{const q=pop(t,W(49,'Yuvayı')+i*.2,.4);if(q>0)g+=ant(x,y-GA*.7,.7*q,t,{flip:i%2,ph:i})});g+=card('KIZ KARDEŞLER YUVAYI TAŞIR',640,110,42,t,W(49,'Yuvayı'));g+=heart(640,330,.8,t,W(49,'kız'))}
 else if(t<ST[51]){g+=nest(t);for(let i=0;i<12;i++)g+=eggA(160+i*36,600,.6);g+=ant(760,600-GA*1.6,1.6,t,{queen:1});g+=card('ANNEN KRALİÇE',640,110,52,t,W(50,'kraliçe'));g+=card('YILLAR ÖNCE',1040,600,36,t,W(50,'yıllar'))}
 else{g+=rays('#fff0c8','#ffe0a0',t);g+=ant(460,440,1.5,t,{queen:1});g+=clock(1000,300,1,t,ST[51]+.3);g+=big('20+ YIL',1000,520,90,t,W(51,'yirmi'),'#ffd23f');g+=card('LABORATUVARDA',640,110,46,t,W(51,'Laboratuvarda'))}
 return g}
function sWinter(t){let g='';
 if(t<ST[53]){g+=meadow(t,{fl:0,aut:1,sky:'#f2dcc0'})+leaves(t);const p=ph(t,ST[52]+.3,E(52));g+=`<ellipse cx="640" cy="${G-2}" rx="70" ry="20" fill="#2b1a0e" stroke="${K}" stroke-width="4"/>`;g+=ant(lerp(1000,660,p),G-GA*.9+(p>.85?(p-.85)*600:0),.9,t,{walk:p<1,flip:1,op:p>.9?Math.max(0,1-(p-.9)*10):1});
  g+=card('SONBAHAR',640,110,54,t,W(52,'Sonbahar'),{until:W(52,'derinlerine')-.2});if(t>W(52,'derinlerine'))g+=card('DERİNLERE İN!',640,110,52,t,W(52,'derinlerine'))}
 else if(t<ST[54]){g+=nest(t,{dim:.3});g+=`<rect x="-10" y="-10" width="1300" height="120" fill="#ffffff" stroke="${K}" stroke-width="5"/>`+snow(t,30);for(let k=0;k<14;k++){const a=k/14*Math.PI*2;g+=ant(640+Math.cos(a)*(130+(k%2)*80),440+Math.sin(a)*(70+(k%2)*50),.42,t,{rot:(k*29)%40-20,flip:Math.cos(a)>0,ph:k})}g+=ant(640,440,.6,t,{queen:1});
  g+=card('KIŞ',640,170,56,t,ST[53]+.2,{until:W(53,'baharı')-.2});if(t>W(53,'baharı'))g+=card('BAHARI BEKLE…',640,170,50,t,W(53,'baharı'))}
 else{g+=meadow(t,{fl:12,hole:200});g+=ant(640,G-GA*1.3,1.3,t,{walk:1});g+=card('1 YAŞINDA!',1040,130,46,t,W(54,'bir yaşında'));g+=card('TECRÜBELİ TOPLAYICI',640,250,46,t,W(54,'tecrübeli'))}
 return g}
function sFacts(t){let g='';
 if(t<ST[56]){g+=meadow(t,{fl:0,sky:'#ffe0b0'});g+=dino(560,420,1,t);g+=ant(1000,G-GA*.9,.9,t,{walk:1,sp:6});g+=card('DİNOZORLAR ZAMANINDAN BERİ',640,90,42,t,W(55,'dinozorlar'),{until:W(55,'on dört')-.2});if(t>W(55,'on dört'))g+=big('14.000+ TÜR',640,110,84,t,W(55,'on dört'),'#ffd23f')}
 else if(t<ST[57]){g+=rays('#fff0c8','#ffe0a0',t);g+=person(300,640,1.5,'#6cbf4a');const n=lerp(0,2500000,ph(t,W(56,'her bir'),W(56,'karınca')));g+=big(num(n),820,300,96,t,W(56,'her bir'),'#fff');g+=card('KİŞİ BAŞINA KARINCA',820,430,42,t,W(56,'her bir'));
  for(let i=0;i<12;i++)g+=ant(560+(i%6)*110,560+Math.floor(i/6)*80,.3,t,{walk:1,ph:i});g+=card('TAHMİN',640,90,40,t,ST[56]+.2)}
 else{g+=`<rect width="1280" height="720" fill="#bfe6ff"/>`;g+=`<rect y="200" width="1280" height="520" fill="#8a5a32" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<8;i++)g+=flower(120+i*150,200,.35,t,FC[i%5],{st:0});
  const tp=ph(t,ST[57],W(57,'havalandırıyor')+.5);g+=`<path d="M300,200 Q340,${200+260*tp} 520,${200+300*tp} Q760,${200+330*tp} 900,${200+250*tp}" stroke="#c49a6a" stroke-width="40" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<4;i++){const q=((t*.4+i/4)%1);g+=`<circle cx="${lerp(300,900,q)}" cy="${250+Math.sin(q*Math.PI)*260*tp}" r="8" fill="#fff" opacity=".6"/>`}
  const sp=ph(t,W(57,'tohumları'),E(57));g+=ant(lerp(200,1000,sp),200-GA*.8,.8,t,{walk:sp<1,carry:seed(10,0,1)});g+=card('TOPRAK NEFES ALIR',640,620,44,t,W(57,'havalandırıyor'),{until:W(57,'tohumları')-.2});if(t>W(57,'tohumları'))g+=card('TOHUM TAŞIYICI',640,620,46,t,W(57,'tohumları'))}
 return g}
const REC=[[sLarva,()=>W(8,'büyümek'),59,'larvaya'],[sPupa,()=>W(13,'gözler')+.4,59,'kozadan'],[sNurse,()=>W(21,'temizliyorsun')+.4,59,'bebeklere'],[sAntenna,()=>W(24,'yuvandan')+.5,60,'Antenlerinle'],[sTrail,()=>W(37,'sıra')+.6,60,'koku izleri'],[sFarm,()=>W(41,'tatlı')+.8,60,'yaprak bitlerine']];
function sRecap(t){let g=bgFlat('#ffe9a0','#ffdd70',t);const sc=t<ST[60]-.3?59:60;
 if(t>ST[59]-.3)REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const ww=380,hh=ww*9/16,x=(1280-arr.length*410)/2+i*410+15,y=230;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[58]);return g}
function sDanger(t){const dr=ph(t,W(61,'yok edilen'),W(61,'yok edilen')+1.2);let g=meadow(t,{dry:dr,fl:10});
 g+=spray(220,600,1,pop(t,W(61,'tarım'),.4),t);g+=ant(760,G-GA*1.2,1.2,t,{});
 g+=card('HER YERDELER',640,110,48,t,ST[61]+.2,{until:W(61,'tarım')-.2});if(t>W(61,'tarım'))g+=card('İLAÇLAR VE YOK OLAN DOĞA',640,110,42,t,W(61,'tarım'),{bg:'#ffb3b3'});return g}
function sHelp(t){let g=meadow(t,{fl:8,hole:1100});g+=`<path d="M100,${G+10} L1040,${G+10}" stroke="#c99bff" stroke-width="12" stroke-linecap="round" opacity=".4"/>`;
 for(let i=0;i<7;i++){const q=((t*.08+i/7)%1);g+=ant(lerp(100,1040,q),G-GA*.4,.4,t,{walk:1,ph:i})}g+=person(380,G-60,1.4,'#e9a94a',{mag:1});
 g+=card('EZME!',640,110,52,t,W(62,'ezmeden'),{until:W(62,'büyüteçle')-.2});if(t>W(62,'büyüteçle'))g+=card('BÜYÜTEÇLE İZLE',640,110,50,t,W(62,'büyüteçle'));g+=tick(900,330,1,t,W(62,'izleyebilirsin'));return g}
function sFinal(t){let g=rays('#ffe9a0','#ffdd70',t);for(let k=0;k<10;k++){const a=k/10*Math.PI*2+t*.3;g+=ant(640+Math.cos(a)*470,400+Math.sin(a)*230,.35,t,{walk:1,flip:Math.sin(a)>0,ph:k})}g+=ant(620,380,1.5,t,{});
 g+=spark(330,250,1,t,ST[63]+.3)+spark(960,240,.9,t,ST[63]+.6)+heart(1000,470,.9,t,W(63,'aile'));
 if(t<ST[64]-.3)g+=card('DEV BİR AİLE!',640,110,52,t,W(63,'aile'));else g+=card('SEN BİR KARINCASIN!',640,110,54,t,W(64,'Çünkü'),{bg:'#ffd34d'});return g}
function kartResmi(){const t=3;return `${meadow(t,{fl:8,hole:1120})}${crumb(1000,G-30,1.1)}${ant(560,G-GA*1.5-40,1.5,t,{})}${ant(160,G-GA*.5,.5,t,{})}${big('SEN BİR KARINCASIN!',640,140,72,t,0,'#ffd34d')}`}

// ================= kurgu =================
const SH=[[0,sIntro],[B(2),sEgg,'zoom'],[B(6),sLarva,'fade'],[B(11),sPupa,'fade'],[B(15),sAdult,'iris'],[B(20),sNurse,'push'],[B(22),sAntenna,'fade'],[B(25),sShare,'push'],[B(28),sWork,'fade'],
 [B(30),sOut,'iris'],[B(34),sTrail,'push'],[B(38),sStrong,'zoom'],[B(40),sFarm,'push'],[B(43),sSpider,'fade'],[B(46),sFlight,'iris'],[B(52),sWinter,'fade'],[B(55),sFacts,'push'],
 [B(58),sRecap,'iris'],[B(61),sDanger,'fade'],[B(62),sHelp,'push'],[B(63),sFinal,'fade']];
