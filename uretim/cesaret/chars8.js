// ===== Tavşan, koloni, çayır =====
function rabbit(x,y,s,o={}){const t=o.t||0,flip=o.flip?-1:1,hop=o.hop?Math.abs(Math.sin(t*6))*60:0,hare=o.hare,baby=o.baby;
  const C=hare?'#b9874e':'#9a8468',D=hare?'#8a5f32':'#7a6650',L=hare?'#e8d2b0':'#e9dfcf';const earL=hare?230:170;
  let g=`<g transform="translate(${x},${y-hop}) scale(${s*flip},${s})">`;
  if(baby&&!o.fur){return g+`<ellipse cx="0" cy="-40" rx="70" ry="44" fill="#ffc4cf" stroke="${K}" stroke-width="5"/><circle cx="54" cy="-62" r="34" fill="#ffc4cf" stroke="${K}" stroke-width="5"/><path d="M66,-70 q8,-4 14,0" stroke="${K}" stroke-width="4" fill="none"/><path d="M30,-88 q-6,-24 6,-30 M44,-92 q2,-22 14,-24" stroke="#ff9fb3" stroke-width="10" stroke-linecap="round" fill="none"/></g>`;}
  // arka bacak
  const st=o.hop?Math.sin(t*6)*30:0;
  g+=`<ellipse cx="-60" cy="-30" rx="${hare?90:70}" ry="50" fill="${C}" stroke="${K}" stroke-width="${SW}" transform="rotate(${st} -60 -30)"/><path d="M-60,10 L${hare?40:20},14 Q${hare?60:40},20 ${hare?40:20},28 L-80,26Z" fill="${D}" stroke="${K}" stroke-width="5" transform="rotate(${st*0.5} -60 10)"/>`;
  // gövde
  g+=`<ellipse cx="0" cy="-70" rx="${hare?130:110}" ry="${hare?70:75}" fill="${C}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="30" cy="-40" rx="60" ry="30" fill="${L}" opacity=".7"/>`;
  // kuyruk
  g+=`<circle cx="${hare?-125:-108}" cy="-82" r="${hare?18:26}" fill="#fff" stroke="${K}" stroke-width="5"/>`;
  // ön ayak
  const thump=o.thump?Math.max(0,Math.sin(t*10))*20:0;
  g+=`<path d="M60,-40 L${hare?80:70},0 L${hare?100:92},2" stroke="${K}" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M60,-40 L${hare?80:70},0 L${hare?100:92},2" stroke="${C}" stroke-width="20" stroke-linecap="round" fill="none"/>`;
  // baş
  const hx=hare?120:100,hy=hare?-130:-120,ea=o.ears===undefined?0:o.ears;
  [[-12,0.7],[14,1]].forEach(([dx,op],i)=>{const a=(-75+i*14+ea*40+Math.sin(t*2+i)*3)*Math.PI/180;g+=`<g transform="translate(${hx-30+dx},${hy-40}) rotate(${(a*180/Math.PI+90).toFixed(1)})"><ellipse cx="0" cy="${-earL/2}" rx="${hare?24:28}" ry="${earL/2}" fill="${i?C:D}" stroke="${K}" stroke-width="${SW*0.8}"/><ellipse cx="0" cy="${-earL/2}" rx="${hare?12:14}" ry="${earL/2-18}" fill="#f2b8b8" opacity="${i?0.85:0.4}"/>${hare?`<ellipse cx="0" cy="${-earL+20}" rx="18" ry="16" fill="#2a2a2a"/>`:''}</g>`;});
  g+=`<ellipse cx="${hx}" cy="${hy}" rx="62" ry="54" fill="${C}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="${hx+40}" cy="${hy+16}" rx="26" ry="22" fill="${L}"/>`;
  const sniff=Math.sin(t*14)*2;g+=`<ellipse cx="${hx+60+sniff*0.3}" cy="${hy+6}" rx="9" ry="7" fill="#e88a9a" stroke="${K}" stroke-width="3"/>`;
  g+=`<path d="M${hx+58},${hy+14} l40,-8 M${hx+58},${hy+16} l42,4 M${hx+58},${hy+18} l36,14" stroke="#555" stroke-width="2.5"/>`;
  const eyeC=o.sleep?`<path d="M${hx+4},${hy-10} q10,8 20,0" stroke="${K}" stroke-width="5" fill="none"/>`:`<circle cx="${hx+14}" cy="${hy-10}" r="13" fill="#1a120c"/><circle cx="${hx+10}" cy="${hy-15}" r="4.5" fill="#fff"/>`;g+=eyeC;
  if(o.mouth)g+=`<path d="M${hx+50},${hy+24} q-8,${8+o.mouth*6} -16,0" fill="#4a1a1a" stroke="${K}" stroke-width="3"/>`;
  if(o.chew)g+=`<g transform="translate(${hx+62},${hy+28}) rotate(${Math.sin(t*8)*8})"><path d="M0,0 l40,-30 M0,0 l46,-8 M0,0 l40,16" stroke="#5f9e3e" stroke-width="7" stroke-linecap="round"/></g>`;
  if(baby&&o.fur)g=g.replace(/scale\(([-\d.]+),([\d.]+)\)/,'scale($1,$2)');
  return g+`</g>`;}
