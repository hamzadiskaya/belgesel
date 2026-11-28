// ================= zaman =================
const ST=[0];{let s=0.3;for(let i=0;i<DUR.length;i++){ST.push(s);s+=DUR[i]+0.6;}var TOT=s+0.5;}
const B=i=>i>DUR.length?TOT:ST[i]-0.3;                // sahne i'nin başladığı kesme anı
const W=(i,sub,off=0)=>{const tx=TX[i-1];let k=sub?tx.indexOf(sub):0;if(k<0){console.warn('yok',i,sub);k=0}return ST[i]+DUR[i-1]*(k/tx.length)+off};
const E=i=>ST[i]+DUR[i-1];                            // sahne i sesinin bittiği an

// ================= yardımcılar =================
const K='#111',SW=5;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const ph=(t,a,b)=>io(cl((t-a)/(b-a)));
const lerp=(a,b,x)=>a+(b-a)*x;
const back=x=>{const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const pop=(t,a,d=.4)=>{const x=cl((t-a)/d);return x<=0?0:x>=1?1:back(x)};
const lc=(a,b,x)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=h(a),Bc=h(b);return '#'+A.map((v,i)=>Math.round(lerp(v,Bc[i],x)).toString(16).padStart(2,'0')).join('')};
function card(txt,x,y,fs,t,a,o={}){let s=pop(t,a);if(o.until!=null){if(t>o.until+.3)return '';if(t>o.until)s*=1-ph(t,o.until,o.until+.3)}if(s<=0)return '';const w=txt.length*fs*.62+56,h=fs*1.7;
 return `<g transform="translate(${x},${y}) scale(${s}) rotate(${o.rot||0})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="16" fill="${o.bg||'#fffdf6'}" stroke="${K}" stroke-width="5"/><text y="${fs*.36}" text-anchor="middle" font-size="${fs}" fill="${o.fg||K}">${txt}</text></g>`}
function big(txt,x,y,fs,t,a,col='#fff'){const s=pop(t,a,.45);if(s<=0)return '';return `<g transform="translate(${x},${y}) scale(${s})"><text text-anchor="middle" font-size="${fs}" fill="${col}" stroke="${K}" stroke-width="${fs/9}" paint-order="stroke" stroke-linejoin="round">${txt}</text></g>`}
function heart(x,y,s,t,a){const p=pop(t,a,.45);if(p<=0)return '';const fl=Math.sin((t-a)*3)*6;
 return `<g transform="translate(${x},${y+fl}) scale(${s*p})"><path d="M0,22 C-40,-6 -30,-40 0,-22 C30,-40 40,-6 0,22Z" fill="#e04f5f" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>`}
function spark(x,y,s,t,a){const p=pop(t,a,.35);if(p<=0)return '';const r=(t-a)*90;
 return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s*p*(0.85+0.15*Math.sin(t*6))})"><path d="M0,-26 Q4,-4 26,0 Q4,4 0,26 Q-4,4 -26,0 Q-4,-4 0,-26Z" fill="#fff6b0" stroke="${K}" stroke-width="3.5"/></g>`}
function qmark(x,y,s,t,a){const p=pop(t,a);if(p<=0)return '';const r=Math.sin((t-a)*4)*8;
 return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s*p})"><text text-anchor="middle" font-size="150" fill="#e04f5f" stroke="${K}" stroke-width="6" paint-order="stroke">?</text></g>`}
function xmark(x,y,s,t,a){const p=pop(t,a,.35);if(p<=0)return '';return `<g transform="translate(${x},${y}) scale(${s*p})"><path d="M-40,-40 L40,40 M40,-40 L-40,40" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M-40,-40 L40,40 M40,-40 L-40,40" stroke="#e04f5f" stroke-width="13" stroke-linecap="round"/></g>`}
function tick(x,y,s,t,a){const p=pop(t,a,.35);if(p<=0)return '';return `<g transform="translate(${x},${y}) scale(${s*p})"><circle r="34" fill="#5cb85c" stroke="${K}" stroke-width="5"/><path d="M-16,0 L-4,13 L18,-12" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`}
function bolt(x,y,s,t,a){const p=pop(t,a,.3);if(p<=0)return '';const f=.85+.15*Math.sin(t*20);return `<g transform="translate(${x},${y}) scale(${s*p*f})"><path d="M6,-30 L-14,4 L0,4 L-6,30 L14,-6 L0,-6Z" fill="#ffe14d" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/></g>`}
function ring(x,y,t,a,col='#fff',maxr=60){const p=((t-a)%1.5)/1.5;if(t<a)return '';return `<circle cx="${x}" cy="${y}" r="${10+p*maxr}" fill="none" stroke="${col}" stroke-width="${5*(1-p)+1}" opacity="${1-p}"/>`}
function ruler(x1,x2,y,t,a,txt){const lw=ph(t,a,a+.8);let g=`<line x1="${x1}" y1="${y}" x2="${lerp(x1,x2,lw)}" y2="${y}" stroke="${K}" stroke-width="18" stroke-linecap="round"/><line x1="${x1}" y1="${y}" x2="${lerp(x1,x2,lw)}" y2="${y}" stroke="#ffd34d" stroke-width="10" stroke-linecap="round"/><line x1="${x1}" y1="${y-26}" x2="${x1}" y2="${y+26}" stroke="${K}" stroke-width="7"/>`;
 if(lw>.98)g+=`<line x1="${x2}" y1="${y-26}" x2="${x2}" y2="${y+26}" stroke="${K}" stroke-width="7"/>`;if(t<a)return '';return g+big(txt,(x1+x2)/2,y-40,64,t,a+.6)}
