// ================= bal arısı =================
const BY='#f7b500',BK='#2b2118',BF='#c98a2e',WAX='#f3dc9a',HON='#f0a012';
const num=n=>Math.round(n).toLocaleString('tr-TR');
const HX={};function hexD(r){if(HX[r])return HX[r];let d='';for(let k=0;k<6;k++){const a=(-90+60*k)*Math.PI/180;d+=(k?'L':'M')+(r*Math.cos(a)).toFixed(1)+','+(r*Math.sin(a)).toFixed(1)}return HX[r]=d+'Z'}
const DUST=[[-90,-10],[-60,24],[-30,-20],[-110,20],[-50,-30],[10,-20],[30,20],[0,10],[-80,40],[40,-10],[-20,40],[-130,0]];
// yandan arı (sağa bakar). o: fly, still, queen, crown, drone, wasp, wax, crop, dust, pollen, tongue, worn, wig, rot, flip, mite, pale
function bee(x,y,s,t,o={}){const ph0=o.ph||0,fly=o.fly??1;const wa=fly?Math.sin(t*55+ph0)*32:0;const bob=fly&&!o.still?Math.sin(t*4+ph0)*5:0;
 const wasp=o.wasp,drone=o.drone,queen=o.queen;
 const aL=queen?112:drone?92:wasp?78:84,aR=wasp?36:drone?56:50,acx=-58-(queen?24:0)-(wasp?8:0);
 const yb=o.pale?'#f4ead2':wasp?'#ffd400':BY,tf=o.pale?'#e8dcc2':wasp?BK:BF,hb=o.pale?'#cfc3aa':BK;
 let g='';
 const leg=(lx,d)=>`<path d="M${lx},22 l${d},${fly?26:34} l${fly?-4:-12},12" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
 g+=leg(6,-10)+leg(26,0)+leg(44,8);
 if(o.pollen)g+=`<circle cx="${fly?-4:-6}" cy="${fly?50:56}" r="${15*o.pollen}" fill="#ff9d1e" stroke="${K}" stroke-width="4"/>`;
 if(!drone)g+=`<path d="M${acx-aL+6},2 L${acx-aL-24},10 L${acx-aL+6},18Z" fill="${K}"/>`;
 const id=o.pale?'cpP':wasp?'cpW':drone?'cpD':queen?'cpQ':'cpB';
 g+=`<defs><clipPath id="${id}"><ellipse cx="${acx}" cy="10" rx="${aL}" ry="${aR}"/></clipPath></defs><ellipse cx="${acx}" cy="10" rx="${aL}" ry="${aR}" fill="${yb}"/>`;
 let st='';for(let k=0;k<3;k++){const sx=acx-aL*.78+k*aL*.5;st+=`<rect x="${sx}" y="-70" width="${aL*.22}" height="160" fill="${hb}"/>`}
 g+=`<g clip-path="url(#${id})">${st}</g><ellipse cx="${acx}" cy="10" rx="${aL}" ry="${aR}" fill="none" stroke="${K}" stroke-width="${SW}"/>`;
 if(o.crop)g+=`<circle cx="${acx+aL*.4}" cy="6" r="30" fill="#fff6c8" stroke="${K}" stroke-width="3" stroke-dasharray="7 5"/><circle cx="${acx+aL*.4}" cy="${6+30*(1-o.crop)}" r="${28*o.crop}" fill="#ffc533" opacity=".95"/>`;
 if(o.wax)for(let k=0;k<4;k++)g+=`<ellipse cx="${acx-36+k*24}" cy="${10+aR-2+o.wax*6}" rx="${10*o.wax}" ry="${5*o.wax}" fill="#fffef2" stroke="${K}" stroke-width="2.5"/>`;
 g+=`<circle cx="22" cy="0" r="40" fill="${tf}" stroke="${K}" stroke-width="${SW}"/>`;
 for(let k=0;k<6;k++){const a=(-160+k*28)*Math.PI/180;g+=`<path d="M${22+Math.cos(a)*38},${Math.sin(a)*38} l${Math.cos(a)*9},${Math.sin(a)*9}" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`}
 if(o.mite)g+=`<g transform="translate(18,-30) scale(${o.mite})">${mite(0,0,.8)}</g>`;
 if(o.dust){const n=Math.round(DUST.length*o.dust);for(let k=0;k<n;k++)g+=`<circle cx="${DUST[k][0]}" cy="${DUST[k][1]}" r="6" fill="#ffe14d" stroke="${K}" stroke-width="2"/>`}
 // baş
 g+=`<circle cx="78" cy="-6" r="32" fill="${hb}" stroke="${K}" stroke-width="${SW}"/>`;
 const er=drone?18:11,bl=((t*.4+ph0)%3.1)<.08?.15:1;
 g+=`<ellipse cx="${drone?84:88}" cy="-10" rx="${er}" ry="${er*bl}" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${drone?88:91}" cy="-9" r="${(drone?9:6)*bl}" fill="${K}"/><circle cx="${drone?91:93}" cy="-12" r="2.2" fill="#fff"/>`;
 if(wasp)g+=`<path d="M76,-26 L100,-18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
 g+=`<path d="M88,12 q8,7 16,-1" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 g+=`<path d="M86,-34 L92,-62 L116,-76" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="116" cy="-76" r="5" fill="${K}"/>`;
 if(o.tongue)g+=`<path d="M100,16 l${30*o.tongue},${36*o.tongue}" stroke="#7a3e1a" stroke-width="7" stroke-linecap="round"/>`;
 if(queen&&o.crown!==0)g+=`<path d="M56,-36 L60,-62 L70,-46 L80,-66 L90,-46 L100,-62 L102,-36Z" fill="#ffd23f" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
 const wingD=o.worn?'M0,0 C-30,-30 -86,-60 -104,-46 L-92,-38 L-102,-28 L-86,-22 L-94,-12 C-60,2 -30,4 0,0Z':'M0,0 C-30,-30 -100,-64 -112,-36 C-120,-10 -40,6 0,0Z';
 if(!o.nowing)g+=`<g transform="translate(22,-30) rotate(${10+wa})"><path d="${wingD}" fill="#e8f7ff" fill-opacity=".78" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M-10,-4 C-40,-20 -70,-30 -92,-30" stroke="#9ac4dc" stroke-width="3" fill="none"/></g><g transform="translate(30,-28) rotate(${30+wa*.8})"><path d="M0,0 C-20,-20 -64,-40 -76,-22 C-80,-6 -30,4 0,0Z" fill="#e8f7ff" fill-opacity=".7" stroke="${K}" stroke-width="3.5"/></g>`;
 return `<g transform="translate(${x},${y+bob}) scale(${o.flip?-s:s},${s}) rotate(${(o.rot||0)+(o.wig?Math.sin(t*22)*10:0)})">${g}</g>`}
