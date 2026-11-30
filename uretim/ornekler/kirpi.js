const at=t=>{let i=1;while(i<DUR.length&&t>=ST[i+1]-.3)i++;return i};
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function drop(x,y,s,c){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-90 C30,-40 60,-10 60,30 C60,70 30,90 0,90 C-30,90 -60,70 -60,30 C-60,-10 -30,-40 0,-90Z" fill="${c}" stroke="${K}" stroke-width="6"/><ellipse cx="-24" cy="20" rx="10" ry="22" fill="#fff" opacity=".45"/></g>`}
function waves(x,y,t,a,o={}){if(t<a)return '';let g='';const n=o.n||4,col=o.col||'#fff',sp=o.sp||1;for(let i=0;i<n;i++){const q=((t-a)*.6*sp+i/n)%1,r=40+q*(o.R||260);g+=`<path d="M${x+(o.dir||1)*r*Math.cos(.6)},${y-r*Math.sin(.6)} A${r},${r} 0 0 ${(o.dir||1)>0?1:0} ${x+(o.dir||1)*r*Math.cos(.6)},${y+r*Math.sin(.6)}" fill="none" stroke="${col}" stroke-width="${8*(1-q)+2}" opacity="${(1-q).toFixed(2)}" stroke-linecap="round"/>`}return g}
function car(x,y,s,o={}){return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><path d="M-150,-30 L-150,-80 Q-140,-100 -100,-100 L-60,-150 L70,-150 L120,-100 L160,-90 Q175,-80 170,-30Z" fill="${o.c||'#4f8fd8'}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M-50,-140 L-90,-100 L0,-100 L0,-140Z M15,-140 L15,-100 L105,-100 L65,-140Z" fill="#cfeeff" stroke="${K}" stroke-width="4"/><circle cx="-90" cy="-30" r="32" fill="#333" stroke="${K}" stroke-width="5"/><circle cx="100" cy="-30" r="32" fill="#333" stroke="${K}" stroke-width="5"/><circle cx="-90" cy="-30" r="12" fill="#aaa"/><circle cx="100" cy="-30" r="12" fill="#aaa"/>${o.light?`<path d="M170,-75 L520,-140 L520,10Z" fill="#fff6b0" opacity=".45"/>`:''}<rect x="152" y="-84" width="18" height="14" rx="4" fill="#ffe27a" stroke="${K}" stroke-width="3"/></g>`}
// ================= kirpi (Erinaceus europaeus) =================
const HS='#6b4a32',HT='#e9d9b6',HF='#d9a87a',HB='#c08a5e',HPK='#f6b8b4';
const f1=v=>v.toFixed(1);
// yandan kirpi (sağa bakar). origin: ayak altı. o: walk, sniff, closed, baby, sp(diken boyu 0-1), white, mix, under, fat, foam, foamBack, flip, op, eat
function hog(x,y,s,t,o={}){const baby=o.baby,skin=baby?HPK:HF,bel=baby?lc(HPK,'#ffffff',.2):HB;const sp=o.sp==null?1:o.sp;const fat=o.fat||1;
 const scol=o.white?'#f6f2ea':o.mix?'#8a6a4a':HS;
 const wq=o.walk?Math.sin(t*o.walk*9):0;let g='';
 // bacaklar
 [[-62,1],[-28,-1],[34,1],[66,-1]].forEach(([lx,d])=>{const dx=wq*d*9;g+=`<path d="M${lx},-30 L${lx+dx},-4" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M${lx},-30 L${lx+dx},-4" stroke="${baby?HPK:'#5a3a26'}" stroke-width="11" stroke-linecap="round"/>`});
 // gövde
 const cx=-5,cy=-58,rx=108*fat,ry=56;
 g+=`<ellipse cx="${cx}" cy="${cy+4}" rx="${rx}" ry="${ry-4}" fill="${bel}" stroke="${K}" stroke-width="${SW}"/>`;
 if(sp>0){const L=30*sp,N=34;let pts=[];for(let i=0;i<=N*2;i++){const th=(198-i*(176/(N*2)))*Math.PI/180;const out=i%2?L:0;const bx=cx+(rx+6)*Math.cos(th),by=cy-(ry+12)*Math.sin(th);const nx=Math.cos(th),ny=-Math.sin(th);pts.push([bx+nx*out-(i%2?L*.35:0),by+ny*out])}
  const inner=[];for(let i=0;i<=12;i++){const th=(18+i*(180/12))*Math.PI/180;inner.push([cx+rx*.55*Math.cos(th),cy+6-ry*.35*Math.sin(th)])}
  g+=`<path d="M${pts.map(p=>f1(p[0])+','+f1(p[1])).join(' L')} L${inner.map(p=>f1(p[0])+','+f1(p[1])).join(' L')}Z" fill="${scol}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  // doku
  let tx='';for(let i=0;i<16;i++){const th=(40+i*9)*Math.PI/180,r1=.45+((i*37)%5)*.08;const ax=cx+rx*r1*Math.cos(th),ay=cy-ry*r1*1.1*Math.sin(th);tx+=`M${f1(ax)},${f1(ay)} l${-14},${-10}`}
  g+=`<path d="${tx}" stroke="${o.white?'#d8d0c0':o.mix?'#f6f2ea':HT}" stroke-width="5" stroke-linecap="round" opacity=".9"/>`;
  if(o.mix){let w='';for(let i=0;i<12;i++){const th=(30+i*13)*Math.PI/180;w+=`M${f1(cx+(rx+4)*Math.cos(th))},${f1(cy-(ry+10)*Math.sin(th))} l${f1(Math.cos(th)*L*.9-8)},${f1(-Math.sin(th)*L*.9)}`}g+=`<path d="${w}" stroke="#2a1a10" stroke-width="6" stroke-linecap="round"/>`}
  if(o.foamBack){const fb=cl(o.foamBack);for(let i=0;i<9;i++){const th=(40+i*14)*Math.PI/180;if(i/9<fb)g+=`<circle cx="${f1(cx+rx*.8*Math.cos(th))}" cy="${f1(cy-ry*.95*Math.sin(th))}" r="${12+i%3*4}" fill="#fff" stroke="${K}" stroke-width="3"/>`}}}
 else if(o.under){let u='';for(let i=0;i<14;i++){const th=(30+i*9)*Math.PI/180;u+=`M${f1(cx+rx*.8*Math.cos(th))},${f1(cy-ry*.8*Math.sin(th))} l${-10},${-7}`}g+=`<path d="${u}" stroke="#d98a8a" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 4"/>`}
 // kafa
 const sn=o.sniff?Math.sin(t*16)*3:0,ch=o.eat?Math.abs(Math.sin(t*10))*4:0;
 g+=`<path d="M${50*fat},-92 Q${120+sn*.5},-84 ${160+sn},-42 Q${168+sn},-28 ${156+sn},-22 Q${110},${-10+ch} ${50*fat},-18 Q${30*fat},-55 ${50*fat},-92Z" fill="${skin}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 g+=`<circle cx="${163+sn}" cy="-32" r="10" fill="${K}"/><circle cx="${160+sn}" cy="-35" r="3" fill="#fff" opacity=".7"/>`;
 g+=`<path d="M${70*fat},-88 q-6,-22 12,-24 q12,4 6,22" fill="${skin}" stroke="${K}" stroke-width="4"/>`;
 if(o.closed)g+=`<path d="M98,-58 q9,6 18,0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 else g+=`<circle cx="108" cy="-58" r="8" fill="${K}"/><circle cx="110" cy="-61" r="2.6" fill="#fff"/>`;
 if(o.foam){for(let i=0;i<5;i++){const q=((t*.9+i/5)%1);g+=`<circle cx="${150+i*6-q*10}" cy="${-14+q*20}" r="${8-q*3}" fill="#fff" stroke="${K}" stroke-width="2.5" opacity="${(1-q*.6).toFixed(2)}"/>`}g+=`<ellipse cx="145" cy="-14" rx="10" ry="7" fill="#e8707a" stroke="${K}" stroke-width="3"/>`}
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
// top olmuş kirpi. origin: alt orta. o: peek, rot, roll
function hogBall(x,y,s,t,o={}){const r=82,N=44;let pts=[];for(let i=0;i<N*2;i++){const th=i*Math.PI/N;const rr=i%2?r+26:r;pts.push([f1(rr*Math.cos(th)),f1(rr*Math.sin(th))])}
 let g=`<circle r="${r}" fill="${HB}" stroke="${K}" stroke-width="${SW}"/><path d="M${pts.map(p=>p.join(',')).join(' L')}Z" fill="${HS}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 let tx='';for(let i=0;i<14;i++){const th=i*Math.PI/7+.3,rr=30+(i%3)*18;tx+=`M${f1(rr*Math.cos(th))},${f1(rr*Math.sin(th))} l-10,-8`}g+=`<path d="${tx}" stroke="${HT}" stroke-width="5" stroke-linecap="round"/>`;
 if(o.peek)g+=`<path d="M40,60 Q70,70 92,58 Q96,72 80,80 Q56,86 36,74Z" fill="${HF}" stroke="${K}" stroke-width="4"/><circle cx="92" cy="64" r="6" fill="${K}"/>`;
 const rot=o.roll?t*o.roll*180:(o.rot||0);
 return `<g transform="translate(${x},${y-(r+20)*s}) scale(${s}) rotate(${f1(rot)})">${g}</g>`}
// kirpinin top olma geçişi: p 0 => normal, 1 => top
function hogRoll(x,y,s,t,p,o={}){if(p<=0)return hog(x,y,s,t,o);if(p>=1)return hogBall(x+20*s,y,s,t,o);
 return `<g opacity="${f1(1-p)}">${hog(x,y,s*(1-p*.25),t,o)}</g><g opacity="${f1(p)}">${hogBall(x+20*s,y,s*(.6+p*.4),t,o)}</g>`}
function fox(x,y,s,t,o={}){const F='#e8783a',W2='#fff4e6',wq=o.walk?Math.sin(t*o.walk*8):0;let g='';
 g+=`<path d="M-90,-120 Q-200,-170 -250,-100 Q-230,-60 -150,-80 Q-110,-90 -90,-100Z" fill="${F}" stroke="${K}" stroke-width="${SW}"/><path d="M-250,-100 Q-232,-70 -205,-78 Q-215,-112 -236,-122Z" fill="${W2}" stroke="${K}" stroke-width="4"/>`;
 [[-70,1],[-40,-1],[60,1],[90,-1]].forEach(([lx,d])=>{const dx=wq*d*14;g+=`<path d="M${lx},-90 L${lx+dx},-6" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M${lx},-90 L${lx+dx},-6" stroke="#4a2a1a" stroke-width="13" stroke-linecap="round"/>`});
 g+=`<ellipse cx="10" cy="-115" rx="120" ry="48" fill="${F}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="40" cy="-95" rx="70" ry="20" fill="${W2}"/>`;
 g+=`<path d="M110,-190 L122,-240 L148,-196Z M150,-196 L176,-236 L182,-186Z" fill="${F}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 g+=`<path d="M95,-150 Q110,-205 170,-195 Q200,-180 250,-150 Q255,-138 240,-134 Q180,-120 120,-112 Q90,-120 95,-150Z" fill="${F}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M140,-130 Q190,-128 240,-136 Q200,-112 140,-116Z" fill="${W2}"/>`;
 g+=`<circle cx="250" cy="-146" r="9" fill="${K}"/>`;
 g+=o.ouch?`<path d="M168,-170 l14,8 l-14,8" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`:`<ellipse cx="176" cy="-166" rx="7" ry="9" fill="${K}"/><circle cx="178" cy="-169" r="2.5" fill="#fff"/>`;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})">${g}</g>`}
function beetle(x,y,s,r=0){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M-30,-10 l-22,-12 M-30,10 l-22,12 M0,-28 l0,-18 M0,28 l0,18 M28,-14 l18,-14 M28,14 l18,14" stroke="${K}" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="40" ry="30" fill="#2f6f5a" stroke="${K}" stroke-width="5"/><path d="M-6,-30 L-6,30" stroke="${K}" stroke-width="4"/><circle cx="46" cy="0" r="16" fill="#233" stroke="${K}" stroke-width="5"/><ellipse cx="-20" cy="-12" rx="10" ry="5" fill="#fff" opacity=".4"/></g>`}
function worm(x,y,s,t,o={}){const w=Math.sin(t*4)*10;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-80,0 Q-40,${-30+w} 0,0 T80,0" fill="none" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M-80,0 Q-40,${-30+w} 0,0 T80,0" fill="none" stroke="${o.c||'#e88a8a'}" stroke-width="20" stroke-linecap="round"/><circle cx="84" cy="-4" r="3.5" fill="${K}"/></g>`}
function cater(x,y,s,t){let g='';for(let i=0;i<6;i++){const yy=Math.sin(t*5+i*.8)*6;g+=`<circle cx="${-60+i*24}" cy="${yy}" r="18" fill="${i%2?'#8ccf4a':'#a4e05a'}" stroke="${K}" stroke-width="4"/>`}g+=`<circle cx="88" cy="${Math.sin(t*5+4.8)*6-4}" r="20" fill="#f2c94c" stroke="${K}" stroke-width="4"/><circle cx="94" cy="-8" r="4" fill="${K}"/>`;return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function slug(x,y,s,t){const st=Math.sin(t*3)*6;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-90,10 Q-60,-34 20,-30 Q70,-30 80,0 Q86,14 60,14 Z" fill="#c9a26a" stroke="${K}" stroke-width="5"/><path d="M60,-20 L78,${-60+st} M70,-14 L96,${-50-st}" stroke="${K}" stroke-width="6" stroke-linecap="round"/><circle cx="78" cy="${-62+st}" r="6" fill="${K}"/><circle cx="96" cy="${-52-st}" r="6" fill="${K}"/></g>`}
function leaf(x,y,s,r,c='#8fbf4a'){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M-40,0 Q0,-30 40,0 Q0,30 -40,0Z" fill="${c}" stroke="${K}" stroke-width="4"/><path d="M-36,0 L36,0" stroke="${K}" stroke-width="2.5"/></g>`}
function bush(x,y,s,c='#4f9a4a'){const d=lc(c,'#000000',.2);return `<g transform="translate(${x},${y}) scale(${s})"><circle cx="-90" cy="-60" r="70" fill="${d}" stroke="${K}" stroke-width="5"/><circle cx="90" cy="-60" r="70" fill="${d}" stroke="${K}" stroke-width="5"/><circle cx="0" cy="-100" r="95" fill="${c}" stroke="${K}" stroke-width="5"/><rect x="-150" y="-30" width="300" height="34" fill="${d}"/><path d="M-160,4 H160" stroke="${K}" stroke-width="5"/></g>`}
function leafPile(x,y,s,o={}){const C=o.autumn?['#e0893a','#c9602e','#e8b54a','#a8542a']:['#8fbf4a','#c9a24a','#7a9a3a','#a8803a'];let g=`<ellipse cx="0" cy="-50" rx="190" ry="80" fill="#7a5232" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<22;i++){const a=i*2.4,r=40+(i*29)%130;g+=leaf(Math.cos(a)*r*.9,-60-Math.abs(Math.sin(a))*r*.45,.75,(i*47)%180,C[i%4])}
 if(o.snow)g+=`<path d="M-180,-70 Q-120,-150 0,-140 Q130,-150 185,-70 Q120,-95 0,-100 Q-110,-95 -180,-70Z" fill="#fff" stroke="${K}" stroke-width="4"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function fence(x0,x1,y,o={}){let g='';for(let x=x0;x<x1;x+=90)g+=`<path d="M${x},${y} V${y-200} l35,-30 l35,30 V${y}Z" fill="#c99a62" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 g+=`<rect x="${x0-20}" y="${y-160}" width="${x1-x0+20}" height="26" fill="#b0824e" stroke="${K}" stroke-width="5"/><rect x="${x0-20}" y="${y-70}" width="${x1-x0+20}" height="26" fill="#b0824e" stroke="${K}" stroke-width="5"/>`;
 if(o.hole)g+=`<path d="M${o.hole-70},${y} V${y-75} Q${o.hole},${y-140} ${o.hole+70},${y-75} V${y}Z" fill="#3a5a2a" stroke="${K}" stroke-width="5"/>`;return g}
function garden(t,o={}){const n=o.night,au=o.autumn,wi=o.winter,spr=o.spring;
 let g=`<rect width="1280" height="720" fill="${n?(wi?'#2a3450':'#1d2a4a'):au?'#ffc98a':wi?'#dfe9f2':'#9fd8f5'}"/>`;
 if(n)g+=moon(1080,110,44)+stars(t,30);else g+=`<circle cx="1080" cy="110" r="56" fill="#fff0a0" stroke="${K}" stroke-width="4"/>`;
 if(o.fence)g+=fence(-40,1320,470);
 g+=`<path d="M0,450 Q320,430 640,448 T1280,440 V720 H0Z" fill="${wi?'#f4f8fc':n?'#2f5a34':au?'#9a9a3a':'#7cc45a'}" stroke="${K}" stroke-width="5"/>`;
 if(!o.nobush){const bc=n?'#2e5a3a':au?'#c9802e':wi?'#6a8a7a':'#4f9a4a';g+=bush(110,470,.9,bc)+bush(1170,470,1,bc)}
 if(!wi)for(let i=0;i<14;i++){const gx=40+i*92+(i%2)*20,gy=500+(i*53)%170;g+=`<path d="M${gx},${gy} l-8,-22 M${gx},${gy} l0,-26 M${gx},${gy} l8,-22" stroke="${n?'#1e3e24':au?'#6a6a2a':'#4f9a3a'}" stroke-width="5" stroke-linecap="round"/>`}
 if(spr)for(let i=0;i<9;i++){const fx=90+i*135,fy=520+(i*71)%150;g+=`<circle cx="${fx}" cy="${fy}" r="14" fill="${['#ff8fb0','#ffd34d','#fff'][i%3]}" stroke="${K}" stroke-width="4"/><circle cx="${fx}" cy="${fy}" r="5" fill="#f2a33a"/>`}
 if(au)for(let i=0;i<10;i++){const q=((t*.12+i*.1)%1);g+=leaf((i*137)%1280+Math.sin(t+i)*30,-20+q*760,.6,t*60+i*40,['#e0893a','#c9602e','#e8b54a'][i%3])}
 if(o.snow)for(let i=0;i<40;i++){const q=((t*.08+i*.025)%1);g+=`<circle cx="${(i*197)%1280+Math.sin(t+i)*20}" cy="${-10+q*740}" r="${4+i%3*2}" fill="#fff" stroke="#9ab" stroke-width="1"/>`}
 return g}
function nestIn(t){let g=`<rect width="1280" height="720" fill="#4a3424"/>`;for(let i=0;i<16;i++)g+=`<circle cx="${(i*197)%1280}" cy="${(i*131)%720}" r="${60+i%4*30}" fill="#5a4030" opacity=".7"/>`;
 for(let i=0;i<26;i++){const a=i/26*Math.PI*2;g+=leaf(640+Math.cos(a)*700,380+Math.sin(a)*400,1.6,a*57+90,['#8a6a3a','#a8803a','#6a7a3a'][i%3])}
 g+=`<ellipse cx="640" cy="640" rx="560" ry="70" fill="#6a4a2e" stroke="${K}" stroke-width="5"/>`;return g}
function notes(x,y,t,a,txt){if(t<a)return '';let g='';for(let i=0;i<3;i++){const q=((t-a)*.6+i/3)%1;g+=`<text x="${x+i*40-q*30}" y="${y-q*120}" font-size="${44-q*14}" fill="#ffd34d" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${f1(1-q)}" text-anchor="middle">${txt}</text>`}return g}
function smell(x1,y1,x2,y2,t,a){if(t<a)return '';let g='';for(let i=0;i<3;i++){const q=((t-a)*.5+i/3)%1;const xx=lerp(x1,x2,q),yy=lerp(y1,y2,q);g+=`<path d="M${xx},${yy} q15,-18 30,0 t30,0" fill="none" stroke="#bff0d8" stroke-width="7" stroke-linecap="round" opacity="${f1(Math.sin(Math.PI*q))}"/>`}return g}
function thermo(x,y,s,lv,col='#5fb7e8'){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-22" y="-220" width="44" height="220" rx="22" fill="#fff" stroke="${K}" stroke-width="5"/><circle cx="0" cy="20" r="38" fill="${col}" stroke="${K}" stroke-width="5"/><rect x="-11" y="${-200*lv}" width="22" height="${200*lv+10}" fill="${col}"/></g>`}
function fridge(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-320" width="180" height="320" rx="20" fill="#eef4fa" stroke="${K}" stroke-width="6"/><path d="M-90,-200 H90" stroke="${K}" stroke-width="5"/><rect x="56" y="-280" width="12" height="50" rx="6" fill="#aab"/><rect x="56" y="-170" width="12" height="70" rx="6" fill="#aab"/><text x="0" y="-235" text-anchor="middle" font-size="46" fill="#5fb7e8">❄</text></g>`}
function sugar(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-70,0 V-200 L-50,-230 H50 L70,-200 V0Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><rect x="-70" y="-150" width="140" height="70" fill="#5fa8e8" stroke="${K}" stroke-width="4"/><text y="-102" text-anchor="middle" font-size="40" fill="#fff">ŞEKER</text><text y="-40" text-anchor="middle" font-size="34" fill="${K}">1 kg</text></g>`}
function bowl(x,y,s,c='#7fc8ff'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-90,-30 Q-80,10 0,14 Q80,10 90,-30Z" fill="#d97a5a" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="-30" rx="90" ry="18" fill="${c}" stroke="${K}" stroke-width="5"/></g>`}
function milk(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-50,0 V-150 L-30,-190 V-220 H30 V-190 L50,-150 V0Z" fill="#fff" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><rect x="-50" y="-120" width="100" height="60" fill="#8ec5ff" stroke="${K}" stroke-width="4"/><text y="-80" text-anchor="middle" font-size="30" fill="${K}">SÜT</text></g>`}
function quill(x,y,s,r=0){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M-300,0 Q-300,-22 -220,-24 L260,-8 L320,0 L260,8 L-220,24 Q-300,22 -300,0Z" fill="${HS}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M120,-12 L320,0 L120,12Z" fill="${HT}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M-250,0 H200" stroke="#8a6a4a" stroke-width="5"/></g>`}
function road(t){return `<rect x="0" y="560" width="1280" height="110" fill="#4a4a52" stroke="${K}" stroke-width="5"/><path d="M0,615 H1280" stroke="#fff" stroke-width="8" stroke-dasharray="50 40"/>`}
function wall(x,y,w,h){let g=`<rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="#c9b8a0" stroke="${K}" stroke-width="5"/>`;for(let j=0;j<h/40;j++)for(let i=0;i<w/80;i++)g+=`<rect x="${x+i*80+(j%2)*40-40}" y="${y-h+j*40}" width="80" height="40" fill="none" stroke="#9a8a70" stroke-width="3"/>`;return `<g><defs><clipPath id="wc${x}"><rect x="${x}" y="${y-h}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#wc${x})">${g}</g><rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="none" stroke="${K}" stroke-width="5"/></g>`}
function bigHeart(x,y,s,t,bpm){const b=1+Math.max(0,Math.sin(t*bpm/60*Math.PI*2))*.08;return `<g transform="translate(${x},${y}) scale(${f1(s*b*10)/10})"><path d="M0,60 C-120,-20 -80,-120 0,-60 C80,-120 120,-20 0,60Z" fill="#ff6b7a" stroke="${K}" stroke-width="6"/></g>`}
function LBL(t){const L=[[2,'GİRİŞ'],[10,'SEVİYE 1'],[16,'SEVİYE 2'],[23,'SEVİYE 3'],[25,'SEVİYE 4'],[31,'SEVİYE 5'],[35,'SEVİYE 6'],[38,'SEVİYE 7'],[42,'SEVİYE 8'],[50,'SEVİYE 9'],[55,'SEVİYE 10']];for(const [n,l] of L)if(t<B(n))return l;return 'FİNAL'}
const YL='#ffd34d',RD='#ffb3b3',GR='#bff0d8';
// ================= sahneler =================
function sIntro(t){let g=garden(t,{night:1});g+=hog(620,640,1.6,t,{sniff:1});g+=big('KİRPİ',640,170,110,t,W(1,'kirpi'),YL);return g}
function babies(t,o={}){let g='';const P=[[430,560,0],[560,600,1],[700,590,2],[830,560,3],[640,520,4]];P.forEach(([x,y,i])=>{g+=hog(x,y+Math.sin(t*2+i)*3,.75,t,{baby:1,closed:!o.open,sp:o.sp||0,white:o.white,mix:o.mix,flip:i%2,under:o.under})});return g}
function sNest(t){const n=at(t);let g='';
 if(n===2){g+=garden(t,{night:1,nobush:1});g+=bush(640,520,2.2,'#2e5a3a');g+=leafPile(640,640,1.3);g+=card('YAZ GECESİ',640,110,46,t,W(2,'yaz gecesi'),{bg:YL,until:W(2,'yapraklardan')});if(t>W(2,'yapraklardan'))g+=card('YAPRAKTAN YUVA',640,110,46,t,W(2,'yapraklardan'),{bg:YL})}
 else if(n===3){g+=nestIn(t);g+=babies(t);g+=card('5 KARDEŞ',640,110,48,t,W(3,'dört'),{bg:YL});g+=heart(640,330,1,t,W(3,'sokulup'))}
 else{g+=bgFlat('#ffeef0','#ffdfe4',t);g+=hog(520,560,2,t,{baby:1,closed:1,sp:0});g+=egg(1020,560,2.2,t);g+=card('GÖZLER KAPALI',640,110,44,t,W(4,'gözlerin'),{until:W(4,'ağırlığın')});if(t>W(4,'ağırlığın'))g+=card('YUMURTADAN BİLE HAFİF!',640,110,44,t,W(4,'ağırlığın'),{bg:YL})}
 return g}
function sSpines(t){const n=at(t);let g=bgFlat('#ffeef0','#ffdfe4',t);
 if(n===5){g+=hog(560,580,2.3,t,{baby:1,closed:1,sp:0,under:t>W(5,'derinin')});g+=qmark(1020,300,1.1,t,ST[5]+.2);g+=card('DİKENLER NEREDE?',640,110,46,t,ST[5]+.1,{until:W(5,'derinin')});if(t>W(5,'derinin'))g+=card('DERİNİN ALTINDA SAKLI!',640,110,44,t,W(5,'derinin'),{bg:YL})}
 else if(n===6){const p=ph(t,W(6,'beyaz'),E(6));g+=hog(560,580,2.3,t,{baby:1,closed:1,sp:p*.6,white:1});g+=clock(1060,260,.9,t,ST[6]+.2);g+=card('BEYAZ, YUMUŞAK DİKENLER',640,110,44,t,W(6,'yumuşacık'),{bg:YL})}
 else{g+=hog(560,580,2.3,t,{baby:1,closed:1,sp:.6,white:1});g+=big('~100',1040,330,90,t,W(7,'yüz'),YL);g+=card('HENÜZ BATMIYOR',640,110,46,t,W(7,'batmıyorlar'),{bg:GR});g+=tick(1040,450,.9,t,W(7,'batmıyorlar'))}
 return g}
function sMilk(t){const n=at(t);let g=nestIn(t);
 if(n===8){g+=hog(700,640,1.6,t,{closed:1,flip:1});g+=hog(820,650,.6,t,{baby:1,closed:1,sp:.6,white:1})+hog(960,660,.6,t,{baby:1,closed:1,sp:.6,white:1,flip:1});g+=drop(900,420,.3,'#fff');g+=card('ANNE SÜTÜ',640,110,48,t,W(8,'sütünü'),{bg:YL,until:W(8,'Annen sizi')});if(t>W(8,'Annen sizi')){g+=card('ANNE TEK BAŞINA BÜYÜTÜR',640,110,42,t,W(8,'Annen sizi'),{bg:YL});g+=heart(500,330,1.1,t,W(8,'Annen sizi')+.3)}}
 else{g+=hog(600,600,2,t,{baby:1,closed:1,sp:.75,mix:1});g+=card('2 GÜNLÜK: KOYU DİKENLER',640,110,44,t,ST[9]+.1,{bg:YL});g+=arrow(980,300,800,420,'#ffd34d')}
 return g}
function sSense(t){const n=at(t);let g='';
 if(n===10){g+=nestIn(t);const o=t>W(10,'gözlerin');g+=hog(600,620,2,t,{baby:1,sp:.85,mix:1,closed:!o});if(o)for(let i=0;i<4;i++)g+=spark(780+i*40,330-(i%2)*30,.7,t,W(10,'gözlerin')+i*.12);g+=card('2 HAFTALIK: GÖZLER AÇILIYOR',640,110,42,t,ST[10]+.1,{bg:YL})}
 else if(n===11){g+=nestIn(t);g+=`<rect width="1280" height="720" fill="#000" opacity=".35"/>`;g+=hog(500,620,1.8,t,{baby:1,sp:.85,mix:1,sniff:1});g+=smell(1200,300,820,520,t,W(11,'kokuları'));g+=card('LOŞ AMA KOKULU',640,110,46,t,W(11,'kokuları'),{bg:YL})}
 else if(n===12){g+=bgFlat('#e8fff2','#d4f7e4',t);g+=cam([[ST[12],640,400,1],[E(12),900,430,1.7]],t,hog(560,620,2.2,t,{sniff:1}));g+=big('SÜPER BURUN!',640,150,84,t,W(12,'burnun'),YL)}
 else if(n===13){g+=garden(t,{night:1,nobush:1});g+=`<rect x="0" y="560" width="1280" height="160" fill="#6a4428" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<12;i++)g+=`<circle cx="${(i*113)%1280}" cy="${600+(i*37)%110}" r="${6+i%3*3}" fill="#8a5a38"/>`;g+=hog(500,560,1.2,t,{sniff:1});g+=worm(800,660,.8,t);g+=smell(780,640,700,520,t,W(13,'solucanları'));g+=card('TOPRAĞIN ALTINDAKİ SOLUCAN!',640,110,42,t,W(13,'toprağın'),{bg:YL})}
 else if(n===14){g+=garden(t,{night:1});g+=leafPile(950,660,.9,{autumn:1});g+=beetle(940,560,.8,Math.sin(t*3)*15);g+=hog(440,640,1.3,t,{});g+=waves(780,560,t,ST[14]+.3,{R:160,dir:-1,col:'#ffd34d'});g+=card('KESKİN KULAKLAR',640,110,46,t,W(14,'keskin'),{bg:YL})}
 else{g+=nestIn(t);g+=babies(t,{open:1,sp:.85,mix:1});g+=notes(560,420,t,W(15,'cıvıldıyor'),'♪');g+=notes(800,400,t,W(15,'cıvıldıyor')+.4,'♪');g+=big('CIV CIV!',640,300,80,t,W(15,'cıvıldıyor'),YL);g+=card('SESLİ YAVRULAR',640,110,46,t,ST[15]+.2,{bg:YL})}
 return g}
function line(t,x0,sp,o={}){let g='';const q=(t*sp)%1;const base=lerp(x0,x0+1800,q)-600;g+=hog(base,650,.9,t,{walk:1,...o});for(let i=1;i<=4;i++)g+=hog(base-150-i*110,660,.5,t,{walk:1.2,baby:1,sp:1,mix:1,...o});return g}
function sNight(t){const n=at(t);let g='';
 if(n===16){g+=garden(t,{night:1,nobush:1});g+=bush(300,560,1.6,'#2e5a3a');g+=leafPile(300,650,.9);const p=ph(t,ST[16]+.2,E(16));g+=hog(lerp(420,760,p),650,.9,t,{walk:1});for(let i=0;i<3;i++){const pp=ph(t,W(16,'sen de')+i*.3,E(16)+.6);if(pp>0)g+=hog(lerp(360,600-i*110,pp),660,.5,t,{walk:1.2,baby:1,mix:1})}g+=card('PEŞİNDEN!',640,110,48,t,W(16,'peşinden'),{bg:YL})}
 else if(n===17){g+=garden(t,{night:1});g+=hog(640,650,1.1,t,{baby:1,mix:1,sniff:1});g+=card('3 HAFTALIK: İLK GECE GEZİSİ',640,110,42,t,ST[17]+.1,{bg:YL})}
 else if(n===18){g+=`<rect width="640" height="720" fill="#9fd8f5"/><rect x="640" width="640" height="720" fill="#1d2a4a"/><circle cx="200" cy="140" r="56" fill="#fff0a0" stroke="${K}" stroke-width="4"/>`+moon(1080,140,44)+`<path d="M0,500 H1280 V720 H0Z" fill="#7cc45a" stroke="${K}" stroke-width="5"/><rect x="640" y="500" width="640" height="220" fill="#2f5a34"/><path d="M640,0 V720" stroke="${K}" stroke-width="6"/>`;g+=hogBall(320,640,.9,t,{});g+=big('Zzz',420,380,60,t,W(18,'gündüz'),'#fff');g+=hog(960,650,1,t,{sniff:1});g+=card('GÜNDÜZ UYKU',320,620,34,t,W(18,'gündüz'))+card('GECE UYANIK',960,620,34,t,W(18,'karanlık'),{bg:YL});g+=card('GECE HAYVANI',640,110,48,t,W(18,'gece'),{bg:YL})}
 else if(n===19){g+=garden(t,{night:1});g+=line(t,0,.1);g+=card('ANNENİ İZLE',640,110,48,t,W(19,'izleyerek'),{bg:YL})}
 else if(n===20){g+=bgFlat('#eef9e4','#e0f4d2',t);const it=[[beetle(0,0,1.1),'BÖCEK','böcekler'],[cater(0,0,1,t),'TIRTIL','tırtıllar'],[worm(0,0,.9,t),'SOLUCAN','solucanlar'],[slug(0,0,1,t),'SÜMÜKLÜBÖCEK','sümüklüböcekler']];
  it.forEach(([d,l,w],i)=>{const p=pop(t,W(20,w));if(p<=0)return;const x=190+i*300;g+=`<g transform="translate(${x},380) scale(${p})"><circle r="120" fill="#fffdf6" stroke="${K}" stroke-width="5"/>${d}</g>`;g+=card(l,x,560,30,t,W(20,w))});g+=card('MENÜ',640,110,52,t,ST[20]+.1,{bg:YL})}
 else if(n===21){g+=garden(t,{night:1});g+=hog(560,650,1.4,t,{sniff:1,walk:.3});g+=big('HRR HRR!',960,380,70,t,W(21,'homurdanarak'),YL);g+=card('BURNUNLA ARA',640,110,48,t,ST[21]+.2,{bg:YL})}
 else{g+=garden(t,{night:1,nobush:1});g+=bush(640,600,2.6,'#2e5a3a');g+=hog(640,660,1.2,t,{sniff:1});g+=card('HEDGE = ÇİT',380,250,40,t,W(22,'çit'))+card('HOG = DOMUZ',900,250,40,t,W(22,'domuzu'));g+=card('"HEDGEHOG"',640,110,52,t,W(22,'hedgehog'),{bg:YL});g+=big('HRR!',1060,470,70,t,W(22,'homurdanıyorsun'),YL)}
 return g}
function sAlone(t){const n=at(t);let g=garden(t,{night:1});
 if(n===23){g+=hog(640,650,1.3,t,{});for(let i=0;i<4;i++)g+=spark(500+i*90,380-(i%2)*30,.8,t,W(23,'sertleşmiş')+i*.15);g+=card('6 HAFTALIK',640,110,50,t,ST[23]+.1,{bg:YL,until:W(23,'tek başına')});if(t>W(23,'tek başına'))g+=card('TEK BAŞINA HAZIRSIN!',640,110,46,t,W(23,'tek başına'),{bg:YL})}
 else{const p=ph(t,ST[24]+.3,E(24)+.5);g+=hog(300,650,.9,t,{flip:1})+hog(190,665,.7,t,{flip:1,mix:1})+hog(400,668,.7,t,{flip:1,mix:1});g+=hog(lerp(640,1000,p),650,.9,t,{walk:1});g+=card('GÜLE GÜLE!',640,110,48,t,W(24,'veda'),{bg:YL})}
 return g}
function sFox(t){const n=at(t);let g=garden(t,{night:1});
 if(n===25){const p=ph(t,W(25,'tilki'),E(25)+.4);g+=hog(380,650,1,t,{});g+=fox(lerp(1500,1060,p),660,.9,t,{flip:1,walk:p<1?1:0});g+=card('TİLKİ!',640,110,56,t,W(25,'tilki'),{bg:RD})}
 else if(n===26){const p=ph(t,ST[26],E(26));g+=hog(380,650,1,t,{});g+=fox(lerp(1060,900,p),660,.9,t,{flip:1,walk:.6});g+=xmark(380,420,.7,t,W(26,'kaçmaya'));g+=card('KAÇMIYORSUN',640,110,48,t,W(26,'kaçmaya'),{bg:YL})}
 else if(n===27){const p=ph(t,W(27,'çekip'),W(27,'top')+.4);g+=hogRoll(380,650,1,t,p);g+=fox(900,660,.9,t,{flip:1});g+=card('GÜÇLÜ SIRT KASI',640,110,46,t,W(27,'güçlü'),{bg:YL,until:W(27,'top')});if(t>W(27,'top'))g+=card('HOOP, TOP OL!',640,110,48,t,W(27,'top'),{bg:YL})}
 else if(n===28){g+=hogBall(420,650,1.2,t,{});g+=fox(950,660,.9,t,{flip:1});g+=card('DİKENLİ TOP!',640,110,52,t,ST[28]+.1,{bg:YL})}
 else if(n===29){const d=W(29,'Ay'),q=ph(t,d+.5,E(29)+.5);g+=hogBall(420,650,1.2,t,{});g+=fox(t<d?lerp(950,700,ph(t,ST[29],d)):lerp(700,1600,q),660,.9,t,{flip:1,ouch:t>d,walk:t>d+.5?1.5:0});g+=big('AY!',760,330,100,t,d,RD);g+=card('TİLKİ VAZGEÇTİ',640,110,46,t,W(29,'vazgeçip'),{bg:GR})}
 else{g+=hogBall(640,650,1.5,t,{peek:t>W(30,'karnın')&&t<W(30,'Tehlike')});g+=clock(1040,330,.9,t,W(30,'sabırla'));g+=card('YÜZÜN VE KARNIN GÜVENDE',640,110,42,t,W(30,'karnın'),{bg:GR,until:W(30,'Tehlike')});if(t>W(30,'Tehlike'))g+=card('SABIRLA BEKLE',640,110,46,t,W(30,'Tehlike'),{bg:YL})}
 return g}
function sQuill(t){const n=at(t);let g='';
 if(n===31){g+=bgFlat('#fff6e8','#ffeccc',t);g+=quill(640,330,1.4);const a=W(31,'saçların'),b=W(31,'tırnakların');g+=card('SAÇ',300,560,40,t,a)+card('TIRNAK',640,560,40,t,b)+card('DİKEN',980,560,40,t,W(31,'aynı'));g+=card('HEPSİ KERATİN!',640,110,48,t,W(31,'keratinden'),{bg:YL})}
 else if(n===32){g+=bgFlat('#fff6e8','#ffeccc',t);g+=`<g transform="translate(640,380)"><rect x="-420" y="-110" width="840" height="220" rx="110" fill="${HS}" stroke="${K}" stroke-width="7"/><rect x="-390" y="-80" width="780" height="160" rx="80" fill="#f2e4c8" stroke="${K}" stroke-width="4"/>${[...Array(26)].map((_,i)=>`<circle cx="${-360+(i*61)%720}" cy="${-50+(i*37)%100}" r="${12+i%3*6}" fill="#fff" stroke="#b8a888" stroke-width="3"/>`).join('')}</g>`;g+=card('İÇİ HAVA DOLU',640,110,48,t,W(32,'hava'),{bg:YL});g+=card('HAFİF',420,620,40,t,W(32,'hafif'))+card('SAĞLAM',860,620,40,t,W(32,'sağlam'),{bg:GR})}
 else if(n===33){g+=garden(t,{night:1});g+=wall(140,560,300,180);const d=W(33,'düşersen'),p=ph(t,d,d+1);if(t<d)g+=hog(280,380,.8,t,{});else g+=hogBall(lerp(320,660,p),lerp(380,650,Math.pow(p,1.6)),.8,t,{roll:p<1?2:0});if(p>=1)g+=ring(680,650,t,d+1,'#fff',120);g+=card('DİKENLER DARBEYİ YUMUŞATIR',640,110,42,t,W(33,'darbeyi'),{bg:YL})}
 else{g+=garden(t,{night:1});g+=hog(600,650,1.7,t,{});const c=Math.round(lerp(0,5000,ph(t,W(34,'beş bin'),W(34,'yedi bin'))));const done=t>W(34,'yedi bin');g+=big(done?'5000-7000':String(c),640,240,96,t,W(34,'beş bin'),YL);g+=card('YETİŞKİN KİRPİ',640,110,46,t,ST[34]+.1)}
 return g}
function sAnoint(t){const n=at(t);let g=garden(t,{night:1});
 if(n===35){g+=hog(560,650,1.6,t,{foam:t>W(35,'yalayıp')});g+=smell(1150,520,900,560,t,ST[35]+.3);g+=card('YENİ BİR KOKU',640,110,46,t,W(35,'yeni'),{bg:YL,until:W(35,'köpük')});if(t>W(35,'köpük'))g+=card('AĞZINDA KÖPÜK!',640,110,46,t,W(35,'köpük'),{bg:YL})}
 else if(n===36){g+=hog(560,650,1.6,t,{foam:1,foamBack:ph(t,ST[36],E(36))});g+=card('KÖPÜĞÜ DİKENLERE SÜR',640,110,44,t,ST[36]+.1,{bg:YL})}
 else{g+=hog(560,650,1.6,t,{foamBack:1});g+=qmark(1020,330,1.2,t,ST[37]+.2);g+=card('BİLİM İNSANLARI ARAŞTIRIYOR',640,110,40,t,W(37,'Bilim'),{bg:GR,until:W(37,'kokunu')});if(t>W(37,'kokunu'))g+=card('KOKUNU SAKLAMAK İÇİN Mİ?',640,110,42,t,W(37,'kokunu'),{bg:GR})}
 return g}
function sTrip(t){const n=at(t);let g='';
 if(n===38){g+=garden(t,{night:1});const p=ph(t,ST[38]+.3,E(38)+.5);g+=`<path d="M120,650 Q640,560 1160,650" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="16 14"/>`;g+=hog(lerp(120,1100,p),650-Math.sin(Math.PI*p)*70,.6,t,{walk:1});g+=ruler(240,1040,300,t,W(38,'iki kilometre'),'~2 KM');g+=card('BİR GECEDE',640,110,48,t,ST[38]+.1,{bg:YL})}
 else if(n===39){const q=(t*.08)%1;g+=garden(t,{night:1,nobush:1});const ox=-q*1280;g+=`<g transform="translate(${ox},0)">${bush(200,470,.9,'#2e5a3a')+bush(900,470,1,'#2e5a3a')+bush(1480,470,.9,'#2e5a3a')+bush(2180,470,1,'#2e5a3a')}${[...Array(8)].map((_,i)=>beetle(300+i*320,600+(i%2)*50,.4,i*40)).join('')}</g>`;g+=hog(560,650,1,t,{walk:1});g+=card('KOCA BİR YOLCULUK!',640,110,46,t,ST[39]+.1,{bg:YL,until:W(39,'Yol boyunca')});if(t>W(39,'Yol boyunca'))g+=card('YÜZLERCE BÖCEK',640,110,46,t,W(39,'Yol boyunca'),{bg:YL})}
 else if(n===40){const c=t>W(40,'tırmanabiliyorsun');if(!c){g+=bgFlat('#bfe8ff','#a8dcfa',t);g+=`<rect x="0" y="430" width="1280" height="290" fill="#5fb7e8" stroke="${K}" stroke-width="5"/>`;g+=hog(600,520+Math.sin(t*3)*6,1.2,t,{walk:1.5});g+=`<rect x="0" y="470" width="1280" height="250" fill="#5fb7e8" opacity=".75"/>`;for(let i=0;i<5;i++)g+=`<path d="M${(i*260+t*60)%1400-100},450 q30,-16 60,0 t60,0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;g+=card('YÜZEBİLİRSİN',640,110,48,t,W(40,'yüzebiliyor'),{bg:YL})}
  else{g+=garden(t,{night:1});g+=wall(500,650,320,170);const p=ph(t,W(40,'tırmanabiliyorsun'),E(40)+.5);g+=`<g transform="rotate(${f1(-50*Math.sin(Math.PI*cl(p*1.3)))} 520 640)">${hog(lerp(380,560,p),lerp(650,480,p),.8,t,{walk:1})}</g>`;g+=card('TIRMANABİLİRSİN',640,110,48,t,W(40,'tırmanabiliyorsun'),{bg:YL})}}
 else{g+=garden(t,{night:1});g+=leafPile(820,670,1,{autumn:1});const dg=t<W(41,'taşın');if(dg){g+=hog(560,660,1.2,t,{sniff:1});for(let i=0;i<4;i++){const q=((t*1.5+i/4)%1);g+=leaf(720+q*120,620-Math.sin(q*3)*120,.5,q*300,'#e0893a')}}else{g+=`<path d="M840,660 Q860,560 980,560 Q1100,570 1110,660Z" fill="#9a9aa2" stroke="${K}" stroke-width="5"/>`;g+=hog(700,660,1.2,t,{sniff:1});g+=beetle(1150,640,.5,30)}g+=card(dg?'YAPRAKLARI EŞELE':'TAŞIN ALTINA BAK',640,110,46,t,dg?W(41,'yaprak'):W(41,'taşın'),{bg:YL})}
 return g}
function sWinter(t){const n=at(t);let g='';
 if(n===42){g+=garden(t,{autumn:1});g+=hog(640,650,1.3,t,{sniff:1});g+=card('4 AYLIK: SONBAHAR',640,110,46,t,ST[42]+.1,{bg:YL,until:W(42,'böcekler')});if(t>W(42,'böcekler'))g+=card('BÖCEKLER AZALIYOR',640,110,46,t,W(42,'böcekler'),{bg:RD})}
 else if(n===43){g+=garden(t,{autumn:1});const f=1+ph(t,ST[43]+.3,W(43,'yağla'))*.35;g+=hog(560,650,1.3,t,{fat:f,eat:1});g+=worm(940,670,.6,t)+beetle(1060,620,.5,20);g+=card('YE, YE, ŞİŞMANLA!',640,110,46,t,ST[43]+.1,{bg:YL,until:W(43,'yağla')});if(t>W(43,'yağla'))g+=card('KIŞIN YAĞINLA YAŞA',640,110,46,t,W(43,'yağla'),{bg:YL})}
 else if(n===44){g+=garden(t,{autumn:1});const p=ph(t,ST[44],E(44));g+=`<g opacity="${f1(p)}">${leafPile(760,660,1.3,{autumn:1})}</g>`;g+=hog(380,650,1,t,{walk:p<1?1:0});g+=card('KIŞ YUVASI',640,110,48,t,W(44,'kış yuvası'),{bg:YL})}
 else if(n===45){g+=garden(t,{winter:1,night:1,snow:1});g+=leafPile(640,660,1.6,{autumn:1,snow:1});g+=big('Zzz',780,380,70,t,W(45,'uykusuna'),'#fff');g+=card('KIŞ UYKUSU',640,110,50,t,W(45,'kış uykusuna'),{bg:YL})}
 else if(n===46){g+=bgFlat('#e6f4ff','#d6ecff',t);g+=hogBall(420,620,1.3,t,{});g+=thermo(780,560,1.2,lerp(.75,.12,ph(t,ST[46]+.2,E(46))));g+=fridge(1040,640,1);g+=card('BUZDOLABI KADAR SOĞUK',640,110,44,t,W(46,'buzdolabının'),{bg:'#cfe9ff'})}
 else if(n===47){g+=bgFlat('#fff0f0','#ffe0e0',t);const sl=t>W(47,'artık');g+=bigHeart(430,380,1.8,t,sl?20:190);g+=big(sl?'20':'190',880,360,140,t,sl?W(47,'artık'):W(47,'yüz doksan'),sl?'#bff0ff':RD);g+=card('DAKİKADA KALP ATIŞI',880,500,34,t,ST[47]+.3);g+=card(sl?'YAVAŞ, ÇOK YAVAŞ':'NORMALDE HIZLI',640,110,46,t,sl?W(47,'artık'):ST[47]+.1,{bg:sl?GR:YL})}
 else if(n===48){g+=garden(t,{winter:1,night:1,snow:1});g+=leafPile(640,660,1.6,{autumn:1,snow:1});g+=clock(1040,330,.9,t,W(48,'dakikalarca'));g+=card('ENERJİNİ SAKLA',640,110,48,t,W(48,'enerjini'),{bg:YL})}
 else{g+=garden(t,{spring:1});g+=leafPile(380,660,.9);const w=t>ST[49]+1;g+=hog(w?720:560,650,1.3,t,{closed:!w,walk:0});if(t>W(49,'karnın'))g+=big('GURRR!',1000,380,70,t,W(49,'karnın'),YL);g+=card('BAHAR GELDİ, UYAN!',640,110,46,t,ST[49]+.1,{bg:GR})}
 return g}
function sAdult(t){const n=at(t);let g='';
 if(n===50){g+=garden(t,{spring:1});g+=hog(640,650,1.6,t,{});for(let i=0;i<5;i++)g+=spark(420+i*110,330-(i%2)*40,.9,t,ST[50]+.5+i*.15);g+=card('NEREDEYSE 1 YAŞINDA',640,110,46,t,ST[50]+.1,{bg:YL})}
 else if(n===51){g+=garden(t,{night:1});g+=hog(520,650,1.3,t,{sniff:1,eat:1});g+=beetle(880,620,.6,Math.sin(t*3)*20)+worm(1040,680,.6,t);g+=card('AV ZAMANI!',640,110,50,t,W(51,'avına'),{bg:YL})}
 else if(n===52){g+=bgFlat('#fff8ec','#ffefd6',t);g+=hog(480,620,1.4,t,{});g+=sugar(960,620,1.1);g+=card('~1 KİLO',640,110,52,t,W(52,'kiloya'),{bg:YL});g+=card('BİR PAKET ŞEKER KADAR',960,680,32,t,W(52,'paket'))}
 else if(n===53){g+=garden(t,{night:1});g+=hog(520,650,1.2,t,{});g+=hog(820,665,.5,t,{baby:1,sp:1,mix:1})+hog(950,665,.5,t,{baby:1,sp:1,mix:1,flip:1});g+=heart(680,360,1.2,t,W(53,'yavrularına'));g+=card('HİKAYE YENİDEN BAŞLAR',640,110,46,t,W(53,'hikaye'),{bg:YL})}
 else{g+=garden(t,{night:1});g+=hog(560,650,1.3,t,{});g+=clock(1000,360,1,t,ST[54]+.3);g+=card('DOĞADA 2-5 YIL',640,110,50,t,W(54,'iki'),{bg:YL})}
 return g}
const REC=[[sFox,()=>E(28)-.3,'Dikenli'],[sSense,()=>E(13)-.3,'burnuyla'],[sNight,()=>E(19)-.3,'gece gezen'],[sWinter,()=>E(45)-.3,'kışın']];
function sRecap(t){let g=bgFlat('#fff0dc','#ffe4c0',t);
 if(t>ST[56]-.3)REC.forEach((r,i)=>{const d=W(56,r[2]);const p=pop(t,d,.5);if(p<=0)return;const gap=300,ww=270,hh=ww*9/16,x=(1280-4*gap)/2+i*gap+15,y=280;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="14" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[55],{bg:YL});if(t>W(56,'kahraman'))g+=card('KÜÇÜK BİR KAHRAMAN!',640,560,42,t,W(56,'kahraman'),{bg:GR});g+=hog(640,712,.42,t,{walk:1});return g}
function sDanger(t){const n=at(t);let g='';
 if(n===57){g+=garden(t,{night:1});const s2=t>W(57,'bahçe ilaçları'),s3=t>W(57,'azalan');g+=road(t);const q=ph(t,ST[57],E(57));g+=car(lerp(-200,1500,q),660,.8,{light:1});g+=hog(1000,560,.6,t,{});g+=card('ARABALAR',260,250,36,t,W(57,'arabalar'),{bg:RD});if(s2)g+=card('BAHÇE İLAÇLARI',640,250,36,t,W(57,'bahçe ilaçları'),{bg:RD});if(s3)g+=card('AZALAN ÇALILAR',1020,250,36,t,W(57,'azalan'),{bg:RD});g+=card('TEHLİKELER',640,110,48,t,ST[57]+.1,{bg:RD})}
 else if(n===58){g+=garden(t,{night:1,fence:1});g+=hog(640,650,1.3,t,{});g+=heart(400,360,1,t,ST[58]+.3)+heart(880,360,1,t,ST[58]+.5);g+=card('SEN DE YARDIM EDEBİLİRSİN!',640,110,44,t,ST[58]+.1,{bg:GR})}
 else if(n===59){g+=garden(t,{night:1,nobush:1});g+=fence(-40,1320,600,{hole:640});const p=ph(t,W(59,'bahçeden'),E(59)+.4);g+=hog(lerp(300,1000,p),640,.7,t,{walk:p>0&&p<1?1:0});g+=ruler(570,710,660,t,W(59,'on üç'),'13 cm');g+=card('KİRPİ KAPISI',640,110,48,t,W(59,'delik'),{bg:GR})}
 else if(n===60){g+=garden(t,{});g+=leafPile(640,660,1.5,{autumn:1});const pk=t>W(60,'saklanabilirsin');if(pk)g+=hog(860,650,.8,t,{});g+=card('DAĞINIK BİR KÖŞE',640,110,46,t,W(60,'dağınık'),{bg:GR})}
 else{g+=bgFlat('#eef9ff','#dff2ff',t);g+=milk(380,560,1.2);g+=xmark(380,400,1,t,W(61,'süt değil'));g+=bowl(880,560,1.4);g+=tick(880,380,1,t,W(61,'temiz su'));g+=hog(1100,600,.6,t,{flip:1});g+=card('SÜT YOK, SADECE SU',640,110,46,t,W(61,'temiz su'),{bg:GR})}
 return g}
function sFinal(t){const n=at(t);let g='';
 if(n===62){g+=garden(t,{night:1,nobush:1});const sh=Math.sin(t*20)*(t>W(62,'hışırtı')?4:0);g+=`<g transform="translate(${sh},0)">${bush(640,620,2.4,'#2e5a3a')}</g>`;if(t>W(62,'belki'))g+=hog(lerp(560,700,ph(t,W(62,'belki'),E(62))),670,.9,t,{sniff:1});if(t>W(62,'hışırtı'))g+=big('HIŞŞ!',1000,330,70,t,W(62,'hışırtı'),YL)}
 else{const C=[[ST[63],640,420,1],[TOT,640,420,1.15]];g+=cam(C,t,`<rect x="-600" y="-600" width="2480" height="1920" fill="#1d2a4a"/>`+garden(t,{night:1})+hog(640,660,1.6,t,{sniff:1}));g+=card('SEN BİR KİRPİSİN!',640,110,54,t,W(63,'Çünkü'),{bg:YL})}
 return g}
function kartResmi(){const t=3;return `${garden(t,{night:1})}${hog(620,690,1.6,t,{})}${big('SEN BİR KİRPİSİN!',640,150,80,t,0,YL)}`}
const SH=[[0,sIntro],[B(2),sNest,'fade'],[B(5),sSpines,'iris'],[B(8),sMilk,'fade'],[B(10),sSense,'fade'],[B(16),sNight,'push'],[B(23),sAlone,'fade'],[B(25),sFox,'iris'],[B(31),sQuill,'fade'],[B(35),sAnoint,'push'],[B(38),sTrip,'fade'],[B(42),sWinter,'iris'],[B(50),sAdult,'fade'],[B(55),sRecap,'iris'],[B(57),sDanger,'fade'],[B(62),sFinal,'fade']];
