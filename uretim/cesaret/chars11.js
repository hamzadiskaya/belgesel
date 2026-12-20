// ===== Örümcek (çapraz bahçe örümceği), ağ, bahçe =====
function spider(x,y,s,o={}){const t=o.t||0,w=o.walk?Math.sin(t*14):Math.sin(t*2)*0.15,C=o.col||'#b5762c',D='#7a4a1a',baby=o.baby;
  let g=`<g transform="translate(${x},${y}) rotate(${o.rot||0}) scale(${s*(o.flip?-1:1)},${s})">`;
  const legs=[[-1,-40,-150,-120],[-1,-14,-180,-30],[-1,10,-170,60],[-1,30,-130,150],[1,-40,150,-120],[1,-14,180,-30],[1,10,170,60],[1,30,130,150]];
  legs.forEach(([sd,ly,ex,ey],i)=>{const k=(i%2?1:-1)*w*14;const kx=ex*0.55,ky=ly-60;g+=`<path d="M${sd*20},${ly} Q${kx},${ky+k} ${ex},${ey+k}" stroke="${K}" stroke-width="${baby?16:14}" fill="none" stroke-linecap="round"/><path d="M${sd*20},${ly} Q${kx},${ky+k} ${ex},${ey+k}" stroke="${C}" stroke-width="${baby?8:7}" fill="none" stroke-linecap="round"/>`;});
  // karın
  g+=`<ellipse cx="0" cy="90" rx="${baby?62:80}" ry="${baby?72:96}" fill="${baby?'#ffd23f':C}" stroke="${K}" stroke-width="${SW}"/>`;
  if(!baby&&(o.cross!==0)){const a=o.cross==null?1:o.cross;g+=`<g opacity="${a}" fill="#fff8e0" stroke="${K}" stroke-width="3">${[[0,40],[0,72],[0,104],[0,136],[-32,72],[32,72]].map(([cx,cy])=>`<circle cx="${cx}" cy="${cy}" r="10"/>`).join('')}</g><path d="M-60,150 Q0,190 60,150" stroke="${D}" stroke-width="6" fill="none"/>`;}
  if(baby)g+=`<path d="M-40,70 Q0,40 40,70" stroke="#2a2420" stroke-width="10" fill="none"/>`;
  // baş-göğüs
  g+=`<ellipse cx="0" cy="-20" rx="56" ry="50" fill="${baby?'#4a3a2a':D}" stroke="${K}" stroke-width="${SW}"/>`;
  // gözler (8)
  const eyes=o.eyes8?[[-26,-40,13],[26,-40,13],[-10,-50,9],[10,-50,9],[-38,-24,6],[38,-24,6],[-30,-56,5],[30,-56,5]]:[[-20,-36,14],[20,-36,14]];
  eyes.forEach(([ex,ey,r])=>g+=`<circle cx="${ex}" cy="${ey}" r="${r}" fill="#111"/><circle cx="${ex-r*0.3}" cy="${ey-r*0.35}" r="${r*0.35}" fill="#fff"/>`);
  g+=`<path d="M-14,${o.mouth?-2:0} q14,${o.mouth?14:8} 28,0" stroke="#fff" stroke-width="4" fill="none"/>`;
  g+=`<path d="M-14,4 l-6,14 M14,4 l6,14" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`;
  return g+`</g>`;}