function bgFlat(c1,c2,t){let g=`<rect width="1280" height="720" fill="${c1}"/>`;for(let i=0;i<16;i++){const y=((i*97)+t*8)%760-20;g+=`<circle cx="${(i*173)%1280}" cy="${y}" r="${10+i%3*7}" fill="${c2}"/>`}return g}
function rays(c1,c2,t,cx=640,cy=400){return `<rect width="1280" height="720" fill="${c1}"/><g transform="translate(${cx},${cy}) rotate(${t*12})">`+[...Array(12)].map((_,i)=>`<path d="M0,0 L${Math.cos(i*Math.PI/6)*1400},${Math.sin(i*Math.PI/6)*1400} L${Math.cos(i*Math.PI/6+.26)*1400},${Math.sin(i*Math.PI/6+.26)*1400}Z" fill="${c2}"/>`).join('')+`</g>`}

function egg(x,y,s,t,o={}){const w=o.wob||0;const r=Math.sin(t*7)*w;const sx=o.sx||1,sy=o.sy||1;
 let g=`<ellipse cx="0" cy="-40" rx="34" ry="40" fill="#f6eedd" stroke="${K}" stroke-width="${SW}"/><circle cx="-10" cy="-56" r="3" fill="#d8c9a8"/><circle cx="12" cy="-34" r="2.5" fill="#d8c9a8"/><circle cx="-4" cy="-24" r="2" fill="#d8c9a8"/><ellipse cx="-14" cy="-60" rx="7" ry="11" fill="#fff" opacity=".8"/>`;
 if(o.crack>0){const c=o.crack;g+=`<path d="M-30,-44 l14,8 l10,-12 l12,10 l10,-8 l12,6" fill="none" stroke="${K}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="120" stroke-dashoffset="${120*(1-c)}"/>`}
 return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s*sx},${s*sy})">${g}</g>`}
function eggOpen(x,y,s,p){// p: 0-1 kabuk açılması
 const a=p*40;return `<g transform="translate(${x},${y}) scale(${s})"><g transform="translate(0,-40) rotate(${-a}) translate(${-p*30},${-p*50})"><path d="M-34,-4 A34,40 0 0 1 34,-4 L22,-12 L10,0 L-2,-12 L-16,0Z" fill="#f6eedd" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g><path d="M-34,-44 L-16,-40 L-2,-52 L10,-40 L22,-52 L34,-44 A34,40 0 0 1 -34,-44Z" fill="#f6eedd" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>`}
function marble(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-36" r="36" fill="#6fb3e0" stroke="${K}" stroke-width="${SW}"/><path d="M-26,-30 C-10,-60 14,-10 28,-44" fill="none" stroke="#e8f4ff" stroke-width="7" stroke-linecap="round"/><path d="M-20,-14 C0,-30 10,-6 26,-20" fill="none" stroke="#2f6ea8" stroke-width="6" stroke-linecap="round"/><ellipse cx="-14" cy="-54" rx="8" ry="5" fill="#fff"/></g>`}
function camAt(K2,t){if(t<=K2[0][0])return K2[0].slice(1);for(let i=1;i<K2.length;i++)if(t<=K2[i][0]){const a=K2[i-1],b=K2[i],x=io((t-a[0])/(b[0]-a[0]));return [lerp(a[1],b[1],x),lerp(a[2],b[2],x),lerp(a[3],b[3],x)]}return K2[K2.length-1].slice(1)}
function clock(x,y,s,t,a){const p=pop(t,a);if(p<=0)return '';const r=(t-a)*360;return `<g transform="translate(${x},${y}) scale(${s*p})"><circle r="70" fill="#fffdf6" stroke="${K}" stroke-width="6"/>${[...Array(12)].map((_,i)=>`<line x1="${Math.cos(i*Math.PI/6)*56}" y1="${Math.sin(i*Math.PI/6)*56}" x2="${Math.cos(i*Math.PI/6)*64}" y2="${Math.sin(i*Math.PI/6)*64}" stroke="${K}" stroke-width="4"/>`).join('')}<line x1="0" y1="0" x2="0" y2="-48" stroke="${K}" stroke-width="6" stroke-linecap="round" transform="rotate(${r})"/><line x1="0" y1="0" x2="0" y2="-32" stroke="#e04f5f" stroke-width="7" stroke-linecap="round" transform="rotate(${r/12})"/><circle r="7" fill="${K}"/></g>`}
function kidsBob(t,s,x,y){return `<g transform="translate(0,${Math.sin(t*2.5)*3})">${kids(s,x,y)}</g>`}

function hand(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,60 L-44,-10 Q-46,-30 -32,-30 Q-20,-30 -20,-10 L-20,-60 Q-20,-76 -6,-76 Q8,-76 8,-60 L8,-70 Q8,-86 22,-86 Q36,-86 36,-70 L36,-60 Q36,-74 50,-74 Q64,-74 64,-58 L64,10 Q64,60 30,80 L-10,80 Q-36,80 -40,60Z" fill="#f3c9a0" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>`}
function lamp(x,y,s,on){return `<g transform="translate(${x},${y}) scale(${s}) rotate(25)">${on?`<path d="M60,-30 L700,-260 L700,260 L60,30Z" fill="#b57bff" opacity="${.28*on}"/>`:''}<rect x="-90" y="-26" width="120" height="52" rx="12" fill="#55606e" stroke="${K}" stroke-width="5"/><path d="M30,-34 L70,-46 L70,46 L30,34Z" fill="#7a8592" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="70" cy="0" rx="10" ry="44" fill="${on?'#d9b3ff':'#c9cdd2'}" stroke="${K}" stroke-width="4"/><rect x="-50" y="-36" width="26" height="12" rx="4" fill="#b57bff" stroke="${K}" stroke-width="3"/></g>`}
