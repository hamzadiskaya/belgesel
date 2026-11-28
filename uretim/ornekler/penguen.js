// ================= imparator penguen =================
// ayakta, sağa bakan; orijin ayak altı. o: chick, flip, thin(0-1), walk, flap, egg, pouch, mouth, eyesShut, molt(0-1), rot
function peng(x,y,s,t,o={}){
 const ph0=o.ph||0, wk=o.walk?Math.sin(t*8+ph0):0, bob=o.walk?-Math.abs(wk)*5:Math.sin(t*1.8+ph0)*2;
 const fl=o.flap?Math.sin(t*12+ph0)*30:0;let g='';
 if(o.chick){
  const m=o.molt||0;
  g+=`<g transform="rotate(${wk*4})"><ellipse cx="0" cy="-62" rx="48" ry="58" fill="#a7adb4" stroke="${K}" stroke-width="${SW}"/>`;
  for(let i=0;i<7;i++){const a=i*0.9;g+=`<path d="M${Math.cos(a)*44},${-62+Math.sin(a)*50} q6,-6 10,2" fill="none" stroke="#8c939b" stroke-width="3" stroke-linecap="round"/>`}
  if(m>0)g+=`<ellipse cx="6" cy="-55" rx="${34*m}" ry="${46*m}" fill="#fff" stroke="${K}" stroke-width="3" opacity="${m}"/>`;
  g+=`<circle cx="10" cy="-132" r="36" fill="${m>.5?'#1d1f24':'#2a2d33'}" stroke="${K}" stroke-width="${SW}"/>`;
  g+=`<ellipse cx="18" cy="-124" rx="22" ry="20" fill="#fff"/>`;
  g+=`<path d="M-30,-70 q-22,24 -12,52" fill="none" stroke="${K}" stroke-width="12" stroke-linecap="round" transform="rotate(${-fl} -30 -70)"/><path d="M-30,-70 q-22,24 -12,52" fill="none" stroke="#a7adb4" stroke-width="6" stroke-linecap="round" transform="rotate(${-fl} -30 -70)"/>`;
  g+=o.eyesShut?`<path d="M18,-132 q6,5 12,0" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`:`<ellipse cx="24" cy="-131" rx="6" ry="7" fill="${K}"/><circle cx="26" cy="-134" r="2.2" fill="#fff"/>`;
  g+=`<path d="M40,-124 l20,4 l-20,6Z" fill="#2a2d33" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`;
  if(o.mouth)g+=`<path d="M40,-122 l18,${4+o.mouth*6}" stroke="#e8a" stroke-width="4"/>`;
  g+=`<path d="M-14,-2 l-12,4 M14,-2 l12,4" stroke="#55606e" stroke-width="7" stroke-linecap="round"/></g>`;
  return `<g transform="translate(${x},${y+bob}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})">${g}</g>`}
 const th=1-(o.thin||0)*.28;
 g+=`<g transform="rotate(${wk*5})">`;
 // gövde (siyah sırt)
 g+=`<path d="M-18,-6 C-58,-30 -60,-120 -40,-170 C-28,-200 -6,-212 14,-212 C40,-212 52,-190 50,-160 C${62*th},-110 ${54*th},-30 22,-6Z" fill="#1d2129" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 // beyaz göğüs
 g+=`<path d="M22,-8 C${50*th},-34 ${56*th},-100 44,-150 C36,-160 26,-150 22,-128 C10,-90 0,-40 4,-8Z" fill="#fbfaf5" stroke="${K}" stroke-width="3"/>`;
 // sarı göğüs geçişi ve kulak lekesi
 g+=`<path d="M44,-150 C50,-130 48,-118 40,-112 C34,-120 30,-134 34,-152Z" fill="#ffd36b"/>`;
 g+=`<path d="M8,-176 C20,-170 30,-156 34,-148 C24,-150 12,-160 6,-170Z" fill="#ffb627" stroke="${K}" stroke-width="2.5"/>`;
 // gaga
 g+=`<path d="M44,-186 C64,-184 84,-178 94,-170 C80,-168 62,-170 46,-174Z" fill="#1d2129" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><path d="M50,-176 C64,-174 76,-172 86,-170" stroke="#ff8a3d" stroke-width="5" stroke-linecap="round"/>`;
 if(o.mouth)g+=`<path d="M48,-172 L${88},-${162-o.mouth*10}" stroke="#1d2129" stroke-width="7" stroke-linecap="round"/>`;
 // göz
 g+=o.eyesShut?`<path d="M24,-190 q6,5 12,0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`:`<circle cx="30" cy="-190" r="6.5" fill="#fff"/><circle cx="31.5" cy="-190" r="4" fill="${K}"/>`;
 // kanat
 g+=`<g transform="rotate(${-12-fl} -26 -140)"><path d="M-26,-140 C-50,-110 -54,-70 -44,-44 C-30,-70 -18,-110 -14,-138Z" fill="#2b313b" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/></g>`;
 // ayaklar
 g+=`<path d="M-10,-4 l-18,6 l20,0Z M18,-4 l22,6 l-20,0Z" fill="#3a3f48" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`;
 if(o.egg)g+=`<ellipse cx="14" cy="-22" rx="18" ry="22" fill="#f6eedd" stroke="${K}" stroke-width="4"/>`;
 if(o.pouch)g+=`<path d="M-6,-50 C10,-40 38,-38 ${48*th},-48 C${46*th},-24 34,-10 20,-8 C6,-12 -6,-26 -6,-50Z" fill="#f1efe8" stroke="${K}" stroke-width="4"/>`;
 if(o.chickOnFeet)g+=`<g transform="translate(16,-6) scale(.32)">${peng(0,0,1,t,{chick:1,ph:3})}</g>`;
 g+=`</g>`;
 return `<g transform="translate(${x},${y+bob}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})">${g}</g>`}