function webL(cx,cy,R,k,o={}){// k: 0..5 aşamalar: 1 köprü,2 Y,3 ışın,4 geçici spiral,5 yapışkan spiral
  const n=o.rays||26;let g=`<g stroke="${o.col||'#ffffff'}" fill="none" opacity="${o.op||0.9}">`;const st=o.sw||3;
  if(k>0)g+=`<path d="M${cx-R*1.4},${cy-R*1.05} L${cx+R*1.4},${cy-R*1.05}" stroke-width="${st+1}"/>`;
  if(k>1){const y=Math.min(1,k-1);g+=`<path d="M${cx-R*0.9},${cy-R*1.05} L${cx},${cy} L${cx+R*0.9},${cy-R*1.05} M${cx},${cy} L${cx},${cy+R*1.1*y}" stroke-width="${st}"/>`;}
  if(k>2){const m=Math.floor(n*Math.min(1,k-2));for(let i=0;i<m;i++){const a=i/n*Math.PI*2;g+=`<path d="M${cx},${cy} L${cx+Math.cos(a)*R},${cy+Math.sin(a)*R}" stroke-width="${st*0.8}"/>`;}}
  if(k>3&&k<5){const turns=6*Math.min(1,k-3);let d='';for(let a=0;a<turns*Math.PI*2;a+=0.2){const r=20+a/(Math.PI*2)*R/7;d+=(d?'L':'M')+(cx+Math.cos(a)*r)+','+(cy+Math.sin(a)*r);}g+=`<path d="${d}" stroke-width="${st*0.7}" opacity=".7"/>`;}
  if(k>4){const L=Math.min(1,k-4);const tot=28;const m=Math.floor(tot*L);for(let j=0;j<m;j++){const r=R*(1-j/tot*0.85);let d='';for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;const rr=r*(0.96+0.04*Math.cos(i));d+=(i?'L':'M')+(cx+Math.cos(a)*rr)+','+(cy+Math.sin(a)*rr);}g+=`<path d="${d}" stroke-width="${st*0.6}"/>`;}
    if(o.dew)for(let i=0;i<60;i++){const a=rnd(i)*Math.PI*2,r=R*(0.2+rnd(i+1)*0.78);g+=`<circle cx="${cx+Math.cos(a)*r}" cy="${cy+Math.sin(a)*r}" r="${3+rnd(i+2)*4}" fill="#cfeeff" stroke="none"/>`;}}
  if(o.torn)g+=`<path d="M${cx+R*0.3},${cy+R*0.2} l${R*0.4},${R*0.3}" stroke="${o.bg||'#2a3a4a'}" stroke-width="40"/>`;
  return g+`</g>`;}
function gardenL(t,o={}){const night=o.night,dawn=o.dawn;let s=`<rect width="${VW}" height="${VH}" fill="${night?'#1b2640':dawn?'#ffd6a8':'#bfe6ff'}"/>`;if(night){for(let i=0;i<40;i++)s+=`<circle cx="${rnd(i)*VW}" cy="${rnd(i+9)*500}" r="${1.5+rnd(i+3)*2}" fill="#fff" opacity="${0.5+0.5*Math.sin(t*2+i)}"/>`;s+=`<circle cx="1650" cy="160" r="70" fill="#fff4c2"/>`;}
  s+=`<path d="M0,820 Q960,760 1920,830 L1920,${VH} L0,${VH}Z" fill="${night?'#2a4a2a':'#7cc456'}"/>`;
  const bush=(x,y,r,c)=>`<g>${[[0,0],[-r*0.7,r*0.3],[r*0.7,r*0.3],[-r*0.3,-r*0.4],[r*0.4,-r*0.35]].map(([dx,dy])=>`<circle cx="${x+dx}" cy="${y+dy}" r="${r*0.62}" fill="${c}"/>`).join('')}</g>`;
  s+=bush(160,820,300,night?'#20402a':'#4f9a3a')+bush(1780,820,300,night?'#20402a':'#4f9a3a');
  if(!o.noFlowers)for(let i=0;i<10;i++){const x=300+i*140,y=880+rnd(i)*120;s+=`<path d="M${x},${y} l0,60" stroke="#3a7a2a" stroke-width="6"/><circle cx="${x}" cy="${y}" r="16" fill="${['#ff7a9a','#ffd23f','#c9a0ff','#fff'][i%4]}" stroke="${K}" stroke-width="3"/>`;}
  if(o.branches)s+=`<path d="M0,180 Q300,150 560,230" stroke="#6a4a2a" stroke-width="26" fill="none"/><path d="M1920,200 Q1600,160 1360,240" stroke="#6a4a2a" stroke-width="26" fill="none"/>`;
  return s;}
