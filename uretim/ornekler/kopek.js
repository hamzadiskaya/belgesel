// ================= SOKAK KÖPEĞİ =================
let DID=0;
const DC={sari:'#e0a95a',siyah:'#3d3532',kahve:'#9a6236',beyaz:'#f6f1e6',gri:'#9a9aa2',krem:'#f0d7a8'};
// köpek başı (yerel, sağa bakar). o: ears up|back|flop, eyes(0 kapalı), look, tongue(0..1), bark, sniff, tag, wolf, happy, sad, baby
function dhead(t,o,c,d,lt){let g='';const ea=o.ears==='back'?-55:(o.ears==='flop'?40:0);const sn=o.wolf?1.25:1;
 const ear=(ex,ey,back)=>`<g transform="translate(${ex},${ey}) rotate(${(back?-12:0)+ea+(o.twitch?Math.sin(t*9)*10:0)})"><path d="M-16,4 L0,-${o.baby?44:56} L20,2Z" fill="${back?d:c}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>${back?'':`<path d="M-6,-2 L1,-${o.baby?30:38} L10,-2Z" fill="#e8a8a0"/>`}${o.tag&&!back?`<rect x="-8" y="-12" width="16" height="14" rx="3" fill="#ffd34d" stroke="${K}" stroke-width="3"/>`:''}</g>`;
 g+=ear(-22,-30,1);
 g+=`<ellipse cx="0" cy="0" rx="44" ry="38" fill="${c}" stroke="${K}" stroke-width="${SW}"/>`;
 const mo=o.bark?6+Math.abs(Math.sin(t*12))*12:0;
 if(mo)g+=`<path d="M${30*sn},18 L${78*sn},${22+mo} L${36*sn},${30+mo*.6}Z" fill="#7a1f2a" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
 g+=`<ellipse cx="${44*sn}" cy="12" rx="${36*sn}" ry="21" fill="${lt}" stroke="${K}" stroke-width="4"/>`;
 g+=`<ellipse cx="${78*sn}" cy="3" rx="12" ry="10" fill="${K}"/><ellipse cx="${75*sn}" cy="-1" rx="4" ry="3" fill="#fff" opacity=".6"/>`;
 if(o.tongue>0){const L=10+o.tongue*26+Math.sin(t*14)*3;g+=`<path d="M${46*sn},26 q-2,${L} 12,${L} q14,0 12,-${L}Z" fill="#f07a90" stroke="${K}" stroke-width="3.5"/><path d="M${58*sn},30 v${L*.7}" stroke="#c4506a" stroke-width="2.5"/>`}
 else if(!mo){if(o.sad)g+=`<path d="M${40*sn},30 q12,-7 26,0" stroke="${K}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;else g+=`<path d="M${36*sn},26 q14,${o.happy?12:7} 32,0" stroke="${K}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}
 if(o.eyes===0)g+=`<path d="M4,-10 q9,7 18,0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 else g+=`<circle cx="12" cy="-10" r="${o.baby?11:9}" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${15+(o.look||0)}" cy="-9" r="${o.baby?7:5.5}" fill="#3a2416"/><circle cx="13" cy="-12" r="2.2" fill="#fff"/>`;
 if(o.sad)g+=`<path d="M2,-24 l18,6" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;
 g+=ear(2,-30,0);
 if(o.patchEye)g+=`<ellipse cx="12" cy="-10" rx="18" ry="15" fill="${o.patchEye}" opacity=".5"/>`;
 return g}
// köpek: orijin ayaklar (yer), sağa bakar. o: baby, col, patch, pose stand|walk|run|sit|lie, tail up|down|wag|curl, ears, eyes, tongue, bark, sniff, tag, flip, op, wob, wolf, look, happy, sad, hr
function dog(x,y,s,t,o={}){const id=++DID,p0=o.ph||0,baby=!!o.baby;const c=o.col||DC.sari,d=lc(c,'#000000',.2),lt=o.belly||lc(c,'#ffffff',.5);
 const pose=o.pose||'stand';const hs=baby?1.32:1;let inner='';
 const wag=o.tail==='wag'?Math.sin(t*16+p0)*28:Math.sin(t*2+p0)*6;
 const tailP=(tx,ty,base)=>{let p;if(o.tail==='down')p=`M0,0 Q-26,34 -6,74`;else if(o.tail==='curl')p=`M0,0 Q-40,-50 -6,-66 Q20,-60 8,-40`;else p=`M0,0 Q-30,-30 -26,-${baby?46:74}`;
  return `<g transform="translate(${tx},${ty}) rotate(${(o.tail==='down'?0:base)+(o.tail==='down'?wag*.2:wag)})"><path d="${p}" fill="none" stroke="${K}" stroke-width="${baby?16:20}" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${c}" stroke-width="${baby?9:12}" stroke-linecap="round"/></g>`};
 const hopt={...o,baby};
 if(pose==='sit'){
  inner+=tailP(-70,-14,-60);
  inner+=`<ellipse cx="-30" cy="-36" rx="56" ry="38" fill="${d}" stroke="${K}" stroke-width="${SW}"/>`;
  inner+=`<g transform="translate(10,-100) rotate(20)"><ellipse rx="46" ry="76" fill="${c}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="18" cy="-10" rx="22" ry="46" fill="${lt}"/></g>`;
  for(const lx of [34,62])inner+=`<rect x="${lx-11}" y="-96" width="22" height="96" rx="11" fill="${lx<40?d:c}" stroke="${K}" stroke-width="4"/><ellipse cx="${lx+5}" cy="-4" rx="15" ry="9" fill="${lx<40?d:c}" stroke="${K}" stroke-width="4"/>`;
  inner+=`<ellipse cx="-34" cy="-6" rx="34" ry="11" fill="${d}" stroke="${K}" stroke-width="4"/>`;
  inner+=`<g transform="translate(46,-180) rotate(${o.hr||0}) scale(${hs})">${dhead(t,hopt,c,d,lt)}</g>`;
 }else if(pose==='lie'){
  const br=o.eyes===0?Math.sin(t*2.2)*2:0;
  inner+=tailP(-108,-30,-120);
  inner+=`<ellipse cx="-50" cy="-38" rx="56" ry="36" fill="${d}" stroke="${K}" stroke-width="${SW}"/>`;
  inner+=`<ellipse cx="0" cy="${-40-br}" rx="112" ry="${40+br}" fill="${c}" stroke="${K}" stroke-width="${SW}"/>`;
  if(o.patch)inner+=`<ellipse cx="-20" cy="-56" rx="40" ry="20" fill="${o.patch}"/>`;
  inner+=`<rect x="50" y="-26" width="${baby?70:96}" height="24" rx="12" fill="${c}" stroke="${K}" stroke-width="4"/><rect x="70" y="-18" width="${baby?66:90}" height="22" rx="11" fill="${d}" stroke="${K}" stroke-width="4"/>`;
  inner+=`<g transform="translate(${baby?110:118},-50) rotate(${o.hr==null?8:o.hr}) scale(${hs})">${dhead(t,hopt,c,d,lt)}</g>`;
 }else{
  const L=baby?54:94,bw=baby?80:112,bh=baby?40:46;const by=-(L+bh*.5);
  let aH=[0,0],aF=[0,0];
  if(pose==='walk'){const w=Math.sin(t*7+p0)*.36;aH=[w,-w];aF=[-w,w]}
  else if(pose==='run'){const w=Math.sin(t*14+p0)*.8;aH=[w,w*.6];aF=[-w,-w*.6]}
  const wob=o.wob?Math.sin(t*15)*o.wob:0;
  const leg=(lx,a,back)=>`<g transform="translate(${lx},${by+bh*.35}) rotate(${(a*57.3).toFixed(1)})"><rect x="-11" y="-10" width="22" height="${L+4}" rx="11" fill="${back?d:c}" stroke="${K}" stroke-width="4"/><ellipse cx="5" cy="${L-4}" rx="15" ry="9" fill="${back?d:c}" stroke="${K}" stroke-width="4"/></g>`;
  inner+=leg(-bw*.6+18,aH[1]+wob,1)+leg(bw*.6+16,aF[1]-wob,1);
  inner+=tailP(-bw*.92,by-bh*.25,-20);
  inner+=`<defs><clipPath id="db${id}"><ellipse cx="0" cy="${by}" rx="${bw}" ry="${bh}"/></clipPath></defs><ellipse cx="0" cy="${by}" rx="${bw}" ry="${bh}" fill="${c}" stroke="${K}" stroke-width="${SW}"/><g clip-path="url(#db${id})"><ellipse cx="10" cy="${by+bh*.8}" rx="${bw*.8}" ry="${bh*.5}" fill="${lt}"/>${o.patch?`<ellipse cx="-30" cy="${by-bh*.5}" rx="${bw*.38}" ry="${bh*.6}" fill="${o.patch}"/><ellipse cx="50" cy="${by-bh*.2}" rx="${bw*.2}" ry="${bh*.4}" fill="${o.patch}"/>`:''}</g>`;
  if(o.wet)inner+=`<ellipse cx="-20" cy="${by-bh*.5}" rx="${bw*.5}" ry="8" fill="#fff" opacity=".35"/>`;
  inner+=leg(-bw*.6,aH[0]-wob,0)+leg(bw*.6,aF[0]+wob,0);
  const sn=o.sniff?1:0;const hr=(o.hr||0)+sn*48+(pose==='run'?10:0);
  inner+=`<g transform="translate(${bw*.86},${by-bh*.75+sn*30}) rotate(${hr}) scale(${hs})">${dhead(t,hopt,c,d,lt)}</g>`;
 }
 const bob=pose==='walk'?-Math.abs(Math.sin(t*7+p0))*5:(pose==='run'?-Math.abs(Math.sin(t*14+p0))*14:0);
 return `<g transform="translate(${x},${(y+bob*s).toFixed(1)}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${inner}</g>`}
