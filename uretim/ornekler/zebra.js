// ================= zebra (Equus quagga, ova zebrası) =================
let ZID=0;const ZW='#fbfaf5';
function zleg(x,y,len,ang,o){const d=(ang*57.3).toFixed(1);const fill=o.back?'#e9e6dc':(o.legc||ZW);let s=`<g transform="translate(${x},${y}) rotate(${d})"><rect x="-12" y="-8" width="24" height="${len+8}" rx="11" fill="${fill}" stroke="${K}" stroke-width="4"/>`;
 if(!o.plainLeg)for(let k=1;k<4;k++)s+=`<rect x="-11" y="${(len*k/4.4).toFixed(1)}" width="22" height="${(len*.075).toFixed(1)}" fill="${o.sc}"/>`;
 return s+`<rect x="-13" y="${len-18}" width="26" height="18" rx="5" fill="${K}"/></g>`}
// zebra: orijin ayakların ortası (yer). sağa bakar. o: pose stand|walk|run|kick|rear|roll, up(0 yatık..1 ayakta), graze(0..1 baş eğik), baby, sc, flip, sleep, ears('back'), mouth, op, thin, quagga, seed, wob, ph, hr(baş ek açı), nosmile, wet, alert
function zebra(x,y,s,t,o={}){const id=++ZID,p0=o.ph||0,baby=!!o.baby;const sc=o.sc||(baby?'#8a5a34':'#1b1b1b');const L=baby?178:150;const up=o.up==null?1:o.up;const pose=o.pose||'stand';
 const Lr=L*lerp(.3,1,up);const by=-(Lr+48);let legs='',legsB='';
 const HX=[-88,-66],FX=[68,90];let aH=[0,0],aF=[0,0];
 if(pose==='walk'){const w=Math.sin(t*5.5+p0)*.32;aH=[w,-w];aF=[-w,w]}
 else if(pose==='run'||pose==='swim'){const w=Math.sin(t*13+p0)*.75;aH=[w,w*.6];aF=[-w,-w*.6]}
 else if(pose==='kick'){const k=o.kp==null?1:o.kp;aH=[1.35*k,1.15*k];aF=[-.1,.05]}
 else if(pose==='rear'){aF=[-1.1,-.7];aH=[.15,-.05]}
 else if(pose==='roll'){const w=Math.sin(t*9+p0)*.5;aH=[w,-w];aF=[-w,w]}
 if(up<1){const f=1-up;aH=aH.map((a,i)=>a+f*(i?1.2:1.45));aF=aF.map((a,i)=>a-f*(i?1.2:1.45))}
 const wob=o.wob?Math.sin(t*16)*o.wob:0;
 const lo={sc,plainLeg:o.quagga,legc:o.legc};
 legsB+=zleg(HX[1],by+24,Lr,aH[1]+wob,{...lo,back:1})+zleg(FX[1],by+24,Lr,aF[1]-wob,{...lo,back:1});
 legs+=zleg(HX[0],by+28,Lr,aH[0]-wob,lo)+zleg(FX[0],by+28,Lr,aF[0]+wob,lo);
 // kuyruk
 const ts=Math.sin(t*3+p0)*14;let tail=`<path d="M-126,${by-22} Q${-160+ts},${by+20} ${-150+ts*1.4},${by+86}" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M-126,${by-22} Q${-160+ts},${by+20} ${-150+ts*1.4},${by+86}" fill="none" stroke="${ZW}" stroke-width="5" stroke-linecap="round"/><ellipse cx="${-150+ts*1.4}" cy="${by+96}" rx="10" ry="22" fill="${K}"/>`;
 // gövde
 const bodyFill=o.quagga?'#c99a62':(baby?'#fbf1e2':ZW);
 let body=`<defs><clipPath id="zb${id}"><ellipse cx="0" cy="${by}" rx="132" ry="62"/></clipPath></defs><ellipse cx="0" cy="${by}" rx="132" ry="62" fill="${bodyFill}" stroke="${K}" stroke-width="${SW}"/><g clip-path="url(#zb${id})">`;
 const sd=o.seed||0,sw=o.thin?6:(baby?9:12);
 for(let i=0;i<11;i++){const x0=-118+i*24+((i*sd*7)%9)-4;if(o.quagga&&x0<10)continue;const bend=8+((i+sd)%3)*6;
  if(x0<-70)body+=`<path d="M${x0+40},${by-70} Q${x0-10},${by} ${x0-40},${by+60}" stroke="${sc}" stroke-width="${sw}" fill="none" stroke-linecap="round"/>`;
  else body+=`<path d="M${x0},${by-70} Q${x0+bend},${by} ${x0-4+((i+sd)%2)*6},${by+(o.thin?30:52)}" stroke="${sc}" stroke-width="${sw}" fill="none" stroke-linecap="round"/>`;
  if(sd&&i%3===sd%3)body+=`<path d="M${x0+4},${by-30} l8,22" stroke="${sc}" stroke-width="${sw*.7}" stroke-linecap="round"/>`}
 if(o.quagga)body+=`<rect x="10" y="${by-80}" width="140" height="160" fill="${ZW}" opacity=".35"/>`;
 body+=`</g><ellipse cx="-30" cy="${by-34}" rx="60" ry="12" fill="#fff" opacity=".35"/>`;
 if(o.wet)for(let i=0;i<5;i++)body+=`<path d="M${-80+i*40},${by+40+((t*60+i*20)%40)} q4,8 0,12 q-4,-4 0,-12Z" fill="#7fc8ff" stroke="${K}" stroke-width="2"/>`;
 // boyun + baş
 const gr=(o.graze||0)*78+(o.hr||0)+(pose==='rear'?-10:0);const hs=baby?1.22:1;
 const ears=o.ears==='back'?-62:(o.ears==='fwd'?14:0);
 let nk=`<g transform="translate(96,${by-22}) rotate(${gr.toFixed(1)})">`;
 nk+=`<defs><clipPath id="zn${id}"><path d="M-46,22 L36,34 L104,-112 L44,-150Z"/></clipPath></defs>`;
 nk+=`<path d="M-56,8 L34,-162" stroke="${K}" stroke-width="${baby?30:26}" stroke-linecap="round"/><path d="M-56,8 L34,-162" stroke="${ZW}" stroke-width="${baby?22:18}" stroke-linecap="round"/><path d="M-56,8 L34,-162" stroke="${sc}" stroke-width="${baby?22:18}" stroke-dasharray="9 9"/>`;
 nk+=`<path d="M-46,22 L36,34 L104,-112 L44,-150Z" fill="${o.quagga?'#d8b07a':(baby?'#fbf1e2':ZW)}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><g clip-path="url(#zn${id})">`;
 for(let k=0;k<7;k++){const yy=18-k*25;nk+=`<path d="M-70,${yy+18} L130,${yy-12}" stroke="${sc}" stroke-width="${o.thin?6:11}"/>`}
 nk+=`</g>`;
 // baş
 const mo=o.mouth?6+Math.abs(Math.sin(t*10))*8:0;
 nk+=`<g transform="translate(72,-138) scale(${hs}) rotate(52)">`;
 for(const e of [-1,1]){const ex=-18+e*4,ey=-28;nk+=`<g transform="translate(${ex},${ey}) rotate(${-40+ears+e*6+(o.thin?-10:0)})"><path d="M-14,0 C-18,-${o.thin?62:46} -2,-${o.thin?72:56} 6,-${o.thin?70:54} C14,-30 12,-10 12,0Z" fill="${ZW}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M-4,-8 C-6,-30 0,-40 4,-40" stroke="${sc}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`}
 nk+=`<defs><clipPath id="zh${id}"><ellipse cx="34" cy="0" rx="66" ry="31"/></clipPath></defs><ellipse cx="34" cy="0" rx="66" ry="31" fill="${ZW}" stroke="${K}" stroke-width="${SW}"/><g clip-path="url(#zh${id})">`;
 for(let k=0;k<4;k++)nk+=`<path d="M${-12+k*17},-40 L${-6+k*17},40" stroke="${sc}" stroke-width="${o.thin?5:8}"/>`;
 nk+=`<ellipse cx="88" cy="${mo/2}" rx="26" ry="${33+mo/2}" fill="#2a2a2a"/></g>`;
 if(mo)nk+=`<path d="M98,${12} q-12,${mo} -26,${mo*.6}" fill="#7a1f2a" stroke="${K}" stroke-width="3"/>`;
 nk+=`<circle cx="86" cy="-6" r="4.5" fill="#555"/>`;
 if(o.sleep)nk+=`<path d="M-6,-12 q10,8 20,0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 else nk+=`<circle cx="4" cy="-12" r="${baby?12:10}" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${7+(o.look||0)}" cy="-11" r="${baby?7:6}" fill="${K}"/><circle cx="5" cy="-14" r="2.4" fill="#fff"/>`;
 if(!o.nosmile&&!o.mouth)nk+=`<path d="M62,20 q12,6 22,2" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 if(o.nosmile)nk+=`<path d="M62,24 q12,-6 22,0" stroke="#ccc" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 nk+=`</g></g>`;
 let inner=legsB+tail+body+nk+legs;
 if(pose==='kick'){const k=o.kp==null?1:o.kp;inner=`<g transform="rotate(${(14*k).toFixed(1)} 90 0)">${inner}</g>`}
 if(pose==='rear')inner=`<g transform="rotate(-24 -78 0)">${inner}</g>`;
 if(pose==='roll'){const c=(by-62)/2;inner=`<g transform="translate(0,${(2*c).toFixed(1)}) scale(1,-1)">${inner}</g>`}
 const bob=(pose==='walk'?Math.abs(Math.sin(t*5.5+p0))*-5:(pose==='run'?Math.abs(Math.sin(t*13+p0))*-14:Math.sin(t*1.8+p0)*1.5));
 const fl=o.flip?-s:s;
 return `<g transform="translate(${x},${(y+bob*s).toFixed(1)}) scale(${fl},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${inner}</g>`}