function fly(x,y,s,t){const f=Math.sin(t*40)*20;return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="-14" cy="-24" rx="26" ry="14" fill="#dff4ff" opacity=".8" transform="rotate(${-30+f})"/><ellipse cx="14" cy="-24" rx="26" ry="14" fill="#dff4ff" opacity=".8" transform="rotate(${30-f})"/><ellipse rx="28" ry="20" fill="#3a3a44" stroke="${K}" stroke-width="4"/><circle cx="24" cy="-4" r="12" fill="#a02a2a"/></g>`;}
function wasp(x,y,s,t){const f=Math.sin(t*40)*20;return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="-10" cy="-30" rx="34" ry="14" fill="#e8f6ff" opacity=".8" transform="rotate(${-20+f})"/><ellipse rx="50" ry="22" fill="#ffd23f" stroke="${K}" stroke-width="5"/><rect x="-24" y="-22" width="12" height="44" fill="#1d1a16"/><rect x="4" y="-22" width="12" height="44" fill="#1d1a16"/><circle cx="54" cy="-4" r="18" fill="#1d1a16"/></g>`;}
function eggSac(x,y,s,t,o={}){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-130 L0,-90" stroke="#fff" stroke-width="4"/><ellipse rx="90" ry="100" fill="#f2dc9a" stroke="${K}" stroke-width="7"/>`;for(let i=0;i<14;i++){const a=i*0.9;g+=`<path d="M${Math.cos(a)*80},${Math.sin(a)*90} Q0,0 ${Math.cos(a+2)*80},${Math.sin(a+2)*90}" stroke="#e0c070" stroke-width="3" fill="none"/>`;}
  if(o.see)for(let i=0;i<30;i++)g+=`<circle cx="${(rnd(i)-0.5)*130}" cy="${(rnd(i+5)-0.5)*150}" r="9" fill="#ffe680" stroke="#c9a040" stroke-width="2"/>`;return g+`</g>`;}
function insect(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="-70" cy="0" rx="50" ry="36" fill="#6ab04a" stroke="${K}" stroke-width="6"/><ellipse cx="0" cy="0" rx="32" ry="30" fill="#6ab04a" stroke="${K}" stroke-width="6"/><circle cx="50" cy="0" r="28" fill="#6ab04a" stroke="${K}" stroke-width="6"/><path d="M60,-24 q20,-50 50,-60 M44,-26 q0,-50 20,-70" stroke="${K}" stroke-width="5" fill="none"/>${[-20,0,20].map(dx=>`<path d="M${dx},20 l-20,60 M${dx},20 l20,60" stroke="${K}" stroke-width="6"/>`).join('')}</g>`;}
function scorp(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="60" ry="30" fill="#c9883a" stroke="${K}" stroke-width="5"/><path d="M-50,0 Q-130,-20 -120,-90 Q-100,-120 -80,-100" stroke="#c9883a" stroke-width="22" fill="none"/><path d="M50,-10 l50,-30 M50,10 l50,30" stroke="${K}" stroke-width="8"/><circle cx="110" cy="-44" r="16" fill="#c9883a" stroke="${K}" stroke-width="4"/><circle cx="110" cy="44" r="16" fill="#c9883a" stroke="${K}" stroke-width="4"/></g>`;}
function birdS(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="80" ry="60" fill="#5a8fd0" stroke="${K}" stroke-width="6"/><circle cx="70" cy="-50" r="40" fill="#5a8fd0" stroke="${K}" stroke-width="6"/><path d="M106,-54 l34,8 l-34,8Z" fill="#f2b632" stroke="${K}" stroke-width="4"/><circle cx="82" cy="-60" r="7" fill="#111"/><path d="M-20,-20 Q-80,${-70+Math.sin(t*10)*30} -110,-10" fill="#3a6aa0" stroke="${K}" stroke-width="5"/></g>`;}
function rocket(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-200 Q60,-120 60,40 L-60,40 Q-60,-120 0,-200Z" fill="#eee" stroke="${K}" stroke-width="7"/><circle cx="0" cy="-90" r="28" fill="#7ee0ff" stroke="${K}" stroke-width="6"/><path d="M-60,0 L-110,70 L-60,40Z M60,0 L110,70 L60,40Z" fill="#ff5c5c" stroke="${K}" stroke-width="6"/><path d="M-30,40 Q0,140 30,40Z" fill="#ffb02e"/></g>`;}
