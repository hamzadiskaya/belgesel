// ===== Orangutan ve Borneo/Sumatra yağmur ormanı =====
const DEFS6=`<defs>
<linearGradient id="gOrFur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9662a"/><stop offset="1" stop-color="#a8431c"/></linearGradient>
<linearGradient id="gJungle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8b0"/><stop offset=".6" stop-color="#4f9a6a"/><stop offset="1" stop-color="#2f6b4a"/></linearGradient>
<linearGradient id="gNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1a2e"/><stop offset="1" stop-color="#1f3a3a"/></linearGradient>
<radialGradient id="gMist" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff" stop-opacity=".5"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
</defs>`;
function furStrokes(cx,cy,rx,ry,n,seed,c='#8a3414'){let s='';for(let i=0;i<n;i++){const a=rnd(seed+i)*Math.PI*2,r=Math.sqrt(rnd(seed+i+50));const x=cx+Math.cos(a)*rx*r,y=cy+Math.sin(a)*ry*r;s+=`<path d="M${x.toFixed(0)},${y.toFixed(0)} q${(rnd(i+seed+9)*10-5).toFixed(0)},14 ${(rnd(i+seed+19)*12-6).toFixed(0)},26" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`;}return s;}
// orangutan: origin = kalça merkezi. pose: 'sit' | 'hang' | 'hang2' | 'walk'
function orang(x,y,s,o={}){
  const t=o.t||0,pose=o.pose||'sit',flip=o.flip?-1:1,baby=o.baby,male=o.male,sw=Math.sin(t*1.6)*(pose.startsWith('hang')?5:1.5);
  const F='url(#gOrFur)',face=baby?'#e8b48a':'#8a6a55',faceL=baby?'#f6d0ae':'#a8866e';
  let g=`<g transform="translate(${x},${y}) rotate(${sw.toFixed(1)}) scale(${s*flip},${s})">`;
  const arm=(sx,sy,ex,ey,hx,hy,w=34)=>`<path d="M${sx},${sy} Q${(sx+ex)/2+(sx<0?-30:30)},${(sy+ey)/2} ${ex},${ey}" stroke="${K}" stroke-width="${w+10}" stroke-linecap="round" fill="none"/><path d="M${sx},${sy} Q${(sx+ex)/2+(sx<0?-30:30)},${(sy+ey)/2} ${ex},${ey}" stroke="#c4521f" stroke-width="${w}" stroke-linecap="round" fill="none"/><ellipse cx="${hx}" cy="${hy}" rx="22" ry="18" fill="${face}" stroke="${K}" stroke-width="5"/>`;
  // bacaklar
  if(pose==='sit')g+=arm(-50,10,-110,60,-120,70,40)+arm(50,10,110,60,120,70,40);
  else g+=arm(-40,20,-60,140,-62,160,36)+arm(40,20,70,130,74,150,36);
  // kollar (arkada olanlar önce)
  if(pose==='hang')g+=arm(-70,-200,-150,-470,-150,-490)+arm(70,-200,130,-60,135,-40);
  else if(pose==='hang2')g+=arm(-70,-200,-160,-470,-160,-490)+arm(70,-200,160,-470,160,-490);
  else if(pose==='walk')g+=arm(-70,-200,-180,-60,-185,-40)+arm(70,-200,200,-80,205,-60);
  else g+=arm(-70,-200,-110,-20,-112,0)+arm(70,-200,110,-20,112,0);
  // gövde
  g+=`<ellipse cx="0" cy="-120" rx="105" ry="140" fill="${F}" stroke="${K}" stroke-width="${SW}"/>`+furStrokes(0,-120,90,120,26,7);
  g+=`<ellipse cx="0" cy="-90" rx="55" ry="70" fill="#c4521f" opacity=".7"/>`;
  // baş
  const hy=-280;
  if(male&&!baby)g+=`<ellipse cx="0" cy="${hy+10}" rx="140" ry="100" fill="#7a5a48" stroke="${K}" stroke-width="${SW}"/><ellipse cx="0" cy="${hy+90}" rx="70" ry="40" fill="#b5602c" stroke="${K}" stroke-width="5"/>`;
  g+=`<ellipse cx="0" cy="${hy}" rx="${baby?80:76}" ry="${baby?74:80}" fill="${F}" stroke="${K}" stroke-width="${SW}"/>`+(baby?'':`<path d="M-60,${hy-60} q-20,-30 0,-50 M0,${hy-78} q0,-30 14,-40 M50,${hy-60} q16,-30 0,-48" stroke="#c4521f" stroke-width="14" stroke-linecap="round" fill="none"/>`);
  g+=`<path d="M-52,${hy-10} C-60,${hy-50} 60,${hy-50} 52,${hy-10} C62,${hy+30} 40,${hy+62} 0,${hy+64} C-40,${hy+62} -62,${hy+30} -52,${hy-10}Z" fill="${face}" stroke="${K}" stroke-width="5"/>`;
  g+=`<ellipse cx="0" cy="${hy+34}" rx="34" ry="22" fill="${faceL}"/>`;
  const lk=o.look||[0,0],eb=baby?14:10;
  g+=`<circle cx="-22" cy="${hy-8}" r="${eb}" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="22" cy="${hy-8}" r="${eb}" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${-22+lk[0]*4}" cy="${hy-8+lk[1]*4}" r="${eb*0.62}" fill="#3a2010"/><circle cx="${22+lk[0]*4}" cy="${hy-8+lk[1]*4}" r="${eb*0.62}" fill="#3a2010"/><circle cx="${-25+lk[0]*4}" cy="${hy-12}" r="3" fill="#fff"/><circle cx="${19+lk[0]*4}" cy="${hy-12}" r="3" fill="#fff"/>`;
  g+=`<path d="M-8,${hy+18} q8,6 16,0" stroke="${K}" stroke-width="4" fill="none"/>`;
  const m=o.mouth||0;g+=m>0.1?`<ellipse cx="0" cy="${hy+44}" rx="${16+m*8}" ry="${6+m*16}" fill="#4a1a12" stroke="${K}" stroke-width="4"/>`:`<path d="M-20,${hy+42} q20,${o.sad?-6:12} 40,0" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if(o.carry)g+=`<g transform="translate(0,-90) scale(.42)">${orang(0,80,1,{t:t+2,baby:1,pose:'sit',look:o.carryLook||[0.4,0.2]})}</g>`;
  if(o.hold)g+=`<g transform="translate(115,-10)">${o.hold}</g>`;
  return g+`</g>`;}
function liana(x1,y1,x2,y2,t){const mx=(x1+x2)/2,my=Math.max(y1,y2)+80+Math.sin(t)*10;return `<path d="M${x1},${y1} Q${mx},${my} ${x2},${y2}" stroke="#5a3a1e" stroke-width="12" fill="none"/>`;}
function canopyL(t,o={}){const night=o.night;let s=`<rect width="${VW}" height="${VH}" fill="url(#${night?'gNight':'gJungle'})"/>`;
  for(let i=0;i<9;i++){const x=rnd(i+300)*VW,r=160+rnd(i+301)*160;s+=`<circle cx="${x}" cy="${120+rnd(i+302)*200}" r="${r}" fill="${night?'#16302a':'#3f8a5a'}" opacity=".8"/>`;}
  // gövdeler
  [[180,0.9],[620,1.2],[1100,1],[1560,1.3],[1850,0.8]].forEach(([x,w])=>{s+=`<path d="M${x-40*w},${VH} L${x-28*w},0 L${x+28*w},0 L${x+40*w},${VH}Z" fill="${night?'#2a1e14':'#6b4a2a'}" stroke="${K}" stroke-width="5"/>`;});
  // ana dal
  if(o.branch!==0)s+=`<path d="M-40,${o.by||640} C500,${(o.by||640)-60} 1300,${(o.by||640)+40} 1980,${(o.by||640)-30}" stroke="${night?'#2a1e14':'#7a5230'}" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M-40,${o.by||640} C500,${(o.by||640)-60} 1300,${(o.by||640)+40} 1980,${(o.by||640)-30}" stroke="${K}" stroke-width="54" fill="none" opacity=".25"/>`;
  s+=liana(300,0,700,0,t)+liana(1200,0,1650,0,t+1);
  // ön yapraklar
  for(let i=0;i<14;i++){const x=rnd(i+400)*VW,y=rnd(i+401)<0.5?rnd(i+402)*200:VH-rnd(i+403)*160;s+=`<ellipse cx="${x}" cy="${y}" rx="${80+rnd(i)*60}" ry="${36+rnd(i+1)*20}" fill="${night?'#1f4a3a':['#5fae6a','#4f9a5a','#6fbf7a'][i%3]}" stroke="${K}" stroke-width="4" transform="rotate(${rnd(i+5)*60-30} ${x} ${y})"/>`;}
  if(o.mist)for(let i=0;i<6;i++)s+=`<ellipse cx="${(i*380+t*20)%2200-100}" cy="${300+i*60}" rx="320" ry="80" fill="url(#gMist)"/>`;
  if(o.rain)for(let i=0;i<60;i++){const x=rnd(i+700)*VW,y=(rnd(i+701)*VH+t*900)%VH;s+=`<path d="M${x},${y} l-8,30" stroke="#cfe6ff" stroke-width="3" opacity=".6"/>`;}
  return s;}
