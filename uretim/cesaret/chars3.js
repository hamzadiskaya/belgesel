// ===== Dev kalamar, kaşalot, derin deniz =====
const DEFS3=`<defs>
<linearGradient id="gDeep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d3b66"/><stop offset=".35" stop-color="#071f3d"/><stop offset="1" stop-color="#020814"/></linearGradient>
<radialGradient id="gSquid" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#ff8a6a"/><stop offset=".6" stop-color="#d9473a"/><stop offset="1" stop-color="#8e2622"/></radialGradient>
<linearGradient id="gWhale" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f7782"/><stop offset=".7" stop-color="#4b525c"/><stop offset="1" stop-color="#383e46"/></linearGradient>
<radialGradient id="gBio" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#bafcff" stop-opacity=".95"/><stop offset=".4" stop-color="#4fe3ff" stop-opacity=".5"/><stop offset="1" stop-color="#4fe3ff" stop-opacity="0"/></radialGradient>
<radialGradient id="gBioP" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe0ff" stop-opacity=".95"/><stop offset=".4" stop-color="#d86bff" stop-opacity=".5"/><stop offset="1" stop-color="#d86bff" stop-opacity="0"/></radialGradient>
<radialGradient id="gSunTop" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#7fd3ff" stop-opacity=".5"/><stop offset="1" stop-color="#7fd3ff" stop-opacity="0"/></radialGradient>
</defs>`;