// ================= diğer çizimler =================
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
function gnu(x,y,s,t,o={}){const w=o.walk?Math.sin(t*5.5+(o.ph||0))*.3:0;const col='#6b6a72',dk='#55545c';const head=o.graze?60:0;
 const lg=(lx,a,b)=>`<g transform="translate(${lx},-130) rotate(${(a*57).toFixed(1)})"><rect x="-9" y="-6" width="18" height="136" rx="8" fill="${b?dk:col}" stroke="${K}" stroke-width="4"/><rect x="-10" y="116" width="20" height="14" rx="4" fill="${K}"/></g>`;
 let g=lg(-60,-w,1)+lg(70,w,1)+`<path d="M-100,-150 q-30,30 -24,80" stroke="${K}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
 g+=`<path d="M-110,-150 C-110,-200 20,-230 100,-190 C130,-170 120,-110 90,-104 C20,-96 -60,-100 -100,-112 C-118,-120 -112,-140 -110,-150Z" fill="${col}" stroke="${K}" stroke-width="${SW}"/>`;
 for(let i=0;i<6;i++)g+=`<path d="M${10+i*14},-206 l-4,30" stroke="${dk}" stroke-width="5"/>`;
 g+=lg(-40,w,0)+lg(90,-w,0);
 g+=`<g transform="translate(100,-190) rotate(${head})"><path d="M0,0 L40,-30 L90,40 L60,70Z" fill="${col}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M40,-30 q-30,-10 -26,-40 M40,-30 q30,-20 50,-6" stroke="#d9d2c4" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M40,-30 q-30,-10 -26,-40 M40,-30 q30,-20 50,-6" stroke="${K}" stroke-width="2" fill="none"/><path d="M60,70 q-6,24 -20,30" stroke="#3a3a3e" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="80" cy="56" rx="16" ry="20" fill="#3a3a3e"/><circle cx="50" cy="0" r="6" fill="#fff" stroke="${K}" stroke-width="2"/><circle cx="51" cy="1" r="3" fill="${K}"/></g>`;
 return `<g transform="translate(${x},${(y-(o.walk?Math.abs(Math.sin(t*5.5+(o.ph||0)))*4:0)).toFixed(1)}) scale(${o.flip?-s:s},${s})">${g}</g>`}
