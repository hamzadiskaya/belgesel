// ---------- arka planlar ----------
const SKY={day:['#7cc7ff','#bfe6ff','#fff3d6'],dawn:['#ff9e7a','#ffc98b','#fff0c7'],dusk:['#3d3a7a','#c4627a','#ffb070'],night:['#0d1240','#1d2a6b','#3a3f8a'],sepia:['#e9cfa0','#f3dfb6','#fbefd3']};
function sky(mode,t,cx=0){
  const c=SKY[mode];
  let s=`<linearGradient id="sk_${mode}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".6" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient><rect width="1080" height="1920" fill="url(#sk_${mode})"/>`;
  if(mode==='night'){for(let i=0;i<70;i++){const x=rnd(i)*1080,y=rnd(i+50)*1000,tw=0.4+0.6*Math.abs(Math.sin(t*2+i));s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${1.5+rnd(i+9)*2.5}" fill="#fff" opacity="${tw.toFixed(2)}"/>`;}
    s+=`<circle cx="800" cy="300" r="140" fill="url(#gGlow)"/><circle cx="800" cy="300" r="70" fill="#fdf6d8"/><circle cx="775" cy="285" r="12" fill="#e8dfb8"/><circle cx="820" cy="320" r="8" fill="#e8dfb8"/>`;}
  else if(mode!=='sepia'){const sy=mode==='dusk'?980:mode==='dawn'?900:340;const sc=mode==='day'?'#fff4b0':'#ffd27a';
    s+=`<circle cx="${780-cx*0.05}" cy="${sy}" r="260" fill="url(#gGlow)"/><circle cx="${780-cx*0.05}" cy="${sy}" r="110" fill="${sc}"/>`;
    for(let i=0;i<3;i++){const x=((i*420+t*18-cx*0.1)%1500)-200,y=220+i*130;s+=`<g transform="translate(${x.toFixed(0)},${y})" opacity="${mode==='day'?.9:.5}" fill="#fff"><ellipse rx="120" ry="38"/><ellipse cx="-60" cy="10" rx="70" ry="30"/><ellipse cx="70" cy="8" rx="80" ry="32"/><ellipse cx="10" cy="-26" rx="70" ry="40"/></g>`;}}
  return s;
}
function acacia(x,y,s,col){return `<g transform="translate(${x},${y}) scale(${s})" fill="${col}"><path d="M-8,0 L-4,-180 Q-40,-230 -90,-250 M4,-180 Q40,-230 90,-240" stroke="${col}" stroke-width="16" fill="none"/><path d="M-6,0 L6,0 L4,-200 L-4,-200Z"/><ellipse cx="0" cy="-250" rx="190" ry="44"/><ellipse cx="-90" cy="-262" rx="110" ry="34"/><ellipse cx="100" cy="-258" rx="100" ry="30"/></g>`;}
function land(mode,t,cx=0,groundY=1380){
  const dark=mode==='night'||mode==='dusk';
  const h1=dark?'#3c3a5e':mode==='sepia'?'#d9bb85':'#c9b77a', h2=dark?'#4d3f4f':mode==='sepia'?'#caa66c':'#d9a85a', gr=dark?'#5a4636':mode==='sepia'?'#c49a5c':'#e3b765', tr=dark?'#241f33':mode==='sepia'?'#8f6c3c':'#6b5a3a';
  let s=`<path d="M${-200-cx*0.15},${groundY-260} Q200,${groundY-400} 600,${groundY-280} T1400,${groundY-300} L1400,1920 L-200,1920Z" fill="${h1}"/>`;
  s+=acacia(180-cx*0.25,groundY-150,0.9,tr)+acacia((mode==='dusk'?1010:880)-cx*0.25,groundY-190,0.7,tr);
  s+=`<path d="M-200,${groundY-120} Q300,${groundY-210} 700,${groundY-140} T1400,${groundY-150} L1400,1920 L-200,1920Z" fill="${h2}"/>`;
  s+=`<rect y="${groundY}" width="1080" height="${1920-groundY}" fill="${gr}"/>`;
  s+=`<path d="M0,${groundY} Q540,${groundY-30} 1080,${groundY}" fill="${gr}"/>`;
  for(let i=0;i<26;i++){const x=((i*53-cx*0.6)%1180+1180)%1180-50, y=groundY+20+rnd(i)*500, sw=Math.sin(t*2+i)*6;
    s+=`<path d="M${x},${y} q${-6+sw},-34 ${-14+sw},-46 M${x},${y} q${2+sw},-40 ${4+sw},-54 M${x},${y} q${8+sw},-30 ${18+sw},-40" stroke="${dark?'#3e3226':'#b8873e'}" stroke-width="5" fill="none" stroke-linecap="round"/>`;}
  return s;
}

const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
// ---------- hareketli grafik ----------
function pop(t,t0,d=0.35){return eob(ph(t,t0,t0+d));}
function bigText(txt,x,y,size,t,t0,o={}){
  const k=pop(t,t0,0.4); if(k<=0)return'';
  const out=o.until?1-ph(t,o.until,o.until+0.3):1; if(out<=0)return'';
  const rot=(o.rot||0)+Math.sin(t*3)*1.5;
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${k*out})"><text text-anchor="middle" font-size="${size}" fill="${o.col||'#fff'}" stroke="${K}" stroke-width="${size*0.16}" paint-order="stroke" stroke-linejoin="round" font-family="B" font-weight="800">${txt}</text></g>`;
}
function burst(x,y,r,t,t0,col,o={}){
  const k=pop(t,t0,0.3);if(k<=0)return'';const out=o.until?1-ph(t,o.until,o.until+0.25):1;if(out<=0)return'';
  let d='';for(let i=0;i<24;i++){const a=i/24*Math.PI*2+t*0.6,rr=(i%2?r*0.68:r);d+=(i?'L':'M')+(Math.cos(a)*rr).toFixed(1)+','+(Math.sin(a)*rr*0.8).toFixed(1);}
  return `<g transform="translate(${x},${y}) scale(${k*out})"><path d="${d}Z" fill="${col}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`;
}
function pill(txt,x,y,t,t0,o={}){
  const k=pop(t,t0,0.4);if(k<=0)return'';const out=o.until?1-ph(t,o.until,o.until+0.3):1;if(out<=0)return'';
  const fs=o.size||64,w=txt.length*fs*0.56+70;
  return `<g transform="translate(${x},${y+(1-k)*-60}) scale(${out})" opacity="${Math.min(1,k*1.5)}"><rect x="${-w/2}" y="${-fs*0.85}" width="${w}" height="${fs*1.3}" rx="${fs*0.65}" fill="${o.bg||'#ffd166'}" stroke="${K}" stroke-width="8"/><text text-anchor="middle" y="${fs*0.12}" font-size="${fs}" fill="${o.col||K}" font-family="B" font-weight="800">${txt}</text></g>`;
}
function tag(txt,x,y,t,t0,col){ // karakter adı
  const k=ph(t,t0,t0+0.35);if(k<=0)return'';const w=txt.length*30+60;
  return `<g transform="translate(${x-(1-eob(k))*400},${y})"><rect x="0" y="-38" width="${w}" height="70" rx="14" fill="${col}" stroke="${K}" stroke-width="6"/><text x="${w/2}" y="12" text-anchor="middle" font-size="44" fill="#fff" stroke="${K}" stroke-width="5" paint-order="stroke" font-family="B" font-weight="800">${txt}</text></g>`;
}
function zzz(x,y,t){let s='';for(let i=0;i<3;i++){const u=((t*0.6+i/3)%1);s+=`<text x="${x+u*90+i*10}" y="${y-u*220}" font-size="${50+u*50}" fill="#fff" stroke="${K}" stroke-width="6" paint-order="stroke" opacity="${(1-u).toFixed(2)}" font-family="B" font-weight="800">Z</text>`;}return s;}
function stars(x,y,t){let s='';for(let i=0;i<4;i++){const a=t*5+i*Math.PI/2;s+=`<g transform="translate(${x+Math.cos(a)*80},${y+Math.sin(a)*24})"><path d="M0,-18 L5,-5 L18,-4 L8,4 L11,18 L0,10 L-11,18 L-8,4 L-18,-4 L-5,-5Z" fill="#ffe14d" stroke="${K}" stroke-width="3"/></g>`;}return s;}
function stink(x,y,t,t0){const k=ph(t,t0,t0+0.6);if(k<=0)return'';let s='';for(let i=0;i<6;i++){const u=((t-t0)*0.5+i/6)%1;s+=`<circle cx="${x-80*u-i*14}" cy="${y-120*u+Math.sin(u*9+i)*20}" r="${30+u*60}" fill="#9bd36a" opacity="${(0.55*(1-u)*k).toFixed(2)}" stroke="#5f9a3a" stroke-width="4"/>`;}return s;}
function cam(inner,z=1,cx=540,cy=960,shake=0,t=0){const sx=shake?Math.sin(t*90)*shake:0,sy=shake?Math.cos(t*77)*shake:0;return `<g transform="translate(${540+sx},${960+sy}) scale(${z}) translate(${-cx},${-cy})">${inner}</g>`;}
function vignette(){return `<radialGradient id="vg" cx=".5" cy=".45" r=".75"><stop offset=".65" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient><rect width="1080" height="1920" fill="url(#vg)"/>`;}
function title(txt){return `<g opacity=".95"><rect x="${540-txt.length*14-50}" y="60" width="${txt.length*28+100}" height="78" rx="39" fill="#fff" stroke="${K}" stroke-width="6"/><text x="540" y="114" text-anchor="middle" font-size="44" fill="${K}" font-family="B" font-weight="800">${txt}</text></g>`;}
function setupTimes(){const P=window.PS;window.DUR=P.dur;window.TX=P.tx;window.ST=[];let s=0.4;for(const d of DUR){ST.push(s);s+=d+0.55;}window.TOT=s+1.2;}
const E=i=>ST[i]+DUR[i];
const W=(i,sub)=>{const k=Math.max(0,TX[i].indexOf(sub));return ST[i]+DUR[i]*k/TX[i].length;};
function runFrames(SC,ttl){window.frame=function(t){let i=0;for(let k=0;k<SC.length;k++)if(t>=SC[k][0])i=k;let body=SC[i][1](t);const tin=t-SC[i][0];
  if(i>0&&tin<0.45){const prev=SC[i-1][1](t),r=ease(tin/0.45)*1400;body=prev+`<clipPath id="iris"><circle cx="540" cy="900" r="${r}"/></clipPath><g clip-path="url(#iris)">${body}</g><circle cx="540" cy="900" r="${r}" fill="none" stroke="#fff" stroke-width="${30*(1-tin/0.45)}"/>`;}
  document.getElementById('v').innerHTML=DEFS+DEFS2+DEFS3+body+vignette()+title(ttl);};}