// derin deniz: kar yağışı gibi parçacıklar, ışıklı canlılar
function deep(t,glow=0.5,o={}){
  let s=`<rect width="1080" height="1920" fill="url(#gDeep)"/>`;
  if(o.top) s+=`<rect width="1080" height="700" fill="url(#gSunTop)"/>`;
  for(let i=0;i<70;i++){const x=(rnd(i)*1080+Math.sin(t*0.4+i)*20).toFixed(0),y=((rnd(i+3)*1920+t*(20+rnd(i+6)*30))%1920).toFixed(0);s+=`<circle cx="${x}" cy="${y}" r="${1.5+rnd(i+1)*2.5}" fill="#cfe8ff" opacity="${0.25+rnd(i+2)*0.35}"/>`;}
  for(let i=0;i<14;i++){const x=rnd(i+20)*1080+Math.sin(t*0.7+i*2)*40, y=200+rnd(i+30)*1400+Math.cos(t*0.5+i)*30;const b=glow*(0.5+0.5*Math.sin(t*3+i*1.7));
    s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(28+rnd(i)*30).toFixed(0)}" fill="url(#${i%3?'gBio':'gBioP'})" opacity="${b.toFixed(2)}"/><circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="4" fill="#fff" opacity="${b.toFixed(2)}"/>`;}
  return s;
}
function jelly(x,y,s,t,col='#4fe3ff'){const p=Math.sin(t*3)*0.08;
  return `<g transform="translate(${x},${y}) scale(${s})"><circle r="120" fill="url(#${col==='#4fe3ff'?'gBio':'gBioP'})" opacity=".7"/><path d="M-60,0 C-60,-70 60,-70 60,0 Q30,${12+p*60} 0,0 Q-30,${12+p*60} -60,0Z" fill="${col}" opacity=".55" stroke="#fff" stroke-width="3" transform="scale(${1+p},${1-p})"/>${[-40,-15,15,40].map((dx,i)=>`<path d="M${dx},6 q${Math.sin(t*2+i)*14},50 0,110" stroke="${col}" stroke-width="4" fill="none" opacity=".7"/>`).join('')}<circle cx="-20" cy="-30" r="6" fill="#fff" opacity=".8"/></g>`;}

// DEV KALAMAR — dikey: manto yukarıda, kollar aşağıda. o:{t, swim(0/1), look, blink, mouth, scared, grab}
function squid(x,y,s,o={}){
  const t=o.t||0, sw=o.swim||0, pul=sw?Math.sin(t*8)*0.08:Math.sin(t*2)*0.03;
  let g=`<g transform="translate(${x},${y}) rotate(${(o.rot||0)+(o.still?0:Math.sin(t*0.7)*4)}) scale(${s})">`;
  // iki uzun avlanma kolu
  for(const sd of [-1,1]){
    const pts=[];for(let j=0;j<=20;j++){const u=j/20;const wav=Math.sin(t*(sw?5:1.5)+u*5+sd)*(10+u*60)*(sw?0.3:1);pts.push([sd*(20+u*(o.grab?260:90))+wav,120+u*(sw?820:700)]);}
    g+=`<path d="M${pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' L')}" stroke="${K}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M${pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' L')}" stroke="#d9473a" stroke-width="12" fill="none" stroke-linecap="round"/>`;
    const e=pts[20],e2=pts[17];g+=`<ellipse cx="${e[0].toFixed(0)}" cy="${(e[1]-30).toFixed(0)}" rx="26" ry="60" fill="#d9473a" stroke="${K}" stroke-width="5" transform="rotate(${(Math.atan2(e[0]-e2[0],e2[1]-e[1])*-57).toFixed(0)} ${e[0].toFixed(0)} ${(e[1]-30).toFixed(0)})"/>`;
    for(let k=0;k<4;k++)g+=`<circle cx="${(e[0]-6+k%2*12).toFixed(0)}" cy="${(e[1]-60+k*16).toFixed(0)}" r="6" fill="#ffd3c4" stroke="${K}" stroke-width="2"/>`;
  }
  // sekiz kol
  for(let i=0;i<8;i++){const a=(i-3.5)/3.5;const pts=[];
    for(let j=0;j<=12;j++){const u=j/12;const wav=Math.sin(t*(sw?6:2)+i+u*4)*(8+u*30)*(sw?0.3:1);pts.push([a*(40+u*(sw?40:150))+wav,110+u*(sw?380:300)]);}
    const L=[],R=[];for(let j=0;j<=12;j++){const p=pts[Math.max(0,j-1)],q=pts[Math.min(12,j+1)];const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1;const nx=-dy/l,ny=dx/l,ww=lerp(26,5,j/12);L.push([pts[j][0]+nx*ww,pts[j][1]+ny*ww]);R.push([pts[j][0]-nx*ww,pts[j][1]-ny*ww]);}
    g+=`<path d="M${L.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' L')} L${R.reverse().map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' L')}Z" fill="url(#gSquid)" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
    for(let j=3;j<12;j+=3){const p=pts[j];g+=`<circle cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="${lerp(6,3,j/12)}" fill="#ffd3c4" stroke="${K}" stroke-width="1.5"/>`;}
  }
  // manto (gövde) + yüzgeçler
  g+=`<g transform="scale(${1-pul},${1+pul})">`;
  g+=`<path d="M-55,-560 Q-150,-610 -120,-470 Q-80,-500 -50,-470Z M55,-560 Q150,-610 120,-470 Q80,-500 50,-470Z" fill="#c93d33" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
  g+=`<path d="M0,-640 C70,-600 100,-360 100,-160 C100,-40 80,60 0,80 C-80,60 -100,-40 -100,-160 C-100,-360 -70,-600 0,-640Z" fill="url(#gSquid)" stroke="${K}" stroke-width="${SW}"/>`;
  for(let i=0;i<16;i++){g+=`<circle cx="${(-70+rnd(i+80)*140).toFixed(0)}" cy="${(-520+rnd(i+90)*500).toFixed(0)}" r="${4+rnd(i)*6}" fill="#ffb19b" opacity=".45"/>`;}
  g+=`<ellipse cx="-38" cy="-420" rx="18" ry="80" fill="#fff" opacity=".18"/>`;
  g+=`</g>`;
  // kafa + kocaman gözler
  g+=`<path d="M-95,30 C-110,90 -90,130 0,130 C90,130 110,90 95,30Z" fill="#d9473a" stroke="${K}" stroke-width="${SW}"/>`;
  const bl=o.blink!==undefined?o.blink:((t*0.29%1)>0.965?1:0);
  g+=eye(-64,28,56,{blink:bl,look:o.look||[0,0.2]})+eye(64,28,56,{blink:bl,look:o.look||[0,0.2]});
  if(o.mouth) g+=`<ellipse cx="0" cy="104" rx="14" ry="${6+o.mouth*10}" fill="#4a1a12" stroke="${K}" stroke-width="3"/>`;
  else g+=`<path d="M-14,100 Q0,${o.scared?94:110} 14,100" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  g+=`<ellipse cx="-100" cy="84" rx="14" ry="8" fill="#ff9aa2" opacity=".45"/><ellipse cx="100" cy="84" rx="14" ry="8" fill="#ff9aa2" opacity=".45"/>`;
  return g+`</g>`;
}
// KAŞALOT — yandan, kutu kafa. o:{t, mouth, expr:'search'|'sly'|'tired', flip, scars}
function whale(x,y,s,o={}){
  const t=o.t||0, sw=Math.sin(t*1.5)*14, e=o.expr||'search';
  let g=`<g transform="translate(${x},${y}) scale(${s*(o.flip?-1:1)},${s})">`;
  g+=`<path d="M-560,10 L-700,${-90+sw} L-660,10 L-700,${110+sw}Z" fill="#4b525c" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  g+=`<path d="M-580,0 C-500,-80 -300,-150 -60,-170 L320,-180 C380,-180 400,-150 400,-60 L400,90 C400,140 360,150 300,150 C100,160 -200,120 -400,80 C-500,60 -570,30 -580,0Z" fill="url(#gWhale)" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  for(let i=0;i<9;i++)g+=`<path d="M${-420+i*70},${-120+Math.sin(i)*10} q20,-6 40,0" stroke="#3a4048" stroke-width="5" fill="none"/>`;
  if(o.scars) for(let i=0;i<7;i++){g+=`<circle cx="${(100+rnd(i+200)*240).toFixed(0)}" cy="${(-120+rnd(i+210)*200).toFixed(0)}" r="${12+rnd(i)*10}" fill="none" stroke="#d6dbe1" stroke-width="5" opacity="${o.scars}"/>`;}
  g+=`<path d="M-40,90 C-60,160 0,200 40,170 C30,140 20,110 10,90Z" fill="#4b525c" stroke="${K}" stroke-width="${SW}"/>`;
  // alt çene
  const m=o.mouth||0;
  g+=`<g transform="rotate(${m*14} 40 140)"><path d="M40,140 L330,130 Q350,132 340,150 L60,170Z" fill="#c9ced4" stroke="${K}" stroke-width="5"/>${Array.from({length:8},(_,i)=>`<path d="M${80+i*32},136 l8,-14 l8,14" fill="#fff" stroke="${K}" stroke-width="2"/>`).join('')}</g>`;
  g+=eye(260,30,22,{lid:e==='sly'?0.45:e==='tired'?0.5:0,lidCol:'#4b525c',look:e==='search'?[Math.sin(t*2),0]:[0.6,0]});
  g+=`<path d="M${e==='search'?'232,-6 Q260,-22 290,-8':'232,-2 L290,-12'}" stroke="#2d3238" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  g+=`<ellipse cx="340" cy="-150" rx="16" ry="7" fill="#1e2228"/>`;
  return g+`</g>`;
}
function sonar(x,y,t,t0,dir=1){if(t<t0)return'';let s='';for(let i=0;i<4;i++){const u=((t-t0)*0.9+i/4)%1;s+=`<path d="M${x+dir*u*600},${y-120-u*160} A${120+u*300},${120+u*300} 0 0 ${dir>0?1:0} ${x+dir*u*600},${y+120+u*160}" stroke="#9ff0ff" stroke-width="8" fill="none" opacity="${(1-u)*0.8}"/>`;}return s;}
function bus(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-300" y="-140" width="600" height="160" rx="24" fill="#ffc83d" stroke="${K}" stroke-width="8"/>${[-240,-150,-60,30,120].map(xx=>`<rect x="${xx}" y="-115" width="70" height="56" rx="8" fill="#bfe6ff" stroke="${K}" stroke-width="5"/>`).join('')}<rect x="215" y="-115" width="60" height="110" rx="8" fill="#bfe6ff" stroke="${K}" stroke-width="5"/><circle cx="-190" cy="22" r="40" fill="#333" stroke="${K}" stroke-width="6"/><circle cx="190" cy="22" r="40" fill="#333" stroke="${K}" stroke-width="6"/><text y="-10" x="-40" text-anchor="middle" font-size="40" fill="${K}" font-family="B" font-weight="800">OKUL</text></g>`;}
