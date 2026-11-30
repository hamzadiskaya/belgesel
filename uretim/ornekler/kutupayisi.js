// ================= kutup ayısı (Ursus maritimus) =================
const at=t=>{let i=1;while(i<DUR.length&&t>=ST[i+1]-.3)i++;return i};
const PF='#f7f3e6',PD='#d9d2bc',PN='#1d1d22',SEA='#3f86c4',SEAD='#2a6aa3',ICE='#f4f9fd',ICED='#cfe3f2';
// ayı: orijin ayak altı ortası, baş sağda. o: cub, walk, ws, lie, crouch, swim, rear, closed, open, flip, op, ph, pawHl, noseHl, collar, crown, thin, col
function bear(x,y,s,t,o={}){const cub=o.cub;const C=o.col||PF,dk=lc(C,'#8a8370',.28);const p0=o.ph||0;
 const w=o.walk?Math.sin(t*(o.ws||5)+p0):0,sw=o.swim?Math.sin(t*4.5+p0):0;
 const L=cub?92:150,th=o.thin?.82:1;const by=o.lie?74:(o.crouch?40:0);const cy=(cub?-108:-172)+by;const LL=-(cy+14);const br=Math.sin(t*2.4+p0)*2;
 const lw=cub?34:52;
 const leg=(lx,ang,far)=>{if(o.lie||o.crouch)return '';const c=far?dk:C;const ll=o.swim?LL*.8:LL;const ra=o.rear?(lx<0?55:-25):0;return `<g transform="translate(${lx},${cy+18}) rotate(${(ang+ra).toFixed(1)})"><rect x="${-lw/2}" y="-20" width="${lw}" height="${ll+18}" rx="${lw/2-2}" fill="${c}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="${lw*.22}" cy="${ll-4}" rx="${lw*.66}" ry="${lw*.3}" fill="${c}" stroke="${K}" stroke-width="4"/>${(o.pawHl&&!far&&lx>0)?`<circle cx="${lw*.22}" cy="${ll-4}" r="${lw*1.1}" fill="none" stroke="#ffd34d" stroke-width="7"/>`:''}</g>`};
 let fA,hA,fA2,hA2;if(o.swim){fA=-40+sw*45;fA2=-40-sw*45;hA=50+sw*15;hA2=50-sw*15}else{fA=w*22;hA=-w*22;fA2=-w*22;hA2=w*22}
 let g='';
 g+=leg(-L+40,hA2,1)+leg(L-40,fA2,1);
 // gövde
 const H=(cub?62:82)*th;
 const body=`M${-L},${cy+26} C${-L-18},${cy-H*.7} ${-L*.4},${cy-H+br} ${L*.1},${cy-H*.9+br} C${L*.6},${cy-H*.84} ${L+8},${cy-H*.5} ${L+16},${cy-4} C${L+18},${cy+H*.6} ${L*.4},${cy+H*.78} 0,${cy+H*.76} C${-L*.5},${cy+H*.78} ${-L-2},${cy+H*.7} ${-L},${cy+26}Z`;
 g+=`<circle cx="${-L-8}" cy="${cy-14}" r="${cub?10:14}" fill="${C}" stroke="${K}" stroke-width="4"/>`;
 g+=`<path d="${body}" fill="${C}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 g+=`<path d="M${-L*.7},${cy+H*.55} Q0,${cy+H*.8} ${L*.7},${cy+H*.5}" fill="none" stroke="${PD}" stroke-width="${cub?8:12}" stroke-linecap="round" opacity=".8"/>`;
 g+=`<path d="M${-L*.5},${cy-H*.62} q20,-8 40,-2 M${L*.05},${cy-H*.7} q20,-6 40,0" fill="none" stroke="${PD}" stroke-width="4" stroke-linecap="round"/>`;
 // yatarken ön patiler
 if(o.lie||o.crouch)g+=`<ellipse cx="${L*.2}" cy="${-14}" rx="${cub?40:62}" ry="${cub?14:20}" fill="${dk}" stroke="${K}" stroke-width="4"/><ellipse cx="${L+(cub?30:50)}" cy="${-14}" rx="${cub?42:64}" ry="${cub?15:21}" fill="${C}" stroke="${K}" stroke-width="4"/><ellipse cx="${-L*.6}" cy="${-14}" rx="${cub?36:56}" ry="${cub?13:18}" fill="${C}" stroke="${K}" stroke-width="4"/>`;
 g+=leg(-L+66,hA,0)+leg(L-14,fA,0);
 // boyun + baş
 const hs=cub?.78:1;const low=o.walk?14:0;const hx=L+(cub?50:78),hy=cy-(o.swim?36:(o.lie?30:(o.crouch?8:30)))+low;
 g+=`<path d="M${L-46},${cy-H*.62} L${hx-28*hs},${hy-34*hs} L${hx-10*hs},${hy+36*hs} L${L+6},${cy+H*.3}Z" fill="${C}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
 if(o.collar)g+=`<path d="M${L+4},${cy-H*.62} L${L+30},${cy+H*.3}" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M${L+4},${cy-H*.62} L${L+30},${cy+H*.3}" stroke="#e8743b" stroke-width="16" stroke-linecap="round"/><rect x="${L+10}" y="${cy-4}" width="30" height="34" rx="6" fill="#55606e" stroke="${K}" stroke-width="4"/>`;
 let h=`<circle cx="-26" cy="-34" r="15" fill="${C}" stroke="${K}" stroke-width="4"/><circle cx="-26" cy="-34" r="6" fill="${PD}"/>`;
 h+=`<ellipse cx="0" cy="0" rx="54" ry="42" fill="${C}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="46" cy="12" rx="38" ry="25" fill="${C}" stroke="${K}" stroke-width="4"/><path d="M20,-4 Q40,6 46,-10" fill="${C}" stroke="none"/>`;
 h+=`<ellipse cx="80" cy="4" rx="12" ry="10" fill="${PN}" stroke="${K}" stroke-width="3"/><circle cx="76" cy="0" r="3" fill="#fff" opacity=".7"/>`;
 if(o.noseHl)h+=`<circle cx="80" cy="4" r="26" fill="none" stroke="#ffd34d" stroke-width="6"/>`;
 if(o.closed)h+=`<path d="M4,-12 q9,7 18,0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 else{const bl=((t*.37+p0)%3.3)<.09?.15:1;h+=`<ellipse cx="14" cy="-12" rx="7" ry="${8*bl}" fill="${PN}"/><circle cx="16" cy="-15" r="${2.4*bl}" fill="#fff"/>`}
 if(o.open)h+=`<path d="M48,24 Q66,${40+Math.abs(Math.sin(t*6))*8} 86,20" fill="#7a1f2a" stroke="${K}" stroke-width="4"/>`;
 else h+=`<path d="M58,28 q12,6 24,-4" fill="none" stroke="${K}" stroke-width="3.5" stroke-linecap="round"/>`;
 if(o.crown)h+=`<g transform="translate(-6,-50) rotate(-8)"><path d="M-36,0 L-36,-40 L-18,-18 L0,-46 L18,-18 L36,-40 L36,0Z" fill="#ffd34d" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="0" cy="-12" r="6" fill="#e04f5f" stroke="${K}" stroke-width="2"/></g>`;
 g+=`<g transform="translate(${hx},${hy}) scale(${hs}) rotate(${o.rear?48:0})">${h}</g>`;
 const bob=o.walk?-Math.abs(w)*4:(o.swim?Math.sin(t*2+p0)*4:0);
 let tr=`translate(${x},${(y+bob*s).toFixed(1)}) scale(${o.flip?-s:s},${s})`;
 if(o.rear)tr+=` rotate(${-58+Math.sin(t*3+p0)*4},${-L+40},0)`;
 if(o.roll)tr+=` translate(0,${cy}) rotate(${o.roll}) translate(0,${-cy})`;
 return `<g transform="${tr}"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
const bcub=(x,y,s,t,o={})=>bear(x,y,s,t,Object.assign({cub:1},o));
// önden yüz
function bface(x,y,s,t,o={}){let g='';const C=PF;
 g+=`<circle cx="-120" cy="-110" r="46" fill="${C}" stroke="${K}" stroke-width="7"/><circle cx="120" cy="-110" r="46" fill="${C}" stroke="${K}" stroke-width="7"/><circle cx="-120" cy="-110" r="20" fill="${PD}"/><circle cx="120" cy="-110" r="20" fill="${PD}"/>`;
 g+=`<ellipse cx="0" cy="0" rx="180" ry="160" fill="${C}" stroke="${K}" stroke-width="8"/><ellipse cx="0" cy="70" rx="100" ry="76" fill="#fffdf6" stroke="${K}" stroke-width="6"/>`;
 const bl=Math.sin(t*2)>.96;[-1,1].forEach(sg=>{g+=bl||o.closed?`<path d="M${sg*66-18},-30 q18,12 36,0" stroke="${K}" stroke-width="7" fill="none"/>`:`<ellipse cx="${sg*66}" cy="-30" rx="15" ry="18" fill="${PN}"/><circle cx="${sg*66-5}" cy="-36" r="5" fill="#fff"/>`});
 const sn=o.sniff?1+.08*Math.sin(t*14):1;
 g+=`<g transform="translate(0,40) scale(${sn})"><path d="M-46,-14 Q0,-34 46,-14 Q50,20 0,30 Q-50,20 -46,-14Z" fill="${PN}" stroke="${K}" stroke-width="5"/>`;
 if(o.shut)g+=`<path d="M-30,4 h18 M12,4 h18" stroke="#888" stroke-width="5" stroke-linecap="round"/>`;else g+=`<ellipse cx="-20" cy="4" rx="9" ry="7" fill="#555"/><ellipse cx="20" cy="4" rx="9" ry="7" fill="#555"/>`;
 g+=`</g><path d="M0,70 V96 M0,96 Q-24,118 -46,104 M0,96 Q24,118 46,104" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
// fok
function seal(x,y,s,t,o={}){const C='#8b929c',dk='#6b727c';const wv=Math.sin(t*3+(o.ph||0))*4;let g='';
 if(o.head){g+=`<ellipse cx="0" cy="0" rx="40" ry="34" fill="${C}" stroke="${K}" stroke-width="5"/><ellipse cx="26" cy="8" rx="20" ry="15" fill="#a8aeb6" stroke="${K}" stroke-width="3"/><circle cx="8" cy="-8" r="8" fill="${PN}"/><circle cx="6" cy="-11" r="2.5" fill="#fff"/><circle cx="40" cy="4" r="5" fill="${PN}"/><path d="M34,14 l24,-2 M34,18 l22,6" stroke="${K}" stroke-width="2"/>`}
 else{g+=`<path d="M-110,${-10+wv} L-150,${-30+wv} L-146,${10+wv}Z" fill="${dk}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
  g+=`<path d="M-120,-4 C-100,-50 20,-62 70,-40 C100,-28 110,0 100,14 C60,30 -60,26 -120,-4Z" fill="${C}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  if(o.fat)g+=`<path d="M-104,-10 C-80,-46 20,-54 66,-34 C90,-24 98,-4 92,8 C56,22 -56,18 -104,-10Z" fill="none" stroke="#ffd34d" stroke-width="12" opacity=".9"/>`;
  for(let i=0;i<7;i++)g+=`<circle cx="${-80+i*24}" cy="${-24+(i%2)*14}" r="5" fill="${dk}"/>`;
  g+=`<path d="M10,14 q10,18 30,16" fill="${dk}" stroke="${K}" stroke-width="4"/><circle cx="78" cy="-24" r="7" fill="${PN}"/><circle cx="76" cy="-26" r="2.2" fill="#fff"/><circle cx="104" cy="-10" r="5" fill="${PN}"/><path d="M96,-2 l20,2 M96,2 l18,8" stroke="${K}" stroke-width="2"/>`}
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
function fox(x,y,s,t,o={}){const w=o.walk?Math.sin(t*9):0;const C='#f2f2f0';let g='';
 g+=`<path d="M-50,-50 Q-100,-70 -110,-30 Q-90,-40 -60,-36Z" fill="${C}" stroke="${K}" stroke-width="4"/>`;
 [-34,30].forEach((lx,i)=>g+=`<g transform="translate(${lx},-36) rotate(${(i?w:-w)*20})"><rect x="-6" y="0" width="12" height="38" rx="6" fill="${C}" stroke="${K}" stroke-width="3.5"/></g>`);
 g+=`<ellipse cx="0" cy="-50" rx="56" ry="24" fill="${C}" stroke="${K}" stroke-width="4"/><path d="M40,-60 L54,-96 L66,-70 L80,-96 L86,-62 Q110,-50 104,-40 Q80,-30 50,-40Z" fill="${C}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="74" cy="-58" r="4" fill="${PN}"/><circle cx="106" cy="-44" r="4.5" fill="${PN}"/>`;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})">${g}</g>`}
function gull(x,y,s,t,ph0=0){const f=Math.sin(t*8+ph0)*16;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-50,${-f} Q-24,-10 0,0 Q24,-10 50,${-f}" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M-50,${-f} Q-24,-10 0,0 Q24,-10 50,${-f}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><ellipse cx="0" cy="4" rx="16" ry="9" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M14,2 l12,2 l-12,4Z" fill="#ffb02e" stroke="${K}" stroke-width="2"/></g>`}
function person(x,y,s,c='#5aa5c9',o={}){return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="${o.hair||'#5a3a22'}"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
// ---------- arka planlar ----------
function snowfall(t,n=40,sp=1){let g='';for(let i=0;i<n;i++){const x=((i*157)+Math.sin(t+i)*30+t*30*sp)%1300-10,y=((i*91)+t*70*sp)%760-20;g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${3+i%3*2}" fill="#fff" opacity=".85"/>`}return g}
function aurora(t){let g='';for(let k=0;k<3;k++){let d=`M-50,${150+k*30}`;for(let x=0;x<=1350;x+=90)d+=` L${x},${(150+k*30+Math.sin(x*.006+t*.8+k)*40).toFixed(1)}`;g+=`<path d="${d}" fill="none" stroke="${['#5ef0a0','#4fd6d0','#9a8cff'][k]}" stroke-width="${36-k*8}" opacity=".35" stroke-linecap="round"/>`}return g}
function arctic(t,o={}){const night=o.night,dawn=o.dawn;let sky=night?'#1a2550':(dawn?'#ffd9c2':'#bfe6fb');
 let g=`<rect width="1280" height="720" fill="${sky}"/>`;
 if(night){g+=stars(t,40)+moon(1080,110,44);if(o.aurora!==0)g+=aurora(t)}else g+=`<circle cx="${dawn?260:1070}" cy="${dawn?380:120}" r="${dawn?70:54}" fill="${dawn?'#ffb38a':'#fff6c0'}" stroke="${K}" stroke-width="4"/>`;
 const hc=night?'#8fa3c8':'#e2eef8';
 g+=`<path d="M0,430 L80,360 L150,410 L260,330 L360,420 L900,425 L980,350 L1060,400 L1150,320 L1280,410 V470 H0Z" fill="${hc}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
 if(o.sea){g+=`<rect y="440" width="1280" height="280" fill="${night?'#24507e':SEA}"/>`;for(let i=0;i<6;i++){const y=470+i*40;g+=`<path d="M${(i*170+t*20)%1400-120},${y} q20,-8 40,0 t40,0" fill="none" stroke="#bfe0f5" stroke-width="4" opacity=".6"/>`}
  (o.floes||[[200,520,1],[1060,600,.8]]).forEach(f=>g+=floe(f[0],f[1],f[2],night));}
 else{const sc=night?'#c7d2ea':ICE,sd=night?'#9fb0d4':ICED;g+=`<path d="M0,450 C300,436 700,460 1280,444 V720 H0Z" fill="${sc}" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<9;i++)g+=`<path d="M${(i*151)%1280},${520+(i*67)%170} q40,-14 90,0" fill="none" stroke="${sd}" stroke-width="7" stroke-linecap="round"/>`}
 if(o.snow)g+=snowfall(t,o.snow===1?40:o.snow);
 return g}
function floe(x,y,s,night){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-160,0 L-140,-34 L120,-40 L170,-6 L150,14 L-140,16Z" fill="${night?'#c7d2ea':ICE}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-150,6 L160,0 L150,14 L-140,16Z" fill="${night?'#9fb0d4':ICED}"/></g>`}
// buz yüzeyi kesit: üst y=380 buz, altında deniz
function iceCut(t,o={}){let g=`<rect width="1280" height="720" fill="${o.night?'#1a2550':'#bfe6fb'}"/>`;if(o.night)g+=stars(t,30);
 g+=`<rect y="400" width="1280" height="320" fill="${SEAD}"/>`;for(let i=0;i<5;i++)g+=`<path d="M${i*300+((t*20)%300)-100},420 L${i*300+((t*20)%300)-40},720" stroke="#6fb0e0" stroke-width="30" opacity=".18"/>`;
 g+=`<path d="M0,340 C400,330 900,350 1280,336 V420 C900,430 500,416 0,428Z" fill="${ICE}" stroke="${K}" stroke-width="5"/>`;
 if(o.hole!=null)g+=`<rect x="${o.hole-40}" y="338" width="80" height="90" fill="${SEAD}"/><ellipse cx="${o.hole}" cy="340" rx="48" ry="14" fill="${SEAD}" stroke="${K}" stroke-width="4"/>`;
 return g}
function underwater(t){let g=`<rect width="1280" height="720" fill="#2f78b4"/><rect y="360" width="1280" height="360" fill="#25649a"/>`;
 for(let i=0;i<6;i++)g+=`<path d="M${i*240+((t*15)%240)},90 L${i*240+((t*15)%240)+120},720 L${i*240+((t*15)%240)+160},720 L${i*240+((t*15)%240)+30},90Z" fill="#7cc0ee" opacity=".12"/>`;
 g+=`<path d="M0,0 H1280 V70 L1180,96 L1060,72 L920,104 L780,80 L640,100 L480,76 L330,102 L180,80 L0,96Z" fill="${ICE}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 for(let i=0;i<10;i++){const q=((t*.4+i/10)%1);g+=`<circle cx="${(i*131)%1280}" cy="${700-q*600}" r="${4+i%3*3}" fill="none" stroke="#cfeaff" stroke-width="3" opacity="${(1-q).toFixed(2)}"/>`}
 return g}
function waterFront(t,y=560,c=SEA){let d=`M0,${y}`;for(let x=0;x<=1280;x+=40)d+=` L${x},${(y+Math.sin(x*.03+t*3)*8).toFixed(1)}`;d+=` V720 H0Z`;return `<path d="${d}" fill="${c}" opacity=".88" stroke="${K}" stroke-width="4"/>`}
function tundra(t){let g=`<rect width="1280" height="720" fill="#bfe6fb"/><circle cx="1080" cy="110" r="56" fill="#fff3a6" stroke="${K}" stroke-width="4"/>`;
 g+=`<rect y="380" width="1280" height="120" fill="${SEA}"/>`+floe(250,420,.5)+floe(900,410,.4);
 g+=`<path d="M0,480 C300,450 700,470 1280,455 V720 H0Z" fill="#9aa86a" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<10;i++)g+=`<ellipse cx="${(i*163)%1280}" cy="${540+(i*61)%160}" rx="${30+i%3*14}" ry="${16+i%2*6}" fill="#8a8a8a" stroke="${K}" stroke-width="4"/>`;
 for(let i=0;i<12;i++)g+=`<circle cx="${(i*109+40)%1280}" cy="${520+(i*47)%180}" r="7" fill="${['#ff8ac0','#fff36b','#c79bff'][i%3]}" stroke="${K}" stroke-width="2"/>`;
 return g}
// in kesiti
function den(t,o={}){let g=`<rect width="1280" height="720" fill="#1a2550"/>`+stars(t,30)+aurora(t);
 g+=`<path d="M0,560 C200,540 400,560 1280,550 V720 H0Z" fill="#c7d2ea" stroke="${K}" stroke-width="5"/>`;
 g+=`<path d="M120,600 C200,300 500,180 760,190 C1000,200 1150,380 1200,600Z" fill="#e8eef8" stroke="${K}" stroke-width="6"/>`;
 g+=`<ellipse cx="660" cy="470" rx="330" ry="150" fill="#ffe9c9" stroke="${K}" stroke-width="6"/><ellipse cx="660" cy="470" rx="290" ry="120" fill="#fff3dc" opacity=".7"/>`;
 g+=`<path d="M300,520 C260,540 220,560 200,600 L250,600 C270,580 300,560 340,546Z" fill="#ffe9c9" stroke="${K}" stroke-width="4"/>`;
 if(o.inner!==0)g+=bear(620,590,.62,t,{lie:1,closed:1})+(o.cubs?bcub(820,594,.36,t,{lie:1,closed:1})+bcub(880,598,.34,t,{lie:1,closed:1,ph:1}):'');
 g+=snowfall(t,45,1.6);
 return g}
// ---------- nesneler ----------
function thermo(x,y,s,p,c='#e04f5f'){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-22" y="-200" width="44" height="220" rx="22" fill="#fffdf6" stroke="${K}" stroke-width="6"/><circle cx="0" cy="40" r="44" fill="${c}" stroke="${K}" stroke-width="6"/><rect x="-10" y="${10-180*p}" width="20" height="${180*p+20}" rx="10" fill="${c}"/></g>`}
function pasta(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="-200" width="160" height="200" rx="12" fill="#3a7bd5" stroke="${K}" stroke-width="6"/><rect x="-60" y="-160" width="120" height="70" rx="10" fill="#fff6c0" stroke="${K}" stroke-width="4"/>${[...Array(6)].map((_,i)=>`<path d="M${-48+i*18},-150 l10,50" stroke="#e8b04a" stroke-width="6" stroke-linecap="round"/>`).join('')}<text y="-40" text-anchor="middle" font-size="40" fill="#fff" stroke="${K}" stroke-width="3" paint-order="stroke">500 g</text></g>`}
function plate(x,y,s,empty){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="140" ry="50" fill="#fffdf6" stroke="${K}" stroke-width="6"/><ellipse rx="90" ry="30" fill="none" stroke="#c9d6e0" stroke-width="5"/></g>`}
function bigPaw(x,y,s,t,o={}){let g=`<ellipse cx="0" cy="0" rx="170" ry="150" fill="${PF}" stroke="${K}" stroke-width="8"/>`;
 for(let i=0;i<26;i++){const a=i/26*Math.PI*2;g+=`<path d="M${Math.cos(a)*120},${Math.sin(a)*110} l${Math.cos(a)*26},${Math.sin(a)*26}" stroke="${PD}" stroke-width="7" stroke-linecap="round"/>`}
 g+=`<ellipse cx="0" cy="34" rx="86" ry="62" fill="${PN}" stroke="${K}" stroke-width="5"/>`;
 [[-104,-46],[-50,-86],[18,-94],[86,-62]].forEach(([px,py])=>{g+=`<path d="M${px-6},${py-30} L${px},${py-62} L${px+8},${py-30}Z" fill="#333" stroke="${K}" stroke-width="4"/><ellipse cx="${px}" cy="${py}" rx="30" ry="28" fill="${PN}" stroke="${K}" stroke-width="5"/>`});
 if(o.bumps){const q=o.bumps;for(let i=0;i<40;i++){const px=-70+(i*37)%140,py=4+(i*23)%60;if(((px)/80)**2+((py-34)/56)**2<1)g+=`<circle cx="${px}" cy="${py}" r="${5*q}" fill="#ffd34d" stroke="${K}" stroke-width="1.5"/>`}}
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function boot(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-90,0 L-90,-170 L10,-170 L10,-70 L100,-50 Q130,-40 130,0Z" fill="#c0504d" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><rect x="-100" y="-190" width="120" height="34" rx="14" fill="#f4efe4" stroke="${K}" stroke-width="5"/><rect x="-96" y="-6" width="232" height="22" rx="8" fill="#3d4250" stroke="${K}" stroke-width="4"/>${[...Array(8)].map((_,i)=>`<path d="M${-86+i*28},16 l8,14 l8,-14" fill="#3d4250" stroke="${K}" stroke-width="3"/>`).join('')}</g>`}
function hair(x,y,s,t,o={}){let g=`<rect x="-300" y="-40" width="600" height="80" rx="40" fill="#eaf6ff" fill-opacity=".55" stroke="${K}" stroke-width="6"/><rect x="-270" y="-14" width="540" height="28" rx="14" fill="#ffffff" stroke="#9fc4dc" stroke-width="3" stroke-dasharray="10 8"/>`;
 if(o.light){for(let i=0;i<3;i++){const q=((t*.6+i/3)%1);const xx=-260+q*520;g+=`<path d="M${xx-60},-160 L${xx},-40 L${xx+60},-160" fill="none" stroke="#ffd34d" stroke-width="9" stroke-linecap="round" opacity="${(1-q).toFixed(2)}"/>`}}
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function layers(x,y,s,t,o={}){const f=o.fat==null?1:o.fat;let g='';const W2=520;
 for(let i=0;i<26;i++)g+=`<path d="M${-W2/2+10+i*20},-150 q${6+Math.sin(t*2+i)*6},-50 ${-4},-90" fill="none" stroke="#e6edf2" stroke-width="12" stroke-linecap="round" opacity=".95"/><path d="M${-W2/2+10+i*20},-150 q${6+Math.sin(t*2+i)*6},-50 ${-4},-90" fill="none" stroke="#9fb6c6" stroke-width="2"/>`;
 g+=`<rect x="${-W2/2}" y="-150" width="${W2}" height="34" fill="#202024" stroke="${K}" stroke-width="5"/>`;
 if(o.skinHl)g+=`<rect x="${-W2/2-10}" y="-160" width="${W2+20}" height="54" fill="none" stroke="#ffd34d" stroke-width="8" rx="10"/>`;
 const fh=180*f;g+=`<rect x="${-W2/2}" y="-116" width="${W2}" height="${fh}" fill="#ffe7a3" stroke="${K}" stroke-width="5"/>`;
 g+=`<rect x="${-W2/2}" y="${-116+fh}" width="${W2}" height="${60}" fill="#d9736b" stroke="${K}" stroke-width="5"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function sunRays(x,y,t){let g='';for(let i=0;i<4;i++){const q=((t*.7+i/4)%1);g+=`<path d="M${x+i*60-90},${y+q*120} l30,40" stroke="#ffb02e" stroke-width="10" stroke-linecap="round" opacity="${(1-q).toFixed(2)}"/>`}return `<circle cx="${x}" cy="${y-40}" r="50" fill="#fff36b" stroke="${K}" stroke-width="5"/>`+g}
function bulb(x,y,s,on){return `<g transform="translate(${x},${y}) scale(${s})">${on?`<circle cy="-60" r="110" fill="#fff36b" opacity=".35"/>`:''}<path d="M-50,-60 C-50,-130 50,-130 50,-60 C50,-30 26,-10 24,10 L-24,10 C-26,-10 -50,-30 -50,-60Z" fill="${on?'#fff36b':'#e6e6e6'}" stroke="${K}" stroke-width="6"/><rect x="-26" y="10" width="52" height="40" rx="8" fill="#8a8f98" stroke="${K}" stroke-width="5"/></g>`}
function earth(x,y,s,t,ice){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="150" fill="${SEA}" stroke="${K}" stroke-width="7"/><path d="M-90,-60 C-60,-100 0,-90 20,-50 C40,-10 -20,10 -50,40 C-80,60 -120,20 -90,-60Z M40,30 C80,0 130,20 120,70 C100,110 50,100 40,30Z" fill="#7cc46a" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="-128" rx="${80*ice}" ry="${22*ice}" fill="#fff" stroke="${K}" stroke-width="4"/></g>`}
function satellite(x,y,s,t){return `<g transform="translate(${x},${y+Math.sin(t*2)*6}) scale(${s}) rotate(-15)"><rect x="-150" y="-26" width="100" height="52" fill="#3a7bd5" stroke="${K}" stroke-width="5"/><rect x="50" y="-26" width="100" height="52" fill="#3a7bd5" stroke="${K}" stroke-width="5"/><path d="M-130,-26 V26 M-100,-26 V26 M-70,-26 V26 M70,-26 V26 M100,-26 V26 M130,-26 V26" stroke="#bfe0ff" stroke-width="3"/><rect x="-50" y="-36" width="100" height="72" rx="10" fill="#d8d8d8" stroke="${K}" stroke-width="5"/><circle cx="0" cy="0" r="16" fill="#ffd34d" stroke="${K}" stroke-width="4"/></g>`}
function signal(x1,y1,x2,y2,t){let g='';for(let i=0;i<3;i++){const q=((t*.8+i/3)%1);const xx=lerp(x1,x2,q),yy=lerp(y1,y2,q);g+=`<circle cx="${xx}" cy="${yy}" r="${14+q*10}" fill="none" stroke="#ffd34d" stroke-width="6" opacity="${(1-q).toFixed(2)}"/>`}return g}
function arcticMap(t,ice,dots){let g=`<rect width="1280" height="720" fill="#1f3f6a"/><circle cx="640" cy="380" r="300" fill="${SEA}" stroke="${K}" stroke-width="7"/>`;
 g+=`<path d="M380,240 C420,150 520,110 600,100 L560,170 C500,190 440,230 410,290Z M860,170 C930,220 960,300 950,380 L890,360 C880,300 860,250 820,210Z M420,560 C480,640 600,680 700,670 L690,610 C600,610 520,580 470,520Z M880,520 C860,580 820,630 760,660 L740,600 C790,580 820,540 830,500Z" fill="#9aa86a" stroke="${K}" stroke-width="5"/>`;
 const r=220*ice;g+=`<path d="M${640-r},380 C${640-r},${380-r*.9} ${640+r*.2},${380-r*1.05} ${640+r},${380-r*.3} C${640+r*1.05},${380+r*.4} ${640+r*.3},${380+r} ${640-r*.2},${380+r*.9} C${640-r*.9},${380+r*.8} ${640-r},${380+r*.4} ${640-r},380Z" fill="#fff" stroke="${K}" stroke-width="5"/>`;
 if(dots){const P=[[470,300],[520,250],[600,210],[700,200],[790,240],[840,300],[860,380],[820,460],[740,520],[640,540],[540,510],[480,440],[450,370]];P.forEach((p,i)=>{const q=pop(t,dots+i*.08);if(q>0)g+=`<g transform="translate(${p[0]},${p[1]}) scale(${q})"><circle r="14" fill="${PF}" stroke="${K}" stroke-width="4"/></g>`})}
 return g}
function meatLump(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,0 C-70,-40 20,-50 50,-26 C70,-10 50,10 10,10 C-30,14 -54,8 -60,0Z" fill="#9aa0a8" stroke="${K}" stroke-width="5"/></g>`}
function footprints(x1,x2,y,t,a,b){let g='';const n=8;for(let i=0;i<n;i++){const q=ph(t,a+i*(b-a)/n,a+i*(b-a)/n+.3);if(q<=0)continue;const xx=lerp(x1,x2,i/(n-1));g+=`<ellipse cx="${xx}" cy="${y+(i%2)*26}" rx="${22*q}" ry="${12*q}" fill="#b9cfe2"/>`}return g}
function crack(x,y,s,t,a){const q=ph(t,a,a+.6);if(q<=0)return '';return `<path transform="translate(${x},${y}) scale(${s})" d="M0,0 l-40,${20*q} l-30,-6 M0,0 l50,${16*q} l30,10 M0,0 l-6,${30*q}" fill="none" stroke="#7aa6c8" stroke-width="5" stroke-linecap="round"/>`}
function smell(x1,y1,x2,y2,t){let g='';for(let k=0;k<3;k++){let d=`M${x1},${y1+k*16}`;for(let i=1;i<=20;i++){const q=i/20;d+=` L${lerp(x1,x2,q).toFixed(1)},${(lerp(y1,y2,q)+k*16+Math.sin(q*12-t*5+k)*14).toFixed(1)}`}g+=`<path d="${d}" fill="none" stroke="#9ad06a" stroke-width="6" stroke-linecap="round" opacity=".7" stroke-dasharray="20 14" stroke-dashoffset="${-t*60}"/>`}return g}
function vruler(x,y1,y2,t,a,txt){const q=ph(t,a,a+.8);if(t<a)return '';const yy=lerp(y1,y2,q);return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${yy}" stroke="${K}" stroke-width="18" stroke-linecap="round"/><line x1="${x}" y1="${y1}" x2="${x}" y2="${yy}" stroke="#ffd34d" stroke-width="10" stroke-linecap="round"/><line x1="${x-26}" y1="${y1}" x2="${x+26}" y2="${y1}" stroke="${K}" stroke-width="7"/>${q>.98?`<line x1="${x-26}" y1="${y2}" x2="${x+26}" y2="${y2}" stroke="${K}" stroke-width="7"/>`:''}`+big(txt,x+130,(y1+y2)/2,60,t,a+.6)}
function day(x,y,s,t,a,i){const p=pop(t,a);if(p<=0)return '';return `<g transform="translate(${x},${y}) scale(${s*p})"><circle r="34" fill="#fff36b" stroke="${K}" stroke-width="5"/><text y="14" text-anchor="middle" font-size="38" fill="${K}">${i}</text></g>`}
function LBL(t){const L=[[2,'GİRİŞ'],[10,'SEVİYE 1'],[16,'SEVİYE 2'],[24,'SEVİYE 3'],[34,'SEVİYE 4'],[40,'SEVİYE 5'],[47,'SEVİYE 6'],[54,'SEVİYE 7'],[59,'SEVİYE 8'],[64,'SON']];for(const [n,l] of L)if(t<B(n))return l;return 'FİNAL'}
// ================= sahneler =================
function sIntro(t){let g=arctic(t,{night:1});g+=bear(430,610,.85,t,{});g+=bcub(830,620,.85,t,{flip:0});g+=big('KUTUP AYISI',640,170,104,t,W(1,'kutup'),'#bfe8ff');return g}
function sDen(t){const n=at(t);let g='';
 if(n===2){g+=arctic(t,{night:1,snow:1});g+=bear(lerp(300,760,ph(t,ST[2],E(2))),640,.6,t,{walk:1});g+=card('KUZEY KUTBU',640,110,48,t,W(2,'kuzey'),{until:W(2,'kış')-.35});if(t>W(2,'kış'))g+=card('KIŞ: UPUZUN BİR GECE',640,110,44,t,W(2,'kış'),{bg:'#cfe0ff'})}
 else if(n===3){g+=den(t);g+=card('KARIN İÇİNDE BİR İN',640,110,46,t,W(3,'in kazdı'))}
 else if(n===4){g+=den(t);g+=thermo(1180,420,.75,.12,'#3a7bd5');g+=thermo(660,330,.55,.6);g+=card('DIŞARISI DONDURUCU',640,110,44,t,W(4,'dondurucu')-.6,{bg:'#cfe0ff',until:W(4,'çok daha')-.35});if(t>W(4,'çok daha'))g+=card('İÇERİSİ DAHA SICAK',640,110,46,t,W(4,'çok daha'),{bg:'#ffd34d'})}
 else if(n===5){g+=bgFlat('#ffe9c9','#fff3dc',t);g+=bear(560,640,1.15,t,{lie:1,closed:1});g+=bcub(820,660,.55,t,{lie:1,closed:1})+bcub(980,668,.5,t,{lie:1,closed:1,ph:1});g+=heart(900,380,1,t,W(5,'ikiz'));g+=card('İKİZ KARDEŞ',640,110,50,t,W(5,'ikiz'),{bg:'#ffd34d'})}
 else if(n===6){g+=bgFlat('#ffe9c9','#fff3dc',t);g+=bcub(370,560,1,t,{lie:1,closed:1});if(t>W(6,'yarım'))g+=pasta(930,580,1.2)+big('=',650,470,120,t,W(6,'paket'),'#ffd34d');g+=card('GÖZLER KAPALI',640,110,46,t,ST[6]+.2,{until:W(6,'Ağırlığın')-.35});if(t>W(6,'Ağırlığın'))g+=card('YARIM KİLO: BİR PAKET MAKARNA',640,110,40,t,W(6,'Ağırlığın'),{bg:'#ffd34d'})}
 else if(n===7){g+=bgFlat('#ffe9c9','#fff3dc',t);const p=ph(t,ST[7],E(7));g+=bear(480,640,1.05,t,{lie:1,closed:1});g+=bcub(820,660,lerp(.5,.75,p),t,{lie:1});g+=card('YAĞLI, BESLEYİCİ SÜT',640,110,46,t,W(7,'yağlı'),{until:W(7,'büyüyorsun')-.35});if(t>W(7,'büyüyorsun'))g+=card('HER GÜN BÜYÜ!',640,110,48,t,W(7,'büyüyorsun'),{bg:'#bff0d8'})}
 else if(n===8){g+=den(t,{cubs:1});g+=plate(1000,250,.6)+xmark(1000,230,1,t,W(8,'hiçbir'));g+=card('ANNE AYLARCA AÇ',640,110,46,t,W(8,'hiçbir'),{bg:'#ffb3b3'})}
 else{g+=den(t,{cubs:1});g+=clock(1030,240,.8,t*3,ST[9]+.2);g+=card('ANNE ÇOK ZAYIFLADI',640,110,46,t,W(9,'zayıf'),{until:W(9,'acele')-.35});if(t>W(9,'acele'))g+=card('ACELE ET!',640,110,52,t,W(9,'acele'),{bg:'#ffd34d'})}
 return g}
function denMound(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-260,0 C-200,-200 160,-220 260,0Z" fill="#f4f9fd" stroke="${K}" stroke-width="6"/><ellipse cx="20" cy="-40" rx="56" ry="42" fill="#3a4a6a" stroke="${K}" stroke-width="5"/></g>`}
function sOut(t){const n=at(t);let g='';
 if(n===10){g+=arctic(t,{dawn:1});g+=denMound(640,620,1.1);const p=ph(t,W(10,'Bahar'),E(10));if(p>0)g+=bcub(lerp(660,900,p),lerp(590,640,p),.7,t,{walk:p<1});g+=card('3 AYLIK',640,110,50,t,ST[10]+.1,{until:W(10,'on kilo')-.35});if(t>W(10,'on kilo'))g+=card('~10 KİLO',640,110,50,t,W(10,'on kilo'),{until:W(10,'Bahar')-.35,bg:'#ffd34d'});if(t>W(10,'Bahar'))g+=card('İLK KEZ DIŞARIDA!',640,110,46,t,W(10,'Bahar'),{bg:'#bff0d8'})}
 else if(n===11){g+=arctic(t);g+=bcub(440,620,.8,t,{roll:Math.sin(t*2)*40});g+=bcub(840,640,.8,t,{flip:1,lie:1,roll:Math.sin(t*2+1)*20,ph:1});for(let i=0;i<5;i++)g+=spark(300+i*170,300+(i%2)*60,.8,t,ST[11]+.3+i*.15);g+=card('KARDA YUVARLAN, KAY!',640,110,44,t,W(11,'yuvarlan'))}
 else if(n===12){g+=arctic(t);g+=denMound(330,600,.8);g+=bear(720,640,.8,t,{lie:1});const p=(t-ST[12])*.6;g+=bcub(980+Math.sin(p)*120,650,.55,t,{walk:1,flip:Math.cos(p)<0})+bcub(560+Math.sin(p+2)*60,680,.5,t,{walk:1,flip:Math.cos(p+2)<0,ph:1});g+=card('BACAKLAR GÜÇLENİYOR',640,110,46,t,W(12,'Bacak'))}
 else if(n===13){g+=arctic(t);const p=ph(t,ST[13],E(13));g+=bear(lerp(380,1000,p),620,.65,t,{walk:1});g+=bcub(lerp(140,760,p),640,.42,t,{walk:1,ph:1})+bcub(lerp(20,640,p),650,.4,t,{walk:1,ph:2});g+=card('HEDEF: DONMUŞ DENİZ!',640,110,46,t,W(13,'Hedef'),{bg:'#cfe8ff'})}
 else if(n===14){g+=iceCut(t);g+=bear(lerp(300,700,ph(t,ST[14],E(14))),346,.5,t,{walk:1});g+=seal(lerp(1100,800,ph(t,ST[14],E(14))),560,.9,t,{flip:1});g+=card('ANNE ÇOK AÇ',640,110,48,t,W(14,'aç'),{bg:'#ffb3b3',until:W(14,'en sevdiği')-.35});if(t>W(14,'en sevdiği'))g+=card('EN SEVDİĞİ YEMEK: FOK',640,110,44,t,W(14,'en sevdiği'),{bg:'#ffd34d'})}
 else{g+=arctic(t);const p=ph(t,ST[15],E(15));g+=footprints(200,1100,640,t,ST[15],E(15)-.5);g+=bear(lerp(500,1100,p),610,.6,t,{walk:1});g+=bcub(lerp(180,780,p),640,.42,t,{walk:1});g+=card('ANNENİN İZİNDEN',640,110,46,t,W(15,'nereye'))}
 return g}
function sFur(t){const n=at(t);let g='';
 if(n===16){g+=bgFlat('#dff1fb','#cfe8f7',t);g+=bear(420,620,.9,t,{});const z=pop(t,W(16,'aslında'));if(z>0)g+=`<g transform="translate(960,330) scale(${z})"><circle r="200" fill="#fffdf6" stroke="${K}" stroke-width="8"/><clipPath id="mg"><circle r="190"/></clipPath><g clip-path="url(#mg)">${hair(0,-60,.6,t)}${hair(0,40,.6,t)}${hair(0,140,.6,t)}</g></g><path d="M820,470 L700,560" stroke="${K}" stroke-width="22" stroke-linecap="round"/>`;
  g+=card('BEYAZ GÖRÜNÜR...',640,110,46,t,ST[16]+.2,{until:W(16,'aslında')-.35});if(t>W(16,'aslında'))g+=card('AMA TÜYLER ŞEFFAF!',640,110,46,t,W(16,'aslında'),{bg:'#ffd34d'})}
 else if(n===17){const b=W(17,'Böylece');if(t<b){g+=bgFlat('#dff1fb','#cfe8f7',t);g+=hair(640,420,1.3,t,{light:1});g+=card('IŞIĞI YANSITIR',640,110,48,t,W(17,'ışığı'))}
  else{g+=arctic(t,{snow:20});g+=bear(640,640,.85,t,{op:lerp(1,.55,ph(t,b,E(17)))});g+=card('KARDA GİZLEN',640,110,48,t,b,{bg:'#cfe8ff'})}}
 else if(n===18){g+=bgFlat('#dff1fb','#cfe8f7',t);g+=layers(640,520,1.1,t,{fat:0,skinHl:t>W(18,'Simsiyah')});if(t>W(18,'güneş'))g+=sunRays(1080,220,t);g+=card('KÜRKÜN ALTINDA NE VAR?',640,110,44,t,ST[18]+.2,{until:W(18,'Simsiyah')-.35});if(t>W(18,'Simsiyah'))g+=card('SİMSİYAH DERİ!',640,110,48,t,W(18,'Simsiyah'),{bg:'#ffd34d',until:W(18,'güneş')-.35});if(t>W(18,'güneş'))g+=card('GÜNEŞİN ISISINI TUTAR',640,110,44,t,W(18,'güneş'))}
 else if(n===19){g+=bgFlat('#dff1fb','#cfe8f7',t);g+=layers(560,480,1,t,{fat:.25+.75*ph(t,ST[19]+.5,W(19,'on santim'))});g+=vruler(900,364,544,t,W(19,'on santim'),'~10 cm');g+=card('KALIN YAĞ TABAKASI',640,110,46,t,W(19,'yağ'),{until:W(19,'on santim')-.35});if(t>W(19,'on santim'))g+=card('YAKLAŞIK 10 CM!',640,110,48,t,W(19,'on santim'),{bg:'#ffd34d'})}
 else if(n===20){const b=W(20,'Hem de');if(t<b){g+=bgFlat('#ffe9c9','#fff3dc',t);g+=bear(600,640,1.1,t,{lie:1,closed:1});g+=`<path d="M420,560 C430,470 760,450 820,520 L800,610 L430,610Z" fill="#7fb6e8" stroke="${K}" stroke-width="5" opacity=".9"/>${[...Array(5)].map((_,i)=>`<circle cx="${480+i*70}" cy="${560-(i%2)*20}" r="12" fill="#fff"/>`).join('')}`;g+=card('SICAK BİR YORGAN',640,110,48,t,W(20,'yorgan'))}
  else{g+=arctic(t,{sea:1,floes:[]});g+=bear(600,620,.8,t,{swim:1});g+=waterFront(t,560);g+=card('YÜZERKEN YARDIM EDER',640,110,44,t,b,{bg:'#cfe8ff'})}}
 else if(n===21){g+=bgFlat('#dff1fb','#cfe8f7',t);g+=bigPaw(380,420,1.1,t);g+=big('≈',700,450,120,t,W(21,'tabak'),'#ffd34d');g+=plate(980,470,1.2);g+=card('KOCAMAN AYAKLAR',640,110,46,t,W(21,'Ayak'),{until:W(21,'tabak')-.35});if(t>W(21,'tabak'))g+=card('BİR TABAK KADAR!',640,110,48,t,W(21,'tabak'),{bg:'#ffd34d'})}
 else if(n===22){g+=arctic(t);g+=bear(640,620,.85,t,{walk:1,ws:2});for(let i=0;i<2;i++){const xx=[560,760][i];g+=`<path d="M${xx-70},650 L${xx+70},650" stroke="#ffd34d" stroke-width="10" stroke-linecap="round" opacity="${ph(t,W(22,'dağıtıyor'),W(22,'dağıtıyor')+.6)}"/>`}g+=crack(300,690,1,t,W(22,'İnce'))+crack(1000,680,1,t,W(22,'İnce')+.3);g+=card('AĞIRLIK DAĞILIR',640,110,48,t,W(22,'dağıtıyor'),{until:W(22,'İnce')-.35});if(t>W(22,'İnce'))g+=card('İNCE BUZDA DAHA AZ BATAR',640,110,42,t,W(22,'İnce'),{bg:'#cfe8ff'})}
 else{const b=W(23,'tıpkı');g+=bgFlat('#dff1fb','#cfe8f7',t);g+=bigPaw(t<b?640:400,430,t<b?1.25:1,t,{bumps:ph(t,W(23,'tümsek'),W(23,'tümsek')+.6)});if(t>b)g+=boot(940,560,1.3);g+=card('TÜMSEKLER VE TÜYLER',640,110,46,t,W(23,'tümsek'),{until:b-.35});if(t>b)g+=card('KIŞLIK AYAKKABI GİBİ!',640,110,46,t,b,{bg:'#ffd34d'})}
 return g}
function sHunt(t){const n=at(t);let g='';
 if(n===24){g+=arctic(t,{sea:1,floes:[[1100,560,.6]]});g+=`<path d="M0,500 C300,480 700,510 1000,490 L1040,720 H0Z" fill="${ICE}" stroke="${K}" stroke-width="5"/>`;g+=bear(lerp(500,760,ph(t,ST[24],E(24))),620,.7,t,{walk:1});g+=bcub(260,640,.55,t,{lie:1});g+=card('6 AYLIK',640,110,50,t,ST[24]+.1,{until:W(24,'Annen')-.35});if(t>W(24,'Annen'))g+=card('ANNENİ İZLE',640,110,48,t,W(24,'Annen'))}
 else if(n===25){g+=arctic(t);g+=`<ellipse cx="900" cy="610" rx="70" ry="22" fill="${SEAD}" stroke="${K}" stroke-width="5"/>`+ring(900,610,t,W(25,'deliğin'),'#ffd34d',90);g+=bear(560,630,.8,t,{crouch:1});g+=card('FOKUN NEFES DELİĞİ',640,110,46,t,W(25,'nefes'))}
 else if(n===26){g+=iceCut(t,{hole:700});const p=ph(t,ST[26],E(26));g+=seal(lerp(1000,720,p),lerp(620,470,p),.8,t,{flip:1});g+=card('FOKLAR NEFES ALMALI',640,110,46,t,W(26,'nefes'))}
 else if(n===27){g+=arctic(t);g+=`<ellipse cx="900" cy="610" rx="70" ry="22" fill="${SEAD}" stroke="${K}" stroke-width="5"/>`;g+=bear(560,630,.8,t,{crouch:1});g+=bcub(200,650,.45,t,{crouch:1});g+=clock(1080,260,.8,t*6,W(27,'saatlerce'));g+=card('KIPIRDAMA...',640,110,48,t,ST[27]+.2,{until:W(27,'saatlerce')-.35});if(t>W(27,'saatlerce'))g+=card('BAZEN SAATLERCE!',640,110,46,t,W(27,'saatlerce'),{bg:'#ffd34d'})}
 else if(n===28){g+=arctic(t,{sea:1,floes:[[900,520,1.1]]});g+=seal(900,476,.6,t,{});const p=ph(t,ST[28],E(28));g+=bear(lerp(200,560,p),640,.55,t,{swim:1});g+=waterFront(t,600);g+=card('SUDAN SESSİZCE YAKLAŞ',640,110,44,t,W(28,'su içinden'))}
 else if(n===29){g+=arctic(t);const hp=W(29,'başını'),gr=W(29,'hemen');g+=`<ellipse cx="900" cy="610" rx="70" ry="22" fill="${SEAD}" stroke="${K}" stroke-width="5"/>`;if(t>hp&&t<gr+.3)g+=seal(900,lerp(640,596,ph(t,hp,hp+.4)),.7,t,{head:1});const q=ph(t,gr,gr+.4);g+=bear(lerp(560,700,q),630,.8,t,{crouch:q<.5,open:q>.5});if(t>gr)g+=big('HAP!',900,420,90,t,gr,'#ffd34d');g+=card('VE BİRDEN...',640,110,48,t,ST[29]+.1,{until:gr-.35});if(t>gr)g+=card('YAKALADI!',640,110,52,t,gr,{bg:'#ffd34d'})}
 else if(n===30){const k=W(30,'Karın');if(t<k){g+=bgFlat('#dff1fb','#cfe8f7',t);g+=bface(640,430,1.4,t,{sniff:1});g+=card('SÜPER BURUN!',640,110,50,t,W(30,'Burnun'),{bg:'#ffd34d'})}
  else{g+=arctic(t);g+=`<path d="M760,720 C780,560 1100,540 1180,720Z" fill="#e8eef8" stroke="${K}" stroke-width="5"/><ellipse cx="980" cy="670" rx="140" ry="50" fill="#b9cfe2" stroke="${K}" stroke-width="4"/>`+seal(980,690,.55,t,{flip:1});g+=bear(380,620,.75,t,{walk:1,ws:2,noseHl:1});g+=smell(560,520,900,640,t);g+=card('KARIN ALTINDAKİ YUVAYI KOKLA',640,110,40,t,k)}}
 else if(n===31){g+=arctic(t);g+=bear(200,640,.5,t,{noseHl:1});g+=seal(1140,610,.5,t,{flip:1});g+=smell(320,520,1080,580,t);g+=ruler(320,1080,680,t,W(31,'bir kilometre'),'~1 KM');g+=qmark(640,330,.6,t,W(31,'düşünüyor'));g+=card('1 KİLOMETREDEN KOKU?',640,110,44,t,W(31,'Bazı'))}
 else if(n===32){g+=bgFlat('#dff1fb','#cfe8f7',t);g+=seal(640,440,2,t,{fat:t>W(32,'yağı')});g+=card('FOK YAĞI = ENERJİ',640,110,48,t,W(32,'yağı'),{bg:'#ffd34d'});if(t>W(32,'sıcaklık'))g+=bolt(1080,260,1,t,W(32,'enerji'))}
 else{const a=W(33,'Arta');g+=arctic(t);if(t<a){g+=bear(600,630,.85,t,{crouch:1,open:1});g+=meatLump(860,640,1);g+=card('ÖNCE YAĞINI YER',640,110,48,t,W(33,'önce'))}
  else{const p=ph(t,a,a+1.5);g+=bear(lerp(600,180,p),630,.65,t,{walk:p<1,flip:1});g+=meatLump(860,640,1);g+=fox(lerp(1350,1000,p),650,.9,t,{walk:p<1,flip:1});g+=gull(lerp(1300,780,p),lerp(200,560,p),.8,t)+gull(lerp(1400,920,p),lerp(150,520,p),.7,t,1);g+=card('TİLKİLER VE MARTILAR PAYLAŞIR',640,110,40,t,a,{bg:'#bff0d8'})}}
 return g}
function sSwim(t){const n=at(t);let g='';
 if(n===34){g+=arctic(t,{sea:1,floes:[[220,500,.7]]});g+=bear(lerp(460,780,ph(t,ST[34],E(34))),630,.8,t,{swim:1});g+=bcub(lerp(200,520,ph(t,ST[34],E(34))),640,.45,t,{swim:1,ph:1});g+=waterFront(t,590);g+=card('1 YAŞINDA',640,110,50,t,ST[34]+.1,{until:W(34,'Artık')-.35});if(t>W(34,'Artık'))g+=card('BİRLİKTE YÜZ!',640,110,48,t,W(34,'Artık'),{bg:'#cfe8ff'})}
 else if(n===35){g+=underwater(t);g+=bear(600,520,.95,t,{swim:1,pawHl:t>W(35,'kürek')});g+=card('HARİKA YÜZÜCÜ',640,110,48,t,W(35,'harika'),{until:W(35,'kürek')-.35});if(t>W(35,'kürek'))g+=card('ÖN PATİLER = KÜREK',640,110,46,t,W(35,'kürek'),{bg:'#ffd34d'})}
 else if(n===36){g+=underwater(t);g+=bface(640,420,1.3,t,{shut:t>W(36,'kapatıyorsun')-.4});g+=card('BURUN DELİKLERİ KAPANIR',640,110,44,t,W(36,'burun'))}
 else if(n===37){g+=arctic(t,{sea:1,floes:[]});g+=bear(640,630,.7,t,{swim:1});g+=waterFront(t,580);for(let i=0;i<9;i++)g+=day(240+i*100,260,.9,t,W(37,'dokuz')+i*.12,i+1);g+=card('GÜNLERCE YÜZEBİLİR',640,110,46,t,ST[37]+.2,{until:W(37,'dokuz')-.35});if(t>W(37,'dokuz'))g+=card('9 GÜN DURMADAN!',640,110,48,t,W(37,'dokuz'),{bg:'#ffd34d'})}
 else if(n===38){g+=arctic(t,{sea:1,floes:[[640,560,1.6]]});g+=bear(640,520,.6,t,{});g+=card('DENİZ MEMELİSİ',640,110,48,t,W(38,'deniz memelisi'),{bg:'#cfe8ff'})}
 else{g+=bgFlat('#cfe8ff','#bfe0f8',t);g+=big('URSUS MARITIMUS',640,300,80,t,ST[39]+.1,'#fff');g+=bear(640,660,.6,t,{});g+=card('= DENİZ AYISI',640,420,48,t,W(39,'deniz ayısı'),{bg:'#ffd34d'})}
 return g}
function sGrow(t){const n=at(t);let g='';
 if(n===40){g+=arctic(t);const p=ph(t,W(40,'ayrılma'),E(40));g+=bear(lerp(560,300,p),620,.75,t,{flip:1,walk:p>0&&p<1});g+=bear(lerp(720,980,p),630,.62,t,{walk:p>0&&p<1,ph:1});g+=card('2,5 YAŞINDA: VEDA',640,110,46,t,ST[40]+.1)}
 else if(n===41){g+=arctic(t);g+=denMound(250,640,.6);g+=bear(470,630,.55,t,{flip:1});g+=heart(470,420,.8,t,W(41,'yavrular'));g+=`<ellipse cx="1060" cy="650" rx="60" ry="18" fill="${SEAD}" stroke="${K}" stroke-width="5"/>`;g+=bear(830,650,.62,t,{crouch:1});g+=card('KENDİ BAŞINA AVLAN',640,110,46,t,W(41,'kendi'))}
 else if(n===42){g+=arctic(t);const p=ph(t,ST[42]+.5,E(42));g+=bear(600,650,lerp(.55,1.05,p),t,{});g+=card('ERKEK AYI',640,110,48,t,W(42,'erkek'),{until:W(42,'Yıllar')-.35});if(t>W(42,'Yıllar'))g+=card('KOCAMAN OLUYORSUN!',640,110,46,t,W(42,'Yıllar'),{bg:'#ffd34d'})}
 else if(n===43){g+=arctic(t);g+=bear(420,650,.6,t,{rear:1,open:1});g+=bear(860,650,.6,t,{rear:1,flip:1,ph:2});for(let i=0;i<3;i++)g+=spark(560+i*80,240+(i%2)*40,.7,t,W(43,'oyun')+i*.15);g+=card('OYUN DÖVÜŞÜ',640,110,50,t,W(43,'oyun'),{bg:'#ffd34d'})}
 else if(n===44){g+=arctic(t);g+=bear(560,660,.62,t,{rear:1});g+=person(960,660,.62,'#e8743b');g+=vruler(260,660,370,t,W(44,'üç metre'),'');g+=big('~3 M',260,330,60,t,W(44,'üç metre')+.6,'#ffd34d');g+=card('8-10 YAŞINDA',640,110,48,t,ST[44]+.1,{until:W(44,'üç metre')-.35});if(t>W(44,'üç metre'))g+=card('AYAKTA ~3 METRE!',640,110,48,t,W(44,'üç metre'),{bg:'#ffd34d'})}
 else if(n===45){g+=arctic(t);g+=bear(300,660,.75,t,{});const y=W(45,'yedi');for(let i=0;i<7;i++){const p=pop(t,y+i*.1);if(p>0)g+=`<g transform="translate(${640+i*90},660) scale(${p})">${person(0,0,.62,['#e8743b','#3a7bd5','#5cb85c','#c79bff','#e04f5f','#ffb02e','#4fd6d0'][i])}</g>`}
  g+=card('500 KİLODAN FAZLA',640,110,46,t,W(45,'beş yüz'),{bg:'#ffd34d',until:y-.35});if(t>y)g+=card('≈ 7 YETİŞKİN İNSAN',640,110,46,t,y)}
 else{g+=arctic(t);g+=bear(440,640,.95,t,{});g+=bear(1010,640,.6,t,{flip:1,ph:1});g+=card('EN BÜYÜK ETÇİLLERDEN',640,110,44,t,W(46,'en büyük'),{until:W(46,'Dişi')-.35});if(t>W(46,'Dişi'))g+=card('DİŞİLER: YARISI KADAR',640,110,44,t,W(46,'Dişi'),{bg:'#cfe8ff'})}
 return g}
function sHeat(t){const n=at(t);let g='';
 if(n===47){g+=arctic(t);g+=`<rect width="1280" height="720" fill="#ff6040" opacity="${(.25*ph(t,W(47,'Uzun'),E(47))).toFixed(2)}"/>`;g+=bear(560,630,.85,t,{walk:1,ws:12,open:1});g+=thermo(1120,440,1,ph(t,W(47,'Uzun'),E(47)));g+=card('ÇABUK ISINIRSIN!',640,110,48,t,W(47,'ısınıyor'),{bg:'#ffb3b3'})}
 else if(n===48){g+=arctic(t);const y=W(48,'Yorulunca');if(t<y){g+=bear(lerp(400,700,ph(t,ST[48],y)),630,.85,t,{walk:1,ws:2.5});g+=card('YAVAŞ YAVAŞ YÜRÜ',640,110,46,t,W(48,'yavaş'))}else{g+=bear(640,640,.95,t,{lie:1,closed:1});g+=card('KARDA DİNLEN',640,110,48,t,y,{bg:'#cfe8ff'})}}
 else if(n===49){const cut=`<clipPath id="lh"><rect width="640" height="720"/></clipPath><clipPath id="rh"><rect x="640" width="640" height="720"/></clipPath>`;g+=cut+`<g clip-path="url(#lh)">${arctic(t,{night:1,aurora:0})}${bear(330,640,.5,t,{walk:1})}</g><g clip-path="url(#rh)"><rect x="640" width="640" height="720" fill="#c7d2ea"/><g transform="translate(640,0) scale(.5) translate(0,360)">${den(t,{cubs:1})}</g><rect x="640" width="640" height="180" fill="#1a2550"/></g><path d="M640,0 V720" stroke="${K}" stroke-width="8"/>`;g+=card('ERKEK: İNE GİRMEZ',320,110,36,t,W(49,'uyumuyorsun'));g+=card('ANNE ADAYI: İNDE',960,110,36,t,W(49,'Sadece'),{bg:'#ffd34d'})}
 else if(n===50){g+=arctic(t,{night:1,snow:30});g+=`<ellipse cx="960" cy="640" rx="60" ry="18" fill="${SEAD}" stroke="${K}" stroke-width="5"/>`;g+=bear(lerp(250,640,ph(t,ST[50],E(50))),630,.7,t,{walk:1});g+=card('BÜTÜN KIŞ AVLAN',640,110,48,t,W(50,'bütün'))}
 else if(n===51){g+=tundra(t);const p=ph(t,W(51,'karaya'),E(51));g+=bear(lerp(300,700,p),lerp(470,640,p),lerp(.5,.75,p),t,{walk:p>0&&p<1});g+=card('YAZ: BUZ ERİYOR',640,110,48,t,W(51,'eriyor'),{bg:'#ffb3b3',until:W(51,'karaya')-.35});if(t>W(51,'karaya'))g+=card('KARADA BEKLE',640,110,48,t,W(51,'karaya'))}
 else if(n===52){g+=tundra(t);g+=bear(620,650,.9,t,{lie:1});g+=card('KARADA FOK ZOR BULUNUR',640,110,42,t,W(52,'Karada'),{until:W(52,'biriktirdiğin')-.35});if(t>W(52,'biriktirdiğin'))g+=card('BİRİKEN YAĞLA YAŞA',640,110,46,t,W(52,'biriktirdiğin'),{bg:'#ffd34d'})}
 else{g+=tundra(t);g+=bear(500,650,.75,t,{lie:1,closed:1,thin:1});g+=plate(1000,640,.7);g+=clock(1000,300,.8,t*4,ST[53]+.2);g+=card('AYLARCA AZ YEMEK',640,110,46,t,W(53,'birkaç ay'),{until:W(53,'ilkbaharda')-.35});if(t>W(53,'ilkbaharda'))g+=card('İLKBAHARDA İYİ BESLEN!',640,110,44,t,W(53,'ilkbaharda'),{bg:'#bff0d8'})}
 return g}
function sDanger(t){const n=at(t);let g='';
 if(n===54){g+=arctic(t,{dawn:1});g+=bear(600,640,1,t,{lie:1});g+=card('20 YIL, BELKİ DAHA FAZLA',640,110,44,t,W(54,'yirmi'),{bg:'#ffd34d'})}
 else if(n===55){const p=ph(t,W(55,'deniz buzu'),E(55));g+=arcticMap(t,1-.45*p,0);g+=thermo(1120,470,.9,.3+.6*ph(t,W(55,'ısınıyor'),E(55)));g+=card('DÜNYA ISINIYOR',640,60,44,t,W(55,'ısınıyor'),{bg:'#ffb3b3',until:W(55,'deniz buzu')-.35});if(t>W(55,'deniz buzu'))g+=card('BUZ DAHA ERKEN ERİYOR',640,60,42,t,W(55,'deniz buzu'),{bg:'#ffb3b3'})}
 else if(n===56){g+=arctic(t,{sea:1,floes:[[640,560,.7]]});g+=bear(640,530,.5,t,{lie:1});g+=seal(1080,640,.5,t,{flip:1,op:.6});g+=card('AV ZAMANI KISALIYOR',640,110,44,t,W(56,'kısalıyor'),{bg:'#ffb3b3'})}
 else if(n===57){g+=arcticMap(t,.75,W(57,'yirmi'));g+=card('~26.000 KUTUP AYISI',640,60,44,t,W(57,'yirmi'),{bg:'#ffd34d'})}
 else{g+=arctic(t);g+=bear(560,640,.85,t,{collar:1});g+=satellite(1050,170,.7,t);g+=signal(640,420,1030,190,t);g+=card('UYDU TASMASIYLA İZLEME',640,110,44,t,W(58,'uydu'),{bg:'#bff0d8'})}
 return g}
const REC=[[sDen,()=>W(6,'Ağırlığın')+1,60,'Kar altındaki'],[sOut,()=>ST[11]+1.2,60,'minik'],[sFur,()=>W(16,'aslında')+1,61,'Şeffaf'],[sHunt,()=>W(29,'hemen')+.6,61,'kalın'],[sFur,()=>W(21,'tabak')+.8,61,'kocaman']];
function sRecap(t){let g=bgFlat('#dff1fb','#cfe8f7',t);const sc=t<ST[61]-.3?60:61;
 if(t>=ST[60]-.3)REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const n=arr.length,gap=n>2?410:520,ww=gap-40,hh=ww*9/16,x=(1280-n*gap)/2+i*gap+20,y=250;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 else g+=bear(640,640,1,t,{});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[59]+.1);return g}
function sHelp(t){let g=bgFlat('#fff3dc','#ffe9c4',t);const off=W(62,'kapatarak');const d=W(62,'dünyanın');
 if(t<d){g+=bulb(640,430,1.6,t<off);g+=card('GEREKSİZ IŞIKLARI KAPAT',640,110,44,t,W(62,'ışıkları'),{bg:'#ffd34d'})}
 else{g+=earth(640,430,1.3,t,lerp(.6,1,ph(t,d,d+1.5)));g+=bear(1040,660,.45,t,{});g+=heart(860,260,1,t,d+.5);g+=card('DÜNYANIN ISINMASINI YAVAŞLAT',640,110,40,t,d,{bg:'#bff0d8'})}
 return g}
function sFinal(t){const n=at(t);let g='';
 if(n===63){g+=arctic(t,{night:1});g+=`<path d="M380,720 L520,520 L760,500 L900,720Z" fill="${ICE}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>`;g+=bear(640,540,.75,t,{crown:t>W(63,'kral')});g+=card('KARIN VE BUZUN KRALI!',640,110,46,t,W(63,'kral'),{bg:'#ffd34d'})}
 else{const C=[[ST[64],640,380,1],[TOT,640,360,1.12]];g=cam(C,t,`<rect x="-600" y="-600" width="2480" height="1920" fill="#1a2550"/>`+arctic(t,{night:1})+bear(500,640,1,t,{crown:1})+bcub(980,650,.6,t,{flip:1}));g+=card('SEN BİR KUTUP AYISISIN!',640,110,50,t,W(64,'Çünkü'),{bg:'#ffd34d'})}
 return g}
function kartResmi(){const t=3;return `${arctic(t,{night:1})}${bear(560,650,1.05,t,{})}${bcub(1030,660,.55,t,{flip:1})}${big('SEN BİR KUTUP AYISISIN!',640,150,66,t,0,'#bfe8ff')}`}
const SH=[[0,sIntro],[B(2),sDen,'fade'],[B(10),sOut,'iris'],[B(16),sFur,'fade'],[B(24),sHunt,'push'],[B(34),sSwim,'iris'],[B(40),sGrow,'fade'],[B(47),sHeat,'push'],[B(54),sDanger,'fade'],[B(59),sRecap,'iris'],[B(62),sHelp,'fade'],[B(63),sFinal,'fade']];
