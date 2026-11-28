// ================= kaplumbağa =================
// sağa bakan deniz kaplumbağası (yandan). o: baby, swim(0-1), crawl, flip, rot, sleep, xray, bigHead, mouth, glasses
function turtle(x,y,s,t,o={}){
 const SH=o.baby?'#5b4a3a':'#a8692f',SH2=o.baby?'#4a3b2e':'#8a5424',SK=o.baby?'#6d6a63':'#c98d5a',PL=o.baby?'#8a857c':'#f0d79a';
 const sp=o.swim==null?1:o.swim;
 const fl=o.crawl?Math.sin(t*9)*28:Math.sin(t*4)*34*sp, rf=o.crawl?-Math.sin(t*9)*20:Math.sin(t*4+1)*18*sp;
 const bob=o.crawl?Math.abs(Math.sin(t*9))*-4:Math.sin(t*2.2)*5*sp;
 const hs=o.bigHead||1;let g='';
 // arka yüzgeç
 g+=`<g transform="rotate(${rf} -90 18)"><path d="M-90,18 C-120,30 -150,40 -158,30 C-150,14 -120,10 -96,8Z" fill="${SK}" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/></g>`;
 // arka (uzak) ön yüzgeç
 g+=`<g transform="rotate(${-fl*.6} 50 20)"><path d="M50,20 C30,60 0,96 -30,104 C-20,80 10,50 30,16Z" fill="${lc(SK,'#000000',.15)}" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/></g>`;
 // karın
 g+=`<path d="M-118,6 C-80,34 60,40 112,8 L100,24 C40,50 -70,48 -112,22Z" fill="${PL}" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/>`;
 // kabuk
 g+=`<path d="M-125,10 C-120,-58 -40,-88 20,-84 C80,-80 122,-40 118,8 C60,22 -60,24 -125,10Z" fill="${SH}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 if(o.xray){g+=`<path d="M-118,4 C-110,-50 -40,-74 20,-72 C76,-68 110,-36 108,2" fill="none" stroke="#f4f1e8" stroke-width="10" stroke-linecap="round"/>`;for(let i=-4;i<=4;i++){const xx=i*24;g+=`<path d="M${xx},-70 Q${xx+(i<0?-14:14)},-30 ${xx+(i<0?-22:22)},6" fill="none" stroke="#f4f1e8" stroke-width="7" stroke-linecap="round"/>`}}
 else{[[-60,-40],[0,-52],[60,-38],[-95,-10],[-30,-8],[30,-10],[85,-8]].forEach(([a,b],i)=>g+=`<path d="M${a-22},${b} l11,-16 l22,0 l11,16 l-11,16 l-22,0Z" fill="${i%2?SH2:lc(SH,'#ffffff',.12)}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`)}
 // baş ve boyun
 g+=`<g transform="translate(118,-6) scale(${hs}) translate(-118,6)"><path d="M100,-14 C120,-24 140,-22 150,-16 L150,14 C130,20 112,18 100,10Z" fill="${SK}" stroke="${K}" stroke-width="4.5"/>`;
 g+=`<ellipse cx="172" cy="-12" rx="${o.baby?32:38}" ry="${o.baby?27:30}" fill="${SK}" stroke="${K}" stroke-width="${SW}"/>`;
 g+=`<path d="M152,-30 l14,-6 l14,4 M160,-18 l14,-4" stroke="${lc(SK,'#000',.25)}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 const mo=(o.mouth||0)*12;g+=`<path d="M176,4 Q196,${4+mo} 208,-2" fill="${mo?'#7a2a36':'none'}" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`;
 if(o.sleep)g+=`<path d="M176,-20 q8,7 16,0" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`;
 else{const bl=((t*0.5+(o.ph||0))%3.2)<0.08?0.15:1;g+=`<ellipse cx="186" cy="-20" rx="${o.baby?9:8}" ry="${(o.baby?10:8)*bl}" fill="${K}"/><circle cx="189" cy="-24" r="3" fill="#fff"/>`}
 if(o.glasses)g+=`<circle cx="186" cy="-20" r="15" fill="none" stroke="${K}" stroke-width="4"/><path d="M171,-20 L150,-24" stroke="${K}" stroke-width="4"/>`;
 if(o.tooth)g+=`<path d="M206,-14 l10,-4 l-6,10Z" fill="#fff" stroke="${K}" stroke-width="2.5"/>`;
 g+=`</g>`;
 // yakın ön yüzgeç (kanat)
 g+=`<g transform="rotate(${fl} 60 10)"><path d="M60,10 C40,56 4,100 -40,112 C-24,84 14,46 36,6Z" fill="${SK}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M50,22 C34,52 10,80 -18,96" fill="none" stroke="${lc(SK,'#000',.2)}" stroke-width="3"/></g>`;
 return `<g transform="translate(${x},${y+bob}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})">${g}</g>`}
// kumdan bakan minik baş
function peekHead(x,y,s,t,p){return `<g transform="translate(${x},${y}) scale(${s})"><g transform="translate(0,${(1-p)*60})"><ellipse cx="0" cy="-10" rx="30" ry="26" fill="#6d6a63" stroke="${K}" stroke-width="5"/><ellipse cx="10" cy="-18" rx="7" ry="8" fill="${K}"/><circle cx="12" cy="-21" r="2.5" fill="#fff"/></g></g>`}
function pingpong(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-36" r="36" fill="#ff8a3d" stroke="${K}" stroke-width="5"/><ellipse cx="-12" cy="-52" rx="9" ry="6" fill="#ffd2b0"/></g>`}
function teggs(cx,cy,n,s,t,o={}){let g='';for(let i=0;i<n;i++){const a=i*2.399,r=Math.sqrt(i)*14*s;const x=cx+Math.cos(a)*r*1.6,y=cy+Math.sin(a)*r*.7;g+=`<g transform="translate(${x},${y}) rotate(${o.wob?Math.sin(t*8+i)*4:0})"><circle r="${13*s}" fill="#f6f1e4" stroke="${K}" stroke-width="${3*s}"/><circle cx="${-4*s}" cy="${-4*s}" r="${3.5*s}" fill="#fff"/></g>`}return g}
function moon(x,y,r){return `<circle cx="${x}" cy="${y}" r="${r*2.2}" fill="#fff6c8" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff6c8" stroke="${K}" stroke-width="5"/><circle cx="${x-r*.3}" cy="${y-r*.2}" r="${r*.18}" fill="#ece0a6"/><circle cx="${x+r*.25}" cy="${y+r*.3}" r="${r*.12}" fill="#ece0a6"/>`}
function stars(t,n=30){let g='';for(let i=0;i<n;i++)g+=`<circle cx="${(i*197)%1280}" cy="${(i*83)%300}" r="${1.5+i%3}" fill="#fff6c8" opacity="${.5+.4*Math.sin(t*2+i)}"/>`;return g}
function crab(x,y,s,t){const b=Math.sin(t*6)*3;return `<g transform="translate(${x},${y+b}) scale(${s})">${[-1,1].map(d=>`<path d="M${d*30},0 l${d*30},18 M${d*30},8 l${d*26},26 M${d*26},-6 q${d*30},-30 ${d*44},-24" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/><circle cx="${d*72}" cy="-30" r="14" fill="#e0603f" stroke="${K}" stroke-width="4"/>`).join('')}<ellipse rx="40" ry="24" fill="#e0603f" stroke="${K}" stroke-width="4"/><circle cx="-10" cy="-24" r="6" fill="${K}"/><circle cx="10" cy="-24" r="6" fill="${K}"/></g>`}
function gull(x,y,s,t){const w=Math.sin(t*6)*18;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,${-w} Q-30,-20 0,0 Q30,-20 60,${-w}" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M-60,${-w} Q-30,-20 0,0 Q30,-20 60,${-w}" fill="none" stroke="#f4f4f4" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="4" rx="16" ry="10" fill="#f4f4f4" stroke="${K}" stroke-width="4"/><path d="M14,2 l12,4 l-12,3Z" fill="#f2b03a" stroke="${K}" stroke-width="2"/></g>`}
function jelly(x,y,s,t){const p=Math.sin(t*3)*.08;let g=`<path d="M-50,0 C-50,-60 50,-60 50,0 Q25,10 0,0 Q-25,10 -50,0Z" fill="#f7b7d8" stroke="${K}" stroke-width="5" transform="scale(${1+p},${1-p})"/>`;for(let i=0;i<5;i++){const xx=-36+i*18;g+=`<path d="M${xx},4 q${Math.sin(t*4+i)*10},20 0,40 t0,40" fill="none" stroke="#e58bbd" stroke-width="5" stroke-linecap="round"/>`}return `<g transform="translate(${x},${y}) scale(${s})">${g}<circle cx="-14" cy="-24" r="5" fill="${K}"/><circle cx="14" cy="-24" r="5" fill="${K}"/></g>`}
function seaweedMat(x,y,s,t){let g='';for(let i=0;i<9;i++){const xx=-120+i*30,yy=Math.sin(i*1.7)*8;g+=`<ellipse cx="${xx}" cy="${yy}" rx="26" ry="12" fill="${i%2?'#b38b2e':'#c9a23a'}" stroke="${K}" stroke-width="3" transform="rotate(${Math.sin(t+i)*10} ${xx} ${yy})"/>`;g+=`<circle cx="${xx+8}" cy="${yy+10}" r="6" fill="#d8b64a" stroke="${K}" stroke-width="2.5"/>`}return `<g transform="translate(${x},${y+Math.sin(t*1.5)*6}) scale(${s})">${g}</g>`}
function thermo(x,y,s,lvl){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-16" y="-150" width="32" height="160" rx="16" fill="#fff" stroke="${K}" stroke-width="5"/><circle cy="30" r="30" fill="#e04f5f" stroke="${K}" stroke-width="5"/><rect x="-8" y="${10-140*lvl}" width="16" height="${140*lvl+10}" fill="#e04f5f"/></g>`}
function matchbox(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-60" y="-34" width="120" height="68" rx="6" fill="#f2c94c" stroke="${K}" stroke-width="5"/><rect x="-60" y="-34" width="120" height="16" fill="#e04f5f" stroke="${K}" stroke-width="4"/><path d="M-30,10 l20,-20 M0,10 l20,-20" stroke="#8a5a24" stroke-width="5" stroke-linecap="round"/></g>`}
function person(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-170" r="28" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><rect x="-30" y="-140" width="60" height="90" rx="20" fill="#5aa5c9" stroke="${K}" stroke-width="5"/><path d="M-16,-52 L-18,0 M16,-52 L18,0" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M-16,-52 L-18,0 M16,-52 L18,0" stroke="#3d4250" stroke-width="10" stroke-linecap="round"/></g>`}
function tortoise(x,y,s,t,inP){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-70,0 C-70,-70 70,-70 70,0Z" fill="#6f8a3a" stroke="${K}" stroke-width="5"/><path d="M-40,-30 l15,-15 l20,0 l15,15 M10,-30 l15,-15 l20,0" fill="none" stroke="#4f6a26" stroke-width="4"/><g transform="translate(${-inP*40},0)"><ellipse cx="88" cy="-12" rx="22" ry="18" fill="#a59a6a" stroke="${K}" stroke-width="5"/><circle cx="94" cy="-16" r="4" fill="${K}"/></g><path d="M-40,0 l-6,18 M40,0 l6,18" stroke="${K}" stroke-width="12" stroke-linecap="round"/><rect x="-74" y="-4" width="148" height="10" rx="5" fill="#8a7a3a" stroke="${K}" stroke-width="4"/></g>`}
function cage(x,y,s){let g=`<path d="M-90,0 L-90,-70 L90,-70 L90,0" fill="none" stroke="${K}" stroke-width="8"/>`;for(let i=-3;i<=3;i++)g+=`<line x1="${i*28}" y1="0" x2="${i*28}" y2="-70" stroke="#9aa1a8" stroke-width="5"/>`;g+=`<line x1="-90" y1="-35" x2="90" y2="-35" stroke="#9aa1a8" stroke-width="5"/>`;return `<g transform="translate(${x},${y}) scale(${s})">${g}<rect x="-30" y="-110" width="60" height="30" rx="4" fill="#fff" stroke="${K}" stroke-width="4"/><text x="0" y="-88" text-anchor="middle" font-size="18">YUVA</text></g>`}
function streetlamp(x,y,s,on){return `<g transform="translate(${x},${y}) scale(${s})">${on?`<path d="M0,-200 L-120,0 L120,0Z" fill="#ffe58a" opacity=".3"/>`:''}<rect x="-6" y="-210" width="12" height="210" fill="#55606e" stroke="${K}" stroke-width="4"/><path d="M-30,-210 L30,-210 L18,-235 L-18,-235Z" fill="#7a8592" stroke="${K}" stroke-width="4"/><circle cx="0" cy="-204" r="10" fill="${on?'#fff6a0':'#ccc'}" stroke="${K}" stroke-width="3"/></g>`}
function flash(x,y,s){return `<g transform="translate(${x},${y}) scale(${s}) rotate(-20)"><path d="M40,-14 L200,-60 L200,60 L40,14Z" fill="#fff6a0" opacity=".45"/><rect x="-60" y="-16" width="100" height="32" rx="8" fill="#e04f5f" stroke="${K}" stroke-width="5"/><rect x="36" y="-22" width="16" height="44" rx="4" fill="#55606e" stroke="${K}" stroke-width="4"/></g>`}
function shovel(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s}) rotate(${-30+Math.sin(t*5)*12})"><rect x="-6" y="-120" width="12" height="110" fill="#c9883a" stroke="${K}" stroke-width="4"/><path d="M-26,-10 L26,-10 L20,30 Q0,44 -20,30Z" fill="#3a8fd5" stroke="${K}" stroke-width="5"/></g>`}
function bottle(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-18" y="-60" width="36" height="70" rx="12" fill="#bfe6f5" stroke="${K}" stroke-width="5"/><rect x="-8" y="-80" width="16" height="22" fill="#5aa5c9" stroke="${K}" stroke-width="4"/></g>`}
function bag(x,y,s,t){return `<g transform="translate(${x},${y+Math.sin(t*2)*8}) scale(${s})"><path d="M-30,-40 L30,-40 L40,40 L-40,40Z" fill="#f4f4f4" stroke="${K}" stroke-width="4" opacity=".9"/><path d="M-18,-40 q0,-24 12,-24 M18,-40 q0,-24 -12,-24" fill="none" stroke="${K}" stroke-width="4"/></g>`}
function globe(x,y,r,t){let g=`<circle cx="${x}" cy="${y}" r="${r}" fill="#5aa5c9" stroke="${K}" stroke-width="6"/><path d="M${x-r*.6},${y-r*.3} q${r*.3},-${r*.4} ${r*.6},-${r*.1} q${r*.2},${r*.3} -${r*.1},${r*.5}Z M${x+r*.1},${y+r*.1} q${r*.4},-${r*.2} ${r*.5},${r*.2} q-${r*.1},${r*.4} -${r*.4},${r*.3}Z" fill="#9cc47a" stroke="${K}" stroke-width="4"/>`;for(let i=1;i<=3;i++){const k=(t*.3+i/3)%1;g+=`<ellipse cx="${x}" cy="${y}" rx="${r*(1.1+k*.6)}" ry="${r*(1.3+k*.9)}" fill="none" stroke="#e04f5f" stroke-width="4" stroke-dasharray="14 10" opacity="${1-k}"/>`}return g+`<rect x="${x-14}" y="${y-r-30}" width="28" height="22" fill="#e04f5f" stroke="${K}" stroke-width="4"/><rect x="${x-14}" y="${y+r+8}" width="28" height="22" fill="#3a7bd5" stroke="${K}" stroke-width="4"/>`}
function turkeyMap(){return 'M150,300 L230,260 L320,250 L400,220 L520,230 L600,210 L700,220 L800,200 L900,215 L1000,205 L1080,230 L1130,270 L1120,330 L1060,360 L980,380 L900,400 L820,420 L740,430 L660,440 L580,450 L500,470 L420,480 L340,470 L270,450 L210,420 L170,380 Z'}

// ================= dünyalar =================
// kumsal kesiti: kum x<1300 (yüzey y=420), deniz sağda (x>900 yüzey 440), yuva (430,900)
function beachWorld(t,o={}){const night=o.night||0;let g='';
 const sky=lc('#cfe9f2','#1d2b4f',night);
 g+=`<rect x="-1500" y="-1500" width="5000" height="1960" fill="${sky}"/>`;
 if(night>0.01)g+=`<g opacity="${night}">${stars(t,40).replace(/cx="(\d+)"/g,(m,v)=>`cx="${+v*1.6-300}"`)}${moon(1500,120,46)}</g>`;
 if(night<0.99)g+=`<g opacity="${1-night}"><circle cx="1500" cy="${100+night*300}" r="56" fill="#ffd34d" stroke="${K}" stroke-width="5"/>${o.hot?[...Array(10)].map((_,i)=>{const a=i*Math.PI/5+t*.3;return `<line x1="${1500+Math.cos(a)*76}" y1="${100+Math.sin(a)*76}" x2="${1500+Math.cos(a)*(100+10*Math.sin(t*4+i))}" y2="${100+Math.sin(a)*(100+10*Math.sin(t*4+i))}" stroke="#f2b03a" stroke-width="8" stroke-linecap="round"/>`}).join(''):''}</g>`;
 // dağlar (Dalyan)
 g+=`<path d="M-1200,420 L-700,220 L-400,330 L-100,200 L250,340 L520,250 L800,420Z" fill="${lc('#9cc47a','#2c4a3a',night)}" stroke="${K}" stroke-width="5"/>`;
 // deniz
 const sea=lc('#4f9cc4','#24476e',night);
 g+=`<path d="M880,440 L3000,440 L3000,1500 L880,1500Z" fill="${sea}"/>`;
 if(o.moonPath)g+=`<path d="M1300,442 L1700,442 L1650,700 L1350,700Z" fill="#fff6c8" opacity="${.25+.1*Math.sin(t*3)}"/>`;
 for(let i=0;i<10;i++){const xx=950+i*170;g+=`<path d="M${xx+((t*30+i*40)%60)},${470+(i%3)*60} q20,-8 40,0" fill="none" stroke="#e6f6ff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`}
 // kum
 const sand=lc('#f0d79a','#8f7d5a',night*.7),sandD=lc('#d9bd7a','#6f5f40',night*.7);
 g+=`<path d="M-1500,420 L700,420 C820,424 900,436 1000,460 C1060,476 1100,520 1120,600 L1150,1500 L-1500,1500Z" fill="${sand}" stroke="${K}" stroke-width="6"/>`;
 [560,700,860,1040,1240].forEach(yy=>g+=`<path d="M-1500,${yy} Q-500,${yy-14} 400,${yy} T1140,${yy}" fill="none" stroke="${sandD}" stroke-width="5"/>`);
 for(let i=0;i<26;i++){const xx=(i*137)%2400-1300,yy=480+(i*71)%900;g+=`<circle cx="${xx}" cy="${yy}" r="${3+i%3*2}" fill="${sandD}"/>`}
 // köpük kıyı çizgisi
 g+=`<path d="M880,442 Q930,${434+Math.sin(t*2)*6} 1000,460" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;
 // yuva
 if(o.nest!==false){const nd=o.nestDepth==null?1:o.nestDepth;g+=`<path d="M380,420 L380,${420+460*nd}" stroke="${lc(sandD,'#000',.05)}" stroke-width="70" stroke-dasharray="6 14" opacity=".35"/>`;
  g+=`<ellipse cx="430" cy="${900}" rx="150" ry="90" fill="${lc(sandD,'#3a2a1a',.35)}" stroke="${K}" stroke-width="5"/>`;}
 if(o.inner)g+=o.inner;
 if(o.cagev)g+=cage(430,420,1.2);
 return g}
function cam(cams,t,inner){const [cx,cy,z]=camAt(cams,t);return `<g transform="translate(640,360) scale(${z}) translate(${-cx},${-cy})">${inner}</g>`}
function seaBg(t,o={}){const deep=o.deep||0;let g=`<rect width="1280" height="720" fill="${lc('#3f86ad','#173a5c',deep)}"/>`;
 for(let i=0;i<7;i++){const x=(i*211+t*14)%1500-100;g+=`<path d="M${x},0 L${x+120},0 L${x-60},720 L${x-180},720Z" fill="#ffffff" opacity=".05"/>`}
 for(let i=0;i<12;i++){const yy=720-((t*50+i*80)%780);g+=`<circle cx="${(i*137)%1280}" cy="${yy}" r="${4+i%3*3}" fill="none" stroke="#cfeaf5" stroke-width="3" opacity=".7"/>`}
 if(o.surface)g+=`<rect width="1280" height="70" fill="#7fc0dd"/><path d="M0,70 Q160,58 320,70 T640,70 T960,70 T1280,70" fill="none" stroke="#111" stroke-width="5"/>`;
 if(o.floor)g+=`<path d="M0,630 Q320,610 640,630 T1280,624 L1280,720 L0,720Z" fill="#c9b07e" stroke="${K}" stroke-width="5"/>`+[...Array(6)].map((_,i)=>`<g transform="rotate(${Math.sin(t*1.5+i)*5} ${80+i*230} 640)"><path d="M${80+i*230},640 C${60+i*230},560 ${100+i*230},500 ${80+i*230},430" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M${80+i*230},640 C${60+i*230},560 ${100+i*230},500 ${80+i*230},430" fill="none" stroke="#4f9a4a" stroke-width="8" stroke-linecap="round"/></g>`).join('');
 return g}
function LBL(t){if(t<B(3))return 'GİRİŞ';if(t<B(10))return 'SEVİYE 1';if(t<B(18))return 'SEVİYE 2';if(t<B(24))return 'SEVİYE 3';if(t<B(31))return 'SEVİYE 4';if(t<B(36))return 'SEVİYE 5';if(t<B(41))return 'SEVİYE 6';if(t<B(46))return 'SEVİYE 7';return 'FİNAL'}

// ================= sahneler =================
// 1: Türkiye haritası -> İztuzu
function sMapTR(t){let g=`<rect width="1280" height="720" fill="#7fc3e3"/>`;for(let i=0;i<8;i++)g+=`<path d="M${(i*211+t*20)%1400-80},${60+i*85} q30,-10 60,0" fill="none" stroke="#bfe6f5" stroke-width="5" stroke-linecap="round"/>`;
 const z=lerp(1,3.4,ph(t,W(1,'Muğla'),W(1,'İztuzu')+.6));const px=300,py=455;
 g+=`<g transform="translate(${lerp(640,640,0)},${lerp(360,400,ph(t,W(1,'Muğla'),W(1,'İztuzu')))}) scale(${z}) translate(${-lerp(640,px,ph(t,W(1,'Muğla'),W(1,'İztuzu')))},${-lerp(360,py,ph(t,W(1,'Muğla'),W(1,'İztuzu')))})"><path d="${turkeyMap()}" fill="#e3b363" stroke="${K}" stroke-width="${6/z+1}" stroke-linejoin="round"/>`;
 const pp=pop(t,W(1,'Muğla'),.5);if(pp>0)g+=`<g transform="translate(${px},${py}) scale(${pp*1.4/z})"><path d="M0,0 C-22,-30 -26,-44 -26,-56 A26,26 0 0 1 26,-56 C26,-44 22,-30 0,0Z" fill="#e04f5f" stroke="${K}" stroke-width="5"/><circle cy="-56" r="9" fill="#fff" stroke="${K}" stroke-width="3"/></g>`;
 g+=`</g>`;g+=card('TÜRKİYE',640,110,56,t,W(1,'Türkiye'),{until:W(1,'İztuzu')-.2})+card('İZTUZU – DALYAN',640,110,52,t,W(1,'İztuzu'));
 return g}
function sDive(t){const a=ST[2];const C=[[a-.3,900,380,1],[W(2,'Çünkü')-.1,880,380,1],[W(2,'Çünkü')+1.8,430,880,2],[E(2)+.4,430,890,2.2]];
 let g=cam(C,t,beachWorld(t,{inner:teggs(430,905,22,1,t,{wob:1})}));
 g+=ruler(110,110+0,0,t,999,'');
 const rr=ph(t,W(2,'yarım'),W(2,'yarım')+.8);if(rr>0){g+=`<g><line x1="1100" y1="150" x2="1100" y2="${150+400*rr}" stroke="${K}" stroke-width="18" stroke-linecap="round"/><line x1="1100" y1="150" x2="1100" y2="${150+400*rr}" stroke="#ffd34d" stroke-width="10" stroke-linecap="round"/></g>`;g+=card('50 CM',1100,620,48,t,W(2,'yarım')+.6)}
 return g}
// 3-7: anne
function sMom(t){const a=ST[3];
 const crawl=ph(t,a,E(3)),dig=t>ST[4]&&t<W(4,'içine'),lay=t>W(4,'içine')&&t<ST[6];
 const mx=lerp(1250,640,crawl),my=lerp(450,420,crawl);
 const C=[[a-.3,900,330,1],[E(3),700,360,1.15],[ST[4]+.5,660,380,1.5],[ST[5]-.3,660,420,1.6],[ST[6],700,360,1.1],[W(6,'denize'),900,360,1],[ST[7],430,820,1.7],[E(7)+.4,430,850,1.9]];
 let inner='';
 // çukur
 const pit=ph(t,ST[4],W(4,'içine'))*(1-ph(t,ST[6],W(6,'üstünü')));
 if(pit>0)inner+=`<path d="M560,420 Q600,${420+120*pit} 680,${420+130*pit} Q760,${420+120*pit} 800,420Z" fill="#8f7550" stroke="${K}" stroke-width="5"/>`;
 const ne=Math.floor(lerp(0,24,ph(t,W(4,'içine'),W(4,'Tam yüz'))));
 if(t<ST[7]-.3&&t>W(4,'içine'))inner+=teggs(680,420+100*Math.max(pit,.0001),Math.min(ne,24),.8,t);
 // anne
 let tx=mx,ty=my,fl=false,crw=true;
 if(t>ST[6]+.3){const back=ph(t,W(6,'denize'),E(6));tx=lerp(640,1300,back);ty=lerp(400,470,back);fl=false;}
 if(t<ST[7])inner+=turtle(tx,ty-50,1,t,{flip:t<ST[6]+.3,crawl:!(dig||lay)||t>ST[6]+.3,swim:dig?1.6:.2});
 if(dig)for(let i=0;i<6;i++){const q=((t*2.2+i/6)%1);inner+=`<circle cx="${560-q*160}" cy="${400-q*120+q*q*160}" r="${9-q*5}" fill="#d9bd7a" stroke="${K}" stroke-width="2.5"/>`}
 let g=cam(C,t,beachWorld(t,{night:1,inner:inner+(t>ST[7]-.3?teggs(430,905,40,1.05,t):'')}));
 // izler
 g+=card('YÜZ YUMURTA!',640,120,56,t,W(4,'Tam yüz'),{until:ST[5]});
 g+=card('SICACIK YATAK',640,110,50,t,W(7,'sıcacık'));g+=card('100 KARDEŞ',640,620,50,t,W(7,'yüz tane'));
 g+=heart(830,200,1.3,t,W(7,'yüz tane')+.3);
 return g}
function sPing(t){const a=ST[5];let g=bgFlat('#1d2b4f','#24375f',t)+stars(t,20);
 g+=`<g transform="translate(0,${-40*(1-pop(t,a,.5))})">${egg(460,470,3.2,t,{sx:1.12,sy:.92})}</g>`;
 const p=pop(t,W(5,'pinpon'),.5);if(p>0)g+=`<g transform="translate(830,470) scale(${p})">${pingpong(0,0,3.2)}</g>`;
 g+=ruler(350,930,560,t,W(5,'pinpon')+.3,'');g+=card('PİNPON TOPU KADAR',640,640,46,t,W(5,'pinpon')+.4);
 g+=card('YUMUŞAK',1060,160,48,t,W(5,'yumuşak'),{rot:6});return g}
// 8-9: sıcaklık
function sTemp(t){const a=ST[8];const C=[[a-.3,700,500,.9],[E(8),700,500,.9],[ST[9],430,800,1.4],[E(9)+.4,430,820,1.45]];
 let g=cam(C,t,beachWorld(t,{hot:1,inner:teggs(430,905,40,1.05,t)+`<path d="M200,420 L200,1000 M660,420 L660,1000" stroke="#ffb03a" stroke-width="0"/>`}));
 const lv=ph(t,a+.5,E(8));g+=thermo(1140,520,1.3,lerp(.2,.9,lv));
 for(let i=0;i<5;i++){const q=((t*.6+i/5)%1);g+=`<path d="M${300+i*130},${lerp(140,420,q)} l0,30" stroke="#f2b03a" stroke-width="7" stroke-linecap="round" opacity="${1-q}"/>`}
 g+=card('KIZ MI? ERKEK Mİ?',640,110,50,t,W(8,'kız mı'),{until:ST[9]});
 const sp=pop(t,W(9,'daha sıcaksa'),.5),sc=pop(t,W(9,'daha serinse'),.5);
 if(sp>0)g+=`<g transform="translate(330,170) scale(${sp})"><rect x="-150" y="-50" width="300" height="100" rx="20" fill="#ffb3c6" stroke="${K}" stroke-width="5"/><text y="16" text-anchor="middle" font-size="40">SICAK → KIZ</text></g>`;
 if(sc>0)g+=`<g transform="translate(950,170) scale(${sc})"><rect x="-170" y="-50" width="340" height="100" rx="20" fill="#a9d6f5" stroke="${K}" stroke-width="5"/><text y="16" text-anchor="middle" font-size="40">SERİN → ERKEK</text></g>`;
 return g}
// 10-12: yumurtadan çıkış
function sHatch(t){const a=ST[10],c=W(10,'çıt');let g=`<rect width="1280" height="720" fill="#8f7550"/>`;for(let i=0;i<30;i++)g+=`<circle cx="${(i*173)%1280}" cy="${(i*97)%720}" r="${4+i%4*3}" fill="#7f6644"/>`;
 const z=lerp(1,1.8,ph(t,ST[11],ST[11]+1));
 g+=`<g transform="translate(640,400) scale(${z}) translate(-640,-400)">`;
 const op=ph(t,c,c+.6);
 if(t<c)g+=egg(640,470,3.4,t,{wob:5,crack:cl((t-a-.5)/1.5),sx:1.12,sy:.92});
 else{g+=eggOpen(640,470,3.4,op);g+=`<g transform="translate(560,380) scale(${.9*op})">${turtle(0,0,1,t,{baby:1,swim:.2,tooth:1,bigHead:1.1})}</g>`}
 g+=`</g>`;
 const n=Math.min(60,Math.max(1,Math.floor(lerp(1,60.99,ph(t,a+.2,c-.4)))));if(t<c+.2)g+=card(n+'. GÜN',1080,120,46,t,a);
 g+=big('ÇIT!',960,240,120,t,c,'#ffd34d');
 if(t>ST[11]-.2)g+=card('YUMURTA DİŞİ',940,600,48,t,W(11,'yumurta dişi'),{until:ST[12]});
 if(t>ST[11]){const ar=pop(t,W(11,'yumurta dişi')+.2,.4);if(ar>0)g+=`<g transform="translate(${640+(560-640+215*.9)*z},${400+(380-400-14*.9)*z}) scale(${ar})"><circle r="46" fill="none" stroke="#e04f5f" stroke-width="7"/></g>`}
 if(t>ST[12]-.3){g+=`<rect width="1280" height="720" fill="#8f7550" opacity="${ph(t,ST[12]-.3,ST[12]+.2)}"/>`;
  if(t>ST[12])for(let i=0;i<12;i++){const x=150+(i%6)*200,y=260+Math.floor(i/6)*260;const ct=W(12,'Çıt')+(i%3)*.35+Math.floor(i/3)*.08;const o=ph(t,ct,ct+.4);g+=t<ct?egg(x,y+80,1.5,t,{wob:4,sx:1.1,sy:.92}):eggOpen(x,y+80,1.5,o)+`<g transform="translate(${x-30},${y+40}) scale(${.4*o})">${turtle(0,0,1,t,{baby:1,swim:.3,ph:i})}</g>`;}
  g+=big('ÇIT! ÇIT! ÇIT!',640,130,80,t,W(12,'Çıt'),'#ffd34d')}
 return g}
// 13-15: birlikte kazma (asansör)
function sDig(t){const a=ST[13];const up=ph(t,W(14,'Böylece'),E(15));
 const C=[[a-.3,430,860,2],[E(15)+.4,430,640,1.8]];
 let inner='';const ny=lerp(900,560,up);
 inner+=`<ellipse cx="430" cy="${ny}" rx="150" ry="90" fill="#6f5a3a" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<14;i++){const xx=330+(i%5)*50+(Math.floor(i/5)%2)*25,yy=ny+40-Math.floor(i/5)*40;inner+=`<g transform="translate(${xx},${yy}) rotate(${-70+Math.sin(t*6+i)*15})">${turtle(0,0,.28,t*1.5,{baby:1,crawl:1,ph:i})}</g>`}
 const fall=t>ST[14]&&t<W(14,'Böylece')+3;if(fall)for(let i=0;i<10;i++){const q=((t*1.4+i/10)%1);inner+=`<circle cx="${350+i*18}" cy="${ny-90+q*120}" r="5" fill="#d9bd7a" stroke="${K}" stroke-width="2"/>`}
 let g=cam(C,t,beachWorld(t,{nest:false,inner}));
 if(t>W(14,'Böylece'))g+=`<g transform="translate(1080,380)"><rect x="-70" y="-110" width="140" height="220" rx="10" fill="#cfd6dd" stroke="${K}" stroke-width="6"/><path d="M0,-80 l-30,40 l60,0Z" fill="#5cb85c" stroke="${K}" stroke-width="4"/><path d="M-40,0 L40,0 L40,90 L-40,90Z" fill="#9aa1a8" stroke="${K}" stroke-width="4"/></g>`+card('ASANSÖR GİBİ',1080,580,40,t,W(14,'asansör'));
 g+=card('HEP BİRLİKTE!',640,110,54,t,W(13,'Hep birlikte'),{until:ST[14]});
 g+=card('BİRLİKTE BAŞARDIK!',640,110,50,t,W(15,'yüz kardeş'));if(t>W(15,'yüz kardeş'))g+=heart(300,200,1.2,t,W(15,'yüz kardeş')+.2)+heart(980,180,1,t,W(15,'yüz kardeş')+.4);
 return g}
// 16-17: bekleme, gece
function sWait(t){const a=ST[16];const night=ph(t,W(17,'Çünkü'),E(17));
 const C=[[a-.3,560,360,1.6],[E(17)+.4,700,330,1.1]];
 const pk=t<W(16,'Ama bekle')?ph(t,a,a+1):1-ph(t,W(16,'Ama bekle'),W(16,'Ama bekle')+.6)*.8;
 let inner=peekHead(430,422,1,t,pk);
 if(t>ST[17]-.5&&night<.6){inner+=crab(900,420,.7,t)+gull(lerp(1300,200,ph(t,ST[17],E(17))),180,.8,t)}
 let g=cam(C,t,beachWorld(t,{night,hot:night<.3?1:0,nest:false,inner}));
 g+=card('BEKLE!',640,120,60,t,W(16,'Ama bekle'),{bg:'#ffb3b3',until:ST[17]});
 g+=card('GECEYİ BEKLE',640,120,52,t,W(17,'Gecenin'),{until:W(17,'Çünkü')+1});
 if(night>.5)g+=card('GECE GÜVENLİ',640,120,52,t,W(17,'serin'));
 return g}
// 18: kumdan fışkırış
function sBurst(t){const a=ST[18],b=W(18,'fışkırıyorsun');
 const C=[[a-.3,560,330,1.4],[W(18,'Minicik'),560,360,1.5],[E(18)+.4,560,360,1.5]];
 let inner='';for(let i=0;i<16;i++){const st=b+(i%8)*.12;const p=ph(t,st,st+.5);if(p<=0)continue;const xx=300+(i*37)%320,yy=420-p*14-(i%3)*6;inner+=`<g transform="translate(${xx},${yy})">${turtle(0,0,.22,t+i,{baby:1,crawl:1})}</g>`}
 inner+=[...Array(10)].map((_,i)=>{const q=ph(t,b,b+1);return q>0&&q<1?`<circle cx="${430+Math.cos(i)*q*160}" cy="${420-Math.sin(i*1.3+1)*q*90}" r="${6*(1-q)+2}" fill="#8f7d5a"/>`:''}).join('');
 let g=cam(C,t,beachWorld(t,{night:1,nest:false,inner}));
 const m=pop(t,W(18,'kibrit'),.5);if(m>0)g+=`<g transform="translate(980,560) scale(${m})">${matchbox(0,0,1.6)}</g>`+`<g transform="translate(980,470) scale(${m})">${turtle(0,0,.5,t,{baby:1,swim:.2})}</g>`;
 g+=card('5 CM',980,140,56,t,W(18,'beş'));return g}
// 19-21: ay ışığı ve koşu
function sMoonRun(t){const a=ST[19];const C=[[a-.3,700,330,1.1],[ST[20],1100,330,.95],[ST[21],800,380,1.25],[E(21)+.4,980,400,1.25]];
 let inner='';const run=ph(t,ST[21],E(21)+.3);
 for(let i=0;i<10;i++){const off=(i%5)*60,row=Math.floor(i/5);const x=lerp(380+off,1000+off*.4,cl(run*1.15-i*.03)),y=lerp(426,452,cl(run*1.15-i*.03))+row*6;inner+=`<g transform="translate(${x},${y-8})">${turtle(0,0,.2,t*1.3+i,{baby:1,crawl:1})}</g>`}
 let g=cam(C,t,beachWorld(t,{night:1,nest:false,moonPath:t>ST[20]-.2,inner}));
 g+=qmark(640,260,.8,t,W(19,'hangi tarafta'));
 if(t>ST[20])g+=`<g opacity="${ph(t,ST[20],ST[20]+1)}">${card('DENİZ DAHA PARLAK',760,620,44,t,W(20,'aydınlıktır'),{until:ST[21]})}</g>`;
 g+=card('TIPIŞ TIPIŞ!',640,120,54,t,W(21,'tıpış'));return g}
// 22-23: dalga ve yüzme
function sWave(t){const a=ST[22];const sl=W(22,'Şlap');let g=seaBg(t,{surface:1});
 const wv=ph(t,a,sl);g+=`<path d="M${lerp(1400,300,wv)},70 q120,-120 260,0 q-60,40 -140,30Z" fill="#cfeaf5" stroke="${K}" stroke-width="5"/>`;
 const sw=ph(t,sl,E(23));g+=turtle(lerp(300,900,sw),lerp(160,380,ph(t,sl,sl+1.5)),.9,t,{baby:1,rot:lerp(30,0,ph(t,sl,sl+1.5))});
 g+=big('ŞLAP!',640,240,110,t,sl,'#bfe6f5');
 g+=card('1 GÜN 1 GECE',980,600,48,t,W(23,'Bir gün'));g+=card('KANAT GİBİ',320,600,48,t,W(23,'kanat'));return g}
// 24-26: kayıp yıllar
function sLost(t){const a=ST[24];let g=seaBg(t,{surface:1,deep:.3});
 for(let i=0;i<4;i++){const y=200+i*110;g+=`<path d="M${((t*80+i*300)%1600)-300},${y} l120,0 l-20,-14 M${((t*80+i*300)%1600)-180},${y} l-20,14" fill="none" stroke="#bfe6f5" stroke-width="6" stroke-linecap="round" opacity=".6"/>`}
 g+=seaweedMat(560,82,1.6,t);g+=seaweedMat(1100,86,1.1,t+2);
 const hide=ph(t,W(25,'yosun'),W(25,'yosun')+1.2);g+=turtle(lerp(200,560,hide),lerp(400,120,hide),.55,t,{baby:1});
 g+=card('KAYIP YILLAR',640,640,56,t,W(24,'kayıp yıllar'));
 if(t>ST[26]){for(let i=0;i<8;i++){const p=((t*.5+i/8)%1);g+=`<circle cx="${520+Math.cos(i)*120*(1-p)}" cy="${150+Math.sin(i*2)*60*(1-p)}" r="5" fill="#f7b7d8" stroke="${K}" stroke-width="2"/>`}g+=card('GÜVENDE',300,250,46,t,W(26,'güvendesin'))}
 g+=qmark(1100,380,.7,t,W(24,'nerede olduklar'));return g}
// 27: büyüme
function sGrow(t){const a=ST[27];let g=seaBg(t,{surface:1,floor:1});const gr=ph(t,a+.3,W(27,'On yaşına')+.8);
 g+=turtle(lerp(400,620,gr),360,lerp(.45,1.5,gr),t,{baby:gr<.4});
 g+=card('10 YAŞ',1050,140,56,t,W(27,'On yaşına'));g+=card('KOCAMAN!',300,140,50,t,W(27,'kocaman'));return g}
// 28-30: iri baş, yemek
function sHead(t){const a=ST[28];let g=seaBg(t,{floor:1});
 const z=lerp(1.4,2.2,ph(t,a,a+1.2));const eat=t>ST[29];
 g+=`<g transform="translate(${eat?380:520},${eat?380:360})">${turtle(0,0,z,t,{bigHead:t>W(28,'kocaman')?1.25:1,mouth:eat?Math.abs(Math.sin(t*7))*1:0,swim:.4})}</g>`;
 g+=card('İRİBAŞ',1000,140,60,t,W(28,'iribaş'),{until:ST[29]});
 if(t>ST[29]&&t<ST[30]){g+=crab(980,560,1.3,t);g+=big('KIRT KIRT!',960,220,80,t,W(29,'kırt'),'#ffd34d');g+=card('GÜÇLÜ ÇENE',980,400,44,t,W(29,'çene'))}
 if(t>ST[30]-.2){g+=jelly(lerp(1050,900,ph(t,ST[30],E(30))),lerp(300,330,ph(t,ST[30],E(30))),1.4,t);g+=big('ŞAPIR ŞUPUR!',820,150,72,t,W(30,'şapır'),'#f7b7d8')}
 return g}
// 31-32: kabuk ve kaçış
function sShell(t){const a=ST[31];let g=seaBg(t,{floor:1});
 const xr=t>W(31,'çünkü')&&t<ST[32];g+=turtle(560,380,1.9,t,{xray:xr,swim:.3});
 if(xr)g+=card('KABUK = KEMİK',640,110,52,t,W(31,'omurganla'));else g+=card('KABUK = EVİN',640,110,52,t,W(31,'evin'),{until:W(31,'çünkü')});
 if(t>ST[32]-.3){g+=`<rect width="1280" height="720" fill="#e9f6e0" opacity="${ph(t,ST[32]-.3,ST[32]+.2)}"/>`;
  if(t>ST[32]){g+=`<rect y="520" width="1280" height="200" fill="#9cc47a"/>`;const inP=ph(t,W(32,'başlarını'),W(32,'başlarını')+.8);g+=tortoise(320,520,1.5,t,inP);g+=card('KARA KAPLUMBAĞASI',320,620,36,t,ST[32]+.2);
   const run=ph(t,W(32,'Onun yerine'),E(32)+.3);g+=`<rect x="640" y="0" width="640" height="720" fill="#3f86ad"/>`+turtle(lerp(900,1500,run),330,.8,t,{swim:2});if(t>W(32,'Onun yerine'))g+=[0,1,2].map(i=>`<line x1="${lerp(900,1500,run)-180-i*20}" y1="${300+i*30}" x2="${lerp(900,1500,run)-260-i*20}" y2="${300+i*30}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`).join('');
   g+=xmark(960,200,.9,t,W(32,'çekemezsin'));g+=card('HIZLI YÜZGEÇLER',960,620,40,t,W(32,'hızlı'))}}
 return g}
// 33-34: nefes ve uyku
function sBreath(t){const a=ST[33];let g=seaBg(t,{surface:1,floor:1});
 if(t<ST[34]){const up=ph(t,W(33,'nefes almak'),E(33));g+=turtle(640,lerp(420,100,up),1.1,t,{rot:lerp(0,-25,up)});if(up>.9){g+=big('NEFES!',900,190,80,t,E(33)-.3,'#fff')}g+=card('AKCİĞER',300,200,48,t,W(33,'Akciğerlerinle'))}
 else{g+=turtle(640,560,1.1,t,{sleep:1,swim:.1});for(let i=0;i<3;i++){const q=((t*.6+i/3)%1);g+=`<text x="${800+q*80}" y="${480-q*120}" font-size="${36+i*8}" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${1-q}">Z</text>`}g+=clock(1080,200,1.2,t,W(34,'saatlerce'));g+=card('SAATLERCE',1080,350,44,t,W(34,'saatlerce')+.3)}
 return g}
// 35: büyüklük
function sSize(t){const a=ST[35];let g=bgFlat('#e8f4ff','#d2e8fb',t);g+=`<rect y="560" width="1280" height="160" fill="#c9b07e" stroke="${K}" stroke-width="5"/>`;
 g+=turtle(500,470,1.6,t,{swim:.2});g+=ruler(240,780,640,t,a+.3,'');g+=card('~1 METRE',510,690,40,t,a+1);
 const p=pop(t,W(35,'yüz kilo'),.5);if(p>0)g+=`<g transform="translate(1020,560) scale(${p})">${person(0,0,1.5)}</g>`;
 g+=card('100 KG',1020,150,56,t,W(35,'yüz kilo'));return g}
// 36-38: eve dönüş
function sReturn(t){const a=ST[36];let g=`<rect width="1280" height="720" fill="#7fc3e3"/>`;
 g+=`<path d="M0,0 L520,0 L470,120 L360,200 L280,260 L160,300 L0,320Z" fill="#e3b363" stroke="${K}" stroke-width="6"/>`;
 g+=`<g transform="translate(300,250)">${pop(t,a+.2,.4)>0?'<path d="M0,0 C-22,-30 -26,-44 -26,-56 A26,26 0 0 1 26,-56 C26,-44 22,-30 0,0Z" fill="#e04f5f" stroke="#111" stroke-width="5"/>':''}</g>`;
 const rt=ph(t,ST[37],W(37,'Haritan'));const P='M1150,620 C900,640 700,560 600,460 C500,360 420,320 310,262';
 g+=`<path d="${P}" fill="none" stroke="#e04f5f" stroke-width="8" stroke-dasharray="18 14" pathLength="100" stroke-dashoffset="0" opacity="${rt>0?1:0}" style="stroke-dasharray:${rt*100} 200"/>`;
 const tp=rt;const pts=[[1150,620],[900,630],[700,560],[600,460],[500,360],[420,320],[310,262]];const k=Math.min(5.999,tp*6),i=Math.floor(k),f=k-i;const tx=lerp(pts[i][0],pts[i+1][0],f),ty=lerp(pts[i][1],pts[i+1][1],f);
 g+=`<g transform="translate(${tx},${ty})">${turtle(0,0,.45,t,{flip:true})}</g>`;
 g+=card('EVE DÖN!',640,110,60,t,W(36,'Eve dön'),{bg:'#ffd34d',until:ST[37]+.5});
 if(t>W(37,'Haritan')){g+=card('HARİTA YOK',900,180,44,t,W(37,'Haritan'))+xmark(1080,180,.6,t,W(37,'Haritan')+.2);g+=card('PUSULA YOK',900,290,44,t,W(37,'pusulan'))+xmark(1080,290,.6,t,W(37,'pusulan')+.2)}
 if(t>ST[38]-.3){g+=`<rect width="1280" height="720" fill="#1d2b4f" opacity="${ph(t,ST[38]-.3,ST[38]+.2)}"/>`;if(t>ST[38]){g+=stars(t,40)+globe(640,380,170,t);g+=card('MIKNATIS GÜCÜ',640,640,50,t,W(38,'mıknatıs'));g+=qmark(980,250,.7,t,W(38,'çözemedi'))}}
 return g}
// 39: yumurtlama (sen)
function sLay(t){const a=ST[39];const C=[[a-.3,900,330,1],[W(39,'Kumsalı'),700,360,1.3],[E(39)+.4,660,400,1.5]];
 const cr=ph(t,a,W(39,'çukurunu'));let inner='';const pit=ph(t,W(39,'çukurunu'),W(39,'yumurtalarını'));
 if(pit>0)inner+=`<path d="M560,420 Q600,${420+120*pit} 680,${420+130*pit} Q760,${420+120*pit} 800,420Z" fill="#8f7550" stroke="${K}" stroke-width="5"/>`;
 if(t>W(39,'yumurtalarını'))inner+=teggs(680,520,Math.floor(lerp(1,20,ph(t,W(39,'yumurtalarını'),E(39)))),.8,t);
 inner+=turtle(lerp(1250,640,cr),lerp(450,420,cr)-50,1,t,{flip:true,crawl:cr<1,swim:pit>0&&pit<1?1.6:.2});
 let g=cam(C,t,beachWorld(t,{night:1,nest:false,inner}));g+=card('SIRA SENDE!',640,110,54,t,W(39,'tıpkı annen'));g+=heart(980,200,1.2,t,W(39,'yumurtalarını'));return g}
// 40: yaş
function sAge(t){const a=ST[40];let g=rays('#ffd34d','#ffbf3a',t);g+=turtle(560,420,1.5,t,{glasses:1,swim:.2});
 const n=Math.floor(lerp(0,70,ph(t,a+.2,W(40,'yetmiş')+.6)));g+=big(n+'+ YIL',640,170,110,t,a+.2,'#fff');g+=card('BİR DEDE KADAR!',640,640,50,t,W(40,'dede'));return g}
// 41-43: koruma
function sProtect(t){const a=ST[41];let g='';
 if(t<ST[42]){g+=bgFlat('#e8f4ff','#d2e8fb',t);for(let i=0;i<50;i++){const x=180+(i%10)*92,y=180+Math.floor(i/10)*80;const keep=[7,23,41].includes(i);const fade=keep?1:1-ph(t,W(41,'sadece'),W(41,'sadece')+1.4);if(fade>0)g+=`<g opacity="${fade}" transform="translate(${x},${y})">${turtle(0,0,.2,t+i,{baby:1,swim:.3})}</g>`}g+=card('SADECE BİRKAÇI',640,640,52,t,W(41,'sadece'))}
 else if(t<ST[43]){const C=[[ST[42]-.3,560,330,1.4],[E(42)+.4,520,340,1.6]];let inner='';const v=ph(t,W(42,'gönüllüler'),W(42,'kafes'));inner+=person(lerp(80,300,v),420,.8);
  g+=cam(C,t,beachWorld(t,{nest:false,inner:inner+(t>W(42,'kafes')?`<g transform="translate(430,420) scale(${pop(t,W(42,'kafes'),.5)})">${cage(0,0,1)}</g>`:'')}));g+=card('GÖNÜLLÜLER',640,110,52,t,W(42,'gönüllüler'));}
 else{const C=[[ST[43]-.3,700,330,1.1],[E(43)+.4,700,330,1.1]];let inner=streetlamp(200,420,1.4,1);const conf=ph(t,W(43,'yanlış'),E(43));for(let i=0;i<5;i++)inner+=`<g transform="translate(${lerp(560+i*30,330+i*20,conf)},${414+i*3})">${turtle(0,0,.2,t+i,{baby:1,crawl:1,flip:conf>0.05})}</g>`;
  g+=cam(C,t,beachWorld(t,{night:1,nest:false,inner}));g+=xmark(330,170,1,t,W(43,'ışık tutulmuyor'))+card('IŞIK YOK',330,290,48,t,W(43,'ışık tutulmuyor')+.2);g+=qmark(700,230,.6,t,W(43,'yanlış'))}
 return g}
// 44-45: biz ne yapabiliriz
function sWe(t){const a=ST[44];let g=bgFlat('#fff3d6','#ffe5ad',t);
 if(t<ST[45]){g+=card('BİZ NE YAPABİLİRİZ?',640,100,52,t,a+.2);
  const r=[[W(44,'çukurları'),'ÇUKURLARI KAPAT',(x,y)=>shovel(x,y,1,t),true],[W(44,'fener'),'GECE FENER YOK',(x,y)=>flash(x,y,.8),false],[W(44,'çöplerimizi'),'ÇÖPLERİ DENİZE ATMA',(x,y)=>bottle(x-30,y,.9)+bag(x+40,y,.7,t),false]];
  r.forEach(([tm,txt,f,ok],i)=>{const p=pop(t,tm,.45);if(p<=0)return;const y=250+i*150;g+=`<g transform="translate(0,${(1-p)*40})" opacity="${p}">${f(330,y+20)}<text x="480" y="${y+14}" font-size="40" fill="${K}">${txt}</text></g>`+(ok?tick(1080,y,1.1,t,tm+.3):xmark(1080,y,.8,t,tm+.3))})}
 else{g+=`<rect y="520" width="1280" height="200" fill="#f0d79a" stroke="${K}" stroke-width="5"/>`;const run=ph(t,ST[45],E(45));g+=`<g transform="translate(${lerp(300,1000,run)},500)">${turtle(0,0,.45,t,{baby:1,crawl:1})}</g>`;
  g+=`<g transform="translate(${lerp(300,1000,run)},${260})">${hand(0,0,1.1)}</g>`+xmark(lerp(300,1000,run),250,1.2,t,W(45,'hiç dokunmayız'));g+=card('DOKUNMA!',640,110,54,t,W(45,'dokunmayız'),{bg:'#ffb3b3',until:W(45,'Çünkü')});g+=card('ONUN YOLCULUĞU',640,110,52,t,W(45,'Çünkü'))}
 return g}
// 46-48: özet
const REC=[[sDive,()=>E(2)-.2,46,'Kumun altında'],[sPing,()=>E(5)-.2,46,'pinpon'],[sTemp,()=>E(9)-.3,46,'sıcaklığı'],
 [sDig,()=>E(15)-.3,47,'Yüz kardeşinle'],[sMoonRun,()=>E(21)-.3,47,'ayın ışığını'],[sLost,()=>E(26)-.3,47,'Kayıp yıllarında'],
 [sHead,()=>W(29,'kırt')+.5,48,'İri başınla'],[sBreath,()=>E(34)-.3,48,'uyurken'],[sReturn,()=>W(37,'pusulan')+.6,48,'haritasız']];
function sRecap(t){let g=bgFlat('#cfe9f2','#bfe0ee',t);const sc=t<ST[47]-.3?46:t<ST[48]-.3?47:48;
 REC.filter(r=>r[2]===sc).forEach((r,i)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const ww=380,hh=ww*9/16,x=40+i*410,y=180;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,90,50,t,ST[46]);return g}
// 49-50: final
function sFinal(t){const a=ST[49];const C=[[a-.3,700,330,1.05],[E(50)+1,760,340,1.1]];
 let inner='';const em=ph(t,W(49,'minicik'),W(49,'minicik')+1.2);for(let i=0;i<6;i++)inner+=peekHead(380+i*40,422,.5,t,cl(em*1.4-i*.08));
 const run=ph(t,ST[50],E(50));for(let i=0;i<8;i++){const x=lerp(380+(i%4)*40,950+(i%4)*30,cl(run*1.2-i*.05)),y=lerp(426,452,cl(run*1.2-i*.05));if(t>ST[50])inner+=`<g transform="translate(${x},${y-8})">${turtle(0,0,.2,t*1.3+i,{baby:1,crawl:1})}</g>`}
 let g=cam(C,t,beachWorld(t,{night:1,nest:false,moonPath:1,inner}));
 const kd=ph(t,W(50,'O sensin'),W(50,'O sensin')+1.2);
 if(kd>0)g+=`<g transform="translate(0,${lerp(420,0,kd)})"><path d="M-20,720 L-20,600 Q200,560 460,590 Q640,610 760,660 L780,720Z" fill="#c9b07e" stroke="${K}" stroke-width="6"/>${kidsBob(t,.6,-90,215)}</g>`;
 g+=card('SEN BİR DENİZ KAPLUMBAĞASISIN!',640,110,44,t,W(50,'Sen bir deniz'),{bg:'#ffd34d'});return g}

// ================= kurgu =================
const SH=[[0,sMapTR],[B(2),sDive,'iris'],[B(3),sMom,'fade'],[B(5),sPing,'push'],[B(6),sMom,'push'],[B(8),sTemp,'fade'],[B(10),sHatch,'iris'],
 [B(13),sDig,'iris'],[B(16),sWait,'fade'],[B(18),sBurst,'fade'],[B(19),sMoonRun,'fade'],[B(22),sWave,'push'],[B(24),sLost,'fade'],[B(27),sGrow,'fade'],
 [B(28),sHead,'push'],[B(31),sShell,'push'],[B(33),sBreath,'push'],[B(35),sSize,'push'],[B(36),sReturn,'iris'],[B(39),sLay,'fade'],[B(40),sAge,'zoom'],
 [B(41),sProtect,'push'],[B(44),sWe,'iris'],[B(46),sRecap,'iris'],[B(49),sFinal,'fade']];