function croc(x,y,s,t){const b=Math.sin(t*1.5)*4;return `<g transform="translate(${x},${y+b}) scale(${s})"><path d="M-120,0 Q-110,-30 -60,-26 L90,-16 Q130,-12 140,0Z" fill="#5a7d3a" stroke="${K}" stroke-width="5"/>${[0,1,2,3].map(i=>`<path d="M${-40+i*30},-24 l10,-12 l10,12" fill="#4a6a2e" stroke="${K}" stroke-width="3"/>`).join('')}<circle cx="-70" cy="-34" r="14" fill="#6a8d48" stroke="${K}" stroke-width="4"/><circle cx="-68" cy="-36" r="6" fill="#ffd34d"/><rect x="-70" y="-42" width="3" height="12" fill="${K}"/></g>`}
function water(y,t,c='#3f9fd6',op=1){let d=`M0,${y}`;for(let x=0;x<=1280;x+=40)d+=` L${x},${(y+Math.sin(x*.02+t*2)*8).toFixed(1)}`;return `<path d="${d} L1280,720 L0,720Z" fill="${c}" opacity="${op}" stroke="${K}" stroke-width="4"/><path d="${d}" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/>`}
function fly(x,y,s,t,r=0){const f=Math.sin(t*60)*.5+.5;return `<g transform="translate(${x},${y}) scale(${s}) rotate(${r})"><ellipse cx="-6" cy="-12" rx="${14}" ry="${8+f*6}" fill="#e8f6ff" stroke="${K}" stroke-width="2.5" opacity=".9"/><ellipse cx="6" cy="-12" rx="14" ry="${8+f*6}" fill="#e8f6ff" stroke="${K}" stroke-width="2.5" opacity=".9"/><ellipse cx="0" cy="0" rx="20" ry="10" fill="#5a4a3a" stroke="${K}" stroke-width="3"/><circle cx="18" cy="-2" r="7" fill="#3a8a4a" stroke="${K}" stroke-width="2.5"/></g>`}
function fingerprint(x,y,s,t,a){const p=pop(t,a);if(p<=0)return '';let g=`<ellipse rx="70" ry="90" fill="#fffdf6" stroke="${K}" stroke-width="5"/>`;for(let i=1;i<7;i++)g+=`<path d="M${-i*9},${30} C${-i*10},${-i*13} ${i*10},${-i*13} ${i*9},${20+i*3}" fill="none" stroke="#8a6a4a" stroke-width="4" stroke-linecap="round"/>`;return `<g transform="translate(${x},${y}) scale(${s*p})">${g}</g>`}
function person(x,y,s,c='#5aa5c9',o={}){const arm=o.wave?`<path d="M30,-160 L70,${-220+Math.sin((o.t||0)*8)*10}" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M30,-160 L70,${-220+Math.sin((o.t||0)*8)*10}" stroke="#f3c9a0" stroke-width="10" stroke-linecap="round"/>`:'';
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})">${arm}<circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="${o.hair||'#5a3a22'}"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/>${o.talk?`<ellipse cx="0" cy="-194" rx="7" ry="${3+Math.abs(Math.sin((o.t||0)*10))*6}" fill="${K}"/>`:`<path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/>`}<rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function drop(x,y,s,c){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-90 C30,-40 60,-10 60,30 C60,70 30,90 0,90 C-30,90 -60,70 -60,30 C-60,-10 -30,-40 0,-90Z" fill="${c}" stroke="${K}" stroke-width="6"/><ellipse cx="-24" cy="20" rx="10" ry="22" fill="#fff" opacity=".45"/></g>`}
function car(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-120,-30 L-110,-70 Q-100,-90 -60,-92 L40,-92 Q70,-90 90,-60 L130,-50 Q150,-46 150,-20 L150,-10 L-120,-10Z" fill="#e04f5f" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-90,-62 L-80,-84 L-20,-84 L-20,-62Z M0,-62 L0,-84 L36,-84 Q56,-82 70,-62Z" fill="#cfeaff" stroke="${K}" stroke-width="4"/><circle cx="-70" cy="-8" r="26" fill="#333" stroke="${K}" stroke-width="5"/><circle cx="90" cy="-8" r="26" fill="#333" stroke="${K}" stroke-width="5"/><circle cx="-70" cy="-8" r="9" fill="#bbb"/><circle cx="90" cy="-8" r="9" fill="#bbb"/></g>`}
function speedo(x,y,s,t,a,txt){const p=pop(t,a);if(p<=0)return '';const ang=-120+lerp(0,200,ph(t,a,a+1.2))+Math.sin(t*20)*2;return `<g transform="translate(${x},${y}) scale(${s*p})"><path d="M-110,30 A110,110 0 1 1 110,30" fill="#fffdf6" stroke="${K}" stroke-width="6"/>${[...Array(9)].map((_,i)=>{const r=(-210+i*30)*Math.PI/180;return `<line x1="${Math.cos(r)*84}" y1="${Math.sin(r)*84}" x2="${Math.cos(r)*100}" y2="${Math.sin(r)*100}" stroke="${K}" stroke-width="5"/>`}).join('')}<line x1="0" y1="0" x2="0" y2="-84" stroke="#e04f5f" stroke-width="9" stroke-linecap="round" transform="rotate(${ang})"/><circle r="12" fill="${K}"/><text y="70" text-anchor="middle" font-size="40" fill="${K}">${txt}</text></g>`}
function bubble(x,y,s,t,a,txt,until){const p=pop(t,a);if(p<=0||(until&&t>until))return '';const w=txt.length*30+60;return `<g transform="translate(${x},${y}) scale(${s*p})"><path d="M${-w/2},-50 H${w/2} Q${w/2+20},-50 ${w/2+20},-30 V30 Q${w/2+20},50 ${w/2},50 H20 L-10,90 L-6,50 H${-w/2} Q${-w/2-20},50 ${-w/2-20},30 V-30 Q${-w/2-20},-50 ${-w/2},-50Z" fill="#fffdf6" stroke="${K}" stroke-width="5"/><text y="16" text-anchor="middle" font-size="46" fill="${K}">${txt}</text></g>`}
function dust(x,y,s,t,a){if(t<a)return '';let g='';for(let i=0;i<8;i++){const q=((t-a)*.8+i/8)%1;g+=`<circle cx="${x+Math.cos(i*.8)*120*q*s}" cy="${y-60*q*s-Math.abs(Math.sin(i))*30*s}" r="${(20+q*40)*s}" fill="#d9bd7a" opacity="${.6*(1-q)}"/>`}return g}
function zz(x,y,s,t,a){if(t<a)return '';let g='';for(let i=0;i<3;i++){const q=((t-a)*.5+i/3)%1;g+=`<text x="${x+q*60}" y="${y-q*120}" font-size="${(30+q*30)*s}" fill="#fff" stroke="${K}" stroke-width="3" paint-order="stroke" opacity="${1-q}">Z</text>`}return g}
function fence(x1,x2,y){let g=`<path d="M${x1},${y-70} H${x2} M${x1},${y-40} H${x2}" stroke="${K}" stroke-width="8"/><path d="M${x1},${y-70} H${x2} M${x1},${y-40} H${x2}" stroke="#bbb" stroke-width="3" stroke-dasharray="10 6"/>`;for(let x=x1;x<=x2;x+=110)g+=`<rect x="${x-8}" y="${y-100}" width="16" height="100" fill="#8a5a36" stroke="${K}" stroke-width="4"/>`;return g}
function sign(x,y,s,txt,c='#5cb85c'){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-8" y="-150" width="16" height="150" fill="#8a5a36" stroke="${K}" stroke-width="4"/><rect x="-${txt.length*16+30}" y="-220" width="${txt.length*32+60}" height="80" rx="14" fill="${c}" stroke="${K}" stroke-width="5"/><text y="-166" text-anchor="middle" font-size="44" fill="#fff" stroke="${K}" stroke-width="3" paint-order="stroke">${txt}</text></g>`}
function scaleBal(x,y,s,t,L,R){const tl=Math.sin(t*2)*2;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,0 L0,-260 L40,0Z" fill="#c9a06a" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><g transform="translate(0,-260) rotate(${tl})"><rect x="-360" y="-10" width="720" height="20" rx="10" fill="#8a5a36" stroke="${K}" stroke-width="5"/><g transform="translate(-280,-10)"><rect x="-120" y="-8" width="240" height="16" rx="6" fill="#fffdf6" stroke="${K}" stroke-width="4"/>${L}</g><g transform="translate(280,-10)"><rect x="-120" y="-8" width="240" height="16" rx="6" fill="#fffdf6" stroke="${K}" stroke-width="4"/>${R}</g></g></g>`}
function teeth(x,y,s,t,a,b){const p=pop(t,a);if(p<=0)return '';let g=`<rect x="-420" y="-150" width="840" height="300" rx="30" fill="#fffdf6" stroke="${K}" stroke-width="6"/><path d="M-380,-40 H380" stroke="#e8a0a8" stroke-width="40" stroke-linecap="round"/><path d="M-380,40 H380" stroke="#e8a0a8" stroke-width="40" stroke-linecap="round"/>`;
 const ch=Math.abs(Math.sin(t*8))*14;
 for(let i=0;i<6;i++)g+=`<rect x="${-380+i*30}" y="${-60+ch*.3}" width="24" height="44" rx="6" fill="#fff" stroke="${K}" stroke-width="3"/><rect x="${-380+i*30}" y="${16-ch*.3}" width="24" height="44" rx="6" fill="#fff" stroke="${K}" stroke-width="3"/>`;
 if(t>b)for(let i=0;i<6;i++)g+=`<rect x="${20+i*60}" y="-62" width="54" height="46" rx="8" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M${30+i*60},-28 h34" stroke="#ccc" stroke-width="3"/><rect x="${20+i*60}" y="16" width="54" height="46" rx="8" fill="#fff" stroke="${K}" stroke-width="3"/>`;
 g+=`<text x="-290" y="125" text-anchor="middle" font-size="32" fill="${K}">ön dişler</text>`+(t>b?`<text x="190" y="125" text-anchor="middle" font-size="32" fill="${K}">arka dişler</text>`:'');
 return `<g transform="translate(${x},${y}) scale(${s*p})">${g}</g>`}
function lens(x,y,r,inner,id){return `<defs><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${K}" stroke-width="10"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#c9d2dc" stroke-width="4"/><path d="M${x+r*.7},${y+r*.7} L${x+r*1.2},${y+r*1.2}" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M${x+r*.72},${y+r*.72} L${x+r*1.18},${y+r*1.18}" stroke="#8a5a36" stroke-width="18" stroke-linecap="round"/>`}
function vruler(x,y1,y2,t,a,txt){if(t<a)return '';const p=ph(t,a,a+.8);const yy=lerp(y1,y2,p);return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${yy}" stroke="${K}" stroke-width="16" stroke-linecap="round"/><line x1="${x}" y1="${y1}" x2="${x}" y2="${yy}" stroke="#ffd34d" stroke-width="9" stroke-linecap="round"/><line x1="${x-24}" y1="${y1}" x2="${x+24}" y2="${y1}" stroke="${K}" stroke-width="7"/>${p>.98?`<line x1="${x-24}" y1="${y2}" x2="${x+24}" y2="${y2}" stroke="${K}" stroke-width="7"/>`:''}`+card(txt,x,(y1+y2)/2,40,t,a+.7)}
function herd(t,n,y,s,o={}){let g='';for(let i=0;i<n;i++){const x=((i*173+(o.dx||0))%1500)-110;g+=zebra(x,y+(i%3)*18,s*(1+(i%3)*.08),t,{ph:i,seed:i%5,pose:o.pose,flip:o.flip,graze:o.graze&&i%2?1:0})}return g}
function LBL(t){if(t<B(3))return 'GİRİŞ';if(t<B(11))return 'SEVİYE 1';if(t<B(16))return 'SEVİYE 2';if(t<B(22))return 'SEVİYE 3';if(t<B(31))return 'SEVİYE 4';if(t<B(37))return 'SEVİYE 5';if(t<B(44))return 'SEVİYE 6';if(t<B(52))return 'SEVİYE 7';if(t<B(61))return 'SEVİYE 8';return 'FİNAL'}

// ================= sahneler =================
function sIntro(t){let g=savanna(t);for(let i=0;i<5;i++)g+=zebra(120+i*260,470,.32,t,{ph:i,seed:i,graze:i%2,op:pop(t,W(2,'ailen'))>0?1:0});
 g+=zebra(620,660,1.05,t,{look:Math.sin(t)*2});g+=tuft(120,700,1,t)+tuft(1160,710,1.1,t);
 if(t<W(2,'Siyah'))g+=big('ZEBRA OLARAK DOĞDUN!',640,150,72,t,ST[1]+.1,'#fff');
 g+=card('ÇİZGİLER',260,110,44,t,W(2,'Siyah'),{until:W(2,'Hadi')});g+=card('HIZLI BACAKLAR',640,110,44,t,W(2,'hızlı'),{until:W(2,'Hadi')});g+=card('KOCAMAN AİLE',1030,110,44,t,W(2,'kocaman'),{until:W(2,'Hadi')});
 if(t>W(2,'Hadi'))g+=card('AFRİKA ÇAYIRLARI',640,110,46,t,W(2,'Afrika'),{bg:'#ffd34d'});return g}
function sBirth(t){let g='';
 if(t<ST[4]){g+=savanna(t,{dawn:1});g+=zebra(520,640,.95,t,{look:2,hr:t>W(3,'dünyaya')?30:0});if(t>W(3,'dünyaya')){const p=pop(t,W(3,'dünyaya'),.6);g+=`<g transform="translate(820,650) scale(${p}) translate(-820,-650)">${zebra(820,650,.6,t,{baby:1,up:0,sleep:1,wet:1})}</g>`}
  for(let i=0;i<7;i++)g+=tuft(40+i*200,720,1.3,t);g+=card('TAM 1 YIL KARINDA',640,110,44,t,W(3,'tam bir yıl'),{until:W(3,'Sonunda')});if(t>W(3,'Sonunda'))g+=card('MERHABA DÜNYA!',640,110,48,t,W(3,'dünyaya'),{bg:'#ffd34d'})}
 else if(t<ST[5]){const C=[[ST[4],640,360,1],[E(4),640,420,1.35]];g+=cam(C,t,savanna(t,{dawn:1})+zebra(380,640,.95,t,{hr:30})+zebra(720,650,.75,t,{baby:1,up:.15,wet:1,wob:.04}));
  g+=card('BİRKAÇ DAKİKALIK',640,110,46,t,W(4,'birkaç'),{until:W(4,'Islak')});if(t>W(4,'Islak'))g+=card('ISLAK VE TİTREK',640,110,46,t,W(4,'Islak'),{until:W(4,'bacakların')});if(t>W(4,'bacakların'))g+=card('SIRIK GİBİ BACAKLAR!',640,110,46,t,W(4,'sırık'),{bg:'#ffd34d'})}
 else if(t<ST[6]){g+=savanna(t,{dawn:1});const a=W(5,'İlk'),b=W(5,'düşüyorsun'),c=W(5,'vazgeçmiyorsun'),d=W(5,'ayağa'),e=W(5,'yürüyorsun');
  let up=0;if(t<b)up=ph(t,a,b)*.7;else if(t<b+.4)up=lerp(.7,0,ph(t,b,b+.4));else if(t>c)up=ph(t,c,d+.3);
  const wk=t>e-.4;const mx=wk?lerp(420,700,ph(t,e-.4,E(5)+.5)):420;g+=zebra(mx,640,.95,t,{pose:wk?'walk':'stand',hr:wk?0:30});g+=zebra(wk?mx+300:720,650,.7,t,{baby:1,up,wob:up<1?.05:0,pose:wk?'walk':'stand'});
  if(t>b&&t<b+1)g+=bolt(760,430,1.2,t,b);g+=card('PAT!',900,330,40,t,b,{until:c});
  g+=card('VAZGEÇME!',640,110,46,t,c,{until:W(5,'saat')});if(t>W(5,'saat'))g+=clock(1120,220,.9,t,W(5,'saat'))+card('1 SAAT BİLE DOLMADAN!',640,110,44,t,W(5,'saat'),{bg:'#ffd34d'})}
 else if(t<ST[7]){g+=savanna(t);for(let i=0;i<8;i++)g+=tuft(600+i*90,560,.8,t);g+=lion(1000,560,.5,t,{pose:'crouch',flip:1})+lion(780,580,.45,t,{pose:'crouch',flip:1,col:'#b59a6a',hyena:1});for(let i=0;i<8;i++)g+=tuft(560+i*100,600,.9,t);
  g+=zebra(280,660,.8,t,{look:3,ears:'fwd'})+zebra(470,670,.55,t,{baby:1});g+=card('ASLANLAR',640,110,46,t,W(6,'aslanlar'),{bg:'#ffb3b3',until:W(6,'sırtlanlar')});if(t>W(6,'sırtlanlar'))g+=card('SIRTLANLAR',640,110,46,t,W(6,'sırtlanlar'),{bg:'#ffb3b3'})}
 else if(t<ST[8]){g+=bgFlat('#fff1d6','#ffe4b5',t);g+=scaleBal(640,640,1,t,`<g transform="scale(.7)">${zebra(0,0,.62,t,{baby:1})}</g>`,`<g transform="scale(.75)">${person(0,0,1,'#e04f5f',{hair:'#2b1a10'})}</g>`);
  g+=card('30 KİLO',640,110,52,t,W(7,'otuz'),{bg:'#ffd34d',until:W(7,'Yani')});if(t>W(7,'Yani'))g+=card('İLKOKUL ÇOCUĞU KADAR!',640,110,46,t,W(7,'ilkokula'))}
 else{const dk=ph(t,W(8,'koyulaşacak')-.2,W(8,'koyulaşacak')+.8);g+=savanna(t);g+=zebra(640,690,1.1,t,{baby:1,sc:lc('#8a5a34','#1b1b1b',dk),look:2});g+=ring(560,330,t,W(8,'kabarık'),'#ffd34d',90);
  g+=card('KABARIK TÜYLER',640,110,46,t,W(8,'kabarık'),{until:W(8,'kahverengi')});if(t>W(8,'kahverengi'))g+=card('KAHVERENGİ ÇİZGİLER',640,110,46,t,W(8,'kahverengi'),{until:W(8,'Büyüdükçe'),bg:'#f3d2b0'});if(t>W(8,'Büyüdükçe'))g+=card('BÜYÜDÜKÇE KOYULAŞIR',640,110,46,t,W(8,'Büyüdükçe'))}
 return g}
function sMom(t){let g='';
 if(t<ST[10]){g+=savanna(t);const a=W(9,'diğer');const p=ph(t,a,a+1.2),bk=ph(t,W(9,'uzak'),W(9,'uzak')+1);const ox=lerp(1400,lerp(960,1150,bk),p);
  g+=zebra(ox,640,.75,t,{flip:1,pose:p<1&&bk<.1?'walk':'stand',ph:1,seed:2})+zebra(ox+180,620,.7,t,{flip:1,pose:p<1&&bk<.1?'walk':'stand',ph:2,seed:3});
  g+=zebra(520,660,1,t,{ears:t>W(9,'uzak')?'back':0,hr:-6})+zebra(300,670,.6,t,{baby:1});if(t>W(9,'uzak'))g+=xmark(830,400,1,t,W(9,'uzak'));
  g+=card('İLK GÜNLER',640,110,46,t,ST[9]+.2,{until:W(9,'Neden')});if(t>W(9,'Neden'))g+=qmark(640,240,.9,t,W(9,'Neden'))+card('NEDEN Mİ?',640,110,48,t,W(9,'Neden'))}
 else{if(t<W(10,'Böylece')){g+=bgFlat('#e8f7ff','#d6efff',t);g+=zebra(460,660,1.15,t,{hr:20})+zebra(900,670,.75,t,{baby:1,flip:1,look:3});
   g+=card('ÇİZGİLERİ',300,110,42,t,W(10,'çizgilerini'))+card('KOKUSU',640,110,42,t,W(10,'kokusunu'))+card('SESİ',960,110,42,t,W(10,'sesini'));g+=heart(700,330,1.2,t,W(10,'ezberlemen'))}
  else{g+=savanna(t);for(let i=0;i<9;i++)g+=zebra(80+i*140,520+(i%3)*50,.45,t,{ph:i,seed:i,flip:i%2});const p=ph(t,W(10,'Böylece'),E(10)-.6);g+=zebra(lerp(1150,760,p),690,.55,t,{baby:1,flip:1,pose:p<1?'walk':'stand'})+zebra(640,690,.75,t,{seed:4,look:3});g+=ring(640,450,t,W(10,'kalabalık'),'#ffd34d',90);
   if(p>=1)g+=heart(700,330,1.3,t,E(10)-.6);g+=card('ANNENİ HEMEN BULURSUN!',640,110,44,t,W(10,'Böylece'),{bg:'#ffd34d'})}}
 return g}
function sFamily(t){let g='';
 if(t<ST[12]){g+=savanna(t);for(let i=0;i<4;i++)g+=zebra(880+i*130,560+(i%2)*40,.5,t,{ph:i,seed:i,flip:1});const p=ph(t,ST[11],E(11));g+=zebra(lerp(250,560,p),680,.8,t,{pose:'walk'})+zebra(lerp(80,400,p),690,.55,t,{baby:1,pose:'walk'});g+=card('2-3 GÜNLÜK',640,110,48,t,W(11,'iki üç'),{until:W(11,'sürüyle')});if(t>W(11,'sürüyle'))g+=card('SÜRÜYLE TANIŞ!',640,110,48,t,W(11,'sürüyle'),{bg:'#ffd34d'})}
 else if(t<ST[13]){g+=savanna(t);g+=zebra(330,670,1.05,t,{ears:'fwd',seed:1});g+=ring(330,450,t,W(12,'babanı'),'#ffd34d',110);
  const m=pop(t,W(12,'birkaç anne'));if(m>0){g+=zebra(760,620,.7,t,{seed:2,graze:1})+zebra(1020,640,.7,t,{seed:3})+zebra(880,690,.42,t,{baby:1,seed:4})+zebra(1160,700,.42,t,{baby:1,seed:1,flip:1})}
  g+=card('BABAN',330,110,46,t,W(12,'babanı'),{until:W(12,'aygırı')});if(t>W(12,'aygırı'))g+=card('AYGIR',330,110,48,t,W(12,'aygırı'),{bg:'#ffd34d'});g+=card('ANNELER VE YAVRULAR',900,110,40,t,W(12,'birkaç anne'))}
 else{const C=[[ST[13],640,360,1.6],[W(13,'yüzlerce'),640,360,1]];g+=cam(C,t,savanna(t)+herd(t,26,470,.28,{graze:1})+herd(t,9,560,.4,{dx:60,graze:1})+zebra(640,620,.55,t,{})+zebra(760,630,.35,t,{baby:1}));
  g+=card('AİLELER BİRLEŞİYOR',640,110,44,t,W(13,'birleşip'),{until:W(13,'yüzlerce')});if(t>W(13,'yüzlerce'))g+=card('YÜZLERCE ZEBRA!',640,110,50,t,W(13,'yüzlerce'),{bg:'#ffd34d'})}
 return g}
function sGrass(t){let g='';
 if(t<ST[15]){g+=savanna(t);const sn=t>W(14,'otları');g+=zebra(480,660,1,t,{hr:10});g+=zebra(sn?800:560,680,.62,t,{baby:1,graze:sn?.9:.15,hr:sn?0:-10,flip:sn?0:0});
  if(!sn)g+=drop(180,330,.7,'#fffdf6')+card('SÜT',180,450,40,t,W(14,'sütüyle'));if(sn){for(let i=0;i<4;i++)g+=tuft(1000+i*40,700,.6,t);g+=qmark(1080,360,.6,t,W(14,'merakla'))}
  g+=card('1 HAFTALIK',640,110,48,t,W(14,'bir haftalık'),{until:W(14,'merakla')});if(sn)g+=card('KOKLA KOKLA',640,110,46,t,W(14,'koklamaya'))}
 else{g+=savanna(t);const p=ph(t,W(15,'ısırıp'),E(15));for(let i=0;i<6;i++)g+=tuft(820+i*50,700,lerp(.9,.35,p*(i%2?1:.6)),t);g+=zebra(560,690,.75,t,{baby:1,graze:1,mouth:t>W(15,'ısırıp')});
  g+=card('1 AYLIK',640,110,48,t,W(15,'Bir aylık'),{until:W(15,'ısırıp')});if(t>W(15,'ısırıp'))g+=card('ISIR VE ÇİĞNE!',640,110,48,t,W(15,'ısırıp'),{bg:'#bff0d8'})}
 return g}
function sStripes(t){let g='';
 if(t<ST[17]){const C=[[ST[16],640,360,1],[E(16),600,430,1.9]];g+=cam(C,t,savanna(t)+zebra(640,700,1.1,t,{}));g+=big('ÇİZGİLERİNE BAKALIM!',640,150,70,t,W(16,'çizgilerine'),'#fff')}
 else if(t<ST[18]){g+=bgFlat('#e8f7ff','#d6efff',t);g+=zebra(330,640,.85,t,{seed:0})+zebra(950,640,.85,t,{seed:3,flip:1});g+=card('HER ZEBRA FARKLI!',640,110,46,t,W(17,'hiçbir'),{until:W(17,'parmak')});
  if(t>W(17,'parmak'))g+=fingerprint(640,520,1.1,t,W(17,'parmak'))+card('PARMAK İZİ GİBİ',640,110,46,t,W(17,'parmak'),{bg:'#ffd34d'})}
 else if(t<ST[19]){g+=savanna(t);g+=zebra(520,690,1.2,t,{});if(t>W(18,'Derisi')){const inner=`<rect width="1280" height="720" fill="#2e2a2a"/>`+[...Array(14)].map((_,i)=>`<path d="M${300+i*36},200 q14,140 -4,300" stroke="#fbfaf5" stroke-width="12" fill="none" opacity=".55"/>`).join('');const p=pop(t,W(18,'Derisi'));g+=`<g transform="translate(560,420) scale(${p}) translate(-560,-420)">${lens(560,420,120,inner,'ln'+ST[18])}</g>`}
  if(t<W(18,'Derisi'))g+=qmark(560,360,.8,t,W(18,'altında'));g+=card('TÜYLERİN ALTINDA?',640,110,44,t,W(18,'tüylerinin'),{until:W(18,'Derisi')});if(t>W(18,'Derisi'))g+=card('DERİ KOYU RENKLİ!',640,110,46,t,W(18,'Derisi'),{until:W(18,'Beyaz')});if(t>W(18,'Beyaz'))g+=card('BEYAZ SADECE TÜYLERDE',640,110,42,t,W(18,'Beyaz'))}
 else if(t<ST[20]){g+=bgFlat('#fff1d6','#ffe4b5',t);g+=person(330,640,1.3,'#ffffff',{hair:'#444'})+zebra(820,650,.95,t,{flip:1});g+=qmark(330,250,.7,t,W(19,'ne işe'))+qmark(1000,200,.6,t,W(19,'merak'));g+=card('BU ÇİZGİLER NE İŞE YARAR?',640,110,40,t,W(19,'çizgilerin'))}
 else if(t<ST[21]){g+=savanna(t);g+=zebra(560,680,1.1,t,{look:-2,ears:'fwd'});const a=W(20,'at sinek');
  for(let i=0;i<5;i++){const q=cl((t-a-i*.5)/3);if(q<=0)continue;const tx=420+i*60,ty=330;let fx,fy;if(q<.5){fx=lerp(1300,tx,q*2);fy=lerp(120+i*40,ty,q*2)}else{const r=(q-.5)*2;fx=tx+Math.sin(r*6+i)*80+r*-200;fy=ty-r*260+Math.cos(r*5)*30}g+=fly(fx,fy,1.1,t,q<.5?0:-30)}
  g+=card('AT SİNEKLERİ',640,110,46,t,a,{until:W(20,'Sinekler')});if(t>W(20,'şaşırıp'))g+=card('ŞAŞIRIP GEÇİYOR!',640,110,46,t,W(20,'şaşırıp'),{bg:'#ffd34d'})}
 else{g+=savanna(t);g+=zebra(560,680,1.1,t,{});for(let i=0;i<3;i++)g+=fly(1000+Math.sin(t*2+i)*80,200+i*70,.9,t)+xmark(1000+Math.sin(t*2+i)*80,200+i*70,.5,t,W(21,'koruma'));
  g+=card('SİNEKLERE KARŞI KORUMA',640,110,44,t,W(21,'sineklerden'),{until:W(21,'Bilim'),bg:'#bff0d8'});if(t>W(21,'Bilim'))g+=qmark(250,330,.7,t,W(21,'başka'))+card('BAŞKA İŞLERİ? ARAŞTIRILIYOR',640,110,38,t,W(21,'başka'))}
 return g}
function sEat(t){let g='';
 if(t<ST[23]){g+=savanna(t);const x=((t-ST[22])*260+100)%1600-160;g+=zebra(x,680,.82,t,{pose:'run'});for(let i=0;i<4;i++)g+=`<path d="M${x-200-i*30},${520+i*30} h-${80+i*20}" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>`;
  g+=card('6 AYLIK',640,110,48,t,W(22,'altı'),{until:W(22,'bacakların')});if(t>W(22,'bacakların'))g+=card('GÜÇLÜ BACAKLAR!',640,110,48,t,W(22,'bacakların'),{bg:'#ffd34d'})}
 else if(t<ST[24]){g+=savanna(t);g+=herd(t,7,560,.45,{graze:1});g+=zebra(640,700,.85,t,{graze:1,mouth:1});g+=clock(1120,230,.8,t,W(23,'günün'));
  g+=card('GÜNÜN ÇOĞU: OTLAMAK',640,110,44,t,W(23,'günün'),{until:W(23,'kıtır')});if(t>W(23,'kıtır'))g+=big('KITIR KITIR!',640,150,74,t,W(23,'kıtır'),'#bff0d8')}
 else if(t<ST[25]){g+=bgFlat('#fff1d6','#ffe4b5',t);g+=teeth(640,420,1.2,t,ST[24]+.1,W(24,'arka'));g+=card('MAKAS',300,110,46,t,W(24,'makas'));if(t>W(24,'değirmen'))g+=card('DEĞİRMEN',900,110,46,t,W(24,'değirmen'),{bg:'#ffd34d'})}
 else{g+=savanna(t);g+=`<ellipse cx="640" cy="640" rx="520" ry="80" fill="#4fb0dc" stroke="${K}" stroke-width="5"/><ellipse cx="560" cy="620" rx="200" ry="20" fill="#fff" opacity=".3"/>`;for(let i=0;i<4;i++)g+=zebra(240+i*250,560,.55,t,{graze:1,ph:i,seed:i,flip:i%2});g+=card('HER GÜN SU',640,110,48,t,W(25,'Her gün'),{bg:'#bfe6ff'})}
 return g}
function sCare(t){let g='';
 if(t<ST[27]){g+=savanna(t);const rl=t>W(26,'yuvarlanıyorsun')-.3;g+=dust(640,640,1.2,t,W(26,'yuvarlanıyorsun')-.3);g+=zebra(640,rl?650:690,.8,t,rl?{pose:'roll'}:{up:0});
  g+=card('SIRTÜSTÜ YUVARLAN!',640,110,46,t,W(26,'sırtüstü'),{until:W(26,'toz')});if(t>W(26,'toz'))g+=card('TOZ BANYOSU',640,110,50,t,W(26,'toz'),{bg:'#f3dca0'})}
 else if(t<ST[28]){g+=savanna(t);g+=zebra(470,680,.95,t,{hr:28,seed:1})+zebra(820,680,.95,t,{flip:1,hr:28,seed:3});g+=heart(640,250,1.3,t,W(27,'seviyorum'))+heart(560,200,.8,t,W(27,'seviyorum')+.3)+heart(720,200,.8,t,W(27,'seviyorum')+.5);
  g+=card('KAŞI KAŞI',640,110,46,t,W(27,'kaşıyorsunuz'),{until:W(27,'Bu,')});if(t>W(27,'seviyorum'))g+=card('"SENİ SEVİYORUM"',640,110,48,t,W(27,'seviyorum'),{bg:'#ffc9e3'})}
 else if(t<ST[29]){const back=t>W(28,'geriye');const C=[[ST[28],640,360,1],[ST[28]+1,800,330,1.6]];g+=cam(C,t,savanna(t)+zebra(560,700,1.2,t,{ears:back?'back':'fwd',nosmile:back}));
  g+=card('KULAKLAR ÖNDE: MERAKLI',640,620,40,t,W(28,'öne'),{until:W(28,'geriye')});if(back)g+=card('KULAKLAR GERİDE: KIZGIN',640,620,40,t,W(28,'geriye'),{bg:'#ffb3b3'})}
 else{g+=savanna(t);g+=zebra(480,690,1.05,t,{mouth:t>W(29,'Hii')});for(let i=0;i<3;i++)g+=zebra(980+i*110,540,.4,t,{flip:1,ph:i,ears:'fwd'});
  g+=card('KÖPEK HAVLAMASI GİBİ',640,110,44,t,W(29,'köpek'),{until:W(29,'Hii')});g+=bubble(860,240,1,t,W(29,'Hii'),'Hİİ-HAA!')}
 return g}
function sNight(t){let g=savanna(t,{night:1});const ly=t>W(30,'uzanıyorsun');g+=zebra(300,660,.8,t,{sleep:1,seed:1})+zebra(980,650,.75,t,{seed:3,flip:1,sleep:!ly,ears:ly?'fwd':0});
 g+=zebra(640,690,.75,t,{up:ly?0:1,sleep:1,seed:2});g+=zz(360,320,1,t,W(30,'uyuyabiliyorsun'));if(ly)g+=zz(700,520,1,t,W(30,'uzanıyorsun'))+ring(1080,360,t,W(30,'nöbet'),'#ffd34d',90);
 g+=card('AYAKTA UYKU',640,110,48,t,W(30,'ayakta'),{until:W(30,'nöbet')});if(t>W(30,'nöbet'))g+=card('NÖBETÇİ ZEBRA',640,110,48,t,W(30,'nöbet'),{bg:'#ffd34d'});return g}
function sMigr(t){let g='';
 if(t<ST[32]){const d=ph(t,ST[31],W(31,'kuruyor')+.5);g+=savanna(t,{dry:d});g+=zebra(520,680,.95,t,{look:3})+zebra(830,690,.6,t,{seed:2,graze:.6});
  g+=card('YAĞMURLAR BİTTİ',640,110,46,t,W(31,'yağmurlar'),{until:W(31,'Göç')});if(t>W(31,'Göç'))g+=arrow(900,300,1180,300,'#ffd34d')+card('GÖÇ ZAMANI!',640,110,52,t,W(31,'Göç'),{bg:'#ffd34d'})}
 else if(t<ST[33]){g+=savanna(t,{dry:.4});const dx=(t-ST[32])*90;for(let i=0;i<9;i++){const x=((i*170+dx)%1530)-120;g+=i%3===1?gnu(x,600+(i%2)*40,.5,t,{walk:1,ph:i}):zebra(x,600+(i%2)*40,.45,t,{pose:'walk',ph:i,seed:i})}for(let i=0;i<7;i++){const x=((i*210+dx*1.3+80)%1600)-150;g+=i%2?gnu(x,700,.7,t,{walk:1,ph:i}):zebra(x,700,.65,t,{pose:'walk',ph:i,seed:i})}
  g+=card('ZEBRALAR VE GNULAR',640,110,44,t,W(32,'gnu'),{until:W(32,'yüzlerce')});if(t>W(32,'yüzlerce'))g+=card('YÜZLERCE KİLOMETRE!',640,110,46,t,W(32,'yüzlerce'),{bg:'#ffd34d'})}
 else{g+=savanna(t,{dry:.2});const cut=ph(t,W(33,'üst'),W(33,'Arkadan'));const gn=W(33,'gnular');for(let i=0;i<10;i++){const h=lerp(1.6,.8,cut)*(t>gn?lerp(1,.6,ph(t,gn+.5,E(33))):1);g+=tuft(80+i*125,710,h,t,'#c9c060')}
  g+=zebra(430,640,.75,t,{graze:.6,mouth:cut<1});if(t>gn-.4)g+=gnu(lerp(1400,900,ph(t,gn-.4,gn+.6)),660,.75,t,{walk:t<gn+.6,graze:t>gn+.6,flip:1});
  g+=card('ÜSTTEKİ SERT OTLAR: ZEBRA',640,110,40,t,W(33,'üst'),{until:W(33,'Arkadan')});if(t>W(33,'Arkadan'))g+=card('ALTTAKİ TAZE OTLAR: GNU',640,110,40,t,W(33,'gnular'),{bg:'#bff0d8'})}
 return g}
function sRiver(t){let g='';
 if(t<ST[35]){g+=savanna(t,{trees:0});g+=water(470,t,'#5a8fa8');g+=`<path d="M0,450 L300,450 Q340,560 260,720 L0,720Z" fill="#c9a06a" stroke="${K}" stroke-width="5"/><path d="M1280,450 L1000,450 Q960,560 1040,720 L1280,720Z" fill="#c9a06a" stroke="${K}" stroke-width="5"/>`;
  g+=zebra(150,560,.5,t,{look:3,ears:'fwd'})+zebra(90,640,.6,t,{seed:2});if(t>W(34,'timsah'))g+=croc(640,600,1,t)+croc(820,520,.7,t);
  g+=card('BÜYÜK NEHİR',640,110,48,t,W(34,'nehir'),{until:W(34,'timsah')});if(t>W(34,'timsah'))g+=card('TİMSAHLAR!',640,110,50,t,W(34,'timsah'),{bg:'#ffb3b3'})}
 else if(t<ST[36]){g+=savanna(t,{trees:0});const p=ph(t,W(35,'suya'),W(35,'Başardın'));g+=`<path d="M1280,450 L1000,450 Q960,560 1040,720 L1280,720Z" fill="#c9a06a" stroke="${K}" stroke-width="5"/>`;
  for(let i=0;i<4;i++){const x=lerp(100+i*90,1060+i*50,cl(p*1.1-i*.05));const done=x>1000;g+=zebra(x,done?520+i*40:590+(i%2)*30,done?.45:.5,t,{pose:done?'stand':'run',ph:i,seed:i,wet:1})}
  g+=water(500,t,'#5a8fa8',.92);if(p>.98)g+=`<path d="M1280,470 L1010,470 Q975,560 1040,720 L1280,720Z" fill="#c9a06a" stroke="${K}" stroke-width="5"/>`+zebra(1130,640,.5,t,{seed:1,wet:1})+zebra(1050,700,.45,t,{seed:3,wet:1,flip:1});
  g+=card('HEP BİRLİKTE!',640,110,48,t,W(35,'Hep'),{until:W(35,'Başardın')});if(t>W(35,'Başardın'))g+=big('BAŞARDIN!',640,170,90,t,W(35,'Başardın'),'#ffd34d')}
 else{g+=savanna(t);g+=zebra(560,690,.95,t,{graze:1,mouth:1});g+=drop(1000,280,.6,'#fffdf6')+xmark(1000,280,.8,t,W(36,'sütünü'));g+=tick(1080,520,1.2,t,W(36,'otla'));
  g+=card('1 YAŞINDA',640,110,50,t,W(36,'bir yaşına'),{until:W(36,'otla')});if(t>W(36,'otla'))g+=card('ARTIK SADECE OT',640,110,48,t,W(36,'otla'),{bg:'#bff0d8'})}
 return g}
function sLion(t){let g='';
 if(t<ST[38]){g+=savanna(t);g+=herd(t,4,560,.45,{graze:1,dx:500});const p=ph(t,ST[37],E(37)+.4);g+=lion(lerp(80,320,p),640,.75,t,{pose:'crouch'});for(let i=0;i<6;i++)g+=tuft(40+i*90,720,1.4,t,'#9abf4a');
  g+=card('SİNSİCE YAKLAŞIYOR...',640,110,44,t,W(37,'sinsice'),{bg:'#ffb3b3'})}
 else if(t<ST[39]){g+=savanna(t);const run=t>W(38,'herkes');for(let i=0;i<4;i++){const x=run?600+i*160+(t-W(38,'herkes'))*300:600+i*160;g+=zebra(x,600+(i%2)*60,.55,t,{pose:run?'run':'stand',ph:i,seed:i,ears:'fwd',mouth:i===1&&!run})}
  g+=lion(lerp(300,600,ph(t,W(38,'herkes'),E(38)+.5)),660,.7,t,{pose:run?'run':'crouch'});if(!run)g+=big('!',730,380,120,t,W(38,'uyarı'),'#e04f5f');g+=card('UYARI!',640,110,50,t,W(38,'uyarı'),{until:W(38,'koşmaya'),bg:'#ffb3b3'});if(t>W(38,'koşmaya'))g+=card('KOŞ!',640,110,56,t,W(38,'koşmaya'),{bg:'#ffd34d'})}
 else if(t<ST[40]){g+=savanna(t,{trees:0});const dx=(t*900)%400;for(let i=0;i<5;i++)g+=`<path d="M${(i*300-dx+1600)%1600-100},${470+i*50} h-160" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`;
  g+=zebra(820,690,.85,t,{pose:'run'});if(t>W(39,'arabanın'))g+=car(lerp(-300,260,ph(t,W(39,'arabanın'),E(39))),690,1);g+=speedo(1100,260,.9,t,W(39,'altmış'),'60+');
  g+=card('SAATTE 60 KM\'DEN FAZLA',640,110,42,t,W(39,'altmış'),{until:W(39,'arabanın')});if(t>W(39,'arabanın'))g+=card('ŞEHİRDEKİ ARABADAN HIZLI!',640,110,40,t,W(39,'arabanın'),{bg:'#ffd34d'})}
 else if(t<ST[41]){g+=bgFlat('#e9dca0','#dccf8c',t);const P=s=>[100+s*1100,430+Math.sin(s*Math.PI*5)*160];let d='M'+P(0).join(',');for(let k=1;k<=40;k++)d+=' L'+P(k/40).map(v=>v.toFixed(0)).join(',');g+=`<path d="${d}" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="20 16"/>`;
  const q=ph(t,ST[40],E(40)+.3);const z=P(q),lq=cl(q-.12),l=P(lq);const zf=Math.cos(q*Math.PI*5)<0;g+=lion(l[0],l[1]+70+(t>W(40,'yoruluyor')?0:0),.45,t,{pose:'run',dizzy:t>W(40,'yoruluyor')});g+=zebra(z[0],z[1]+80,.5,t,{pose:'run'});
  g+=card('ZİKZAK!',640,110,52,t,W(40,'Zikzak'),{until:W(40,'yoruluyor')});if(t>W(40,'yoruluyor'))g+=card('ASLAN YORULUYOR',640,110,46,t,W(40,'yoruluyor'),{bg:'#ffd34d'})}
 else if(t<ST[42]){g+=savanna(t);const k=W(41,'çifte');const kp=t<k?0:(t<k+.25?ph(t,k,k+.25):1-ph(t,k+.6,k+1.1)*0);const hit=t>k+.2;
  g+=lion(hit?lerp(330,140,ph(t,k+.2,k+1.2)):330,660,.75,t,{pose:'stand',rot:hit?-ph(t,k+.2,k+.6)*15:0,dizzy:hit});g+=zebra(760,680,1,t,{pose:t>k?'kick':'stand',kp:t>k?ph(t,k,k+.25):0,ears:'back',hr:t>k?20:-10});
  if(hit)g+=bolt(520,440,2,t,k+.2)+spark(560,380,1.4,t,k+.2);g+=card('BABA SÜRÜYÜ KORUR',640,110,44,t,W(41,'Babanın'),{until:k});if(t>k)g+=big('ÇİFTE!',640,170,100,t,k,'#ffd34d')}
 else if(t<ST[43]){g+=savanna(t);const C=[];for(let i=0;i<10;i++){const a=i/10*Math.PI*2;C.push([640+Math.cos(a)*400,610+Math.sin(a)*90,a])}C.sort((a,b)=>a[1]-b[1]);
  const back=C.filter(c=>c[1]<610),front=C.filter(c=>c[1]>=610);back.forEach((c,i)=>g+=zebra(c[0],c[1],.42,t,{seed:i,flip:c[0]>640}));g+=zebra(580,615,.3,t,{baby:1})+zebra(700,620,.3,t,{baby:1,flip:1});front.forEach((c,i)=>g+=zebra(c[0],c[1],.5,t,{seed:i+2,flip:c[0]>640}));
  g+=lion(1180,560,.4,t,{flip:1,op:.9});g+=card('YAVRULAR ORTADA',640,110,46,t,W(42,'Yavrular'),{until:W(42,'Yetişkinler')});if(t>W(42,'Yetişkinler'))g+=card('DUVAR GİBİ!',640,110,52,t,W(42,'duvar'),{bg:'#ffd34d'})}
 else{g+=savanna(t);const dx=(t-ST[43])*260;for(let i=0;i<6;i++)g+=zebra(500+i*110+Math.sin(i)*40+dx*.3,560+(i%3)*50,.5,t,{pose:'run',ph:i,seed:i});g+=lion(250,660,.6,t,{pose:'stand'});g+=qmark(330,330,.8,t,W(43,'kafasını'));
  g+=card('ÇİZGİLER ŞAŞIRTIR MI?',640,110,44,t,W(43,'çizgiler'),{until:W(43,'Bilim')});if(t>W(43,'Bilim'))g+=card('HÂLÂ ARAŞTIRILIYOR',640,110,46,t,W(43,'Bilim'),{bg:'#bfe6ff'})}
 return g}
function sGrow(t){let g='';
 if(t<ST[45]){g+=savanna(t);g+=zebra(640,690,1,t,{seed:2,look:2});g+=card('2 YAŞINDA',640,110,52,t,W(44,'iki'),{bg:'#ffd34d'})}
 else if(t<ST[46]){g+=savanna(t);g+=zebra(160,580,.5,t,{flip:1})+zebra(260,600,.45,t,{flip:1,seed:2});const p=ph(t,W(45,'ayrılıp'),E(45));g+=zebra(lerp(400,760,p),680,.7,t,{pose:p>0&&p<1?'walk':'stand',seed:1});for(let i=0;i<3;i++)g+=zebra(950+i*120,600+(i%2)*50,.55,t,{flip:1,seed:i+3,ph:i});
  g+=card('ERKEK ZEBRA',640,110,48,t,W(45,'erkek'),{until:W(45,'bekâr')});if(t>W(45,'bekâr'))g+=card('BEKÂRLAR GRUBU',640,110,48,t,W(45,'bekâr'),{bg:'#bfe6ff'})}
 else if(t<ST[47]){g+=savanna(t);const r=t>W(46,'şaha')&&t<W(46,'koşuşturuyorsunuz');const run=t>W(46,'koşuşturuyorsunuz');
  if(run){const dx=(t-W(46,'koşuşturuyorsunuz'))*250;g+=zebra(420+dx,680,.75,t,{pose:'run'})+zebra(700+dx,660,.7,t,{pose:'run',seed:3,ph:1})}else{g+=zebra(480,690,.8,t,{pose:r?'rear':'stand',hr:20})+zebra(800,690,.8,t,{flip:1,pose:r?'rear':'stand',seed:3,hr:20})}
  g+=card('İT!',320,110,48,t,W(46,'itiyor'))+card('ŞAHA KALK!',640,110,48,t,W(46,'şaha'))+card('KOŞ!',960,110,48,t,W(46,'koşuşturuyorsunuz'))}
 else if(t<ST[48]){g+=savanna(t);const p=ph(t,W(47,'başka'),W(47,'katılıyorsun')+.5);for(let i=0;i<3;i++)g+=zebra(820+i*150,630+(i%2)*40,.6,t,{flip:1,seed:i+1});g+=zebra(lerp(200,640,p),690,.7,t,{pose:p<1?'walk':'stand',seed:4});if(p>=1)g+=heart(740,360,1.1,t,W(47,'arkadaşlar'))+heart(900,320,.8,t,W(47,'arkadaşlar')+.3);
  g+=card('DİŞİ ZEBRA',640,110,48,t,W(47,'dişiysen'),{until:W(47,'başka')});if(t>W(47,'başka'))g+=card('YENİ AİLE, YENİ ARKADAŞLAR',640,110,40,t,W(47,'başka'),{bg:'#ffc9e3'})}
 else if(t<ST[49]){g+=savanna(t);g+=zebra(560,680,1.15,t,{});if(t>W(48,'ilkokula'))g+=person(1010,680,1.05,'#e04f5f',{hair:'#2b1a10'});g+=vruler(300,680,680-150*1.15*1.18,t,W(48,'Omuzların'),'1,30 M');
  g+=card('YILLAR GEÇİYOR',640,110,46,t,W(48,'Yıllar'),{until:W(48,'Omuzların')});if(t>W(48,'ilkokula'))g+=card('ÇOCUKTAN DAHA UZUN!',640,110,44,t,W(48,'ilkokula'),{bg:'#ffd34d'})}
 else{g+=savanna(t);const f=t>W(49,'Dişi zebralar');if(!f){g+=zebra(330,680,1,t,{seed:1,ears:'fwd'});g+=zebra(780,640,.7,t,{seed:2,graze:1})+zebra(1030,660,.7,t,{seed:3,flip:1})}else{g+=zebra(560,680,1,t,{seed:3,hr:20})+zebra(800,690,.5,t,{baby:1,flip:1});g+=heart(680,300,1.2,t,W(49,'ilk yavru'))}
  g+=card('KENDİ AİLESİ',640,110,48,t,W(49,'kendi'),{until:W(49,'Dişi zebralar')});if(f)g+=card('3 YAŞINDAN SONRA İLK YAVRU',640,110,40,t,W(49,'üç yaşından'),{bg:'#ffc9e3'})}
 return g}
function sBaby(t){let g='';
 if(t<ST[51]){g+=savanna(t,{dawn:1});const a=W(50,'Tıpkı');const up=t<a?0:ph(t,a,a+1.6);g+=zebra(460,660,1,t,{hr:30,seed:2})+zebra(780,670,.68,t,{baby:1,up,wob:up<1?.04:0,wet:up<.3});for(let i=0;i<7;i++)g+=tuft(40+i*200,720,1.3,t);
  g+=card('SENİN YAVRUN!',640,110,50,t,W(50,'senin de'),{bg:'#ffd34d',until:a});if(t>a)g+=card('TIPKI SENİN GİBİ!',640,110,48,t,a,{bg:'#ffc9e3'})}
 else{g+=savanna(t,{dawn:1});g+=zebra(380,660,.9,t,{seed:1})+zebra(640,680,.85,t,{seed:2,graze:1})+zebra(900,670,.55,t,{baby:1,flip:1})+zebra(1100,640,.7,t,{flip:1,seed:3});
  g+=card('20 YILDAN FAZLA',640,110,48,t,W(51,'yirmi'),{until:W(51,'Kocaman'),bg:'#ffd34d'});if(t>W(51,'Kocaman'))g+=card('KOCAMAN BİR AİLE',640,110,48,t,W(51,'Kocaman'))}
 return g}
const REC=[[sStripes,()=>E(17)-.3,53,'özel'],[sStripes,()=>E(20)-.3,53,'sinekleri'],[sBirth,()=>E(5)-.3,53,'yürüyor'],[sLion,()=>E(40)-.6,53,'zikzak'],[sLion,()=>E(41)-.3,53,'çifte'],[sCare,()=>E(27)-.3,54,'kaşıyor'],[sMigr,()=>E(32)-.3,54,'göç'],[sFamily,()=>E(13)-.3,54,'Ailenle']];
function sRecap(t){let g=bgFlat('#fff1d6','#ffe4b5',t);const sc=t<ST[54]-.3?53:54;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const n=arr.length,gap=n>4?245:(n>2?300:400),ww=gap-30,hh=ww*9/16,x=(1280-n*gap)/2+i*gap+15,y=260;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[52]);g+=zebra(640,720,.42,t,{});return g}
function sDanger(t){let g='';
 if(t<ST[56]){g+=savanna(t,{grey:1});g+=zebra(640,690,1,t,{nosmile:1,hr:15});g+=card('ZOR GÜNLER',640,110,50,t,W(55,'zor'),{bg:'#ffb3b3'})}
 else if(t<ST[57]){g+=bgFlat('#e8f7ff','#d6efff',t);g+=zebra(230,600,.62,t,{seed:1})+zebra(640,600,.62,t,{seed:3,sc:'#2a2a2a',legc:'#f4efe4'})+zebra(1060,600,.7,t,{thin:1,seed:2});
  g+=card('OVA ZEBRASI',230,660,32,t,W(56,'üç'))+card('DAĞ ZEBRASI',640,660,32,t,W(56,'üç')+.3)+card('GREVY ZEBRASI',1060,660,32,t,W(56,'Grevy'),{bg:'#ffd34d'});
  g+=card('3 ÇEŞİT ZEBRA',640,110,46,t,W(56,'üç'),{until:W(56,'Grevy')});if(t>W(56,'iki üç bin'))g+=card('SADECE 2-3 BİN GREVY KALDI',640,110,40,t,W(56,'iki üç bin'),{bg:'#ffb3b3'});if(t>W(56,'Grevy'))g+=ring(1060,330,t,W(56,'Grevy'),'#e04f5f',100)}
 else if(t<ST[58]){g+=savanna(t,{grey:1,trees:0});const f=t>W(57,'tarla');if(f){for(let i=0;i<6;i++)g+=`<path d="M${700+i*20},450 L${560+i*130},720" stroke="#a07a4a" stroke-width="14"/>`;g+=`<path d="M0,560 L1280,520 L1280,580 L0,620Z" fill="#666" stroke="${K}" stroke-width="4"/><path d="M0,590 L1280,550" stroke="#fff" stroke-width="5" stroke-dasharray="40 30"/>`}
  if(t>W(57,'çitler'))g+=fence(60,1220,700);g+=zebra(380,640,.6,t,{nosmile:1,seed:1})+zebra(220,650,.5,t,{nosmile:1,seed:3});if(t>W(57,'çitler'))g+=fence(60,1220,700);
  g+=card('TARLALAR VE YOLLAR',640,110,44,t,W(57,'tarla'),{until:W(57,'çitler'),bg:'#ffb3b3'});if(t>W(57,'çitler'))g+=card('ÇİTLER YOLU KESİYOR',640,110,42,t,W(57,'çitler'),{until:W(57,'avlıyor'),bg:'#ffb3b3'});if(t>W(57,'avlıyor'))g+=card('AVLANMA',640,110,50,t,W(57,'avlıyor'),{bg:'#ffb3b3'})}
 else if(t<ST[59]){const fd=ph(t,W(58,'yok oldu')-.2,E(58));g+=bgFlat('#f0e2c4','#e6d3ad',t);g+=`<rect x="290" y="200" width="700" height="460" rx="20" fill="#fffaf0" stroke="#8a6a4a" stroke-width="12"/>`;g+=zebra(640,620,.85,t,{quagga:1,sc:'#3a2a1a',op:(1-fd*.75).toFixed(2)});
  g+=card('KUAGGA',640,110,52,t,W(58,'kuagga'),{until:W(58,'yok'),bg:'#f3d2b0'});if(t>W(58,'yok'))g+=card('YOK OLDU',640,110,50,t,W(58,'yok'),{bg:'#ffb3b3'})}
 else if(t<ST[60]){g+=savanna(t);g+=person(300,690,1.2,'#5cb85c',{wave:1,t});const bp=pop(t,W(59,'derisinden'));if(bp>0)g+=`<g transform="translate(640,420) scale(${bp})"><rect x="-80" y="-60" width="160" height="120" rx="14" fill="#fbfaf5" stroke="${K}" stroke-width="5"/>${[0,1,2,3,4].map(i=>`<path d="M${-60+i*30},-60 q10,60 -4,120" stroke="${K}" stroke-width="9" fill="none"/>`).join('')}<path d="M-40,-60 q40,-60 80,0" fill="none" stroke="${K}" stroke-width="8"/></g>`;
  g+=xmark(640,420,1.3,t,W(59,'alma'));if(t>W(59,'parkları'))g+=sign(1000,700,1,'PARK')+zebra(1150,620,.4,t,{flip:1})+heart(1000,420,1,t,W(59,'destekle'));
  g+=card('DERİ EŞYA ALMA',640,110,46,t,W(59,'derisinden'),{until:W(59,'parkları'),bg:'#ffb3b3'});if(t>W(59,'parkları'))g+=card('PARKLARI DESTEKLE',640,110,46,t,W(59,'parkları'),{bg:'#bff0d8'})}
 else{g+=savanna(t);g+=person(380,690,1.25,'#5aa5c9',{talk:t<W(60,'Zebraları'),t})+person(700,690,1.1,'#e04f5f',{hair:'#2b1a10',flip:1})+person(900,690,1.05,'#ffb347',{hair:'#8a5a34'});
  const p=pop(t,W(60,'anlat'));if(p>0)g+=`<g transform="translate(560,300) scale(${p})"><path d="M-140,-90 H140 Q170,-90 170,-60 V60 Q170,90 140,90 H-60 L-110,130 L-100,90 H-140 Q-170,90 -170,60 V-60 Q-170,-90 -140,-90Z" fill="#fffdf6" stroke="${K}" stroke-width="5"/>${zebra(0,70,.33,t,{})}</g>`;
  g+=heart(800,380,1,t,W(60,'korur'))+heart(950,380,.9,t,W(60,'korur')+.2);g+=card('ARKADAŞLARINA ANLAT',640,110,44,t,W(60,'arkadaşlarına'),{until:W(60,'Zebraları')});if(t>W(60,'Zebraları'))g+=card('ÇOK KİŞİ TANIRSA, ÇOK KİŞİ KORUR',640,110,36,t,W(60,'Zebraları'),{bg:'#bff0d8'})}
 return g}
function sFinal(t){const C=[[ST[61],640,380,1],[E(61),640,360,1.08],[TOT,640,350,1.14]];
 let g=cam(C,t,`<rect x="-600" y="-600" width="2480" height="1920" fill="#ffd2a1"/>`+savanna(t,{dawn:1})+zebra(260,620,.55,t,{seed:2,flip:0})+zebra(1040,630,.6,t,{seed:3,flip:1})+zebra(880,690,.4,t,{baby:1,flip:1})+zebra(600,700,1.05,t,{look:2}));
 if(t<ST[62])g+=card('ÇİZGİLER',260,110,40,t,W(61,'Siyah'))+card('RÜZGÂR GİBİ',640,110,40,t,W(61,'rüzgâr'))+card('AİLE',1000,110,40,t,W(61,'aile'));
 g+=card('SEN BİR ZEBRASIN!',640,110,52,t,W(62,'Çünkü'),{bg:'#ffd34d'});return g}
function kartResmi(){const t=3;return `${savanna(t)}${zebra(380,620,.6,t,{seed:2})}${zebra(760,700,1.05,t,{look:2})}${zebra(1060,700,.5,t,{baby:1,flip:1})}${big('SEN BİR ZEBRASIN!',640,140,84,t,0,'#ffd34d')}`}

// ================= kurgu =================
const SH=[[0,sIntro],[B(3),sBirth,'fade'],[B(9),sMom,'fade'],[B(11),sFamily,'fade'],[B(14),sGrass,'fade'],[B(16),sStripes,'iris'],[B(22),sEat,'push'],[B(26),sCare,'fade'],[B(30),sNight,'fade'],
 [B(31),sMigr,'fade'],[B(34),sRiver,'push'],[B(37),sLion,'fade'],[B(44),sGrow,'iris'],[B(50),sBaby,'fade'],[B(52),sRecap,'iris'],[B(55),sDanger,'fade'],[B(61),sFinal,'fade']];
