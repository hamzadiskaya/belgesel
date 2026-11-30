// ================= fil (Afrika savan fili) =================
const EC='#9aa3ad',GR='#e9c46a';
// yandan fil, sağa bakar; orijin ayakların ortası (yer).
// o: calf, walk, fast, ph, shake, tr(mod: down|swing|up|mouth|drink|spray|snork|tip), tk(0-1), tip:[x,y], ctrl:[x,y] (yerel),
//    tusk(0-1.3), flap, mud(0-1), col, flip, hlT(hortum sarı), hlE(kulak pembe+damar), sleep, mouth, hair
function eleph(x,y,s,t,o={}){const calf=!!o.calf;
 const P=calf?{L:100,rx:120,ry:86,hr:86,lw:25}:{L:150,rx:175,ry:115,hr:88,lw:32};
 const base=o.col||EC;const c=o.mud?lc(base,'#7a5636',o.mud):base;const d=lc(c,'#000000',.22);
 const p0=o.ph||0;const w=o.walk?Math.sin(t*(o.fast?9:4.2)+p0):0;const bob=o.walk?-Math.abs(w)*(o.fast?8:4):0;const sh=o.shake?Math.sin(t*30)*3:0;
 const L=P.L,by=-L-P.ry*.8,hx=P.rx*.92,hy=by-P.ry*.5;
 const leg=(lx,a,col)=>`<g transform="rotate(${a} ${lx} ${-L})"><path d="M${lx-P.lw},${-L-30} L${lx-P.lw-3},-6 Q${lx},5 ${lx+P.lw+3},-6 L${lx+P.lw},${-L-30}Z" fill="${col}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M${lx-P.lw+8},${-L*.45} q${P.lw-8},8 ${2*P.lw-16},0" fill="none" stroke="${lc(col,'#000000',.25)}" stroke-width="3"/>${[-.55,0,.55].map(k=>`<path d="M${lx+k*P.lw-7},-3 q7,-13 14,0" fill="#efe8da" stroke="${K}" stroke-width="3"/>`).join('')}</g>`;
 const A=w*(o.fast?24:14);
 let g=leg(-P.rx*.36,A,d)+leg(P.rx*.62,-A,d);
 let b='';
 // kuyruk
 const ts=Math.sin(t*2.2+p0)*10;b+=`<path d="M${-P.rx*.95},${by-20} Q${-P.rx*1.08+ts},${by+40} ${-P.rx*1.02+ts},${by+P.ry*.75}" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M${-P.rx*.95},${by-20} Q${-P.rx*1.08+ts},${by+40} ${-P.rx*1.02+ts},${by+P.ry*.75}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M${-P.rx*1.02+ts-6},${by+P.ry*.75} l6,22 l6,-22Z" fill="${K}"/>`;
 b+=`<ellipse cx="0" cy="${by}" rx="${P.rx}" ry="${P.ry}" fill="${c}" stroke="${K}" stroke-width="${SW}"/>`;
 b+=`<path d="M${-P.rx*.6},${by+P.ry*.7} Q0,${by+P.ry*1.02} ${P.rx*.6},${by+P.ry*.7}" fill="none" stroke="${lc(c,'#ffffff',.3)}" stroke-width="9" stroke-linecap="round" opacity=".6"/>`;
 b+=`<path d="M${-P.rx*.3},${by-P.ry*.5} q10,14 0,28 M${-P.rx*.15},${by-P.ry*.55} q10,14 0,28" fill="none" stroke="${d}" stroke-width="3" stroke-linecap="round"/>`;
 if(o.mud)for(let i=0;i<7;i++)b+=`<circle cx="${-P.rx*.7+i*P.rx*.24}" cy="${by-P.ry*.3+(i%3)*24}" r="${8+(i%2)*5}" fill="${lc(c,'#000000',.3)}" opacity="${o.mud}"/>`;
 g=`<g transform="translate(${sh},${bob})">${g}${b}`;
 g+=leg(-P.rx*.6,-A,c)+leg(P.rx*.4,A,c);
 // kafa
 const hr=P.hr;let h=`<circle cx="${hx}" cy="${hy}" r="${hr}" fill="${c}" stroke="${K}" stroke-width="${SW}"/>`;
 if(calf||o.hair)for(let i=0;i<5;i++)h+=`<path d="M${hx-20+i*10},${hy-hr+4} q${-4+i*2},-16 ${-2+i*3},-24" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`;
 // fildişi uzak
 const tk=o.tusk!=null?o.tusk:(calf?0:1);const tx0=hx+hr*.45,ty0=hy+hr*.62;
 const tusk=(dx,col)=>tk>.02?`<path d="M${tx0+dx},${ty0} Q${tx0+dx+30*tk},${ty0+70*tk} ${tx0+dx+95*tk},${ty0+40*tk}" fill="none" stroke="${K}" stroke-width="${12+8*Math.min(tk,1)}" stroke-linecap="round"/><path d="M${tx0+dx},${ty0} Q${tx0+dx+30*tk},${ty0+70*tk} ${tx0+dx+95*tk},${ty0+40*tk}" fill="none" stroke="${col}" stroke-width="${6+7*Math.min(tk,1)}" stroke-linecap="round"/>`:'';
 g+=tusk(-14,'#e6dcc4');
 g+=h;
 // ağız
 g+=`<path d="M${hx+hr*.2},${hy+hr*.55} q${hr*.2},${hr*.3} ${hr*.45},${hr*.05}" fill="${o.mouth?'#c96a7a':'none'}" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`;
 // göz
 const bl=o.sleep?0:(((t*.37+p0)%3.3)<.1?.15:1);const ex=hx+hr*.3,ey=hy-hr*.18;
 g+=bl<.2?`<path d="M${ex-11},${ey} q11,8 22,0" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`:`<ellipse cx="${ex}" cy="${ey}" rx="${calf?13:10}" ry="${(calf?15:12)*bl}" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${ex+3}" cy="${ey+1}" r="${(calf?7:5.5)*bl}" fill="#2a2a2a"/><circle cx="${ex+5}" cy="${ey-2}" r="2" fill="#fff"/>`;
 g+=`<path d="M${ex-14},${ey-18} q14,-8 26,-2" fill="none" stroke="${K}" stroke-width="3.5" stroke-linecap="round"/>`;
 if(calf)g+=`<ellipse cx="${ex+4}" cy="${ey+26}" rx="11" ry="6" fill="#ffb3b3" opacity=".6"/>`;
 // kulak
 const fl=o.flap?(.5+.5*Math.sin(t*7+p0)):0;const ax=hx-hr*.15,ay=hy-hr*.2;const es=calf?.9:1.15;
 const ec=o.hlE?'#ffc2c2':c;
 let ea=`<path d="M0,-60 C-80,-95 -150,-50 -145,40 C-140,120 -70,160 -15,110 C10,80 15,0 0,-60Z" fill="${ec}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/><path d="M-12,-40 C-70,-60 -118,-30 -115,35 C-112,90 -60,115 -25,85" fill="none" stroke="${lc(ec,'#000000',.15)}" stroke-width="5"/>`;
 if(o.hlE)ea+=[[-20,0,-90,-30],[-20,20,-100,50],[-20,40,-60,100],[-20,10,-120,10]].map(([a1,b1,a2,b2])=>`<path d="M${a1},${b1} Q${(a1+a2)/2},${(b1+b2)/2-20} ${a2},${b2}" fill="none" stroke="#e04f5f" stroke-width="5" stroke-linecap="round"/>`).join('');
 g+=`<g transform="translate(${ax},${ay}) scale(${es*(1-.45*fl)},${es})">${ea}</g>`;
 // hortum
 const Bx=hx+hr*.55,By=hy+hr*.15;const tr=o.tr||'down';
 const down=[[Bx+hr*.5,lerp(By,-30,.5)],[Bx+hr*.35,calf?-40:-30]];
 const sw=Math.sin(t*5+p0);
 const M={down,swing:[[Bx+60+sw*50,By+70],[Bx+40+sw*120,-60+Math.abs(sw)*50]],up:[[Bx+110,By-30],[Bx+80,By-190]],mouth:[[Bx+80,By+110],[Bx-20,By+40]],
  drink:[[Bx+90,By+120],[Bx+150,-8]],spray:[[Bx+70,By-230],[hx-150,hy-130]],snork:[[Bx+40,By-90],[Bx+25,By-220]],tip:[o.ctrl||[Bx+60,By+80],o.tip||[Bx+100,-30]]};
 const md=M[tr]||down;const q=o.tk!=null?o.tk:1;const C2=[lerp(down[0][0],md[0][0],q),lerp(down[0][1],md[0][1],q)],T2=[lerp(down[1][0],md[1][0],q),lerp(down[1][1],md[1][1],q)];
 const tc=o.hlT?'#ffd34d':c;const tw=calf?30:40;
 let tp=`M${Bx},${By} Q${C2[0]},${C2[1]} ${T2[0]},${T2[1]}`;
 g+=`<path d="${tp}" fill="none" stroke="${K}" stroke-width="${tw+10}" stroke-linecap="round"/><path d="${tp}" fill="none" stroke="${tc}" stroke-width="${tw}" stroke-linecap="round"/>`;
 for(let i=1;i<8;i++){const u=i/8;const px=(1-u)*(1-u)*Bx+2*(1-u)*u*C2[0]+u*u*T2[0],py=(1-u)*(1-u)*By+2*(1-u)*u*C2[1]+u*u*T2[1];const dx=2*(1-u)*(C2[0]-Bx)+2*u*(T2[0]-C2[0]),dy=2*(1-u)*(C2[1]-By)+2*u*(T2[1]-C2[1]);const n=Math.hypot(dx,dy)||1;const nx=-dy/n*tw*.38,ny=dx/n*tw*.38;g+=`<path d="M${px-nx},${py-ny} L${px+nx},${py+ny}" stroke="${lc(tc,'#000000',.25)}" stroke-width="3" stroke-linecap="round"/>`}
 g+=`<circle cx="${T2[0]}" cy="${T2[1]}" r="${tw*.42}" fill="${lc(tc,'#000000',.15)}" stroke="${K}" stroke-width="4"/><circle cx="${T2[0]-4}" cy="${T2[1]}" r="3" fill="${K}"/><circle cx="${T2[0]+5}" cy="${T2[1]}" r="3" fill="${K}"/>`;
 g+=tusk(0,'#fff8e6');
 if(o.sleep)g+=`<text x="${hx+40}" y="${hy-hr-20-((t*30)%40)}" font-size="44" fill="#fff" stroke="${K}" stroke-width="5" paint-order="stroke">Z</text><text x="${hx+80}" y="${hy-hr-60-((t*30+20)%40)}" font-size="32" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke">z</text>`;
 g+='</g>';
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})">${g}</g>`}

