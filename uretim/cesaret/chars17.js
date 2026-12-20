// ===== Yusufçuk, Köstebek, Kunduz =====
// Yusufçuk: o.t, o.flip, o.col, o.perch (kanatlar açık sabit), o.hover
function dragonfly(x,y,s,o={}){const t=o.t||0,fl=o.flip?-1:1,C=o.col||'#2a9ad8',f=o.perch?0:Math.sin(t*50)*22,f2=o.perch?0:Math.sin(t*50+1.6)*22;
  let g=`<g transform="translate(${x},${y}) rotate(${o.rot||0}) scale(${s*fl},${s})">`;
  const wing=(cx,ang,len)=>`<ellipse cx="${cx}" cy="${-len/2}" rx="22" ry="${len/2}" fill="#e8f6ff" opacity=".65" stroke="#7ab" stroke-width="3" transform="rotate(${ang} ${cx} 0)"/>`;
  g+=wing(10,-70+f,200)+wing(-30,-110+f2,190)+wing(10,70-f,200).replace(/cy="-/,'cy="')+wing(-30,110-f2,190).replace(/cy="-/,'cy="');
  g+=`<path d="M-40,0 L-330,0" stroke="${C}" stroke-width="22" stroke-linecap="round"/>`;for(let i=0;i<6;i++)g+=`<path d="M${-80-i*45},-11 l0,22" stroke="#123" stroke-width="5"/>`;
  g+=`<ellipse cx="0" cy="0" rx="60" ry="34" fill="${C}" stroke="${K}" stroke-width="${SW}"/><circle cx="72" cy="-14" r="30" fill="#5ad0a0" stroke="${K}" stroke-width="6"/><circle cx="72" cy="16" r="30" fill="#5ad0a0" stroke="${K}" stroke-width="6"/><circle cx="82" cy="-20" r="9" fill="#fff"/><circle cx="82" cy="10" r="9" fill="#fff"/>`;
  for(let i=0;i<3;i++)g+=`<path d="M${-20+i*22},28 l${-10+i*6},40" stroke="${K}" stroke-width="5"/>`;return g+'</g>';}
// Nimf: o.mask 0..1 maske uzanması, o.jet su fışkırtma
function nymph(x,y,s,o={}){const t=o.t||0,fl=o.flip?-1:1,m=o.mask||0,w=Math.sin(t*4)*4;
  let g=`<g transform="translate(${x},${y}) scale(${s*fl},${s})">`;
  if(o.jet)for(let i=0;i<6;i++){const u=((t*3+i/6)%1);g+=`<circle cx="${-190-u*160}" cy="${Math.sin(i)*20}" r="${10+u*10}" fill="#dff4ff" opacity="${1-u}"/>`;}
  for(let i=0;i<3;i++)g+=`<path d="M${-40+i*40},20 q${-20+w},40 ${-50},70" stroke="${K}" stroke-width="7" fill="none"/>`;
  g+=`<path d="M-180,0 Q-120,-50 -20,-40 Q60,-40 70,0 Q60,40 -20,40 Q-120,50 -180,0Z" fill="#7a8a4a" stroke="${K}" stroke-width="${SW}"/>`;for(let i=0;i<4;i++)g+=`<path d="M${-150+i*35},-30 q8,30 0,60" stroke="#5a6a3a" stroke-width="5" fill="none"/>`;
  g+=`<path d="M-60,-38 l40,-24 l20,24" fill="#6a7a3a" stroke="${K}" stroke-width="5"/><circle cx="60" cy="-26" r="22" fill="#9aaa5a" stroke="${K}" stroke-width="5"/><circle cx="66" cy="-28" r="7" fill="${K}"/>`;
  g+=`<path d="M80,10 L${80+m*90},${10+(1-m)*10} L${80+m*90+30},${-6}" stroke="#5a6a3a" stroke-width="12" fill="none" stroke-linecap="round"/>`;if(m>0.5)g+=`<path d="M${80+m*90+26},-14 l14,-12 M${80+m*90+26},2 l14,12" stroke="${K}" stroke-width="6"/>`;
  return g+'</g>';}
// Gölet: o.under (su altı kesiti), o.dusk, o.night
function pondL(t,o={}){const sky=o.night?'#1b2640':o.dusk?'#ffc89a':'#cfeaff';let s=`<rect width="${VW}" height="${VH}" fill="${sky}"/>`;
  if(!o.night)s+=`<circle cx="1650" cy="160" r="80" fill="#ffd23f" opacity=".9"/>`;
  const wl=o.under?260:620;s+=`<path d="M0,${wl-60} Q960,${wl-110} 1920,${wl-60} L1920,${wl+10} L0,${wl+10}Z" fill="#7ab05a"/>`;
  s+=`<rect y="${wl}" width="${VW}" height="${VH}" fill="${o.under?'#2a7a9a':'#3a8ab0'}"/>`;
  if(o.under){for(let i=0;i<14;i++)s+=`<path d="M${80+i*140},${VH} q${Math.sin(t+i)*30},-200 ${10},-${260+rnd(i)*200}" stroke="#3a8a4a" stroke-width="12" fill="none"/>`;s+=`<rect y="${VH-80}" width="${VW}" height="80" fill="#5a4a32"/>`;for(let i=0;i<10;i++){const u=((t*0.2+i/10)%1);s+=`<circle cx="${rnd(i)*VW}" cy="${VH-u*(VH-wl)}" r="6" fill="#dff4ff" opacity=".6"/>`;}}
  else{for(let i=0;i<8;i++)s+=`<path d="M${((i*260+t*40)%2100)-80},${wl+40+(i%3)*90} q40,-12 80,0" stroke="#dff4ff" stroke-width="5" fill="none" opacity=".6"/>`;}
  for(let i=0;i<18;i++){const x=(i<9?40+i*45:1500+(i-9)*45);s+=`<path d="M${x},${wl+40} q${Math.sin(t*1.2+i)*12},-200 ${6},-${280+rnd(i)*120}" stroke="#4a8a3a" stroke-width="10" fill="none"/>`;if(i%3==0)s+=`<ellipse cx="${x+6}" cy="${wl-240-rnd(i)*100}" rx="12" ry="34" fill="#8a5a2a"/>`;}
  return s;}
function lilypad(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 L110,-22 A115,48 0 1 0 110,22Z" fill="#5aa04a" stroke="${K}" stroke-width="5"/></g>`;}
function mosquito(x,y,s,t){return fly(x,y,s*0.6,t);}
// Köstebek: o.dig (ön ayak kürek hareketi), o.baby (pembe tüysüz), o.walk, o.flip
function mole(x,y,s,o={}){const t=o.t||0,fl=o.flip?-1:1,b=o.baby,d=o.dig?Math.sin(t*12)*30:0,w=o.walk?Math.sin(t*10)*10:0;const C=b?'#f0b0b0':'#3a3a42';
  let g=`<g transform="translate(${x},${y}) scale(${s*fl},${s})">`;
  g+=`<path d="M-150,10 q-30,-10 -40,6" stroke="${b?'#e09090':'#5a5a62'}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  g+=`<path d="M-70,50 l${-10+w},30 M20,52 l${10-w},28" stroke="#f0a0a0" stroke-width="12" stroke-linecap="round"/>`;
  g+=`<ellipse cx="-20" cy="0" rx="${b?110:140}" ry="${b?60:72}" fill="${C}" stroke="${K}" stroke-width="${SW}"/>`;
  if(!b)for(let i=0;i<6;i++)g+=`<path d="M${-120+i*36},-40 q10,-8 20,0" stroke="#55555f" stroke-width="4" fill="none"/>`;
  g+=`<path d="M100,-20 Q170,-10 200,10 Q170,24 100,24Z" fill="${C}" stroke="${K}" stroke-width="6"/><ellipse cx="205" cy="12" rx="16" ry="12" fill="#f08aa0" stroke="${K}" stroke-width="4"/>`;
  g+=`<circle cx="130" cy="-6" r="${b?3:4}" fill="#111"/>`;for(let i=0;i<4;i++)g+=`<path d="M190,${4+i*4} l28,${-6+i*4}" stroke="#ddd" stroke-width="2"/>`;
  g+=`<g transform="translate(70,40) rotate(${d})"><ellipse rx="34" ry="44" fill="#f2b0b0" stroke="${K}" stroke-width="5"/>${[0,1,2,3,4].map(i=>`<path d="M${-24+i*12},36 l0,16" stroke="#eee" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`;
  return g+'</g>';}
function moleHill(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-120,0 Q-60,-90 0,-96 Q60,-90 120,0Z" fill="#6a4a2a" stroke="${K}" stroke-width="5"/>${[0,1,2,3].map(i=>`<circle cx="${-60+i*40}" cy="${-30-(i%2)*30}" r="8" fill="#4a3018"/>`).join('')}</g>`;}
// Yeraltı: o.gy zemin çizgisi, o.night
function tunnelL(t,o={}){const gy=o.gy||300;let s=`<rect width="${VW}" height="${gy}" fill="${o.night?'#1b2640':'#cfeaff'}"/><rect y="${gy-20}" width="${VW}" height="40" fill="#7ab05a"/><rect y="${gy}" width="${VW}" height="${VH}" fill="#7a5432"/>`;
  for(let i=0;i<70;i++)s+=`<circle cx="${rnd(i)*VW}" cy="${gy+30+rnd(i+1)*(VH-gy)}" r="${3+rnd(i+2)*7}" fill="#5a3a20"/>`;
  s+=`<path d="M-50,${gy+380} Q400,${gy+300} 800,${gy+420} T1500,${gy+360} T2000,${gy+420}" stroke="#3a2414" stroke-width="150" fill="none" stroke-linecap="round"/>`;
  s+=`<path d="M800,${gy+420} Q760,${gy+200} 820,${gy}" stroke="#3a2414" stroke-width="110" fill="none"/>`;
  if(o.grass!==0)for(let i=0;i<40;i++)s+=`<path d="M${rnd(i)*VW},${gy-10} l${Math.sin(t+i)*6},-40" stroke="#4a8a3a" stroke-width="5"/>`;return s;}
// Kunduz: o.swim, o.baby, o.chew, o.slap (kuyruk), o.walk, o.flip
function beaver(x,y,s,o={}){const t=o.t||0,fl=o.flip?-1:1,b=o.baby,sw=o.swim,ch=o.chew?Math.sin(t*20)*4:0,sl=o.slap?Math.sin(t*6)*40:0,w=o.walk?Math.sin(t*8)*10:0;const C=b?'#a8784a':'#8a5a32';
  let g=`<g transform="translate(${x},${y}) scale(${s*fl},${s})">`;
  g+=`<g transform="rotate(${sl} -150 10)"><ellipse cx="-240" cy="${sw?0:30}" rx="100" ry="36" fill="#4a3a32" stroke="${K}" stroke-width="6"/>${[0,1,2].map(i=>`<path d="M${-300+i*40},${sw?-20:10} l20,40" stroke="#2a2a2a" stroke-width="3"/>`).join('')}</g>`;
  if(!sw)g+=`<ellipse cx="${-60+w}" cy="70" rx="34" ry="18" fill="#3a2a22"/><ellipse cx="${60-w}" cy="70" rx="30" ry="16" fill="#3a2a22"/>`;
  g+=`<ellipse cx="-20" cy="0" rx="${b?110:150}" ry="${b?80:95}" fill="${C}" stroke="${K}" stroke-width="${SW}"/>`;
  g+=`<circle cx="120" cy="-40" r="${b?62:70}" fill="${C}" stroke="${K}" stroke-width="${SW}"/><circle cx="90" cy="-100" r="16" fill="${C}" stroke="${K}" stroke-width="5"/>`;
  g+=`<ellipse cx="180" cy="-20" rx="36" ry="28" fill="#b88a5a" stroke="${K}" stroke-width="5"/><ellipse cx="208" cy="-34" rx="12" ry="9" fill="#222"/><circle cx="140" cy="-58" r="10" fill="#111"/><circle cx="143" cy="-61" r="3" fill="#fff"/>`;
  g+=`<rect x="174" y="${2+ch}" width="22" height="26" rx="4" fill="#f08a2a" stroke="${K}" stroke-width="4"/><path d="M185,${2+ch} l0,26" stroke="${K}" stroke-width="2"/>`;
  if(o.chew)g+=`<g transform="translate(200,30)"><rect x="-10" y="-120" width="34" height="240" rx="10" fill="#b8885a" stroke="${K}" stroke-width="5"/></g>`;
  if(sw)g+=`<path d="M-200,40 Q0,70 220,30" stroke="#dff4ff" stroke-width="6" fill="none" opacity=".7"/>`;
  return g+'</g>';}
function lodge(x,y,s,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})">`;if(o.cut){g+=`<path d="M-320,0 Q-280,-300 0,-320 Q280,-300 320,0 L320,260 L-320,260Z" fill="#6a4a2a" stroke="${K}" stroke-width="7"/><path d="M-200,0 Q-180,-180 0,-200 Q180,-180 200,0Z" fill="#3a2414"/><rect x="-220" y="0" width="440" height="30" fill="#c8a870"/><path d="M-60,30 L-120,260 L0,260Z" fill="#2a6a8a"/>`;}
  else{g+=`<path d="M-320,0 Q-280,-300 0,-320 Q280,-300 320,0Z" fill="#7a5a32" stroke="${K}" stroke-width="7"/>`;}
  for(let i=0;i<18;i++){const a=rnd(i)*Math.PI,r=180+rnd(i+1)*120;g+=`<path d="M${Math.cos(a)*r-60},${-Math.sin(a)*r*0.9} l120,${(rnd(i+2)-0.5)*60}" stroke="#4a3018" stroke-width="10" stroke-linecap="round"/>`;}
  return g+'</g>';}
function dam(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-500,0 Q0,-80 500,0 L500,60 L-500,60Z" fill="#6a4a2a" stroke="${K}" stroke-width="6"/>`;for(let i=0;i<24;i++)g+=`<path d="M${-480+i*40},${-30+rnd(i)*50} l${60},${(rnd(i+3)-0.5)*40}" stroke="#4a3018" stroke-width="10" stroke-linecap="round"/>`;return g+'</g>';}
function stump(x,y,s,cut=1){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-40" y="-${120+(1-cut)*500}" width="80" height="${120+(1-cut)*500}" fill="#9a6a3a" stroke="${K}" stroke-width="6"/>${cut<1?`<circle cx="0" cy="-${620-cut*500}" r="${100}" fill="#4a8a3a" stroke="${K}" stroke-width="6"/>`:'<path d="M-40,-120 L0,-160 L40,-120Z" fill="#e8c890" stroke="'+K+'" stroke-width="5"/>'}<path d="M-40,-40 l-10,0 M40,-50 l10,0" stroke="${K}" stroke-width="5"/></g>`;}
