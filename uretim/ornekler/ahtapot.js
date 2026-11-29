// ================= ahtapot (Octopus vulgaris) =================
const OC='#ec7a5c',SUC='#ffe3d6';
const f2=p=>p[0].toFixed(1)+','+p[1].toFixed(1);
function armPts(bx,by,ang,L,curl,t,ph,wav){const n=12,P=[[bx,by]];let x=bx,y=by;const st=L/(n-1);
 for(let k=1;k<n;k++){const q=k/(n-1);const h=ang+curl*q*q*2+Math.sin(t*2.2+ph+q*4)*wav*q;x+=Math.sin(h)*st;y+=Math.cos(h)*st;P.push([x,y])}return P}
function armSVG(P,w0,w1,col,o={}){const n=P.length,Lf=[],Rt=[],N=[],Wd=[];
 for(let k=0;k<n;k++){const a=P[Math.max(0,k-1)],b=P[Math.min(n-1,k+1)];const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;const nx=-dy/l,ny=dx/l,w=lerp(w0,w1,k/(n-1));N.push([nx,ny]);Wd.push(w);Lf.push([P[k][0]+nx*w,P[k][1]+ny*w]);Rt.push([P[k][0]-nx*w,P[k][1]-ny*w])}
 let g=`<path d="M${Lf.map(f2).join(' L')} L${Rt.slice().reverse().map(f2).join(' L')}Z" fill="${col}" stroke="${K}" stroke-width="${o.sw||4}" stroke-linejoin="round"/>`;
 if(o.stripe)for(let k=1;k<n-1;k+=2)g+=`<path d="M${f2(Lf[k])} L${f2(Lf[k+1])} L${f2(Rt[k+1])} L${f2(Rt[k])}Z" fill="${o.stripe}"/>`;
 if(o.suck)for(let k=3;k<n-1;k++)g+=`<circle cx="${(P[k][0]-N[k][0]*Wd[k]*.42).toFixed(1)}" cy="${(P[k][1]-N[k][1]*Wd[k]*.42).toFixed(1)}" r="${(Wd[k]*.4).toFixed(1)}" fill="${SUC}" stroke="${K}" stroke-width="1.6"/>`;
 if(o.hl)g+=`<path d="M${P.map(f2).join(' L')}" fill="none" stroke="#ffd34d" stroke-width="7" stroke-linecap="round" opacity="${.6+.4*Math.sin(o.gt*6)}"/>`;
 if(o.glow)for(let k=0;k<3;k++){const q=((o.gt*.7+k/3+o.ph*.17)%1);const i=Math.min(n-1,Math.floor(q*(n-1)));g+=`<circle cx="${P[i][0].toFixed(1)}" cy="${P[i][1].toFixed(1)}" r="7" fill="#fff36b" stroke="${K}" stroke-width="2" filter="url(#gl)"/>`}
 return g}
// ahtapot; orijin kolların başladığı yer (gövde altı). o: pose sit|walk|spread|jet, col, spots, bumps, pat, baby, sleep, look, reach [[i,açı,boy,kıvrım]], short/shortL, hl, glow, stripe, siphon, op, flip, rot, still, al
function octo(x,y,s,t,o={}){const p0=o.ph||0;const col=o.col||(o.baby?'#ffd2c2':OC),dk=lc(col,'#000000',.2);const pose=o.pose||'sit';const AL=(o.al||1)*150;const wav=o.wav==null?.35:o.wav;
 const A=[];
 if(pose==='spread'){for(let i=0;i<8;i++){const a=lerp(-1.55,1.55,i/7);A.push([(i-3.5)*10,-20,a,AL*1.15,a*.2,1])}}
 else if(pose==='jet'){for(let i=0;i<8;i++)A.push([(i-3.5)*9,-20,(i-3.5)*.06,AL*1.15,0,i%2])}
 else{const sp=pose==='walk'?1.35:1;for(let i=0;i<4;i++){const sg=i<2?-1:1;A.push([-48+i*32,-22,(i-1.5)*.95*sp,AL*.85,sg*1.0,0])}
  for(let i=0;i<4;i++){const sg=i<2?-1:1;A.push([-36+i*24,-16,(i-1.5)*.42*sp,AL,sg*1.2,1])}}
 if(o.reach)o.reach.forEach(([i,a,l,c])=>{A[i][2]=a;A[i][3]=l;A[i][4]=c||0});
 let back='',front='',web='';const Ps=[];
 A.forEach((a,i)=>{let L=a[3];if(o.short===i)L*=o.shortL;const P=armPts(a[0],a[1],a[2],L,a[4],t,p0+i*1.3,pose==='walk'?.7:(pose==='jet'?.15:wav));Ps.push(P);
  const sv=armSVG(P,a[5]?15:13,3,a[5]?col:dk,{suck:a[5]&&!o.baby,stripe:o.stripe,glow:o.glow,gt:t,ph:i,hl:o.hl===i});if(a[5])front+=sv;else back+=sv});
 if(pose==='spread')web=`<path d="M0,-30 L${Ps.map(P=>f2(P[6])).join(' L')}Z" fill="${dk}" stroke="${K}" stroke-width="3" opacity=".85"/>`;
 const b=1+Math.sin(t*2.4+p0)*.035;let m=`<g transform="translate(0,-20) scale(${(1-(b-1)*.6).toFixed(3)},${b.toFixed(3)}) translate(0,20)">`;
 m+=`<path d="M-60,-22 C-94,-92 -74,-192 0,-194 C74,-192 94,-92 60,-22 C36,-2 -36,-2 -60,-22Z" fill="${col}" stroke="${K}" stroke-width="${SW}"/>`;
 if(o.stripe)m+=`<path d="M-80,-80 Q0,-60 80,-80 M-74,-130 Q0,-112 74,-130 M-50,-172 Q0,-160 50,-172" fill="none" stroke="${o.stripe}" stroke-width="16" stroke-linecap="round"/>`;
 if(o.spots!==0)[[-30,-120,14],[22,-150,10],[36,-100,12],[-8,-84,9],[-44,-74,8],[8,-176,7],[-34,-160,8]].forEach(([a,c,r])=>{m+=`<circle cx="${a}" cy="${c}" r="${r}" fill="${o.spotc||dk}" opacity=".7"/>`});
 if(o.pat==='sand')for(let i=0;i<26;i++)m+=`<circle cx="${((i*37)%120)-60}" cy="${-40-((i*53)%140)}" r="${2+i%3}" fill="${i%2?'#a88b52':'#fff3cf'}"/>`;
 if(o.pat==='weed')m+=`<path d="M-50,-60 q10,-40 0,-90 M0,-40 q12,-60 0,-130 M44,-60 q-10,-40 0,-90" fill="none" stroke="#2e7a44" stroke-width="10" stroke-linecap="round"/>`;
 if(o.bumps)for(let i=0;i<11;i++){const a=-2.1+i*.42;m+=`<circle cx="${(Math.sin(a)*80).toFixed(1)}" cy="${(-104-Math.cos(a)*88).toFixed(1)}" r="${7+i%3*2}" fill="${col}" stroke="${K}" stroke-width="3"/>`;m+=`<circle cx="${((i*29)%100)-50}" cy="${-60-((i*41)%110)}" r="6" fill="${lc(col,'#ffffff',.25)}" stroke="${K}" stroke-width="2"/>`}
 if(o.baby)for(let i=0;i<9;i++)m+=`<circle cx="${((i*31)%90)-45}" cy="${-60-((i*47)%110)}" r="4" fill="#e0683e"/>`;
 m+=`<ellipse cx="-26" cy="-146" rx="15" ry="26" fill="#fff" opacity=".35" transform="rotate(-14 -26 -146)"/></g>`;
 const ey=-44,lk=o.look||[0,0],er=o.baby?20:16;let e='';
 for(const sd of [-1,1]){e+=`<circle cx="${sd*30}" cy="${ey}" r="${er+6}" fill="${col}" stroke="${K}" stroke-width="4"/>`;
  if(o.sleep)e+=`<path d="M${sd*30-12},${ey} q12,9 24,0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  else e+=`<circle cx="${sd*30}" cy="${ey}" r="${er}" fill="#fff" stroke="${K}" stroke-width="3"/><ellipse cx="${sd*30+lk[0]}" cy="${ey+lk[1]}" rx="${er*.52}" ry="${er*.42}" fill="${K}"/><circle cx="${sd*30+lk[0]-3}" cy="${ey+lk[1]-3}" r="3.5" fill="#fff"/>`}
 if(!o.nosmile)e+=`<path d="M-10,-18 q10,8 20,0" stroke="${K}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
 if(o.siphon)e+=`<path d="M56,-40 q24,2 30,20" stroke="${K}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M56,-40 q24,2 30,20" stroke="${dk}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
 const bob=o.still?0:Math.sin(t*1.8+p0)*5;
 return `<g transform="translate(${x},${(y+bob).toFixed(1)}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})"${o.op!=null?` opacity="${o.op}"`:''}>${web}${back}${m}${front}${e}</g>`}
// ================= diğer çizimler =================
function festoon(x,y0,len,t,o={}){const sw=Math.sin(t*1.2+x*.01)*3;const n=Math.floor(len/15);const show=o.n==null?n:Math.min(n,o.n);let g=`<path d="M0,0 L0,${len}" stroke="#d9cfa8" stroke-width="3"/>`;
 for(let k=0;k<show;k++){for(const sd of [-1,1]){const ex=sd*7,ey=10+k*15+(sd>0?7:0);if(o.empty){g+=`<path d="M${ex-6},${ey} q6,10 12,0" fill="none" stroke="#e8dfc0" stroke-width="2.5"/>`;continue}
  g+=`<ellipse cx="${ex}" cy="${ey}" rx="6.5" ry="8.5" fill="#fff4cf" stroke="${K}" stroke-width="2"/>`;if(o.eyes)g+=`<circle cx="${ex-2}" cy="${ey+1}" r="1.6" fill="${K}"/><circle cx="${ex+2}" cy="${ey+1}" r="1.6" fill="${K}"/>`}}
 return `<g transform="translate(${x},${y0}) rotate(${sw.toFixed(2)})">${g}</g>`}
function festoons(t,o={}){let g='';const X=[200,250,300,350,400,450,500,550,600,650];X.forEach((x,i)=>{const len=170+(i*37)%90;g+=festoon(x,150,len,t,{n:o.n==null?99:Math.max(0,o.n-i*3),eyes:o.eyes,empty:o.empty})});return g}
function cave(t,o={}){let g=`<rect width="1280" height="720" fill="#24476a"/><ellipse cx="1120" cy="400" rx="230" ry="260" fill="#4fb3e0" opacity=".55"/>`;
 for(let i=0;i<3;i++)g+=`<path d="M${1020+i*70},120 L${960+i*70},640 L${1010+i*70},640 L${1060+i*70},120Z" fill="#fff" opacity=".07"/>`;
 for(let i=0;i<10;i++){const y=640-((t*26+i*71)%560);g+=`<circle cx="${(i*97)%1280}" cy="${y}" r="${2+i%3}" fill="#fff" opacity=".25"/>`}
 if(o.inner)g+=o.inner;
 const rc='#6b6775';
 g+=`<path d="M0,0 H1280 V110 C1180,170 1000,90 820,150 C640,200 420,120 220,170 C140,190 90,160 0,180Z" fill="${rc}" stroke="${K}" stroke-width="5"/>`;
 g+=`<path d="M0,0 V720 H70 C30,520 40,300 100,170 L100,0Z" fill="${rc}" stroke="${K}" stroke-width="5"/>`;
 g+=`<path d="M0,610 C300,650 600,580 900,620 C1050,640 1150,600 1280,620 V720 H0Z" fill="#7a7684" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<8;i++)g+=`<circle cx="${80+i*160}" cy="${40+(i*37)%60}" r="${8+i%3*4}" fill="#5a5664"/>`;
 for(let i=0;i<9;i++)g+=`<ellipse cx="${60+i*145}" cy="${670+(i*23)%30}" rx="${14+i%3*6}" ry="7" fill="#625e6c"/>`;
 return g}