function fox(x,y,s,t,flip){const w=Math.sin(t*6)*10;return `<g transform="translate(${x},${y}) scale(${s*(flip?-1:1)},${s})"><path d="M-120,-60 Q-260,${-120+w} -280,${-30+w} Q-220,-10 -120,-30Z" fill="#e0742a" stroke="${K}" stroke-width="6"/><path d="M-270,${-50+w} q-14,14 -10,${24}" stroke="#fff" stroke-width="14" stroke-linecap="round"/><ellipse cx="0" cy="-70" rx="130" ry="60" fill="#e0742a" stroke="${K}" stroke-width="6"/>${[-90,-50,50,90].map(px=>`<rect x="${px}" y="-30" width="20" height="60" rx="8" fill="#3a2a1e" stroke="${K}" stroke-width="5"/>`).join('')}<path d="M110,-120 L170,-100 L220,-70 L170,-50 L110,-50Z" fill="#e0742a" stroke="${K}" stroke-width="6"/><path d="M170,-70 L220,-70 L180,-52Z" fill="#fff"/><path d="M110,-118 l10,-50 l30,40Z M140,-112 l20,-44 l20,40Z" fill="#e0742a" stroke="${K}" stroke-width="5"/><circle cx="160" cy="-92" r="6"/><circle cx="220" cy="-72" r="7" fill="#222"/></g>`;}
function lynx(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-80" rx="140" ry="64" fill="#d9b07a" stroke="${K}" stroke-width="6"/>${Array.from({length:14},(_,i)=>`<circle cx="${-110+(i%7)*36}" cy="${-100+Math.floor(i/7)*36}" r="7" fill="#5a3a1e"/>`).join('')}${[-100,-60,60,100].map(px=>`<rect x="${px}" y="-40" width="24" height="70" rx="10" fill="#d9b07a" stroke="${K}" stroke-width="5"/>`).join('')}<circle cx="150" cy="-120" r="56" fill="#d9b07a" stroke="${K}" stroke-width="6"/><path d="M118,-170 l-6,-50 l24,36Z M176,-170 l10,-50 l14,40Z" fill="#d9b07a" stroke="${K}" stroke-width="5"/><path d="M112,-218 l0,-20 M186,-218 l0,-22" stroke="${K}" stroke-width="6"/><path d="M110,-100 q-20,30 -10,50 M190,-100 q20,30 10,50" stroke="#fff" stroke-width="10" fill="none"/><circle cx="135" cy="-128" r="7"/><circle cx="170" cy="-128" r="7"/><path d="M146,-104 l10,0 l-5,8Z" fill="#222"/><path d="M-140,-80 q-40,-10 -50,10" stroke="#d9b07a" stroke-width="20" stroke-linecap="round" fill="none"/></g>`;}
function meadowL(t,o={}){let s=`<rect width="${VW}" height="${VH}" fill="url(#gSkyMx)"/>`;if(o.dusk)s=`<rect width="${VW}" height="${VH}" fill="url(#gDusk)"/>`;
  s+=`<path d="M0,600 Q500,540 1000,590 T1920,570 L1920,${VH} L0,${VH}Z" fill="#9fcf6a"/><path d="M0,700 Q700,650 1920,720 L1920,${VH} L0,${VH}Z" fill="#8fbf5a"/>`;
  for(let i=0;i<5;i++)s+=`<g transform="translate(${150+i*420},${600-rnd(i)*30})"><ellipse cx="0" cy="-30" rx="${80+rnd(i)*40}" ry="50" fill="#5f9e3e" stroke="${K}" stroke-width="5"/></g>`;
  for(let i=0;i<50;i++){const x=rnd(i+90)*VW,y=720+rnd(i+91)*340;s+=`<path d="M${x},${y} l-6,-24 m6,24 l0,-30 m0,30 l8,-24" stroke="#5f9e3e" stroke-width="5"/>`;}
  for(let i=0;i<12;i++)s+=`<circle cx="${rnd(i+30)*VW}" cy="${740+rnd(i+31)*300}" r="9" fill="${['#ffd23f','#fff','#ff9fb3'][i%3]}"/>`;
  return s;}
function warrenL(t,o={}){const gy=o.gy||380;let s=`<rect width="${VW}" height="${gy}" fill="url(#gSkyMx)"/><rect y="${gy-20}" width="${VW}" height="40" fill="#8fbf5a"/><rect y="${gy}" width="${VW}" height="${VH-gy}" fill="#8a6a44"/>`;
  for(let i=0;i<40;i++)s+=`<ellipse cx="${rnd(i+200)*VW}" cy="${gy+40+rnd(i+201)*(VH-gy-40)}" rx="${10+rnd(i)*16}" ry="${6+rnd(i)*8}" fill="#7a5a38"/>`;
  const tun='M100,'+gy+' C200,'+(gy+150)+' 400,'+(gy+200)+' 700,'+(gy+260)+' S1200,'+(gy+300)+' 1500,'+(gy+220)+' S1800,'+(gy+80)+' 1820,'+gy+' M700,'+(gy+260)+' C750,'+(gy+380)+' 600,'+(gy+460)+' 520,'+(gy+520)+' M1100,'+(gy+290)+' C1150,'+(gy+420)+' 1300,'+(gy+480)+' 1400,'+(gy+540)+' M960,'+(gy+280)+' L960,'+gy;
  s+=`<path d="${tun}" stroke="#4a3220" stroke-width="80" fill="none" stroke-linecap="round"/><path d="${tun}" stroke="#5a3e28" stroke-width="64" fill="none" stroke-linecap="round"/>`;
  [[520,gy+530,110,60],[1400,gy+550,120,60],[960,gy+300,90,46]].forEach(([x,y,rx,ry])=>s+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#5a3e28" stroke="#4a3220" stroke-width="12"/>`);
  return s;}
function pellets(x,y,s,soft){let g=`<g transform="translate(${x},${y}) scale(${s})">`;for(let i=0;i<6;i++)g+=`<circle cx="${(i%3)*30}" cy="${Math.floor(i/3)*28}" r="13" fill="${soft?'#6a8a3a':'#5a3a22'}" stroke="${K}" stroke-width="3"/>`;return g+`</g>`;}
function carrot(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-14,-60 L14,-60 L0,60Z" fill="#ff8a2a" stroke="${K}" stroke-width="5"/><path d="M0,-60 l-16,-30 M0,-60 l0,-34 M0,-60 l16,-30" stroke="#5f9e3e" stroke-width="8" stroke-linecap="round"/></g>`;}