// yüzen penguen (yatay, sağa)
function swimP(x,y,s,t,o={}){const f=Math.sin(t*10+(o.ph||0))*24;return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})">
<path d="M-120,0 C-100,-34 20,-44 80,-24 C104,-16 118,-6 122,2 C110,14 60,26 -20,24 C-80,22 -118,14 -120,0Z" fill="#1d2129" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>
<path d="M-100,8 C-40,26 60,26 104,8 C80,18 20,24 -40,22Z" fill="#fbfaf5" stroke="${K}" stroke-width="3"/>
<path d="M60,-14 C70,-4 72,4 66,10 C58,4 54,-4 56,-14Z" fill="#ffb627"/>
<path d="M118,-2 C140,-2 156,2 164,6 C150,10 134,8 120,6Z" fill="#1d2129" stroke="${K}" stroke-width="3"/><path d="M124,4 L156,6" stroke="#ff8a3d" stroke-width="4"/>
<circle cx="96" cy="-10" r="5" fill="#fff"/><circle cx="97" cy="-10" r="3" fill="${K}"/>
<g transform="rotate(${f} 10 -4)"><path d="M10,-4 C-10,30 -30,50 -50,58 C-36,36 -16,10 0,-8Z" fill="#2b313b" stroke="${K}" stroke-width="4"/></g>
<path d="M-118,0 l-18,-8 l2,16Z" fill="#3a3f48" stroke="${K}" stroke-width="3"/></g>`}
function snow(t,n=60,sp=1,wind=0){let g='';for(let i=0;i<n;i++){const x=((i*157+t*(40+wind)*sp*(1+i%3*.3))%1400)-60,y=((i*89+t*70*sp*(1+i%4*.2))%780)-30;g+=`<circle cx="${x}" cy="${y}" r="${2+i%3*1.5}" fill="#fff" opacity="${.6+.3*(i%2)}"/>`}return g}
function aurora(t,a=1){let g='';for(let k=0;k<3;k++){let d=`M-50,${120+k*40}`;for(let x=0;x<=1400;x+=70)d+=` L${x},${120+k*40+Math.sin(x*.006+t*.8+k)*40}`;d+=` L1400,${260+k*30} L-50,${260+k*30}Z`;g+=`<path d="${d}" fill="${['#5cf2a6','#4fd1c5','#9b7bff'][k]}" opacity="${(.22-k*.05)*a}"/>`}return g}
function iceWorld(t,o={}){const n=o.night==null?1:o.night;let g=`<rect x="-2000" y="-1500" width="6000" height="1950" fill="${lc('#bfe3f5','#16203d',n)}"/>`;
 if(n>.3)g+=`<g opacity="${n}">${stars(t,40)}</g>`;
 if(o.aurora)g+=`<g opacity="${o.aurora}">${aurora(t)}</g>`;
 if(o.moon!==false&&n>.4)g+=moon(1060,110,38);
 if(o.sun){const sy=lerp(470,140,o.sun);g+=`<circle cx="980" cy="${sy}" r="60" fill="#ffd34d" stroke="${K}" stroke-width="5"/>`}
 // buzdağları arka plan
 g+=`<path d="M-2000,440 L-300,440 L-200,330 L-80,360 L40,260 L180,350 L260,300 L380,440 L1500,440 L1600,350 L1720,380 L1800,300 L1950,440 L3000,440 L3000,1500 L-2000,1500Z" fill="${lc('#eaf6fc','#9fb2cc',n*.6)}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`;
 g+=`<path d="M-2000,470 Q0,455 2000,470 L3000,470 L3000,1500 L-2000,1500Z" fill="${lc('#f7fbff','#c3d2e6',n*.55)}" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<14;i++)g+=`<path d="M${-1200+i*230},${520+(i%3)*60} q40,-10 80,0" fill="none" stroke="${lc('#d4e6f2','#a8b9d1',n)}" stroke-width="5" stroke-linecap="round"/>`;
 if(o.sea)g+=`<path d="M${o.sea},470 L3000,470 L3000,1500 L${o.sea+40},1500Z" fill="${lc('#3d8fc0','#1b3a63',n)}"/><path d="M${o.sea},470 L${o.sea+40},1500" stroke="${K}" stroke-width="6"/>`;
 if(o.inner)g+=o.inner;
 if(o.blizzard)g+=snow(t,o.blizzard,1.4,200);
 return g}
function under(t,o={}){const d=o.deep||0;let g=`<rect width="1280" height="720" fill="${lc('#2f7fb0','#071a33',d)}"/>`;
 for(let i=0;i<6;i++){const x=(i*230+t*10)%1500-100;g+=`<path d="M${x},0 L${x+110},0 L${x-80},720 L${x-190},720Z" fill="#fff" opacity="${.06*(1-d)}"/>`}
 if(o.ice)g+=`<path d="M0,0 L1280,0 L1280,70 Q1100,96 900,74 Q700,58 520,84 Q300,100 0,72Z" fill="#eef7fd" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<12;i++){const yy=720-((t*45+i*70)%760);g+=`<circle cx="${(i*131)%1280}" cy="${yy}" r="${3+i%3*3}" fill="none" stroke="#cfeaf5" stroke-width="3" opacity=".6"/>`}
 return g}
