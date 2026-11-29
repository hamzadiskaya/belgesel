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
// ================= zürafa (Giraffa camelopardalis) =================
let GID=0;const GB='#f7d48c',GS='#b8632a',GL='#fbecc8';
const rnd=(i,s)=>{const v=Math.sin(i*12.9898+s*78.233)*43758.5453;return v-Math.floor(v)};
function gspots(x0,y0,w,h,seed,sz,col){let g='';const cs=sz;let k=0;for(let yy=y0;yy<y0+h;yy+=cs)for(let xx=x0;xx<x0+w;xx+=cs){k++;const cx=xx+cs/2+(rnd(k,seed)-.5)*cs*.3,cy=yy+cs/2+(rnd(k+99,seed)-.5)*cs*.3;let d='';const n=6;for(let j=0;j<n;j++){const a=j/n*Math.PI*2+rnd(k,j+seed)*.5;const r=cs*(.34+rnd(k*7+j,seed)*.12);d+=(j?'L':'M')+(cx+Math.cos(a)*r).toFixed(1)+','+(cy+Math.sin(a)*r).toFixed(1)}g+=`<path d="${d}Z" fill="${col}" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`}return g}
function gleg(x,y,len,ang,o){const d=(ang*57.3).toFixed(1);const f=o.back?lc(GB,'#000000',.12):(o.hl?'#ffe680':GB);const lw=o.lw||24;
 return `<g transform="translate(${x},${y}) rotate(${d})"><rect x="${-lw/2}" y="-10" width="${lw}" height="${len+10}" rx="${lw/2}" fill="${f}" stroke="${K}" stroke-width="4"/><rect x="${-lw/2+2}" y="${len*.55}" width="${lw-4}" height="${len*.45-14}" fill="${o.back?lc(GL,'#000000',.1):(o.hl?'#fff3b0':GL)}"/><ellipse cx="0" cy="${len*.15}" rx="${lw*.3}" ry="${len*.07}" fill="${o.sc}"/><ellipse cx="0" cy="${len*.36}" rx="${lw*.26}" ry="${len*.055}" fill="${o.sc}"/><circle cx="0" cy="${len*.55}" r="${lw*.48}" fill="${o.back?lc(GL,'#000000',.1):GL}" stroke="${K}" stroke-width="3"/><rect x="${-lw/2-1}" y="${len-16}" width="${lw+2}" height="16" rx="5" fill="#3a2a1a"/></g>`}
// baş (yerel koordinat, sağa bakar). o: tongue(0..1), chew, sleep, look, oss(0..1), nosmile, mouth
function ghead(t,o={}){const id=o.id||0;const sc=o.sc||GS;let g='';const os=o.oss==null?1:o.oss;
 for(const [ox,oy,r] of [[2,-22,-14],[18,-24,6]])g+=`<g transform="translate(${ox},${oy}) rotate(${r})"><rect x="-5" y="${-26*os}" width="10" height="${26*os+4}" rx="4" fill="${GB}" stroke="${K}" stroke-width="3.5"/><circle cy="${-26*os}" r="${4+4*os}" fill="#3a2a1a" stroke="${K}" stroke-width="3"/></g>`;
 g+=`<g transform="translate(-14,-10) rotate(-28)"><ellipse cx="-12" cy="0" rx="20" ry="8" fill="${GB}" stroke="${K}" stroke-width="3.5"/><ellipse cx="-12" cy="0" rx="12" ry="3.5" fill="#e8a080"/></g>`;
 const jaw=o.chew?Math.abs(Math.sin(t*7))*6:0;const mo=o.mouth?4+Math.abs(Math.sin(t*10))*7:0;
 g+=`<ellipse cx="66" cy="${10+jaw*.5}" rx="26" ry="${17}" fill="${GL}" stroke="${K}" stroke-width="4"/>`;
 g+=`<ellipse cx="22" cy="0" rx="44" ry="25" fill="${GB}" stroke="${K}" stroke-width="${SW}"/>`;
 g+=`<path d="M4,-14 l10,-4 l6,8 l-8,6Z M-10,6 l8,-4 l6,8 l-8,4Z" fill="${sc}" opacity=".9"/>`;
 g+=`<ellipse cx="62" cy="0" rx="22" ry="17" fill="${GL}"/><ellipse cx="80" cy="-2" rx="4" ry="2.5" fill="#5a3a22"/>`;
 if(o.tongue>0){const L=110*o.tongue;const cu=o.curl?-40*o.tongue:10;g+=`<path d="M78,16 Q${84+L*.5},${22+cu*.2} ${84+L},${10+cu}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M78,16 Q${84+L*.5},${22+cu*.2} ${84+L},${10+cu}" fill="none" stroke="#4a3070" stroke-width="10" stroke-linecap="round"/><path d="M78,16 Q${80+L*.25},${20} ${82+L*.4},${18}" fill="none" stroke="#e98aa0" stroke-width="7" stroke-linecap="round"/>`}
 if(mo)g+=`<ellipse cx="74" cy="20" rx="10" ry="${mo}" fill="#7a1f2a" stroke="${K}" stroke-width="3"/>`;
 else if(!o.nosmile)g+=`<path d="M58,${20+jaw} q12,6 24,0" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/>`;else g+=`<path d="M58,24 q12,-6 24,0" stroke="${K}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 if(o.sleep)g+=`<path d="M14,-6 q9,7 18,0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 else g+=`<circle cx="22" cy="-6" r="10" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${25+(o.look||0)}" cy="-5" r="6" fill="${K}"/><circle cx="23" cy="-8" r="2.4" fill="#fff"/><path d="M14,-15 l-3,-6 M20,-17 l-1,-7 M27,-17 l2,-6" stroke="${K}" stroke-width="2.5" stroke-linecap="round"/>`;
 return g}
// zürafa: orijin ayakların ortası (yer), sağa bakar. o: baby, age(0..1), pose stand|walk|run|drink|kick|lie, up, na(boyun açısı, derece, dikeyden ileri), ha(baş dünya açısı), curl, sleep, tongue, chew, seed, flip, op, look, oss, hl, nosmile, mouth, heart, blood
function giraffe(x,y,s,t,o={}){const id=++GID,p0=o.ph||0;const age=o.baby?0:(o.age==null?1:o.age);const sc=o.sc||GS,seed=o.seed||0;
 const LF=lerp(165,230,age),LH=LF-25,NL=lerp(150,290,age)*(o.curl?.72:1);const hs=lerp(1.3,1,age);const pose=o.pose||'stand';
 let up=o.up==null?1:o.up;if(pose==='lie')up=0;const lr=lerp(.32,1,up);
 let aH=[0,0],aF=[0,0];
 if(pose==='walk'){const w=Math.sin(t*4.5+p0)*.26;aH=[w,-w];aF=[w,-w]}
 else if(pose==='run'){const w=Math.sin(t*9+p0)*.6;aH=[w,w*.7];aF=[-w,-w*.7]}
 else if(pose==='drink'){aF=[-.5,.42]}
 else if(pose==='kick'){const k=o.kp==null?1:o.kp;aF=[-1.25*k,.05]}
 if(up<1){const f=1-up;aH=aH.map((a,i)=>a+f*(i?1.25:1.5));aF=aF.map((a,i)=>a-f*(i?1.25:1.5))}
 const wob=o.wob?Math.sin(t*16)*o.wob:0;
 const dropF=pose==='drink'?LF*(1-Math.cos(.46)):0;
 const fy=-(LF*lr+18)+dropF+(pose==='kick'?0:0),hy=-(LH*lr+18);const FX=[70,90],HX=[-82,-62];
 const lo={sc,hl:o.hl};
 let legsB=gleg(HX[1],hy+4,LH*lr,aH[1]+wob,{...lo,back:1,hl:0})+gleg(FX[1],fy+4,LF*lr,aF[1]-wob,{...lo,back:1,hl:0});
 let legs=gleg(HX[0],hy+8,LH*lr,aH[0]-wob,lo)+gleg(FX[0],fy+8,LF*lr,aF[0]+wob,lo);
 const bcy=(fy+hy)/2-30,brot=Math.atan2(fy-hy,152)*57.3;
 const ts=Math.sin(t*2.6+p0)*10;
 let tail=`<path d="M-118,${hy-30} Q${-140+ts},${hy+20} ${-136+ts*1.5},${hy+100}" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M-118,${hy-30} Q${-140+ts},${hy+20} ${-136+ts*1.5},${hy+100}" fill="none" stroke="${GB}" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="${-136+ts*1.5}" cy="${hy+110}" rx="9" ry="20" fill="#2a1a10"/>`;
 let body=`<g transform="translate(0,${bcy.toFixed(1)}) rotate(${brot.toFixed(1)})"><defs><clipPath id="gb${id}"><ellipse cx="0" cy="0" rx="128" ry="58"/></clipPath></defs><ellipse cx="0" cy="0" rx="128" ry="58" fill="${GB}" stroke="${K}" stroke-width="${SW}"/><g clip-path="url(#gb${id})">${gspots(-140,-70,290,150,seed,age<.5?36:42,sc)}<ellipse cx="0" cy="58" rx="120" ry="18" fill="${GL}" opacity=".8"/></g><ellipse cx="-20" cy="-36" rx="60" ry="10" fill="#fff" opacity=".3"/>`;
 if(o.heart){const hp=1+Math.sin(t*7)*.12;body+=`<g transform="translate(70,10) scale(${hp*.9})"><path d="M0,14 C-26,-6 -18,-30 0,-16 C18,-30 26,-6 0,14Z" fill="#e0384f" stroke="${K}" stroke-width="4"/></g>`}
 body+=`</g>`;
 // boyun
 let na=o.na!=null?o.na:(pose==='drink'?118:(pose==='run'?40:22));if(pose==='lie'&&!o.curl&&o.na==null)na=8;
 na+=o.nk||0;
 const nx=96,ny=fy-44;
 if(o.curl){na=-82}const NLo=NL;
 let nk=`<g transform="translate(${nx},${ny.toFixed(1)}) rotate(${na.toFixed(1)})"><defs><clipPath id="gn${id}"><path d="M-32,26 L36,18 L15,${-NL} L-14,${-NL}Z"/></clipPath></defs>`;
 nk+=`<path d="M-32,26 L36,18 L15,${-NL} L-14,${-NL}Z" fill="${GB}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><g clip-path="url(#gn${id})">${gspots(-40,-NL-10,90,NL+40,seed+3,age<.5?30:36,sc)}</g>`;
 nk+=`<path d="M-30,10 L-15,${-NL+12}" stroke="#8a4a20" stroke-width="9" stroke-dasharray="7 5" fill="none"/>`;
 if(o.blood){const q=((t*.8)%1);nk+=`<circle cx="${lerp(0,1,0)}" cy="${lerp(10,-NL,q)}" r="9" fill="#e0384f" stroke="${K}" stroke-width="3"/><circle cx="0" cy="${lerp(10,-NL,(q+.5)%1)}" r="9" fill="#e0384f" stroke="${K}" stroke-width="3"/>`}
 if(o.valves)for(let k=1;k<5;k++)nk+=`<g transform="translate(2,${-NL*k/5})"><path d="M-10,0 L0,-8 L10,0" fill="none" stroke="#2a6bd1" stroke-width="5" stroke-linecap="round"/></g>`;
 if(o.bolus!=null){nk+=`<circle cx="0" cy="${lerp(10,-NL+10,o.bolus)}" r="13" fill="#6fb04a" stroke="${K}" stroke-width="3"/>`}
 const ha=o.ha!=null?o.ha:(pose==='drink'?70:(o.curl?0:6));
 nk+=`<g transform="translate(0,${-NL}) rotate(${(-na+ha).toFixed(1)}) scale(${o.curl?-hs:hs},${hs})">${ghead(t,{...o,sc,id})}</g></g>`;
 let inner=o.curl?legsB+tail+body+nk+legs:legsB+tail+nk+body+legs;
 if(pose==='lie')inner=legsB+tail+(o.curl?body+nk:nk+body)+legs;
 const bob=(pose==='walk'?Math.abs(Math.sin(t*4.5+p0))*-4:(pose==='run'?Math.abs(Math.sin(t*9+p0))*-12:Math.sin(t*1.6+p0)*1.2));
 const fl=o.flip?-s:s;
 return `<g transform="translate(${x},${(y+bob*s).toFixed(1)}) scale(${fl},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${inner}</g>`}