function under(t,c='#3b9fd8',d=0){const top=lc(c,'#04122b',d),bot=lc(lc(c,'#0b3d6b',.5),'#020814',d);let g=`<rect width="1280" height="720" fill="${top}"/><rect y="360" width="1280" height="360" fill="${bot}" opacity=".7"/>`;
 if(d<.6)for(let i=0;i<6;i++)g+=`<path d="M${i*240-60+Math.sin(t*.7+i)*30},0 L${i*240+40},720 L${i*240+120},720 L${i*240+40+Math.sin(t*.7+i)*30},0Z" fill="#fff" opacity="${.07*(1-d)}"/>`;
 for(let i=0;i<14;i++){const y=720-((t*30+i*61)%760);g+=`<circle cx="${(i*131+Math.sin(t+i)*10)%1280}" cy="${y}" r="${2+i%3*2}" fill="#fff" opacity="${.35*(1-d*.5)}"/>`}return g}
function rock(x,y,s,c='#8d8f99'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-110,10 C-122,-50 -70,-102 -10,-96 C50,-112 112,-60 112,10Z" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-62,-62 q20,-14 44,-8" stroke="#fff" stroke-width="7" fill="none" opacity=".3" stroke-linecap="round"/><circle cx="40" cy="-40" r="9" fill="${lc(c,'#000000',.15)}"/><circle cx="-30" cy="-20" r="6" fill="${lc(c,'#000000',.15)}"/></g>`}
function weed(x,y,s,t,ph,c='#3f9e5a'){let d='M0,0';for(let k=1;k<=6;k++)d+=` L${(Math.sin(t*1.5+ph+k*.6)*k*3).toFixed(1)},${-k*34}`;return `<g transform="translate(${x},${y}) scale(${s})"><path d="${d}" fill="none" stroke="${K}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>`}
function seabed(t,o={}){const d=o.d||0;let g=under(t,o.c||'#4fb0dc',d);
 for(let i=0;i<7;i++)g+=weed(70+i*190,630,.9+(i%3)*.3,t,i,lc('#3f9e5a','#0a1a20',d));
 let p='M0,600';for(let x=0;x<=1280;x+=40)p+=` L${x},${(600+Math.sin(x*.01+1)*14).toFixed(1)}`;g+=`<path d="${p} L1280,720 L0,720Z" fill="${lc('#f0d79a','#1a2233',d)}" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<22;i++)g+=`<circle cx="${(i*149)%1280}" cy="${630+(i*53)%80}" r="${3+i%3}" fill="${lc('#d9bd7a','#141b28',d)}"/>`;
 if(o.rocks!==0)g+=rock(110,640,1.2,lc('#8d8f99','#111622',d))+rock(1170,650,1,lc('#9a8f88','#111622',d));
 return g}
function den(x,y,s,o={}){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200,40 C-210,-80 -120,-190 0,-186 C130,-196 220,-90 210,40Z" fill="${o.c||'#8d8f99'}" stroke="${K}" stroke-width="6"/><ellipse cx="0" cy="10" rx="70" ry="52" fill="#1b2533" stroke="${K}" stroke-width="5"/><path d="M-120,-120 q30,-26 70,-20" stroke="#fff" stroke-width="9" fill="none" opacity=".3" stroke-linecap="round"/></g>`}
function crab(x,y,s,t,o={}){const w=o.walk?Math.sin(t*12):0;let L='';for(let i=0;i<3;i++)for(const sd of [-1,1])L+=`<path d="M${sd*30},${4+i*8} q${sd*26},${-10+w*sd*4} ${sd*44},${18+i*4}" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M${sd*30},${4+i*8} q${sd*26},${-10+w*sd*4} ${sd*44},${18+i*4}" fill="none" stroke="#e8553a" stroke-width="4" stroke-linecap="round"/>`;
 const cl2=sd=>`<path d="M${sd*36},-8 Q${sd*64},-40 ${sd*70},-54" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M${sd*36},-8 Q${sd*64},-40 ${sd*70},-54" fill="none" stroke="#e8553a" stroke-width="5" stroke-linecap="round"/><path d="M${sd*70},-54 q${sd*-4},-24 ${sd*10},-30 q${sd*8},14 ${sd*10},26 q${sd*-8},-4 ${sd*-20},4Z" fill="#e8553a" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
 return `<g transform="translate(${x},${y+Math.abs(w)*2}) scale(${o.flip?-s:s},${s})">${L}${cl2(-1)}${cl2(1)}<ellipse cx="0" cy="0" rx="44" ry="28" fill="#f06a4a" stroke="${K}" stroke-width="5"/><path d="M-12,-24 l-4,-18 M12,-24 l4,-18" stroke="${K}" stroke-width="4"/><circle cx="-16" cy="-44" r="7" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="16" cy="-44" r="7" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="-16" cy="-44" r="3" fill="${K}"/><circle cx="16" cy="-44" r="3" fill="${K}"/></g>`}
function mussel(x,y,s,o={}){return `<g transform="translate(${x},${y}) scale(${s}) rotate(${o.rot||-20})"><path d="M-60,0 C-60,-40 20,-46 64,-14 C76,-4 70,12 60,16 C20,40 -60,36 -60,0Z" fill="#2f3a66" stroke="${K}" stroke-width="5"/><path d="M-40,-8 C-10,-26 30,-24 56,-8 M-44,8 C-10,-6 30,-4 58,6" fill="none" stroke="#5a6aa8" stroke-width="4"/>${o.hole?`<circle cx="10" cy="-4" r="${o.hole*7}" fill="#111" stroke="#c9d2f0" stroke-width="2"/>`:''}</g>`}
function clam(x,y,s,c='#f3c9a0',r=0){return `<g transform="translate(${x},${y}) scale(${s}) rotate(${r})"><path d="M-30,10 Q-34,-26 0,-30 Q34,-26 30,10Z" fill="${c}" stroke="${K}" stroke-width="4"/><path d="M0,10 L0,-26 M-14,10 L-20,-20 M14,10 L20,-20" stroke="${lc(c,'#000000',.25)}" stroke-width="3"/></g>`}
function pile(x,y,n){let g='';for(let i=0;i<n;i++){const a=(i*61)%140-70,b=-((i*29)%40)-(i>8?20:0);g+=i%3===0?mussel(x+a,y+b,.45,{rot:(i*47)%180}):clam(x+a,y+b,.7,['#f3c9a0','#fff3df','#e8b4c8'][i%3],(i*53)%60-30)}return g}
function moray(x,y,s,t,ext,open){const L=420*ext;let pts=[];for(let k=0;k<=10;k++){const q=k/10;pts.push([-q*L,Math.sin(q*5+t*3)*18*q])}
 const d='M'+pts.map(f2).join(' L');const h=pts[10];const jaw=open?14+Math.sin(t*6)*6:4;
 let g=`<path d="${d}" fill="none" stroke="${K}" stroke-width="78" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#b9b04a" stroke-width="66" stroke-linecap="round"/>`;
 for(let k=1;k<10;k++)g+=`<circle cx="${pts[k][0]}" cy="${pts[k][1]-8}" r="7" fill="#6e7a2a"/><circle cx="${pts[k][0]+14}" cy="${pts[k][1]+12}" r="5" fill="#6e7a2a"/>`;
 g+=`<g transform="translate(${h[0]},${h[1]})"><path d="M10,-30 C-40,-34 -80,-14 -84,${-2}" fill="none"/><path d="M20,-34 Q-60,-40 -92,-6 L-40,-6 Z" fill="#c7bd52" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M20,30 Q-50,34 -86,${jaw} L-40,${jaw*.5}Z" fill="#c7bd52" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-86,-6 L-40,-6 L-40,${jaw*.5} L-86,${jaw}Z" fill="#7a1f2a"/>${[0,1,2,3].map(i=>`<path d="M${-80+i*12},-6 l5,8 l5,-8" fill="#fff" stroke="${K}" stroke-width="1.5"/>`).join('')}<circle cx="-50" cy="-20" r="9" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="-52" cy="-20" r="4.5" fill="${K}"/></g>`;
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function inkCloud(x,y,r,p,t){if(p<=0)return '';let g='';for(let i=0;i<9;i++){const a=i*.7,rr=r*p*(.5+.5*((i*37)%10)/10);g+=`<circle cx="${(x+Math.cos(a)*r*.55*p+Math.sin(t+i)*8).toFixed(1)}" cy="${(y+Math.sin(a)*r*.4*p).toFixed(1)}" r="${rr.toFixed(1)}" fill="#1a1326" opacity="${.85}"/>`}return g}
function fish(x,y,s,o={}){const c=o.c||'#ffb347';const eye=`<circle cx="34" cy="-6" r="6" fill="#fff" stroke="${K}" stroke-width="2"/><circle cx="36" cy="-6" r="3" fill="${K}"/>`;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})"><path d="M-40,0 L-70,-24 L-66,0 L-70,24Z" fill="${lc(c,'#000000',.15)}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="0" cy="0" rx="50" ry="26" fill="${c}" stroke="${K}" stroke-width="4.5"/>${o.stripe?`<path d="M-14,-24 Q-4,0 -14,24 M10,-25 Q18,0 10,25" stroke="${o.stripe}" stroke-width="9" fill="none"/>`:''}${eye}</g>`}
function jelly(x,y,s,t){const p=Math.sin(t*3)*.06;let g='';for(let i=0;i<5;i++){let d=`M${-40+i*20},0`;for(let k=1;k<=6;k++)d+=` L${(-40+i*20+Math.sin(t*2+i+k)*8).toFixed(1)},${k*26}`;g+=`<path d="${d}" fill="none" stroke="#e98fbf" stroke-width="6" stroke-linecap="round"/>`}
 g+=`<path d="M-70,0 C-70,-90 70,-90 70,0 Q35,-12 0,0 Q-35,-12 -70,0Z" fill="#ffc9e3" stroke="${K}" stroke-width="5" opacity=".95"/>`;
 return `<g transform="translate(${x},${y}) scale(${(s*(1+p)).toFixed(3)},${(s*(1-p)).toFixed(3)})">${g}</g>`}
function shark(x,y,s,t,o={}){const f=Math.sin(t*4)*10;return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><g transform="rotate(${f} -150 0)"><path d="M-150,0 L-220,-60 L-200,0 L-220,50Z" fill="#7b8a99" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g><path d="M-160,0 Q-60,-70 120,-30 Q170,-14 180,4 Q140,30 60,34 Q-60,40 -160,0Z" fill="#9aa9b8" stroke="${K}" stroke-width="${SW}"/><path d="M-10,-50 L20,-110 L50,-42Z" fill="#7b8a99" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-60,26 Q40,34 160,14" fill="none" stroke="#e6edf2" stroke-width="10"/><circle cx="120" cy="-10" r="6" fill="${K}"/><path d="M70,-12 v24 M84,-12 v22" stroke="${K}" stroke-width="3"/></g>`}
function seal(x,y,s,t){return `<g transform="translate(${x},${y+Math.sin(t*2)*4}) scale(${s})"><path d="M-130,10 L-170,-20 L-160,10 L-170,36Z" fill="#7d6f62" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-140,10 Q-40,-50 90,-30 Q140,-20 140,6 Q120,40 40,40 Q-60,44 -140,10Z" fill="#9a8a7a" stroke="${K}" stroke-width="${SW}"/><path d="M0,30 q-10,30 -40,40 q20,-30 10,-40Z" fill="#7d6f62" stroke="${K}" stroke-width="4"/><circle cx="100" cy="-12" r="8" fill="${K}"/><circle cx="132" cy="2" r="6" fill="#3a2e24"/><path d="M128,10 l30,-4 M128,14 l30,6" stroke="${K}" stroke-width="2.5"/></g>`}
function dolphin(x,y,s,t,o={}){return `<g transform="translate(${x},${y+Math.sin(t*2.2)*5}) scale(${o.flip?-s:s},${s})"><path d="M-150,0 L-196,-30 L-186,0 L-196,30Z" fill="#5f86a8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-160,0 Q-40,-66 110,-26 Q150,-16 196,-2 Q150,14 110,22 Q-40,46 -160,0Z" fill="#7aa3c6" stroke="${K}" stroke-width="${SW}"/><path d="M-20,-44 L0,-96 L36,-38Z" fill="#5f86a8" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-80,18 Q20,30 150,10" fill="none" stroke="#dbe9f4" stroke-width="10"/><circle cx="104" cy="-10" r="6" fill="${K}"/><path d="M150,4 q20,6 40,-4" stroke="${K}" stroke-width="3" fill="none"/></g>`}
function jar(x,y,s,t,lid=0){const ly=-lid*120,lr=lid*30;return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-150" width="180" height="200" rx="26" fill="#d7f1ff" fill-opacity=".55" stroke="${K}" stroke-width="6"/><path d="M-60,-120 v130" stroke="#fff" stroke-width="10" opacity=".6" stroke-linecap="round"/><g transform="translate(0,${ly}) rotate(${lr})"><rect x="-80" y="-182" width="160" height="40" rx="10" fill="#e04f5f" stroke="${K}" stroke-width="6"/><path d="M-60,-182 v40 M-30,-182 v40 M0,-182 v40 M30,-182 v40 M60,-182 v40" stroke="#b83a48" stroke-width="5"/></g></g>`}
function coconut(x,y,s,closed){const top=closed?0:-90;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-90,0 A90,80 0 0 0 90,0Z" fill="#8a5a36" stroke="${K}" stroke-width="6"/><path d="M-70,20 q70,40 140,0" stroke="#5e3b1f" stroke-width="5" fill="none"/><g transform="translate(0,${top})"><path d="M-90,0 A90,80 0 0 1 90,0Z" fill="#9a6a42" stroke="${K}" stroke-width="6"/><path d="M-60,-30 q60,-30 120,0" stroke="#5e3b1f" stroke-width="5" fill="none"/></g></g>`}
function person(x,y,s,c='#5aa5c9',o={}){const arm=o.wave?`<path d="M30,-160 L70,${-220+Math.sin((o.t||0)*8)*10}" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M30,-160 L70,${-220+Math.sin((o.t||0)*8)*10}" stroke="#f3c9a0" stroke-width="10" stroke-linecap="round"/>`:'';
 return `<g transform="translate(${x},${y}) scale(${s})">${arm}<circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="#5a3a22"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/>${o.oops?`<ellipse cx="0" cy="-194" rx="7" ry="9" fill="${K}"/>`:`<path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/>`}<rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function bag(x,y,s,t){const w=Math.sin(t*2.5+x)*6;return `<g transform="translate(${x},${(y+Math.sin(t*1.7+x)*8).toFixed(1)}) scale(${s}) rotate(${w.toFixed(1)})"><path d="M-50,-40 Q-60,40 -30,70 Q0,${86+w} 30,70 Q60,40 50,-40 Q0,-30 -50,-40Z" fill="#ffffff" stroke="${K}" stroke-width="4" opacity=".85"/><path d="M-40,-40 Q-30,-80 -14,-40 M14,-40 Q30,-80 40,-40" fill="none" stroke="${K}" stroke-width="4"/></g>`}
function bottle(x,y,s,r=30){return `<g transform="translate(${x},${y}) scale(${s}) rotate(${r})"><rect x="-18" y="-50" width="36" height="90" rx="12" fill="#9fe0c9" stroke="${K}" stroke-width="4" opacity=".9"/><rect x="-9" y="-68" width="18" height="20" rx="4" fill="#3a7bd5" stroke="${K}" stroke-width="3"/><rect x="-18" y="-10" width="36" height="22" fill="#e04f5f" opacity=".8"/></g>`}
function can(x,y,s,r=0){return `<g transform="translate(${x},${y}) scale(${s}) rotate(${r})"><rect x="-24" y="-40" width="48" height="80" rx="8" fill="#c9d2dc" stroke="${K}" stroke-width="4"/><rect x="-24" y="-16" width="48" height="30" fill="#3a7bd5"/><ellipse cx="0" cy="-40" rx="24" ry="6" fill="#e8eef4" stroke="${K}" stroke-width="3"/></g>`}
function bin(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-100 L60,-100 L48,40 L-48,40Z" fill="#5cb85c" stroke="${K}" stroke-width="5"/><rect x="-70" y="-120" width="140" height="22" rx="8" fill="#4a9a4a" stroke="${K}" stroke-width="5"/><path d="M-20,-60 l10,40 M20,-60 l-10,40" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`}
function tote(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,-70 Q-40,-130 0,-130 Q40,-130 40,-70" fill="none" stroke="${K}" stroke-width="9"/><path d="M-40,-70 Q-40,-130 0,-130 Q40,-130 40,-70" fill="none" stroke="#d9b07a" stroke-width="5"/><rect x="-70" y="-70" width="140" height="140" rx="10" fill="#f0d9a8" stroke="${K}" stroke-width="5"/><path d="M-20,0 Q0,-26 20,0 Q0,26 -20,0Z" fill="#7cc35a" stroke="${K}" stroke-width="3"/></g>`}
function beak(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,-30 C-10,-70 50,-60 60,-10 C62,10 50,24 40,30 C44,0 20,-20 -30,-10Z" fill="#3a2a22" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-40,10 C-10,50 40,50 50,20 C30,30 0,24 -34,0Z" fill="#5a4334" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>`}
function drop(x,y,s,c){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-90 C30,-40 60,-10 60,30 C60,70 30,90 0,90 C-30,90 -60,70 -60,30 C-60,-10 -30,-40 0,-90Z" fill="${c}" stroke="${K}" stroke-width="6"/><ellipse cx="-24" cy="20" rx="10" ry="22" fill="#fff" opacity=".45"/></g>`}
function net(x,y,w,h){let g='';for(let i=0;i<=w;i+=40)g+=`<path d="M${x+i},${y} L${x+i+(i-w/2)*.15},${y+h}" stroke="#e8e0c8" stroke-width="4"/>`;for(let j=0;j<=h;j+=40)g+=`<path d="M${x-(j/h)*w*.07},${y+j} L${x+w+(j/h)*w*.07},${y+j}" stroke="#e8e0c8" stroke-width="4"/>`;return `<g opacity=".9">${g}</g><path d="M${x},${y} L${x+w},${y}" stroke="${K}" stroke-width="10"/><path d="M${x},${y} L${x+w},${y}" stroke="#ffb347" stroke-width="6"/>`}
function beach(t){let g=`<rect width="1280" height="360" fill="#bfe8ff"/><circle cx="1080" cy="110" r="56" fill="#fff3a6" stroke="${K}" stroke-width="4"/>`;for(let i=0;i<3;i++)g+=`<ellipse cx="${((i*470+t*14)%1700)-200}" cy="${80+i*50}" rx="110" ry="26" fill="#fff" opacity=".8"/>`;
 g+=`<rect y="320" width="1280" height="170" fill="#3fa3d9"/>`;let d='M0,480';for(let x=0;x<=1280;x+=40)d+=` L${x},${(480+Math.sin(x*.015+t*1.5)*10).toFixed(1)}`;g+=`<path d="${d} L1280,720 L0,720Z" fill="#f3dca0" stroke="${K}" stroke-width="5"/><path d="${d}" fill="none" stroke="#fff" stroke-width="8" opacity=".8"/>`;for(let i=0;i<20;i++)g+=`<circle cx="${(i*149)%1280}" cy="${540+(i*53)%170}" r="3" fill="#d9bd7a"/>`;return g}
function eyeBig(x,y,s,gr){const c=lc(OC,'#9a9a9a',gr);return `<g transform="translate(${x},${y}) scale(${s})"><circle r="120" fill="${c}" stroke="${K}" stroke-width="7"/><circle r="92" fill="#fff8e8" stroke="${K}" stroke-width="5"/><rect x="-60" y="-20" width="120" height="40" rx="20" fill="${K}"/><circle cx="-30" cy="-34" r="14" fill="#fff"/></g>`}
function bulb(x,y,s,t){const g2=.6+.4*Math.sin(t*5);return `<g transform="translate(${x},${y}) scale(${s})"><circle r="70" fill="#fff36b" opacity="${.35*g2}"/><path d="M-34,10 C-60,-30 -30,-70 0,-70 C30,-70 60,-30 34,10 L24,30 L-24,30Z" fill="#fff36b" stroke="${K}" stroke-width="5"/><rect x="-22" y="30" width="44" height="22" rx="6" fill="#aab" stroke="${K}" stroke-width="4"/></g>`}
const RAINBOW=['#e04f5f','#ffb347','#ffd34d','#5cb85c','#3a7bd5','#9b59b6'];
function LBL(t){if(t<B(2))return 'GİRİŞ';if(t<B(6))return 'SEVİYE 1';if(t<B(13))return 'SEVİYE 2';if(t<B(15))return 'SEVİYE 3';if(t<B(19))return 'SEVİYE 4';if(t<B(23))return 'SEVİYE 5';if(t<B(27))return 'SEVİYE 6';if(t<B(33))return 'SEVİYE 7';if(t<B(38))return 'SEVİYE 8';if(t<B(43))return 'SEVİYE 9';if(t<B(52))return 'SEVİYE 10';if(t<B(59))return 'SEVİYE 11';return 'FİNAL'}

// ================= sahneler =================
function sIntro(t){let g=seabed(t);g+=octo(640,500,1.15,t,{look:[Math.sin(t)*4,0]});
 g+=card('8 KOL',300,110,44,t,W(1,'Sekiz'),{until:W(1,'zeki')});g+=card('3 KALP',640,110,44,t,W(1,'üç kalbin'),{until:W(1,'zeki')});g+=card('MAVİ KAN',980,110,44,t,W(1,'mavi'),{until:W(1,'zeki'),bg:'#9fd0ff'});
 if(t>W(1,'zeki'))g+=big('EN ZEKİLERDEN!',640,140,76,t,W(1,'zeki'),'#ffd34d');return g}
function sEggs(t){let g='';
 if(t<ST[3]){g+=cave(t,{inner:festoons(t,{n:Math.floor(lerp(0,40,ph(t,ST[2]+.4,W(2,'bıraktı')+.8)))})+octo(930,560,.8,t,{reach:[[5,-2.6,200,.2]]})});g+=card('GİZLİ MAĞARA',640,250,44,t,W(2,'gizli'),{until:W(2,'Annen')});if(t>W(2,'Annen'))g+=card('YÜZ BİNLERCE YUMURTA',640,660,42,t,W(2,'yüz binlerce'))}
 else if(t<ST[4]){const C=[[ST[3],640,360,1],[W(3,'üzüm'),420,300,1.7],[W(3,'Her biri'),420,300,1.7]];g+=cam(C,t,cave(t,{inner:festoons(t)}));g+=card('ÜZÜM SALKIMI GİBİ',640,620,44,t,W(3,'üzüm'),{until:W(3,'Her biri')});
  if(t>W(3,'Her biri')){const p=pop(t,W(3,'pirinç'));if(p>0)g+=`<g transform="translate(900,400) scale(${p})"><rect x="-200" y="-150" width="400" height="300" rx="24" fill="#fffdf6" stroke="${K}" stroke-width="6"/><ellipse cx="-70" cy="0" rx="34" ry="90" fill="#fff" stroke="${K}" stroke-width="5" transform="rotate(20 -70 0)"/><ellipse cx="90" cy="20" rx="18" ry="24" fill="#fff4cf" stroke="${K}" stroke-width="4"/><text x="-70" y="125" text-anchor="middle" font-size="28" fill="${K}">pirinç</text><text x="90" y="125" text-anchor="middle" font-size="28" fill="${K}">yumurta</text></g>`;g+=card('PİRİNÇTEN KÜÇÜK!',640,620,44,t,W(3,'küçük'))}}
 else if(t<ST[5]){g+=cave(t,{inner:festoons(t)+octo(800,560,.95,t,{reach:[[5,-2.5,230,.2],[6,-2.8,250,-.1]],look:[-5,-3]})});
  if(t>W(4,'su'))for(let i=0;i<6;i++){const q=((t*.8+i/6)%1);g+=`<circle cx="${lerp(720,380,q)}" cy="${lerp(480,300,q)+Math.sin(q*8+i)*20}" r="${5+i%3*2}" fill="#fff" opacity="${.8*(1-q)}"/>`}
  g+=card('TEMİZLER',640,660,44,t,W(4,'temizliyor'),{until:W(4,'taze')});if(t>W(4,'taze'))g+=card('TAZE SU ÜFLER',640,660,44,t,W(4,'taze'))}
 else{g+=cave(t,{inner:festoons(t)+octo(800,560,.95,t,{col:lerp(0,1,ph(t,ST[5],E(5)))>.5?'#e6a08c':'#ea8a70',reach:[[5,-2.5,230,.2]]})});g+=crab(1080,580,.8,t);g+=xmark(1080,560,1.1,t,W(5,'yemiyor'));g+=card('HAFTALARCA AÇ',640,660,44,t,W(5,'Haftalar'),{until:W(5,'Bütün')});if(t>W(5,'Bütün'))g+=heart(800,300,1.6,t,W(5,'Bütün'))+card('BÜTÜN GÜCÜ YAVRULARA',640,660,40,t,W(5,'Bütün'))}
 return g}
function sPlankton(t){let g='';
 if(t<ST[7]){g+=under(t,'#4fb0dc');const hp=W(6,'çatlıyor');g+=`<g transform="translate(640,-40) scale(3)">${festoon(0,0,200,t,{n:12})}</g>`;
  const bp=ph(t,hp,hp+1.2);if(t>hp)g+=octo(lerp(700,820,bp),lerp(330,300,bp),.45*bp+.05,t,{baby:1});
  g+=card('BİRKAÇ HAFTA SONRA',640,110,44,t,ST[6]+.2,{until:W(6,'Şimdi')});if(t>W(6,'Şimdi'))g+=card('BİRKAÇ MİLİMETRE!',640,650,44,t,W(6,'milimetre'))}
 else if(t<ST[8]){g+=under(t,'#4fb0dc');g+=octo(640,440,1.25,t,{baby:1,op:t>W(7,'cam')?.6:1});g+=ring(605,385,t,W(7,'gözlerin'),'#ffd34d',70)+ring(675,385,t,W(7,'gözlerin'),'#ffd34d',70);
  g+=card('8 MİNİK KOL',640,110,46,t,W(7,'sekiz'),{until:W(7,'Ama')});if(t>W(7,'Ama'))g+=card('CAM GİBİ ŞEFFAF',640,110,46,t,W(7,'cam'))}
 else if(t<ST[9]){g+=under(t,'#5ab7e6');for(let i=0;i<9;i++){const y=((700-(t-ST[8])*60-i*90)%800+800)%800-40;g+=octo(100+i*135,y,.3,t,{baby:1,ph:i,op:.85})}g+=card('YUKARI SÜZÜL!',640,110,44,t,ST[8]+.2,{until:W(8,'Artık')});if(t>W(8,'Artık'))g+=card('PLANKTON',640,650,52,t,W(8,'plankton'),{bg:'#bff0d8'})}
 else if(t<ST[10]){g+=under(t,'#5ab7e6');const dx=(t-ST[9])*50;g+=arrow(80,180,380,180,'#bfe6ff')+arrow(900,560,1200,560,'#bfe6ff');
  for(let i=0;i<5;i++)g+=octo(((200+i*230+dx)%1400)-60,300+(i%2)*120,.35,t,{baby:1,ph:i});
  if(t>W(9,'yengeç'))for(let i=0;i<12;i++)g+=`<circle cx="${(i*113+t*30)%1280}" cy="${200+(i*71)%360}" r="5" fill="#ffb347" stroke="${K}" stroke-width="2"/>`;
  g+=card('AKINTILAR',640,110,46,t,W(9,'Akıntılar'),{until:W(9,'Minicik')});if(t>W(9,'Minicik'))g+=card('MİNİK AVLAR',640,110,46,t,W(9,'yengeç'))}
 else if(t<ST[11]){g+=under(t,'#4aa3d0');for(let i=0;i<6;i++)g+=octo(140+i*200,420+(i%2)*80,.3,t,{baby:1,ph:i});g+=fish(lerp(-100,1400,ph(t,W(10,'Balıklar'),E(10)+.5)),400,1.8,{c:'#9aa7b4'});g+=jelly(1050,220,1.1,t);g+=card('TEHLİKE!',640,110,50,t,W(10,'tehlikeli'),{bg:'#ffb3b3'})}
 else if(t<ST[12]){g+=under(t,'#4aa3d0');const fade=ph(t,W(11,'çok azı')-.3,E(11));for(let i=0;i<40;i++){const keep=i===13||i===27;const op=keep?1:1-fade;if(op<=0)continue;g+=octo(80+(i%10)*125,170+Math.floor(i/10)*130,.18,t,{baby:1,ph:i,op:op.toFixed(2)})}
  if(t>W(11,'çok azı'))g+=ring(80+3*125,170+130-30,t,W(11,'çok azı'),'#ffd34d',50)+ring(80+7*125,170+260-30,t,W(11,'çok azı'),'#ffd34d',50);g+=card('ÇOK AZI BÜYÜR',640,660,44,t,W(11,'çok azı'))}
 else{g+=seabed(t);const p=ph(t,ST[12]+.4,E(12));g+=octo(640,lerp(140,560,p),lerp(.35,.55,p),t,{baby:p<.9,col:p>.9?OC:undefined});g+=card('YAKLAŞIK 2 AYLIK',640,110,44,t,ST[12]+.2,{until:W(12,'deniz dibine')});if(t>W(12,'deniz dibine'))g+=card('DENİZ DİBİNE!',640,110,48,t,W(12,'deniz dibine'))}
 return g}
function sHome(t){let g='';
 if(t<ST[14]){g+=seabed(t);g+=octo(lerp(200,1000,ph(t,ST[13],E(13)+.4)),580,.55,t,{pose:'walk'});g+=card('YENİ BİR HAYAT',640,110,46,t,W(13,'yeni'),{until:W(13,'İlk')});if(t>W(13,'İlk'))g+=card('EV LAZIM!',640,110,50,t,W(13,'ev'))}
 else{g+=seabed(t,{rocks:0});g+=den(640,600,1.6);const p=ph(t,ST[14],W(14,'buluyorsun')+.8);if(p<1)g+=octo(lerp(1000,640,p),600,lerp(.55,.4,p),t,{pose:'walk',op:lerp(1,.3,ph(t,W(14,'buluyorsun')+.4,W(14,'buluyorsun')+.8))});
  else g+=`<g transform="translate(640,600)"><circle cx="-18" cy="0" r="12" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="18" cy="0" r="12" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="-16" cy="2" r="6" fill="${K}"/><circle cx="20" cy="2" r="6" fill="${K}"/></g>`;
  const S=[[-100,40],[-60,52],[60,52],[100,40],[-80,20],[80,24]];S.forEach(([a,b],i)=>{const q=pop(t,W(14,'taşlarla')+i*.25);if(q>0)g+=i%2?`<g transform="translate(${640+a},${600+b}) scale(${q})">${clam(0,0,.9)}</g>`:`<ellipse cx="${640+a}" cy="${600+b}" rx="${26*q}" ry="${18*q}" fill="#a09aa8" stroke="${K}" stroke-width="4"/>`});
  g+=card('KÜÇÜK BİR DELİK',640,110,44,t,W(14,'delik'),{until:W(14,'İşte')});if(t>W(14,'İşte'))g+=big('İŞTE İNİN!',640,150,80,t,W(14,'İşte'),'#ffd34d')}
 return g}
function sBody(t){let g='';
 if(t<ST[16]){g+=bgFlat('#ffe9dc','#ffd9c6',t);g+=octo(400,520,1.15,t);g+=card('KEMİK YOK!',400,110,46,t,W(15,'kemiğin'),{until:W(15,'En sert')});g+=xmark(400,330,1,t,W(15,'kemiğin'));
  if(t>W(15,'En sert')){const p=pop(t,W(15,'En sert'));g+=`<g transform="translate(920,380) scale(${p})"><circle r="170" fill="#fffdf6" stroke="${K}" stroke-width="6"/>${beak(0,0,2)}</g>`;g+=arrow(520,450,740,400,'#ffd34d');g+=card('GAGA',920,610,46,t,W(15,'En sert'));g+=card('PAPAĞAN GAGASI GİBİ',640,110,42,t,W(15,'papağan'))}}
 else if(t<ST[17]){g+=bgFlat('#e8f7ff','#d6efff',t);const p=ph(t,ST[16]+.6,E(16)-.4);const x=lerp(330,960,p);const dd=cl(1-Math.abs(x-640)/170);
  g+=`<g transform="translate(${x},420) scale(${1-.7*dd},1) translate(${-x},-420)">${octo(x,520,.75,t,{rot:-90*0,pose:'jet'})}</g>`;
  g+=`<path d="M600,170 H690 V700 H600Z M645,420 m-34,0 a34,34 0 1,0 68,0 a34,34 0 1,0 -68,0" fill="#9a8f88" fill-rule="evenodd" stroke="${K}" stroke-width="6"/>`;
  g+=card('GAGA GEÇERSE SEN DE GEÇERSİN',640,110,38,t,W(16,'gagan'),{until:W(16,'Minicik')});if(t>W(16,'Minicik'))g+=card('MİNİCİK DELİKLERDEN BİLE!',640,110,40,t,W(16,'Minicik'))}
 else if(t<ST[18]){g+=bgFlat('#ffe9dc','#ffd9c6',t);g+=octo(640,600,1.6,t,{op:.4,spots:0,still:1});const pu=1+.1*Math.sin(t*8);
  g+=heart(520,330,.9*pu,t,W(17,'İki tanesi'))+heart(760,330,.9*pu,t,W(17,'İki tanesi')+.2)+heart(640,420,1.5*pu,t,W(17,'üçüncüsü'));
  g+=card('3 KALP!',640,110,54,t,W(17,'üç kalbin'),{bg:'#ffb3b3'});g+=card('SOLUNGAÇLARA',300,300,34,t,W(17,'solungaç'));g+=card('BÜTÜN VÜCUDA',1000,450,34,t,W(17,'üçüncüsü'))}
 else{g+=bgFlat('#e0f0ff','#cfe6ff',t);g+=`<g transform="scale(1)">${drop(360,380,1.6,'#e04f5f')}</g>`+xmark(360,380,1.6,t,W(18,'kırmızı'));const bp=pop(t,W(18,'mavi'));if(bp>0)g+=`<g transform="translate(880,380) scale(${bp})">${drop(0,0,1.9,'#3a7bd5')}</g>`;
  g+=big('MAVİ KAN!',640,130,80,t,W(18,'mavi'),'#9fd0ff');if(t>W(18,'bakır')){const p=pop(t,W(18,'bakır'));g+=`<g transform="translate(1100,580) scale(${p})"><circle r="60" fill="#d08a4a" stroke="${K}" stroke-width="5"/><text y="16" text-anchor="middle" font-size="46" fill="${K}">Cu</text></g>`;g+=card('BAKIR',1100,680,34,t,W(18,'bakır'))}
  g+=card('OKSİJEN TAŞIR',500,660,42,t,W(18,'oksijen'))}
 return g}
function sArms(t){let g='';
 if(t<ST[20]){g+=bgFlat('#ffe9dc','#ffd9c6',t);const P=armPts(-40,300,1.45,1500,.42,t,0,.12);g+=armSVG(P,80,16,OC,{suck:1,sw:6});
  g+=card('4 AYLIK',640,110,48,t,ST[19]+.2,{until:W(19,'Her kolunda')});if(t>W(19,'Her kolunda'))g+=card('200+ VANTUZ',640,110,52,t,W(19,'iki yüz'),{bg:'#ffd34d'})}
 else if(t<ST[21]){g+=seabed(t,{rocks:0});g+=rock(860,640,1.6);g+=octo(380,520,1.05,t,{reach:[[6,1.25,330,.15],[7,1.45,380,.1]]});
  g+=card('SIKICA TUTUNUR',640,110,46,t,W(20,'tutunuyorsun'),{until:W(20,'Ama')});if(t>W(20,'Ama')){g+=spark(760,520,1.2,t,W(20,'tadına'))+spark(900,500,1,t,W(20,'tadına')+.2)+spark(830,450,.9,t,W(20,'tadına')+.4);g+=card('DOKUN VE TADINA BAK!',640,110,44,t,W(20,'tadına'),{bg:'#ffd34d'})}}
 else if(t<ST[22]){g+=bgFlat('#1e2d4a','#26385a',t);g+=octo(640,470,1.15,t,{glow:t>W(21,'kollarında'),pose:'walk'});g+=card('SİNİR HÜCRELERİ KOLLARDA',640,110,42,t,W(21,'Sinir'),{until:W(21,'Yani')});if(t>W(21,'Yani'))g+=card('HER KOL KARAR VERİR!',640,110,44,t,W(21,'karar'),{bg:'#ffd34d'})}
 else{g+=seabed(t,{rocks:0});g+=rock(260,650,.8)+rock(1030,650,.9);g+=crab(1110,620,.6,t);g+=octo(640,520,1,t,{pose:'walk',reach:[[5,-1.35,330,.1],[6,1.35,370,.1]]});
  g+=spark(300,560,1,t,W(22,'taşın'))+spark(1040,560,1,t,W(22,'yengeç'));g+=card('BİR KOL TAŞTA',300,330,34,t,W(22,'taşın'),{until:W(22,'Hepsi')});g+=card('BİR KOL YENGEÇTE',990,330,34,t,W(22,'yengeç'),{until:W(22,'Hepsi')});if(t>W(22,'Hepsi'))g+=big('HEPSİ AYNI ANDA!',640,150,70,t,W(22,'Hepsi'),'#ffd34d')}
 return g}
function sHunt(t){let g='';
 if(t<ST[24]){g+=seabed(t,{d:.6,rocks:0});g+=den(640,620,1.4,{c:'#4e5262'});const p=ph(t,ST[23]+.6,E(23));g+=octo(lerp(640,900,p),lerp(640,580,p),lerp(.3,.6,p),t,{pose:'walk'});g+=card('ACIKTIN!',640,110,48,t,W(23,'acıktın'),{until:W(23,'Genellikle')});if(t>W(23,'Genellikle'))g+=card('AKŞAM VE GECE AVI',640,110,46,t,W(23,'gece'),{bg:'#c9d6ff'})}
 else if(t<ST[25]){g+=seabed(t,{d:.45});const cx=lerp(900,760,ph(t,ST[24],E(24)));g+=crab(cx,640,.8,t,{walk:t<W(24,'atlıyorsun')+.3});const j=t>W(24,'şemsiye')-.2;const p=ph(t,W(24,'şemsiye')-.2,W(24,'atlıyorsun')+.3);
  g+=j?octo(lerp(380,cx,p),lerp(520,600,p),.9,t,{pose:'spread',look:[4,4]}):octo(380,560,.8,t,{look:[6,2]});g+=card('USULCA…',640,110,46,t,W(24,'Usulca'),{until:W(24,'şemsiye')});if(t>W(24,'şemsiye'))g+=card('ŞEMSİYE GİBİ!',640,110,50,t,W(24,'şemsiye'),{bg:'#ffd34d'})}
 else if(t<ST[26]){g+=seabed(t,{d:.3});g+=mussel(860,450,2.4,{hole:t>W(25,'delip')?ph(t,W(25,'delip'),W(25,'delip')+.8):0});g+=octo(380,540,.9,t,{reach:[[6,1.5,380,.05]]});
  if(t>W(25,'zehirli')&&t<W(25,'Midye'))for(let i=0;i<3;i++)g+=`<circle cx="${560+i*40}" cy="${470+Math.sin(t*4+i)*10}" r="10" fill="#7be07b" stroke="${K}" stroke-width="3"/>`;
  g+=card('ZEHİRLİ TÜKÜRÜK',640,110,46,t,W(25,'zehirli'),{until:W(25,'Midye')});if(t>W(25,'Midye'))g+=card('KABUK DELER!',640,110,48,t,W(25,'delip'))}
 else{g+=seabed(t,{rocks:0});g+=den(560,600,1.4);g+=`<g transform="translate(560,600)"><circle cx="-18" cy="0" r="12" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="18" cy="0" r="12" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="-16" cy="2" r="6" fill="${K}"/><circle cx="20" cy="2" r="6" fill="${K}"/></g>`;
  g+=pile(800,660,Math.floor(lerp(0,18,ph(t,ST[26]+.3,W(26,'yığıyorsun')+1))));g+=card('KABUK YIĞINI',640,110,46,t,W(26,'yığıyorsun'),{until:W(26,'Dalgıçlar')});if(t>W(26,'Dalgıçlar')){g+=arrow(1080,330,840,560,'#ffd34d');g+=card('BURADA BİR AHTAPOT VAR!',640,110,42,t,W(26,'Dalgıçlar'),{bg:'#ffd34d'})}}
 return g}
const CAMO=['#ec7a5c','#e8c27a','#7fbf6a','#9a8f88','#d45a8a','#ec7a5c'];
function camoCol(t,sp=1){const q=(t*sp)%5;const i=Math.floor(q);return lc(CAMO[i],CAMO[i+1],ph(q-i,0,1))}
function sCamo(t){let g='';
 if(t<ST[28]){g+=seabed(t);g+=octo(640,500,1.15,t,{col:t>W(27,'kılık')?camoCol(t,1.2):OC});g+=card('6 AYLIK',640,110,48,t,ST[27]+.2,{until:W(27,'kılık')});if(t>W(27,'kılık'))g+=big('KILIK DEĞİŞTİR!',640,150,76,t,W(27,'kılık'),'#ffd34d')}
 else if(t<ST[29]){g+=`<rect width="1280" height="720" fill="#f6d9c8"/>`;const C=['#8a3a22','#e0683e','#ffcf5a'];for(let j=0;j<6;j++)for(let i=0;i<11;i++){const r=14+26*(.5+.5*Math.sin(t*(t>W(28,'saniyeden')?7:3)+i*.7+j*1.1));g+=`<circle cx="${70+i*114+(j%2)*57}" cy="${130+j*100}" r="${r.toFixed(1)}" fill="${C[(i+j)%3]}" stroke="${K}" stroke-width="3" opacity=".9"/>`}
  g+=card('RENK KESELERİ',640,110,48,t,W(28,'renk kesesi'),{until:W(28,'saniyeden')});if(t>W(28,'saniyeden'))g+=card('BİR SANİYEDEN KISA!',640,110,46,t,W(28,'saniyeden'),{bg:'#ffd34d'})}
 else if(t<ST[30]){g+=`<rect width="1280" height="720" fill="#1e2d4a"/>`;const P=[[30,'#f0d79a','sand','#e8cc8a','KUM',W(29,'Kumun')],[440,'#4f9e62','weed','#5fae6a','YOSUN',W(29,'yosunların')],[850,'#8d8f99',null,'#9a9ca6','KAYA',W(29,'kayaların')]];
  P.forEach(([x,bg,pat,oc,lb,a])=>{const p=pop(t,a);if(p<=0)return;g+=`<g transform="translate(${x+200},400) scale(${p}) translate(${-x-200},-400)"><rect x="${x}" y="150" width="400" height="500" rx="24" fill="${bg}" stroke="${K}" stroke-width="6"/>`;
   if(pat==='sand')for(let i=0;i<30;i++)g+=`<circle cx="${x+20+(i*67)%360}" cy="${170+(i*41)%460}" r="4" fill="#c9a86a"/>`;if(pat==='weed')for(let i=0;i<5;i++)g+=weed(x+40+i*80,650,1.2,t,i,'#2e7a44');if(!pat)g+=rock(x+100,650,.8,'#767884')+rock(x+320,640,.6,'#767884');
   g+=octo(x+200,540,.75,t,{col:oc,pat:pat||undefined,spots:pat?0:1,bumps:!pat,spotc:pat==='weed'?'#2e7a44':undefined})+`</g>`+card(lb,x+200,110,40,t,a)});}
 else if(t<ST[31]){g+=seabed(t,{rocks:0});g+=rock(300,660,1.3)+rock(1000,660,1.4);const q=ph(t,W(30,'kabartıp'),W(30,'kabartıp')+.8);g+=octo(650,600,.95,t,{col:lc(OC,'#8d8f99',q),bumps:q>.4,spotc:'#6a6c76',still:1,op:lerp(1,.85,q)});
  g+=card('TÜMSEKLİ DERİ',640,110,46,t,W(30,'tümsekli'),{until:W(30,'Artık')});if(t>W(30,'Artık'))g+=card('KAYA MI, AHTAPOT MU?',640,110,44,t,W(30,'kaya parçası'))+qmark(640,330,.8,t,W(30,'kaya parçası'))}
 else if(t<ST[32]){g+=bgFlat('#ffe9dc','#ffd9c6',t);const gr=ph(t,W(31,'göremediğini')-.4,W(31,'göremediğini')+.6);g+=eyeBig(400,400,1.3,0);
  RAINBOW.forEach((c,i)=>{g+=`<rect x="${760+i*70}" y="320" width="60" height="160" rx="12" fill="${lc(c,'#9a9a9a',gr)}" stroke="${K}" stroke-width="4"/>`});g+=card('İLGİNÇ BİR SIR',640,110,46,t,W(31,'ilginç'),{until:W(31,'Bilim')});if(t>W(31,'Bilim'))g+=card('RENKLERİ GÖREMEZ Mİ?',640,110,44,t,W(31,'Bilim')+.3)}
 else{g+=seabed(t);g+=octo(640,620,.75,t,{col:'#e8cc8a',pat:'sand',spots:0,still:1});g+=qmark(330,330,1,t,ST[32]+.3)+qmark(950,330,1,t,ST[32]+.6);g+=card('NASIL SAKLANIYOR?',640,110,46,t,ST[32]+.2,{until:W(32,'Bilim')});if(t>W(32,'Bilim'))g+=card('HÂLÂ ARAŞTIRILIYOR',640,110,44,t,W(32,'Bilim'))}
 return g}
function sEnemy(t){let g='';
 if(t<ST[34]){g+=seabed(t,{rocks:0});g+=moray(1060,470,1,t,ph(t,ST[33]+.6,W(33,'müren')+.4),t>W(33,'kocaman'));g+=den(1130,560,1.1,{c:'#7d7f8a'});g+=octo(300,540,.85,t,{look:[6,0]});g+=card('DİKKAT!',640,110,46,t,W(33,'düşman'),{until:W(33,'İşte')});if(t>W(33,'İşte'))g+=card('MÜREN BALIĞI!',640,110,50,t,W(33,'müren'),{bg:'#ffb3b3'})}
 else if(t<ST[35]){g+=seabed(t,{rocks:0});g+=moray(1060,470,1,t,1,1);g+=den(1130,560,1.1,{c:'#7d7f8a'});g+=octo(300,540,.85,t,{siphon:1});const ip=ph(t,W(34,'mürekkebini'),W(34,'mürekkebini')+1.2);g+=inkCloud(470,450,300,ip,t);if(t>W(34,'müren'))g+=qmark(820,300,.9,t,W(34,'müren'));
  g+=big('MÜREKKEP!',640,140,80,t,W(34,'mürekkebini'),'#c9b6ff')}
 else if(t<ST[36]){g+=under(t,'#4fb0dc');const p=ph(t,ST[35]+.3,E(35));const x=lerp(1000,180,p);for(let i=0;i<5;i++)g+=`<path d="M${x+220+i*30},${330+i*20} l120,0" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="${.7-i*.1}"/>`;
  g+=octo(x,360,.85,t,{pose:'jet',rot:-90,siphon:1});g+=inkCloud(1150,380,200,1,t);g+=card('SU PÜSKÜRT…',640,110,46,t,W(35,'püskürtüp')-.2,{until:W(35,'roket')});if(t>W(35,'roket'))g+=big('ROKET GİBİ!',640,150,80,t,W(35,'roket'),'#ffd34d')}
 else if(t<ST[37]){g+=bgFlat('#e8f7ff','#d6efff',t);const L=t<W(36,'yeniden')?.3:lerp(.3,1,ph(t,W(36,'yeniden'),E(36)));g+=octo(640,480,1.15,t,{short:6,shortL:L,hl:t>W(36,'yeniden')?6:-1});
  g+=card('KOL KOPARSA?',640,110,46,t,ST[36]+.2,{until:W(36,'yeniden')});if(t>W(36,'yeniden'))g+=card('YENİDEN BÜYÜR!',640,110,50,t,W(36,'yeniden'),{bg:'#bff0d8'})}
 else{g+=under(t,'#3b9fd8');g+=shark(300,200,.8,t)+seal(980,220,.9,t)+dolphin(330,520,.8,t,{flip:0})+fish(1000,520,1.2,{c:'#9aa7b4',flip:1});
  g=g;const P=[[shark,300,200,'Köpekbalıkları'],[seal,980,220,'foklar'],[dolphin,330,520,'yunuslar'],[fish,1000,520,'büyük balıklar']];
  g=under(t,'#3b9fd8');P.forEach(([f,x,y,w],i)=>{const p=pop(t,W(37,w));if(p<=0)return;const inner=f===fish?fish(0,0,1.4,{c:'#9aa7b4',flip:1}):f(0,0,.85,t);g+=`<g transform="translate(${x},${y}) scale(${p})">${inner}</g>`});
  g+=octo(660,420,.5,t,{look:[Math.sin(t*2)*6,0]});if(t>W(37,'tetikte'))g+=card('HEP TETİKTE!',640,660,46,t,W(37,'tetikte'),{bg:'#ffd34d'})}
 return g}
function sSmart(t){let g='';
 if(t<ST[39]){g+=bgFlat('#1e2d4a','#26385a',t)+stars(t,30);g+=octo(640,520,1.1,t);if(t>W(38,'zekan'))g+=bulb(640,170,1,t);g+=card('EN BÜYÜK SIR: ZEKA!',640,650,44,t,W(38,'zekan'),{until:W(38,'Bilim')});if(t>W(38,'Bilim'))g+=card('OMURGASIZLARIN EN ZEKİLERİNDEN',640,650,36,t,W(38,'omurgasız'),{bg:'#ffd34d'})}
 else if(t<ST[40]){g+=bgFlat('#e8f7ff','#d6efff',t);const lp=ph(t,W(39,'kapaklarını')+.3,W(39,'kapaklarını')+1.6);g+=jar(840,520,1.3,t,lp);g+=crab(840,560,.7,t);g+=octo(470,540,1,t,{reach:[[6,2.3,330,.3],[7,1.9,360,.2]]});if(lp>0&&lp<1)g+=`<g transform="translate(840,300) rotate(${t*200})"><path d="M-50,0 A50,50 0 1 1 0,50" fill="none" stroke="${K}" stroke-width="10"/><path d="M-50,0 A50,50 0 1 1 0,50" fill="none" stroke="#ffd34d" stroke-width="5"/></g>`;
  g+=card('KAVANOZ AÇAR!',640,110,48,t,W(39,'kavanoz'),{until:W(39,'bulmaca')});if(t>W(39,'bulmaca'))g+=card('BULMACA ÇÖZER!',640,110,48,t,W(39,'bulmaca'),{bg:'#ffd34d'})}
 else if(t<ST[41]){g+=seabed(t);const hid=t>W(40,'tehlike')+.4;const x=lerp(250,640,ph(t,ST[40],W(40,'tehlike')));
  if(!hid)g+=coconut(x,600,.75,0)+octo(x,520,.55,t,{pose:'walk',col:'#b07a5a'});else{g+=coconut(640,600,.75,1);g+=`<circle cx="626" cy="605" r="6" fill="#fff" stroke="${K}" stroke-width="2"/><circle cx="654" cy="605" r="6" fill="#fff" stroke="${K}" stroke-width="2"/>`}
  if(t>W(40,'tehlike'))g+=fish(lerp(1400,-200,ph(t,W(40,'tehlike'),E(40)+.5)),300,1.6,{c:'#9aa7b4',flip:1});g+=card('HİNDİSTANCEVİZİ KABUĞU',640,110,42,t,W(40,'hindistancevizi'),{until:W(40,'tehlike')});if(t>W(40,'tehlike'))g+=card('SAKLAN!',640,110,50,t,W(40,'saklanıyor'),{bg:'#ffd34d'})}
 else if(t<ST[42]){g+=bgFlat('#fff3d6','#ffe9b8',t);g+=`<rect x="640" y="230" width="520" height="380" rx="16" fill="#9fd8f5" stroke="${K}" stroke-width="7"/><rect x="640" y="230" width="520" height="40" fill="#cdeeff" opacity=".7"/>`;g+=octo(900,540,.85,t,{look:[-6,-3]});
  const sq=W(41,'su fışkırtan');const wet=t>sq+.5;g+=person(320,690,1.5,'#7a8592',{oops:wet});if(t>sq){const p=ph(t,sq,sq+.5);const ex=lerp(820,340,p),ey=lerp(240,470,p)-Math.sin(p*Math.PI)*170;g+=`<path d="M820,240 Q560,40 ${ex.toFixed(1)},${ey.toFixed(1)}" fill="none" stroke="#5ab7e6" stroke-width="16" stroke-linecap="round" opacity="${t>sq+1.3?0:.9}"/>`;if(wet)for(let i=0;i<6;i++)g+=`<circle cx="${290+i*14}" cy="${470+((t*80+i*20)%60)}" r="5" fill="#5ab7e6"/>`}
  g+=card('İNSANLARI AYIRT EDER',640,110,44,t,W(41,'ayırt'),{until:W(41,'Sevmediği')});if(t>sq)g+=big('FIŞŞ!',430,300,80,t,sq,'#9fd0ff')}
 else{g+=seabed(t,{rocks:0});const snake=t>W(42,'deniz yılanı');g+=card('TAKLİTÇİ AHTAPOT',640,110,46,t,ST[42]+.2,{until:W(42,'zehirli')});
  if(!snake){g+=octo(640,480,1,t,{pose:'spread',col:'#f3e2c8',stripe:'#6b3a22',spots:0});if(t>W(42,'zehirli'))g+=card('ZEHİRLİ BALIK GİBİ',640,110,44,t,W(42,'zehirli'))}
  else{g+=`<ellipse cx="640" cy="640" rx="60" ry="22" fill="#1b2533" stroke="${K}" stroke-width="4"/>`;for(const sd of [-1,1]){const P=armPts(640,635,sd*1.45,480,sd*-.15,t,sd,.5);g+=armSVG(P,20,8,'#f3e2c8',{stripe:'#2a2a2a'})}g+=card('DENİZ YILANI GİBİ!',640,110,44,t,W(42,'deniz yılanı'))}}
 return g}
function sMate(t){let g='';
 if(t<ST[44]){g+=seabed(t);g+=octo(640,470,1.2,t);g+=ruler(380,900,650,t,W(43,'yarım metre'),'50+ CM');g+=card('1 YAŞINDA',640,110,48,t,W(43,'bir yaşında'),{until:W(43,'yarım')});if(t>W(43,'yarım'))g+=card('KOCAMAN OLDUN!',640,110,48,t,W(43,'kocaman'))}
 else if(t<ST[45]){g+=seabed(t);g+=octo(380,540,.8,t);const p=ph(t,W(44,'eş')-.4,W(44,'eş')+.6);if(t>W(44,'eş')-.4)g+=octo(lerp(1400,900,p),540,.85,t,{col:'#d9694f',flip:1});g+=card('ÇOĞUNLUKLA YALNIZ',640,110,44,t,W(44,'yalnız'),{until:W(44,'eş')});if(t>W(44,'eş'))g+=heart(640,330,1.6,t,W(44,'eş')+.3)+card('EŞ BULMA ZAMANI',640,110,44,t,W(44,'eş'))}
 else if(t<ST[46]){g+=seabed(t);const sp=ph(t,W(45,'Sonra'),E(45));g+=octo(lerp(400,200,sp),540,.8,t);g+=octo(lerp(880,1100,sp),540,.85,t,{col:'#d9694f',flip:1,hl:sp<.1?6:-1,reach:[[6,1.35*(1-sp)+.4*sp,lerp(330,150,sp),.05]]});
  g+=card('ÖZEL BİR KOL',640,110,46,t,W(45,'özel'),{until:W(45,'Sonra')});if(t>W(45,'Sonra'))g+=card('AYRI YOLLARA',640,110,46,t,W(45,'ayrı'))}
 else{const p=ph(t,ST[46]+.3,E(46));g+=cave(t,{inner:octo(lerp(1150,800,p),560,.9,t,{pose:'walk'})});g+=card('SAKİN BİR MAĞARA',640,250,44,t,W(46,'sakin'),{until:W(46,'Tıpkı')});if(t>W(46,'Tıpkı'))g+=card('TIPKI ANNEN GİBİ',640,660,44,t,W(46,'Tıpkı'),{bg:'#ffd34d'})}
 return g}
function sMother(t){let g='';
 if(t<ST[48]){g+=cave(t,{inner:festoons(t,{n:Math.floor(lerp(0,40,ph(t,ST[47]+.2,W(47,'asıyorsun')+1)))})+octo(800,560,.95,t,{reach:[[5,-2.5,230,.2],[6,-2.8,250,-.1]],look:[-5,-3]})});g+=card('YÜZ BİNLERCE YUMURTA',640,660,42,t,W(47,'Yüz binlerce'),{until:W(47,'temizliyor')});if(t>W(47,'temizliyor'))g+=card('TEMİZLE VE SU ÜFLE',640,660,42,t,W(47,'temizliyor'))}
 else if(t<ST[49]){const pa=ph(t,ST[48],E(48));g+=cave(t,{inner:festoons(t,{eyes:t>W(48,'Haftalar')+1})+octo(820,570,lerp(.95,.85,pa),t,{col:lc(OC,'#f3d2c6',pa),reach:[[5,-2.5,220,.2]],wav:.2})});g+=clock(1100,280,.9,t,W(48,'Haftalar'));g+=card('HAFTALAR GEÇİYOR',640,660,44,t,W(48,'Haftalar'))}
 else if(t<ST[50]){g+=cave(t,{inner:festoons(t,{empty:t>W(49,'çıkıyor')})+octo(820,570,.85,t,{col:'#f3d2c6',wav:.15})});if(t>W(49,'çıkıyor'))for(let i=0;i<10;i++){const q=cl((t-W(49,'çıkıyor')-i*.12)/2.6);if(q<=0)continue;g+=octo(lerp(220+i*45,900+i*30,q),lerp(330,-60,q),.14,t,{baby:1,ph:i})}
  g+=card('YAVRULARIN ÇIKIYOR!',640,660,44,t,W(49,'yavruların'),{until:W(49,'Tıpkı')});if(t>W(49,'Tıpkı'))g+=card('TIPKI SENİN GİBİ!',640,660,46,t,W(49,'Tıpkı'),{bg:'#ffd34d'})}
 else if(t<ST[51]){g+=under(t,'#3b7fb8',.3);g+=octo(640,560,.9,t,{col:'#f3d2c6',sleep:1,still:1,wav:.1,op:lerp(1,.75,ph(t,ST[50],E(50)))});for(let i=0;i<6;i++)g+=spark(320+i*130,180+(i%2)*60,.8,t,ST[50]+.3+i*.3);
  g+=card('HAYAT BÖYLE DÖNER',640,110,44,t,ST[50]+.3,{until:W(50,'Bir ahtapot')});if(t>W(50,'Bir ahtapot'))g+=card('1-2 YIL',640,110,52,t,W(50,'bir iki yıl'),{bg:'#ffd34d'})}
 else{g+=under(t,'#5ab7e6');for(let i=0;i<8;i++){const y=((650-(t-ST[51])*50-i*95)%800+800)%800-40;g+=octo(110+i*150,y,.28,t,{baby:1,ph:i})}g+=card('KISA AMA KOCAMAN BİR HAYAT!',640,110,42,t,W(51,'Kısa'),{bg:'#ffd34d'})}
 return g}
const REC=[[sBody,()=>E(17)-.3,52,'Üç kalbin'],[sBody,()=>E(18)-.3,52,'mavi kanın'],[sArms,()=>E(20)-.3,52,'tat alan'],[sArms,()=>E(21)-.3,52,'kendi kendine'],[sCamo,()=>E(29)-.3,53,'Renk'],[sEnemy,()=>E(34)-.3,53,'mürekkep'],[sEnemy,()=>E(35)-.5,53,'roket'],[sSmart,()=>E(39)-.3,53,'bulmaca']];
function sRecap(t){let g=bgFlat('#ffe9dc','#ffd9c6',t);const sc=t<ST[53]-.3?52:53;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const n=arr.length,gap=n>2?300:410,ww=gap-30,hh=ww*9/16,x=(1280-n*gap)/2+i*gap+15,y=270;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[52]);g+=octo(640,700,.45,t);return g}
function sDanger(t){let g='';
 if(t<ST[55]){g+=seabed(t);g+=octo(640,560,.8,t,{look:[0,-6]});const np=ph(t,W(54,'Aşırı'),W(54,'Aşırı')+1.5);g+=net(320,lerp(-420,40,np),640,380);
  if(t>W(54,'kirlilik'))g+=bottle(220,600,1,70)+can(1060,620,1,20)+bag(1000,300,.9,t);g+=card('AŞIRI AVLANMA',640,110,44,t,W(54,'Aşırı'),{until:W(54,'kirlilik'),bg:'#ffb3b3'});if(t>W(54,'kirlilik'))g+=card('KİRLİLİK',640,110,48,t,W(54,'kirlilik'),{bg:'#ffb3b3'})}
 else if(t<ST[56]){g+=seabed(t);g+=`<g transform="translate(640,560) rotate(80)"><rect x="-70" y="-180" width="140" height="300" rx="40" fill="#9fe0c9" fill-opacity=".6" stroke="${K}" stroke-width="6"/><rect x="-30" y="-230" width="60" height="56" rx="8" fill="#3a7bd5" stroke="${K}" stroke-width="5"/></g>`;
  g+=octo(700,570,.42,t,{nosmile:1,look:[-5,0]});g+=can(1050,630,1.2,30);if(t>W(55,'Ama'))g+=xmark(640,560,1.4,t,W(55,'güvenli'));g+=card('ÇÖPTEN EV',640,110,48,t,W(55,'şişelerin'),{until:W(55,'Ama')});if(t>W(55,'Ama'))g+=card('ÇÖP GÜVENLİ BİR EV DEĞİL',640,110,42,t,W(55,'çöp'),{bg:'#ffb3b3'})}
 else if(t<ST[57]){g+=beach(t);g+=bin(300,620,1.2);g+=bag(640,560,1,t)+xmark(640,560,1,t,W(56,'plastik'));const tp=pop(t,W(56,'plastik')+.4);if(tp>0)g+=`<g transform="translate(980,620) scale(${tp})">${tote(0,0,1.2)}</g>`;
  g+=card('ÇÖPÜNÜ GERİ GÖTÜR',640,110,44,t,W(56,'çöpünü'),{until:W(56,'plastik')});if(t>W(56,'plastik'))g+=card('PLASTİĞİ AZALT',640,110,46,t,W(56,'plastik'),{bg:'#bff0d8'})}
 else if(t<ST[58]){g+=beach(t);g+=rock(380,640,1.4,'#7d7f8a')+rock(760,650,1.2,'#8d8f99');g+=`<ellipse cx="570" cy="620" rx="150" ry="44" fill="#3fa3d9" stroke="${K}" stroke-width="5"/>`+octo(570,640,.3,t);g+=person(1090,700,1.3,'#5f7d3a');
  g+=xmark(830,470,.9,t,W(57,'dokunma'));g+=card('DOKUNMA',640,110,48,t,W(57,'dokunma'),{until:W(57,'uzaktan'),bg:'#ffb3b3'});if(t>W(57,'uzaktan'))g+=card('UZAKTAN SESSİZCE İZLE',640,110,44,t,W(57,'uzaktan'))}
 else{g+=seabed(t);g+=octo(640,540,1,t,{col:camoCol(t,.5)});g+=heart(330,250,1.3,t,W(58,'temiz'))+heart(950,250,1.3,t,W(58,'rahatça'));g+=card('TEMİZ DENİZ, MUTLU AHTAPOT',640,110,42,t,W(58,'temiz'))}
 return g}
function sFinal(t){const C=[[ST[59],640,380,1],[E(59),640,360,1.08],[TOT,640,350,1.12]];
 const col=t<W(59,'Kumun')?OC:(t<W(59,'kayanın')?lc(OC,'#e8cc8a',ph(t,W(59,'Kumun'),W(59,'Kumun')+.5)):lc('#e8cc8a','#8d8f99',ph(t,W(59,'kayanın'),W(59,'kayanın')+.5)));
 let g=cam(C,t,`<rect x="-600" y="-600" width="2480" height="1920" fill="#2b86b8"/>`+seabed(t)+octo(640,520,1.1,t,{col,pat:t>W(59,'Kumun')&&t<W(59,'kayanın')?'sand':undefined,bumps:t>W(59,'kayanın')}));
 if(t<ST[60]){g+=card('8 KOL',300,110,40,t,W(59,'Sekiz'))+card('3 KALP',640,110,40,t,W(59,'üç kalp'))+card('KOCAMAN MERAK',990,110,40,t,W(59,'merak'))}
 g+=card('SEN BİR AHTAPOTSUN!',640,110,50,t,W(60,'Çünkü'),{bg:'#ffd34d'});return g}

// ================= kurgu =================
const SH=[[0,sIntro],[B(2),sEggs,'fade'],[B(6),sPlankton,'iris'],[B(13),sHome,'fade'],[B(15),sBody,'push'],[B(19),sArms,'fade'],[B(23),sHunt,'fade'],[B(27),sCamo,'iris'],
 [B(33),sEnemy,'push'],[B(38),sSmart,'fade'],[B(43),sMate,'fade'],[B(47),sMother,'fade'],[B(52),sRecap,'iris'],[B(54),sDanger,'fade'],[B(59),sFinal,'fade']];