function acacia(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-10,0 Q-14,-80 -4,-150 L-40,-200 M-4,-150 L40,-210" fill="none" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M-10,0 Q-14,-80 -4,-150 L-40,-200 M-4,-150 L40,-210" fill="none" stroke="#8a5a30" stroke-width="12" stroke-linecap="round"/><ellipse cx="0" cy="-225" rx="170" ry="38" fill="#6fae4a" stroke="${K}" stroke-width="5"/><ellipse cx="-30" cy="-235" rx="90" ry="16" fill="#88c860"/></g>`}
function grass(x,y,s,col='#c9a43a'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-20,0 L-26,-40 M-8,0 L-6,-52 M4,0 L12,-46 M16,0 L28,-34" stroke="${col}" stroke-width="6" stroke-linecap="round"/></g>`}
function savanna(t,o={}){const nt=o.night||0,dr=o.dry||0;
 let sky=o.dusk?'#ffb37a':lc('#bfe6f5','#1d2747',nt);if(o.heat)sky=lc(sky,'#ffe08a',.4);
 let g=`<rect x="-2000" y="-1500" width="6000" height="2000" fill="${sky}"/>`;
 if(nt>.3)g+=stars(t,40)+moon(1130,160,40);else g+=`<circle cx="1140" cy="150" r="${o.dusk?70:52}" fill="${o.dusk?'#ffde7a':'#fff3a0'}" stroke="${K}" stroke-width="5"/>`;
 const f1=lc(lc('#b8c96a','#d9b26a',dr),'#3a3f5e',nt*.7),f2=lc(lc(GR,'#d8a860',dr),'#5a5470',nt*.7);
 g+=`<path d="M-2000,470 Q-1500,430 -1000,460 Q-500,420 0,455 Q500,425 1000,455 Q1500,430 2000,455 Q2500,430 3000,460 L3000,1500 L-2000,1500Z" fill="${f1}" stroke="${K}" stroke-width="4"/>`;
 (o.trees||[[180,480,.55],[1000,470,.45]]).forEach(([a,b,c])=>g+=acacia(a,b,c));
 g+=`<path d="M-2000,520 Q-1000,500 0,520 Q640,540 1280,515 Q2000,500 3000,520 L3000,1500 L-2000,1500Z" fill="${f2}" stroke="${K}" stroke-width="5"/>`;
 if(dr>.5)for(let i=0;i<12;i++)g+=`<path d="M${-200+i*150},${600+(i%3)*35} l30,15 l-10,20 l35,10" fill="none" stroke="${lc(f2,'#000000',.3)}" stroke-width="4" stroke-linecap="round"/>`;
 else for(let i=0;i<16;i++)g+=grass(-300+i*130,560+(i%3)*50,.9,lc(f2,'#7a6020',.3));
 if(o.pond){const [px,py,pw]=o.pond;g+=`<ellipse cx="${px}" cy="${py}" rx="${pw}" ry="${pw*.2}" fill="${o.mud?'#8a6440':'#5ab8e0'}" stroke="${K}" stroke-width="5"/><ellipse cx="${px-pw*.2}" cy="${py-pw*.04}" rx="${pw*.45}" ry="${pw*.05}" fill="${o.mud?'#a88058':'#a8e0f5'}" opacity=".7"/>`}
 if(o.inner)g+=o.inner;
 if(o.heat)for(let i=0;i<6;i++){const q=((t*.5+i/6)%1);g+=`<path d="M${120+i*200},${640-q*120} q15,-15 0,-30 q-15,-15 0,-30" fill="none" stroke="#fff" stroke-width="5" opacity="${.6*(1-q)}"/>`}
 return g}