function mite(x,y,s){let l='';for(let k=0;k<4;k++)l+=`<path d="M${-14+k*9},6 l-6,14 M${-14+k*9},-6 l-6,-14" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;return `<g transform="translate(${x},${y}) scale(${s})">${l}<ellipse rx="22" ry="16" fill="#8a3a1a" stroke="${K}" stroke-width="3.5"/><ellipse cx="-6" cy="-5" rx="6" ry="3" fill="#c46a3e"/></g>`}
function beeEgg(x,y,s){if(s<=0)return '';return `<g transform="translate(${x},${y}) scale(${s}) rotate(-12)"><ellipse rx="10" ry="30" fill="#fffdf5" stroke="${K}" stroke-width="4"/><ellipse cx="-3" cy="-12" rx="3" ry="8" fill="#fff"/></g>`}
function larva(x,y,s,t,o={}){if(s<=0)return '';const w=Math.sin(t*2.5+(o.ph||0))*5;let seg='';for(let a=200;a<=340;a+=28){const r=a*Math.PI/180;seg+=`<path d="M${(Math.cos(r)*24).toFixed(1)},${(-3+Math.sin(r)*24).toFixed(1)} L${(Math.cos(r)*56).toFixed(1)},${(-3+Math.sin(r)*56).toFixed(1)}" stroke="#c9bfa6" stroke-width="3"/>`}
 return `<g transform="translate(${x},${y}) scale(${s}) rotate(${w})"><path d="M-34,18 A40,40 0 1 1 34,18" fill="none" stroke="${K}" stroke-width="46" stroke-linecap="round"/><path d="M-34,18 A40,40 0 1 1 34,18" fill="none" stroke="#fbf5e6" stroke-width="36" stroke-linecap="round"/>${seg}<circle cx="30" cy="24" r="3.5" fill="${K}"/></g>`}
function bigCell(x,y,r,inner='',cap=0){return `<g transform="translate(${x},${y})"><path d="${hexD(r)}" fill="#f6c445" stroke="#8a5606" stroke-width="8"/><path d="${hexD(Math.round(r*.84))}" fill="#a8650a" stroke="#8a5606" stroke-width="4"/><path d="${hexD(Math.round(r*.6))}" fill="#7a4606" opacity=".6"/>${inner}${cap>0?`<g opacity="${cap}"><path d="${hexD(Math.round(r*.86))}" fill="${WAX}" stroke="#c9a24a" stroke-width="5"/><path d="M${-r*.4},${-r*.1} q${r*.2},${-r*.1} ${r*.4},0 M${-r*.2},${r*.25} q${r*.2},${-r*.1} ${r*.4},0" stroke="#d9b45a" stroke-width="5" fill="none"/></g>`:''}</g>`}
function comb(t,o={}){const r=o.r||56,w=Math.sqrt(3)*r;let g=`<rect x="-800" y="-600" width="2880" height="1920" fill="#b8770c"/>`;
 const x0=o.x0??-200,x1=o.x1??1500,y0=o.y0??-100,y1=o.y1??860;let j=0;
 for(let y=y0;y<y1;y+=1.5*r,j++){let i=0;for(let x=x0+(j%2?w/2:0);x<x1;x+=w,i++){const c=o.cell?o.cell(i,j,x,y):null;
  g+=`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><path d="${hexD(r-3)}" fill="${c&&c.f||'#f6c445'}" stroke="#8a5606" stroke-width="5"/><path d="${hexD(Math.round(r*.72))}" fill="${c&&c.in||'#dd9a18'}" opacity="${c&&c.op||.55}"/>${c&&c.s||''}</g>`}}
 if(o.dim)g+=`<rect x="-800" y="-600" width="2880" height="1920" fill="#000" opacity="${o.dim}"/>`;
 return g}
const hsh=(i,j)=>((i*7+j*13+i*j*3)%10);
function sun(x,y,r,t){let g='';for(let k=0;k<10;k++){const a=k*36+t*20;g+=`<path d="M0,${-r-12} L10,${-r-40} L-10,${-r-40}Z" fill="#ffd23f" stroke="${K}" stroke-width="3" transform="rotate(${a})"/>`}return `<g transform="translate(${x},${y})">${g}<circle r="${r}" fill="#ffd23f" stroke="${K}" stroke-width="5"/></g>`}
const FC=['#ff7eb6','#b57bff','#ffffff','#5aa5ff','#ff9d1e'];
function flower(x,y,s,t,c='#ff7eb6',o={}){const sw=Math.sin(t*1.3+x*.02)*3;const st=o.st??160;const wl=o.wilt||0;const cc=lc(c,'#9a8a62',wl);let g='';
 if(st)g+=`<path d="M0,0 Q-8,${st/2} 0,${st}" stroke="${K}" stroke-width="12" fill="none"/><path d="M0,0 Q-8,${st/2} 0,${st}" stroke="${lc('#4f9a3a','#8a7a4a',wl)}" stroke-width="6" fill="none"/><path d="M-2,${st*.6} q-40,-20 -56,6 q30,14 56,-6Z" fill="${lc('#6cbf4a','#a8975a',wl)}" stroke="${K}" stroke-width="3.5"/>`;
 let h='';const n=o.n||6;for(let k=0;k<n;k++)h+=`<ellipse cx="0" cy="-38" rx="22" ry="38" fill="${cc}" stroke="${K}" stroke-width="4" transform="rotate(${k*360/n})"/>`;
 if(o.uv){h+=`<circle r="44" fill="#4a1f86" opacity="${o.uv}"/>`;for(let k=0;k<n;k++)h+=`<path d="M0,-24 L0,-62" stroke="#4a1f86" stroke-width="7" stroke-linecap="round" opacity="${o.uv}" transform="rotate(${k*360/n})"/>`}
 h+=`<circle r="22" fill="${o.cc||lc('#ffd23f','#a8975a',wl)}" stroke="${K}" stroke-width="4"/><circle cx="-6" cy="-6" r="4" fill="#fff" opacity=".7"/>`;
 g+=`<g transform="rotate(${wl*50})">${h}</g>`;
 return `<g transform="translate(${x},${y}) scale(${s}) rotate(${sw+(o.rot||0)})">${g}</g>`}
function hiveBox(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-160" y="-22" width="320" height="22" fill="#7a5a3a" stroke="${K}" stroke-width="4"/><rect x="-130" y="-172" width="260" height="150" fill="#f2c063" stroke="${K}" stroke-width="5"/><rect x="-130" y="-302" width="260" height="130" fill="#e9a94a" stroke="${K}" stroke-width="5"/><path d="M-152,-302 L152,-302 L130,-346 L-130,-346Z" fill="#c9553a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="-40" y="-250" width="80" height="14" rx="6" fill="#b8792e"/><rect x="-40" y="-120" width="80" height="14" rx="6" fill="#d9a04a"/><rect x="-62" y="-50" width="124" height="18" rx="6" fill="#2b1a0e"/></g>`}
function meadow(t,o={}){const dr=o.dry||0;let g=`<rect x="-1000" y="-800" width="3300" height="2300" fill="${lc(o.sky||'#bfe6ff','#e9dcc0',dr)}"/>`;
 if(o.sun!==0)g+=sun(o.sx??1120,o.sy??110,o.sr||50,t);
 for(let i=0;i<4;i++)g+=`<ellipse cx="${((i*390+t*14)%1800)-250}" cy="${90+i*45}" rx="${110+i*20}" ry="30" fill="#fff" opacity=".8"/>`;
 g+=`<path d="M-1000,470 Q-300,360 300,450 T1500,430 T2400,460 L2400,1500 L-1000,1500Z" fill="${lc('#9fd36b','#c9b77a',dr)}" stroke="${K}" stroke-width="5"/>`;
 g+=`<path d="M-1000,580 Q200,520 700,580 T2400,570 L2400,1500 L-1000,1500Z" fill="${lc('#7cc35a','#b8a46a',dr)}" stroke="${K}" stroke-width="5"/>`;
 if(o.hive)g+=hiveBox(o.hive[0],o.hive[1],o.hive[2]||1);
 if(o.fl!==0){const n=o.fl||12;for(let i=0;i<n;i++)g+=flower(((i*113+37*(i%4))%1400)-60,600+(i%3)*45,.42+(i%3)*.08,t,FC[i%5],{st:130,wilt:dr})}
 if(o.inner)g+=o.inner;return g}