function gHeadPos(x,y,s,o={}){const age=o.baby?0:(o.age==null?1:o.age);const LF=lerp(165,230,age),NL=lerp(150,290,age);const na=(o.na!=null?o.na:22)*Math.PI/180;const fy=-(LF+18);const hx=96+NL*Math.sin(na)+30,hy=fy-44-NL*Math.cos(na);return [x+(o.flip?-1:1)*s*hx,y+s*hy]}
function tallAcacia(x,y,s,c='#5f8f3a',eat=0){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 L4,-300 L-60,-400 M4,-300 L70,-410 M4,-320 L0,-430" stroke="${K}" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M0,0 L4,-300 L-60,-400 M4,-300 L70,-410 M4,-320 L0,-430" stroke="#7a5534" stroke-width="14" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-440" rx="${190-eat*40}" ry="44" fill="${c}" stroke="${K}" stroke-width="6"/><ellipse cx="-30" cy="-456" rx="90" ry="16" fill="${lc(c,'#ffffff',.2)}"/></g>`}
function branch(x,y,s,t,leaves=1){let g=`<path d="M-500,40 Q0,-20 500,30" stroke="${K}" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M-500,40 Q0,-20 500,30" stroke="#7a5534" stroke-width="20" fill="none" stroke-linecap="round"/>`;
 for(let i=0;i<9;i++){const bx=-440+i*110,by=bx*bx/12500-12;g+=`<path d="M${bx},${by} l-14,-60 M${bx+30},${by+4} l16,54" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M${bx},${by} l-14,-60 M${bx+30},${by+4} l16,54" stroke="#f3ead0" stroke-width="4" stroke-linecap="round"/>`;
  if(i/9<leaves)g+=`<ellipse cx="${bx+56}" cy="${by-30}" rx="30" ry="14" fill="#6fb04a" stroke="${K}" stroke-width="4" transform="rotate(-30 ${bx+56} ${by-30})"/><ellipse cx="${bx+60}" cy="${by+32}" rx="26" ry="12" fill="#86c25a" stroke="${K}" stroke-width="4" transform="rotate(25 ${bx+60} ${by+32})"/>`}
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function oxpecker(x,y,s,t,ph=0){const hop=Math.abs(Math.sin(t*5+ph))*8;return `<g transform="translate(${x},${y-hop}) scale(${s})"><path d="M-6,0 L-30,6 L-8,10Z" fill="#6a4a30" stroke="${K}" stroke-width="3"/><ellipse cx="0" cy="0" rx="18" ry="12" fill="#8a6a48" stroke="${K}" stroke-width="3.5"/><circle cx="14" cy="-8" r="9" fill="#8a6a48" stroke="${K}" stroke-width="3.5"/><path d="M21,-9 L34,-5 L21,-3Z" fill="#e0384f" stroke="${K}" stroke-width="2.5"/><circle cx="16" cy="-10" r="3" fill="#ffd34d" stroke="${K}" stroke-width="1.5"/><path d="M-2,10 l-3,10 M4,10 l3,10" stroke="${K}" stroke-width="3"/></g>`}
function cow(x,y,s,t){const ch=Math.abs(Math.sin(t*7))*5;return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-130" width="22" height="130" rx="10" fill="#eee" stroke="${K}" stroke-width="4"/><rect x="60" y="-130" width="22" height="130" rx="10" fill="#eee" stroke="${K}" stroke-width="4"/><ellipse cx="0" cy="-150" rx="120" ry="60" fill="#fff" stroke="${K}" stroke-width="5"/><ellipse cx="-40" cy="-160" rx="34" ry="24" fill="#333"/><ellipse cx="50" cy="-130" rx="24" ry="18" fill="#333"/><g transform="translate(130,-170)"><ellipse cx="0" cy="0" rx="40" ry="34" fill="#fff" stroke="${K}" stroke-width="5"/><ellipse cx="26" cy="${16+ch*.5}" rx="22" ry="16" fill="#f3b8c4" stroke="${K}" stroke-width="4"/><circle cx="0" cy="-8" r="6" fill="${K}"/><path d="M-20,-30 l-14,-16 M14,-30 l10,-18" stroke="${K}" stroke-width="6" stroke-linecap="round"/></g></g>`}
function vertebra(x,y,w,h,c='#fffaf0'){return `<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${Math.min(w,h)*.3}" fill="${c}" stroke="${K}" stroke-width="4"/><rect x="${x-w/2-8}" y="${y-h/2+4}" width="${w+16}" height="10" rx="5" fill="${c}" stroke="${K}" stroke-width="3"/><rect x="${x-w/2-8}" y="${y+h/2-14}" width="${w+16}" height="10" rx="5" fill="${c}" stroke="${K}" stroke-width="3"/>`}
function waves(x,y,s,t,a,col='#fff'){if(t<a)return '';let g='';for(let i=0;i<3;i++){const q=((t-a)*.9+i/3)%1;g+=`<path d="M0,${-30-q*60} A${30+q*60},${30+q*60} 0 0 1 0,${30+q*60}" fill="none" stroke="${col}" stroke-width="7" opacity="${1-q}" transform="translate(${q*40},0)"/>`}return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function months(x,y,n,t,a,dur,col,lbl){let g=`<text x="${x-20}" y="${y+40}" text-anchor="end" font-size="40" fill="${K}">${lbl}</text>`;for(let i=0;i<n;i++){const f=t>a+i*dur/n;g+=`<rect x="${x+i*54}" y="${y}" width="46" height="56" rx="8" fill="${f?col:'#fffdf6'}" stroke="${K}" stroke-width="4"/>`}return g}
function bigTongue(x,y,s,t,o={}){return `<g transform="translate(${x},${y}) scale(${s})">${ghead(t,o)}</g>`}
function LBL(t){if(t<B(10))return 'GİRİŞ';if(t<B(14))return 'SEVİYE 1';if(t<B(19))return 'SEVİYE 2';if(t<B(25))return 'SEVİYE 3';if(t<B(32))return 'SEVİYE 4';if(t<B(40))return 'SEVİYE 5';if(t<B(43))return 'SEVİYE 6';if(t<B(49))return 'SEVİYE 7';if(t<B(56))return 'SEVİYE 8';return 'FİNAL'}

// ================= sahneler =================
function sIntro(t){let g=savanna(t);g+=tallAcacia(1080,470,.8);
 g+=giraffe(460,690,.82,t,{seed:1,na:18})+giraffe(820,700,.8,t,{baby:1,seed:2,look:2});g+=tuft(120,700,1,t)+tuft(1180,710,1.1,t);
 if(t<W(2,'en uzun'))g+=big('ZÜRAFA OLARAK DOĞDUN!',640,150,72,t,ST[1]+.1,'#fff');
 else g+=card('DÜNYANIN EN UZUN HAYVANI',640,110,44,t,W(2,'en uzun'),{bg:'#ffd34d'});return g}
function sBirth(t){let g='';
 if(t<ST[4]){g+=savanna(t,{dawn:1});const a=W(3,'pat')-.7,b=W(3,'pat');g+=giraffe(640,690,.9,t,{seed:1,na:40,ha:30,look:-3});
  if(t>a){const q=ph(t,a,b);const bx=lerp(560,520,q),by=lerp(690-200*.9,690,q*q);g+=`<g transform="rotate(${lerp(-60,0,q)} ${bx} ${by})">${giraffe(bx-60,by,.5,t,{baby:1,pose:'lie',sleep:1,seed:2,flip:1})}</g>`}
  g+=vruler(330,690,690-205*.9,t,W(3,'bir buçuk'),'1,5–2 M');for(let i=0;i<7;i++)g+=tuft(40+i*200,720,1.2,t);
  g+=card('AYAKTA DOĞUM',640,110,46,t,W(3,'ayakta'),{until:b});if(t>b)g+=big('PAT!',820,420,90,t,b,'#ffd34d')}
 else if(t<ST[5]){g+=savanna(t,{dawn:1});g+=giraffe(780,690,.9,t,{seed:1,na:120,ha:80,tongue:t>W(4,'nefes')?.25:0})+giraffe(470,700,.5,t,{baby:1,pose:'lie',seed:2,flip:1,sleep:t<W(4,'nefes')});for(let i=0;i<7;i++)g+=tuft(40+i*200,720,1.2,t);
  g+=card('ZARAR VERMEZ',640,110,46,t,W(4,'zarar'),{until:W(4,'nefes')});if(t>W(4,'nefes'))g+=card('İLK NEFES!',640,110,48,t,W(4,'nefes'),{bg:'#ffd34d'})+tick(470,380,1,t,W(4,'nefes'))}
 else if(t<ST[6]){g+=savanna(t,{dawn:1});const up=ph(t,ST[5]+.3,E(5)-.3);g+=giraffe(830,690,.9,t,{seed:1,na:60,ha:40,look:-3})+giraffe(470,690,.62,t,{baby:1,up,wob:up<1?.05:0,seed:2,flip:1});for(let i=0;i<7;i++)g+=tuft(40+i*200,720,1.2,t);
  g+=clock(150,250,.8,t,W(5,'saatlik'))+card('1 SAATTEN KISA SÜREDE AYAKTA!',640,110,40,t,W(5,'saatlik'),{bg:'#ffd34d'})}
 else if(t<ST[7]){g+=savanna(t);for(let i=0;i<8;i++)g+=tuft(640+i*90,560,.8,t);g+=lion(1040,560,.45,t,{pose:'crouch',flip:1})+lion(830,580,.42,t,{pose:'crouch',flip:1,col:'#b59a6a',hyena:1});if(t>W(6,'leoparlar'))g+=lion(1180,600,.4,t,{pose:'crouch',flip:1,col:'#e8c060',hyena:1});for(let i=0;i<8;i++)g+=tuft(600+i*100,600,.9,t);
  g+=giraffe(250,690,.75,t,{seed:1,look:3})+giraffe(470,700,.5,t,{baby:1,seed:2});
  g+=card('ASLANLAR',300,110,40,t,W(6,'aslanlar'),{bg:'#ffb3b3'})+card('SIRTLANLAR',640,110,40,t,W(6,'sırtlanlar'),{bg:'#ffb3b3'})+card('LEOPARLAR',980,110,40,t,W(6,'leoparlar'),{bg:'#ffb3b3'})}
 else if(t<ST[8]){g+=bgFlat('#fff1d6','#ffe4b5',t);g+=giraffe(800,680,.9,t,{baby:1,seed:2,flip:1,look:-2})+person(420,680,1.5,'#e04f5f',{hair:'#2b1a10'});
  g+=vruler(600,680,680-360,t,W(7,'bir metre'),'1,8 M');if(t>W(7,'yetişkin'))g+=card('BİR YETİŞKİN KADAR!',640,110,46,t,W(7,'yetişkin'),{bg:'#ffd34d'});else g+=card('YENİ DOĞAN',640,110,46,t,ST[7]+.2)}
 else if(t<ST[9]){g+=bgFlat('#e8f7ff','#d6efff',t);const a=W(8,'on beş');g+=months(360,280,15,t,a,2.4,'#f7b04a','ZÜRAFA');if(t>W(8,'insan'))g+=months(360,420,9,t,W(8,'insan'),1.4,'#7fc8ff','İNSAN');
  g+=giraffe(1120,700,.42,t,{seed:1,flip:1,age:1});g+=card('15 AY KARINDA',640,110,46,t,a,{until:W(8,'insan'),bg:'#ffd34d'});if(t>W(8,'insan'))g+=card('İNSANDAN 6 AY UZUN!',640,110,44,t,W(8,'insan'))+card('+6 AY',940,560,40,t,W(8,'yarım'),{bg:'#ffd34d'})}
 else{g+=savanna(t);const lk=t>W(9,'yalayıp');g+=giraffe(560,690,.9,t,{seed:1,na:lk?98:20,ha:lk?60:6,tongue:lk?.35:0})+giraffe(lk?860:520,700,.55,t,{baby:1,seed:2,flip:lk?1:0,na:lk?10:-8,ha:lk?0:-30});
  if(lk)g+=heart(860,330,1,t,W(9,'kokunu'));g+=card('İLK SÜT',640,110,46,t,W(9,'sütünü'),{until:W(9,'yalayıp')});if(lk)g+=card('YALA, TEMİZLE, KOKLA',640,110,44,t,W(9,'yalayıp'),{until:W(9,'böylece')});if(t>W(9,'böylece'))g+=card('KALABALIKTA BİLE TANIR',640,110,42,t,W(9,'böylece'),{bg:'#ffc9e3'})}
 return g}
function sKinder(t){let g='';
 if(t<ST[11]){g+=savanna(t);const p=ph(t,W(10,'diğer')-.6,E(10));for(let i=0;i<3;i++)g+=giraffe(900+i*120,690+(i%2)*10,.42,t,{baby:1,seed:i+3,flip:1,look:-2});g+=giraffe(lerp(200,560,p),690,.75,t,{pose:p>0&&p<1?'walk':'stand',seed:1})+giraffe(lerp(60,700,p),700,.42,t,{baby:1,seed:2,pose:p>0&&p<1?'walk':'stand'});
  g+=card('BİRKAÇ HAFTALIK',640,110,46,t,W(10,'Birkaç'),{until:W(10,'diğer')});if(t>W(10,'diğer'))g+=card('YENİ ARKADAŞLAR!',640,110,46,t,W(10,'diğer'),{bg:'#ffd34d'})}
 else if(t<ST[12]){g+=savanna(t);g+=giraffe(330,690,.8,t,{seed:1,look:2});g+=ring(330,250,t,W(11,'nöbet'),'#ffd34d',90);for(let i=0;i<5;i++)g+=giraffe(620+i*120,690+(i%2)*14,.42,t,{baby:1,seed:i+2,flip:i%2,look:i%3});
  g+=card('BEBEKLER BİR ARADA',640,110,44,t,W(11,'Bebekler'),{until:W(11,'nöbet')});if(t>W(11,'nöbet'))g+=card('NÖBETÇİ ANNE',640,110,46,t,W(11,'nöbet'),{until:W(11,'anaokulu')});if(t>W(11,'anaokulu'))g+=card('ZÜRAFA ANAOKULU!',640,110,50,t,W(11,'anaokulu'),{bg:'#ffd34d'})}
 else if(t<ST[13]){g+=savanna(t,{trees:0});g+=tallAcacia(160,470,.45)+tallAcacia(1150,470,.42);g+=giraffe(130,470,.28,t,{seed:3,na:8})+giraffe(1120,470,.28,t,{seed:4,flip:1,na:8});
  const fl=Math.floor((t-ST[12])/1.4)%2;g+=giraffe(520,690,.78,t,{seed:1,flip:fl,look:Math.sin(t*2)*3,na:15});for(let i=0;i<3;i++)g+=giraffe(780+i*130,700,.4,t,{baby:1,seed:i+2,flip:i%2});
  g+=card('BEKÇİ ANNE',640,110,48,t,W(12,'bekçi'),{bg:'#bfe6ff'})}
 else{g+=savanna(t);for(let i=0;i<8;i++)g+=tuft(840+i*60,560,.7,t);g+=lion(1060,565,.32,t,{pose:'crouch',flip:1});for(let i=0;i<8;i++)g+=tuft(820+i*70,590,.8,t);
  g+=giraffe(420,690,.85,t,{seed:1,na:70,ha:40})+giraffe(640,700,.5,t,{baby:1,seed:2,flip:1,look:-2});if(t>W(13,'gözden'))g+=heart(560,300,1.1,t,W(13,'gözden'));
  g+=card('İLK YIL EN ZORU',640,110,46,t,W(13,'ilk yıl'),{until:W(13,'gözden'),bg:'#ffb3b3'});if(t>W(13,'gözden'))g+=card('ANNEN HEP YANINDA',640,110,46,t,W(13,'gözden'),{bg:'#ffc9e3'})}
 return g}
function sSpots(t){let g='';
 if(t<ST[15]){const C=[[ST[14],640,360,1],[E(14),640,430,1.5]];g+=cam(C,t,savanna(t)+giraffe(640,700,.75,t,{baby:1,seed:2,look:2}));g+=card('İKİ AYLIK',640,110,48,t,W(14,'İki'),{until:W(14,'en güzel')});if(t>W(14,'en güzel'))g+=big('EN GÜZEL DESEN!',640,150,66,t,W(14,'en güzel'),'#ffd34d')+spark(380,330,1.2,t,W(14,'en güzel'))+spark(900,300,1,t,W(14,'en güzel')+.3)}
 else if(t<ST[16]){g+=bgFlat('#e8f7ff','#d6efff',t);g+=giraffe(240,690,.62,t,{seed:1})+giraffe(1080,690,.62,t,{seed:7,flip:1});g+=fingerprint(640,450,1.1,t,W(15,'parmak'));
  g+=card('PARMAK İZİ GİBİ',640,110,46,t,W(15,'parmak'),{until:W(15,'hiçbir')});if(t>W(15,'hiçbir'))g+=card('HER ZÜRAFA FARKLI!',640,110,46,t,W(15,'hiçbir'),{bg:'#ffd34d'})}
 else if(t<ST[17]){g+=savanna(t);g+=giraffe(400,690,.85,t,{seed:5})+giraffe(860,700,.55,t,{baby:1,seed:5,flip:1});if(t>W(16,'anneden'))g+=arrow(560,330,760,430,'#ffd34d');g+=ring(380,450,t,W(16,'anneden'),'#ffd34d',90)+ring(860,520,t,W(16,'yavruya'),'#ffd34d',80);
  g+=card('BİLİM İNSANLARI BULDU',640,110,42,t,W(16,'Bilim'),{until:W(16,'anneden')});if(t>W(16,'anneden'))g+=card('ANNEDEN YAVRUYA',640,110,46,t,W(16,'anneden'),{bg:'#ffd34d'})}
 else if(t<ST[18]){g+=`<rect width="1280" height="720" fill="${GB}"/>`+gspots(-40,140,1360,620,11,190,GS);for(let i=0;i<5;i++){const q=((t-ST[17])*.6+i/5)%1;const xx=160+i*240;g+=`<path d="M${xx},${640-q*420} q20,-30 0,-60 q-20,-30 0,-60" fill="none" stroke="#e0384f" stroke-width="10" stroke-linecap="round" opacity="${(1-q)*.9}"/>`}
  g+=card('SADECE SÜS DEĞİL',640,110,46,t,W(17,'süs'),{until:W(17,'damarlar')});if(t>W(17,'damarlar'))g+=card('ISIYI DIŞARI ATAR... OLABİLİR',640,110,40,t,W(17,'damarlar'),{bg:'#bfe6ff'})}
 else{const C=[[ST[18],640,380,1],[W(18,'osikon'),700,410,2.2]];const op=ph(t,W(18,'sonra'),E(18));g+=cam(C,t,savanna(t)+giraffe(560,700,.72,t,{baby:1,seed:2,oss:lerp(.35,1,op)}));const hp=[640,260];
  g+=ring(600,300,t,W(18,'osikon'),'#ffd34d',100);g+=card('İKİ ÇIKINTI',640,110,46,t,W(18,'iki'),{until:W(18,'osikon')});if(t>W(18,'osikon'))g+=card('OSİKON',640,110,52,t,W(18,'osikon'),{until:W(18,'doğarken'),bg:'#ffd34d'});if(t>W(18,'doğarken'))g+=card('ÖNCE YUMUŞAK, SONRA KEMİK',640,110,40,t,W(18,'doğarken'))}
 return g}
function sTongue(t){let g='';
 if(t<ST[20]){g+=savanna(t,{trees:0});g+=tallAcacia(900,720,.95);const cp=t>W(19,'taklit');g+=giraffe(700,700,.82,t,{seed:1,na:10,chew:1})+giraffe(460,700,.6,t,{baby:1,age:.25,seed:2,na:cp?28:-5,chew:cp});
  g+=card('4 AYLIK',640,110,48,t,W(19,'Dört'),{until:W(19,'taklit')});if(cp)g+=card('ANNENİ TAKLİT ET!',640,110,46,t,W(19,'taklit'),{bg:'#ffd34d'})}
 else if(t<ST[21]){g+=bgFlat('#dff2ff','#cfeaff',t);g+=branch(640,420,1.1,t);g+=card('AKASYA',640,110,48,t,W(20,'akasya'),{until:W(20,'dikenlerle')});if(t>W(20,'dikenlerle'))g+=card('SİVRİ DİKENLER!',640,110,48,t,W(20,'dikenlerle'),{bg:'#ffb3b3'})+xmark(640,600,1,t,W(20,'dikenlerle'))}
 else if(t<ST[22]){g+=bgFlat('#fff1d6','#ffe4b5',t);const tp=ph(t,W(21,'dilin')-.3,W(21,'dilin')+.8);g+=bigTongue(260,400,3.2,t,{tongue:tp,seed:2});
  if(t>W(21,'yarım')){const q=ph(t,W(21,'yarım'),W(21,'yarım')+.7);g+=`<line x1="510" y1="580" x2="${lerp(510,881,q)}" y2="580" stroke="${K}" stroke-width="18" stroke-linecap="round"/><line x1="510" y1="580" x2="${lerp(510,881,q)}" y2="580" stroke="#ffd34d" stroke-width="10" stroke-linecap="round"/>`+card('≈ 50 CM',700,650,40,t,W(21,'yarım')+.6)}g+=card('HARİKA BİR DİL',640,110,46,t,W(21,'harika'),{until:W(21,'yarım')});if(t>W(21,'yarım'))g+=card('YARIM METRE!',640,110,50,t,W(21,'yarım'),{bg:'#ffd34d'})}
 else if(t<ST[23]){g+=bgFlat('#dff2ff','#cfeaff',t);const lv=1-ph(t,W(22,'sıyırıyorsun')-.5,E(22));g+=branch(900,300,.8,t,lv);const tc=.6+Math.sin(t*4)*.15;g+=bigTongue(150,420,2.6,t,{tongue:tc,curl:1,chew:1,seed:2});
  g+=card('SAR...',360,110,46,t,W(22,'sarıp'))+card('...VE SIYIR!',900,110,46,t,W(22,'sıyırıyorsun'),{bg:'#bff0d8'})}
 else if(t<ST[24]){g+=bgFlat('#fff1d6','#ffe4b5',t);g+=`<circle cx="1100" cy="150" r="70" fill="#fff3a6" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<8;i++){const a=i/8*Math.PI*2+t*.4;g+=`<line x1="${1100+Math.cos(a)*90}" y1="${150+Math.sin(a)*90}" x2="${1100+Math.cos(a)*120}" y2="${150+Math.sin(a)*120}" stroke="#f0b030" stroke-width="8" stroke-linecap="round"/>`}
  g+=bigTongue(240,420,3,t,{tongue:.75,seed:2});g+=ring(240+170*3,420+12*3,t,W(23,'mor'),'#ffd34d',90);g+=card('MOR-SİYAH DİL',560,110,46,t,W(23,'mor'),{until:W(23,'güneş')});if(t>W(23,'güneş'))g+=card('GÜNEŞ KREMİ GİBİ?',560,110,46,t,W(23,'güneş'),{bg:'#bfe6ff'})+qmark(860,250,.7,t,W(23,'düşünüyor'))}
 else{g+=bgFlat('#dff2ff','#cfeaff',t);g+=branch(980,450,.6,t,.5);g+=bigTongue(300,430,3.2,t,{chew:1,seed:2});g+=ring(300+70*3.2,430+18*3.2,t,W(24,'dudakların'),'#ffd34d',90);
  g+=card('SERT DUDAKLAR',640,110,46,t,W(24,'dudakların'),{until:W(24,'dikenler')});if(t>W(24,'dikenler'))g+=card('DİKEN SORUN DEĞİL!',640,110,46,t,W(24,'dikenler'),{bg:'#bff0d8'})+tick(1000,300,1.1,t,W(24,'dikenler'))}
 return g}
function sNeck(t){let g='';
 if(t<ST[26]){g+=savanna(t);g+=giraffe(700,690,.78,t,{age:.55,seed:2});const hh=(lerp(165,230,.55)+62+lerp(150,290,.55)*.93+40)*.78;g+=vruler(380,690,690-hh,t,W(25,'üç'),'≈ 3 M');g+=card('1 YAŞINDA',640,110,50,t,W(25,'Bir'),{bg:'#ffd34d'})}
 else if(t<ST[27]){g+=savanna(t);g+=giraffe(560,690,.82,t,{seed:1,look:-2});g+=qmark(980,300,1,t,W(26,'kemik'));g+=card('KAÇ KEMİK VAR?',640,110,48,t,W(26,'kemik'))}
 else if(t<ST[28]){g+=bgFlat('#fff1d6','#ffe4b5',t);const a=W(27,'yedi');g+=person(300,680,1.6,'#5aa5c9',{hair:'#444'});
  for(let i=0;i<7;i++){const p=pop(t,a+i*.18);if(p>0)g+=`<g transform="translate(470,${330+i*22}) scale(${p})">${vertebra(0,0,34,16)}</g>`;const p2=pop(t,a+i*.18);if(p2>0)g+=`<g transform="translate(900,${640-i*68}) scale(${p2})">${vertebra(0,0,46,58,'#ffe9b8')}</g>`}
  g+=card('İNSAN',360,700,36,t,a)+card('ZÜRAFA',900,700,36,t,a);g+=card('SÜRPRİZ!',640,110,48,t,W(27,'sürpriz'),{until:a});if(t>a)g+=card('İKİSİNDE DE 7 KEMİK!',640,110,46,t,a,{bg:'#ffd34d'})}
 else if(t<ST[29]){g+=bgFlat('#e8f7ff','#d6efff',t);g+=`<g transform="translate(470,410)">${vertebra(0,0,110,300,'#ffe9b8')}</g>`;const a=W(28,'cetvel');if(t>a){const p=pop(t,a);g+=`<g transform="translate(760,410) scale(${p})"><rect x="-40" y="-170" width="80" height="340" rx="8" fill="#ffd34d" stroke="${K}" stroke-width="5"/>${[...Array(16)].map((_,i)=>`<line x1="-40" y1="${-160+i*21}" x2="${i%5?-20:0}" y2="${-160+i*21}" stroke="${K}" stroke-width="3"/>`).join('')}</g>`}
  g+=card('TEK BİR BOYUN KEMİĞİ',640,110,44,t,W(28,'Farkı'),{until:a});if(t>a)g+=card('NEREDEYSE BİR CETVEL!',640,110,44,t,a,{bg:'#ffd34d'})}
 else if(t<ST[30]){g+=savanna(t,{trees:0});g+=tallAcacia(860,720,1.05);g+=zebra(280,700,.45,t,{graze:1,seed:2})+gnu(1150,700,.5,t,{flip:1});g+=giraffe(620,710,.95,t,{seed:1,na:12,chew:1});
  g+=card('EN TEPEDEKİ YAPRAKLAR',640,110,44,t,W(29,'tepedeki'),{until:W(29,'sofrayı')});if(t>W(29,'sofrayı'))g+=card('SOFRA NEREDEYSE SENİN!',640,110,44,t,W(29,'sofrayı'),{bg:'#ffd34d'})}
 else if(t<ST[31]){g+=bgFlat('#e8f7ff','#d6efff',t);g+=giraffe(330,690,.8,t,{seed:1,chew:1,na:30});const a=W(30,'otuz');g+=clock(1060,250,.8,t,ST[30]+.3);
  if(t>a){const p=pop(t,a);g+=`<g transform="translate(860,640) scale(${p})"><rect x="-150" y="0" width="300" height="30" rx="8" fill="#8a5a36" stroke="${K}" stroke-width="5"/>${[...Array(14)].map((_,i)=>`<ellipse cx="${-120+(i%7)*40}" cy="${-14-Math.floor(i/7)*24}" rx="26" ry="14" fill="${i%2?'#6fb04a':'#86c25a'}" stroke="${K}" stroke-width="3"/>`).join('')}</g>`}
  g+=card('GÜNÜN ÇOĞU YEMEK',640,110,46,t,W(30,'Günün'),{until:a});if(t>a)g+=card('GÜNDE ≈ 30 KİLO YAPRAK',640,110,44,t,a,{bg:'#ffd34d'})}
 else{g+=bgFlat('#eaf7e2','#d8efcc',t);const q=((t-ST[31])*.45)%1;g+=giraffe(380,690,.8,t,{seed:1,na:25,bolus:q,chew:q>.85});g+=cow(950,690,1,t);
  g+=card('TIPKI İNEKLER GİBİ',640,110,46,t,W(31,'inekler'),{until:W(31,'geviş')});if(t>W(31,'geviş'))g+=card('GEVİŞ GETİRME',640,110,48,t,W(31,'geviş'),{bg:'#bff0d8'})}
 return g}
function sHeart(t){let g='';
 if(t<ST[33]){g+=savanna(t);const p=ph(t,W(32,'ayrılıp'),E(32)+.4);g+=giraffe(300,690,.82,t,{seed:1,flip:1})+giraffe(lerp(520,900,p),695,.72,t,{age:.65,seed:2,pose:p>0&&p<1?'walk':'stand'});
  g+=card('1,5 YAŞINDA',640,110,48,t,W(32,'Bir buçuk'),{until:W(32,'kendi')});if(t>W(32,'kendi'))g+=card('KENDİ YOLUNA!',640,110,48,t,W(32,'kendi'),{bg:'#ffd34d'})}
 else if(t<ST[34]){g+=savanna(t);const dx=((t-ST[33])*70)%1600;g+=giraffe(dx-160,690,.8,t,{seed:2,pose:'walk',hl:t>W(33,'aynı')});
  g+=card('AYNI TARAF BİRLİKTE!',640,110,46,t,W(33,'aynı'),{until:W(33,'sallana')});if(t>W(33,'sallana'))g+=card('SALLANA SALLANA',640,110,48,t,W(33,'sallana'),{bg:'#ffd34d'})}
 else if(t<ST[35]){g+=bgFlat('#ffe8ec','#ffd6de',t);g+=giraffe(560,690,.85,t,{seed:2,heart:1,blood:1});g+=card('KOCAMAN KALP',640,110,48,t,W(34,'Kocaman'),{bg:'#ffb3b3'})}
 else if(t<ST[36]){g+=bgFlat('#ffe8ec','#ffd6de',t);const p=pop(t,ST[35]);g+=`<g transform="translate(380,400) scale(${p*5.5})"><path d="M0,14 C-26,-6 -18,-30 0,-16 C18,-30 26,-6 0,14Z" fill="#e0384f" stroke="${K}" stroke-width="1.2"/></g>`;
  g+=card('≈ 10 KİLO',380,600,46,t,W(35,'on kilo'),{bg:'#ffd34d'});if(t>W(35,'iki katı'))g+=speedo(900,400,1.3,t,W(35,'iki katı'),'2 KAT');g+=card('KALBİN',640,110,46,t,ST[35]+.2,{until:W(35,'kan basıncın')});if(t>W(35,'kan basıncın'))g+=card('KAN BASINCI: İNSANIN 2 KATI',640,110,40,t,W(35,'kan basıncın'))}
 else if(t<ST[37]){g+=savanna(t,{trees:0});g+=water(640,t);g+=giraffe(560,660,.8,t,{seed:2,pose:'drink'});g+=qmark(900,300,.9,t,W(36,'hücum'));g+=card('KAN BEYNE HÜCUM EDER Mİ?',640,110,42,t,W(36,'Peki'))}
 else if(t<ST[38]){g+=bgFlat('#e8f7ff','#d6efff',t);g+=giraffe(560,690,.85,t,{seed:2,valves:t>W(37,'kapakçıklar'),blood:1});g+=tick(1000,300,1.2,t,W(37,'Etmez'));
  g+=card('ETMEZ!',640,110,50,t,W(37,'Etmez'),{until:W(37,'kapakçıklar'),bg:'#bff0d8'});if(t>W(37,'kapakçıklar'))g+=card('ÖZEL DAMARLAR VE KAPAKÇIKLAR',640,110,38,t,W(37,'kapakçıklar'))}
 else if(t<ST[39]){g+=savanna(t,{trees:0});g+=water(630,t);const C=[[ST[38],640,360,1],[E(38),620,420,1.25]];g+=cam(C,t,giraffe(600,650,.85,t,{seed:2,pose:'drink',hl:t>W(38,'ön bacaklarını')}));
  g+=card('SU İÇMEK ZOR İŞ',640,110,46,t,W(38,'Su'),{until:W(38,'ön bacaklarını')});if(t>W(38,'ön bacaklarını'))g+=card('BACAKLAR İKİ YANA!',640,110,46,t,W(38,'ön bacaklarını'),{bg:'#ffd34d'})}
 else{g+=savanna(t,{trees:0});g+=water(630,t);for(let i=0;i<6;i++)g+=tuft(1020+i*50,560,.9,t);g+=lion(1120,560,.36,t,{pose:'crouch',flip:1});for(let i=0;i<6;i++)g+=tuft(1000+i*55,590,1,t);g+=giraffe(520,650,.8,t,{seed:2,pose:'drink'});
  g+=card('SAVUNMASIZ!',640,110,48,t,W(39,'savunmasız'),{until:W(39,'sulu'),bg:'#ffb3b3'});if(t>W(39,'sulu'))g+=card('SUYU YAPRAKLARDAN AL',640,110,44,t,W(39,'sulu'),{bg:'#bff0d8'})+drop(200,330,.6,'#7fc8ff')}
 return g}
function sSleep(t){let g='';
 if(t<ST[41]){g+=savanna(t,{night:1});g+=giraffe(600,690,.85,t,{seed:2,sleep:1,ha:16});g+=zz(820,230,1,t,ST[40]+.5);g+=card('AYAKTA ŞEKERLEME',640,110,46,t,W(40,'ayakta'),{bg:'#bfe6ff'})}
 else if(t<ST[42]){g+=savanna(t,{night:1});g+=giraffe(640,650,.85,t,{seed:2,pose:'lie',curl:1,sleep:1});g+=zz(560,380,1,t,ST[41]+.3);
  g+=card('BAŞ KALÇADA',640,110,46,t,W(41,'kalçana'),{until:W(41,'birkaç')});if(t>W(41,'birkaç'))g+=card('SADECE BİRKAÇ DAKİKA',640,110,44,t,W(41,'birkaç'),{bg:'#ffd34d'})+clock(1060,260,.7,t,W(41,'birkaç'))}
 else{g+=savanna(t,{night:1});g+=giraffe(380,690,.8,t,{seed:2,look:2});g+=clock(900,380,1.3,t,ST[42]+.3);
  g+=card('ÇOK AZ UYKU',640,110,48,t,W(42,'çok az'),{until:W(42,'birkaç saati')});if(t>W(42,'birkaç saati'))g+=card('GÜNDE BİRKAÇ SAATTEN AZ',640,110,42,t,W(42,'birkaç saati'),{bg:'#bfe6ff'})}
 return g}
function sMale(t){let g='';
 if(t<ST[44]){g+=savanna(t);g+=giraffe(700,700,.95,t,{seed:3});g+=vruler(330,700,700-570*.95,t,W(43,'dört buçuk'),'4,5 M+');g+=card('4 YAŞINDA',640,110,50,t,W(43,'Dört'),{until:W(43,'dört buçuk'),bg:'#ffd34d'});if(t>W(43,'dört buçuk'))g+=card('KOCAMAN BİR ERKEK!',640,110,46,t,W(43,'dört buçuk'))}
 else if(t<ST[45]){g+=savanna(t);g+=giraffe(380,690,.8,t,{seed:3})+giraffe(900,690,.8,t,{seed:6,flip:1});g+=card('BOYUN DÖVÜŞÜ',640,110,50,t,W(44,'boyun'),{bg:'#ffb3b3'})}
 else if(t<ST[46]){g+=savanna(t);const sw=Math.sin((t-ST[45])*3.2);g+=giraffe(520,690,.8,t,{seed:3,na:22+sw*38})+giraffe(760,690,.8,t,{seed:6,flip:1,na:22-sw*38});if(Math.abs(sw)>.85)g+=bolt(640,300,1.6,t,t-.05);
  g+=card('ÇEKİÇ GİBİ!',640,110,50,t,W(45,'çekiç'),{bg:'#ffd34d'})}
 else if(t<ST[47]){g+=savanna(t);const p=ph(t,W(46,'kazanan'),E(46));g+=giraffe(480,690,.85,t,{seed:3,na:15})+giraffe(lerp(820,1350,p),690,.75,t,{seed:6,pose:p>0&&p<1?'walk':'stand'});if(t>W(46,'kazanan'))g+=spark(600,180,1.4,t,W(46,'kazanan'));
  g+=card('GENELDE YARA YOK',640,110,46,t,W(46,'ciddi'),{until:W(46,'kazanan'),bg:'#bff0d8'});if(t>W(46,'kazanan'))g+=card('KAZANAN: EN GÜÇLÜ',640,110,46,t,W(46,'kazanan'),{bg:'#ffd34d'})}
 else if(t<ST[48]){g+=savanna(t,{night:1});g+=giraffe(480,690,.85,t,{seed:3,mouth:1});const hp=gHeadPos(480,690,.85,{});g+=waves(hp[0]+60,hp[1]+20,1,t,W(47,'homurdanır'));
  g+=card('HOMUR',300,110,40,t,W(47,'homurdanır'))+card('HORR',640,110,40,t,W(47,'horlar'))+card('MMMM',980,110,40,t,W(47,'mırıldanırsın'),{bg:'#bfe6ff'})}
 else{g+=savanna(t,{night:1});g+=giraffe(800,690,.8,t,{seed:3,flip:1});g+=person(320,690,1.3,'#ffffff',{hair:'#444'});g+=qmark(320,250,.7,t,W(48,'ne işe'));g+=card('HÂLÂ ARAŞTIRILIYOR',640,110,46,t,W(48,'hâlâ'),{bg:'#bfe6ff'})}
 return g}
function sFriends(t){let g='';
 if(t<ST[50]){const C=[[ST[49],640,360,1],[E(49),560,330,1.4]];let inner=savanna(t)+giraffe(560,690,.85,t,{seed:3});const bx=500,by=690-.85*325;inner+=oxpecker(bx-60,by+4,1.2,t,0)+oxpecker(bx+10,by-4,1.2,t,1.4)+oxpecker(bx+70,by-14,1.1,t,2.2);if(t>W(49,'keneleri'))for(let i=0;i<4;i++)inner+=`<circle cx="${bx-80+i*40}" cy="${by+20}" r="6" fill="#5a3a22"/>`;g+=cam(C,t,inner);
  g+=card('ÖKÜZKUŞU',640,110,50,t,W(49,'öküzkuşu'),{until:W(49,'keneleri')});if(t>W(49,'keneleri'))g+=card('KENE AVCILARI',640,110,48,t,W(49,'keneleri'),{bg:'#ffd34d'})}
 else if(t<ST[51]){g+=savanna(t);g+=giraffe(560,690,.85,t,{seed:3});const bx=500,by=690-.85*325;g+=oxpecker(bx-60,by+4,1.2,t,0)+oxpecker(bx+20,by-6,1.2,t,1.4);g+=heart(380,330,1,t,W(50,'temizleniyorsun'))+heart(900,300,1,t,W(50,'karnını'));g+=card('HARİKA TAKIM!',640,110,50,t,W(50,'takım'),{bg:'#ffd34d'})}
 else if(t<ST[52]){g+=savanna(t);for(let i=0;i<6;i++)g+=tuft(1050+i*40,570,.6,t);g+=lion(1150,575,.25,t,{pose:'walk',flip:1});g+=giraffe(380,700,.95,t,{seed:3,look:3});const hp=gHeadPos(380,700,.95,{});
  if(t>W(51,'aslanı'))g+=`<line x1="${hp[0]}" y1="${hp[1]}" x2="1120" y2="540" stroke="#ffd34d" stroke-width="8" stroke-dasharray="20 14"/>`+big('ASLAN!',1100,450,60,t,W(51,'aslanı'),'#ff6b6b');g+=card('SAVANIN GÖZCÜSÜ',640,110,46,t,W(51,'gözcüsü'),{bg:'#bfe6ff'})}
 else if(t<ST[53]){g+=savanna(t);const r=t>W(52,'kaçarsan');const dx=r?(t-W(52,'kaçarsan'))*300:0;g+=zebra(160+dx,690,.42,t,{pose:r?'run':'stand',seed:1})+gnu(860+dx,690,.42,t,{walk:r})+giraffe(500+dx,700,.75,t,{seed:3,pose:r?'run':'stand'})+zebra(1080+dx,700,.4,t,{pose:r?'run':'stand',seed:3,graze:r?0:1});
  g+=card('ZEBRALAR VE ANTİLOPLAR',640,110,44,t,W(52,'Zebralar'),{until:W(52,'kaçarsan')});if(r)g+=card('SEN KAÇARSAN, ONLAR DA!',640,110,44,t,W(52,'kaçarsan'),{bg:'#ffd34d'})}
 else if(t<ST[54]){g+=savanna(t);g+=giraffe(780,700,.7,t,{seed:3,pose:'run'})+lion(280,690,.5,t,{pose:'run'});g+=dust(700,700,1,t,ST[53]);if(t>W(53,'elli'))g+=speedo(1100,220,.8,t,W(53,'elli'),'50+ KM/S');g+=card('KOŞ!',640,110,52,t,W(53,'koşabilirsin'),{bg:'#ffd34d'})}
 else if(t<ST[55]){g+=savanna(t);const k=W(54,'tekme');const kp=t<k-.3?0:ph(t,k-.3,k);const hit=t>k;g+=giraffe(560,700,.8,t,{seed:3,pose:'kick',kp:t>k+.8?lerp(1,0,ph(t,k+.8,k+1.3)):kp});g+=lion(hit?lerp(900,1050,ph(t,k,k+.6)):900,690,.55,t,{flip:1,dizzy:hit});
  if(hit)g+=bolt(840,470,1.6,t,k)+spark(860,430,1.2,t,k);g+=card('DEV TOYNAKLAR',640,110,46,t,W(54,'toynaklarınla'),{until:k});if(hit)g+=big('TEKME!',640,170,100,t,k,'#ffd34d')}
 else{g+=savanna(t);g+=giraffe(460,700,.85,t,{seed:3,chew:1,na:15})+giraffe(860,700,.72,t,{seed:5,flip:1});g+=card('ÇOK AZ DÜŞMAN',640,110,46,t,W(55,'çok az'),{until:W(55,'yirmi'),bg:'#bff0d8'});if(t>W(55,'yirmi'))g+=card('≈ 25 YIL YAŞAR',640,110,48,t,W(55,'yirmi'),{bg:'#ffd34d'})}
 return g}
const REC=[[sNeck,()=>E(27)-.3,57,'Yedi'],[sTongue,()=>E(21)-.3,57,'yarım'],[sHeart,()=>E(35)-.3,57,'kocaman'],[sSpots,()=>E(15)-.3,58,'Parmak'],[sFriends,()=>E(51)-.3,58,'gözcüsü']];
function sRecap(t){let g=bgFlat('#fff1d6','#ffe4b5',t);const sc=t<ST[58]-.3?57:58;
 if(t>ST[57]-.3)REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const n=arr.length,gap=n>2?380:440,ww=gap-40,hh=ww*9/16,x=(1280-n*gap)/2+i*gap+20,y=230;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 else g+=giraffe(640,700,.8,t,{seed:3});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[56]);if(t>ST[57]-.3)g+=giraffe(1180,720,.3,t,{seed:3,flip:1});return g}
function sDanger(t){let g='';
 if(t<ST[60]){g+=savanna(t,{grey:1});g+=giraffe(640,700,.85,t,{seed:3,nosmile:1,na:35});g+=card('YARDIMA İHTİYAÇ VAR',640,110,46,t,W(59,'yardıma'),{bg:'#ffb3b3'})}
 else if(t<ST[61]){g+=savanna(t,{grey:1,trees:0});const f=t>W(60,'kaçak');g+=`<path d="M0,560 L1280,520 L1280,580 L0,620Z" fill="#666" stroke="${K}" stroke-width="4"/><path d="M0,590 L1280,550" stroke="#fff" stroke-width="5" stroke-dasharray="40 30"/>`;g+=fence(40,1240,700);
  const fd=ph(t,W(60,'üçte'),W(60,'üçte')+1);g+=giraffe(260,660,.42,t,{seed:1,nosmile:1})+giraffe(560,660,.42,t,{seed:2,nosmile:1})+giraffe(860,660,.42,t,{seed:4,nosmile:1,op:(1-fd*.8).toFixed(2)});g+=fence(40,1240,700);
  g+=card('YAŞAM ALANI DARALDI',640,110,44,t,W(60,'yerler'),{until:W(60,'kaçak'),bg:'#ffb3b3'});if(f)g+=card('KAÇAK AVLANMA',640,110,48,t,W(60,'kaçak'),{until:W(60,'üçte'),bg:'#ffb3b3'});if(t>W(60,'üçte'))g+=card('≈ ÜÇTE BİRİ AZALDI',640,110,46,t,W(60,'üçte'),{bg:'#ffb3b3'})}
 else if(t<ST[62]){g+=savanna(t);g+=sign(1050,700,1,'PARK');g+=person(220,700,1.1,'#5cb85c',{hair:'#5a3a22'});const n=Math.min(4,1+Math.floor(ph(t,W(61,'yeniden')-.8,E(61))*3.99));for(let i=0;i<n;i++)g+=giraffe(420+i*150,690+(i%2)*10,.42,t,{seed:i+1,baby:i===3});if(t>W(61,'yeniden'))g+=arrow(1180,560,1180,300,'#5cb85c');
  g+=card('KORUMA ÇALIŞMALARI',640,110,46,t,W(61,'koruma'),{until:W(61,'yeniden'),bg:'#bff0d8'});if(t>W(61,'yeniden'))g+=card('BAZI YERLERDE ARTIYOR!',640,110,44,t,W(61,'yeniden'),{bg:'#bff0d8'})}
 else{g+=savanna(t);g+=person(380,690,1.25,'#5aa5c9',{talk:t>W(62,'arkadaşlarına'),t})+person(700,690,1.1,'#e04f5f',{hair:'#2b1a10',flip:1})+person(900,690,1.05,'#ffb347',{hair:'#8a5a34'});
  const cp=pop(t,W(62,'yirmi bir'));if(cp>0)g+=`<g transform="translate(1110,360) scale(${cp})"><rect x="-90" y="-90" width="180" height="180" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><rect x="-90" y="-90" width="180" height="50" rx="16" fill="#e04f5f" stroke="${K}" stroke-width="5"/><text y="-52" text-anchor="middle" font-size="32" fill="#fff">HAZİRAN</text><text y="60" text-anchor="middle" font-size="90" fill="${K}">21</text></g>`;
  const p=pop(t,W(62,'arkadaşlarına'));if(p>0)g+=`<g transform="translate(560,290) scale(${p})"><path d="M-140,-110 H140 Q170,-110 170,-80 V60 Q170,90 140,90 H-60 L-110,130 L-100,90 H-140 Q-170,90 -170,60 V-80 Q-170,-110 -140,-110Z" fill="#fffdf6" stroke="${K}" stroke-width="5"/>${giraffe(0,80,.3,t,{seed:3})}</g>`;
  g+=card('DÜNYA ZÜRAFA GÜNÜ',640,110,46,t,W(62,'Dünya'),{until:W(62,'arkadaşlarına'),bg:'#ffd34d'});if(t>W(62,'arkadaşlarına'))g+=card('ARKADAŞLARINA ANLAT',640,110,44,t,W(62,'arkadaşlarına'),{bg:'#bff0d8'})}
 return g}
function sFinal(t){const C=[[ST[63],640,380,1],[E(63),640,360,1.06],[TOT,640,350,1.12]];
 let g=cam(C,t,`<rect x="-600" y="-600" width="2480" height="1920" fill="#ffd2a1"/>`+savanna(t,{dawn:1,trees:0})+tallAcacia(900,720,1)+giraffe(240,690,.5,t,{seed:1})+giraffe(1120,700,.42,t,{baby:1,seed:2,flip:1})+giraffe(560,710,.8,t,{seed:3,chew:1,na:14}));
 g+=card('SEN BİR ZÜRAFASIN!',640,110,52,t,W(64,'Çünkü'),{bg:'#ffd34d'});return g}
function kartResmi(){const t=3;return `${savanna(t,{trees:0})}${tallAcacia(1000,720,.9)}${giraffe(300,700,.5,t,{baby:1,seed:2})}${giraffe(700,720,.85,t,{seed:3,na:14})}${big('SEN BİR ZÜRAFASIN!',640,130,80,t,0,'#ffd34d')}`}

// ================= kurgu =================
const SH=[[0,sIntro],[B(3),sBirth,'fade'],[B(10),sKinder,'fade'],[B(14),sSpots,'iris'],[B(19),sTongue,'push'],[B(25),sNeck,'fade'],[B(32),sHeart,'fade'],[B(40),sSleep,'fade'],
 [B(43),sMale,'iris'],[B(49),sFriends,'fade'],[B(56),sRecap,'iris'],[B(59),sDanger,'fade'],[B(63),sFinal,'fade']];