function lion(x,y,s,t,o={}){const w=o.walk?Math.sin(t*6):0;return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"><path d="M-70,-70 v70 M-45,-70 v70 M45,-70 v70 M70,-70 v70" stroke="${K}" stroke-width="20" stroke-linecap="round"/><path d="M-70,-70 l${w*10},70 M-45,-70 l${-w*10},70 M45,-70 l${-w*10},70 M70,-70 l${w*10},70" stroke="#e0a84a" stroke-width="12" stroke-linecap="round"/><path d="M-100,-90 q-50,-10 -60,-60" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/><circle cx="-160" cy="-152" r="10" fill="#8a5a20"/><ellipse cx="0" cy="-95" rx="105" ry="45" fill="#e8b45a" stroke="${K}" stroke-width="5"/><circle cx="105" cy="-125" r="62" fill="#a8641e" stroke="${K}" stroke-width="5"/><circle cx="118" cy="-120" r="40" fill="#e8b45a" stroke="${K}" stroke-width="4"/><circle cx="128" cy="-130" r="5" fill="${K}"/><ellipse cx="154" cy="-112" rx="8" ry="6" fill="${K}"/></g>`}
function person(x,y,s,c='#5aa5c9',hat){return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/>${hat?`<path d="M-46,-228 L46,-228 L30,-240 Q0,-270 -30,-240Z" fill="${hat}" stroke="${K}" stroke-width="4"/>`:''}<rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
function scale2(x,y,s,tilt,L,R){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-10" y="-200" width="20" height="200" fill="#9aa1a8" stroke="${K}" stroke-width="4"/><path d="M-60,0 L60,0 L40,-20 L-40,-20Z" fill="#7a8592" stroke="${K}" stroke-width="4"/><g transform="translate(0,-200) rotate(${tilt})"><rect x="-240" y="-8" width="480" height="16" rx="8" fill="#c9cdd2" stroke="${K}" stroke-width="4"/><g transform="translate(-220,0) rotate(${-tilt})"><path d="M-80,60 L80,60 L60,90 L-60,90Z" fill="#c9cdd2" stroke="${K}" stroke-width="4"/><path d="M0,0 L-70,60 M0,0 L70,60" stroke="${K}" stroke-width="3"/>${L}</g><g transform="translate(220,0) rotate(${-tilt})"><path d="M-80,60 L80,60 L60,90 L-60,90Z" fill="#c9cdd2" stroke="${K}" stroke-width="4"/><path d="M0,0 L-70,60 M0,0 L70,60" stroke="${K}" stroke-width="3"/>${R}</g></g></g>`}
function bottle(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-40" y="-110" width="80" height="140" rx="20" fill="#fff" stroke="${K}" stroke-width="5"/><rect x="-20" y="-150" width="40" height="44" rx="8" fill="#ffb3c6" stroke="${K}" stroke-width="5"/><rect x="-34" y="-60" width="68" height="84" rx="14" fill="#f6f1e4"/></g>`}
function drop(x,y,s,c='#5ab8e0'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-40 C20,-10 30,6 30,18 A30,30 0 0 1 -30,18 C-30,6 -20,-10 0,-40Z" fill="${c}" stroke="${K}" stroke-width="4"/><ellipse cx="-10" cy="14" rx="6" ry="10" fill="#fff" opacity=".7"/></g>`}
function thermo(x,y,s,v){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-22" y="-200" width="44" height="200" rx="22" fill="#fff" stroke="${K}" stroke-width="5"/><rect x="-10" y="${-20-v*160}" width="20" height="${30+v*160}" fill="#e04f5f"/><circle cx="0" cy="20" r="36" fill="#e04f5f" stroke="${K}" stroke-width="5"/></g>`}
function bone(x,y,s,r=0){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><rect x="-60" y="-10" width="120" height="20" rx="10" fill="#f4efe2" stroke="${K}" stroke-width="4"/><circle cx="-62" cy="-12" r="14" fill="#f4efe2" stroke="${K}" stroke-width="4"/><circle cx="-62" cy="12" r="14" fill="#f4efe2" stroke="${K}" stroke-width="4"/><circle cx="62" cy="-12" r="14" fill="#f4efe2" stroke="${K}" stroke-width="4"/><circle cx="62" cy="12" r="14" fill="#f4efe2" stroke="${K}" stroke-width="4"/><rect x="-56" y="-8" width="112" height="16" fill="#f4efe2"/></g>`}
function car(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-130,-30 L-120,-70 L-60,-75 L-30,-115 L60,-115 L95,-75 L130,-70 L135,-30Z" fill="#e04f5f" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-20,-105 L55,-105 L80,-78 L-40,-78Z" fill="#bfe6f5" stroke="${K}" stroke-width="4"/><circle cx="-75" cy="-28" r="26" fill="#333" stroke="${K}" stroke-width="5"/><circle cx="85" cy="-28" r="26" fill="#333" stroke="${K}" stroke-width="5"/><circle cx="-75" cy="-28" r="10" fill="#bbb"/><circle cx="85" cy="-28" r="10" fill="#bbb"/></g>`}
function leaf(x,y,s,r=0,c='#8fd16a'){return `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})"><path d="M0,0 q40,-50 100,-20 q-40,40 -100,20Z" fill="${c}" stroke="${K}" stroke-width="4"/></g>`}
function waves(x,y,t,a,col='#fff',n=3,sp=1){if(t<a)return '';let g='';for(let i=0;i<n;i++){const p=((t-a)*.6*sp+i/n)%1;g+=`<path d="M${x+p*260},${y-60-p*40} q${30+p*40},${60+p*40} 0,${120+p*80}" fill="none" stroke="${col}" stroke-width="${8*(1-p)+2}" stroke-linecap="round" opacity="${1-p}"/>`}return g}
function tuskIcon(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-80,30 Q-20,40 40,-10 Q70,-40 80,-70 Q60,-20 0,10 Q-40,25 -80,10Z" fill="#fff8e6" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>`}
function shield(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-50 L44,-30 L40,20 Q20,50 0,60 Q-20,50 -40,20 L-44,-30Z" fill="#3a7bd5" stroke="${K}" stroke-width="5"/><path d="M-14,6 l10,12 l22,-24" stroke="#fff" stroke-width="7" fill="none"/></g>`}
function molar(x,y,s,c='#fffdf2'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-50,-30 Q-50,-50 -30,-50 L30,-50 Q50,-50 50,-30 L50,30 L-50,30Z" fill="${c}" stroke="${K}" stroke-width="5"/>${[-30,-10,10,30].map(k=>`<path d="M${k},-44 v66" stroke="#d8cfb4" stroke-width="5"/>`).join('')}</g>`}
function LBL(t){if(t<B(5))return 'GİRİŞ';if(t<B(10))return 'SEVİYE 1';if(t<B(14))return 'SEVİYE 2';if(t<B(19))return 'SEVİYE 3';if(t<B(24))return 'SEVİYE 4';if(t<B(28))return 'SEVİYE 5';if(t<B(32))return 'SEVİYE 6';if(t<B(36))return 'SEVİYE 7';if(t<B(42))return 'SEVİYE 8';if(t<B(46))return 'SEVİYE 9';if(t<B(50))return 'SEVİYE 10';if(t<B(53))return 'SEVİYE 11';return 'FİNAL'}

// ================= sahneler =================
function sBirth(t){const a=ST[1];let g='';
 if(t<ST[3]){g+=savanna(t,{});g+=eleph(470,660,.95,t,{tr:'tip',tip:[330,-40],ctrl:[300,-180]});g+=eleph(880,660,.55,t,{calf:1,flip:true});
  g+=card('YENİ DOĞDUN!',640,110,52,t,a+.2,{until:ST[2]});if(t>ST[2]){g+=card('SAVAN',640,110,56,t,W(2,'savanındasın'),{until:W(2,'şemsiye')});g+=ring(180,250,t,W(2,'şemsiye'),'#fff',90);g+=card('ŞEMSİYE GİBİ AĞAÇLAR',640,110,46,t,W(2,'şemsiye'))}}
 else if(t<ST[4]){g+=bgFlat('#eef3f7','#dfe8ef',t);g+=eleph(380,680,.85,t,{});const n=Math.round(lerp(0,22,ph(t,ST[3]+.2,W(3,'karnında')+.6)));g+=big(n+' AY',960,300,120,t,ST[3]+.2,'#ffd34d');g+=card('KARADA EN UZUN!',960,470,40,t,W(3,'karada'));g+=card('KARINDA',640,110,50,t,ST[3]+.2)}
 else{g+=bgFlat('#eef3f7','#dfe8ef',t);const tl=-12*ph(t,W(4,'Yani')+.2,W(4,'Yani')+1.2);g+=scale2(640,640,1,tl,`<g transform="translate(0,60) scale(.3)">${eleph(0,0,1,t,{calf:1})}</g>`,`<g transform="translate(0,60) scale(.42)">${person(0,0,1)}</g>`);g+=big('~100 KG',640,250,70,t,W(4,'yüz kilo'),'#ffd34d');g+=card('YENİ DOĞAN YAVRU',640,110,46,t,ST[4]+.2,{until:W(4,'Yani')});g+=card('İNSANDAN AĞIR!',640,110,48,t,W(4,'Yani'))}
 return g}
function sStand(t){let g='';
 if(t<ST[6]){g+=savanna(t,{});const d1=W(5,'düşüyorsun'),pu=W(5,'Annen');const k=t<d1?ph(t,ST[5]+.4,d1-.2):t<pu?1-ph(t,d1-.2,d1+.2):ph(t,pu,E(5));
  g+=eleph(400,660,.9,t,{tr:'tip',tip:[400,-60+0*k],ctrl:[350,-150],tk:t>pu?1:0});
  g+=`<g transform="translate(790,660) scale(1,${lerp(.55,1,k)}) translate(-790,-660)">${eleph(790,660,.55,t,{calf:1,shake:1})}</g>`;
  g+=card('TİTREK BACAKLAR',640,110,48,t,ST[5]+.2,{until:pu});if(t>d1-.2&&t<pu)g+=big('PAT!',820,300,70,t,d1-.2,'#ffb3b3');if(t>pu)g+=heart(620,320,.9,t,pu+.3)+card('NAZİK BİR İTİŞ',640,110,46,t,pu)}
 else if(t<ST[7]){const yu=W(6,'Birkaç saat');if(t<yu){g+=savanna(t,{});g+=eleph(400,660,.9,t,{});g+=eleph(790,660,.55,t,{calf:1});g+=big('HOP!',790,260,90,t,ST[6]+.2,'#ffd34d');g+=clock(1100,250,.9,t,ST[6]+.6);g+=card('YARIM SAAT',640,110,52,t,ST[6]+.4)}
  else{const a=yu,v=80;const C=[[a,640,360,1],[E(6)+.5,640+(E(6)+.5-a)*v,360,1]];g+=cam(C,t,savanna(t,{trees:[[100,480,.5],[1100,470,.45],[2000,480,.5]],inner:eleph(560+(t-a)*v,650,.85,t,{walk:1})+eleph(180+(t-a)*v,650,.5,t,{calf:1,walk:1,ph:1})}));g+=card('ANNENİN PEŞİNDEN',640,110,48,t,yu)}}
 else{g+=savanna(t,{});g+=eleph(520,660,.95,t,{});g+=eleph(560,665,.5,t,{calf:1,flip:true,tr:'down'});g+=heart(860,300,1,t,ST[7]+.5)+heart(960,240,.7,t,ST[7]+.9);g+=card('ANNE SÜTÜ',640,110,50,t,ST[7]+.2,{until:W(7,'Bunu')});g+=card('HORTUMLA DEĞİL, AĞIZLA!',640,110,44,t,W(7,'Bunu'))}
 return g}
function sTrunk1(t){let g=bgFlat('#e8f4ff','#d6ebff',t);
 if(t<ST[9]){g+=eleph(560,700,1.05,t,{calf:1,hlT:t>W(8,'uzun şey')});g+=qmark(1000,300,1,t,W(8,'ne işe'));g+=qmark(1120,230,.7,t,W(8,'Henüz'));g+=card('BU NE?',640,110,56,t,W(8,'uzun şey'))}
 else{const em=W(9,'Bazen');g+=eleph(560,700,1.05,t,{calf:1,tr:t<em?'swing':'mouth',tk:t<em?1:ph(t,em,em+.6)});
  if(t<em){g+=card('SALLANIYOR, DOLANIYOR!',640,110,44,t,ST[9]+.2);g+=big('HOOP!',1040,260,60,t,W(9,'dolanıyor'),'#fff')}else{g+=card('HORTUM EMMEK',640,110,50,t,em+.3);g+=heart(1000,300,1,t,em+1)}}
 return g}
function sHerd(t){let g='';
 if(t<ST[11]){const a=ST[10],v=60;const C=[[a,640,360,.85],[E(10)+.5,640+(E(10)+.5-a)*v,360,.85]];let inner='';[[-120,1,0],[300,1.05,.7],[720,1,1.4],[1120,.95,2]].forEach(([x,s,p])=>inner+=eleph(x+(t-a)*v,640,.8*s,t,{walk:1,ph:p}));[[520,0],[930,1]].forEach(([x,p])=>inner+=eleph(x+(t-a)*v,650,.45,t,{calf:1,walk:1,ph:p}));
  g+=cam(C,t,savanna(t,{trees:[[0,480,.5],[900,470,.45],[1700,480,.5]],inner}));g+=card('1 HAFTALIK',1080,110,44,t,ST[10]+.2);g+=card('SÜRÜN',560,110,52,t,W(10,'Sürünü'))}
 else if(t<ST[12]){g+=savanna(t,{});g+=eleph(560,670,1.15,t,{tusk:1.2});g+=eleph(1040,670,.5,t,{calf:1,flip:true});g+=ring(560,330,t,W(11,'en yaşlı'),'#ffd34d',110);
  g+=card('EN YAŞLI DİŞİ',640,110,48,t,W(11,'en yaşlı'),{until:W(11,'büyükannen')});g+=card('BÜYÜKANNE: LİDER',640,110,48,t,W(11,'büyükannen'),{bg:'#ffd34d'})}
 else if(t<ST[13]){g+=savanna(t,{});g+=eleph(250,660,.75,t,{flip:false,ph:1});g+=eleph(1030,660,.75,t,{flip:true,ph:2});g+=eleph(640,665,.55,t,{calf:1});g+=eleph(420,670,.38,t,{calf:1,ph:2});
  g+=card('TEYZE',250,200,38,t,W(12,'teyzelerin'))+card('KUZEN',420,330,34,t,W(12,'kuzenlerin'))+card('ABLA',1030,200,38,t,W(12,'ablaların'));g+=heart(640,280,1,t,W(12,'koruyor'));g+=card('HEPSİ SENİ KORUYOR',640,110,44,t,W(12,'Hepsi'))}
 else{g+=savanna(t,{});const hc=W(13,'halka');const ga=ph(t,hc-.3,hc+.6);const lx=lerp(1350,1080,ph(t,ST[13],ST[13]+1.5));
  g+=eleph(lerp(200,420,ga),660,.75,t,{});g+=eleph(lerp(1080,860,ga),660,.75,t,{flip:true,tr:t>hc?'up':'down',mouth:t>hc});g+=eleph(640,665,.45,t,{calf:1});g+=lion(lx,670,.8,t,{flip:true,walk:t<ST[13]+1.5});
  if(t>hc){g+=`<ellipse cx="640" cy="640" rx="${lerp(500,330,ga)}" ry="60" fill="none" stroke="#ffd34d" stroke-width="10" stroke-dasharray="20 16"/>`;g+=shield(640,300,1.2*pop(t,W(13,'güvendesin')))}
  g+=card('ASLAN!',640,110,56,t,W(13,'aslan'),{bg:'#ffb3b3',until:hc});g+=card('KORUMA HALKASI',640,110,48,t,hc)}
 return g}
function sTrunk2(t){let g='';
 if(t<ST[15]){g+=savanna(t,{});const tr=Math.sin((t-ST[14])*2)*.5+.5;g+=eleph(520,660,.95,t,{});g+=eleph(860,665,.6,t,{calf:1,tr:'tip',tip:[160+tr*40,-20],ctrl:[150,-80]});g+=card('1 AYLIK',1080,110,46,t,ST[14]+.2);g+=card('HORTUM DERSİ',560,110,50,t,W(14,'Hortumunu'))}
 else if(t<ST[16]){g+=bgFlat('#e8f4ff','#d6ebff',t);g+=eleph(470,720,1.25,t,{hlT:t>W(15,'on binlerce')});
  g+=card('BURUN + ÜST DUDAK',640,110,46,t,W(15,'burnun'),{until:W(15,'on binlerce')});g+=card('ON BİNLERCE KAS',640,110,48,t,W(15,'on binlerce'));
  if(t>W(15,'kemik')){g+=bone(1040,330,1);g+=xmark(1040,330,1.1,t,W(15,'kemik')+.2);g+=card('KEMİK YOK!',1040,450,40,t,W(15,'kemik'))}}
 else if(t<ST[17]){const hs=W(16,'yerdeki');g+=`<defs><clipPath id="lh"><rect width="640" height="720"/></clipPath><clipPath id="rh"><rect x="640" width="640" height="720"/></clipPath></defs>`;
  const br=ph(t,ST[16]+.6,ST[16]+1.4);g+=`<g clip-path="url(#lh)">${savanna(t,{trees:[[520,470,.9]]})}${eleph(230,660,.7,t,{tr:'tip',tip:[260,-400+br*120],ctrl:[300,-330]})}${leaf(lerp(450,440,br),lerp(250,330,br),.7,30)}</g>`;
  g+=`<g clip-path="url(#rh)">${savanna(t,{trees:[]})}${eleph(870,660,.7,t,{tr:'tip',tip:[170,-30],ctrl:[150,-100]})}<rect x="${1025}" y="${645}" width="44" height="7" rx="3" fill="#8a5a30" stroke="${K}" stroke-width="2"/></g><line x1="640" y1="0" x2="640" y2="720" stroke="${K}" stroke-width="8"/>`;
  g+=card('GÜÇLÜ',320,110,48,t,ST[16]+.3);g+=card('HASSAS',960,110,48,t,hs)}
 else if(t<ST[18]){g+=bgFlat('#fff3d6','#ffe9b8',t);const p=ph(t,ST[17]+.4,ST[17]+1.4);
  g+=`<g transform="translate(640,420)"><path d="M-500,-300 Q-200,-100 -60,-40" fill="none" stroke="${K}" stroke-width="150" stroke-linecap="round"/><path d="M-500,-300 Q-200,-100 -60,-40" fill="none" stroke="${EC}" stroke-width="134" stroke-linecap="round"/><circle cx="-40" cy="-30" r="80" fill="${lc(EC,'#000000',.12)}" stroke="${K}" stroke-width="6"/><ellipse cx="-60" cy="-30" rx="14" ry="22" fill="${K}"/><ellipse cx="-14" cy="-30" rx="14" ry="22" fill="${K}"/>
   <path d="M20,-90 q${50-p*20},-10 ${60-p*25},40" fill="${EC}" stroke="${K}" stroke-width="6"/><path d="M20,40 q${50-p*20},10 ${60-p*25},-40" fill="${EC}" stroke="${K}" stroke-width="6"/><circle cx="${lerp(170,72,p)}" cy="-25" r="16" fill="#c98b4a" stroke="${K}" stroke-width="4"/></g>`;
  g+=ring(700,370,t,W(17,'minik çıkıntılarla'),'#e04f5f',80);g+=card('PARMAK GİBİ UÇ',640,110,48,t,W(17,'minik çıkıntılarla'))}
 else{g+=savanna(t,{});const hg=W(18,'sarılır');g+=eleph(420,660,.85,t,{tr:t>hg?'tip':'up',tip:[300,-330],ctrl:[330,-200]});g+=eleph(860,660,.85,t,{flip:true,tr:t>hg?'tip':'down',tip:[300,-200],ctrl:[300,-330]});
  g+=card('KOKLA',260,200,38,t,W(18,'koklayabiliyorsun'))+card('DOKUN',640,200,38,t,W(18,'dokunabiliyorsun'))+card('SELAM VER',1020,200,38,t,W(18,'selam'));if(t>hg)g+=heart(640,330,1.3,t,hg)+heart(560,270,.7,t,hg+.3);g+=card('FİL SARILMASI!',640,110,48,t,hg,{bg:'#ffd0dc'})}
 return g}
function sCool(t){let g='';
 if(t<ST[20]){const ot=W(19,'ama ot');g+=savanna(t,{});g+=eleph(400,660,.95,t,{});g+=eleph(t<ot?560:830,665,.6,t,{calf:1,flip:t<ot,tr:t<ot?'down':'mouth',tk:t<ot?0:ph(t,ot+.3,ot+.9)});if(t>ot)g+=grass(990,665,1.4,'#7cbf4a');g+=card('6 AYLIK',1080,110,46,t,ST[19]+.2);g+=card('SÜT + OT',560,110,50,t,W(19,'ot ve'))}
 else if(t<ST[21]){g+=savanna(t,{heat:1});g+=eleph(560,670,1.05,t,{flap:t>W(20,'Kocaman')});g+=thermo(1120,520,1,.9);g+=card('ÇOK SICAK!',640,110,52,t,ST[20]+.2,{until:W(20,'yelpaze')});g+=card('YELPAZE KULAKLAR',640,110,48,t,W(20,'yelpaze'))}
 else if(t<ST[22]){g+=bgFlat('#ffe9e9','#ffd9d9',t);g+=eleph(560,740,1.35,t,{flap:t>W(21,'salladıkça'),hlE:1});const v=lerp(.9,.35,ph(t,W(21,'salladıkça'),E(21)));g+=thermo(1120,520,1,v);g+=card('KAN DAMARLARI',640,110,48,t,W(21,'kan damarı'),{until:W(21,'salladıkça')});g+=card('SERİNLİYORSUN',640,110,48,t,W(21,'salladıkça'),{bg:'#bfe6f5'})}
 else if(t<ST[23]){const dv=W(22,'Hemen');const k=ph(t,dv,dv+.8);g+=savanna(t,{pond:[700,640,330],mud:1});g+=eleph(lerp(360,640,k),lerp(660,690,k),.9,t,{mud:k,walk:t<dv+.8,tr:t>dv+.8?'spray':'down',tk:ph(t,dv+.8,dv+1.4)});
  if(t>dv+.6)for(let i=0;i<10;i++){const q=((t-dv)*1.1+i/10)%1;g+=`<circle cx="${640+(i-5)*50*q}" cy="${600-Math.sin(q*Math.PI)*150}" r="${10+i%3*5}" fill="#7a5636" stroke="${K}" stroke-width="3" opacity="${1-q*.4}"/>`}
  g+=big('ŞAP!',1000,260,80,t,dv+.6,'#d9b38c');g+=card('ÇAMUR BANYOSU',640,110,50,t,W(22,'çamur'))}
 else{g+=savanna(t,{heat:1});g+=eleph(560,670,1.05,t,{mud:1});g+=shield(560,280,1.3*pop(t,W(23,'güneşten')));for(let i=0;i<3;i++)g+=`<g transform="translate(${960+i*60+Math.sin(t*6+i)*20},${320+i*40})"><circle r="9" fill="${K}"/><ellipse cx="-6" cy="-9" rx="8" ry="5" fill="#fff" stroke="${K}" stroke-width="2"/></g>`;g+=xmark(1020,360,1,t,W(23,'böceklerden'));
  g+=card('DOĞAL GÜNEŞ KREMİ',640,110,46,t,W(23,'güneş kremi'))}
 return g}
function sWater(t){let g='';
 if(t<ST[25]){g+=savanna(t,{pond:[880,650,320]});g+=eleph(420,660,.75,t,{calf:1,tr:'drink'});g+=card('1 YAŞ',1080,110,48,t,ST[24]+.2);g+=card('HORTUMLA SU',560,110,48,t,W(24,'hortumunla'))}
 else if(t<ST[26]){const bu=W(25,'Büyüyünce');if(t<bu){g+=savanna(t,{pond:[880,650,320]});const c=((t-ST[25])%2.4)/2.4;const up=c<.5;g+=eleph(420,660,.75,t,{calf:1,tr:up?'drink':'mouth',tk:1});
   if(up)g+=drop(420+.75*(140+150),660-.75*40-c*120,.6);g+=card(up?'ÇEK':'FIŞKIRT!',640,110,52,t,ST[25]+.2)}
  else{g+=bgFlat('#e8f4ff','#d6ebff',t);g+=eleph(360,680,.85,t,{hlT:1});const n=Math.round(lerp(0,8,ph(t,bu+.3,bu+2)));for(let i=0;i<8;i++)if(i<n)g+=drop(780+(i%4)*110,280+Math.floor(i/4)*140,1);g+=card('~8 LİTRE!',640,110,52,t,bu+.2)}}
 else if(t<ST[27]){g+=savanna(t,{pond:[640,690,500]});g+=eleph(560,680,.95,t,{tr:'spray'});for(let i=0;i<14;i++){const q=((t*1.2+i/14)%1);g+=`<circle cx="${560+(-180+q*30-i*8)*.95}" cy="${680-430*.95+q*q*260}" r="${5+i%3*3}" fill="#7fd3ff" stroke="${K}" stroke-width="2" opacity="${1-q}"/>`}g+=card('DUŞ ZAMANI!',640,110,52,t,W(26,'duş'))}
 else{g+=`<rect width="1280" height="720" fill="#bfe6f5"/>`;const sn=W(27,'Derin');const dp=ph(t,sn,sn+1);const ex=560+Math.sin(t)*30;
  g+=eleph(ex,lerp(560,760,dp),.9,t,{tr:'snork',tk:dp,walk:1});g+=`<rect y="${380}" width="1280" height="400" fill="#3f9fd0" opacity=".78"/><path d="M0,380 ${[...Array(14)].map((_,i)=>`Q${i*100+50},${380+Math.sin(t*3+i)*10} ${i*100+100},380`).join(' ')}" fill="none" stroke="#fff" stroke-width="6"/>`;
  for(let i=0;i<4;i++){const q=((t*.8+i/4)%1);g+=`<circle cx="${ex+170*.9+Math.sin(i)*10}" cy="${lerp(560,380,q)}" r="7" fill="#fff" opacity="${1-q}"/>`}
  g+=card('YÜZEBİLİYORSUN!',640,110,48,t,ST[27]+.2,{until:W(27,'şnorkel')});g+=card('ŞNORKEL HORTUM',640,110,48,t,W(27,'şnorkel'))}
 return g}
function sTusk(t){let g='';
 if(t<ST[29]){g+=savanna(t,{});const tk=lerp(0,.4,ph(t,W(28,'dişler'),W(28,'dişler')+1.2));g+=eleph(560,670,.75,t,{calf:1,tusk:tk,hair:1});g+=ring(560+(.92*120+86*.45+20)*.75,670-(170-86*.6)*.75-10,t,W(28,'beyaz'),'#e04f5f',70);g+=card('2 YAŞ',1080,110,48,t,ST[28]+.2);g+=card('FİLDİŞLERİ',560,110,50,t,W(28,'fildişlerin'))}
 else if(t<ST[30]){g+=bgFlat('#fff3d6','#ffe9b8',t);const p=ph(t,W(29,'Ömrün'),E(29));g+=eleph(480,700,1.2,t,{tusk:lerp(.6,1.3,p)});g+=card('UZUN ÖN DİŞLER',640,110,48,t,W(29,'ön dişlerin'),{until:W(29,'Ömrün')});g+=card('HEP UZAR',640,110,52,t,W(29,'Ömrün'))}
 else if(t<ST[31]){const ks=W(30,'ağaç');g+=savanna(t,{trees:[[1060,480,.8]]});if(t<ks){g+=eleph(560,660,.9,t,{tr:'tip',tip:[260,-20],ctrl:[260,-100]});for(let i=0;i<8;i++){const q=((t*1.4+i/8)%1);g+=`<circle cx="${560+250*.9+q*120*(i%2?1:-1)}" cy="${640-Math.sin(q*Math.PI)*90}" r="${7+i%3*3}" fill="#a87a40" stroke="${K}" stroke-width="2"/>`}g+=card('KAZ: SU VE TUZ',640,110,46,t,W(30,'kazıyıp'))}
  else{g+=eleph(700,660,.9,t,{flip:false,tr:'up'});g+=`<rect x="${1010}" y="420" width="40" height="${220}" fill="#8a5a30" stroke="${K}" stroke-width="5"/><path d="M1010,${470+((t*40)%60)} l40,0" stroke="#d9b38c" stroke-width="10"/>`;g+=card('KABUK SOY',640,110,50,t,ks)}}
 else{g+=bgFlat('#e8f4ff','#d6ebff',t);g+=eleph(420,700,1.1,t,{tusk:1});g+=`<g transform="translate(940,330)">${tuskIcon(-80,-60,1)}${tuskIcon(-80,90,.6)}</g>`;g+=card('UZUN',1080,270,34,t,W(31,'bir fildişini'))+card('AŞINMIŞ',1060,430,34,t,W(31,'daha çok kullanıyorsun'));g+=card('SAĞ MI, SOL MU?',640,110,48,t,ST[31]+.2)}
 return g}
function sDry(t){let g='';
 if(t<ST[33]){g+=savanna(t,{dry:1,heat:1,pond:[640,640,lerp(260,60,ph(t,ST[32],E(32)))]});g+=card('KURU MEVSİM',640,110,52,t,ST[32]+.2)}
 else if(t<ST[34]){const a=ST[33],v=70;const C=[[a,640,360,.75],[E(33)+.5,640+(E(33)+.5-a)*v,360,.75]];let inner='';[[900,1.1,0,1],[540,.9,1],[200,.9,2],[-160,.9,3]].forEach(([x,s,p,l])=>inner+=eleph(x+(t-a)*v,640,.8*s,t,{walk:1,ph:p,tusk:l?1.2:1}));inner+=eleph(380+(t-a)*v,650,.4,t,{calf:1,walk:1});
  g+=cam(C,t,savanna(t,{dry:1,trees:[[300,480,.5],[1300,470,.45]],inner}));g+=card('BÜYÜKANNE YOLU BİLİYOR',640,110,44,t,ST[33]+.3,{until:W(33,'Yolu')});g+=card('YILLAR ÖNCEDEN HATIRLIYOR!',640,110,42,t,W(33,'Yolu'),{bg:'#ffd34d'})}
 else if(t<ST[35]){g+=savanna(t,{dry:.5});g+=eleph(330,660,.8,t,{mouth:1});g+=waves(560,330,t,W(34,'alçak'),'#b57bff',4);g+=eleph(1220,660,.5,t,{flip:true});
  g+=`<g transform="translate(980,250)"><path d="M-30,-40 Q30,-60 40,0 Q40,30 10,40 Q0,60 -20,40" fill="#f3c9a0" stroke="${K}" stroke-width="5"/></g>`+xmark(990,250,.8,t,W(34,'duyamayacağı'));g+=card('GİZLİ FİL SESLERİ',640,110,46,t,ST[34]+.2)}
 else{g+=savanna(t,{dry:.5});const ay=W(35,'ayaklarıyla');g+=eleph(260,660,.6,t,{mouth:1});g+=eleph(1060,660,.6,t,{flip:true,hlE:t<ay});
  for(let i=0;i<4;i++){const q=((t*.5+i/4)%1);g+=`<path d="M${lerp(380,900,q)},${t<ay?300:660} q20,${t<ay?-30:-20} 40,0" fill="none" stroke="#b57bff" stroke-width="8" stroke-linecap="round" opacity="${1-q*.5}"/>`}
  if(t>ay)g+=ring(1060,660,t,ay,'#b57bff',90);g+=card(t<ay?'KİLOMETRELERCE UZAĞA':'AYAKLA HİSSETMEK?',640,110,44,t,t<ay?ST[35]+.2:ay)}
 return g}
function sEat(t){let g='';
 if(t<ST[37]){g+=savanna(t,{});const ar=W(36,'Artık');g+=eleph(400,660,.95,t,{});g+=eleph(820,665,.62,t,{tr:t>ar?'mouth':'down',tusk:.4,calf:1});g+=bottle(1120,560,.8*pop(t,ST[36]+.2))+xmark(1120,520,.9,t,W(36,'bırakıyorsun'));g+=card('4-5 YAŞ',640,110,48,t,ST[36]+.2,{until:ar});g+=card('SÜT BİTTİ, YEMEK BAŞLADI',640,110,42,t,ar)}
 else if(t<ST[38]){g+=bgFlat('#fff3d6','#ffe9b8',t);g+=eleph(400,680,.9,t,{tr:'mouth',tk:.5+.5*Math.sin(t*3)});g+=clock(960,330,1.5,t,ST[37]+.3);g+=card('GÜNDE 16 SAATE KADAR',640,110,44,t,W(37,'on altı'))}
 else if(t<ST[39]){g+=bgFlat('#e8f6dd','#d6efc6',t);const it=['Otlar','yapraklar','dallar','ağaç kabukları','meyveler'];g+=eleph(300,680,.85,t,{tr:'mouth',tk:.5+.5*Math.sin(t*3)});
  it.forEach((w,i)=>{const a=W(38,w);const p=pop(t,a);if(p<=0)return;const x=720+(i%3)*170,y=330+Math.floor(i/3)*160;g+=`<g transform="translate(${x},${y}) scale(${p})">${i===0?grass(0,30,1.6,'#7cbf4a'):i===1?leaf(-50,0,1):i===2?`<path d="M-60,20 L60,-20" stroke="#8a5a30" stroke-width="16" stroke-linecap="round"/>`:i===3?`<rect x="-50" y="-25" width="100" height="50" rx="10" fill="#a87a40" stroke="${K}" stroke-width="4"/>`:`<circle r="34" fill="#f4a340" stroke="${K}" stroke-width="5"/>`}</g>`});
  g+=card('100+ KİLO / GÜN',640,110,48,t,W(38,'Günde'))}
 else if(t<ST[40]){g+=bgFlat('#fff3d6','#ffe9b8',t);const p=ph(t,ST[39]+.3,W(39,'Ama'));g+=molar(640,400,2.2*lerp(1,.75,p),lc('#fffdf2','#c9b890',p));g+=card('DİŞLER AŞINIYOR',640,110,48,t,W(39,'aşındırıyor'),{until:W(39,'Ama')});g+=card('MERAK ETME!',640,110,52,t,W(39,'Ama'),{bg:'#c8f0c0'})}
 else if(t<ST[41]){g+=bgFlat('#fff3d6','#ffe9b8',t);const k=ph(t,ST[40]+.5,W(40,'Ömrün'));
  g+=`<path d="M200,560 Q640,640 1080,560 L1080,620 Q640,700 200,620Z" fill="#e07a8a" stroke="${K}" stroke-width="5"/>`;g+=molar(lerp(420,240,k),520,1.4*lerp(1,.4,k),'#d9c9a0')+molar(lerp(720,480,k),510,1.6)+molar(lerp(1000,760,k),lerp(600,510,k),1.4*lerp(.3,1,k));
  g+=`<path d="M940,420 l-120,0 M820,420 l20,-14 M820,420 l20,14" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`;g+=card('YENİLERİ ARKADAN GELİR',640,110,44,t,W(40,'arkadan'),{until:W(40,'Ömrün')});g+=card('TOPLAM 6 TAKIM',640,110,50,t,W(40,'Ömrün'),{bg:'#ffd34d'});if(t>W(40,'Ömrün'))g+=big('×6',640,300,90,t,W(40,'altı takım'),'#fff')}
 else{g+=savanna(t,{night:1});g+=eleph(560,660,1,t,{sleep:1});g+=clock(1080,300,.8,t,ST[41]+.3);g+=card('ÇOK AZ UYKU',640,110,50,t,ST[41]+.2,{until:W(41,'iki saat')});g+=card('GECEDE ~2 SAAT',640,110,50,t,W(41,'iki saat'))}
 return g}
function sBull(t){let g='';
 if(t<ST[43]){g+=savanna(t,{});const ay=W(42,'ayrılma');const k=ph(t,ay,E(42)+.4);g+=eleph(260,660,.8,t,{flip:false});g+=eleph(470,665,.5,t,{calf:1});g+=eleph(lerp(760,1080,k),660,.8,t,{tusk:.9,walk:t>ay});g+=card('14 YAŞ',1080,110,46,t,ST[42]+.2);g+=card('GENÇ ERKEK',560,110,50,t,W(42,'genç erkek'),{until:ay});if(t>ay)g+=card('YOLA ÇIKMA VAKTİ',560,110,46,t,ay)}
 else if(t<ST[44]){const a=ST[43],v=60;const C=[[a,640,360,.85],[E(43)+.5,640+(E(43)+.5-a)*v,360,.85]];let inner='';[[200,0],[560,1],[920,2]].forEach(([x,p])=>inner+=eleph(x+(t-a)*v,640,.78,t,{walk:1,ph:p,tusk:.9}));
  g+=cam(C,t,savanna(t,{trees:[[60,480,.5],[1000,470,.5]],inner}));g+=card('GENÇ ERKEKLER GRUBU',640,110,46,t,W(43,'Sen ise'))}
 else if(t<ST[45]){g+=savanna(t,{});g+=eleph(420,670,1.15,t,{tusk:1.3});g+=eleph(930,665,.75,t,{tusk:.9,flip:true});g+=spark(600,250,1,t,W(44,'öğreniyorsun'))+spark(800,280,.7,t,W(44,'öğreniyorsun')+.3);g+=card('YAŞLI ÖĞRETMENLER',640,110,46,t,ST[44]+.2)}
 else{g+=bgFlat('#eef3f7','#dfe8ef',t)+`<rect y="660" width="1280" height="60" fill="${GR}" stroke="${K}" stroke-width="5"/>`;const p=ph(t,ST[45]+.3,E(45));g+=eleph(520,660,lerp(.7,1.05,p),t,{tusk:lerp(.9,1.25,p)});g+=`<path d="M1080,660 L1080,${lerp(400,250,p)}" stroke="#e04f5f" stroke-width="12" stroke-linecap="round"/><path d="M1060,${lerp(400,250,p)+20} l20,-22 l20,22" fill="none" stroke="#e04f5f" stroke-width="10" stroke-linecap="round"/>`;g+=card('20+ YAŞ',1080,110,46,t,ST[45]+.2);g+=card('HÂLÂ BÜYÜYORSUN',560,110,46,t,W(45,'hâlâ'))}
 return g}
function sGiant(t){let g='';
 if(t<ST[47]){g+=bgFlat('#eef3f7','#dfe8ef',t)+`<rect y="660" width="1280" height="60" fill="${GR}" stroke="${K}" stroke-width="5"/>`;g+=eleph(560,660,1.05,t,{tusk:1.25});g+=person(1110,660,1,'#e04f5f');
  const r=pop(t,W(46,'Omzun'));const sh=660-(150+115*.8-20)*1.05;if(r>0)g+=`<g opacity="${cl(r)}"><path d="M140,660 L140,${sh-80}" stroke="${K}" stroke-width="8"/><path d="M120,660 h40 M120,${sh-80} h40" stroke="${K}" stroke-width="8"/></g>`+big('3+ M',140,sh-110,52,t,W(46,'Omzun'),'#ffd34d');
  g+=card('DEVASA!',640,110,52,t,ST[46]+.2,{until:W(46,'ağırlığın')});g+=card('5-6 TON',640,110,56,t,W(46,'ağırlığın'),{bg:'#ffd34d'})}
 else if(t<ST[48]){g+=savanna(t,{});g+=eleph(460,670,1.05,t,{tusk:1.25});g+=car(1020,670,.9*pop(t,W(47,'araba')));g+=card('KARADAKİ EN BÜYÜK HAYVAN',640,110,42,t,ST[47]+.2)}
 else if(t<ST[49]){g+=bgFlat('#fff3d6','#ffe9b8',t)+`<rect y="600" width="1280" height="120" fill="${GR}" stroke="${K}" stroke-width="5"/>`;const st=((t-ST[48])%2)/2;const up=Math.sin(st*Math.PI);
  g+=`<g transform="translate(640,${600-up*40})"><path d="M-110,-420 L-120,-60 L120,-60 L110,-420Z" fill="${EC}" stroke="${K}" stroke-width="6"/><ellipse cx="0" cy="-30" rx="${150+(1-up)*20}" ry="${40-(1-up)*8}" fill="#d9c9a8" stroke="${K}" stroke-width="6"/>${[-70,0,70].map(k=>`<path d="M${k-20},-60 q20,-30 40,0" fill="#efe8da" stroke="${K}" stroke-width="4"/>`).join('')}</g>`;g+=card('YUMUŞAK AYAK YASTIĞI',640,110,46,t,W(48,'yastık'));g+=big('şşş...',1040,360,60,t,W(48,'sessizce'),'#fff')}
 else{g+=savanna(t,{});const hp=W(49,'zıplamak');g+=eleph(560,660,1,t,{tusk:1.25,shake:t>hp&&t<hp+1});g+=big('HOP?',900,260,80,t,hp,'#fff');g+=xmark(1100,260,1,t,W(49,'Filler zıplayamaz'));g+=card('FİLLER ZIPLAYAMAZ!',640,110,48,t,W(49,'Filler zıplayamaz'))}
 return g}
function sMind(t){let g='';
 if(t<ST[51]){g+=savanna(t,{});const tn=W(50,'Arkadaşlarını');const k=ph(t,ST[50]+.3,tn+.5);g+=eleph(lerp(150,380,k),660,.8,t,{tusk:1.2,walk:k<1,tr:k>=1?'up':'down'});g+=eleph(lerp(1130,900,k),660,.8,t,{flip:true,walk:k<1,tusk:.8,tr:k>=1?'up':'down',ph:1});if(t>tn)g+=heart(640,280,1.3,t,tn+.3);
  g+=card('GÜÇLÜ HAFIZA',640,110,50,t,ST[50]+.2,{until:tn});g+=card('YILLAR SONRA BİLE!',640,110,48,t,tn)}
 else if(t<ST[52]){g+=savanna(t,{dusk:1});g+=bone(820,640,.8,10)+bone(930,655,.6,-20)+bone(870,610,.5,60);g+=eleph(430,660,.9,t,{tr:'tip',tip:[380,-30],ctrl:[330,-150]});g+=qmark(1100,300,1,t,W(51,'nedenini'));g+=card('BİLİM İNSANLARI ARAŞTIRIYOR',640,110,40,t,W(51,'Bilim'))}
 else{g+=rays('#cfe3f0','#bcd6e8',t);g+=eleph(640,700,1,t,{tusk:1.3});const n=Math.round(lerp(0,60,ph(t,ST[52]+.2,W(52,'altmış')+.6)));g+=big(n+'+ YIL',640,170,110,t,ST[52]+.2,'#fff')}
 return g}
const REC=[[sStand,()=>W(6,'Birkaç saat')+1.5,54,'Yüz kiloluk'],[sTrunk2,()=>W(15,'on binlerce')+.8,54,'hortumunu'],[sCool,()=>W(21,'salladıkça')+.8,54,'kulaklarınla'],
 [sTusk,()=>W(29,'Ömrün')+1,55,'Fildişlerin'],[sEat,()=>W(40,'Ömrün')+.8,55,'dişlerin'],[sGiant,()=>W(47,'araba')+.6,55,'en büyük']];
function sRecap(t){let g=bgFlat('#eef3f7','#dfe8ef',t);const sc=t<ST[55]-.3?54:55;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const ww=380,hh=ww*9/16,x=(1280-arr.length*410)/2+i*410+15,y=240;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[53]);return g}
function sProtect(t){let g='';
 if(t<ST[57]){const bz=W(56,'Bazı');g+=savanna(t,{dry:.4});const n=t<bz?Math.round(lerp(12,4,ph(t,ST[56]+.3,bz))):4;for(let i=0;i<12;i++){const s=i<n?1:1-ph(t,ST[56]+.3+(12-i)*.12,ST[56]+.6+(12-i)*.12);if(s>0)g+=`<g opacity="${s}">${eleph(120+(i%6)*210,470+Math.floor(i/6)*190,.3,t,{ph:i})}</g>`}
  g+=card('AZALDILAR',640,110,52,t,W(56,'azaldı'),{bg:'#ffb3b3',until:bz});if(t>bz){g+=tuskIcon(640,260,1.2);g+=xmark(640,260,1,t,bz+.3);g+=card('YAŞAM ALANLARI KÜÇÜLÜYOR',640,110,42,t,W(56,'yaşadıkları'))}}
 else if(t<ST[58]){g+=savanna(t,{});g+=eleph(420,660,.85,t,{tusk:1.1});g+=eleph(700,665,.45,t,{calf:1});g+=person(1020,660,1.2,'#5a7a3a','#7a8a4a');g+=tuskIcon(1000,250,.8)+xmark(1000,250,.9,t,W(57,'yasak'));g+=shield(840,260,1.1*pop(t,W(57,'bekçiler')));g+=card('FİLDİŞİ SATMAK YASAK',640,110,44,t,W(57,'fildişi satmak'),{until:W(57,'Koruma')});g+=card('BEKÇİLER KORUYOR',640,110,46,t,W(57,'Koruma'))}
 else{g+=bgFlat('#e8f4ff','#d6ebff',t);g+=tuskIcon(380,360,1.4)+xmark(380,360,1.3,t,W(58,'almayarak'));g+=eleph(900,640,.75,t,{});g+=heart(900,250,1.3,t,W(58,'destek'));g+=card('SEN DE YARDIM EDEBİLİRSİN',640,110,42,t,ST[58]+.2)}
 return g}
function sFinal(t){const a=ST[59];const C=[[a-.3,640,330,.75],[ST[60],640,380,1],[E(60)+1,700,380,1.1]];
 let g=cam(C,t,savanna(t,{dusk:1,inner:eleph(lerp(420,720,ph(t,a,E(60)+1)),640,.9,t,{walk:1,tusk:1.25})+eleph(lerp(100,400,ph(t,a,E(60)+1)),640,.5,t,{calf:1,walk:1,ph:1})}));
 g+=heart(640,250,1.2,t,W(59,'kalbin'));g+=card('KALP • HAFIZA • HORTUM',640,110,44,t,W(59,'Kocaman'),{until:ST[60]});g+=card('SEN BİR FİLSİN!',640,110,52,t,W(60,'Çünkü sen'),{bg:'#ffd34d'});return g}
function kartResmi(){const t=20;return `${savanna(t,{dusk:1})}${eleph(440,700,.95,t,{tusk:1.2})}${eleph(900,700,.58,t,{calf:1,flip:true})}${big('SEN BİR FİLSİN!',640,130,76,t,0,'#ffd34d')}`}

// ================= kurgu =================
const SH=[[0,sBirth],[B(5),sStand,'fade'],[B(8),sTrunk1,'iris'],[B(10),sHerd,'fade'],[B(14),sTrunk2,'push'],[B(19),sCool,'fade'],[B(24),sWater,'push'],
 [B(28),sTusk,'iris'],[B(32),sDry,'fade'],[B(36),sEat,'push'],[B(42),sBull,'fade'],[B(46),sGiant,'push'],[B(50),sMind,'fade'],
 [B(53),sRecap,'iris'],[B(56),sProtect,'fade'],[B(59),sFinal,'fade']];