function fish(x,y,s,t,c='#c9d6e0'){const w=Math.sin(t*8+x)*8;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,0 C-14,-16 18,-16 30,0 C18,16 -14,16 -30,0Z" fill="${c}" stroke="${K}" stroke-width="3.5"/><path d="M-28,0 l-16,${-12+w*.4} l0,${24}Z" fill="${c}" stroke="${K}" stroke-width="3.5"/><circle cx="18" cy="-3" r="3" fill="${K}"/></g>`}
function krill(x,y,s,t){return `<g transform="translate(${x},${y+Math.sin(t*5+x)*4}) scale(${s})"><path d="M-14,0 q14,-12 28,0 q-14,8 -28,0Z" fill="#ff9a7a" stroke="${K}" stroke-width="2.5"/><path d="M14,-2 l8,-8 M14,0 l9,-4" stroke="${K}" stroke-width="2"/></g>`}
function squid(x,y,s,t){let g=`<path d="M-30,-10 C-30,-40 30,-40 30,-10 L22,10 L-22,10Z" fill="#e88aa8" stroke="${K}" stroke-width="3.5"/>`;for(let i=0;i<5;i++)g+=`<path d="M${-18+i*9},10 q${Math.sin(t*6+i)*6},16 0,32" fill="none" stroke="#e88aa8" stroke-width="5" stroke-linecap="round"/>`;return `<g transform="translate(${x},${y}) scale(${s}) rotate(90)">${g}<circle cx="-8" cy="-14" r="3.5" fill="${K}"/><circle cx="8" cy="-14" r="3.5" fill="${K}"/></g>`}
function orca(x,y,s,t){return `<g transform="translate(${x},${y+Math.sin(t*2)*6}) scale(${s})"><path d="M-160,0 C-120,-50 80,-60 150,-10 C170,4 160,24 120,28 C40,40 -100,34 -160,0Z" fill="#14171c" stroke="${K}" stroke-width="5"/><path d="M-20,-46 L0,-110 L30,-48Z" fill="#14171c" stroke="${K}" stroke-width="5"/><ellipse cx="100" cy="-14" rx="22" ry="10" fill="#fff"/><path d="M-100,20 C-20,40 80,36 140,20 C80,30 0,34 -100,20Z" fill="#fff"/><path d="M-160,0 l-40,-30 l10,30 l-10,30Z" fill="#14171c" stroke="${K}" stroke-width="5"/></g>`}
function seal(x,y,s,t){return `<g transform="translate(${x},${y+Math.sin(t*2.3)*5}) scale(${s})"><path d="M-150,0 C-110,-40 60,-46 120,-16 C150,0 140,22 110,24 C20,34 -100,30 -150,0Z" fill="#8a929c" stroke="${K}" stroke-width="5"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${-90+i*34}" cy="${-14+(i%2)*14}" r="5" fill="#4a5058"/>`).join('')}<circle cx="96" cy="-12" r="5" fill="${K}"/><path d="M110,6 q14,4 22,-2" stroke="${K}" stroke-width="3" fill="none"/><path d="M-150,0 l-30,-20 l6,20 l-6,20Z" fill="#8a929c" stroke="${K}" stroke-width="4"/></g>`}
function petrel(x,y,s,t){const w=Math.sin(t*5)*14;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-90,${-w} Q-40,-24 0,0 Q40,-24 90,${-w}" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><path d="M-90,${-w} Q-40,-24 0,0 Q40,-24 90,${-w}" fill="none" stroke="#6d6a63" stroke-width="8" stroke-linecap="round"/><ellipse cx="0" cy="4" rx="22" ry="12" fill="#6d6a63" stroke="${K}" stroke-width="4"/><path d="M18,0 l18,4 l-18,5Z" fill="#e8c27a" stroke="${K}" stroke-width="2.5"/></g>`}
function thermo(x,y,s,lvl,col='#3a7bd5'){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-16" y="-150" width="32" height="160" rx="16" fill="#fff" stroke="${K}" stroke-width="5"/><circle cy="30" r="30" fill="${col}" stroke="${K}" stroke-width="5"/><rect x="-8" y="${10-140*lvl}" width="16" height="${140*lvl+10}" fill="${col}"/></g>`}
function calendar(x,y,s,txt){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-70" y="-70" width="140" height="140" rx="14" fill="#fff" stroke="${K}" stroke-width="5"/><rect x="-70" y="-70" width="140" height="38" rx="14" fill="#e04f5f" stroke="${K}" stroke-width="5"/><circle cx="-36" cy="-72" r="7" fill="${K}"/><circle cx="36" cy="-72" r="7" fill="${K}"/><text y="40" text-anchor="middle" font-size="54" fill="${K}">${txt}</text></g>`}
function satellite(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s}) rotate(${Math.sin(t)*6})"><rect x="-30" y="-24" width="60" height="48" rx="6" fill="#c9cdd2" stroke="${K}" stroke-width="5"/><rect x="-130" y="-16" width="90" height="32" fill="#3a6fd5" stroke="${K}" stroke-width="4"/><rect x="40" y="-16" width="90" height="32" fill="#3a6fd5" stroke="${K}" stroke-width="4"/><path d="M-100,-16 v32 M-70,-16 v32 M70,-16 v32 M100,-16 v32" stroke="#9cc0ff" stroke-width="3"/><circle cy="30" r="8" fill="#e04f5f" stroke="${K}" stroke-width="3"/></g>`}
function bulb(x,y,s,on){return `<g transform="translate(${x},${y}) scale(${s})">${on?`<circle cy="-20" r="70" fill="#fff3a0" opacity=".35"/>`:''}<circle cy="-20" r="40" fill="${on?'#ffe76a':'#d9dde2'}" stroke="${K}" stroke-width="5"/><rect x="-18" y="16" width="36" height="28" rx="4" fill="#9aa1a8" stroke="${K}" stroke-width="4"/></g>`}
function crown(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,0 L-46,-44 L-20,-20 L0,-52 L20,-20 L46,-44 L40,0Z" fill="#ffd34d" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cx="0" cy="-24" r="6" fill="#e04f5f"/></g>`}
function child(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-200" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-212 Q0,-246 30,-212 Q20,-226 0,-228 Q-20,-226 -30,-212Z" fill="#6b4226"/><circle cx="-10" cy="-202" r="4" fill="${K}"/><circle cx="10" cy="-202" r="4" fill="${K}"/><path d="M-8,-188 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-32" y="-170" width="64" height="100" rx="20" fill="#e04f5f" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3a6fd5" stroke-width="11" stroke-linecap="round"/></g>`}
function LBL(t){if(t<B(3))return 'GİRİŞ';if(t<B(9))return 'SEVİYE 1';if(t<B(13))return 'SEVİYE 2';if(t<B(17))return 'SEVİYE 3';if(t<B(22))return 'SEVİYE 4';if(t<B(26))return 'SEVİYE 5';if(t<B(30))return 'SEVİYE 6';if(t<B(36))return 'SEVİYE 7';if(t<B(41))return 'SEVİYE 8';if(t<B(48))return 'SEVİYE 9';return 'FİNAL'}

// ================= sahneler =================
// 1-2: yumurta -> babanın ayakları
function sEgg(t){const a=ST[1];const z=lerp(3.2,1,ph(t,ST[2],ST[2]+1.6));
 let inner=peng(640,560,1.6,t,{egg:1,pouch:t<ST[2]?0:ph(t,ST[2]+1.2,ST[2]+2)>0.5});
 let g=`<g transform="translate(640,${lerp(560-36*1.6*0+0,400,0)}) "></g>`;
 g=iceWorld(t,{night:1,moon:false,inner:`<g transform="translate(640,520) scale(${z}) translate(-640,-520)">${inner}</g>`});
 if(t<ST[2]){const p=pop(t,a+.2,.5);g+=`<rect width="1280" height="720" fill="#0b1226" opacity="${.85*(1-ph(t,E(1),ST[2]))}"/>`;if(p>0)g+=`<g transform="translate(640,360) scale(${p})">${egg(0,90,3.4,t,{wob:2})}<circle cy="-50" r="${150+Math.sin(t*3)*8}" fill="#fff6c8" opacity=".12"/></g>`;g+=qmark(900,220,.7,t,W(1,'Ama dur'))}
 g+=card('BABANIN AYAKLARINDA!',640,110,48,t,W(2,'babanın'),{bg:'#ffd34d'});return g}
// 3-4: Antarktika ve fırtına
function sAnt(t){const a=ST[3];let g='';
 if(t<W(3,'Dünyanın')+.6){g+=`<rect width="1280" height="720" fill="#0b1226"/>`+stars(t,40)+`<g transform="translate(640,380) rotate(${t*6})"><circle r="250" fill="#3a7bd5" stroke="${K}" stroke-width="6"/><path d="M-110,-40 C-80,-120 60,-130 120,-60 C150,0 110,90 20,110 C-60,120 -140,60 -110,-40Z" fill="#f4fbff" stroke="${K}" stroke-width="5"/></g>`;g+=card('ANTARKTİKA',640,110,56,t,W(3,'Antarktika'))}
 else{const lv=ph(t,ST[4],W(4,'altına')+.5);g+=iceWorld(t,{night:1,blizzard:90,inner:[0,1,2,3,4].map(i=>peng(260+i*170,560,.7,t,{egg:1,ph:i,eyesShut:1})).join('')});g+=thermo(1120,420,1.3,lerp(.9,.08,lv));g+=card('−40 °C',1120,620,46,t,W(4,'eksi'));g+=card('DÜNYANIN EN SOĞUK YERİ',560,110,44,t,W(3,'Dünyanın'),{until:ST[4]+.2});g+=card('BRRR!',560,110,54,t,W(4,'Rüzgâr')+.4)}
 return g}
// 5: kuluçka kesesi
function sPouch(t){const a=ST[5];let g=bgFlat('#1d2b4f','#24375f',t)+snow(t,30,.6);
 const z=lerp(1.4,2.4,ph(t,a,E(5)));const cv=ph(t,a+.4,W(5,'örtüyor'));
 g+=`<g transform="translate(640,${lerp(560,700,ph(t,a,E(5)))}) scale(${z}) translate(-640,-560)">${peng(640,560,1.4,t,{egg:1,pouch:cv>.5})}</g>`;
 g+=heart(400,220,1,t,W(5,'sıcak'));g+=card('KULUÇKA KESESİ',640,640,50,t,W(5,'kuluçka'));return g}
// 6-7: anne yumurtayı verir ve gider
function sMom(t){const a=ST[6];const C=[[a-.3,640,400,1.3],[ST[7],760,400,1],[E(7)+.4,900,400,.95]];
 const pass=ph(t,W(6,'yumurtayı'),W(6,'bıraktı')+.3);const ex=lerp(560,700,pass),ey=lerp(548,548,pass)-Math.sin(pass*Math.PI)*30;
 const go=ph(t,ST[7],E(7)+.3);
 let inner=peng(740,560,1.2,t,{flip:true,egg:pass>=1,pouch:pass>=1});
 inner+=peng(lerp(540,1700,go),560,1.1,t,{walk:go>0&&go<1,egg:false});
 if(pass>0&&pass<1)inner+=egg(ex,ey,.5,t);
 let g=cam(C,t,iceWorld(t,{night:1,sea:1500,inner}));
 g+=card('ANNE',540,120,44,t,ST[6]+.2,{until:ST[7]});g+=card('DENİZE!',900,120,48,t,W(7,'denize'));
 if(t>W(7,'acıkmıştı'))g+=`<g transform="translate(1000,240) scale(${pop(t,W(7,'acıkmıştı'),.4)})"><circle r="44" fill="#fff" stroke="${K}" stroke-width="4"/>${fish(0,0,1,t)}</g>`;
 return g}
// 8: iki ay yemeksiz
function sFast(t){const a=ST[8];let g=bgFlat('#1d2b4f','#24375f',t)+snow(t,30,.6);
 g+=peng(420,600,1.6,t,{egg:1,pouch:1,eyesShut:t>W(8,'yemek')});
 g+=calendar(860,260,1.3,'2 AY');g+=card('İKİ AY',860,420,44,t,W(8,'iki ay'));
 if(t>W(8,'Hem de'))g+=`<g transform="translate(860,560)">${fish(0,0,1.6,t)}</g>`+xmark(860,560,1,t,W(8,'hiç yemek'));
 return g}
// 9-11: sokulma
function sHuddle(t){const a=ST[9];const C=[[a-.3,640,420,.9],[ST[10],640,460,1.05],[E(11)+.4,640,460,1.1]];
 const hd=ph(t,ST[10],W(10,'Kocaman')+.6);let inner='';const N=19;
 for(let i=0;i<N;i++){const ang=i*2.4,r=Math.sqrt(i)*60;const sx=200+(i%7)*150+(i%2)*40,sy=520+Math.floor(i/7)*60;const hx=640+Math.cos(ang)*r*1.5,hy=520+Math.sin(ang)*r*.35;
  let x=lerp(sx,hx,hd),y=lerp(sy,hy,hd);if(t>ST[11]){const k=(t-ST[11])*.25;const a2=ang+k;const rr=r*(.6+.4*Math.cos(k*2+i));x=640+Math.cos(a2)*rr*1.5;y=520+Math.sin(a2)*rr*.35}
  inner+=`<g data-y="${y}">${peng(x,y,.62,t,{egg:1,ph:i,flip:i%3==0,eyesShut:hd>.8&&i%2})}</g>`}
 inner=inner.split('</g><g data-y').length?inner:inner;
 let g=cam(C,t,iceWorld(t,{night:1,blizzard:70,inner}));
 if(t>ST[11])g+=`<g transform="translate(640,250)" opacity="${ph(t,ST[11],ST[11]+.6)}"><path d="M-200,0 A200,60 0 1 1 200,0" fill="none" stroke="#ffd34d" stroke-width="9" stroke-dasharray="20 14"/><path d="M200,0 l-24,-18 l4,26Z" fill="#ffd34d"/></g>`;
 g+=card('YÜZLERCE BABA',640,110,48,t,W(9,'yüzlerce'),{until:ST[10]});g+=card('PENGUEN YIĞINI',640,110,48,t,W(10,'yığını'),{until:ST[11]});g+=card('SIRAYLA!',640,110,52,t,W(11,'sırayla'));
 return g}
// 12: uzun kutup gecesi
function sNight(t){const a=ST[12];let g=iceWorld(t,{night:1,aurora:.5,blizzard:40,inner:peng(640,560,1.1,t,{egg:1,pouch:1,eyesShut:1})});
 g+=clock(1060,220,1.1,t,a+.3);const d=Math.floor(lerp(1,60,ph(t,a,E(12))));g+=card(d+'. GÜN',1060,370,42,t,a+.4);g+=card('GÜNEŞ YOK',260,140,44,t,W(12,'güneş'));return g}
// 13-15: yumurtadan çıkış
function sHatch(t){const a=ST[13],c=W(13,'Çıt');let g=bgFlat('#1d2b4f','#24375f',t)+snow(t,20,.5);
 const z=t<ST[15]?1:lerp(1,.62,ph(t,ST[15],ST[15]+1));
 g+=`<g transform="translate(640,620) scale(${z}) translate(-640,-620)">`;
 if(t<c)g+=egg(640,600,3.2,t,{wob:5,crack:cl((t-a)/1.2)});else{const op=ph(t,c,c+.6);g+=eggOpen(640,600,3.2,op)+`<g transform="translate(640,${600-op*20})">${peng(0,0,.9*op,t,{chick:1})}</g>`}
 
 g+=`</g>`;if(t>ST[15]-.3){g+=`<rect width="1280" height="720" fill="#1d2b4f" opacity="${ph(t,ST[15]-.3,ST[15]+.2)}"/>`;if(t>ST[15])g+=snow(t,20,.5)+peng(640,660,2,t,{chickOnFeet:1,pouch:0})}if(t<ST[14])g+=big('ÇIT!',960,220,110,t,c,'#ffd34d');
 if(t>ST[14])g+=card('MERHABA DÜNYA!',640,110,48,t,W(14,'Merhaba'),{until:ST[15]});
 if(t>ST[15]){g+=card('BUZ = TEHLİKE',640,110,48,t,W(15,'dikkat'),{bg:'#ffb3b3'});g+=xmark(260,560,.8,t,W(15,'dondurabilir'))}
 return g}
// 16: penguen sütü
function sMilk(t){const a=ST[16];let g=bgFlat('#1d2b4f','#24375f',t)+snow(t,20,.5);
 g+=peng(560,640,2,t,{flip:false,mouth:Math.abs(Math.sin(t*4))*(t>W(16,'Boğazından')?1:0)});g+=`<g transform="translate(700,620)">${peng(0,0,.85,t,{chick:1,mouth:Math.abs(Math.sin(t*4)),flip:true})}</g>`;
 const dp=ph(t,W(16,'Boğazından'),W(16,'Boğazından')+1);if(dp>0)g+=`<circle cx="${lerp(730,712,dp)}" cy="${lerp(300,520,dp%1)}" r="10" fill="#fff" stroke="${K}" stroke-width="3"/>`;
 g+=card('PENGUEN SÜTÜ',640,110,52,t,W(16,'penguen sütü'));g+=qmark(1040,260,.7,t,W(16,'Annen daha'));return g}
// 17-19: anne döner
function sReturn(t){const a=ST[17];const C=[[a-.3,900,420,.9],[ST[18],760,420,1.05],[E(19)+.4,700,440,1.2]];
 const come=ph(t,a,W(18,'Sesinden')+.4);let inner='';
 for(let i=0;i<9;i++)if(i!==4)inner+=peng(300+i*120,560-(i%2)*24,.8,t,{chickOnFeet:1,ph:i,flip:i%2});
 inner+=peng(700,560,.95,t,{chickOnFeet:1,flip:true});
 inner+=peng(lerp(1500,800,come),560,.95,t,{walk:come<1,flip:true,mouth:t>ST[19]?Math.abs(Math.sin(t*4)):0});
 let g=cam(C,t,iceWorld(t,{night:.85,sea:1450,inner}));
 if(t>ST[17]&&t<ST[19]){g+=ring(lerp(1180,900,come),300,t,ST[17]+.4,'#ffd34d',120)}
 g+=card('ANNE GELDİ!',640,110,52,t,W(17,'Annen'),{until:ST[18]});g+=card('HER SES FARKLI',640,110,48,t,W(18,'farklıdır'),{until:ST[19]});
 if(t>ST[19])g+=card('BALIK GETİRDİ',640,110,48,t,W(19,'balıkla'))+`<g transform="translate(820,270) scale(${pop(t,W(19,'balıkla'),.4)})">${fish(0,0,1.2,t)}</g>`;
 return g}
// 20-21: baba zayıf, nöbet
function sSwap(t){const a=ST[20];let g='';
 if(t<ST[21]){g+=bgFlat('#cfe9f2','#bfe0ee',t);const th=ph(t,a+.2,W(20,'yarısını')+.6);g+=peng(420,620,1.6,t,{thin:0})+peng(860,620,1.6,t,{thin:th,eyesShut:1});g+=card('ÖNCE',420,150,40,t,a+.2)+card('SONRA',860,150,40,t,a+.5);g+=card('YARISI GİTTİ!',640,660,44,t,W(20,'yarısını'))}
 else{const C=[[ST[21]-.3,640,420,.9],[E(21)+.4,640,420,.9]];const p=((t-ST[21])/2.2)%1;let inner=peng(640,560,.8,t,{chickOnFeet:0})+`<g transform="translate(640,560)">${peng(0,0,.3,t,{chick:1})}</g>`;
  inner+=peng(lerp(700,1500,p),560,.8,t,{walk:1})+peng(lerp(1500,700,p),560,.8,t,{walk:1,flip:true});g+=cam(C,t,iceWorld(t,{night:.5,sea:1500,inner}));g+=card('SIRAYLA YEMEK',640,110,48,t,ST[21]+.2);const gr=ph(t,ST[21],E(21));g+=`<g transform="translate(640,560) scale(${lerp(.3,.55,gr)})"></g>`}
 return g}
// 22-25: kreş
function sCreche(t){const a=ST[22];const C=[[a-.3,640,440,1.5],[ST[23],640,430,1.1],[ST[24],640,440,1],[E(25)+.4,640,420,.95]];let inner='';
 inner+=peng(640,560,lerp(.55,.75,ph(t,a,E(22))),t,{chick:1});
 if(t>ST[23]){const g2=ph(t,ST[23],E(23));inner+=peng(lerp(760,1600,g2),560,.85,t,{walk:1})+peng(lerp(820,1680,g2),560,.85,t,{walk:1})}
 if(t>ST[24]){const cg=ph(t,ST[24],W(24,'sokulup'));for(let i=0;i<12;i++){const sx=i%2?-300+i*40:1500-i*40,ang=i*2.2,r=Math.sqrt(i+1)*44;inner+=peng(lerp(sx,640+Math.cos(ang)*r*1.4,cg),lerp(560,560+Math.sin(ang)*r*.3,cg),.7,t,{chick:1,ph:i,flip:i%2})}}
 let g=cam(C,t,iceWorld(t,{night:.4,sea:1500,inner}));
 g+=card('1,5 AYLIK',1060,140,46,t,W(22,'Bir buçuk'),{until:ST[23]});g+=qmark(640,200,.7,t,W(23,'Peki sen'));
 g+=card('PENGUEN KREŞİ',640,110,52,t,W(24,'kreşi'));
 if(t>ST[25])g+=petrel(lerp(1300,-100,ph(t,ST[25],E(25)+.3)),200+Math.sin(t*2)*30,1,t)+tick(1120,420,1,t,W(25,'güvendesin'));
 return g}
// 26-28: bahar ve tüy değişimi
function sSpring(t){const a=ST[26];let g='';
 if(t<ST[27]){g+=iceWorld(t,{night:lerp(.5,0,ph(t,a,E(26))),sun:ph(t,a,E(26)),moon:false,sea:lerp(1500,1100,ph(t,W(26,'buzlar'),E(26)+.3)),inner:peng(500,560,.8,t,{chick:1})});g+=card('BAHAR',640,110,56,t,W(26,'Bahar'))}
 else{g+=bgFlat('#cfe9f2','#bfe0ee',t);const m=ph(t,W(27,'dökülüyor'),W(27,'Neredeyse'));g+=peng(640,640,2.6,t,{chick:1,molt:m});for(let i=0;i<10;i++){const q=((t*.7+i/10)%1);if(m>0&&m<1)g+=`<path d="M${500+i*30},${300+q*380} q8,-6 16,0 q-8,6 -16,0" fill="#a7adb4" stroke="${K}" stroke-width="2" opacity="${1-q}"/>`}
  g+=card('5 AYLIK',1060,140,48,t,W(27,'Beş aylık'));if(t>ST[28])g+=card('SU GEÇİRMEZ!',640,110,50,t,W(28,'su geçirmiyor'))+`<g transform="translate(1060,420)"><path d="M0,-50 C30,-10 40,10 40,24 A40,40 0 0 1 -40,24 C-40,10 -30,-10 0,-50Z" fill="#6fb3e0" stroke="${K}" stroke-width="5"/></g>`+tick(1120,520,.9,t,W(28,'hazırsın'))}
 return g}
// 29: atlayış
function sJump(t){const a=ST[29],sl=W(29,'Şlap');const C=[[a-.3,1100,440,1.2],[sl,1180,560,1],[E(29)+.4,1220,600,.9]];
 const j=ph(t,W(29,'atlıyorsun'),sl);let inner='';const jx=lerp(1080,1240,j),jy=560-Math.sin(j*Math.PI)*120+j*140;
 inner+=t<sl?peng(jx,jy,.9,t,{rot:j*70,flap:j>0}):'';
 if(t>sl){for(let i=0;i<10;i++){const q=ph(t,sl,sl+.8);inner+=`<circle cx="${1250+Math.cos(i)*q*90}" cy="${700-Math.abs(Math.sin(i*1.3+1))*q*120+q*q*80}" r="${8*(1-q)+2}" fill="#cfeaf5" stroke="${K}" stroke-width="2"/>`}}
 let g=cam(C,t,iceWorld(t,{night:.2,moon:false,sea:1150,inner}));g+=big('ŞLAP!',640,240,120,t,sl,'#bfe6f5');return g}
// 30-32: yüzme
function sSwim(t){const a=ST[30];let g='';
 if(t<W(30,'Ama suda')){g+=bgFlat('#cfe9f2','#bfe0ee',t)+`<rect y="560" width="1280" height="160" fill="#f7fbff" stroke="${K}" stroke-width="5"/>`;g+=peng(lerp(200,900,ph(t,a,W(30,'Ama suda'))),580,1.2,t,{walk:1});g+=card('PAYTAK PAYTAK',640,110,50,t,W(30,'paytak'))}
 else{g+=under(t,{ice:1});const sx=((t-ST[30])*260)%1700-200;g+=swimP(sx,360+Math.sin(t*2)*60,1.2,t,{rot:Math.cos(t*2)*-10});
  for(let i=0;i<7;i++)g+=fish((900+i*130-(t*60)%1300+1300)%1400-60,200+(i*90)%420,.8,t);
  if(t>ST[32]){g+=krill(300,560,1.2,t)+krill(340,540,1.2,t)+krill(380,575,1.2,t)+squid(1000,520,1,t)}
  g+=card('SUDA UÇUYOR!',640,650,48,t,W(31,'uçar gibi'),{until:ST[32]});if(t>ST[32])g+=card('BALIK • KALAMAR • KRİL',640,650,42,t,W(32,'Balıkları'))}
 return g}
// 33-35: derinlik, nefes, kızak
function sDeep(t){const a=ST[33];let g='';
 if(t<ST[35]){const d=t<ST[34]?ph(t,a,E(33)):1-ph(t,W(34,'Sonra'),E(34));g+=under(t,{deep:d*.9});g+=swimP(640,lerp(200,480,d),1,t,{rot:t<ST[34]?60:-60});
  const m=Math.round(lerp(0,500,d));g+=`<g transform="translate(110,0)"><rect x="-14" y="90" width="28" height="540" rx="14" fill="#fff" opacity=".85" stroke="${K}" stroke-width="4"/><circle cx="0" cy="${90+540*d}" r="22" fill="#ffd34d" stroke="${K}" stroke-width="4"/></g>`;
  g+=card(m+' METRE',1060,140,46,t,a+.3,{until:ST[34]});if(t>ST[34])g+=clock(1060,220,1,t,W(34,'yirmi'))+card('20 DAKİKA',1060,360,42,t,W(34,'yirmi'));
  if(t>W(34,'zıplıyorsun')-.2){g+=`<rect width="1280" height="720" fill="#bfe3f5" opacity="${ph(t,W(34,'zıplıyorsun')-.2,W(34,'zıplıyorsun')+.3)}"/>`}}
 else{g+=bgFlat('#bfe3f5','#aed8ee',t)+`<path d="M0,520 Q640,480 1280,540 L1280,720 L0,720Z" fill="#f7fbff" stroke="${K}" stroke-width="5"/>`;const sx=lerp(-200,1500,ph(t,ST[35],E(35)+.4));g+=peng(sx,500+ (sx/1280)*30,1,t,{rot:78,flap:1});for(let i=0;i<6;i++)g+=`<line x1="${sx-80-i*40}" y1="${470+i*8}" x2="${sx-140-i*40}" y2="${470+i*8}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;g+=card('KIZAK GİBİ!',640,110,52,t,W(35,'Kızakla'))}
 return g}
// 36-38: renkler ve düşmanlar
function sColor(t){const a=ST[36];let g='';
 if(t<ST[38]){g+=`<rect width="1280" height="360" fill="#9fd4ef"/><rect y="360" width="1280" height="360" fill="#0b2242"/><line x1="0" y1="360" x2="1280" y2="360" stroke="${K}" stroke-width="5"/>`;
  g+=`<g transform="translate(640,360) rotate(${t<ST[37]?0:0})">${swimP(0,0,1.6,t,{rot:t<W(37,'Aşağıdan')?-90:90})}</g>`;
  if(t>ST[37]){const up=t<W(37,'Aşağıdan');g+=up?`<text x="640" y="660" text-anchor="middle" font-size="42" fill="#fff">YUKARIDAN: KARANLIK DENİZ</text>`:`<text x="640" y="80" text-anchor="middle" font-size="42" fill="#0b2242">AŞAĞIDAN: PARLAK GÖKYÜZÜ</text>`;g+=up?petrel(640,120,1,t):seal(640,620,.8,t)}
  g+=card('SİYAH ÜST • BEYAZ ALT',640,110,44,t,a+.2,{until:ST[37]})}
 else{g+=under(t,{deep:.4});g+=swimP(lerp(300,700,ph(t,ST[38],E(38))),330,.8,t,{flip:false});g+=seal(lerp(-200,250,ph(t,W(38,'leopar'),E(38))),520,1,t)+orca(lerp(1500,1040,ph(t,W(38,'katil'),E(38))),200,.9,t);g+=card('DİKKAT!',640,110,56,t,ST[38]+.2,{bg:'#ffb3b3'})}
 return g}
// 39-40: büyüklük
function sSize(t){const a=ST[39];let g=bgFlat('#cfe9f2','#bfe0ee',t)+`<rect y="600" width="1280" height="120" fill="#f7fbff" stroke="${K}" stroke-width="5"/>`;
 const gr=ph(t,a,W(39,'Boyun')+.5);g+=peng(460,620,lerp(.8,2.2,gr),t,{});
 g+=card('5 YAŞ',1060,130,46,t,W(39,'Beş yaşına'),{until:ST[40]});
 const p=pop(t,W(39,'Altı yaşında'),.5);if(p>0)g+=`<g transform="translate(840,620) scale(${p})">${child(0,0,2.3)}</g>`+`<line x1="300" y1="${620-470}" x2="980" y2="${620-470}" stroke="#e04f5f" stroke-width="5" stroke-dasharray="16 10"/>`+card('~1,2 METRE',1060,240,40,t,W(39,'Altı yaşında')+.2,{until:ST[40]});
 if(t>ST[40]){g+=card('40 KİLO',1060,130,48,t,W(40,'kırk'));const c=pop(t,W(40,'İmparator'),.5);if(c>0)g+=`<g transform="translate(${460+30*2.2},${620-226*2.2}) scale(${c})">${crown(0,0,1.6)}</g>`}
 return g}
// 41-43: yolculuk ve döngü
function sMarch(t){const a=ST[41];let g='';
 if(t<ST[42]){const C=[[a-.3,640,420,.8],[E(41)+.4,800,420,.8]];let inner='';for(let i=0;i<9;i++){const x=((t-a)*80+i*150)%1900-200;inner+=peng(x,560+(i%2)*14,.6,t,{walk:1,ph:i})}g+=cam(C,t,iceWorld(t,{night:.7,blizzard:30,inner}));g+=card('KİLOMETRELERCE',640,110,48,t,W(41,'kilometrelerce'))}
 else if(t<ST[43]){g+=bgFlat('#1d2b4f','#24375f',t)+snow(t,20,.5);g+=peng(500,640,1.6,t,{flip:false})+peng(780,640,1.6,t,{flip:true,egg:t>W(42,'yumurta')-.3});g+=heart(640,220,1.2,t,W(42,'eş'))}
 else{g+=rays('#ffd34d','#ffbf3a',t);g+=peng(640,620,1.6,t,{});const n=Math.floor(lerp(0,20,ph(t,ST[43],W(43,'yaşar')+.5)));g+=big(n+' YIL',640,170,100,t,ST[43]+.2,'#fff');g+=`<g transform="translate(640,400)" opacity="${ph(t,W(43,'Bu yolculuğu'),W(43,'Bu yolculuğu')+.5)}"><path d="M-330,0 A330,200 0 1 1 330,0" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="24 16" transform="rotate(${t*30})"/></g>`}
 return g}
// 44-45: buz eriyor
function sMelt(t){const a=ST[44];let g=bgFlat('#bfe3f5','#aed8ee',t)+`<rect y="430" width="1280" height="290" fill="#3d8fc0"/>`;
 const m=ph(t,a+.3,E(45));const cr=ph(t,ST[45],W(45,'düşebiliyor'));
 g+=`<path d="M${lerp(80,260,m)},440 L${lerp(1200,980,m)},440 L${lerp(1150,940,m)},500 L${lerp(130,300,m)},500Z" fill="#f7fbff" stroke="${K}" stroke-width="5"/>`;
 if(t>ST[45])g+=`<path d="M640,440 l-14,20 l18,14 l-10,26" fill="none" stroke="${K}" stroke-width="5" stroke-dasharray="80" stroke-dashoffset="${80*(1-cr)}"/>`;
 g+=peng(520,442,.55,t,{chick:1})+`<g transform="translate(${lerp(760,860,cr)},${442+cr*30}) rotate(${cr*12})">${peng(0,0,.55,t,{chick:1,flip:true})}</g>`;
 g+=thermo(1140,330,1,lerp(.3,.75,m),'#e04f5f');g+=card('BUZ AZALIYOR',640,110,50,t,W(44,'azalıyor'));return g}
// 46-47: bilim ve biz
function sHelp(t){const a=ST[46];let g='';
 if(t<ST[47]){g+=`<rect width="1280" height="720" fill="#0b1226"/>`+stars(t,50)+`<g transform="translate(640,900)"><circle r="560" fill="#f4fbff" stroke="${K}" stroke-width="6"/></g>`;g+=satellite(lerp(200,900,ph(t,a,E(46))),180,1,t);const bp=ph(t,W(46,'izliyor'),W(46,'izliyor')+.6);g+=`<path d="M${lerp(200,900,ph(t,a,E(46)))},210 L560,520 L720,520Z" fill="#9cc0ff" opacity="${.3*bp}"/>`;for(let i=0;i<5;i++)g+=`<circle cx="${590+i*25}" cy="${505+(i%2)*6}" r="5" fill="#1d2129"/>`;g+=card('UYDULARLA SAYIM',640,650,46,t,W(46,'uydularla'))}
 else{g+=bgFlat('#fff3d6','#ffe5ad',t);const off=t>W(47,'kapatarak');g+=bulb(400,360,1.6,!off)+(off?tick(520,240,1,t,W(47,'kapatarak')):'');g+=peng(860,600,1.4,t,{});g+=heart(1000,240,1.1,t,W(47,'yardım'));g+=card('IŞIĞI KAPAT',400,600,44,t,W(47,'ışıkları'))}
 return g}
// 48-49: özet
const REC=[[sEgg,()=>E(2)-.3,48,'Babanın'],[sHatch,()=>W(13,'Çıt')+.8,48,'en soğuk'],[sMilk,()=>E(16)-.3,48,'Penguen sütüyle'],
 [sCreche,()=>E(24)-.3,49,'Kreşte'],[sSwim,()=>E(31)-.3,49,'suda uçar'],[sDeep,()=>E(33)-.3,49,'derinliklere']];
function sRecap(t){let g=bgFlat('#cfe9f2','#bfe0ee',t);const sc=t<ST[49]-.3?48:49;
 REC.filter(r=>r[2]===sc).forEach((r,i)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const ww=380,hh=ww*9/16,x=40+i*410,y=200;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,100,50,t,ST[48]);return g}
// 50-51: final
function sFinal(t){const a=ST[50];const C=[[a-.3,640,380,1.1],[E(51)+1,640,400,1]];let inner='';
 for(let i=0;i<7;i++)inner+=peng(760+i*80,560-(i%2)*20,.55,t,{ph:i,flip:i%3==0,chickOnFeet:i==3});
 let g=cam(C,t,iceWorld(t,{night:1,aurora:ph(t,a,W(50,'yeşil')+1),inner}));
 const kd=ph(t,W(51,'Etrafında'),W(51,'Etrafında')+1.2);
 if(kd>0)g+=`<g transform="translate(0,${lerp(420,0,kd)})"><path d="M-20,720 L-20,600 Q200,560 460,590 Q640,610 760,660 L780,720Z" fill="#f7fbff" stroke="${K}" stroke-width="6"/>${kidsBob(t,.6,-90,215)}</g>`;
 g+=card('SEN BİR İMPARATOR PENGUENSİN!',640,110,44,t,W(51,'Çünkü sen'),{bg:'#ffd34d'});return g}

// ================= kurgu =================
const SH=[[0,sEgg],[B(3),sAnt,'fade'],[B(5),sPouch,'iris'],[B(6),sMom,'fade'],[B(8),sFast,'push'],[B(9),sHuddle,'fade'],[B(12),sNight,'fade'],
 [B(13),sHatch,'iris'],[B(16),sMilk,'push'],[B(17),sReturn,'fade'],[B(20),sSwap,'push'],[B(22),sCreche,'fade'],[B(26),sSpring,'fade'],[B(29),sJump,'push'],
 [B(30),sSwim,'fade'],[B(33),sDeep,'push'],[B(36),sColor,'iris'],[B(39),sSize,'push'],[B(41),sMarch,'fade'],[B(44),sMelt,'iris'],[B(46),sHelp,'push'],
 [B(48),sRecap,'iris'],[B(50),sFinal,'fade']];