function person(x,y,s,c='#5aa5c9'){return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
function scientist(x,y,s){return person(x,y,s,'#ffffff')+`<g transform="translate(${x},${y}) scale(${s})"><circle cx="-11" cy="-212" r="10" fill="none" stroke="${K}" stroke-width="3"/><circle cx="11" cy="-212" r="10" fill="none" stroke="${K}" stroke-width="3"/><path d="M-30,-232 Q0,-262 30,-232" fill="#9a9a9a" stroke="${K}" stroke-width="4"/></g>`}
function smell(x,y,t,col='#c99bff',dir=1){let g='';for(let i=0;i<3;i++){const q=((t*.7+i/3)%1);g+=`<path d="M${x+dir*q*120},${y-q*40+i*14} q${dir*20},-20 0,-40 q${-dir*20},-20 0,-40" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" opacity="${1-q}"/>`}return g}
function entranceBg(t){let g=`<rect width="1280" height="720" fill="#e9a94a"/>`;for(let i=0;i<8;i++)g+=`<line x1="0" y1="${i*70+20}" x2="1280" y2="${i*70+20}" stroke="#c98a3a" stroke-width="4"/>`;return g+`<rect x="140" y="520" width="1000" height="90" rx="14" fill="#2b1a0e" stroke="${K}" stroke-width="5"/><rect x="0" y="610" width="1280" height="110" fill="#b8792e" stroke="${K}" stroke-width="5"/>`}
const ON=630-68;// bacakları zemine değen arı için y (s=1)
function apple(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-40 C-50,-70 -80,-10 -60,30 C-40,70 -10,60 0,50 C10,60 40,70 60,30 C80,-10 50,-70 0,-40Z" fill="#e04f5f" stroke="${K}" stroke-width="5"/><path d="M0,-40 l4,-28" stroke="${K}" stroke-width="6"/><path d="M4,-58 q26,-20 40,-4 q-22,12 -40,4Z" fill="#6cbf4a" stroke="${K}" stroke-width="3"/><ellipse cx="-30" cy="-14" rx="8" ry="14" fill="#fff" opacity=".5"/></g>`}
function strawberry(x,y,s){let sd='';for(let k=0;k<9;k++)sd+=`<ellipse cx="${-30+(k%3)*30+(Math.floor(k/3)%2)*8}" cy="${-10+Math.floor(k/3)*24}" rx="3" ry="5" fill="#ffe14d"/>`;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-55,-30 C-60,30 -20,70 0,74 C20,70 60,30 55,-30 C30,-44 -30,-44 -55,-30Z" fill="#e8333f" stroke="${K}" stroke-width="5"/>${sd}<path d="M-40,-36 L-20,-52 L0,-38 L20,-52 L40,-36 L0,-28Z" fill="#6cbf4a" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>`}
function cherry(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,20 Q-10,-50 20,-70 M30,26 Q24,-30 20,-70" stroke="#4f8f35" stroke-width="6" fill="none"/><circle cx="-30" cy="34" r="30" fill="#b0213a" stroke="${K}" stroke-width="5"/><circle cx="32" cy="40" r="30" fill="#b0213a" stroke="${K}" stroke-width="5"/><circle cx="-38" cy="24" r="7" fill="#fff" opacity=".5"/><circle cx="24" cy="30" r="7" fill="#fff" opacity=".5"/></g>`}
function almond(x,y,s){return `<g transform="translate(${x},${y}) scale(${s}) rotate(-20)"><path d="M0,-70 C40,-40 46,30 0,64 C-46,30 -40,-40 0,-70Z" fill="#c98a4a" stroke="${K}" stroke-width="5"/><path d="M-10,-40 q-6,30 0,60 M10,-30 q6,30 0,50" stroke="#a86a32" stroke-width="3" fill="none"/></g>`}
function spoon(x,y,s,p){const a=-Math.PI/2,b=a+Math.PI/6*p;let dv='';for(let k=0;k<12;k++){const q=a+k*Math.PI/6;dv+=`<line x1="0" y1="0" x2="${(Math.cos(q)*108).toFixed(1)}" y2="${(Math.sin(q)*78).toFixed(1)}" stroke="#aab4bc" stroke-width="2.5" stroke-dasharray="6 5"/>`}
 const wd=p>0?`<path d="M0,0 L${(Math.cos(a)*108).toFixed(1)},${(Math.sin(a)*78).toFixed(1)} A108,78 0 0 1 ${(Math.cos(b)*108).toFixed(1)},${(Math.sin(b)*78).toFixed(1)}Z" fill="${HON}" stroke="${K}" stroke-width="3"/>`:'';
 return `<g transform="translate(${x},${y}) scale(${s})"><rect x="100" y="-14" width="280" height="28" rx="14" fill="#cfd6dc" stroke="${K}" stroke-width="5"/><ellipse rx="112" ry="82" fill="#e4e9ed" stroke="${K}" stroke-width="6"/>${dv}${wd}<ellipse rx="112" ry="82" fill="none" stroke="${K}" stroke-width="6"/></g>`}
function cluster(x,y,s,t){let g=`<circle r="200" fill="#ff9d1e" opacity="${.18+.08*Math.sin(t*4)}" filter="url(#gl)"/>`;for(let k=3;k>=1;k--){const n=7*k;for(let m=0;m<n;m++){const a=m/n*360+k*17;const r=k*52;g+=`<g transform="rotate(${a}) translate(${r},0) rotate(${90+(m%2)*180})">${bee(Math.sin(t*30+m)*1.5,0,.3,t,{fly:0,nowing:k<3,ph:m})}</g>`}}
 g+=bee(0,0,.36,t,{fly:0,queen:1});return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function bez(P,u){const v=1-u;return [0,1].map(k=>v*v*v*P[0][k]+3*v*v*u*P[1][k]+3*v*u*u*P[2][k]+u*u*u*P[3][k])}
function zig(x1,x2,y,amp,col='#e04f5f'){let d=`M${x1},${y}`;const n=Math.max(2,Math.round((x2-x1)/24));for(let k=1;k<=n;k++)d+=` L${x1+(x2-x1)*k/n},${y+(k%2?-amp:amp)*(k<n?1:0)}`;return `<path d="${d}" fill="none" stroke="${K}" stroke-width="12" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="6" stroke-linejoin="round"/>`}
function medal(x,y,s,p){if(p<=0)return '';return `<g transform="translate(${x},${y}) scale(${s*p})"><path d="M-40,-150 L-10,-40 L10,-40 L40,-150Z" fill="#3a7bd5" stroke="${K}" stroke-width="5"/><circle r="70" fill="#ffd23f" stroke="${K}" stroke-width="6"/><circle r="50" fill="none" stroke="#d9a400" stroke-width="5"/><text y="12" text-anchor="middle" font-size="30" fill="${K}">NOBEL</text></g>`}
function pot(x,y,s,gr,t,c){return `<g transform="translate(${x},${y}) scale(${s})">${gr>0?flower(0,-80-120*gr,.7*gr,t,c,{st:120*gr+20}):''}<path d="M-60,-90 L60,-90 L46,0 L-46,0Z" fill="#d9774a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="-68" y="-104" width="136" height="22" rx="6" fill="#c4643a" stroke="${K}" stroke-width="5"/></g>`}
function dish(x,y,s,t){let st='';[[-70,-6,26],[-10,4,30],[56,-8,24],[20,-22,18]].forEach(([a,b,r])=>st+=`<ellipse cx="${a}" cy="${b-10}" rx="${r}" ry="${r*.7}" fill="#9aa1a8" stroke="${K}" stroke-width="4"/>`);
 return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cy="10" rx="170" ry="54" fill="#5a6470" stroke="${K}" stroke-width="5"/><ellipse rx="150" ry="40" fill="#6fc3ee" stroke="${K}" stroke-width="4"/><ellipse cx="${-60+Math.sin(t*2)*10}" cy="8" rx="30" ry="6" fill="#fff" opacity=".6"/>${st}</g>`}
function spray(x,y,s,p,t){if(p<=0)return '';let c='';for(let k=0;k<7;k++){const q=((t*.8+k/7)%1);c+=`<circle cx="${80+q*260}" cy="${-110-q*40+Math.sin(k)*30}" r="${14+q*40}" fill="#b8c48a" opacity="${.6*(1-q)}"/>`}
 return `<g transform="translate(${x},${y}) scale(${s*p})">${c}<rect x="-40" y="-150" width="80" height="150" rx="14" fill="#9aa1a8" stroke="${K}" stroke-width="5"/><rect x="-40" y="-110" width="80" height="50" fill="#e04f5f" stroke="${K}" stroke-width="4"/><rect x="-14" y="-176" width="28" height="26" fill="#55606e" stroke="${K}" stroke-width="4"/><rect x="14" y="-170" width="40" height="10" fill="#55606e" stroke="${K}" stroke-width="3"/></g>`}
function warm(t){return bgFlat('#fff3d6','#ffe9b8',t)}

function LBL(t){const L=[[5,'GİRİŞ'],[13,'SEVİYE 1'],[17,'SEVİYE 2'],[20,'SEVİYE 3'],[25,'SEVİYE 4'],[30,'SEVİYE 5'],[36,'SEVİYE 6'],[43,'SEVİYE 7'],[49,'SEVİYE 8'],[54,'SEVİYE 9'],[58,'SEVİYE 10']];for(const [i,l] of L)if(t<B(i))return l;return 'FİNAL'}

// ================= sahneler =================
function sIntro(t){const a=ST[1];let g=meadow(t,{hive:[1060,610,.6]});const p=ph(t,a-.3,E(1)+.4);g+=bee(lerp(-120,600,p),lerp(260,340,p),1.2,t,{});g+=big('BAL ARISI!',640,190,100,t,W(1,'bal arısı'),'#ffd23f');return g}
function sEgg(t){let g='';
 if(t<ST[3]){g+=comb(t,{dim:.35});g+=bigCell(500,390,250,beeEgg(0,30,1.6*pop(t,ST[2]+.1,.5)));
  const rp=pop(t,W(2,'pirinç'),.5);if(rp>0)g+=`<g transform="translate(1010,390) scale(${rp})"><ellipse rx="44" ry="110" fill="#fbf3dc" stroke="${K}" stroke-width="5" transform="rotate(15)"/></g>`+card('PİRİNÇ',1010,580,38,t,W(2,'pirinç')+.2);
  g+=card('YUMURTA',640,110,50,t,ST[2]+.3,{until:W(2,'pirinç')-.2});if(t>W(2,'pirinç'))g+=card('PİRİNÇTEN BİLE KÜÇÜK!',640,110,46,t,W(2,'pirinç')+.1)}
 else if(t<ST[4]){const te=W(3,'dibine');g+=comb(t,{cell:(i,j,x,y)=>Math.abs(x-673)<50&&Math.abs(y-404)<45&&t>te?{s:beeEgg(0,4,.9*pop(t,te,.4))}:null});
  g+=bee(lerp(1100,809,ph(t,ST[3],te-.3)),404,.7,t,{queen:1,fly:0});g+=ring(673,404,t,W(3,'altıgen'),'#fff',70);
  g+=card('KRALİÇE ARI',640,110,50,t,W(3,'kraliçe'));g+=card('ALTIGEN HÜCRE',640,650,44,t,W(3,'altıgen'))}
 else{const qx=lerp(180,1240,ph(t,ST[4],E(4)+.3)),tip=qx-136;g+=comb(t,{cell:(i,j,x,y)=>(j>=4&&j<=8&&x<tip)?{s:beeEgg(0,4,.8)}:null});
  g+=bee(qx,404,.7,t,{queen:1,fly:0});const n=lerp(0,1500,ph(t,ST[4]+.3,W(4,'fazla')));g+=big(num(n),640,200,120,t,ST[4]+.2,'#fff');g+=card('GÜNDE 1.500+ YUMURTA',640,650,44,t,W(4,'fazla'))}
 return g}
function sLarva(t){let g='';
 if(t<ST[6]){const th=W(5,'yumurtadan');g+=comb(t,{dim:.35});g+=bigCell(640,400,260,t<th?beeEgg(0,30,1.6):larva(0,0,1.1*pop(t,th,.5),t));
  g+=card('3 GÜNLÜK',1080,130,46,t,ST[5]+.2);g+=card('KURTÇUK',640,650,50,t,W(5,'kurtçuk'))}
 else if(t<ST[7]){const j=ph(t,W(6,'arı sütü'),E(6));g+=comb(t,{dim:.35});g+=bigCell(520,420,240,`<ellipse cx="0" cy="40" rx="${40+90*j}" ry="${12+30*j}" fill="#fffaf0" stroke="${K}" stroke-width="3" opacity="${j?1:0}"/>`+larva(0,0,.9,t));
  g+=bee(900,240,1.1,t,{flip:1,rot:-25,still:1});const q=((t*1.2)%1);if(t>W(6,'arı sütü')-.4)g+=`<circle cx="${lerp(780,560,q)}" cy="${lerp(300,400,q)}" r="16" fill="#fffaf0" stroke="${K}" stroke-width="3" opacity="${1-q*.5}"/>`;
  g+=card('BAKICI ARI',900,110,44,t,ST[6]+.2,{until:W(6,'arı sütü')-.2});if(t>W(6,'arı sütü'))g+=card('ARI SÜTÜ',640,110,52,t,W(6,'arı sütü'))}
 else if(t<ST[8]){g+=warm(t);g+=bigCell(360,430,200,`<ellipse cx="0" cy="40" rx="70" ry="22" fill="#fffaf0" stroke="${K}" stroke-width="3"/>`+larva(0,0,.7,t));
  const qc=pop(t,W(7,'Ama sadece'),.5);if(qc>0)g+=`<g transform="translate(920,470) scale(${.85*qc})"><path d="M-100,-210 C-140,-60 -120,120 0,170 C120,120 140,-60 100,-210Z" fill="#e9b04a" stroke="${K}" stroke-width="6"/>${[0,1,2,3,4].map(k=>`<circle cx="${-60+k*30}" cy="${-150+(k%2)*30}" r="8" fill="#c98a2e"/>`).join('')}<ellipse cx="0" cy="40" rx="78" ry="104" fill="#fffaf0" stroke="${K}" stroke-width="4"/>${larva(0,40,.8,t)}<path d="M-50,-260 L-44,-300 L-22,-276 L0,-310 L22,-276 L44,-300 L50,-260Z" fill="#ffd23f" stroke="${K}" stroke-width="4" stroke-linejoin="round"/></g>`;
  g+=card('HERKES ARI SÜTÜ YER',640,110,44,t,W(7,'Bütün'),{until:W(7,'Ama sadece')-.2});if(t>W(7,'Ama sadece'))g+=card('KRALİÇE: HEP ARI SÜTÜ!',640,110,44,t,W(7,'Ama sadece')+.1)}
 else{const gr=ph(t,W(8,'Sadece'),E(8));g+=comb(t,{dim:.35});g+=bigCell(540,400,250,larva(0,0,lerp(.55,1.7,gr),t));
  const hp=pop(t,W(8,'bal ve'),.4),pp=pop(t,W(8,'polen'),.4);if(hp>0)g+=`<g transform="translate(1000,300) scale(${hp})"><path d="M0,-50 C30,-10 40,20 0,40 C-40,20 -30,-10 0,-50Z" fill="${HON}" stroke="${K}" stroke-width="5"/></g>`;if(pp>0)g+=`<g transform="translate(1000,480) scale(${pp})"><circle r="40" fill="#ff9d1e" stroke="${K}" stroke-width="5"/>${[0,1,2,3,4].map(k=>`<circle cx="${Math.cos(k*1.3)*20}" cy="${Math.sin(k*1.3)*20}" r="6" fill="#ffd23f"/>`).join('')}</g>`;
  g+=card('BAL + POLEN',640,110,50,t,W(8,'bal ve'),{until:W(8,'Sadece')-.2});if(t>W(8,'Sadece'))g+=card('BİN KAT BÜYÜDÜN!',640,110,50,t,W(8,'Sadece'))}
 return g}
function sPupa(t){let g='';
 if(t<ST[10]){g+=comb(t,{dim:.35});const cp=ph(t,W(9,'kapağını'),W(9,'kapattı')+.3);g+=bigCell(560,400,250,larva(0,0,1.6,t),cp);g+=bee(980,300,1.1,t,{flip:1,rot:-15,still:1,wax:1});
  g+=card('9 GÜNLÜK',1080,130,46,t,ST[9]+.2);g+=card('KAPAK KAPANDI',560,650,44,t,W(9,'kapattı'))}
 else if(t<ST[11]){g+=`<rect width="1280" height="720" fill="#3a220c"/>`;const c=ph(t,W(10,'ipekten'),W(10,'ördün')+.6);g+=larva(640,380,1.9,t);
  g+=`<ellipse cx="640" cy="370" rx="190" ry="160" fill="#fff" opacity="${.35*c}" stroke="#fff" stroke-width="6" stroke-dasharray="1100" stroke-dashoffset="${1100*(1-c)}"/>`;
  if(t>W(10,'uykuya'))g+=[0,1,2].map(i=>{const q=((t*.6+i/3)%1);return `<text x="${860+q*60}" y="${240-q*90}" font-size="${40+i*10}" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${1-q}">Z</text>`}).join('');
  g+=card('İPEK KOZA',640,110,50,t,W(10,'ipekten'))}
 else if(t<ST[12]){g+=`<rect width="1280" height="720" fill="#3a220c"/>`;const lp=ph(t,ST[11]+.3,W(11,'antenler'));g+=`<g opacity="${1-lp}">${larva(640,380,1.9,t)}</g><g opacity="${lp}">${bee(640,420,1.6,t,{fly:0,pale:lp<1})}</g>`;
  g+=ring(682,510,t,W(11,'bacaklar'),'#ffd23f',60)+ring(560,330,t,W(11,'kanatlar'),'#ffd23f',70)+ring(781,404,t,W(11,'gözler'),'#ffd23f',50)+ring(820,305,t,W(11,'antenler'),'#ffd23f',50);
  g+=card('BACAK',640,650,36,t,W(11,'bacaklar'))+card('KANAT',360,230,36,t,W(11,'kanatlar'))+card('GÖZ',1010,420,36,t,W(11,'gözler'))+card('ANTEN',1010,250,36,t,W(11,'antenler'));g+=card('DEĞİŞİYORSUN!',640,110,48,t,ST[11]+.2)}
 else{g+=comb(t,{dim:.35});const op=ph(t,W(12,'kemirip'),W(12,'dışarı'));const em=ph(t,W(12,'dışarı')-.2,W(12,'dışarı')+.6);
  g+=bigCell(640,400,250,`<g transform="translate(0,${lerp(40,-30,em)})">${bee(0,0,.9,t,{fly:0,nowing:em<.5})}</g>`,1-op);
  for(let i=0;i<5;i++)if(t>W(12,'kemirip')&&t<W(12,'dışarı')+.8){const q=((t*1.5+i/5)%1);g+=`<rect x="${640+Math.cos(i*1.3)*q*240}" y="${400+Math.sin(i*1.3)*q*200}" width="14" height="10" fill="${WAX}" stroke="${K}" stroke-width="2" opacity="${1-q}"/>`}
  g+=card('3 HAFTALIK',1080,130,46,t,ST[12]+.2);g+=big('ARTIK ARISIN!',640,650,80,t,W(12,'Artık'),'#ffd23f')}
 return g}
const WB=[[200,180,.5],[420,520,.45],[700,240,.5],[980,480,.45],[1150,200,.4],[300,400,.42],[850,640,.45],[560,620,.4],[1100,360,.45],[120,620,.4]];
function sColony(t){let g='';
 if(t<ST[14]){g+=comb(t,{});WB.forEach(([x,y,s],i)=>{const m=Math.sin(t*.6+i)*30;g+=bee(x+m,y,s,t,{fly:0,flip:i%2,rot:(i*37)%60-30,ph:i})});
  g+=card('İŞÇİ ARI',640,110,52,t,W(13,'işçi'),{until:W(13,'binlerce')-.2});if(t>W(13,'binlerce'))g+=card('BİNLERCE KIZ KARDEŞ',640,110,46,t,W(13,'binlerce'))}
 else if(t<ST[15]){g+=rays('#ffe9a0','#ffdd70',t);for(let k=0;k<8;k++){const a=t*.6+k*Math.PI/4;g+=bee(640+Math.cos(a)*330,430+Math.sin(a)*170,.45,t,{flip:Math.sin(a)>0,ph:k})}
  g+=bee(640,440,1.2,t,{queen:1,fly:0});const n=lerp(0,50000,ph(t,ST[14]+.2,W(14,'yaşayabilir')));g+=big(num(n),640,190,110,t,ST[14]+.2,'#fff');
  g+=heart(860,330,.8,t,W(14,'Hepsi'))+heart(420,330,.7,t,W(14,'Hepsi')+.3);g+=card('HEPSİ KARDEŞ!',640,660,48,t,W(14,'Hepsi'))}
 else{g+=comb(t,{dim:.3});g+=bee(470,440,1.35,t,{drone:1,fly:0});g+=bee(1000,470,.85,t,{fly:0});g+=card('İŞÇİ',1000,600,36,t,ST[15]+.4);
  g+=card('ERKEK ARI',470,140,50,t,W(15,'erkek'));const fp=pop(t,W(15,'çiçeklere'),.4);if(fp>0)g+=`<g transform="translate(980,210) scale(${fp})">${flower(0,0,.8,t,'#ff7eb6',{st:0})}</g>`+xmark(980,210,.9,t,W(15,'çiçeklere')+.2);
  g+=ring(470-150*1.35,470,t,W(15,'iğneleri'),'#e04f5f',60);g+=card('İĞNE YOK',470,640,44,t,W(15,'iğneleri'))}
 return g}
function sClean(t){const a=ST[16];let g=comb(t,{dim:.35});const c=ph(t,a+.5,W(16,'ki kraliçe'));
 let dirt='';[[-60,-40,22],[50,-60,16],[30,60,26],[-70,50,18],[10,0,14]].forEach(([x,y,r])=>dirt+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#5a3a12" opacity="${1-c}"/>`);
 g+=bigCell(520,400,250,dirt+beeEgg(0,30,1.4*pop(t,W(16,'yeni bir'),.4)));g+=bee(880,300,1.1,t,{flip:1,rot:-30,still:1,fly:t<W(16,'ki kraliçe')?0:1});
 if(c>.3)g+=spark(420,280,1,t,a+1.2)+spark(640,520,.8,t,a+1.6)+spark(380,520,.7,t,a+2);
 g+=card('TEMİZLİK',640,110,52,t,W(16,'temizlik'),{until:W(16,'pırıl')-.2});if(t>W(16,'pırıl'))g+=card('PIRIL PIRIL!',640,110,52,t,W(16,'pırıl'));return g}
function sNurse(t){let g='';
 if(t<ST[18]){g+=comb(t,{});g+=bee(640,400,1.5,t,{});g+=card('1 AYLIK',1080,130,46,t,W(17,'Bir aylık'));g+=big('BAKICI!',640,640,90,t,W(17,'bakıcı'),'#fff')}
 else if(t<ST[19]){g+=comb(t,{dim:.35});const j=ph(t,W(18,'arı sütü'),E(18));g+=bigCell(430,470,200,`<ellipse cx="0" cy="36" rx="${40+60*j}" ry="${12+20*j}" fill="#fffaf0" stroke="${K}" stroke-width="3"/>`+larva(0,0,.75,t));
  g+=bee(830,270,1.2,t,{flip:1,rot:-25,still:1});g+=`<circle cx="738" cy="270" r="${22+4*Math.sin(t*6)}" fill="#fff6a0" opacity="${.8*ph(t,W(18,'bezlerden')-.3,W(18,'bezlerden'))}" filter="url(#gl)"/>`;
  const q=((t*1.1)%1);if(t>W(18,'arı sütü'))g+=`<circle cx="${lerp(720,470,q)}" cy="${lerp(330,440,q)}" r="15" fill="#fffaf0" stroke="${K}" stroke-width="3"/>`;
  g+=card('ARI SÜTÜ BEZLERİ',640,110,46,t,W(18,'bezlerden'))}
 else{g+=comb(t,{dim:.35});g+=bigCell(640,420,190,larva(0,0,.8,t));const P=[[340,250],[940,250],[300,560],[980,560],[640,150],[640,680]];
  P.forEach(([x,y],i)=>{const q=((t*.9+i/6)%1);if(q<.7)g+=`<g opacity="${q<.1?q*10:q>.6?(.7-q)*10:1}">${bee(x,y,.6,t,{flip:x>640,ph:i})}</g>`});
  const n=lerp(0,1000,ph(t,ST[19]+.3,W(19,'kontrol')));g+=big(num(n)+'+',640,300,110,t,ST[19]+.3,'#fff');g+=card('GÜNDE ZİYARET',640,110,46,t,W(19,'bin kereden'))}
 return g}
function sWax(t){let g='';
 if(t<ST[21]){g+=warm(t);const w=ph(t,W(20,'balmumu'),W(20,'balmumu')+1);g+=bee(620,380,2,t,{fly:0,wax:w});g+=ring(500,520,t,W(20,'balmumu')+.4,'#e04f5f',70);
  g+=card('5 HAFTALIK',1080,130,46,t,ST[20]+.2);g+=card('BALMUMU PULLARI',640,660,46,t,W(20,'balmumu'))}
 else if(t<ST[22]){g+=warm(t);const r=70,w=Math.sqrt(3)*r;const C=[[0,0],[w,0],[-w,0],[w/2,1.5*r],[-w/2,1.5*r],[w/2,-1.5*r],[-w/2,-1.5*r],[1.5*w,1.5*r],[-1.5*w,-1.5*r],[1.5*w,-1.5*r],[-1.5*w,1.5*r],[2*w,0]];
  C.forEach(([x,y],i)=>{const p=ph(t,ST[21]+.3+i*.28,ST[21]+.8+i*.28);if(p>0)g+=`<path d="${hexD(r-4)}" transform="translate(${520+x},${420+y})" fill="${WAX}" fill-opacity="${p}" stroke="#8a5606" stroke-width="7" stroke-dasharray="450" stroke-dashoffset="${450*(1-p)}"/>`});
  const k=Math.min(11,Math.floor((t-ST[21]-.3)/.28));const [bx,by]=C[Math.max(0,k)];g+=bee(520+bx+90,420+by-80,.8,t,{flip:1,rot:-20});
  g+=card('YENİ PETEK!',640,110,50,t,W(21,'yeni petek'))}
 else{g+=warm(t);let L='',R='';for(let i=0;i<3;i++)for(let j=0;j<3;j++)L+=`<circle cx="${190+i*120}" cy="${300+j*120}" r="60" fill="${WAX}" stroke="#8a5606" stroke-width="6"/>`;
  if(t>W(22,'boşluksuz'))for(let i=0;i<2;i++)for(let j=0;j<2;j++)L+=`<circle cx="${250+i*120}" cy="${360+j*120}" r="${14*pop(t,W(22,'boşluksuz'),.4)}" fill="#e04f5f"/>`;
  const r=64,w=Math.sqrt(3)*r;for(let j=0;j<3;j++)for(let i=0;i<3;i++)R+=`<path d="${hexD(r)}" transform="translate(${800+i*w+(j%2?w/2:0)},${300+j*1.5*r})" fill="${WAX}" stroke="#8a5606" stroke-width="6"/>`;
  g+=L+R;g+=xmark(310,620,.7,t,W(22,'boşluksuz'))+tick(950,640,1.2,t,W(22,'boşluksuz'));g+=card('ALTIGEN!',640,110,52,t,W(22,'Hücreler'),{until:W(22,'boşluksuz')-.2});if(t>W(22,'boşluksuz'))g+=card('BOŞLUK YOK!',640,110,52,t,W(22,'boşluksuz'))}
 return g}
function sFan(t){let g='';
 if(t<ST[24]){g+=meadow(t,{sky:'#ffe0b0',sr:70,sx:1100,sy:120,fl:6});g+=hiveBox(640,690,1.3);
  [520,640,760].forEach((x,i)=>g+=bee(x,690-22*1.3-34,.42,t,{still:1,ph:i}));
  for(let i=0;i<5;i++){const q=((t*.9+i/5)%1);g+=`<path d="M${560-q*360},${600-i*16} q-30,-12 -60,0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity="${1-q}"/>`}
  g+=card('SICAK!',640,110,52,t,ST[23]+.2,{until:W(23,'Kovanın')-.2,bg:'#ffb3b3'});if(t>W(23,'Kovanın'))g+=card('KOVANIN KLİMACISI!',640,110,48,t,W(23,'Kovanın'))}
 else{g+=rays('#ffe9a0','#ffdd70',t);g+=bee(620,400,2.2,t,{still:1});g+=big('VIZZZ!',1000,200,90,t,W(24,'vızıltı'),'#fff');g+=card('SANİYEDE 200+ KEZ',640,650,46,t,W(24,'iki yüzden'))}
 return g}
function sGuard(t){let g='';
 if(t<ST[26]){g+=entranceBg(t);g+=bee(640,630-68*1.4,1.4,t,{fly:0,flip:1});g+=card('NEREDEYSE 6 HAFTALIK',900,120,38,t,ST[25]+.2);g+=card('NÖBETÇİ',640,250,52,t,W(25,'nöbetçi'))}
 else if(t<ST[27]){g+=entranceBg(t);g+=bee(430,630-68*1.2,1.2,t,{fly:0});const ap=ph(t,ST[26],ST[26]+1.2);g+=bee(lerp(1400,860,ap),lerp(300,630-68*1.1,ap),1.1,t,{flip:1,fly:ap<1?1:0});
  if(t>W(26,'antenlerinle'))g+=smell(560,380,t,'#c99bff',1);g+=tick(650,200,1.1,t,W(26,'kokusu')+.3);g+=card('KOKU KİMLİĞİ',640,110,48,t,W(26,'kokusu'))}
 else if(t<ST[28]){g+=entranceBg(t);const wp=ph(t,ST[27],ST[27]+1);g+=bee(lerp(1450,980,wp),330,1.1,t,{wasp:1,flip:1});g+=ring(980,330,t,W(27,'eşek')+.2,'#e04f5f',110);
  g+=bee(400,630-68*1.1,1.1,t,{fly:0});[[260,300],[520,240],[180,470]].forEach(([x,y],i)=>{const p=pop(t,W(27,'yardıma')+i*.2,.4);if(p>0)g+=`<g transform="translate(${x},${y}) scale(${p})">${bee(0,0,.7,t,{ph:i})}</g>`});
  if(t>W(27,'koku'))g+=smell(520,380,t,'#ff6b6b',1);g+=card('EŞEK ARISI!',980,130,44,t,W(27,'eşek'),{bg:'#ffb3b3'});g+=card('İMDAT KOKUSU!',480,650,44,t,W(27,'koku'))}
 else if(t<ST[29]){g+=warm(t);let bb='';for(let k=0;k<7;k++)bb+=`<path d="M${-260+k*70},${-22+k*3} l-34,-22 M${-260+k*70},${22-k*3} l-34,22" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`;
  g+=`<g transform="translate(700,400)"><path d="M-320,-30 L260,0 L-320,30Z" fill="#3a2f28" stroke="${K}" stroke-width="5"/>${bb}</g><g transform="translate(240,400)"><ellipse rx="120" ry="110" fill="${BY}" stroke="${K}" stroke-width="5"/><rect x="-40" y="-110" width="40" height="220" fill="${BK}"/></g>`;
  g+=card('ÇENGELLİ İĞNE',640,110,50,t,W(28,'çengelli'));g+=card('SADECE BİR KEZ',640,650,44,t,W(28,'son görevin'))}
 else{g+=meadow(t,{fl:8});g+=person(400,700,1.6,'#5aa5c9');const a=t*1.4;g+=bee(820+Math.cos(a)*120,330+Math.sin(a*2)*50,.8,t,{flip:Math.sin(a)>0});g+=heart(640,260,1,t,W(29,'korumak'));
  g+=card('SADECE KORUMAK İÇİN',640,110,46,t,ST[29]+.2);g+=tick(860,520,1,t,W(29,'Sakin'))+card('SAKİN DUR',860,620,40,t,W(29,'Sakin'))}
 return g}
function sFirst(t){let g='';
 if(t<ST[31]){const p=ph(t,W(30,'ilk kez')-.4,E(30)+.3);g+=meadow(t,{hive:[380,620,.85]});g+=bee(lerp(380,980,p),lerp(560,300,p)-Math.sin(p*Math.PI)*80,lerp(.3,1,p),t,{});
  g+=card('6 HAFTALIK',1080,130,46,t,W(30,'Altı'));g+=card('İLK UÇUŞ!',560,110,52,t,W(30,'ilk kez'))}
 else if(t<ST[32]){g+=meadow(t,{hive:[640,630,.9]});g+=`<ellipse cx="640" cy="360" rx="300" ry="120" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="18 14"/>`;const a=(t-ST[31])*2.2;
  g+=bee(640+Math.cos(a)*300,360+Math.sin(a)*120,.7,t,{flip:Math.sin(a)<0});g+=card('EVİNİ EZBERLE',640,110,50,t,W(31,'ezberliyorsun'))}
 else{g+=`<rect width="1280" height="720" fill="#bfe6ff"/>`;for(let i=0;i<14;i++){const x=((i*211-t*900)%1500+1500)%1500-100;g+=`<line x1="${x}" y1="${60+i*48}" x2="${x+160}" y2="${60+i*48}" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`}
  g+=bee(640,380,1.7,t,{rot:8});g+=big('25 KM/SAAT',640,160,96,t,W(32,'yirmi beş'),'#ffd23f')}
 return g}
function beeFace(x,y,s,t){let hx='';for(let i=0;i<5;i++)for(let j=0;j<7;j++)hx+=`<path d="${hexD(9)}" transform="translate(${-24+i*16+(j%2)*8},${-60+j*15})" fill="none" stroke="#6a5a4a" stroke-width="2"/>`;
 const eye=sx=>`<g transform="translate(${sx*120},0) scale(${sx},1)"><ellipse rx="70" ry="110" fill="#3a2f28" stroke="${K}" stroke-width="6"/>${hx}<ellipse cx="-20" cy="-50" rx="14" ry="24" fill="#fff" opacity=".5"/></g>`;
 return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,-150 L-60,-260 L-110,-300 M30,-150 L60,-260 L110,-300" stroke="${K}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-160,-40 C-170,-170 170,-170 160,-40 C150,80 60,170 0,170 C-60,170 -150,80 -160,-40Z" fill="${BK}" stroke="${K}" stroke-width="6"/>${eye(-1)}${eye(1)}<circle cx="0" cy="-118" r="14" fill="#6a5a4a" stroke="#fff" stroke-width="3"/><circle cx="-36" cy="-96" r="12" fill="#6a5a4a" stroke="#fff" stroke-width="3"/><circle cx="36" cy="-96" r="12" fill="#6a5a4a" stroke="#fff" stroke-width="3"/><path d="M-30,110 q30,24 60,0" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></g>`}
function sEyes(t){let g='';
 if(t<ST[34]){g+=warm(t);g+=beeFace(640,430,1.25,t);g+=ring(490,430,t,W(33,'iki büyük'),'#e04f5f',110)+ring(790,430,t,W(33,'iki büyük'),'#e04f5f',110);g+=ring(640,300,t,W(33,'üç minik'),'#5aa5ff',70);
  g+=card('2 BÜYÜK GÖZ',220,430,36,t,W(33,'iki büyük'));g+=card('3 MİNİK GÖZ',640,110,46,t,W(33,'üç minik'));g+=big('= 5 GÖZ!',1070,430,70,t,E(33)-.6,'#ffd23f')}
 else if(t<ST[35]){g+=`<rect width="640" height="720" fill="#cfeeff"/><rect x="640" width="640" height="720" fill="#2a1a4a"/><line x1="640" y1="0" x2="640" y2="720" stroke="${K}" stroke-width="6"/>`;
  g+=flower(320,400,2.1,t,'#ffe14d',{st:0,cc:'#ffb020'});g+=flower(960,400,2.1,t,'#d7c4ff',{st:0,uv:ph(t,W(34,'gizli'),W(34,'gizli')+.8),cc:'#4a1f86'});
  g+=card('SEN',320,640,40,t,ST[34]+.2)+card('ARI',960,640,40,t,ST[34]+.2);g+=card('MORÖTESİ IŞIK',640,110,46,t,W(34,'morötesi'),{until:W(34,'gizli')-.2});if(t>W(34,'gizli'))g+=card('GİZLİ YOL İŞARETİ!',640,110,46,t,W(34,'gizli'))}
 else{const d=ph(t,W(35,'Kırmızı bir'),W(35,'koyu'));g+=`<rect width="640" height="720" fill="#cfeeff"/><rect x="640" width="640" height="720" fill="#2a1a4a"/><line x1="640" y1="0" x2="640" y2="720" stroke="${K}" stroke-width="6"/>`;
  g+=flower(320,400,2.1,t,'#e8333f',{st:0});g+=flower(960,400,2.1,t,lc('#e8333f','#3a2e2e',d),{st:0,cc:lc('#ffd23f','#5a5040',d)});g+=card('SEN',320,640,40,t,ST[35]+.2)+card('ARI',960,640,40,t,ST[35]+.2);
  g+=card('KIRMIZI = KOYU',640,110,48,t,W(35,'koyu'))}
 return g}
function sNectar(t){let g='';
 if(t<ST[37]){g+=warm(t);g+=flower(560,470,2.4,t,'#ff7eb6',{st:0});const tg=ph(t,W(36,'hortumunla'),W(36,'hortumunla')+.6)*1.5;g+=bee(720,320,1.3,t,{flip:1,still:1,tongue:tg});
  if(tg>1)for(let i=0;i<3;i++){const q=((t*1.3+i/3)%1);g+=`<circle cx="${lerp(540,690,q)}" cy="${lerp(440,350,q)}" r="9" fill="#ffc533" stroke="${K}" stroke-width="2"/>`}
  g+=card('HORTUM',1060,520,40,t,W(36,'hortumunla'));g+=card('NEKTAR',640,110,52,t,W(36,'nektarı'))}
 else{g+=warm(t);g+=bee(640,400,2.2,t,{fly:0,crop:ph(t,W(37,'bal midesi'),E(37)+.3)});g+=ring(640+(-58+84*.4)*2.2,400+6*2.2,t,W(37,'bal midesi'),'#e04f5f',80);g+=card('BAL MİDESİ',640,110,52,t,W(37,'bal midesi'))}
 return g}
function sPollen(t){let g='';
 if(t<ST[39]){g+=warm(t);g+=flower(640,560,2.4,t,'#b57bff',{st:0});g+=bee(640,390,1.4,t,{fly:0,still:1,dust:ph(t,W(38,'polen'),E(38))});g+=card('POLEN TOZU',640,110,50,t,W(38,'polen'))}
 else{g+=warm(t);const p=ph(t,W(39,'polen sepetlerine'),W(39,'polen sepetlerine')+1);g+=bee(640,360,2.2,t,{fly:0,dust:1,pollen:.4+p});g+=ring(640-6*2.2,360+56*2.2,t,W(39,'polen sepetlerine')+.3,'#e04f5f',80);
  g+=card('TARA, TOPLA!',640,110,50,t,W(39,'tarayıp'),{until:W(39,'polen sepetlerine')-.2});if(t>W(39,'polen sepetlerine'))g+=card('POLEN SEPETİ',640,110,50,t,W(39,'polen sepetlerine'))}
 return g}
function sPoll(t){let g='';
 if(t<ST[41]){const tb=W(40,'Böylece');g+=meadow(t,{fl:0});g+=flower(300,470,1.5,t,'#ff7eb6',{st:180});const fp=ph(t,tb,tb+.6);
  g+=`<g opacity="${1-fp}">${flower(980,470,1.5,t,'#ff7eb6',{st:180})}</g>`;if(fp>0)g+=`<g opacity="${fp}">${flower(980,470,1.5,t,'#6cbf4a',{st:180,n:0,cc:'#6cbf4a'})}</g>`+apple(980,470,1.4*pop(t,tb+.2,.5));
  const p=ph(t,ST[40]+.2,tb-.3);const bx=lerp(300,980,p),by=380-Math.sin(p*Math.PI)*160;g+=bee(bx,by-60*(1-Math.sin(p*Math.PI)),.8,t,{dust:1});
  for(let i=0;i<8;i++){const q=p-i*.04;if(q>0&&q<1)g+=`<circle cx="${lerp(300,980,q)}" cy="${380-Math.sin(q*Math.PI)*160}" r="7" fill="#ffe14d" stroke="${K}" stroke-width="2" opacity="${1-i/8}"/>`}
  g+=card('POLEN TAŞI',640,110,50,t,ST[40]+.3,{until:tb-.2});if(t>tb)g+=card('TOHUM VE MEYVE!',640,110,50,t,tb)}
 else if(t<ST[42]){g+=rays('#ffe9a0','#ffdd70',t);g+=apple(230,330,1.4*pop(t,W(41,'Elma'),.4))+strawberry(500,330,1.3*pop(t,W(41,'çilek'),.4))+cherry(780,320,1.3*pop(t,W(41,'kiraz'),.4))+almond(1050,330,1.3*pop(t,W(41,'badem'),.4));
  g+=bee(640,560,.7,t,{});g+=card('TOZLAYICILAR SAYESİNDE',640,110,44,t,W(41,'Yediğimiz'))}
 else{g+=meadow(t,{fl:16});const P=[[120,600],[350,645],[580,690],[820,600],[1050,645],[1260,690]];const u=(t-ST[42])*1.3;const k=Math.floor(u)%P.length,f=u%1;const A=P[k],Bp=P[(k+1)%P.length];
  g+=bee(lerp(A[0],Bp[0],ph(f,0,1)),lerp(A[1],Bp[1],ph(f,0,1))-90-Math.sin(f*Math.PI)*70,.6,t,{flip:Bp[0]<A[0]});const n=lerp(0,100,ph(t,ST[42]+.2,E(42)));g+=big(num(n)+(n>99?'+':''),640,260,120,t,ST[42]+.2,'#fff');g+=card('TEK YOLCULUKTA ÇİÇEK',640,110,44,t,ST[42]+.2)}
 return g}
const R8=[[640,280],[900,240],[900,560],[640,520]],L8=[[640,280],[380,240],[380,560],[640,520]];
function dancePos(u){const k=Math.floor(u)%4,f=u%1;if(k===0||k===2){return {x:640,y:lerp(520,280,f),r:-90,wig:1}}const P=k===1?R8:L8;const p=bez(P,f),q=bez(P,Math.min(1,f+.01));const pp=f>=.99?bez(P,.98):p;const qq=f>=.99?bez(P,.99):q;return {x:p[0],y:p[1],r:Math.atan2(qq[1]-pp[1],qq[0]-pp[0])*180/Math.PI,wig:0}}
function sDance(t){let g='';
 if(t<ST[44]){g+=meadow(t,{fl:20});g+=bee(640,320,1.3,t,{});g+=qmark(860,220,.8,t,W(43,'Peki'));g+=card('HARİKA TARLA!',640,110,50,t,ST[43]+.2,{until:W(43,'Peki')-.2});if(t>W(43,'Peki'))g+=card('NASIL ANLATSAM?',640,110,50,t,W(43,'Peki'))}
 else if(t<ST[45]){g+=comb(t,{});[[380,250,0],[900,260,1],[360,560,0],[920,560,1]].forEach(([x,y,f],i)=>g+=bee(x,y,.6,t,{fly:0,flip:f,ph:i}));const d=dancePos((t-ST[44])*1.2);g+=bee(d.x,d.y,.8,t,{fly:0,rot:d.r,wig:d.wig});
  g+=card('SALLANMA DANSI!',640,110,50,t,W(44,'sallanma'))}
 else if(t<ST[46]){g+=comb(t,{dim:.45});const dp=ph(t,ST[45],ST[45]+1.6);g+=`<path d="M640,520 L640,280 C900,240 900,560 640,520 C380,560 380,240 640,280" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="1700" stroke-dashoffset="${1700*(1-dp)}" stroke-linecap="round"/>`;
  if(t>W(45,'sallaya'))g+=`<g transform="rotate(-90 640 400)">${zig(520,760,400,14)}</g>`;const d=dancePos((t-ST[45])*1.1);g+=bee(d.x,d.y,.65,t,{fly:0,rot:d.r,wig:d.wig});
  g+=card('8 ÇİZ!',640,110,52,t,W(45,'Sekiz'),{until:W(45,'sallaya')-.2});if(t>W(45,'sallaya'))g+=card('ORTADA SALLA SALLA!',640,110,46,t,W(45,'sallaya'))}
 else if(t<ST[47]){const an=40*Math.PI/180;g+=`<g transform="translate(640,0)">${comb(t,{x0:0,x1:700,y0:0,y1:760,r:50})}</g>`;g+=`<rect width="640" height="720" fill="#bfe6ff"/><rect y="520" width="640" height="200" fill="#7cc35a" stroke="${K}" stroke-width="4"/>`+sun(320,110,40,t)+hiveBox(320,600,.35);
  const fx=320+Math.sin(an)*360,fy=520-Math.cos(an)*360;g+=flower(fx,fy+30,.5,t,'#ff7eb6',{st:0})+flower(fx+40,fy+60,.45,t,'#b57bff',{st:0});
  g+=`<line x1="320" y1="500" x2="320" y2="170" stroke="#fff" stroke-width="6" stroke-dasharray="14 10"/><line x1="320" y1="500" x2="${fx}" y2="${fy+40}" stroke="#e04f5f" stroke-width="7" stroke-dasharray="14 10"/><path d="M320,400 A100,100 0 0 1 ${320+Math.sin(an)*100},${500-Math.cos(an)*100}" fill="none" stroke="${K}" stroke-width="5"/>`;
  g+=`<line x1="640" y1="0" x2="640" y2="720" stroke="${K}" stroke-width="6"/>`;
  g+=`<line x1="960" y1="560" x2="960" y2="220" stroke="#fff" stroke-width="6" stroke-dasharray="14 10"/><path d="M960,200 l-16,30 l32,0Z" fill="#fff"/><g transform="rotate(${40-90} 960 560)">${zig(960,1260,560,12)}</g>`;
  const u=ph(((t-ST[46])*.5)%1,0,1);g+=bee(960+Math.sin(an)*300*u,560-Math.cos(an)*300*u,.5,t,{fly:0,rot:-50,wig:1});g+=card('YUKARI = GÜNEŞ',1080,660,34,t,ST[46]+.4);
  g+=card('DANS YÖNÜ = ÇİÇEK YÖNÜ',640,110,42,t,W(46,'güneşe'))}
 else if(t<ST[48]){g+=warm(t);g+=hiveBox(140,330,.3)+zig(220,340,270,14)+flower(440,280,.6,t,'#ff7eb6',{st:0});g+=hiveBox(140,620,.3)+zig(220,760,560,14)+flower(1100,570,.6,t,'#b57bff',{st:0});
  g+=card('KISA DANS = YAKIN',900,270,40,t,ST[47]+.2);g+=card('UZUN DANS = UZAK',640,660,40,t,W(47,'uzakta'))}
 else{g+=warm(t);g+=scientist(420,690,1.7);g+=bee(620,260,.6,t,{});g+=medal(900,380,1.3,pop(t,W(48,'Nobel'),.5));g+=card('KARL VON FRISCH',420,110,44,t,W(48,'Karl'));g+=card('NOBEL ÖDÜLÜ',900,600,42,t,W(48,'Nobel'))}
 return g}
function sHoney(t){let g='';
 if(t<ST[50]){g+=comb(t,{dim:.35});g+=bee(470,400,1.3,t,{fly:0});g+=bee(810,400,1.3,t,{fly:0,flip:1});const q=Math.sin((t-ST[49])*3)*.5+.5;g+=`<circle cx="${lerp(600,680,q)}" cy="420" r="16" fill="#ffc533" stroke="${K}" stroke-width="3"/>`;
  g+=card('AĞIZDAN AĞIZA',640,110,50,t,W(49,'ağızdan'))}
 else if(t<ST[51]){g+=comb(t,{cell:(i,j)=>({f:'#f6c445',in:'#ffe27a',op:.9})});[[360,200],[640,170],[920,200]].forEach(([x,y],i)=>g+=bee(x,y,.7,t,{still:1,ph:i}));
  if(t>W(50,'İçindeki'))for(let i=0;i<8;i++){const q=((t*.6+i/8)%1);g+=`<path d="M${160+i*140},${640-q*260} q14,-20 0,-40 q-14,-20 0,-40" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="${.9*(1-q)}"/>`}
  g+=card('KANATLA YELLE!',640,110,48,t,W(50,'yelliyor'),{until:W(50,'İçindeki')-.2});if(t>W(50,'İçindeki'))g+=card('SU BUHARLAŞIYOR',640,110,48,t,W(50,'İçindeki'))}
 else if(t<ST[52]){const d=ph(t,ST[51],W(51,'bala')),c=ph(t,W(51,'kapatıyorlar')-.4,E(51)+.2);g+=comb(t,{cell:(i,j,x,y)=>({f:lc('#f6c445','#e8920c',d),in:lc('#ffe27a','#c8700a',d),op:.9,s:(x+200)/1700<c?`<path d="${hexD(48)}" fill="${WAX}" stroke="#c9a24a" stroke-width="4"/>`:''})});
  g+=big('BAL!',640,360,140,t,W(51,'bala'),'#ffc533')}
 else if(t<ST[53]){g+=warm(t);g+=spoon(560,420,2.1,ph(t,W(52,'çay kaşığının'),W(52,'çay kaşığının')+1));g+=bee(1050,220,.7,t,{});g+=card('ÇAY KAŞIĞININ 1/12’Sİ',640,110,44,t,W(52,'çay kaşığının'))}
 else{const f=ph(t,ST[53],E(53)+.2);g+=comb(t,{cell:(i,j)=>hsh(i,j)<f*10?{f:'#e8920c',in:'#c8700a',op:.9}:null});WB.slice(0,8).forEach(([x,y,s],i)=>g+=bee(x,y,s,t,{flip:i%2,ph:i}));g+=card('BİRLİKTE BAL DOLU KOVAN!',640,110,44,t,W(53,'binlerce'))}
 return g}
function sLife(t){let g='';
 if(t<ST[55]){g+=meadow(t,{fl:12});g+=bee(560,330,1.3,t,{});g+=clock(1040,270,1,t,ST[54]+.3);g+=card('YAKLAŞIK 2 AY',1040,420,40,t,W(54,'iki ay'));g+=card('YAZ ARISININ ÖMRÜ',640,110,44,t,ST[54]+.2)}
 else{g+=meadow(t,{fl:14});g+=flower(640,520,1.7,t,'#ff9d1e',{st:0});g+=bee(640,400,1.2,t,{fly:0,worn:1});g+=card('2 AYLIK',1080,130,46,t,W(55,'İki aylık'));g+=card('BİNLERCE ÇİÇEK!',640,110,48,t,W(55,'binlerce'))}
 return g}
function snow(t,n=50){let g='';for(let i=0;i<n;i++){const x=((i*157+t*30*(1+i%3*.3))%1400)-60,y=((i*89+t*50*(1+i%4*.2))%800)-40;g+=`<circle cx="${x}" cy="${y}" r="${2+i%3*1.5}" fill="#fff"/>`}return g}
function sWinter(t){let g='';
 if(t<ST[57]){g+=`<rect width="1280" height="720" fill="#cfe0ee"/><path d="M0,560 Q640,520 1280,560 L1280,720 L0,720Z" fill="#fff" stroke="${K}" stroke-width="5"/>`+hiveBox(280,640,.9)+`<path d="M140,-0 Q280,-30 420,0" transform="translate(0,329)" fill="#fff" stroke="${K}" stroke-width="4"/>`;
  const cp=pop(t,W(56,'top gibi')-.3,.6);if(cp>0)g+=`<g transform="translate(860,380) scale(${cp})"><defs><clipPath id="wc"><circle r="270"/></clipPath></defs><g clip-path="url(#wc)"><g transform="translate(-640,-360)">${comb(t,{dim:.45})}</g>${cluster(0,0,1,t)}</g><circle r="270" fill="none" stroke="${K}" stroke-width="8"/></g>`;
  g+=snow(t);g+=card('KIŞ GELDİ',640,110,50,t,ST[56]+.2,{until:W(56,'top gibi')-.2});if(t>W(56,'top gibi'))g+=card('ARI TOPU!',860,90,50,t,W(56,'top gibi'))}
 else{g+=comb(t,{dim:.45});g+=cluster(640,400,1.5,t);for(let i=0;i<6;i++){const q=((t*.7+i/6)%1);const a=i*Math.PI/3;g+=`<path d="M${640+Math.cos(a)*(330+q*60)},${400+Math.sin(a)*(330+q*60)} q10,-14 0,-28 q-10,-14 0,-28" stroke="#ff9d1e" stroke-width="6" fill="none" opacity="${1-q}"/>`}
  g+=card('TİTRE, ISIT!',640,110,50,t,W(57,'titreterek'),{until:W(57,'Kışın')-.2});if(t>W(57,'Kışın'))g+=card('KIŞ ARILARI: AYLARCA!',640,110,46,t,W(57,'Kışın'))}
 return g}
const REC=[[sLarva,()=>W(8,'bin kat')+.6,59,'Kurtçuktan'],[sWax,()=>W(21,'yeni petek')+.8,59,'inşaatçı'],[sGuard,()=>W(27,'koku')+.7,59,'nöbetçi'],[sDance,()=>W(45,'sallaya')+.6,60,'Dans'],[sPoll,()=>W(40,'Böylece')+1,60,'tozladın'],[sHoney,()=>W(51,'bala')+.8,60,'bal yaptın']];
function sRecap(t){let g=bgFlat('#ffe9a0','#ffdd70',t);const sc=t<ST[60]-.3?59:60;
 if(t>ST[59]-.3)REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const ww=380,hh=ww*9/16,x=(1280-arr.length*410)/2+i*410+15,y=230;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[58]);return g}
function sDanger(t){const a=ST[61];const dr=ph(t,W(61,'azalan'),W(61,'azalan')+1.2);let g=meadow(t,{dry:dr,fl:12});
 g+=spray(200,560,1,pop(t,W(61,'ilaçlar'),.4),t);g+=bee(700,320,1.3,t,{mite:pop(t,W(61,'varroa'),.4)});g+=ring(700+18*1.3,290,t,W(61,'varroa')+.3,'#e04f5f',60);
 g+=card('ARILAR ZOR DURUMDA',640,110,46,t,a+.2,{until:W(61,'varroa')-.2,bg:'#ffb3b3'});if(t>W(61,'varroa'))g+=card('VARROA AKARI',640,110,48,t,W(61,'varroa'),{bg:'#ffb3b3'});return g}
function sHelp(t){let g='';
 if(t<ST[63]){g+=`<rect width="1280" height="720" fill="#f6e3c8"/><rect x="560" y="80" width="300" height="320" fill="#bfe6ff" stroke="${K}" stroke-width="6"/><line x1="710" y1="80" x2="710" y2="400" stroke="${K}" stroke-width="5"/><rect y="600" width="1280" height="120" fill="#c9a27a" stroke="${K}" stroke-width="5"/>`;
  for(let i=0;i<20;i++)g+=`<rect x="${i*66}" y="540" width="12" height="60" fill="#8a6a4a"/>`;g+=`<rect y="530" width="1280" height="16" fill="#8a6a4a" stroke="${K}" stroke-width="3"/>`;
  const gr=ph(t,W(62,'çiçek ek'),W(62,'çiçek ek')+1.4);[[480,'#ff7eb6'],[760,'#b57bff'],[1040,'#ff9d1e']].forEach(([x,c],i)=>g+=pot(x,640,1,ph(gr,i*.2,i*.2+.8),t,c));g+=person(220,700,1.5,'#6cbf4a');
  if(t>W(62,'izle'))[[600,300],[900,260]].forEach(([x,y],i)=>{const p=pop(t,W(62,'izle')+i*.3,.4);if(p>0)g+=`<g transform="translate(${x},${y}) scale(${p})">${bee(Math.sin(t*1.5+i)*40,0,.6,t,{ph:i})}</g>`});
  g+=card('ÇİÇEK EK!',640,110,52,t,W(62,'çiçek ek'),{until:W(62,'korkutmadan')-.2});if(t>W(62,'korkutmadan'))g+=card('KORKUTMADAN İZLE',640,110,46,t,W(62,'korkutmadan'))}
 else{g+=warm(t);g+=sun(1100,140,50,t);g+=dish(600,520,1.6,t);const p=ph(t,W(63,'Arılar'),W(63,'konup'));g+=bee(lerp(1000,640,p),lerp(220,440-68*.7,p),.7,t,{flip:1,fly:p<1?1:0,tongue:p>=1?.5:0});
  g+=card('TAŞLI SU KABI',640,110,50,t,W(63,'taş'))}
 return g}
function sFinal(t){let g=rays('#ffe9a0','#ffdd70',t);for(let i=0;i<9;i++)g+=flower(80+i*140,660+(i%2)*20,.55,t,FC[i%5],{st:0});g+=bee(640,360,1.7,t,{});
 g+=spark(330,250,1,t,ST[64]+.3)+spark(960,240,.9,t,ST[64]+.6)+heart(1000,450,.9,t,W(64,'kahraman'));
 if(t<ST[65]-.3)g+=card('ÇALIŞKAN BİR KAHRAMAN!',640,110,46,t,W(64,'kahraman'));else g+=card('SEN BİR BAL ARISISIN!',640,110,52,t,W(65,'Çünkü'),{bg:'#ffd34d'});return g}
function kartResmi(){const t=3;return `${meadow(t,{hive:[1080,620,.6],fl:10})}${flower(420,560,1.6,t,'#ff7eb6',{st:0})}${bee(640,360,1.6,t,{})}${big('SEN BİR BAL ARISISIN!',640,140,76,t,0,'#ffd34d')}`}

// ================= kurgu =================
const SH=[[0,sIntro],[B(2),sEgg,'zoom'],[B(5),sLarva,'fade'],[B(9),sPupa,'fade'],[B(13),sColony,'iris'],[B(16),sClean,'push'],[B(17),sNurse,'fade'],[B(20),sWax,'push'],[B(23),sFan,'fade'],
 [B(25),sGuard,'push'],[B(30),sFirst,'iris'],[B(33),sEyes,'zoom'],[B(36),sNectar,'fade'],[B(38),sPollen,'push'],[B(40),sPoll,'fade'],[B(43),sDance,'fade'],[B(49),sHoney,'push'],
 [B(54),sLife,'fade'],[B(56),sWinter,'iris'],[B(58),sRecap,'iris'],[B(61),sDanger,'fade'],[B(62),sHelp,'push'],[B(64),sFinal,'fade']];
