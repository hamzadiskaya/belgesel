// ================= uğur böceği (yedi noktalı, Coccinella septempunctata) =================
const num=n=>Math.round(n).toLocaleString('tr-TR');
const f1=v=>(+v).toFixed(1);
const RED='#e8333f',PALE='#f4e08a',LARV='#3a3a48',ORG='#ff8a1e';
// yandan uğur böceği (sağa bakar). origin gövde ortası, ayaklar y=+44. o: pale(0..1), spots(0..1 görünürlük), open(0..1 kılıf kalkık), fly, walk, legsIn, bleed(0..1), flip, rot, op, c(kabuk rengi)
function lb(x,y,s,t,o={}){const pl=o.pale||0,sp=o.spots==null?1:o.spots,ph0=o.ph||0;const shell=lc(o.c||RED,PALE,pl),spc=lc(K,'#d8c070',pl*(1-sp)+(1-sp)*.0);
 const walk=o.walk?1:0;let g='';
 const legs=(far)=>{let l='';[-34,0,34].forEach((lx,k)=>{const q=Math.sin(t*14+k*2.1+(far?Math.PI:0)+ph0)*walk;
  if(o.legsIn)l+=`<path d="M${lx},22 l${far?6:-6},12" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`;
  else l+=`<path d="M${lx},20 L${f1(lx+(k-1)*10+q*10)},34 L${f1(lx+(k-1)*16+q*16)},${f1(46-(q>0?q*6:0))}" fill="none" stroke="${far?'#444':K}" stroke-width="${far?6:7}" stroke-linecap="round" stroke-linejoin="round"/>`});return l};
 g+=legs(1);
 // kanatlar (zar)
 const op=o.open||0;
 if(op>0){const fa=o.fly?Math.sin(t*55+ph0)*30:0;g+=`<g transform="translate(-10,-30) rotate(${f1(-20-op*20+fa)})" opacity="${f1(Math.min(1,op*1.4))}"><path d="M0,0 C-40,-50 -170,-80 -190,-30 C-196,0 -70,14 0,0Z" fill="#eef8ff" fill-opacity=".7" stroke="${K}" stroke-width="4"/><path d="M-10,-4 C-60,-30 -120,-46 -170,-36" stroke="#9ac4dc" stroke-width="3" fill="none"/></g>`}
 // alt gövde
 g+=`<ellipse cx="0" cy="18" rx="76" ry="16" fill="${K}"/>`;
 // baş
 g+=`<circle cx="80" cy="6" r="30" fill="${K}"/><ellipse cx="66" cy="-14" rx="12" ry="8" fill="#fff" opacity="${f1(1-pl*.3)}"/>`;
 const bl=((t*.35+ph0)%3.3)<.09?.15:1;
 g+=`<ellipse cx="92" cy="2" rx="11" ry="${f1(12*bl)}" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="95" cy="3" r="${f1(6*bl)}" fill="${K}"/><circle cx="97" cy="0" r="2" fill="#fff"/><path d="M98,20 q6,5 12,-2" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 const aw=Math.sin(t*3+ph0)*5;g+=`<path d="M96,-18 q14,-24 ${30+aw},-30" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="${f1(126+aw)}" cy="-48" r="6" fill="${K}"/>`;
 // kabuk (kılıf) - kalkabilir
 let el=`<path d="M-84,18 C-84,-84 84,-84 84,18Z" fill="${shell}" stroke="${K}" stroke-width="${SW}"/>`;
 el+=`<path d="M-50,-50 Q-20,-70 20,-66" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".45"/>`;
 if(sp>0)el+=[[-48,-10,13],[-8,-36,12],[34,-14,13],[-20,4,9],[60,-2,8]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${spc}" opacity="${f1(sp)}"/>`).join('');
 el+=`<path d="M-84,18 L84,18" stroke="${K}" stroke-width="4"/>`;
 g+=`<g transform="rotate(${f1(-op*38)} 70 -20)">${el}</g>`;
 g+=legs(0);
 if(o.bleed){[-34,0,34].forEach((lx,k)=>{const q=((t*1.2+k*.3)%1);g+=`<path d="M${lx},${30+q*24} q8,12 0,20 q-8,-8 0,-20Z" fill="#ffd21e" stroke="${K}" stroke-width="3" opacity="${f1(o.bleed*(1-q*.6))}"/>`})}
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})"${o.op!=null?` opacity="${f1(o.op)}"`:''}>${g}</g>`}
const LG=44;// ayak altı
// yukarıdan uğur böceği (baş yukarıda). o: pale, n(gösterilecek benek sayısı 0..7), open(0..1), fly, c, sc(benek rengi), pat(benek listesi), rot, op
const SP7=[[0,-52,13],[-34,-16,14],[34,-16,14],[-40,26,11],[40,26,11],[-18,58,10],[18,58,10]];
function SP22(){const a=[];for(let i=0;i<11;i++){const r=Math.floor(i/3),c=i%3;const y=-56+r*36,x=10+c*18+(r%2)*6;a.push([x,y,7]);a.push([-x,y,7])}return a}
const S22=SP22();
function tb(x,y,s,t,o={}){const pl=o.pale||0,n=o.n==null?7:o.n,op=o.open||0;const shell=lc(o.c||RED,PALE,pl);const sc=o.sc||K;const pat=o.pat||SP7;let g='';
 // bacaklar
 [-40,0,40].forEach((ly,k)=>{const q=o.walk?Math.sin(t*14+k*2)*8:0;g+=`<path d="M-50,${ly} L${-86},${ly+q-10} L-96,${ly+q+12}" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M50,${ly} L86,${ly-q-10} L96,${ly-q+12}" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`});
 if(op>0){const fa=o.fly?Math.sin(t*55)*12:0;for(const sd of [-1,1])g+=`<g transform="scale(${sd},1) rotate(${f1(20+op*40+fa)} 0 -60)" opacity="${f1(Math.min(1,op*1.3))}"><path d="M4,-60 C30,-60 160,-20 150,80 C140,120 40,60 4,-40Z" fill="#eef8ff" fill-opacity=".72" stroke="${K}" stroke-width="4"/><path d="M10,-50 C60,-30 120,20 130,70" stroke="#9ac4dc" stroke-width="3" fill="none"/></g>`}
 g+=`<ellipse cx="0" cy="6" rx="66" ry="80" fill="${K}"/>`;
 // baş + boyun kalkanı
 g+=`<path d="M-50,-58 Q0,-104 50,-58Z" fill="${K}"/><ellipse cx="-30" cy="-70" rx="12" ry="8" fill="#fff"/><ellipse cx="30" cy="-70" rx="12" ry="8" fill="#fff"/>`;
 g+=`<circle cx="0" cy="-92" r="22" fill="${K}"/><circle cx="-9" cy="-98" r="5" fill="#fff"/><circle cx="9" cy="-98" r="5" fill="#fff"/><path d="M-8,-108 q-10,-22 -26,-28 M8,-108 q10,-22 26,-28" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 // iki kılıf
 for(const sd of [-1,1]){let e=`<path d="M0,-62 C${sd*40},-66 ${sd*72},-30 ${sd*70},16 C${sd*68},60 ${sd*36},92 0,96Z" fill="${shell}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  e+=`<path d="M${sd*16},-48 Q${sd*44},-44 ${sd*54},-14" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".4"/>`;
  pat.forEach(([a,b,r],i)=>{if(i===0&&pat===SP7)return;if(Math.sign(a)!==sd)return;const vis=pat===SP7?(i<n?1:0):(n>0?1:0);if(vis)e+=`<circle cx="${a}" cy="${b}" r="${r}" fill="${sc}" opacity="${f1(1-pl*.85)}"/>`});
  g+=`<g transform="rotate(${f1(sd*op*55)} 0 -62)">${e}</g>`}
 if(pat===SP7&&n>0&&op<.2)g+=`<path d="M-13,-62 A13,13 0 0 0 13,-62Z" fill="${sc}" opacity="${f1(1-pl*.85)}"/><circle cx="0" cy="-58" r="13" fill="${sc}" opacity="${f1(1-pl*.85)}" clip-path=""/>`;
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s}) rotate(${o.rot||0})"${o.op!=null?` opacity="${f1(o.op)}"`:''}>${g}</g>`}
// larva (yandan, sağa bakar). o: orange(0..1), walk, hunch(0..1), op
function larva(x,y,s,t,o={}){const ph0=o.ph||0,w=o.walk?1:0,hu=o.hunch||0,org=o.orange||0;let g='';
 const N=8;const pts=[];for(let i=0;i<N;i++){const xx=-110+i*28;const yy=-Math.sin((i/(N-1))*Math.PI)*hu*60+Math.sin(t*8+i*.8+ph0)*3*w;pts.push([xx,yy])}
 // bacaklar (önde 3 çift)
 for(let k=0;k<3;k++){const q=Math.sin(t*14+k*2+ph0)*w*8;const lx=pts[5+k>7?7:5+k][0]-30,ly=pts[5][1];g+=`<path d="M${lx},${ly+10} l${f1(q-4)},18 l${f1(6+q)},8" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}
 pts.forEach(([a,b],i)=>{const r=i===0?10:i<3?15+i*2:22-(i>5?(i-5)*2:0);g+=`<circle cx="${a}" cy="${f1(b)}" r="${r}" fill="${LARV}" stroke="${K}" stroke-width="4"/>`;
  g+=`<path d="M${a-6},${f1(b-r)} l-4,-12 M${a+6},${f1(b-r)} l4,-12" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;
  if(org>0&&(i===3||i===5))g+=`<circle cx="${a}" cy="${f1(b-r*.4)}" r="${r*.45}" fill="${ORG}" opacity="${f1(org)}"/>`;
  else if(org>0&&i===4)g+=`<circle cx="${a}" cy="${f1(b-r*.4)}" r="${r*.3}" fill="${ORG}" opacity="${f1(org)}"/>`});
 const h=pts[N-1];g+=`<circle cx="${h[0]+20}" cy="${f1(h[1]-2)}" r="16" fill="${K}"/><circle cx="${h[0]+26}" cy="${f1(h[1]-6)}" r="5" fill="#fff"/><circle cx="${h[0]+27}" cy="${f1(h[1]-6)}" r="2.5" fill="${K}"/><path d="M${h[0]+30},${f1(h[1]-14)} l10,-12" stroke="${K}" stroke-width="3"/>`;
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${f1(o.op)}"`:''}>${g}</g>`}
const LL=30;
function pupa(x,y,s,o={}){const sk=o.skin==null?1:o.skin;let g='';
 g+=`<path d="M-30,60 q-10,-20 0,-30 q30,-10 60,0 q10,10 0,30Z" fill="#4a4a54" stroke="${K}" stroke-width="4" opacity="${sk}"/>`;
 g+=`<path d="M-56,40 C-70,-30 -40,-90 0,-92 C40,-90 70,-30 56,40 Q0,60 -56,40Z" fill="${o.c||'#f29a3a'}" stroke="${K}" stroke-width="${SW}"/>`;
 g+=[[-24,-50,9],[22,-40,10],[-30,0,10],[26,8,9],[0,-12,8]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${K}" opacity=".85"/>`).join('');
 g+=`<path d="M-50,-20 Q0,-6 50,-20 M-54,14 Q0,26 54,14" stroke="${K}" stroke-width="3" fill="none" opacity=".5"/><ellipse cx="-24" cy="-70" rx="10" ry="16" fill="#fff" opacity=".35"/>`;
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s}) rotate(${o.rot||0})"${o.op!=null?` opacity="${f1(o.op)}"`:''}>${g}</g>`}
function egY(x,y,s,o={}){if(s<=0)return '';return `<g transform="translate(${f1(x)},${f1(y)}) scale(${f1(s)}) rotate(${o.rot||0})"><ellipse rx="14" ry="26" fill="${o.c||'#ffd23f'}" stroke="${K}" stroke-width="4"/><ellipse cx="-4" cy="-10" rx="4" ry="8" fill="#fff8c0"/></g>`}
function eggs(x,y,s,n,o={}){let g='';for(let i=0;i<n;i++){const c=i%6,r=Math.floor(i/6);g+=egY(x+(c-2.5)*30+(r%2)*15,y+r*30,s*(o.pop?o.pop(i):1),{c:o.c})}return g}
function aphid(x,y,s,t,o={}){if(s<=0)return '';const b=Math.sin(t*2+(o.ph||0))*2;return `<g transform="translate(${f1(x)},${f1(y+b)}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${f1(o.op)}"`:''}><path d="M-10,20 l-14,22 M10,22 l0,24 M28,18 l14,22" stroke="${K}" stroke-width="5" stroke-linecap="round"/><path d="M-40,-20 l-14,-18 M-30,-28 l-6,-20" stroke="${K}" stroke-width="5" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="48" ry="34" fill="#9cd65a" stroke="${K}" stroke-width="5"/><circle cx="40" cy="-6" r="18" fill="#9cd65a" stroke="${K}" stroke-width="4"/><circle cx="46" cy="-10" r="4" fill="${K}"/><path d="M50,-22 Q70,-60 96,-56" stroke="${K}" stroke-width="3.5" fill="none"/><ellipse cx="-10" cy="-14" rx="14" ry="6" fill="#fff" opacity=".4"/></g>`}
const AB='#2a2320';
function ant(x,y,s,t,o={}){const ph0=o.ph||0,walk=o.walk?1:0;let g='';
 const leg=(far)=>{let l='';[[-12,-1],[12,0],[34,1]].forEach(([lx,d],k)=>{const q=Math.sin(t*12+k*2.1+(far?Math.PI:0)+ph0)*walk;l+=`<path d="M${lx},4 L${f1(lx+d*26+q*12)},32 L${f1(lx+d*50+q*20)},${f1(72-(q>0?q*8:0))}" fill="none" stroke="${far?'#444':K}" stroke-width="${far?6:7}" stroke-linecap="round" stroke-linejoin="round"/>`});return l};
 g+=leg(1)+`<ellipse cx="-108" cy="0" rx="60" ry="44" fill="${AB}" stroke="${K}" stroke-width="${SW}"/><circle cx="-42" cy="-4" r="13" fill="${AB}" stroke="${K}" stroke-width="4"/><ellipse cx="12" cy="-8" rx="48" ry="24" transform="rotate(-10 12 -8)" fill="${AB}" stroke="${K}" stroke-width="${SW}"/>`+leg(0);
 const aw=Math.sin(t*3+ph0)*6;g+=`<circle cx="86" cy="-24" r="32" fill="${AB}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="98" cy="-32" rx="11" ry="12" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="102" cy="-31" r="6" fill="${K}"/>`;
 g+=`<path d="M${o.angry?'96,-6 q10,-8 20,0':'98,-10 q8,6 16,-2'}" stroke="#fff" stroke-width="3" fill="none"/><path d="M112,-16 q22,0 26,18 q-12,-4 -24,-4Z" fill="${AB}" stroke="${K}" stroke-width="3.5"/>`;
 if(o.angry)g+=`<path d="M86,-50 l24,8" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`;
 g+=`<path d="M80,-50 L96,-100 L${f1(140+aw)},-114" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
 return `<g transform="translate(${f1(x)},${f1(y)}) scale(${o.flip?-s:s},${s})">${g}</g>`}
const GA=72;
function bird(x,y,s,t,o={}){const fl=o.fly?Math.sin(t*14)*30:0;const op=o.open||0;return `<g transform="translate(${f1(x)},${f1(y)}) scale(${o.flip?-s:s},${s})"><path d="M-70,10 L-130,-10 L-120,20Z" fill="#8a6a4a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-10,70 l-6,40 M20,70 l6,40" stroke="#e0a040" stroke-width="7" stroke-linecap="round"/><ellipse cx="0" cy="10" rx="80" ry="62" fill="#a8825a" stroke="${K}" stroke-width="${SW}"/><ellipse cx="10" cy="30" rx="50" ry="36" fill="#f0e0c0"/><path d="M-50,0 Q-10,${-50+fl} 40,0 Q0,20 -50,0Z" fill="#8a6a4a" stroke="${K}" stroke-width="4"/><circle cx="60" cy="-30" r="38" fill="#a8825a" stroke="${K}" stroke-width="${SW}"/><circle cx="74" cy="-38" r="9" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="77" cy="-38" r="5" fill="${K}"/>${o.yuck?`<path d="M64,-56 l20,6" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`:''}<path d="M94,-36 L${130},${-30-op*8} L96,-24Z" fill="#ffb12e" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M94,-24 L126,${-18+op*10} L94,-16Z" fill="#ffb12e" stroke="${K}" stroke-width="4" stroke-linejoin="round" opacity="${op>0?1:0}"/></g>`}
function person(x,y,s,c='#5aa5c9',o={}){const arm=o.up?`<path d="M-30,-160 L-50,-250 M30,-160 L50,-250" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-30,-160 L-50,-250 M30,-160 L50,-250" stroke="#f3c9a0" stroke-width="11" stroke-linecap="round"/>`:o.box?`<path d="M30,-150 L80,-130" stroke="${K}" stroke-width="16" stroke-linecap="round"/><rect x="70" y="-160" width="80" height="60" rx="6" fill="#d9a85a" stroke="${K}" stroke-width="5"/>`:'';
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="#5a3a22"/>${o.hat?`<ellipse cy="-236" rx="54" ry="12" fill="#e9c46a" stroke="${K}" stroke-width="4"/><path d="M-28,-238 Q0,-280 28,-238Z" fill="#e9c46a" stroke="${K}" stroke-width="4"/>`:''}<circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/>${arm}</g>`}
function sun(x,y,r,t){let g='';for(let k=0;k<10;k++)g+=`<path d="M0,${-r-12} L10,${-r-40} L-10,${-r-40}Z" fill="#ffd23f" stroke="${K}" stroke-width="3" transform="rotate(${k*36+t*20})"/>`;return `<g transform="translate(${x},${y})">${g}<circle r="${r}" fill="#ffd23f" stroke="${K}" stroke-width="5"/></g>`}
const FC=['#ff7eb6','#b57bff','#ffffff','#5aa5ff','#ff9d1e'];
function flower(x,y,s,t,c='#ff7eb6',o={}){const sw=Math.sin(t*1.3+x*.02)*3;const st=o.st??160;const wl=o.wilt||0;const cc=lc(c,'#9a8a62',wl);let g='';
 if(st)g+=`<path d="M0,0 Q-8,${st/2} 0,${st}" stroke="${K}" stroke-width="12" fill="none"/><path d="M0,0 Q-8,${st/2} 0,${st}" stroke="${lc('#4f9a3a','#8a7a4a',wl)}" stroke-width="6" fill="none"/>`;
 let h='';for(let k=0;k<6;k++)h+=`<ellipse cx="0" cy="-38" rx="22" ry="38" fill="${cc}" stroke="${K}" stroke-width="4" transform="rotate(${k*60})"/>`;
 return `<g transform="translate(${x},${y}) scale(${s}) rotate(${sw})">${g}${h}<circle r="22" fill="${lc('#ffd23f','#a8975a',wl)}" stroke="${K}" stroke-width="4"/></g>`}
// büyük yaprak zemini: üst yüzey y≈Y
const Y=560;
function leafFloor(t,o={}){const c=lc(o.c||'#7cc35a','#b8a860',o.wilt||0);let g=`<rect x="-1000" y="-800" width="3300" height="2300" fill="${o.sky||'#bfe6ff'}"/>`;
 if(o.sun!==0)g+=sun(1120,110,50,t);
 for(let i=0;i<3;i++)g+=`<ellipse cx="${((i*430+t*14)%1800)-250}" cy="${90+i*50}" rx="${120+i*20}" ry="30" fill="#fff" opacity=".8"/>`;
 g+=`<path d="M-200,${Y+10} Q300,${Y-40} 640,${Y-6} T1500,${Y+4} L1500,900 L-200,900Z" fill="${c}" stroke="${K}" stroke-width="6"/>`;
 g+=`<path d="M-200,${Y+70} Q640,${Y+40} 1500,${Y+80}" stroke="${lc('#5aa03a','#988840',o.wilt||0)}" stroke-width="10" fill="none"/>`;
 for(let i=0;i<8;i++)g+=`<path d="M${-60+i*190},${Y+62} q60,-30 120,-56" stroke="${lc('#5aa03a','#988840',o.wilt||0)}" stroke-width="5" fill="none"/>`;
 return g}
// sap + yapraklar arka planı
function plant(t,o={}){const wl=o.wilt||0;const lcol=lc('#7cc35a','#b8a860',wl);let g=`<rect x="-1000" y="-800" width="3300" height="2300" fill="${o.sky||'#bfe6ff'}"/>`+sun(1120,110,50,t);
 g+=`<path d="M600,800 Q630,400 640,-40" stroke="${K}" stroke-width="44" fill="none"/><path d="M600,800 Q630,400 640,-40" stroke="${lc('#6cbf4a','#a89a50',wl)}" stroke-width="32" fill="none"/>`;
 g+=`<path d="M630,300 q220,-130 400,-40 q-200,100 -400,40Z" fill="${lcol}" stroke="${K}" stroke-width="5"/><path d="M620,520 q-220,-110 -380,-20 q190,90 380,20Z" fill="${lcol}" stroke="${K}" stroke-width="5"/>`;
 g+=`<path d="M640,300 q180,-60 360,-40 M610,515 q-170,-40 -340,-20" stroke="${lc('#5aa03a','#988840',wl)}" stroke-width="4" fill="none"/>`;return g}
function snow(t,n=50){let g='';for(let i=0;i<n;i++){const x=((i*157+t*30*(1+i%3*.3))%1400)-60,y=((i*89+t*50*(1+i%4*.2))%800)-40;g+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${2+i%3*1.5}" fill="#fff"/>`}return g}
function leaves(t,n=16){let g='';for(let i=0;i<n;i++){const x=((i*157+t*40)%1400)-60,y=((i*89+t*60*(1+i%3*.2))%800)-40;g+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="16" ry="8" fill="${['#e07a2a','#d9a42a','#b8552a'][i%3]}" stroke="${K}" stroke-width="2.5" transform="rotate(${f1((t*80+i*40)%360)} ${f1(x)} ${f1(y)})"/>`}return g}
function smell(x,y,t,col='#c99bff',dir=1){let g='';for(let i=0;i<3;i++){const q=((t*.7+i/3)%1);g+=`<path d="M${f1(x+dir*q*120)},${f1(y-q*40+i*14)} q${dir*20},-20 0,-40 q${-dir*20},-20 0,-40" fill="none" stroke="${col}" stroke-width="6" stroke-linecap="round" opacity="${f1(1-q)}"/>`}return g}
function spray(x,y,s,p,t){if(p<=0)return '';let c='';for(let k=0;k<7;k++){const q=((t*.8+k/7)%1);c+=`<circle cx="${f1(80+q*260)}" cy="${f1(-110-q*40+Math.sin(k)*30)}" r="${f1(14+q*40)}" fill="#b8c48a" opacity="${f1(.6*(1-q))}"/>`}
 return `<g transform="translate(${x},${y}) scale(${f1(s*p)})">${c}<rect x="-40" y="-150" width="80" height="150" rx="14" fill="#9aa1a8" stroke="${K}" stroke-width="5"/><rect x="-40" y="-110" width="80" height="50" fill="#e04f5f" stroke="${K}" stroke-width="4"/><rect x="-14" y="-176" width="28" height="26" fill="#55606e" stroke="${K}" stroke-width="4"/><rect x="14" y="-170" width="40" height="10" fill="#55606e" stroke="${K}" stroke-width="3"/></g>`}
function croc(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})" opacity=".9"><path d="M-200,0 Q-260,-10 -300,20 Q-240,20 -190,26Z" fill="#6aa65a" stroke="${K}" stroke-width="5"/><ellipse cx="-40" cy="0" rx="170" ry="40" fill="#6aa65a" stroke="${K}" stroke-width="5"/>${[-150,-110,-70,-30,10,50].map(a=>`<path d="M${a},-36 l12,-18 l12,18" fill="#5a9a4a" stroke="${K}" stroke-width="3"/>`).join('')}<path d="M110,-20 L260,-6 L260,14 L110,24Z" fill="#6aa65a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="130" cy="-30" r="14" fill="#fff" stroke="${K}" stroke-width="4"/><circle cx="134" cy="-30" r="6" fill="${K}"/>${[140,170,200,230].map(a=>`<path d="M${a},4 l6,10 l6,-10" fill="#fff" stroke="${K}" stroke-width="2"/>`).join('')}${[-120,-20,60].map(a=>`<path d="M${a},30 l-10,30 l20,0" fill="#6aa65a" stroke="${K}" stroke-width="5"/>`).join('')}</g>`}
function rice(x,y,s){return `<g transform="translate(${x},${y}) scale(${s}) rotate(20)"><ellipse rx="40" ry="100" fill="#fffaf0" stroke="${K}" stroke-width="5"/><ellipse cx="-12" cy="-30" rx="10" ry="30" fill="#fff"/></g>`}
function clover(x,y,s,t){let g='';for(let k=0;k<4;k++)g+=`<g transform="rotate(${k*90+t*20})"><path d="M0,0 C-30,-30 -40,-80 0,-70 C40,-80 30,-30 0,0Z" fill="#5fbf4a" stroke="${K}" stroke-width="5"/></g>`;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 q20,60 10,120" stroke="${K}" stroke-width="10" fill="none"/>${g}</g>`}
function radar(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-60" y="0" width="120" height="70" fill="#9aa1a8" stroke="${K}" stroke-width="5"/><path d="M-10,0 L0,-40 L10,0Z" fill="#55606e" stroke="${K}" stroke-width="4"/><path d="M-80,-40 Q0,40 80,-40 Q0,-10 -80,-40Z" transform="rotate(${Math.sin(t)*8} 0 -40)" fill="#eef0f2" stroke="${K}" stroke-width="5"/>${[0,1,2].map(i=>{const q=((t*.8+i/3)%1);return `<path d="M${-40-q*200},${-80-q*260} Q0,${-120-q*300} ${40+q*200},${-80-q*260}" stroke="#5aa5ff" stroke-width="6" fill="none" opacity="${f1(1-q)}"/>`}).join('')}</g>`}
function plane(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-20,-140 Q0,-170 20,-140 L20,120 Q0,140 -20,120Z" fill="#fff" stroke="${K}" stroke-width="5"/><path d="M-20,-20 L-170,30 L-170,50 L-20,20Z M20,-20 L170,30 L170,50 L20,20Z" fill="#5aa5ff" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-16,100 L-70,130 L-70,140 L-16,124Z M16,100 L70,130 L70,140 L16,124Z" fill="#5aa5ff" stroke="${K}" stroke-width="4"/></g>`}
function bark(t,o={}){let g=`<rect x="-500" y="-500" width="2300" height="1800" fill="${o.bg||'#8a5a32'}"/>`;for(let i=0;i<14;i++){const x=i*100-20;g+=`<path d="M${x},-20 Q${x+30},180 ${x-10},380 T${x+20},760" stroke="#6a4224" stroke-width="${10+i%3*6}" fill="none"/>`}return g}
function windowF(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-150" width="240" height="300" fill="#cfeaff" stroke="${K}" stroke-width="8"/><path d="M0,-150 L0,150 M-120,0 L120,0" stroke="${K}" stroke-width="8"/><rect x="-140" y="150" width="280" height="24" fill="#fff" stroke="${K}" stroke-width="5"/></g>`}
function greenhouse(t){let g=`<rect x="-500" y="-500" width="2300" height="1800" fill="#bfe6ff"/>`+sun(1150,100,44,t)+`<rect y="560" width="1280" height="160" fill="#8a5a32"/>`;
 g+=`<path d="M80,560 L80,260 Q640,60 1200,260 L1200,560Z" fill="#e6f6ff" fill-opacity=".6" stroke="${K}" stroke-width="6"/>`+[240,400,560,720,880,1040].map(x=>`<path d="M${x},560 L${x},${230-Math.cos((x-640)/700)*60}" stroke="${K}" stroke-width="4" opacity=".5"/>`).join('');
 for(let i=0;i<6;i++)g+=`<g transform="translate(${170+i*190},560)"><path d="M0,0 L0,-120" stroke="#4f9a3a" stroke-width="8"/><ellipse cx="-24" cy="-80" rx="26" ry="12" fill="#7cc35a" stroke="${K}" stroke-width="3"/><ellipse cx="24" cy="-60" rx="26" ry="12" fill="#7cc35a" stroke="${K}" stroke-width="3"/><circle cx="12" cy="-110" r="16" fill="#e8333f" stroke="${K}" stroke-width="3"/></g>`;return g}
function warm(t){return bgFlat('#fff3d6','#ffe9b8',t)}
function counter(v,x,y,t,a,lbl){return big(num(v),x,y,96,t,a,'#fff')+(lbl?card(lbl,x,y+70,38,t,a+.1):'')}

function LBL(t){const L=[[5,'GİRİŞ'],[7,'SEVİYE 1'],[12,'SEVİYE 2'],[17,'SEVİYE 3'],[22,'SEVİYE 4'],[28,'SEVİYE 5'],[35,'SEVİYE 6'],[40,'SEVİYE 7'],[45,'SEVİYE 8'],[48,'SEVİYE 9'],[54,'SEVİYE 10'],[57,'SEVİYE 11']];for(const [i,l] of L)if(t<B(i))return l;return 'FİNAL'}

// ================= sahneler =================
function sIntro(t){let g=leafFloor(t);const am=W(1,'Ama');const p=ph(t,ST[1]-.2,am-.2);const fade=ph(t,am,am+1);
 g+=lb(lerp(-120,620,p),Y-LG*1.6,1.6,t,{walk:p<1,pale:fade,spots:1-fade});
 g+=big('UĞUR BÖCEĞİ!',640,190,104,t,W(1,'uğur'),'#ffd23f');if(t>am)g+=qmark(980,330,1,t,am+.2);return g}
function sEgg(t){let g='';
 if(t<ST[3]){g+=warm(t);const sp=pop(t,W(2,'pirinç')-.2,.5);g+=egY(420,380,6*pop(t,ST[2],.5));if(sp>0)g+=rice(880,380,1.6*sp)+card('PİRİNÇ TANESİ',880,620,40,t,W(2,'pirinç'));
  g+=card('SARI YUMURTA',640,100,52,t,ST[2]+.2,{until:W(2,'küçüksün')-.2});if(t>W(2,'küçüksün'))g+=card('DAHA DA KÜÇÜK!',640,100,52,t,W(2,'küçüksün'))}
 else if(t<ST[4]){g+=`<rect width="1280" height="720" fill="#d8f0c0"/>`;g+=`<path d="M-100,-40 Q640,260 1380,-40 L1380,-200 L-100,-200Z" fill="#7cc35a" stroke="${K}" stroke-width="6"/><path d="M-60,-10 Q640,250 1340,-10" stroke="#5aa03a" stroke-width="6" fill="none"/>`;
  const n=Math.floor(lerp(0,30,ph(t,W(3,'onlarca')-.4,W(3,'öbek')+.6)));g+=eggs(580,250,1.2,n);g+=lb(1000,200,1,t,{rot:180,flip:1});
  g+=card('YAPRAĞIN ALTI',640,560,46,t,ST[3]+.2,{until:W(3,'onlarca')-.2});if(t>W(3,'onlarca'))g+=card('ONLARCA KARDEŞ',640,560,46,t,W(3,'onlarca'))}
 else{g+=plant(t);g+=eggs(380,560,.7,24);[[690,250],[760,230],[830,240],[720,290],[900,260]].forEach(([x,y],i)=>g+=aphid(x,y,.55*pop(t,W(4,'yaprak biti')+i*.15,.4),t,{ph:i}));
  g+=card('YAPRAK BİTLERİ',640,90,48,t,W(4,'yaprak biti'),{until:W(4,'yemek')-.2});if(t>W(4,'yemek'))g+=card('YEMEK HAZIR!',640,90,54,t,W(4,'yemek'))}
 return g}
function sHatch(t){let g='';
 if(t<ST[6]){g+=warm(t);const cr=ph(t,W(5,'kemirip'),W(5,'dışarı')+.4);g+=egY(560,400,5,{c:lc('#ffd23f','#e8d8a0',cr)});
  if(cr>0)g+=`<path d="M530,${300} l10,14 l-8,12 l12,10" stroke="${K}" stroke-width="5" fill="none" opacity="${f1(cr)}"/>`;
  const em=ph(t,W(5,'dışarı'),E(5)+.3);if(em>0)g+=larva(lerp(560,780,em),460,.9*em,t,{walk:1});
  g+=card('BİRKAÇ GÜN SONRA',640,100,48,t,ST[5]+.2,{until:W(5,'kemirip')-.2});if(t>W(5,'kemirip'))g+=card('KITIR KITIR!',640,100,52,t,W(5,'kemirip'))}
 else{g+=leafFloor(t);g+=larva(560,Y-LL*1.6,1.6,t,{});g+=qmark(980,240,1,t,ST[6]+.3);
  g+=card('KIRMIZI?',940,420,36,t,W(6,'Kırmızı'))+card('BENEK?',940,490,36,t,W(6,'benekli'))+card('KANAT?',940,560,36,t,W(6,'kanatların'));
  g+=xmark(1080,420,.4,t,W(6,'Kırmızı')+.3)+xmark(1060,490,.4,t,W(6,'benekli')+.3)+xmark(1060,560,.4,t,W(6,'kanatların')+.3);g+=card('BU DA NE?',640,100,52,t,ST[6])}
 return g}
function sLarva(t){let g='';
 if(t<ST[8]){g+=leafFloor(t);g+=larva(420,Y-LL*1.6,1.6,t,{walk:0});const cp=pop(t,W(7,'timsaha')-.3,.6);if(cp>0)g+=`<g opacity="${f1(cp)}">${croc(940,300,.85)}</g>`;
  g+=card('LARVA',640,100,56,t,ST[7]+.2,{until:W(7,'timsaha')-.3});if(t>W(7,'timsaha'))g+=card('MİNİK TİMSAH!',640,100,54,t,W(7,'timsaha'))}
 else if(t<ST[9]){g+=leafFloor(t);const p=ph(t,ST[8],E(8));g+=larva(lerp(150,1000,p),Y-LL*1.4,1.4,t,{walk:1});
  g+=card('6 BACAK',640,100,50,t,W(8,'Altı'),{until:W(8,'aç')-.3});if(t>W(8,'aç'))g+=card('ÇOK AÇ!',640,100,56,t,W(8,'aç'))}
 else if(t<ST[10]){g+=leafFloor(t);const p=ph(t,ST[9],W(9,'yakalıyor'));const ea=ph(t,W(9,'afiyetle'),E(9));g+=aphid(880,Y-60,1.1*(1-ea),t,{flip:1});g+=larva(lerp(200,620,p),Y-LL*1.5,1.5,t,{walk:p<1});
  if(ea>0)g+=spark(820,380,1,t,W(9,'afiyetle'));g+=card('İLK AV!',640,100,56,t,ST[9]+.2,{until:W(9,'afiyetle')-.3});if(t>W(9,'afiyetle'))g+=card('AFİYET OLSUN!',640,100,52,t,W(9,'afiyetle'))}
 else if(t<ST[11]){const wl=ph(t,W(10,'zayıf')-.4,E(10));g+=plant(t,{wilt:wl});[[690,250],[760,230],[830,240],[720,290],[900,260],[480,470],[400,480],[330,490]].forEach(([x,y],i)=>g+=aphid(x,y,.55,t,{ph:i,flip:x<600}));
  g+=card('ÖZSU EMERLER',640,90,48,t,W(10,'emer')-.4,{until:W(10,'zayıf')-.3});if(t>W(10,'zayıf'))g+=card('BİTKİ ZAYIFLAR',640,90,48,t,W(10,'zayıf'),{bg:'#ffb3b3'})}
 else{g+=plant(t);const k=ph(t,ST[11],E(11));[[690,250],[760,230],[830,240],[720,290]].forEach(([x,y],i)=>g+=aphid(x,y,.55*(1-ph(t,ST[11]+i*.8,ST[11]+i*.8+.4)),t,{ph:i}));g+=larva(lerp(660,900,k),270,.6,t,{walk:1});
  g+=card('GÜL',220,560,40,t,W(11,'gül'))+card('SEBZE',220,630,40,t,W(11,'sebzeleri'))+card('MEYVE AĞACI',1040,560,40,t,W(11,'meyve'));g+=card('BİTKİ KORUYUCU',640,90,48,t,W(11,'koruyorsun'));g+=tick(1060,420,1,t,W(11,'koruyorsun'))}
 return g}
function sGrow(t){let g='';
 if(t<ST[13]){g+=leafFloor(t);const m=ph(t,W(12,'sıyırıp'),W(12,'yeni')+.3);g+=larva(lerp(560,560,0),Y-LL*1.3,1.3,t,{op:1-m*.6});
  if(m>0){g+=`<g opacity=".6">${larva(380,Y-LL*1.2,1.2,t,{op:.5})}</g>`;g+=larva(lerp(560,760,m),Y-LL*1.6,lerp(1.3,1.6,m),t,{walk:m<1})}
  g+=card('BİRKAÇ GÜNLÜK',1060,200,40,t,ST[12]+.2);g+=card('DAR GELDİ!',640,100,52,t,W(12,'dar'),{until:W(12,'sıyırıp')-.2});if(t>W(12,'sıyırıp'))g+=card('YENİ DERİ!',640,100,54,t,W(12,'yeni'))}
 else if(t<ST[14]){g+=warm(t);[0,1,2].forEach(i=>{const p=pop(t,ST[13]+.3+i*.5,.4);if(p>0)g+=larva(260+i*360,470,(.7+i*.3)*p,t,{})});g+=big('3 KEZ',640,220,110,t,W(13,'üç'),'#ffd23f');g+=card('DERİ DEĞİŞTİR',640,100,48,t,ST[13]+.2)}
 else if(t<ST[15]){g+=leafFloor(t);const n=lerp(0,300,ph(t,W(14,'yüzlerce')-.4,W(14,'avlanıyor')));g+=larva(360,Y-LL*1.6,1.6,t,{walk:1});
  for(let i=0;i<9;i++){const q=((t*.5+i/9)%1);g+=aphid(lerp(1300,560,q),Y-40-(i%3)*50,.4,t,{op:Math.min(1,(1-q)*3),flip:1})}g+=big(num(n)+'+',640,200,110,t,W(14,'yüzlerce')-.4,'#fff');g+=card('YÜZLERCE!',640,320,46,t,W(14,'yüzlerce'))}
 else if(t<ST[16]){g+=warm(t);const o=ph(t,W(15,'turuncu')-.3,E(15));g+=larva(620,440,2.4,t,{orange:o});g+=ring(560,420,t,W(15,'turuncu'),'#ff8a1e',100);g+=card('TURUNCU LEKELER',640,100,50,t,W(15,'turuncu'))}
 else{g+=leafFloor(t);const gr=ph(t,ST[16],E(16));g+=larva(600,Y-LL*lerp(1.6,2.2,gr),lerp(1.6,2.2,gr),t,{orange:1});g+=card('3 HAFTALIK',1060,180,44,t,W(16,'haftalıkken')-.5);g+=card('TOMBUL VE TOK!',640,100,52,t,W(16,'tombul'))}
 return g}
function sPupa(t){let g='';
 if(t<ST[18]){g+=leafFloor(t);const hu=ph(t,W(17,'kamburunu')-.3,W(17,'kıpırdamadan'));g+=larva(600,Y-LL*2,2,t,{orange:1,hunch:hu});g+=card('YAPIŞ!',640,100,56,t,W(17,'yapışıyor'),{until:W(17,'kıpırdamadan')-.2});if(t>W(17,'kıpırdamadan'))g+=card('KIPIRDAMA!',640,100,54,t,W(17,'kıpırdamadan'))}
 else if(t<ST[19]){g+=leafFloor(t);const c=ph(t,W(18,'pupa')-.6,W(18,'pupa')+.4);g+=`<g opacity="${f1(1-c)}">${larva(600,Y-LL*2,2,t,{orange:1,hunch:1})}</g>`;g+=pupa(620,Y-110,1.5*Math.max(.2,c),{op:c,skin:c});
  g+=card('SON DERİ',640,100,52,t,ST[18]+.2,{until:W(18,'pupa')-.3});if(t>W(18,'pupa'))g+=card('PUPA',640,100,60,t,W(18,'pupa'))}
 else if(t<ST[20]){g+=leafFloor(t,{sky:'#c9d8ef'});g+=pupa(620,Y-110,1.5,{});
  g+=[0,1,2].map(i=>{const q=((t*.6+i/3)%1);return `<text x="${f1(760+q*60)}" y="${f1(320-q*90)}" font-size="${40+i*10}" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${f1(1-q)}">Z</text>`}).join('');
  g+=card('UYUYOR MU?',640,100,52,t,ST[19]+.2,{until:W(19,'ama')-.2});if(t>W(19,'ama'))g+=card('İÇERİDE BÜYÜK DEĞİŞİM!',640,100,46,t,W(19,'ama'))}
 else if(t<ST[21]){g+=`<rect width="1280" height="720" fill="#2a2440"/>`;g+=pupa(640,400,2.6,{op:.35,skin:0});g+=tb(640,410,1.5,t,{n:0,pale:.6,op:ph(t,ST[20],E(20))});
  g+=ring(560,450,t,W(20,'Bacakların'),'#ffd23f',70)+ring(720,420,t,W(20,'kanatların'),'#ffd23f',80)+ring(640,262,t,W(20,'gözlerin'),'#ffd23f',50);
  g+=card('BACAK',300,560,38,t,W(20,'Bacakların'))+card('KANAT',990,430,38,t,W(20,'kanatların'))+card('GÖZ',940,200,38,t,W(20,'gözlerin'));g+=card('YENİDEN ŞEKİLLENİYOR',640,90,44,t,ST[20]+.2)}
 else{g+=leafFloor(t);const op=ph(t,W(21,'yarılıyor')-.2,W(21,'yarılıyor')+.6);const em=ph(t,W(21,'yavaşça'),E(21)+.4);g+=pupa(480,Y-110,1.5,{op:1-op*.5});
  if(em>0)g+=lb(lerp(520,800,em),Y-LG*1.5,1.5,t,{pale:1,spots:.15,walk:em<1,op:Math.min(1,em*3)});
  g+=card('BİR HAFTA SONRA',640,100,48,t,ST[21]+.2,{until:W(21,'aylıkken')-.3});if(t>W(21,'aylıkken'))g+=card('YAKLAŞIK 1 AYLIK',640,100,50,t,W(21,'aylıkken'))}
 return g}
function sAdult(t){let g='';
 if(t<ST[23]){g+=rays('#fff0c8','#ffe0a0',t);g+=tb(640,420,1.5,t,{pale:1,n:7});g+=big('MERHABA DÜNYA!',640,150,90,t,W(22,'Merhaba'),'#ffd23f');g+=spark(330,320,1,t,W(22,'uğur'))+spark(960,300,.9,t,W(22,'uğur')+.3)}
 else if(t<ST[24]){g+=rays('#e8ffd8','#c8f0b0',t);g+=clover(300,330,1.2*pop(t,W(23,'şans')-.3,.5),t);g+=tb(860,420,1.2,t,{});g+=card('UĞUR = ŞANS',640,100,56,t,W(23,'şans'));g+=spark(300,240,1,t,W(23,'şans'))+heart(1060,240,.8,t,W(23,'inanır'))}
 else if(t<ST[25]){g+=leafFloor(t);g+=lb(620,Y-LG*2,2,t,{pale:1,spots:.15});g+=qmark(980,240,1,t,ST[24]+.3);g+=card('SOLUK SARI',640,100,54,t,W(24,'soluk'))}
 else if(t<ST[26]){g+=leafFloor(t);g+=lb(560,Y-LG*2,2,t,{pale:.9,spots:.2});g+=clock(1000,260,1,t,W(25,'bir süre'));g+=card('YUMUŞAK KABUK',640,100,52,t,W(25,'yumuşak'),{until:W(25,'sertleşmesini')-.2});if(t>W(25,'sertleşmesini'))g+=card('SERTLEŞ!',640,100,56,t,W(25,'sertleşmesini'))}
 else if(t<ST[27]){g+=leafFloor(t);const c=ph(t,W(26,'kırmızılaşıyorsun')-.6,E(26));g+=lb(620,Y-LG*2,2,t,{pale:1-c,spots:lerp(.15,1,ph(t,W(26,'siyah')-.3,E(26)))});g+=card('KIRMIZILAŞ!',640,100,56,t,W(26,'kırmızılaşıyorsun'),{until:W(26,'siyah')-.2});if(t>W(26,'siyah'))g+=card('BENEKLER BELİRİYOR',640,100,48,t,W(26,'siyah'))}
 else{g+=rays('#fff0c8','#ffe0a0',t);const wd=['Bir','iki','üç','dört','beş','altı','yedi'];let n=0;wd.forEach((w,i)=>{if(t>W(27,w)-.1)n=i+1});g+=tb(560,400,2.1,t,{n});
  g+=big(String(n||''),1040,330,150,t,W(27,'Bir')-.1,'#ffd23f');if(t>W(27,'İşte'))g+=card('7 NOKTALI!',1040,470,48,t,W(27,'İşte'))}
 return g}
function sWing(t){let g='';
 if(t<ST[29]){g+=warm(t);g+=tb(640,410,2,t,{});g+=ring(560,420,t,W(28,'kabuk'),'#e04f5f',110)+ring(720,420,t,W(28,'kabuk')+.3,'#e04f5f',110);
  g+=card('KANAT DEĞİL!',640,100,52,t,W(28,'kanat değil'),{until:W(28,'kılıfı')-.3});if(t>W(28,'kılıfı'))g+=card('KANAT KILIFI',640,100,56,t,W(28,'kılıfı'))}
 else if(t<ST[30]){g+=warm(t);const o=ph(t,W(29,'altında')-.4,W(29,'şeffaf'));g+=tb(640,420,2,t,{open:o*.7});
  g+=card('2 SERT KILIF',640,100,52,t,ST[29]+.2,{until:W(29,'şeffaf')-.2});if(t>W(29,'şeffaf'))g+=card('GİZLİ ŞEFFAF KANATLAR',640,100,46,t,W(29,'şeffaf'));if(t>W(29,'kalkan'))g+=tick(1040,300,1,t,W(29,'kalkan'))}
 else if(t<ST[31]){g+=leafFloor(t);const o=ph(t,W(30,'kaldırıyorsun')-.3,W(30,'açıyorsun'));const up=ph(t,W(30,'vızzz'),E(30)+.4);
  g+=lb(lerp(560,760,up),lerp(Y-LG*1.8,180,up),1.8,t,{open:o,fly:o>.6,rot:-up*15});g+=card('KILIFLAR AÇILIR',640,100,50,t,W(30,'kaldırıyorsun')-.2,{until:W(30,'vızzz')-.2});if(t>W(30,'vızzz'))g+=big('VIZZZ!',380,240,110,t,W(30,'vızzz'),'#ffd23f')}
 else if(t<ST[32]){g+=`<rect width="1280" height="720" fill="#bfe6ff"/>`;for(let i=0;i<4;i++)g+=`<ellipse cx="${f1(((i*400-t*200)%1700+1700)%1700-200)}" cy="${120+i*150}" rx="120" ry="30" fill="#fff" opacity=".8"/>`;
  g+=tb(380,400,1.6,t,{open:1,fly:1});const pp=pop(t,W(31,'uçağın')-.3,.5);if(pp>0)g+=plane(940,400,1.2*pp);g+=card('AÇIK KILIFLAR',640,90,48,t,ST[31]+.2,{until:W(31,'uçağın')-.3});if(t>W(31,'uçağın'))g+=card('MİNİK UÇAK!',640,90,54,t,W(31,'uçağın'))}
 else if(t<ST[33]){g+=`<rect width="1280" height="720" fill="#bfe6ff"/>`;g+=lb(460,400,2,t,{open:1,fly:1});g+=big('80+',980,330,130,t,W(32,'seksen'),'#ffd23f');g+=card('SANİYEDE ÇIRPIŞ',980,440,40,t,W(32,'seksen')+.2);g+=card('ÇOK HIZLI!',640,100,52,t,W(32,'Gözle'))}
 else if(t<ST[34]){g+=`<rect width="1280" height="720" fill="#9fd0ff"/>`+`<rect y="620" width="1280" height="100" fill="#7cc35a" stroke="${K}" stroke-width="5"/>`;g+=radar(300,560,1,t);
  const up=ph(t,ST[33],W(33,'yükseğe')+.6);g+=lb(860,lerp(560,170,up),.6,t,{open:1,fly:1});g+=`<line x1="1100" y1="620" x2="1100" y2="${f1(lerp(620,170,up))}" stroke="${K}" stroke-width="16" stroke-linecap="round"/><line x1="1100" y1="620" x2="1100" y2="${f1(lerp(620,170,up))}" stroke="#ffd34d" stroke-width="9" stroke-linecap="round"/>`;
  g+=card('RADAR',300,420,40,t,W(33,'radarla'));if(t>W(33,'kilometreden'))g+=big('1 KM+',960,130,90,t,W(33,'kilometreden'),'#fff')}
 else{g+=`<rect width="1280" height="720" fill="#bfe6ff"/>`;for(let i=0;i<14;i++){const x=((i*173-t*900)%1400+1400)%1400-60;g+=`<line x1="${f1(x)}" y1="${80+i*45}" x2="${f1(x+120)}" y2="${80+i*45}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`}
  g+=lb(640,380,1.6,t,{open:1,fly:1,rot:6});g+=big('60 KM/SA',640,640,90,t,W(34,'altmış'),'#ffd23f');g+=card('RÜZGÂR ARKANDA!',640,100,50,t,W(34,'rüzgârı'))}
 return g}
function sEat(t){let g='';
 if(t<ST[36]){g+=leafFloor(t);g+=lb(360,Y-LG*1.6,1.6,t,{});g+=smell(560,300,t,'#c99bff',1);[[960,Y-40],[1060,Y-30],[1150,Y-45]].forEach(([x,y],i)=>g+=aphid(x,y,.55,t,{ph:i,flip:1}));
  g+=card('ANTENLER',640,100,52,t,W(35,'antenlerinle'),{until:W(35,'saklandığı')-.3});if(t>W(35,'saklandığı'))g+=card('BULDUN!',640,100,56,t,W(35,'buluyorsun')-.3);g+=ring(560,Y-LG*1.6-60,t,W(35,'antenlerinle'),'#b57bff',60)}
 else if(t<ST[37]){g+=leafFloor(t);const n=lerp(0,50,ph(t,W(36,'onlarca')-.3,E(36)));g+=lb(400,Y-LG*1.7,1.7,t,{});for(let i=0;i<6;i++){const q=((t*.6+i/6)%1);g+=aphid(lerp(1200,620,q),Y-40,.45,t,{op:Math.min(1,(1-q)*4),flip:1})}
  g+=card('YETİŞKİN',1080,200,40,t,ST[36]+.2);g+=big(num(n),780,250,110,t,W(36,'onlarca')-.3,'#fff');g+=card('BİR GÜNDE',780,350,42,t,W(36,'bir günde'))}
 else if(t<ST[38]){g+=rays('#fff0c8','#ffe0a0',t);g+=tb(320,420,1.3,t,{});for(let i=0;i<24;i++)g+=aphid(640+(i%6)*100,240+Math.floor(i/6)*100,.4*pop(t,ST[37]+i*.06,.3),t,{ph:i});g+=big('BİNLERCE!',640,130,100,t,W(37,'binlerce'),'#ffd23f')}
 else if(t<ST[39]){g+=plant(t);g+=person(300,700,1.6,'#6cbf4a',{hat:1});g+=tb(900,220,.6,t,{rot:30});g+=heart(300,250,.8,t,W(38,'sever'))+heart(420,200,.6,t,W(38,'sever')+.3);g+=card('BAHÇENİN BEKÇİSİ',640,90,48,t,W(38,'bekçisisin')-.6)}
 else{g+=greenhouse(t);g+=person(300,700,1.4,'#e9a94a',{box:1});const rp=ph(t,W(39,'uğur böceği')-.5,E(39)+.4);for(let i=0;i<6;i++){const q=Math.min(1,Math.max(0,rp*2-i*.15));if(q>0)g+=tb(410+q*(140+i*110),390-Math.sin(q*Math.PI)*120-i*10,.3,t,{open:1,fly:1})}
  g+=spray(1080,700,.9,pop(t,W(39,'zehirli'),.4),t);g+=xmark(1100,500,.9,t,W(39,'yerine'));g+=card('İLAÇ YERİNE UĞUR BÖCEĞİ',640,90,42,t,W(39,'yerine'))}
 return g}
function sDefend(t){let g='';
 if(t<ST[41]){g+=leafFloor(t);g+=lb(700,Y-LG*1.4,1.4,t,{});g+=bird(260,300,1.1,t,{});g+=card('HERKES GÖRÜR!',640,100,52,t,W(40,'herkes'));g+=qmark(400,170,.7,t,W(40,'tehlikeli'))}
 else if(t<ST[42]){g+=warm(t);g+=lb(560,440,2,t,{});const sp=pop(t,W(41,'uyarı')-.2,.5);if(sp>0)g+=`<g transform="translate(1000,300) scale(${f1(sp)})"><path d="M0,-110 L110,80 L-110,80Z" fill="#ffd23f" stroke="${K}" stroke-width="8" stroke-linejoin="round"/><text y="50" text-anchor="middle" font-size="130" fill="${K}">!</text></g>`;
  g+=card('UYARI RENGİ',640,100,52,t,W(41,'uyarı'),{until:W(41,'Ben')-.2});if(t>W(41,'Ben'))g+=card('BEN ACIYIM, BENİ YEME!',640,100,46,t,W(41,'Ben'),{bg:'#ffb3b3'})}
 else if(t<ST[43]){g+=leafFloor(t);const p=ph(t,ST[42],W(42,'bacak')-.2);g+=bird(lerp(100,380,p),300,1.2,t,{open:1});const bl=ph(t,W(42,'sarı')-.3,W(42,'sarı')+.6);g+=lb(760,Y-LG*1.6,1.6,t,{bleed:bl});
  g+=ring(760,Y-10,t,W(42,'bacak'),'#ffd21e',90);g+=card('DİKKAT KUŞ!',640,100,52,t,ST[42]+.1,{until:W(42,'sarı')-.3,bg:'#ffb3b3'});if(t>W(42,'sarı'))g+=card('SARI, ACI SIVI',640,100,52,t,W(42,'sarı'))}
 else if(t<ST[44]){g+=leafFloor(t);const p=ph(t,W(43,'bir daha')-.4,E(43));g+=bird(lerp(380,-200,p),lerp(300,120,p),1.2,t,{flip:p>0,fly:p>0,yuck:1});g+=lb(760,Y-LG*1.6,1.6,t,{bleed:1-ph(t,ST[43],ST[43]+1)});
  g+=card('IYYY!',380,130,56,t,ST[43]+.2,{until:W(43,'bir daha')-.4});if(t>W(43,'bir daha'))g+=card('BİR DAHA ASLA!',640,100,52,t,W(43,'bir daha'));if(t>W(43,'bulaşmaz'))g+=tick(1060,300,1,t,W(43,'bulaşmaz'))}
 else{g+=leafFloor(t);const d=ph(t,W(44,'toplayıp')-.3,W(44,'toplayıp')+.3);g+=lb(620,Y-LG*1.6+d*10,1.6,t,{legsIn:d>.5,rot:d*8});if(t>W(44,'kıpırdamıyor'))g+=[0,1,2].map(i=>{const q=((t*.6+i/3)%1);return `<text x="${f1(820+q*60)}" y="${f1(380-q*90)}" font-size="${40+i*10}" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${f1(1-q)}">…</text>`}).join('');
  g+=card('ÖLÜ TAKLİDİ',640,100,56,t,W(44,'ölü'))}
 return g}
function sAnts(t){let g='';
 if(t<ST[46]){g+=leafFloor(t);g+=lb(860,Y-LG*1.4,1.4,t,{flip:1});const p=ph(t,ST[45],E(45)+.3);g+=ant(lerp(-200,380,p),Y-GA*1.1,1.1,t,{walk:p<1,angry:1});g+=card('KARINCALAR!',640,100,56,t,W(45,'karıncalar'),{bg:'#ffb3b3'})}
 else if(t<ST[47]){g+=plant(t);[[690,250],[760,230],[830,240],[720,290]].forEach(([x,y],i)=>g+=aphid(x,y,.55,t,{ph:i}));g+=ant(930,200,.55,t,{flip:1});g+=ant(560,470,.55,t,{});
  const dp=ph(t,W(46,'tatlı')-.2,W(46,'tatlı')+1);if(dp>0)g+=`<path d="M770,${f1(270+40*dp)} q16,24 0,38 q-16,-14 0,-38Z" fill="#ffd24a" stroke="${K}" stroke-width="4"/>`;
  g+=card('TATLI DAMLA',640,90,50,t,W(46,'tatlı'),{until:W(46,'sürü')-.3});if(t>W(46,'sürü'))g+=card('KARINCA ÇOBAN!',640,90,52,t,W(46,'sürü'))}
 else{g+=leafFloor(t);[[1060,Y-40],[1160,Y-30]].forEach(([x,y],i)=>g+=aphid(x,y,.5,t,{ph:i,flip:1}));const k=ph(t,W(47,'saldırıp')-.2,E(47)+.4);
  g+=lb(lerp(700,-200,k),Y-LG*1.3-(k>0?Math.abs(Math.sin(k*20))*20:0),1.3,t,{flip:k>0,walk:1});g+=ant(lerp(980,300,k),Y-GA*1.1,1.1,t,{flip:1,walk:1,angry:1});
  g+=card('ISIRIR!',640,100,56,t,W(47,'ısırır')-.3,{bg:'#ffb3b3',until:W(47,'kovalar')-.2});if(t>W(47,'kovalar'))g+=card('KAÇ!',640,100,60,t,W(47,'kovalar'))}
 return g}
function sWinter(t){let g='';
 if(t<ST[49]){g+=leafFloor(t,{sky:'#f2dcc0',c:'#d9a84a',sun:0})+leaves(t);for(let i=0;i<6;i++){const q=ph(t,ST[48]+i*.4,ST[48]+i*.4+2.5);g+=tb(lerp(-100+i*80,560+(i%3)*80,q),lerp(120+i*40,330+Math.floor(i/3)*90,q),.35,t,{open:1-q,fly:q<1})}
  g+=card('SONBAHAR',640,90,54,t,ST[48]+.2,{until:W(48,'kalabalık')-.2});if(t>W(48,'kalabalık'))g+=card('HEP BİRLİKTE!',640,90,54,t,W(48,'kalabalık'))}
 else if(t<ST[50]){g+=`<rect width="1280" height="720" fill="#f2dcc0"/>`;const pan=(x,y,inner,a)=>{const p=pop(t,a,.5);if(p<=0)return '';return `<g transform="translate(${x},${y}) scale(${f1(p)})"><rect x="-180" y="-150" width="360" height="300" rx="20" fill="#fffdf6" stroke="${K}" stroke-width="6"/><svg x="-170" y="-140" width="340" height="280" viewBox="0 0 340 280">${inner}</svg></g>`};
  const bk=`<rect width="340" height="280" fill="#8a5a32"/>`+[20,90,170,250,320].map(x=>`<path d="M${x},0 Q${x+20},140 ${x-10},280" stroke="#6a4224" stroke-width="14" fill="none"/>`).join('')+tb(120,140,.4,t,{})+tb(220,170,.4,t,{rot:30});
  const lf=`<rect width="340" height="280" fill="#d9b48a"/>`+[0,1,2,3,4].map(i=>`<ellipse cx="${60+i*60}" cy="${100+(i%2)*80}" rx="70" ry="30" fill="${['#e07a2a','#d9a42a','#b8552a'][i%3]}" stroke="${K}" stroke-width="3" transform="rotate(${i*30} ${60+i*60} ${100+(i%2)*80})"/>`).join('')+tb(170,150,.4,t,{});
  const wn=`<rect width="340" height="280" fill="#e8e0d0"/>`+windowF(170,120,.7)+tb(110,240,.3,t,{})+tb(220,238,.3,t,{});
  g+=pan(230,380,bk,W(49,'Ağaç'))+pan(640,380,lf,W(49,'kuru'))+pan(1050,380,wn,W(49,'pencere'));g+=card('AĞAÇ KABUĞU',230,620,32,t,W(49,'Ağaç'))+card('KURU YAPRAK',640,620,32,t,W(49,'kuru'))+card('PENCERE',1050,620,32,t,W(49,'pencere'));g+=card('SAKLAN!',640,110,54,t,ST[49]+.2)}
 else if(t<ST[51]){g+=bark(t,{bg:'#7a5030'})+snow(t,40);for(let i=0;i<9;i++)g+=tb(520+(i%3)*120,240+Math.floor(i/3)*120,.5,t,{rot:(i*37)%60-30});
  [0,1,2].forEach(i=>{const q=((t*.5+i/3)%1);g+=`<text x="${f1(920+q*60)}" y="${f1(260-q*90)}" font-size="${40+i*10}" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${f1(1-q)}">Z</text>`});
  g+=card('KIŞ UYKUSU',640,90,54,t,W(50,'kışı'),{until:W(50,'yemek')-.3});if(t>W(50,'yemek'))g+=card('YEMEK YOK',640,90,52,t,W(50,'yemek'))}
 else if(t<ST[52]){g+=bark(t,{bg:'#7a5030'});const n=Math.floor(lerp(10,120,ph(t,ST[51],W(51,'halı'))));for(let i=0;i<n;i++){const c=i%12,r=Math.floor(i/12);g+=tb(150+c*90+(r%2)*45,200+r*55,.36,t,{rot:(i*53)%80-40})}
  g+=card('YÜZLERCE!',640,90,54,t,W(51,'yüzlerce'),{until:W(51,'halı')-.3});if(t>W(51,'halı'))g+=card('KIRMIZI BENEKLİ HALI!',640,90,48,t,W(51,'halı'))}
 else if(t<ST[53]){g+=leafFloor(t,{});for(let i=0;i<8;i++)g+=flower(80+i*160,Y-80+(i%2)*20,.5,t,FC[i%5],{st:0});const p=ph(t,W(52,'uyanıyor'),E(52)+.4);g+=lb(lerp(400,900,p),lerp(Y-LG*1.4,220,p),1.4,t,{open:p>0?1:0,fly:p>0});
  g+=card('BAHAR!',640,90,56,t,ST[52]+.2,{until:W(52,'aylıkken')-.3});if(t>W(52,'aylıkken'))g+=card('YAKLAŞIK 9 AYLIK',640,90,50,t,W(52,'aylıkken'))}
 else{if(t<W(53,'yumurtalarını')-.3){g+=leafFloor(t);g+=lb(440,Y-LG*1.4,1.4,t,{});g+=lb(840,Y-LG*1.4,1.4,t,{flip:1,ph:1});g+=heart(640,330,1,t,W(53,'eş'))}
  else{g+=`<rect width="1280" height="720" fill="#d8f0c0"/><path d="M-100,-40 Q640,260 1380,-40 L1380,-200 L-100,-200Z" fill="#7cc35a" stroke="${K}" stroke-width="6"/>`;g+=eggs(580,250,1.2,Math.floor(lerp(0,24,ph(t,W(53,'yumurtalarını')-.3,E(53)))));g+=lb(1000,200,1,t,{rot:180,flip:1});g+=card('YENİ YUMURTALAR',640,560,48,t,W(53,'yumurtalarını'))}
  g+=card('BİR EŞ',640,90,52,t,W(53,'eş'),{until:W(53,'yumurtalarını')-.4})}
 return g}
function sFacts(t){let g='';
 if(t<ST[55]){g+=warm(t);g+=tb(400,410,1.7,t,{});g+=`<g transform="translate(900,380)">`+(t>W(54,'yaş')?`<text text-anchor="middle" font-size="120" fill="${K}">YAŞ</text>`:'')+`</g>`;g+=xmark(900,340,1.3,t,W(54,'öğrenemezsin'));
  g+=card('BENEK ≠ YAŞ',640,100,54,t,W(54,'beneklerini'),{until:W(54,'türe')-.3});if(t>W(54,'türe'))g+=card('TÜRE GÖRE DEĞİŞİR',640,100,50,t,W(54,'türe'))}
 else if(t<ST[56]){g+=rays('#fff0c8','#ffe0a0',t);const V=[[W(55,'sarısı'),{c:'#ffd21e',pat:S22,n:1}],[W(55,'siyahı'),{c:'#222',sc:'#e8333f',pat:[[-34,-10,16],[34,-10,16]],n:1}],[W(55,'turuncusu'),{c:'#ff8a1e',pat:[[-30,-20,8],[30,-20,8],[-36,20,8],[36,20,8],[-14,56,7],[14,56,7]],n:1}],[W(55,'yirmi'),{c:'#ffd21e',pat:S22,n:1}]];
  g+=tb(640,400,1,t,{});V.forEach(([a,o],i)=>{const p=pop(t,a,.5);if(p>0)g+=`<g transform="translate(${[200,420,860,1080][i]},${i%2?480:340}) scale(${f1(p)})">${tb(0,0,.9,t,o)}</g>`});
  g+=card('BİNLERCE TÜR!',640,100,54,t,W(55,'binlerce'));if(t>W(55,'yirmi'))g+=card('22 BENEK!',1080,640,40,t,W(55,'yirmi'))}
 else{g+=leafFloor(t);g+=lb(480,Y-LG*1.6,1.6,t,{});g+=clock(960,300,1.1,t,ST[56]+.3);g+=big('~1 YIL',960,520,84,t,W(56,'bir yıl'),'#ffd23f');g+=card('ÖMÜR',640,100,56,t,ST[56]+.2)}
 return g}
const REC=[[sLarva,()=>W(7,'timsaha')+.6,57,'larva'],[sPupa,()=>W(18,'pupa')+.6,57,'pupada'],[sAdult,()=>W(27,'İşte')+.3,57,'kırmızı'],[sWing,()=>W(30,'vızzz')+.8,58,'uçtun'],[sEat,()=>W(37,'binlerce')+.5,58,'yaprak biti'],[sDefend,()=>W(42,'sarı')+.6,58,'sarı sıvınla']];
function sRecap(t){let g=bgFlat('#ffe9a0','#ffdd70',t);const sc=t<ST[58]-.3?57:58;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const ww=380,hh=ww*9/16,x=(1280-arr.length*410)/2+i*410+15,y=230;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${f1(p)}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[57]);return g}
function sDanger(t){let g='';
 if(t<ST[60]){g+=leafFloor(t);const n=8-Math.floor(lerp(0,6,ph(t,W(59,'azalıyor')-.3,E(59))));for(let i=0;i<n;i++)g+=tb(130+i*145,Y-40-(i%2)*50,.4,t,{rot:(i*23)%30-15});g+=card('AZALIYORLAR',640,100,54,t,W(59,'azalıyor'),{bg:'#ffb3b3'})}
 else{const dr=ph(t,W(60,'çayırlar')-.3,W(60,'çayırlar')+1);g+=leafFloor(t,{wilt:dr,sky:lc('#bfe6ff','#e9dcc0',dr)});g+=spray(220,640,1,pop(t,W(60,'Tarım'),.4),t);g+=tb(640,Y-60,.6,t,{});
  if(t>W(60,'istilacı'))g+=tb(1000,Y-60,.6*pop(t,W(60,'istilacı'),.5),t,{c:'#ff8a1e',pat:[[-30,-20,9],[30,-20,9],[-40,16,9],[40,16,9],[-24,50,9],[24,50,9],[-10,-40,7],[10,-40,7]],n:1})+card('İSTİLACI TÜR',1000,380,36,t,W(60,'istilacı'));
  g+=card('İLAÇ',220,330,40,t,W(60,'Tarım'))+card('YOK OLAN ÇAYIRLAR',640,100,46,t,W(60,'çayırlar'))}
 return g}
function sHelp(t){let g='';
 if(t<ST[62]){g+=leafFloor(t);for(let i=0;i<6;i++)g+=flower(120+i*110,Y-60,.5*pop(t,W(61,'çiçek')+i*.12,.4),t,FC[i%5],{st:0});
  if(t>W(61,'kuru'))for(let i=0;i<7;i++)g+=`<ellipse cx="${880+(i%4)*50}" cy="${Y-20-Math.floor(i/4)*30}" rx="40" ry="16" fill="${['#e07a2a','#d9a42a','#b8552a'][i%3]}" stroke="${K}" stroke-width="3" transform="rotate(${i*25} ${880+(i%4)*50} ${Y-20-Math.floor(i/4)*30})"/>`;
  g+=spray(1180,Y+60,.6,pop(t,W(61,'böcek ilacı')-.2,.4),t);g+=xmark(1180,Y-60,.8,t,W(61,'böcek ilacı'));g+=tb(400,260,.5,t,{open:1,fly:1});
  g+=card('ÇİÇEK EK',640,100,52,t,W(61,'çiçek'),{until:W(61,'kuru')-.2});if(t>W(61,'kuru'))g+=card('YAPRAKLARI BIRAK',640,100,50,t,W(61,'kuru'),{until:W(61,'böcek ilacı')-.2});if(t>W(61,'böcek ilacı'))g+=card('İLAÇ YOK!',640,100,54,t,W(61,'böcek ilacı'))}
 else{g+=leafFloor(t);const mv=ph(t,W(62,'nazikçe')-.2,E(62));g+=hand(420+mv*120,620,2.2);g+=tb(lerp(470,760,mv),lerp(420,Y-40,mv),.55,t,{rot:mv*30});
  g+=xmark(900,260,.7,t,W(62,'ezme'));g+=card('EZME!',640,100,56,t,W(62,'ezme'),{until:W(62,'dilek')-.2});if(t>W(62,'dilek'))g+=card('BİR DİLEK TUT',640,100,52,t,W(62,'dilek'),{until:W(62,'nazikçe')-.2});if(t>W(62,'nazikçe'))g+=card('NAZİKÇE BIRAK',640,100,52,t,W(62,'nazikçe'));g+=spark(300,260,1,t,W(62,'dilek'))}
 return g}
function sFinal(t){let g=rays('#ffe9a0','#ffdd70',t);for(let k=0;k<8;k++){const a=k/8*Math.PI*2+t*.3;g+=tb(640+Math.cos(a)*480,400+Math.sin(a)*240,.35,t,{open:1,fly:1,rot:a*57+90})}
 g+=lb(620,420,1.8,t,{});g+=spark(330,250,1,t,ST[63]+.3)+spark(960,240,.9,t,ST[63]+.6);
 if(t<ST[64]-.3)g+=card('SÜPER KAHRAMAN!',640,110,54,t,W(63,'süper'));else g+=card('SEN BİR UĞUR BÖCEĞİSİN!',640,110,50,t,W(64,'Çünkü'),{bg:'#ffd34d'});return g}
function kartResmi(){const t=3;return `${leafFloor(t)}${aphid(1040,Y-40,.6,t,{flip:1})}${lb(560,Y-LG*1.9-10,1.9,t,{})}${big('SEN BİR UĞUR BÖCEĞİSİN!',640,150,62,t,0,'#ffd34d')}`}

// ================= kurgu =================
const SH=[[0,sIntro],[B(2),sEgg,'zoom'],[B(5),sHatch,'fade'],[B(7),sLarva,'push'],[B(12),sGrow,'fade'],[B(17),sPupa,'fade'],[B(22),sAdult,'iris'],[B(28),sWing,'push'],
 [B(35),sEat,'fade'],[B(40),sDefend,'push'],[B(45),sAnts,'fade'],[B(48),sWinter,'iris'],[B(54),sFacts,'push'],[B(57),sRecap,'iris'],[B(59),sDanger,'fade'],[B(61),sHelp,'push'],[B(63),sFinal,'fade']];