function dogHead(x,y,s,t,o={}){const c=o.col||DC.sari;return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})">${dhead(t,o,c,lc(c,'#000000',.2),lc(c,'#ffffff',.5))}</g>`}
// ================= arka planlar =================
function street(t,o={}){const night=o.night,eve=o.eve,hot=o.hot,snow=o.snow,grey=o.grey;
 let sky=night?'#1d2650':(eve?'#f7b58a':(hot?'#ffe08a':(snow?'#cfd8e6':'#9fdcff')));if(grey)sky='#b8c0c8';
 let g=`<rect width="1280" height="720" fill="${sky}"/>`;
 if(night)g+=stars(t,30)+moon(1080,110,40);else if(hot)g+=`<circle cx="1080" cy="110" r="70" fill="#fff3a6" stroke="${K}" stroke-width="5"/>`;else if(!snow&&!grey&&!eve)g+=`<circle cx="1090" cy="100" r="50" fill="#fff3a6" stroke="${K}" stroke-width="4"/>`;
 if(eve)g+=`<circle cx="640" cy="470" r="110" fill="#ffb36b" opacity=".8"/>`;
 if(!night&&!hot)for(let i=0;i<3;i++)g+=`<ellipse cx="${((i*470+t*10)%1700)-200}" cy="${70+i*40}" rx="110" ry="24" fill="#fff" opacity=".75"/>`;
 const BC=['#e8b07a','#d98b7a','#f1d39a','#b9c7d8','#e6a3a3','#c7d9a8','#f0c78a'];const BH=[260,330,220,300,250,350,240];
 let x=-20;for(let i=0;i<7;i++){const w=190+(i*37)%40,h=BH[i];let col=lc(BC[i],'#7a8a9a',grey?.5:0);if(night)col=lc(BC[i],'#1d2650',.55);
  g+=`<rect x="${x}" y="${530-h}" width="${w}" height="${h}" fill="${col}" stroke="${K}" stroke-width="5"/><rect x="${x-6}" y="${530-h-14}" width="${w+12}" height="16" fill="${lc(col,'#000000',.2)}" stroke="${K}" stroke-width="4"/>`;
  for(let r=0;r<Math.floor((h-60)/70);r++)for(let k=0;k<Math.floor((w-30)/56);k++){const lit=night&&((i+r+k)%3!==0);g+=`<rect x="${x+24+k*56}" y="${530-h+24+r*70}" width="32" height="40" rx="4" fill="${lit?'#ffe58a':(night?'#2a3560':'#cfefff')}" stroke="${K}" stroke-width="3"/>`}
  x+=w}
 if(o.door)g+=`<rect x="${o.door-50}" y="400" width="100" height="130" rx="8" fill="#8a5a36" stroke="${K}" stroke-width="5"/><circle cx="${o.door+30}" cy="470" r="6" fill="#ffd34d" stroke="${K}" stroke-width="2"/><rect x="${o.door-70}" y="522" width="140" height="18" fill="#c9c2b5" stroke="${K}" stroke-width="4"/>`;
 const sw=snow?'#f4f8ff':(night?'#5e6070':(hot?'#e0c9a0':'#d4ccbc'));
 g+=`<rect x="-10" y="530" width="1300" height="130" fill="${sw}" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<14;i++)g+=`<line x1="${i*100}" y1="532" x2="${i*100-30}" y2="658" stroke="${lc(sw,'#000000',.12)}" stroke-width="3"/>`;
 g+=`<rect x="-10" y="656" width="1300" height="12" fill="${lc(sw,'#000000',.2)}" stroke="${K}" stroke-width="4"/><rect x="-10" y="668" width="1300" height="60" fill="${night?'#3a3a44':(hot?'#5a5258':'#6a6a72')}"/>`;
 g+=`<path d="M0,696 H1280" stroke="#fff" stroke-width="6" stroke-dasharray="50 40" opacity="${snow?0:.8}"/>`;
 if(hot)for(let i=0;i<6;i++){const q=((t*.6+i/6)%1);g+=`<path d="M${80+i*210},${650-q*90} q12,-14 0,-28 q-12,-14 0,-28" stroke="#ff8a3a" stroke-width="5" fill="none" opacity="${1-q}" stroke-linecap="round"/>`}
 if(snow)for(let i=0;i<40;i++){const yy=((i*83)+t*60)%760-20,xx=(i*131+Math.sin(t+i)*20)%1280;g+=`<circle cx="${xx}" cy="${yy}" r="${4+(i%3)*2}" fill="#fff" stroke="#9aa" stroke-width="1"/>`}
 if(o.lamps)for(const lx of o.lamps)g+=lamppost(lx,600,1,night);
 return g}
function lamppost(x,y,s,on){return `<g transform="translate(${x},${y}) scale(${s})">${on?`<path d="M0,-270 L-110,0 L110,0Z" fill="#ffe58a" opacity=".28"/>`:''}<rect x="-7" y="-280" width="14" height="280" fill="#55606e" stroke="${K}" stroke-width="4"/><path d="M-30,-280 L30,-280 L18,-306 L-18,-306Z" fill="#7a8592" stroke="${K}" stroke-width="4"/><circle cx="0" cy="-274" r="10" fill="${on?'#fff6a0':'#ccc'}" stroke="${K}" stroke-width="3"/></g>`}
function stairs(t,o={}){let g=`<rect width="1280" height="720" fill="${o.dark?'#7a6a5a':'#d9c7a8'}"/>`;
 g+=`<rect x="0" y="0" width="1280" height="60" fill="${lc('#d9c7a8','#000000',.15)}"/>`;
 let d='M1280,40 ';for(let i=0;i<9;i++){const xx=1280-i*110,yy=40+i*60;d+=`L${xx},${yy} L${xx-110},${yy} `}d+='L290,600 L1280,600Z';
 g+=`<path d="${d}" fill="#b49a7c" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M1280,40 L290,600" stroke="${K}" stroke-width="3" opacity=".3"/>`;
 g+=`<rect x="-10" y="600" width="1300" height="130" fill="#8f7a64" stroke="${K}" stroke-width="5"/>`;
 g+=`<path d="M60,590 L80,420 L420,420 L440,590Z" fill="#c9a06a" stroke="${K}" stroke-width="5"/><path d="M80,420 L140,370 L360,370 L420,420" fill="#b48a56" stroke="${K}" stroke-width="5"/>`;
 g+=`<ellipse cx="580" cy="640" rx="330" ry="50" fill="#7fb0d8" stroke="${K}" stroke-width="5"/><path d="M300,640 q140,-20 280,0 q140,20 280,0" stroke="#5a8fbf" stroke-width="5" fill="none"/>`;
 return g}
function park(t,o={}){let g=`<rect width="1280" height="720" fill="${o.night?'#1d2650':'#a8e0ff'}"/>`;if(o.night)g+=stars(t,30)+moon(1080,110,40);else g+=`<circle cx="1080" cy="110" r="50" fill="#fff3a6" stroke="${K}" stroke-width="4"/>`;
 g+=`<path d="M0,460 C300,420 900,440 1280,450 V720 H0Z" fill="${o.night?'#2f4a3a':'#8fcf6a'}" stroke="${K}" stroke-width="5"/>`;
 for(const [tx,ts] of [[120,1],[1160,.9]])g+=`<g transform="translate(${tx},470) scale(${ts})"><rect x="-16" y="-160" width="32" height="160" fill="#8a5a36" stroke="${K}" stroke-width="5"/><circle cy="-200" r="90" fill="${o.night?'#24402a':'#5fae4a'}" stroke="${K}" stroke-width="5"/><circle cx="-30" cy="-226" r="30" fill="${o.night?'#2c4a30':'#7cc45e'}"/></g>`;
 return g}