function nestL(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="230" ry="60" fill="#5f8a3a" stroke="${K}" stroke-width="6"/>`;for(let i=0;i<20;i++){const a=i/20*Math.PI*2;g+=`<ellipse cx="${Math.cos(a)*190}" cy="${Math.sin(a)*44-10}" rx="60" ry="22" fill="${['#6fae4a','#7fbf5a','#5a9a3a'][i%3]}" stroke="${K}" stroke-width="3" transform="rotate(${a*57} ${Math.cos(a)*190} ${Math.sin(a)*44-10})"/>`;}for(let i=0;i<8;i++)g+=`<path d="M${-200+i*55},10 q20,-30 40,0" stroke="#7a5230" stroke-width="8" fill="none"/>`;return g+`</g>`;}
function fig(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-40 C30,-40 40,10 0,40 C-40,10 -30,-40 0,-40Z" fill="#8a3a6a" stroke="${K}" stroke-width="5"/><path d="M0,-40 l0,-14" stroke="#5f8a3a" stroke-width="7"/></g>`;}
function mangosteen(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="38" fill="#5a1a3a" stroke="${K}" stroke-width="5"/><path d="M-20,-32 q20,-20 40,0 l-10,8 q-10,-8 -20,0Z" fill="#5f9e3e" stroke="${K}" stroke-width="4"/></g>`;}
function lychee(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="32" fill="#e04a4a" stroke="${K}" stroke-width="5"/>${Array.from({length:8},(_,i)=>`<circle cx="${Math.cos(i)*18}" cy="${Math.sin(i*1.7)*18}" r="4" fill="#b8302a"/>`).join('')}</g>`;}
function cloudedLeopard(x,y,s,t){const w=Math.sin(t*3)*8;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-160,0 C-180,-60 120,-80 160,-30 L170,10 C100,30 -120,30 -160,0Z" fill="#c9b07a" stroke="${K}" stroke-width="6"/>${Array.from({length:10},(_,i)=>`<ellipse cx="${-120+i*28}" cy="${-20+(i%2)*14}" rx="16" ry="10" fill="none" stroke="#5a4a2a" stroke-width="6"/>`).join('')}<path d="M-160,-10 q-120,${20+w} -200,-20" stroke="#c9b07a" stroke-width="22" fill="none" stroke-linecap="round"/><circle cx="180" cy="-50" r="44" fill="#c9b07a" stroke="${K}" stroke-width="6"/><circle cx="196" cy="-60" r="6" fill="#ffd23f"/><ellipse cx="222" cy="-42" rx="8" ry="6" fill="#222"/>${[-120,-80,90,130].map(px=>`<rect x="${px}" y="0" width="22" height="50" rx="8" fill="#c9b07a" stroke="${K}" stroke-width="5"/>`).join('')}</g>`;}
function palmTree(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-14,0 L-8,-260 L8,-260 L14,0Z" fill="#7a5a3a" stroke="${K}" stroke-width="5"/>${[-150,-110,-70,-30,10,50,90,130].map(a=>`<path d="M0,-260 q${Math.cos(a*Math.PI/180)*90},${Math.sin(a*Math.PI/180)*60-40} ${Math.cos(a*Math.PI/180)*170},${Math.sin(a*Math.PI/180)*120}" stroke="#4f9a3a" stroke-width="16" fill="none" stroke-linecap="round"/>`).join('')}</g>`;}
function fireL(x,y,s,t){let g=`<g transform="translate(${x},${y}) scale(${s})">`;for(let i=0;i<5;i++){const h=120+Math.sin(t*8+i*2)*30;g+=`<path d="M${-100+i*50},0 Q${-120+i*50},${-h*0.6} ${-90+i*50},${-h} Q${-70+i*50},${-h*0.5} ${-60+i*50},0Z" fill="${i%2?'#ff7a2a':'#ffd23f'}" stroke="${K}" stroke-width="4"/>`;}return g+`</g>`;}
function asiaMap(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="260" fill="#7fc8e8" stroke="#fff" stroke-width="10"/><path d="M-200,-120 L-120,-60 L-60,40 L-120,80 L-180,10Z" fill="#7fbf5a" stroke="${K}" stroke-width="6"/><path d="M0,-80 L120,-110 L170,-30 L130,60 L40,80 L-20,20Z" fill="#7fbf5a" stroke="${K}" stroke-width="6"/><circle cx="-130" cy="0" r="${12+Math.sin(t*5)*3}" fill="#ff5b5b" stroke="#fff" stroke-width="4"/><circle cx="70" cy="-10" r="${12+Math.sin(t*5+1)*3}" fill="#ff5b5b" stroke="#fff" stroke-width="4"/><text x="-130" y="120" text-anchor="middle" font-size="36" font-family="B" font-weight="800" fill="#fff" stroke="${K}" stroke-width="5" paint-order="stroke">SUMATRA</text><text x="80" y="140" text-anchor="middle" font-size="36" font-family="B" font-weight="800" fill="#fff" stroke="${K}" stroke-width="5" paint-order="stroke">BORNEO</text></g>`;}
