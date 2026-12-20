// ===== Salyangoz, denizyıldızı, deniz anası, deniz arka planları =====
function snail(x,y,s,o={}){const t=o.t||0,flip=o.flip?-1:1,C=o.shell||'#c98a4a',B=o.body||'#cdb79a',hide=o.hide||0,baby=o.baby,st=o.stretch?Math.sin(t*2)*10:0,ep=o.epi;
  let g=`<g transform="translate(${x},${y}) scale(${s*flip},${s})">`;
  if(hide<1){const k=1-hide;g+=`<path d="M${-150*k},0 Q${-160*k},-50 ${-100*k},-60 L${120*k+st},-70 Q${200*k+st},-90 ${220*k+st},-40 Q${240*k+st},0 ${200*k+st},0Z" fill="${B}" stroke="${K}" stroke-width="${SW}"/>`;
    if(o.trail)g+=`<path d="M-160,4 L-900,4" stroke="#dff4ff" stroke-width="16" opacity=".7"/>`;
    const ex=190*k+st,ey=-70;const L=o.eyesIn?20:110,a=Math.sin(t*1.5)*8;
    g+=`<path d="M${ex-10},${ey} Q${ex-30},${ey-L*0.6} ${ex-20+a},${ey-L}" stroke="${B}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M${ex+10},${ey} Q${ex+20},${ey-L*0.6} ${ex+30-a},${ey-L+6}" stroke="${B}" stroke-width="16" fill="none" stroke-linecap="round"/>`;
    g+=`<circle cx="${ex-20+a}" cy="${ey-L}" r="13" fill="#1d1a16"/><circle cx="${ex+30-a}" cy="${ey-L+6}" r="13" fill="#1d1a16"/><circle cx="${ex-24+a}" cy="${ey-L-4}" r="4" fill="#fff"/><circle cx="${ex+26-a}" cy="${ey-L+2}" r="4" fill="#fff"/>`;
    g+=`<path d="M${ex+30},${-16} q14,-10 30,-30 M${ex+36},${-6} q20,-2 36,-14" stroke="${B}" stroke-width="10" stroke-linecap="round" fill="none"/>`;
    if(o.mouth)g+=`<path d="M${ex+20},-20 q14,10 26,0" stroke="${K}" stroke-width="5" fill="none"/>`;}
  // kabuk
  const R=baby?95:120;g+=`<g transform="translate(-20,${-R-30})"><circle r="${R}" fill="${baby?'#f2dcb8':C}" stroke="${K}" stroke-width="${SW}" ${baby?'opacity=".85"':''}/>`;
  let d='';for(let a=0;a<4.2*Math.PI;a+=0.15){const r=R*0.92*(1-a/(4.6*Math.PI));d+=(d?'L':'M')+(Math.cos(a)*r).toFixed(1)+','+(Math.sin(a)*r).toFixed(1);}g+=`<path d="${d}" stroke="${baby?'#c9a070':'#7a4a1e'}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  if(!baby)g+=`<path d="M${-R*0.7},${-R*0.3} A${R*0.75},${R*0.75} 0 0 1 ${R*0.3},${-R*0.7}" stroke="#e8b880" stroke-width="12" fill="none" opacity=".7"/>`;
  if(ep)g+=`<ellipse cx="${R*0.75}" cy="${R*0.55}" rx="40" ry="50" fill="#f4f0e6" stroke="${K}" stroke-width="5"/>`;
  g+=`</g>`;return g+`</g>`;}
function snailEgg(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><circle r="20" fill="#fffaf0" stroke="${K}" stroke-width="4"/><circle cx="-6" cy="-6" r="5" fill="#fff"/></g>`;}
function leaf(x,y,s,rot=0,bite=0){return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-200,0 Q0,-140 200,0 Q0,140 -200,0Z" fill="#6ab04a" stroke="${K}" stroke-width="7"/><path d="M-190,0 L190,0" stroke="#3a7a2a" stroke-width="6"/>${bite?`<circle cx="160" cy="-30" r="${50*bite}" fill="var(--bg,#7cc456)"/>`:''}</g>`;}
function hedgeBird(x,y,s,t){return birdS(x,y,s,t);}
function frog(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="110" ry="70" fill="#5ab04a" stroke="${K}" stroke-width="7"/><circle cx="-50" cy="-70" r="34" fill="#5ab04a" stroke="${K}" stroke-width="7"/><circle cx="50" cy="-70" r="34" fill="#5ab04a" stroke="${K}" stroke-width="7"/><circle cx="-50" cy="-72" r="14" fill="#111"/><circle cx="50" cy="-72" r="14" fill="#111"/><path d="M-60,10 Q0,40 60,10" stroke="${K}" stroke-width="6" fill="none"/></g>`;}
// --- denizyıldızı ---
function starfish(x,y,s,o={}){const t=o.t||0,C=o.col||'#ff8a3a',D=o.dark||'#e0602a',arms=o.arms||5,miss=o.miss??-1,grow=o.grow??1,rot=(o.rot||0)+(o.spin?t*20:0);
  let g=`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})">`;let d='';
  for(let i=0;i<arms;i++){const a=-Math.PI/2+i*2*Math.PI/arms,a2=a+Math.PI/arms;const L=(i===miss?55+120*(1-grow)*0+120*grow*0.0:200)*(i===miss?0.35+0.65*(o.regrow||0):1)+(Math.sin(t*2+i)*(o.wiggle?10:0));
    d+=`${i?'L':'M'}${Math.cos(a)*L},${Math.sin(a)*L} Q${Math.cos(a)*L*0.5+Math.cos(a2)*30},${Math.sin(a)*L*0.5+Math.sin(a2)*30} ${Math.cos(a2)*62},${Math.sin(a2)*62}`;}
  g+=`<path d="${d}Z" fill="${C}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  for(let i=0;i<arms;i++){const a=-Math.PI/2+i*2*Math.PI/arms;const L=i===miss?70:170;for(let k=1;k<5;k++)g+=`<circle cx="${Math.cos(a)*L*k/5}" cy="${Math.sin(a)*L*k/5}" r="${9-k}" fill="${D}"/>`;if(o.eyespots)g+=`<circle cx="${Math.cos(a)*(L+12)}" cy="${Math.sin(a)*(L+12)}" r="9" fill="#ff2a2a" stroke="${K}" stroke-width="3"/>`;}
  if(o.face!==0)g+=`<circle cx="-24" cy="-6" r="11" fill="#1d1a16"/><circle cx="24" cy="-6" r="11" fill="#1d1a16"/><circle cx="-27" cy="-9" r="4" fill="#fff"/><circle cx="21" cy="-9" r="4" fill="#fff"/><path d="M-16,18 q16,${o.mouth?18:10} 32,0" stroke="${K}" stroke-width="5" fill="none"/>`;
  return g+`</g>`;}
function tubeFeet(x,y,s,t){let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-400,0 L400,0 L400,-60 L-400,-60Z" fill="#ff8a3a" stroke="${K}" stroke-width="7"/>`;for(let i=0;i<16;i++){const xx=-360+i*48,l=60+Math.sin(t*4+i*0.8)*24;g+=`<path d="M${xx},0 L${xx},${l}" stroke="#ffc49a" stroke-width="20" stroke-linecap="round"/><circle cx="${xx}" cy="${l+6}" r="13" fill="#ffdcc0" stroke="${K}" stroke-width="3"/>`;}return g+`</g>`;}
function mussel(x,y,s,open=0){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 Q-120,-${40+open*40} -160,${-10-open*60} Q-90,-${80+open*30} 0,0Z" fill="#2a2a4a" stroke="${K}" stroke-width="6"/><path d="M0,0 Q-120,${40} -160,10 Q-90,${80} 0,0Z" fill="#3a3a5a" stroke="${K}" stroke-width="6"/></g>`;}
function larva(x,y,s,t){const w=Math.sin(t*4)*10;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,-70 Q${-70+w},0 -40,70 Q0,90 40,70 Q${70-w},0 40,-70 Q0,-90 -40,-70Z" fill="#cfeeff" stroke="#3a7ab0" stroke-width="6" opacity=".9"/><path d="M-30,-40 Q0,-20 30,-40 M-30,40 Q0,20 30,40" stroke="#3a7ab0" stroke-width="5" fill="none"/></g>`;}
function urchin(x,y,s){let g=`<g transform="translate(${x},${y}) scale(${s})">`;for(let i=0;i<24;i++){const a=i/24*Math.PI*2;g+=`<path d="M0,0 L${Math.cos(a)*110},${Math.sin(a)*110}" stroke="#4a2a5a" stroke-width="7"/>`;}return g+`<circle r="60" fill="#5a3a6a" stroke="${K}" stroke-width="6"/></g>`;}
function gull(x,y,s,t){const f=Math.sin(t*6)*30;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-160,${-f} Q-80,-40 0,0 Q80,-40 160,${-f}" stroke="${K}" stroke-width="10" fill="none"/><ellipse rx="50" ry="22" fill="#fff" stroke="${K}" stroke-width="6"/><path d="M48,-4 l30,6 l-30,6Z" fill="#f2b632"/></g>`;}
// --- deniz anası ---
function jelly(x,y,s,o={}){const t=o.t||0,p=Math.sin(t*(o.fast?4:2.2)),C=o.col||'#cfe8ff',ring=o.ring!==0;
  const w=150+p*14,h=100-p*16;let g=`<g transform="translate(${x},${y}) scale(${s})">`;
  for(let i=0;i<14;i++){const xx=-w*0.85+i*(w*1.7/13);g+=`<path d="M${xx},10 Q${xx+Math.sin(t*2+i)*20},120 ${xx+Math.sin(t*1.6+i)*30},${200+(i%3)*40}" stroke="${o.tent||'#e8f4ff'}" stroke-width="4" fill="none" opacity=".9"/>`;}
  for(let i=0;i<4;i++){const xx=-60+i*40;g+=`<path d="M${xx},10 Q${xx+Math.sin(t*1.5+i)*30},110 ${xx+Math.sin(t+i)*20},${230}" stroke="#ffd6f0" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/>`;}
  g+=`<path d="M${-w},10 Q${-w},${-h*1.6} 0,${-h*1.6} Q${w},${-h*1.6} ${w},10 Q${w*0.5},${24} 0,14 Q${-w*0.5},24 ${-w},10Z" fill="${C}" stroke="${K}" stroke-width="${SW}" opacity="${o.op||0.88}"/>`;
  if(ring)for(let i=0;i<4;i++){const a=i*Math.PI/2+0.78;g+=`<ellipse cx="${Math.cos(a)*42}" cy="${-h*0.75+Math.sin(a)*30}" rx="26" ry="20" fill="none" stroke="#ff9ad0" stroke-width="9"/>`;}
  if(o.face!==0)g+=`<circle cx="-34" cy="${-h*0.45}" r="10" fill="#1d1a16"/><circle cx="34" cy="${-h*0.45}" r="10" fill="#1d1a16"/><path d="M-12,${-h*0.25} q12,10 24,0" stroke="${K}" stroke-width="4" fill="none"/>`;
  if(o.dots)for(let i=0;i<8;i++){const a=i/8*Math.PI;g+=`<circle cx="${-Math.cos(a)*w*0.98}" cy="${10-Math.sin(a)*h*0.05}" r="7" fill="#ffe14a" stroke="${K}" stroke-width="2"/>`;}
  return g+`</g>`;}
function planula(x,y,s,t){return `<g transform="translate(${x},${y}) rotate(${t*60}) scale(${s})"><ellipse rx="50" ry="26" fill="#ffd6f0" stroke="${K}" stroke-width="5"/>${Array.from({length:10},(_,i)=>`<path d="M${-46+i*10},${-24} l${Math.sin(t*20+i)*4},-10" stroke="${K}" stroke-width="2"/>`).join('')}</g>`;}
function polyp(x,y,s,t,o={}){const n=o.stack||0;let g=`<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,0 L-24,-140 L24,-140 L30,0Z" fill="#ffd6f0" stroke="${K}" stroke-width="6"/>`;
  if(n){for(let i=0;i<n;i++){const yy=-150-i*34;g+=`<path d="M-50,${yy} Q0,${yy-24} 50,${yy} Q0,${yy+14} -50,${yy}Z" fill="#ffc0e4" stroke="${K}" stroke-width="5"/>`;}}
  const top=-150-n*34;for(let i=0;i<10;i++){const a=-Math.PI+i/9*Math.PI;g+=`<path d="M0,${top} Q${Math.cos(a)*40},${top-30} ${Math.cos(a)*70+Math.sin(t*2+i)*8},${top-60-Math.sin(a+Math.PI)*20}" stroke="#ffd6f0" stroke-width="7" fill="none" stroke-linecap="round"/>`;}
  return g+`</g>`;}
function ephyra(x,y,s,t){let g=`<g transform="translate(${x},${y}) rotate(${t*30}) scale(${s})"><circle r="40" fill="#ffc0e4" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<8;i++){const a=i/8*Math.PI*2;g+=`<path d="M${Math.cos(a)*36},${Math.sin(a)*36} L${Math.cos(a-0.15)*80},${Math.sin(a-0.15)*80} L${Math.cos(a+0.15)*80},${Math.sin(a+0.15)*80}Z" fill="#ffc0e4" stroke="${K}" stroke-width="4"/>`;}return g+`</g>`;}
function turtle(x,y,s,t,o={}){const f=Math.sin(t*2)*16;return `<g transform="translate(${x},${y}) scale(${s*(o.flip?-1:1)},${s})"><path d="M-60,30 Q-140,${60+f} -170,${30+f}" stroke="#6ab08a" stroke-width="34" stroke-linecap="round"/><path d="M60,30 Q140,${60-f} 170,${30-f}" stroke="#6ab08a" stroke-width="34" stroke-linecap="round"/><ellipse rx="150" ry="100" fill="#4a8a5a" stroke="${K}" stroke-width="8"/><path d="M-80,-40 L0,-70 L80,-40 L60,40 L-60,40Z" fill="#3a7a4a" stroke="#2a5a3a" stroke-width="5"/><ellipse cx="190" cy="-10" rx="58" ry="44" fill="#6ab08a" stroke="${K}" stroke-width="7"/><circle cx="210" cy="-24" r="9" fill="#111"/>${o.mouth?`<path d="M222,6 q14,0 24,-8" stroke="${K}" stroke-width="5" fill="none"/>`:''}</g>`;}
function plasticBag(x,y,s,t){return `<g transform="translate(${x},${y}) rotate(${Math.sin(t)*10}) scale(${s})"><path d="M-110,-90 Q0,-130 110,-90 L130,120 Q0,150 -130,120Z" fill="#f4f6fa" stroke="#9aa4b0" stroke-width="6" opacity=".85"/><path d="M-70,-90 Q-60,-160 -30,-110 M70,-90 Q60,-160 30,-110" stroke="#9aa4b0" stroke-width="8" fill="none"/></g>`;}
function seaL(t,o={}){const deep=o.deep||0;let s=`<rect width="${VW}" height="${VH}" fill="${deep?'#0e3a6a':'#2e8fd0'}"/><rect width="${VW}" height="${VH*0.5}" fill="${deep?'#185a92':'#5ab8ea'}" opacity=".6"/>`;
  for(let i=0;i<6;i++){const x=200+i*320+Math.sin(t*0.4+i)*40;s+=`<path d="M${x-50},0 L${x+50},0 L${x+170},${VH*0.8} L${x+10},${VH*0.8}Z" fill="#fff" opacity="${(deep?0.03:0.08)+0.04*Math.sin(t+i)}"/>`;}
  if(!o.noFloor){s+=`<path d="M0,900 Q480,860 960,900 T1920,890 L1920,${VH} L0,${VH}Z" fill="${deep?'#3a5a6a':'#e6c98f'}"/>`;if(!o.noRocks)s+=rock(250,960,0.9)+rock(1700,960,1.1,'#6a6058');for(let i=0;i<5;i++){const x=150+i*420;s+=`<path d="M${x},950 Q${x+Math.sin(t+i)*30},800 ${x+10},700" stroke="#3a9a5a" stroke-width="16" fill="none" stroke-linecap="round"/>`;}}
  for(let i=0;i<14;i++){const yy=VH-((t*70+rnd(i)*VH)%VH);s+=`<circle cx="${rnd(i+3)*VW+Math.sin(t+i)*10}" cy="${yy}" r="${4+rnd(i)*8}" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>`;}
  if(o.surface)s+=`<rect width="${VW}" height="140" fill="#bfe6ff"/><path d="M0,140 ${Array.from({length:20},(_,i)=>`Q${i*100+50},${140+Math.sin(t*2+i)*14} ${i*100+100},140`).join(' ')}" stroke="#fff" stroke-width="8" fill="none"/>`;
  return s;}
function tidepoolL(t,o={}){let s=`<rect width="${VW}" height="${VH}" fill="${o.dusk?'#ffb88a':'#bfe6ff'}"/><path d="M0,380 Q960,340 1920,380 L1920,${VH} L0,${VH}Z" fill="#8a7a6a"/>`;
  s+=`<path d="M200,1080 Q160,600 600,560 Q960,520 1320,560 Q1760,600 1720,1080Z" fill="#3aa0d0" stroke="#5a4a3a" stroke-width="14"/><path d="M300,1080 Q300,680 700,650 Q960,630 1220,650 Q1620,680 1620,1080Z" fill="#5ab8e0" opacity=".5"/>`;
  for(let i=0;i<8;i++){const x=320+i*180,yy=980-rnd(i)*120;s+=`<path d="M${x},${yy+60} Q${x+Math.sin(t+i)*20},${yy-40} ${x+6},${yy-110}" stroke="#3a9a5a" stroke-width="12" fill="none" stroke-linecap="round"/>`;}
  if(o.low===0)s+=`<rect x="0" y="380" width="${VW}" height="${VH}" fill="#2e8fd0" opacity=".5"/>`;
  return s;}