// ================= nesneler =================
function person(x,y,s,c='#5aa5c9',o={}){const tt=o.t||0;const sk=o.skin||'#f3c9a0';let arm='';
 if(o.wave)arm=`<path d="M30,-160 L70,${-220+Math.sin(tt*8)*10}" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M30,-160 L70,${-220+Math.sin(tt*8)*10}" stroke="${sk}" stroke-width="10" stroke-linecap="round"/>`;
 if(o.point)arm=`<path d="M30,-160 L110,-150" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M30,-160 L110,-150" stroke="${o.coat?'#fff':c}" stroke-width="10" stroke-linecap="round"/><path d="M108,-150 L140,-148" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M108,-150 L140,-148" stroke="${sk}" stroke-width="5" stroke-linecap="round"/>`;
 if(o.give)arm=`<path d="M30,-150 L96,-120" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M30,-150 L96,-120" stroke="${o.coat?'#fff':c}" stroke-width="10" stroke-linecap="round"/>`;
 const face=o.angry?`<path d="M-18,-226 l14,6 M18,-226 l-14,6" stroke="${K}" stroke-width="4" stroke-linecap="round"/><path d="M-10,-192 q10,-8 20,0" stroke="${K}" stroke-width="4" fill="none"/>`:(o.talk?`<ellipse cx="0" cy="-194" rx="7" ry="${3+Math.abs(Math.sin(tt*10))*6}" fill="${K}"/>`:`<path d="M-10,-198 q10,${o.smile?12:6} 20,0" stroke="${K}" stroke-width="3.5" fill="none"/>`);
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})">${arm}<circle cy="-210" r="30" fill="${sk}" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="${o.hair||'#5a3a22'}"/>${o.scarf?`<path d="M-32,-222 Q0,-256 32,-222 L34,-200 Q0,-236 -34,-200Z" fill="${o.scarf}" stroke="${K}" stroke-width="3"/>`:''}<circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/>${face}<rect x="-34" y="-178" width="68" height="110" rx="22" fill="${o.coat?'#fff':c}" stroke="${K}" stroke-width="5"/>${o.coat?`<path d="M0,-176 V-70" stroke="#ccc" stroke-width="3"/><rect x="8" y="-150" width="20" height="20" fill="#fff" stroke="#e04f5f" stroke-width="2"/><path d="M18,-147 v14 M11,-140 h14" stroke="#e04f5f" stroke-width="4"/>`:''}${o.apron?`<rect x="-26" y="-160" width="52" height="90" rx="8" fill="#fff" stroke="${K}" stroke-width="3"/>`:''}<path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
function car(x,y,s,c='#e04f5f'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-120,-30 L-110,-70 Q-100,-90 -60,-92 L40,-92 Q70,-90 90,-60 L130,-50 Q150,-46 150,-20 L150,-10 L-120,-10Z" fill="${c}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-90,-62 L-80,-84 L-20,-84 L-20,-62Z M0,-62 L0,-84 L36,-84 Q56,-82 70,-62Z" fill="#cfeaff" stroke="${K}" stroke-width="4"/><circle cx="-70" cy="-8" r="26" fill="#333" stroke="${K}" stroke-width="5"/><circle cx="90" cy="-8" r="26" fill="#333" stroke="${K}" stroke-width="5"/><circle cx="-70" cy="-8" r="9" fill="#bbb"/><circle cx="90" cy="-8" r="9" fill="#bbb"/><circle cx="146" cy="-36" r="8" fill="#fff6a0" stroke="${K}" stroke-width="3"/></g>`}
function bowl(x,y,s,fill){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-34 L60,-34 L46,0 L-46,0Z" fill="#3a8fd5" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>${fill==='water'?`<ellipse cx="0" cy="-34" rx="56" ry="10" fill="#bfe6ff" stroke="${K}" stroke-width="3"/>`:(fill?`<ellipse cx="0" cy="-36" rx="54" ry="12" fill="#b07a42" stroke="${K}" stroke-width="3"/>${[-30,-10,10,30].map(i=>`<circle cx="${i}" cy="-42" r="8" fill="#8a5a2a" stroke="${K}" stroke-width="2"/>`).join('')}`:`<ellipse cx="0" cy="-34" rx="56" ry="10" fill="#2a6aa5" stroke="${K}" stroke-width="3"/>`)}</g>`}
function bone(x,y,s,r=0){return `<g transform="translate(${x},${y}) scale(${s}) rotate(${r})"><path d="M-50,-8 H50 M-50,8 H50" stroke="${K}" stroke-width="5"/><rect x="-50" y="-10" width="100" height="20" fill="#fffaf0" stroke="${K}" stroke-width="4"/><circle cx="-54" cy="-12" r="14" fill="#fffaf0" stroke="${K}" stroke-width="4"/><circle cx="-54" cy="12" r="14" fill="#fffaf0" stroke="${K}" stroke-width="4"/><circle cx="54" cy="-12" r="14" fill="#fffaf0" stroke="${K}" stroke-width="4"/><circle cx="54" cy="12" r="14" fill="#fffaf0" stroke="${K}" stroke-width="4"/><rect x="-46" y="-9" width="92" height="18" fill="#fffaf0"/></g>`}
function shoe(x,y,s,r=0){return `<g transform="translate(${x},${y}) scale(${s}) rotate(${r})"><path d="M-70,0 L-66,-50 Q-40,-56 -20,-40 L40,-24 Q76,-16 76,0Z" fill="#d94f4f" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><rect x="-72" y="-6" width="150" height="12" rx="5" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M-30,-40 l10,10 M-14,-34 l10,10" stroke="#fff" stroke-width="4"/></g>`}
function stick(x,y,s,r=0){return `<g transform="translate(${x},${y}) scale(${s}) rotate(${r})"><path d="M-80,0 L80,0 M20,0 L46,-24" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-80,0 L80,0 M20,0 L46,-24" stroke="#9a6a3a" stroke-width="10" stroke-linecap="round"/></g>`}
function smell(x1,y1,x2,y2,t,a,col){if(t<a)return '';const p=ph(t,a,a+1);let d=`M${x1},${y1}`;const n=8;for(let i=1;i<=n*p;i++){const q=i/n;const xx=lerp(x1,x2,q),yy=lerp(y1,y2,q)+Math.sin(q*12+t*4)*18;d+=` L${xx.toFixed(1)},${yy.toFixed(1)}`}
 return `<path d="${d}" fill="none" stroke="${K}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/><path d="${d}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`}
function soundw(x,y,s,t,a,col='#fff',dir=1){if(t<a)return '';let g='';for(let i=0;i<3;i++){const q=((t-a)*.9+i/3)%1;g+=`<path d="M0,${-30-q*60} A${30+q*60},${30+q*60} 0 0 1 0,${30+q*60}" fill="none" stroke="${col}" stroke-width="7" opacity="${1-q}" transform="translate(${q*40},0)"/>`}return `<g transform="translate(${x},${y}) scale(${s*dir},${s})">${g}</g>`}
function zz(x,y,s,t,a){if(t<a)return '';let g='';for(let i=0;i<3;i++){const q=((t-a)*.5+i/3)%1;g+=`<text x="${x+q*60}" y="${y-q*120}" font-size="${(30+q*30)*s}" fill="#fff" stroke="${K}" stroke-width="3" paint-order="stroke" opacity="${1-q}">Z</text>`}return g}
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function noseprint(x,y,s,t,a){const p=pop(t,a);if(p<=0)return '';let g=`<path d="M-110,-40 Q-110,-100 0,-100 Q110,-100 110,-40 Q110,60 0,90 Q-110,60 -110,-40Z" fill="#3a3330" stroke="${K}" stroke-width="6"/>`;
 for(let i=0;i<34;i++){const xx=-80+(i%7)*27+((Math.floor(i/7))%2)*13,yy=-70+Math.floor(i/7)*30;if(Math.abs(xx)>95-Math.max(0,yy)*.6)continue;g+=`<path d="M${xx-10},${yy} l10,-9 l10,9 l-10,9Z" fill="#5a504c" stroke="#222" stroke-width="2"/>`}
 g+=`<ellipse cx="-44" cy="-6" rx="22" ry="16" fill="#111"/><ellipse cx="44" cy="-6" rx="22" ry="16" fill="#111"/><path d="M0,30 V86" stroke="#111" stroke-width="5"/>`;
 return `<g transform="translate(${x},${y}) scale(${s*p})">${g}</g>`}
function bignose(x,y,s,t){const w=Math.sin(t*9)*.04;return `<g transform="translate(${x},${y}) scale(${s*(1+w)},${s})"><path d="M-130,-40 Q-130,-110 0,-110 Q130,-110 130,-40 Q130,70 0,100 Q-130,70 -130,-40Z" fill="#3a3330" stroke="${K}" stroke-width="6"/><ellipse cx="-50" cy="-10" rx="26" ry="20" fill="#111"/><ellipse cx="50" cy="-10" rx="26" ry="20" fill="#111"/><ellipse cx="-50" cy="-70" rx="40" ry="14" fill="#fff" opacity=".35"/><path d="M0,30 V96" stroke="#111" stroke-width="6"/></g>`}
function ferry(x,y,s,t){const b=Math.sin(t*2)*4;return `<g transform="translate(${x},${y+b}) scale(${s})"><path d="M-260,-40 L260,-40 L220,40 L-230,40Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><rect x="-250" y="-10" width="490" height="16" fill="#e04f5f"/><rect x="-180" y="-130" width="340" height="90" rx="10" fill="#f6f6f0" stroke="${K}" stroke-width="5"/>${[0,1,2,3,4].map(i=>`<rect x="${-160+i*64}" y="-112" width="44" height="40" rx="6" fill="#cfefff" stroke="${K}" stroke-width="3"/>`).join('')}<rect x="-30" y="-200" width="50" height="72" fill="#e04f5f" stroke="${K}" stroke-width="5"/><rect x="-30" y="-200" width="50" height="16" fill="${K}"/></g>`}
function metro(x,y,s){let w='';for(let i=0;i<6;i++)w+=`<rect x="${-260+i*90}" y="-150" width="60" height="64" rx="8" fill="#cfefff" stroke="${K}" stroke-width="4"/>`;return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-300" y="-190" width="600" height="180" rx="30" fill="#e8eef4" stroke="${K}" stroke-width="6"/>${w}<rect x="-300" y="-70" width="600" height="18" fill="#e04f5f"/><rect x="-40" y="-150" width="80" height="140" fill="#b9c7d8" stroke="${K}" stroke-width="4"/><circle cx="-220" cy="-4" r="16" fill="#333" stroke="${K}" stroke-width="4"/><circle cx="220" cy="-4" r="16" fill="#333" stroke="${K}" stroke-width="4"/></g>`}
function tram(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-220 L0,-260 M-30,-260 H30" stroke="${K}" stroke-width="6"/><rect x="-200" y="-220" width="400" height="200" rx="20" fill="#e04f5f" stroke="${K}" stroke-width="6"/>${[0,1,2,3].map(i=>`<rect x="${-180+i*92}" y="-196" width="72" height="70" rx="8" fill="#cfefff" stroke="${K}" stroke-width="4"/>`).join('')}<rect x="-200" y="-110" width="400" height="20" fill="#fff"/><circle cx="-130" cy="-14" r="18" fill="#333" stroke="${K}" stroke-width="4"/><circle cx="130" cy="-14" r="18" fill="#333" stroke="${K}" stroke-width="4"/></g>`}
function house(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-160" y="-220" width="320" height="220" fill="#f6e0b0" stroke="${K}" stroke-width="6"/><path d="M-190,-210 L0,-360 L190,-210Z" fill="#d9634f" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><rect x="-40" y="-130" width="80" height="130" fill="#8a5a36" stroke="${K}" stroke-width="5"/><rect x="-130" y="-170" width="70" height="60" fill="#ffe58a" stroke="${K}" stroke-width="4"/><rect x="60" y="-170" width="70" height="60" fill="#ffe58a" stroke="${K}" stroke-width="4"/><rect x="90" y="-330" width="34" height="70" fill="#a05040" stroke="${K}" stroke-width="4"/>${[0,1].map(i=>{const q=((t*.4+i/2)%1);return `<circle cx="${107+q*30}" cy="${-340-q*90}" r="${12+q*14}" fill="#ddd" opacity="${1-q}"/>`}).join('')}</g>`}
function choco(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-70" y="-46" width="140" height="92" rx="8" fill="#6a3a1a" stroke="${K}" stroke-width="5"/>${[0,1,2,3,4,5].map(i=>`<rect x="${-60+(i%3)*42}" y="${-36+Math.floor(i/3)*40}" width="36" height="34" rx="4" fill="#7e4824" stroke="#4a2410" stroke-width="3"/>`).join('')}<rect x="-74" y="10" width="148" height="40" fill="#e04f5f" stroke="${K}" stroke-width="4"/></g>`}
function grapes(x,y,s){let g=`<path d="M0,-80 q10,-20 30,-26" stroke="#5a8a3a" stroke-width="8" fill="none" stroke-linecap="round"/>`;const P=[[-30,-50],[0,-54],[30,-50],[-16,-22],[16,-22],[-34,-20],[34,-20],[0,8],[-18,34],[18,34],[0,60]];for(const [a,b] of P)g+=`<circle cx="${a}" cy="${b}" r="20" fill="#7a3a9a" stroke="${K}" stroke-width="4"/>`;return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function rubble(x,y,s){let g='';const C=['#a8a09a','#8a827c','#c4bcb4'];for(let i=0;i<14;i++){const xx=-260+(i*41)%520,yy=-((i*29)%110);g+=`<path d="M${xx-50},${yy} L${xx-30},${yy-50} L${xx+30},${yy-60} L${xx+56},${yy}Z" fill="${C[i%3]}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`}
 g+=`<path d="M-200,-40 L200,-110" stroke="${K}" stroke-width="16"/><path d="M-200,-40 L200,-110" stroke="#9a6a3a" stroke-width="9"/>`;return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function newspaper(x,y,s,t,a){const p=pop(t,a);if(p<=0)return '';return `<g transform="translate(${x},${y}) scale(${s*p}) rotate(-6)"><rect x="-150" y="-110" width="300" height="220" fill="#fffdf6" stroke="${K}" stroke-width="6"/><text x="0" y="-60" text-anchor="middle" font-size="36" fill="${K}">MAHALLE</text><rect x="-130" y="-40" width="120" height="80" fill="#e0a95a" stroke="${K}" stroke-width="3"/>${[0,1,2,3,4].map(i=>`<rect x="10" y="${-38+i*18}" width="120" height="8" fill="#bbb"/>`).join('')}<rect x="-130" y="56" width="260" height="8" fill="#bbb"/><rect x="-130" y="76" width="200" height="8" fill="#bbb"/></g>`}
function wolf(x,y,s,t,o={}){return dog(x,y,s,t,{col:'#8f8e94',belly:'#d6d4d8',wolf:1,tail:'down',...o})}
function fire(x,y,s,t){const f=Math.sin(t*12)*6;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,0 L60,-20 M-60,-20 L60,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-60,0 L60,-20 M-60,-20 L60,0" stroke="#8a5a36" stroke-width="10" stroke-linecap="round"/><path d="M-40,-10 Q-50,-70 ${-10+f},-130 Q10,-90 20,-110 Q50,-60 40,-10Z" fill="#ff8a3a" stroke="${K}" stroke-width="5"/><path d="M-20,-14 Q-24,-50 ${0+f*.5},-80 Q24,-50 20,-14Z" fill="#ffd34d"/></g>`}
function cave(t){let g=`<rect width="1280" height="720" fill="#2a2040"/>`+stars(t,40)+`<path d="M0,500 C300,470 900,480 1280,490 V720 H0Z" fill="#4a5a3a" stroke="${K}" stroke-width="5"/>`;g+=`<path d="M-20,520 L-20,140 Q160,40 340,180 L380,520Z" fill="#6a5a4a" stroke="${K}" stroke-width="6"/><path d="M60,520 Q80,300 200,280 Q300,300 300,520Z" fill="#1a1420" stroke="${K}" stroke-width="5"/>`;return g}
function earTag(x,y,s,t,a){const p=pop(t,a);if(p<=0)return '';return `<g transform="translate(${x},${y}) scale(${s*p})"><path d="M-80,-60 Q0,-90 80,-60 L80,60 Q0,90 -80,60Z" fill="#ffd34d" stroke="${K}" stroke-width="6"/><circle cx="0" cy="-50" r="12" fill="#fff" stroke="${K}" stroke-width="4"/><text y="20" text-anchor="middle" font-size="44" fill="${K}">034</text><text y="56" text-anchor="middle" font-size="24" fill="${K}">AŞILI</text></g>`}
function syringe(x,y,s,r=0){return `<g transform="translate(${x},${y}) scale(${s}) rotate(${r})"><rect x="-60" y="-14" width="100" height="28" rx="5" fill="#dff4ff" stroke="${K}" stroke-width="4"/><rect x="-54" y="-10" width="60" height="20" fill="#7fd0a0"/><path d="M40,0 H80" stroke="${K}" stroke-width="4"/><rect x="-80" y="-6" width="20" height="12" fill="#999" stroke="${K}" stroke-width="3"/><rect x="-90" y="-20" width="10" height="40" fill="#999" stroke="${K}" stroke-width="3"/></g>`}
function sunIcon(x,y,s,t){let g=`<circle r="60" fill="#ffd34d" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<8;i++){const a=i/8*Math.PI*2+t*.5;g+=`<line x1="${Math.cos(a)*76}" y1="${Math.sin(a)*76}" x2="${Math.cos(a)*104}" y2="${Math.sin(a)*104}" stroke="#f0a030" stroke-width="9" stroke-linecap="round"/>`}return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function drops(x,y,s,t){let g='';for(let i=0;i<3;i++){const q=((t*.8+i/3)%1);g+=`<path d="M${i*26-26},${q*40} q8,12 0,18 q-8,-6 0,-18Z" fill="#7fc8ff" stroke="${K}" stroke-width="2" opacity="${1-q}"/>`}return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function faceCard(x,y,s,t,a,angry){const p=pop(t,a);if(p<=0)return '';return `<g transform="translate(${x},${y}) scale(${s*p})"><rect x="-120" y="-150" width="240" height="300" rx="24" fill="#fffdf6" stroke="${K}" stroke-width="6"/>${person(0,260,1.1,angry?'#e04f5f':'#5cb85c',{angry,smile:!angry,hair:'#2b1a10'})}</g>`}
function cupDish(x,y,s,lbl){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-50,0 L-40,-70 L40,-70 L50,0Z" fill="#c9883a" stroke="${K}" stroke-width="5" transform="scale(1,-1) translate(0,70)"/><text y="-80" text-anchor="middle" font-size="40" fill="${K}">${lbl||''}</text></g>`}
function cat(x,y,s,t,op=1){const tw=Math.sin(t*3)*10;return `<g transform="translate(${x},${y}) scale(${s})" opacity="${op}"><path d="M-50,-30 Q-90,-${60+tw} -70,-110" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M-50,-30 Q-90,-${60+tw} -70,-110" fill="none" stroke="#9a9aa2" stroke-width="7" stroke-linecap="round"/><ellipse cx="0" cy="-40" rx="56" ry="34" fill="#9a9aa2" stroke="${K}" stroke-width="5"/><path d="M-36,-14 V0 M36,-14 V0" stroke="${K}" stroke-width="14" stroke-linecap="round"/><circle cx="50" cy="-84" r="30" fill="#9a9aa2" stroke="${K}" stroke-width="5"/><path d="M28,-104 L32,-132 L50,-112Z M56,-112 L72,-132 L76,-102Z" fill="#9a9aa2" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><circle cx="44" cy="-88" r="4" fill="${K}"/><circle cx="62" cy="-88" r="4" fill="${K}"/></g>`}
function LBL(t){if(t<B(8))return 'GİRİŞ';if(t<B(14))return 'SEVİYE 1';if(t<B(21))return 'SEVİYE 2';if(t<B(25))return 'SEVİYE 3';if(t<B(33))return 'SEVİYE 4';if(t<B(38))return 'SEVİYE 5';if(t<B(46))return 'SEVİYE 6';if(t<B(51))return 'SEVİYE 7';if(t<B(55))return 'SEVİYE 8';return 'FİNAL'}
const PUPC=[[DC.sari],[DC.siyah],[DC.beyaz,DC.kahve],[DC.kahve],[DC.krem],[DC.siyah,DC.beyaz]];
function pups(x,y,s,t,o={}){let g='';for(let i=0;i<6;i++){const[c,p]=PUPC[i];const xx=x+(i-2.5)*95*s,yy=y+(i%2)*18*s;if(o.lie)g+=dog(xx,yy,s*.62,t,{baby:1,pose:'lie',col:c,patch:p,eyes:o.eyes,hr:o.eyes===0?14:4,ph:i,flip:i%2&&o.mix});else g+=dog(xx,yy,s*.62,t,{baby:1,col:c,patch:p,pose:o.walk?'walk':'stand',ph:i,flip:i%2&&o.mix,wob:o.wob,eyes:o.eyes,tail:'wag'})}return g}

// ================= sahneler =================
function sIntro(t){let g=street(t,{door:860});g+=dog(560,640,.95,t,{tail:'wag',tongue:.5,happy:1})+dog(900,650,.5,t,{baby:1,col:DC.siyah,patch:DC.beyaz,tail:'wag',flip:1,look:-2});
 g+=big('SOKAK KÖPEĞİ OLARAK DOĞDUN!',640,150,62,t,ST[1]+.2,'#fff');return g}
function sBirth(t){let g='';
 if(t<ST[3]){const C=[[ST[2],640,360,1],[E(2),560,520,1.35]];g+=cam(C,t,stairs(t)+dog(760,640,.8,t,{pose:'lie',col:DC.sari,hr:0,look:-2,flip:1})+pups(470,640,.8,t,{lie:1,eyes:0}));
  g+=card('MERDİVEN ALTI',640,110,46,t,W(2,'merdiven'),{until:W(2,'sıcacık')});if(t>W(2,'sıcacık'))g+=card('SICACIK BİR YIĞIN!',640,110,46,t,W(2,'sıcacık'),{bg:'#ffd34d'})}
 else if(t<ST[4]){g+=bgFlat('#fff1d6','#ffe4b5',t);g+=clock(200,330,.8,t,W(3,'iki ay'));g+=card('≈ 2 AY KARINDA',640,110,46,t,W(3,'iki ay'),{until:W(3,'beş kardeş'),bg:'#ffd34d'});
  for(let i=0;i<6;i++){const p=pop(t,W(3,'seninle')+i*.18);if(p>0){const[c,pp]=PUPC[i];g+=`<g transform="translate(${400+i*140},560) scale(${p})">${dog(0,0,.7,t,{baby:1,col:c,patch:pp,eyes:0,ph:i})}</g>`}}
  if(t>W(3,'beş kardeş'))g+=card('6 KARDEŞ!',640,110,50,t,W(3,'beş kardeş'),{bg:'#ffd34d'})}
 else if(t<ST[5]){g+=bgFlat('#e8f7ff','#d6efff',t);for(let i=0;i<6;i++){const[c,pp]=PUPC[i];g+=dog(220+i*170,560,.75,t,{baby:1,col:c,patch:pp,ph:i,eyes:i%2?0:1});g+=ring(220+i*170,500,t,W(4,'siyah')+i*.2,'#ffd34d',70)}
  g+=card('HEPSİ FARKLI!',640,110,50,t,W(4,'benzemez'),{bg:'#ffd34d'})}
 else if(t<ST[6]){g+=stairs(t,{dark:1});g+=pups(560,620,1.1,t,{lie:1,eyes:0});g+=xmark(420,250,.9,t,W(5,'görebiliyorsun'))+xmark(840,250,.9,t,W(5,'duyabiliyorsun'));
  g+=card('GÖZLER KAPALI',380,110,40,t,W(5,'gözlerin'),{bg:'#bfe6ff'})+card('KULAKLAR KAPALI',900,110,40,t,W(5,'kulakların'),{bg:'#bfe6ff'})}
 else if(t<ST[7]){g+=stairs(t);g+=dog(880,630,.9,t,{pose:'lie',col:DC.sari,flip:1,hr:0});g+=dog(560,630,.7,t,{baby:1,col:DC.siyah,patch:DC.beyaz,eyes:0,pose:'walk',wob:.08,ph:1});
  g+=smell(870,520,640,520,t,W(6,'kokusunu'),'#ffb3d9');if(t>W(6,'sıcaklığını'))g+=`<circle cx="880" cy="560" r="${70+Math.sin(t*4)*8}" fill="#ff8a3a" opacity=".25"/>`;
  g+=card('BURUN VE TEN ÇALIŞIYOR',640,110,42,t,W(6,'burnun'),{until:W(6,'sütünü')});if(t>W(6,'sütünü'))g+=card('SÜTÜ BUL!',640,110,50,t,W(6,'sütünü'),{bg:'#ffd34d'})}
 else{g+=stairs(t);g+=dog(780,630,.95,t,{pose:'lie',col:DC.sari,flip:1,hr:t>W(7,'yalayarak')&&t<W(7,'sizi')?30:0,tongue:t>W(7,'yalayarak')&&t<W(7,'sizi')?.6:0});g+=pups(420,640,.8,t,{lie:1,eyes:0});
  if(t>W(7,'yalayarak'))g+=heart(620,330,1,t,W(7,'yalayarak'));g+=card('YALA, TEMİZLE',640,110,46,t,W(7,'yalayarak'),{until:W(7,'saklıyor')});if(t>W(7,'saklıyor'))g+=card('GİZLİ VE GÜVENDE',640,110,46,t,W(7,'saklıyor'),{bg:'#bff0d8'})}
 return g}
function sGrow(t){let g='';
 if(t<ST[9]){const bl=1-ph(t,W(8,'yavaş'),W(8,'renkli')+.5);g+=`<defs><filter id="blr"><feGaussianBlur stdDeviation="${(bl*14).toFixed(1)}"/></filter></defs><g filter="url(#blr)" opacity="${lerp(1,.6,bl)}">${street(t,{door:860})}${dog(640,640,1,t,{pose:'sit',col:DC.sari,look:-2,happy:1})}</g>`;
  if(bl>0)g+=`<rect width="1280" height="720" fill="#000" opacity="${(bl*.35).toFixed(2)}"/>`;
  g+=card('2 HAFTALIK',640,110,50,t,W(8,'İki'),{until:W(8,'gözlerin'),bg:'#ffd34d'});if(t>W(8,'gözlerin'))g+=card('GÖZLER AÇILIYOR!',640,110,48,t,W(8,'gözlerin'),{until:W(8,'renkli')});if(t>W(8,'renkli'))g+=card('RENKLİ BİR OYUN ALANI',640,110,44,t,W(8,'renkli'),{bg:'#bff0d8'})}
 else if(t<ST[10]){g+=stairs(t);const p=ph(t,W(9,'ilk adım')-.4,E(9));g+=dog(lerp(300,820,p),640,.9,t,{baby:1,col:DC.siyah,patch:DC.beyaz,pose:p>0&&p<1?'walk':'stand',wob:.1,ears:'up',twitch:1});
  g+=soundw(280,380,1,t,W(9,'kulakların'),'#fff',-1);g+=card('3 HAFTALIK',640,110,50,t,W(9,'Üç'),{until:W(9,'kulakların'),bg:'#ffd34d'});if(t>W(9,'kulakların'))g+=card('KULAKLAR AÇILDI',640,110,46,t,W(9,'kulakların'),{until:W(9,'ilk adım')});if(t>W(9,'ilk adım'))g+=card('İLK ADIMLAR!',640,110,50,t,W(9,'ilk adım'),{bg:'#bff0d8'})}
 else if(t<ST[11]){g+=stairs(t);const j=Math.sin(t*8);g+=dog(520+j*20,640,.85,t,{baby:1,col:DC.sari,bark:j>.3,tail:'wag'})+dog(760-j*20,640,.85,t,{baby:1,col:DC.kahve,flip:1,tail:'wag',bark:j<-.3});if(Math.abs(j)>.9)g+=spark(640,400,.8,t,t-.05);
  g+=card('GÜREŞ OYUNU',640,110,48,t,W(10,'güreşip'),{until:W(10,'öğrenmenin')});if(t>W(10,'öğrenmenin'))g+=card('NE KADAR SERT? ÖĞREN!',640,110,44,t,W(10,'öğrenmenin'),{bg:'#ffd34d'})}
 else if(t<ST[12]){g+=bgFlat('#fff1d6','#ffe4b5',t);g+=dogHead(420,430,3.4,t,{col:DC.sari,bark:1,baby:1});for(let i=0;i<5;i++){const p=pop(t,W(11,'sivri')+i*.15);if(p>0)g+=`<path d="M${515+i*28},${528} l12,${26*p} l12,-${26*p}Z" fill="#fff" stroke="${K}" stroke-width="3"/>`}
  g+=card('4 HAFTALIK',640,110,50,t,W(11,'Dört'),{until:W(11,'süt'),bg:'#ffd34d'});if(t>W(11,'süt'))g+=card('SÜT DİŞLERİ',920,110,48,t,W(11,'süt'))+ring(660,520,t,W(11,'sivri'),'#ffd34d',80)}
 else if(t<ST[13]){g+=street(t,{door:300});g+=bowl(640,640,1.1,'food');g+=dog(420,650,.9,t,{col:DC.sari,sniff:1,tail:'wag'})+dog(820,650,.75,t,{baby:1,col:DC.siyah,patch:DC.beyaz,flip:1,sniff:1,tail:'wag'});
  g+=card('8 HAFTALIK',640,110,50,t,W(12,'Sekiz'),{until:W(12,'sütten'),bg:'#ffd34d'});if(t>W(12,'sütten'))g+=card('SÜTTEN KESİLDİN',640,110,46,t,W(12,'sütten'),{until:W(12,'tatmaya')});if(t>W(12,'tatmaya'))g+=card('YENİ TATLAR!',640,110,50,t,W(12,'tatmaya'),{bg:'#bff0d8'})}
 else{g+=street(t);const cx=((t-ST[12])*260)%1800-300;g+=car(cx,700,1);g+=`<path d="M780,530 L1280,530 L1280,656 L780,656Z" fill="#000" opacity=".15"/>`;g+=dog(940,640,.85,t,{pose:'lie',col:DC.sari,hr:0})+dog(1120,640,.6,t,{baby:1,pose:'lie',col:DC.siyah,patch:DC.beyaz});
  if(t>W(13,'arabalardan'))g+=xmark(cx+20,500,.7,t,W(13,'arabalardan'));g+=card('ARABALARDAN UZAK DUR!',640,110,44,t,W(13,'arabalardan'),{until:W(13,'gölgede'),bg:'#ffb3b3'});if(t>W(13,'gölgede'))g+=card('GÖLGEDE DİNLEN',640,110,46,t,W(13,'gölgede'),{bg:'#bff0d8'})+sunIcon(200,200,.8,t)}
 return g}
function sNose(t){let g='';
 if(t<ST[15]){g+=rays('#ffe9b0','#ffd88a',t);g+=bignose(640,420,1.7,t);g+=big('SÜPER BURUN!',640,150,72,t,W(14,'burnun'),'#ffd34d')}
 else if(t<ST[16]){g+=bgFlat('#e8f7ff','#d6efff',t);g+=dogHead(340,420,2,t,{col:DC.sari,sniff:1});g+=person(980,640,1.4,'#5aa5c9',{hair:'#444'});
  const a=W(15,'yüz milyon'),b=W(15,'birkaç milyonu');for(let i=0;i<30;i++){const p=pop(t,a+i*.05);if(p>0)g+=`<circle cx="${180+(i%10)*34}" cy="${190+Math.floor(i/10)*34}" r="${12*p}" fill="#ffb3d9" stroke="${K}" stroke-width="2"/>`}
  if(t>b)for(let i=0;i<2;i++)g+=`<circle cx="${960+i*34}" cy="${240}" r="${12*pop(t,b+i*.1)}" fill="#ffb3d9" stroke="${K}" stroke-width="2"/>`;
  g+=card('YÜZ MİLYONLARCA',340,110,40,t,a,{bg:'#ffd34d'});if(t>b)g+=card('BİRKAÇ MİLYON',980,110,40,t,b);if(t>W(15,'binlerce'))g+=card('BİNLERCE KAT DAHA İYİ!',640,660,40,t,W(15,'binlerce'),{bg:'#bff0d8'})}
 else if(t<ST[17]){g+=bgFlat('#e8f7ff','#d6efff',t);g+=bignose(640,420,1.5,t);for(let i=0;i<14;i++){const q=((t-ST[16])*.5+i/14)%1;const xx=lerp(i%2?1300:-20,640+(i%2?60:-60),q),yy=200+(i*47)%420;g+=`<circle cx="${xx}" cy="${yy+Math.sin(q*9)*20}" r="10" fill="${['#ffb3d9','#bff0d8','#ffd34d'][i%3]}" stroke="${K}" stroke-width="2" opacity="${1-q*.6}"/>`}
  g+=card('ISLAK BURUN',640,110,48,t,W(16,'Islak'),{until:W(16,'yakalamana'),bg:'#bfe6ff'});if(t>W(16,'yakalamana'))g+=card('KOKU YAKALAYICI!',640,110,48,t,W(16,'yakalamana'),{bg:'#ffd34d'})}
 else if(t<ST[18]){g+=street(t,{lamps:[1000]});g+=dog(820,640,.9,t,{sniff:1,col:DC.sari});g+=smell(200,520,900,600,t,W(17,'köpeğin'),'#ffd34d')+smell(260,620,900,610,t,W(17,'kedinin'),'#ffb3d9');
  if(t>W(17,'köpeğin'))g+=dog(160,500,.35,t,{col:DC.kahve,op:.5});if(t>W(17,'kedinin'))g+=cat(260,640,.8,t,.55);
  g+=card('DÜN KİM GEÇTİ?',640,110,48,t,W(17,'dün'),{bg:'#ffd34d'})}
 else if(t<ST[19]){g+=street(t);g+=dog(440,640,.9,t,{sniff:1,col:DC.sari,tail:'wag'});g+=newspaper(880,330,1.2,t,W(18,'gazetesini'));g+=card('SABAH YÜRÜYÜŞÜ',640,110,46,t,W(18,'sabah'),{until:W(18,'gazetesini')});if(t>W(18,'gazetesini'))g+=card('MAHALLENİN GAZETESİ!',640,110,46,t,W(18,'gazetesini'),{bg:'#ffd34d'})}
 else if(t<ST[20]){g+=bgFlat('#e8f7ff','#d6efff',t);g+=noseprint(400,420,1.6,t,ST[19]+.2);g+=`<g transform="translate(900,420)"><ellipse rx="110" ry="140" fill="#fffdf6" stroke="${K}" stroke-width="5"/>${[1,2,3,4,5,6].map(i=>`<path d="M${-i*13},40 C${-i*14},${-i*18} ${i*14},${-i*18} ${i*13},${30+i*4}" fill="none" stroke="#8a6a4a" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`;
  g+=card('PARMAK İZİ GİBİ',640,110,46,t,W(19,'parmak'),{until:W(19,'her köpeğin')});if(t>W(19,'her köpeğin'))g+=card('HER BURUN FARKLI!',640,110,48,t,W(19,'her köpeğin'),{bg:'#ffd34d'})}
 else{g+=bgFlat('#d8dde4','#c4ccd6',t);g+=rubble(640,640,1.3);g+=dog(380,560,.85,t,{col:DC.sari,sniff:1,tail:'wag'})+`<rect x="330" y="444" width="110" height="26" rx="6" fill="#e04f5f" stroke="${K}" stroke-width="4"/>`;
  g+=person(1020,660,1.2,'#ff8a3a',{hair:'#444',wave:1,t});if(t>W(20,'bulabiliyor'))g+=ring(700,520,t,W(20,'bulabiliyor'),'#ffd34d',90)+tick(700,330,1,t,W(20,'bulabiliyor')+.3);
  g+=card('ARAMA KURTARMA KÖPEĞİ',640,110,44,t,W(20,'eğitimli'),{bg:'#bff0d8'})}
 return g}
function sSense(t){let g='';
 if(t<ST[22]){g+=street(t);g+=dog(500,640,.95,t,{pose:'sit',col:DC.sari,ears:'up',twitch:1});g+=soundw(820,330,1.2,t,W(21,'tiz'),'#ffd34d',-1);g+=person(1040,640,1.2,'#5aa5c9',{hair:'#444'})+`<g transform="translate(1000,450) rotate(-20)"><rect x="-30" y="-8" width="60" height="16" rx="6" fill="#c9d2dc" stroke="${K}" stroke-width="4"/></g>`;
  if(t>W(21,'insanların'))g+=qmark(1040,300,.6,t,W(21,'duyamadığı'));g+=card('SÜPER KULAKLAR',640,110,46,t,W(21,'Kulakların'),{until:W(21,'tiz')});if(t>W(21,'tiz'))g+=card('ÇOK TİZ SESLER!',640,110,48,t,W(21,'tiz'),{bg:'#ffd34d'})}
 else if(t<ST[23]){g+=park(t);const tr=Math.sin((t-ST[22])*2)>0;g+=dogHead(640,440,2.6,t,{col:DC.sari,ears:tr?'back':'up',look:tr?-4:4});g+=soundw(tr?300:980,380,1,t,ST[22]+.3,'#fff',tr?-1:1);
  g+=card('KULAKLARI ÇEVİR!',640,110,48,t,W(23-1,'çevirerek'),{until:W(22,'hışırtıyı')});if(t>W(22,'hışırtıyı'))g+=card('EN KÜÇÜK HIŞIRTI',640,110,46,t,W(22,'hışırtıyı'),{bg:'#bfe6ff'})}
 else if(t<ST[24]){const L=`<svg x="40" y="190" width="580" height="380" viewBox="0 0 1280 720"><g>${park(t)}${dog(640,640,1,t,{col:'#e04f5f'})}<rect x="200" y="520" width="160" height="80" fill="#5cb85c" stroke="${K}" stroke-width="5"/></g></svg>`;
  const R=`<svg x="660" y="190" width="580" height="380" viewBox="0 0 1280 720"><g filter="url(#dogv)">${park(t)}${dog(640,640,1,t,{col:'#e04f5f'})}<rect x="200" y="520" width="160" height="80" fill="#5cb85c" stroke="${K}" stroke-width="5"/></g></svg>`;
  g+=bgFlat('#fff1d6','#ffe4b5',t)+`<defs><filter id="dogv"><feColorMatrix type="matrix" values="0.55 0.45 0 0 0  0.55 0.45 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0"/></filter></defs>`+L+(t>W(23,'mavi')?R:'')+`<rect x="40" y="190" width="580" height="380" fill="none" stroke="${K}" stroke-width="6"/>`+(t>W(23,'mavi')?`<rect x="660" y="190" width="580" height="380" fill="none" stroke="${K}" stroke-width="6"/>`:'');
  g+=card('İNSAN',330,620,40,t,ST[23]+.2)+card('KÖPEK',950,620,40,t,W(23,'mavi'),{bg:'#ffd34d'});g+=card('FARKLI RENKLER',640,110,46,t,W(23,'farklı'),{until:W(23,'kırmızıyla')});if(t>W(23,'kırmızıyla'))g+=card('KIRMIZI-YEŞİL KARIŞIR',640,110,44,t,W(23,'kırmızıyla'),{bg:'#ffb3b3'})}
 else{g+=street(t,{night:1,lamps:[300,980]});g+=dog(640,640,.95,t,{pose:'walk',col:DC.sari});g+=`<circle cx="${640+.95*140}" cy="${640-.95*190}" r="30" fill="#fff6a0" opacity="${.4+Math.sin(t*5)*.2}"/>`;g+=card('KARANLIKTA DAHA İYİ!',640,110,46,t,W(24,'karanlıkta'),{bg:'#bfe6ff'})}
 return g}
function sTeen(t){let g='';
 if(t<ST[26]){g+=bgFlat('#fff1d6','#ffe4b5',t);g+=dogHead(400,420,3,t,{col:DC.siyah,patchEye:DC.beyaz,bark:1});const a=W(25,'güçlü');
  for(let i=0;i<5;i++){const big2=t>a;const p=big2?pop(t,a+i*.15):1;g+=`<path d="M${540+i*34},500 l${big2?16:10},${(big2?36:20)*p} l${big2?16:10},-${(big2?36:20)*p}Z" fill="#fff" stroke="${K}" stroke-width="3"/>`}
  g+=card('4 AYLIK',640,110,50,t,W(25,'Dört'),{until:W(25,'dökülüp'),bg:'#ffd34d'});if(t>W(25,'dökülüp'))g+=card('YETİŞKİN DİŞLERİ',640,110,46,t,W(25,'dökülüp'))}
 else if(t<ST[27]){g+=street(t);g+=dog(640,640,.95,t,{col:DC.siyah,patch:DC.beyaz,tail:'wag',sniff:1});const items=[[W(26,'ayakkabı'),shoe(850,610,.8,-10)],[W(26,'sopa'),stick(300,620,.9,5)],[W(26,'kemik!'),bone(1060,620,.8,10)]];for(const[a,s] of items){const p=pop(t,a);if(p>0)g+=`<g opacity="${p>1?1:p}">${s}</g>`}
  g+=card('HER ŞEYİ ÇİĞNE!',640,110,48,t,W(26,'çiğnemek'),{bg:'#ffd34d'})}
 else if(t<ST[28]){g+=street(t);g+=dog(380,640,.75,t,{col:DC.sari,tail:'wag'})+dog(640,650,.7,t,{col:DC.siyah,patch:DC.beyaz,tail:'wag',look:2})+dog(900,640,.8,t,{col:DC.kahve,flip:1,tail:'wag'})+dog(1120,650,.6,t,{col:DC.krem,flip:1,tail:'wag'});g+=ring(640,480,t,W(27,'grubunun'),'#ffd34d',110);
  g+=card('6 AYLIK',640,110,50,t,W(27,'Altı'),{until:W(27,'grubunun'),bg:'#ffd34d'});if(t>W(27,'grubunun'))g+=card('MAHALLE GRUBU',640,110,48,t,W(27,'grubunun'))}
 else if(t<ST[29]){const dx=((t-ST[28])*120)%1700-300;const sl=t>W(28,'uyuyor')&&t<W(28,'koruyor');g+=street(t,{night:sl});
  if(sl)g+=dog(400,640,.7,t,{pose:'lie',col:DC.sari,eyes:0})+dog(640,640,.65,t,{pose:'lie',col:DC.siyah,patch:DC.beyaz,eyes:0})+dog(880,640,.7,t,{pose:'lie',col:DC.kahve,eyes:0})+zz(700,420,1,t,W(28,'uyuyor'));
  else if(t>=W(28,'koruyor'))g+=dog(400,640,.75,t,{col:DC.sari,ears:'up',look:3})+dog(640,640,.7,t,{col:DC.siyah,patch:DC.beyaz,ears:'up',look:3})+dog(880,640,.75,t,{col:DC.kahve,ears:'up',look:3});
  else for(let i=0;i<3;i++)g+=dog(dx-i*220,640+(i%2)*10,.72,t,{pose:'walk',col:[DC.sari,DC.siyah,DC.kahve][i],patch:i==1?DC.beyaz:0,ph:i,tail:'wag'});
  g+=card('BİRLİKTE DOLAŞ',640,110,46,t,W(28,'dolaşıyor'),{until:W(28,'uyuyor')});if(sl)g+=card('BİRLİKTE UYU',640,110,46,t,W(28,'uyuyor'),{until:W(28,'koruyor')});if(t>W(28,'koruyor'))g+=card('BİRLİKTE KORU',640,110,46,t,W(28,'koruyor'),{bg:'#ffd34d'})}
 else if(t<ST[30]){g+=street(t,{lamps:[700]});g+=dog(560,640,.9,t,{col:DC.sari,tail:'wag',flip:1});const p=pop(t,W(29,'imzan'));if(p>0)g+=`<g transform="translate(720,560) scale(${p})"><rect x="-4" y="-120" width="8" height="120" fill="${K}"/><path d="M4,-120 L120,-96 L4,-70Z" fill="#ffd34d" stroke="${K}" stroke-width="4"/></g>`;
  g+=card('KÖPEK İMZASI',640,110,46,t,W(29,'imzan'),{until:W(29,'Ben burada')});if(t>W(29,'Ben burada'))g+=card('"BEN BURADAYDIM!"',640,110,46,t,W(29,'Ben burada'),{bg:'#ffd34d'})}
 else if(t<ST[31]){g+=street(t);const k=W(30,'havlayarak');g+=dog(420,640,.9,t,{col:DC.sari,bark:t>k,tail:'up',ears:'up'});const sx=t>k?lerp(980,1120,ph(t,k+.6,E(30))):980;g+=dog(sx,650,.75,t,{col:DC.gri,flip:1,tail:t>k?'down':'up',ears:t>k?'back':'up',pose:t>k+.6?'walk':'stand'});
  g+=soundw(560,450,1.1,t,k,'#ffd34d');if(t>W(30,'alarm'))g+=big('HAV! HAV!',640,300,70,t,W(30,'alarm'),'#ffd34d');g+=card('YABANCI KÖPEK!',640,110,46,t,W(30,'Yabancı'),{until:W(30,'alarm'),bg:'#ffb3b3'});if(t>W(30,'alarm'))g+=card('ALARM ZİLİ!',640,110,48,t,W(30,'alarm'),{bg:'#ffd34d'})}
 else if(t<ST[32]){g+=bgFlat('#e8f7ff','#d6efff',t);g+=dog(380,620,.9,t,{col:DC.sari,tail:'wag',happy:1});const s2=t>W(31,'bacaklarının');if(s2)g+=dog(900,620,.9,t,{col:DC.kahve,tail:'down',ears:'back',sad:1,flip:1});
  g+=card('MUTLU',380,180,44,t,W(31,'mutlusun'),{bg:'#bff0d8'})+(s2?card('KORKMUŞ',900,180,44,t,W(31,'korkuyorsun'),{bg:'#ffb3b3'}):'');g+=card('KUYRUK KONUŞUYOR',640,90,46,t,W(31,'Kuyruğun'))}
 else{g+=street(t);const p=ph(t,ST[31],W(32,'dostum'));g+=dog(lerp(240,520,p),640,.85,t,{col:DC.sari,tail:'wag',ears:'back',pose:p<1?'walk':'stand',happy:1})+dog(840,640,.85,t,{col:DC.siyah,patch:DC.beyaz,flip:1,tail:t>W(32,'dostum')?'wag':'up'});
  if(t>W(32,'dostum'))g+=heart(680,380,1,t,W(32,'dostum'));g+=card('"BEN DOSTUM!"',640,110,48,t,W(32,'dostum'),{bg:'#bff0d8'})}
 return g}
function sYear(t){let g='';
 if(t<ST[34]){g+=park(t);g+=dog(640,650,1,t,{col:DC.sari,tail:'wag',ears:'up'});g+=card('1 YAŞINDA',640,110,50,t,W(33,'Bir'),{until:W(33,'genç'),bg:'#ffd34d'});if(t>W(33,'genç'))g+=card('GENÇ KÖPEK!',640,110,50,t,W(33,'genç'))}
 else if(t<ST[35]){g+=street(t,{hot:1});g+=dog(560,640,.9,t,{col:DC.sari,tongue:.5});const px=560+.9*80,py=640;if(t>W(34,'pati'))g+=ring(px+20,py-6,t,W(34,'pati'),'#7fc8ff',60)+drops(px+20,py-60,1,t);
  g+=card('SICAK ASFALT!',640,110,48,t,W(34,'asfalt'),{until:W(34,'pati'),bg:'#ffb3b3'});if(t>W(34,'pati'))g+=card('TER: PATİ ALTLARINDAN',640,110,42,t,W(34,'pati'))}
 else if(t<ST[36]){const C=[[ST[35],640,360,1],[W(35,'dilini'),600,480,1.5]];g+=cam(C,t,street(t,{hot:1})+dog(560,640,.95,t,{pose:'sit',col:DC.sari,tongue:1}));
  g+=card('HAH-HAH-HAH!',640,110,48,t,W(35,'soluyorsun'),{until:W(35,'serinletiyor')});if(t>W(35,'serinletiyor'))g+=card('SERİNLE!',640,110,50,t,W(35,'serinletiyor'),{bg:'#bfe6ff'})}
 else if(t<ST[37]){g+=street(t,{snow:1});const sn=t>W(36,'sokulup');if(sn)g+=dog(520,640,.8,t,{pose:'lie',col:DC.sari,eyes:0})+dog(700,646,.72,t,{pose:'lie',col:DC.siyah,patch:DC.beyaz,eyes:0,flip:1});else g+=dog(620,640,1,t,{col:DC.sari,tail:'curl'});
  g+=card('KALIN KIŞ TÜYÜ',640,110,46,t,W(36,'kalınlaşan'),{until:W(36,'sokulup'),bg:'#bfe6ff'});if(sn)g+=card('SOKUL VE ISIN',640,110,46,t,W(36,'sokulup'),{bg:'#ffd34d'})+heart(610,430,.8,t,W(36,'sokulup'))}
 else{g+=street(t,{eve:1,door:860});g+=dog(820,640,.9,t,{pose:'lie',col:DC.sari,eyes:0});g+=zz(960,460,1,t,ST[36]+.3);g+=clock(240,330,.8,t,W(37,'yarısından'));g+=card('UYKUCU!',640,110,50,t,W(37,'uykucu'),{until:W(37,'yarısından'),bg:'#bfe6ff'});if(t>W(37,'yarısından'))g+=card('GÜNÜN YARISINDAN FAZLASI',640,110,42,t,W(37,'yarısından'))}
 return g}
function sHuman(t){let g='';
 if(t<ST[39]){g+=street(t,{door:300});const k=t>W(38,'teyze');if(!k){g+=person(330,640,1.3,'#e04f5f',{apron:1,hair:'#222',give:1});g+=bone(470,470,.6,20);g+=dog(640,650,.9,t,{pose:'sit',col:DC.sari,flip:1,tongue:.4,hr:-8})}
  else{g+=person(400,640,1.2,'#b07ad0',{hair:'#ccc',scarf:'#5cb85c',smile:1});g+=bowl(560,650,.9,'food');g+=dog(780,650,.9,t,{col:DC.sari,flip:1,sniff:1,tail:'wag'})}
  g+=card('KASAPTAN KEMİK',640,110,46,t,W(38,'kasap'),{until:W(38,'teyze')});if(k)g+=card('TEYZEDEN MAMA',640,110,46,t,W(38,'teyze'),{bg:'#ffd34d'})}
 else if(t<ST[40]){g+=street(t);g+=person(400,640,1.3,'#5aa5c9',{hair:'#444',smile:1});g+=dog(640,650,.9,t,{pose:'sit',col:DC.sari,flip:1,tail:'wag',happy:1});g+=heart(520,300,1.1,t,W(39,'iyi geçinmek'));g+=card('İNSANLARLA İYİ GEÇİN',640,110,44,t,W(39,'iyi'),{bg:'#bff0d8'})}
 else if(t<ST[41]){g+=bgFlat('#e8f7ff','#d6efff',t);g+=faceCard(330,380,1,t,W(40,'gülen'),0);g+=faceCard(950,380,1,t,W(40,'kızgın'),1);g+=dog(640,650,.7,t,{pose:'sit',col:DC.sari,look:Math.sin(t*2)*4});
  g+=card('YÜZ OKUYUCU',640,110,48,t,W(40,'ustasın'),{bg:'#ffd34d'})}
 else if(t<ST[42]){g+=street(t);const a=W(41,'işaret');g+=person(300,640,1.3,'#5cb85c',{hair:'#222',skin:'#c99068',point:t>a});g+=bowl(700,650,.7)+bowl(1080,650,.7,t>W(41,'yiyeceği')?'food':0);const p=ph(t,a+.6,W(41,'yiyeceği'));g+=dog(lerp(500,980,p),650,.75,t,{col:DC.krem,pose:p>0&&p<1?'walk':'stand',tail:'wag'});
  g+=card('HİNDİSTAN ARAŞTIRMASI',640,110,44,t,W(41,'Hindistan'),{until:a});if(t>a)g+=card('İŞARETİ ANLADI!',640,110,48,t,a,{bg:'#ffd34d'})+arrow(470,480,1020,560,'#ffd34d')}
 else if(t<ST[43]){g+=street(t,{eve:1});g+=person(420,640,1.3,'#5aa5c9',{hair:'#444'})+dog(700,650,.9,t,{pose:'sit',col:DC.sari,flip:1,tail:'wag'});g+=qmark(640,260,1,t,W(42,'nereden'));g+=card('NEREDEN ÖĞRENDİN?',640,110,46,t,W(42,'Peki'))}
 else if(t<ST[44]){g+=bgFlat('#e6e2f2','#d8d2ea',t);g+=wolf(380,620,.95,t,{ears:'up'});if(t>W(43,'ortak'))g+=dog(900,620,.95,t,{col:DC.sari,flip:1,tail:'wag'})+arrow(560,360,720,360,'#ffd34d')+arrow(720,360,560,360,'#ffd34d');
  g+=card('KURT',380,220,44,t,W(43,'kurtların'))+(t>W(43,'ortak')?card('KÖPEK',900,220,44,t,W(43,'ortak')):'');g+=card('ORTAK BİR SOY',640,110,48,t,W(43,'ortak'),{bg:'#ffd34d'})}
 else if(t<ST[45]){g+=cave(t);g+=fire(620,560,1,t);g+=person(470,560,1.1,'#a06a3a',{hair:'#3a2a1a',skin:'#d8a878'});g+=dog(820,580,.75,t,{col:'#a8a2a0',pose:'sit',flip:1,tail:'wag'});
  g+=card('BİNLERCE YIL ÖNCE',640,110,46,t,W(44,'Binlerce'),{until:W(44,'tam olarak')});if(t>W(44,'tam olarak'))g+=card('NE ZAMAN? HÂLÂ ARAŞTIRILIYOR',640,110,38,t,W(44,'tam olarak'),{bg:'#bfe6ff'})+qmark(1100,300,.6,t,W(44,'tam olarak'))}
 else{g+=park(t);g+=person(480,650,1.3,'#e04f5f',{hair:'#2b1a10',wave:1,t})+dog(720,660,.9,t,{col:DC.sari,flip:1,tail:'wag',happy:1,tongue:.4});g+=heart(600,300,1.2,t,W(45,'en eski'));g+=card('EN ESKİ ARKADAŞ',640,110,48,t,W(45,'en eski'),{bg:'#ffd34d'})}
 return g}
function sAdult(t){let g='';
 if(t<ST[47]){g+=street(t,{lamps:[200,1080]});g+=dog(640,650,1.1,t,{col:DC.sari,tail:'up',ears:'up'});g+=card('2 YAŞINDA',640,110,50,t,W(46,'İki'),{until:W(46,'kocaman'),bg:'#ffd34d'});if(t>W(46,'kocaman'))g+=card('GÜÇLÜ BİR YETİŞKİN!',640,110,46,t,W(46,'kocaman'))}
 else if(t<ST[48]){g+=bgFlat('#eaf7e2','#d8efcc',t);g+=`<rect x="140" y="170" width="1000" height="460" rx="30" fill="#fffdf6" stroke="${K}" stroke-width="6"/><path d="M140,400 H1140 M640,170 V630" stroke="#c9c2b5" stroke-width="40"/>`;
  const pf=pop(t,W(47,'fırının'));if(pf>0)g+=`<g transform="translate(360,290) scale(${pf})"><rect x="-80" y="-60" width="160" height="110" fill="#f1d39a" stroke="${K}" stroke-width="5"/><path d="M-90,-60 L90,-60 L70,-90 L-70,-90Z" fill="#e04f5f" stroke="${K}" stroke-width="4"/><ellipse cx="0" cy="10" rx="40" ry="18" fill="#c98a4a" stroke="${K}" stroke-width="3"/></g>`+card('FIRIN',360,380,30,t,W(47,'fırının'));
  const pp=pop(t,W(47,'parkta'));if(pp>0)g+=`<g transform="translate(920,520) scale(${pp})"><circle r="70" fill="#8fcf6a" stroke="${K}" stroke-width="5"/>${bowl(0,30,.7,'water')}</g>`+card('PARK',920,620,30,t,W(47,'parkta'));
  const q=ph(t,ST[47],E(47));const px=q<.5?lerp(640,360,q*2):lerp(360,920,(q-.5)*2),py=q<.5?lerp(560,420,q*2):lerp(420,470,(q-.5)*2);g+=dog(px,py,.4,t,{col:DC.sari,pose:'walk',flip:q<.5});
  g+=card('HER KÖŞEYİ BİLİRSİN',640,110,44,t,W(47,'Şehrin'),{bg:'#ffd34d'})}
 else if(t<ST[49]){g+=street(t);const dx=((t-ST[48])*160)%1600-200;g+=dog(dx,650,.75,t,{col:DC.sari,pose:'walk',tail:'wag'});g+=card('GEZGİN KÖPEKLER',640,110,48,t,W(48,'gezmeyi'),{bg:'#bff0d8'})}
 else if(t<ST[50]){g+=bgFlat('#dff2ff','#cfeaff',t);const a=W(49,'metroya'),b=W(49,'tramvaya'),c=W(49,'vapura');
  if(t<b){g+=`<rect y="600" width="1280" height="120" fill="#9a9aa2"/><path d="M0,620 H1280 M0,650 H1280" stroke="${K}" stroke-width="6"/>`;g+=metro(640,600,1.4);g+=dog(640,590,.42,t,{pose:'sit',col:'#d9b27a',flip:1,tag:1});if(t>a)g+=card('METRO',640,660,40,t,a,{bg:'#ffd34d'})}
  else if(t<c){g+=street(t);g+=tram(640,660,1.3);g+=dog(560,600,.42,t,{pose:'sit',col:'#d9b27a',tag:1});g+=card('TRAMVAY',640,690,36,t,b,{bg:'#ffd34d'})}
  else{g+=`<rect width="1280" height="720" fill="#bfe6ff"/>`+`<path d="M0,420 L200,360 L320,400 L470,330 L600,400 L800,350 L1000,410 L1280,380 V480 H0Z" fill="#c4bcb4" stroke="${K}" stroke-width="4"/>`;const wy=520;let d=`M0,${wy}`;for(let x=0;x<=1280;x+=40)d+=` L${x},${(wy+Math.sin(x*.02+t*2)*8).toFixed(1)}`;g+=`<path d="${d} L1280,720 L0,720Z" fill="#3f9fd6" stroke="${K}" stroke-width="4"/>`;g+=ferry(640,540,1.3,t);g+=dog(910,488+Math.sin(t*2)*4,.4,t,{pose:'sit',col:'#d9b27a',tag:1});g+=card('VAPUR',640,660,40,t,c,{bg:'#ffd34d'})}
  g+=card('İSTANBUL\'UN GEZGİNİ: BOJİ',640,110,42,t,W(49,'Boji'),{bg:'#fff'})}
 else{g+=bgFlat('#fff1d6','#ffe4b5',t);g+=`<rect x="100" y="200" width="1080" height="420" rx="30" fill="#e8eef4" stroke="${K}" stroke-width="6"/><rect x="140" y="230" width="1000" height="160" rx="12" fill="#cfefff" stroke="${K}" stroke-width="4"/>`;
  g+=person(300,600,1,'#5aa5c9',{hair:'#444',smile:1})+person(980,600,1,'#e04f5f',{hair:'#2b1a10',smile:1,flip:1});g+=dog(640,600,.6,t,{pose:'sit',col:'#d9b27a',tag:1,happy:1});
  if(t>W(50,'inerdi'))g+=card('DURAKTA İNER',640,280,40,t,W(50,'inerdi'),{bg:'#ffd34d'});if(t>W(50,'severdi'))g+=heart(300,300,.8,t,W(50,'severdi'))+heart(980,300,.8,t,W(50,'severdi')+.2);g+=card('SAKİN BİR YOLCU',640,110,46,t,W(50,'sakin'),{bg:'#bff0d8'})}
 return g}
function sDanger(t){let g='';
 if(t<ST[52]){g+=street(t,{grey:1});g+=dog(420,640,.9,t,{col:DC.sari,sad:1,tail:'down',ears:'back'});const a=W(51,'arabalar');if(t>a)g+=car(((t-a)*300)%1700+400,710,1);
  g+=card('ARABALAR',300,110,38,t,a,{bg:'#ffb3b3'})+card('AÇLIK',640,110,38,t,W(51,'açlık'),{bg:'#ffb3b3'})+card('HASTALIKLAR',980,110,38,t,W(51,'hastalıklar'),{bg:'#ffb3b3'});if(t>W(51,'açlık'))g+=bowl(780,650,.8)}
 else if(t<ST[53]){g+=bgFlat('#eaf7f2','#d6efe6',t);g+=person(380,650,1.4,'#fff',{coat:1,hair:'#2b1a10',smile:1});const a=W(52,'aşılıyor');if(t>a)g+=syringe(520,470,.8,-20);g+=dog(760,650,.95,t,{col:DC.sari,flip:1,tag:t>W(52,'küpe'),tail:'wag'});
  g+=card('VETERİNER',640,110,48,t,W(52,'veterinerler'),{until:W(52,'küpe'),bg:'#bfe6ff'});if(t>W(52,'küpe'))g+=card('KULAK KÜPESİ',640,110,48,t,W(52,'küpe'),{bg:'#ffd34d'})+ring(735,410,t,W(52,'küpe'),'#ffd34d',70)}
 else if(t<ST[54]){g+=bgFlat('#eaf7f2','#d6efe6',t);g+=dogHead(330,430,2.4,t,{col:DC.sari,tag:1,happy:1});g+=earTag(860,420,1.6,t,ST[53]+.2);
  g+=tick(1080,250,.8,t,W(53,'veteriner'))+tick(1080,370,.8,t,W(53,'aşılandığını'))+tick(1080,490,.8,t,W(53,'kayıt'));g+=card('BAKILDI, AŞILANDI, KAYITLI',640,110,40,t,W(53,'veteriner'),{bg:'#bff0d8'})}
 else{g+=park(t);g+=house(940,560,1,t);g+=person(380,640,1.2,'#5cb85c',{hair:'#5a3a22',smile:1})+person(260,640,1,'#ffb347',{hair:'#8a5a34',smile:1});g+=dog(560,650,.85,t,{col:DC.siyah,patch:DC.beyaz,tail:'wag',happy:1,tongue:.4});
  g+=heart(460,300,1.1,t,W(54,'sahipleniliyor'));g+=card('SICAK BİR YUVA',640,110,48,t,W(54,'yuvaya'),{bg:'#ffd34d'})}
 return g}
const REC=[[sNose,()=>ST[15]+1.5,56,'burnun'],[sSense,()=>E(21)-.4,56,'kulakların'],[sTeen,()=>E(31)-.3,56,'kuyruğunla'],[sHuman,()=>E(40)-.3,57,'yüzünü'],[sHuman,()=>E(41)-.3,57,'işaretlerini'],[sHuman,()=>E(43)-.3,57,'binlerce']];
function sRecap(t){let g=bgFlat('#fff1d6','#ffe4b5',t);const sc=t<ST[57]-.3?56:57;
 if(t>ST[56]-.3)REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const n=arr.length,gap=n>2?380:440,ww=gap-40,hh=ww*9/16,x=(1280-n*gap)/2+i*gap+20,y=230;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 else g+=dog(640,640,1,t,{pose:'sit',col:DC.sari,tail:'wag',happy:1});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[55]);if(t>ST[56]-.3)g+=dog(1160,700,.4,t,{pose:'sit',col:DC.sari,flip:1,tail:'wag'});return g}
function sHelp(t){let g='';
 if(t<ST[59]){g+=street(t,{hot:1,door:640});g+=bowl(720,580,.8,'water');const p=ph(t,ST[58]+.5,W(58,'temiz'));g+=dog(lerp(1300,880,p),640,.85,t,{col:DC.sari,flip:1,tongue:.6,pose:p>0&&p<1?'walk':'stand',sniff:p>=1});
  g+=card('SEN DE YARDIM ET!',640,110,48,t,W(58,'yardım'),{until:W(58,'temiz')});if(t>W(58,'temiz'))g+=card('BİR KAP TEMİZ SU',640,110,46,t,W(58,'temiz'),{bg:'#bfe6ff'})}
 else if(t<ST[60]){g+=street(t);g+=person(360,640,1.5,'#e04f5f',{hair:'#2b1a10',talk:t>W(59,'büyüğüne'),t})+person(560,640,1.05,'#ffb347',{hair:'#8a5a34'});g+=dog(980,650,.8,t,{col:DC.kahve,flip:1,pose:'lie',eyes:t>W(59,'uyurken')?0:1});
  g+=card('KENDİN YAKLAŞMA',640,110,46,t,W(59,'yaklaşma'),{until:W(59,'büyüğüne'),bg:'#ffb3b3'});if(t>W(59,'büyüğüne'))g+=card('ÖNCE BİR BÜYÜĞE SOR',640,110,44,t,W(59,'büyüğüne'),{until:W(59,'yemek'),bg:'#ffd34d'});if(t>W(59,'yemek'))g+=card('YERKEN, UYURKEN: RAHATSIZ ETME',640,110,36,t,W(59,'yemek'),{bg:'#bfe6ff'})}
 else if(t<ST[61]){g+=street(t);g+=person(380,640,1.2,'#ffb347',{hair:'#8a5a34'});g+=dog(860,650,.85,t,{col:DC.gri,flip:1,pose:t<W(60,'koşma')+.6?'walk':'stand'});
  g+=card('KOŞMA',300,110,40,t,W(60,'koşma'),{bg:'#ffb3b3'})+card('DUR',560,110,40,t,W(60,'dur'),{bg:'#ffd34d'})+card('DİK BAKMA',820,110,40,t,W(60,'dik bakma'),{bg:'#ffd34d'})+card('YARDIM İSTE',1080,110,40,t,W(60,'yardım'),{bg:'#bff0d8'})}
 else{g+=bgFlat('#ffe8ec','#ffd6de',t);g+=choco(400,380,1.4)+grapes(860,380,1.3);g+=xmark(400,380,1.4,t,W(61,'çikolata'))+xmark(860,390,1.4,t,W(61,'üzüm'));g+=card('KÖPEKLERE ZEHİRLİ!',640,110,48,t,W(61,'zehirlidir'),{bg:'#ffb3b3'});if(t>W(61,'asla'))g+=card('ASLA VERME!',640,620,46,t,W(61,'asla'),{bg:'#ffd34d'})}
 return g}
function sFinal(t){const C=[[ST[62],640,380,1],[E(63),640,380,1.08],[TOT,640,370,1.12]];const sl=t<ST[63];
 let g=cam(C,t,`<rect x="-600" y="-600" width="2480" height="1920" fill="#1d2650"/>`+street(t,{night:1,door:640,lamps:[260,1020]})+(sl?dog(640,600,1,t,{pose:'lie',col:DC.sari,hr:0,eyes:t>E(62)-1?0:1}):dog(640,600,1,t,{pose:'sit',col:DC.sari,tail:'wag',happy:1,look:2}))+dog(1100,640,.45,t,{pose:'lie',col:DC.siyah,patch:DC.beyaz,eyes:0}));
 if(!sl)g+=card('SEN BİR SOKAK KÖPEĞİSİN!',640,110,50,t,W(64,'Çünkü'),{bg:'#ffd34d'});return g}
function kartResmi(){const t=3;return `${street(t,{door:900})}${dog(420,660,.9,t,{col:DC.sari,tail:'wag',tongue:.5,happy:1})}${dog(860,670,.55,t,{baby:1,col:DC.siyah,patch:DC.beyaz,flip:1,tail:'wag'})}${big('SEN BİR SOKAK KÖPEĞİSİN!',640,140,70,t,0,'#ffd34d')}`}

// ================= kurgu =================
const SH=[[0,sIntro],[B(2),sBirth,'fade'],[B(8),sGrow,'fade'],[B(14),sNose,'iris'],[B(21),sSense,'push'],[B(25),sTeen,'fade'],[B(33),sYear,'fade'],[B(38),sHuman,'fade'],
 [B(46),sAdult,'iris'],[B(51),sDanger,'fade'],[B(55),sRecap,'iris'],[B(58),sHelp,'fade'],[B(62),sFinal,'fade']];
