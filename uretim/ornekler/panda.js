// ================= dev panda =================
const PB='#16181d',PW='#fbfaf4';
// önden oturan panda; orijin oturma noktası (alt orta). o: eat(0-1 kol kalkık), chew, sleep, cub(oran), hold(yavru kucakta), wave, look(-1..1), stalk(true)
function panda(x,y,s,t,o={}){const ph0=o.ph||0;const br=Math.sin(t*2+ph0)*2;const lk=(o.look||0)*8;let g='';
 const cub=o.cub||0;const hr=cub?1.25:1;
 // arka ayaklar
 g+=`<ellipse cx="-62" cy="-22" rx="40" ry="30" fill="${PB}" stroke="${K}" stroke-width="5"/><ellipse cx="62" cy="-22" rx="40" ry="30" fill="${PB}" stroke="${K}" stroke-width="5"/><ellipse cx="-70" cy="-18" rx="16" ry="12" fill="#3a3f48"/><ellipse cx="70" cy="-18" rx="16" ry="12" fill="#3a3f48"/>`;
 // gövde
 g+=`<ellipse cx="0" cy="${-100+br}" rx="92" ry="${96-br}" fill="${PW}" stroke="${K}" stroke-width="${SW}"/>`;
 // omuz kuşağı
 g+=`<path d="M-86,${-130+br} Q0,${-176+br} 86,${-130+br} L80,${-110+br} Q0,${-150+br} -80,${-110+br}Z" fill="${PB}" stroke="${K}" stroke-width="4"/>`;
 // sol kol
 const wv=o.wave?Math.sin(t*8)*25:0;
 g+=`<g transform="rotate(${o.wave?-120+wv:0} -78 ${-128+br})"><path d="M-78,${-128+br} C-100,-90 -96,-60 -66,-44 C-50,-56 -54,-96 -60,${-128+br}Z" fill="${PB}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g>`;
 // sağ kol (yemek)
 const e=o.eat||0;const ang=lerp(0,-128,e);
 g+=`<g transform="rotate(${ang} 76 ${-128+br})"><path d="M76,${-128+br} C98,-90 96,-60 66,-44 C50,-56 54,-96 60,${-128+br}Z" fill="${PB}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>${o.stalk?`<g transform="translate(72,-48) rotate(${-40})"><rect x="-8" y="-150" width="16" height="200" rx="6" fill="#7cc35a" stroke="${K}" stroke-width="4"/><path d="M-8,-90 h16 M-8,-30 h16" stroke="#4f8f35" stroke-width="4"/><path d="M8,-150 q40,-20 60,-6 q-30,10 -60,6Z M-8,-130 q-40,-24 -56,-6 q28,10 56,6Z" fill="#9edb6e" stroke="${K}" stroke-width="3"/></g>`:''}</g>`;
 if(o.hold)g+=`<g transform="translate(0,${-80+br})">${pinkCub(0,0,.55,t,{})}</g><path d="M-70,${-60+br} Q0,${-10+br} 70,${-60+br}" fill="none" stroke="${PB}" stroke-width="26" stroke-linecap="round"/>`;
 // baş
 const hy=-206+br;g+=`<g transform="translate(${lk},${hy}) scale(${hr})">`;
 g+=`<circle cx="-62" cy="-56" r="26" fill="${PB}" stroke="${K}" stroke-width="5"/><circle cx="62" cy="-56" r="26" fill="${PB}" stroke="${K}" stroke-width="5"/>`;
 g+=`<ellipse cx="0" cy="0" rx="86" ry="74" fill="${PW}" stroke="${K}" stroke-width="${SW}"/>`;
 g+=`<ellipse cx="-34" cy="-6" rx="22" ry="28" fill="${PB}" transform="rotate(30 -34 -6)"/><ellipse cx="34" cy="-6" rx="22" ry="28" fill="${PB}" transform="rotate(-30 34 -6)"/>`;
 if(o.sleep)g+=`<path d="M-42,-4 q8,6 16,0 M26,-4 q8,6 16,0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
 else{const bl=((t*.45+ph0)%3.3)<.08?.15:1;g+=`<ellipse cx="${-32+lk*.3}" cy="-8" rx="8" ry="${9*bl}" fill="#fff"/><ellipse cx="${32+lk*.3}" cy="-8" rx="8" ry="${9*bl}" fill="#fff"/><circle cx="${-31+lk*.4}" cy="-7" r="${4.5*bl}" fill="${K}"/><circle cx="${33+lk*.4}" cy="-7" r="${4.5*bl}" fill="${K}"/>`}
 g+=`<ellipse cx="0" cy="22" rx="14" ry="9" fill="${K}"/>`;
 const ch=o.chew?Math.abs(Math.sin(t*9))*8:0;g+=`<path d="M-14,36 Q0,${44+ch} 14,36" fill="${ch>2?'#7a2a36':'none'}" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`;
 if(cub)g+=`<ellipse cx="-50" cy="24" rx="10" ry="6" fill="#ffb3c6" opacity=".7"/><ellipse cx="50" cy="24" rx="10" ry="6" fill="#ffb3c6" opacity=".7"/>`;
 g+=`</g>`;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})">${g}</g>`}
// yandan yürüyen panda (sağa)
function pandaSide(x,y,s,t,o={}){const w=o.walk?Math.sin(t*7+(o.ph||0)):0;const b=o.walk?-Math.abs(w)*4:0;
 const leg=(lx,a)=>`<g transform="rotate(${a} ${lx} -70)"><rect x="${lx-20}" y="-74" width="40" height="76" rx="18" fill="${PB}" stroke="${K}" stroke-width="5"/></g>`;
 let g=leg(-70,-w*18)+leg(60,w*18);
 g+=`<ellipse cx="-6" cy="-100" rx="120" ry="66" fill="${PW}" stroke="${K}" stroke-width="${SW}"/><path d="M20,-160 Q60,-150 70,-60 L36,-50 Q34,-120 4,-156Z" fill="${PB}" stroke="${K}" stroke-width="4"/>`;
 g+=leg(-40,w*18)+leg(84,-w*18);
 g+=`<g transform="translate(130,-130)"><circle cx="-26" cy="-50" r="20" fill="${PB}" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="0" rx="62" ry="54" fill="${PW}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="18" cy="-6" rx="16" ry="22" fill="${PB}" transform="rotate(-25 18 -6)"/><circle cx="20" cy="-8" r="5" fill="#fff"/><circle cx="21" cy="-8" r="3" fill="${K}"/><ellipse cx="56" cy="14" rx="10" ry="7" fill="${K}"/><path d="M40,30 q10,6 18,0" stroke="${K}" stroke-width="3.5" fill="none"/>${o.stalk?`<rect x="40" y="18" width="110" height="12" rx="5" fill="#7cc35a" stroke="${K}" stroke-width="3.5"/>`:''}</g>`;
 g+=`<circle cx="-124" cy="-112" r="16" fill="${PW}" stroke="${K}" stroke-width="4"/>`;
 return `<g transform="translate(${x},${y+b}) scale(${o.flip?-s:s},${s}) rotate(${o.rot||0})">${g}</g>`}
// yeni doğan pembe yavru
function pinkCub(x,y,s,t,o={}){const wg=Math.sin(t*5)*4;return `<g transform="translate(${x},${y}) scale(${s}) rotate(${wg})"><ellipse cx="0" cy="0" rx="80" ry="52" fill="#f6b8c4" stroke="${K}" stroke-width="5"/><circle cx="66" cy="-14" r="40" fill="#f6b8c4" stroke="${K}" stroke-width="5"/><path d="M70,-18 q8,4 16,0" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/><ellipse cx="100" cy="-6" rx="7" ry="5" fill="#d9788c"/><path d="M-40,40 l-6,16 M30,40 l6,16" stroke="#d9788c" stroke-width="10" stroke-linecap="round"/><path d="M-80,-6 q-18,-4 -22,10" fill="none" stroke="#d9788c" stroke-width="8" stroke-linecap="round"/>${o.cry?`<path d="M104,8 q14,8 24,0" fill="#7a2a36" stroke="${K}" stroke-width="3"/>`:''}</g>`}
function butter(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-110,-30 L80,-30 L120,-6 L120,40 L-70,40 L-110,16Z" fill="#ffe27a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><path d="M-110,-30 L-70,-6 L120,-6 M-70,-6 L-70,40" fill="none" stroke="${K}" stroke-width="4"/><path d="M-70,-6 L120,-6 L120,40 L-70,40Z" fill="#ffd34d"/></g>`}
function bambooStalk(x,y,h,s,t,c='#7cc35a'){const sw=Math.sin(t*1.2+x*.01)*3;let g=`<rect x="-12" y="${-h}" width="24" height="${h}" rx="8" fill="${c}" stroke="${K}" stroke-width="4"/>`;for(let k=90;k<h;k+=90)g+=`<path d="M-12,${-k} h24" stroke="${lc(c,'#000000',.3)}" stroke-width="4"/>`;for(let k=140;k<h;k+=170)g+=`<path d="M12,${-k} q46,-20 70,-4 q-34,12 -70,4Z" fill="${lc(c,'#ffffff',.25)}" stroke="${K}" stroke-width="3"/><path d="M-12,${-k-60} q-44,-22 -66,-4 q32,12 66,4Z" fill="${lc(c,'#ffffff',.25)}" stroke="${K}" stroke-width="3"/>`;return `<g transform="translate(${x},${y}) scale(${s}) rotate(${sw})">${g}</g>`}
function forest(t,o={}){const sn=o.snow||0;let g=`<rect x="-2000" y="-1500" width="6000" height="1950" fill="${o.sky||lc('#d6ecef','#eef4f6',sn)}"/>`;
 g+=`<path d="M-2000,430 L-1300,140 L-900,300 L-500,90 L-100,280 L300,120 L700,300 L1100,100 L1600,320 L2200,150 L3000,430Z" fill="${lc('#a9c7c2','#e9f0f2',sn)}" stroke="${K}" stroke-width="4" opacity=".85"/>`;
 if(sn)g+=`<path d="M-500,90 L-430,150 L-560,150Z M300,120 L360,170 L240,170Z M1100,100 L1170,160 L1030,160Z" fill="#fff"/>`;
 for(let i=0;i<5;i++)g+=`<ellipse cx="${((i*420+t*12)%2600)-700}" cy="${250+i*30}" rx="300" ry="34" fill="#fff" opacity=".45"/>`;
 g+=`<path d="M-2000,470 Q0,440 2400,470 L3000,470 L3000,1500 L-2000,1500Z" fill="${lc('#7fb05a','#f4f8fa',sn)}" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<16;i++)g+=bambooStalk(-1400+i*230+(i%3)*40,480+(i%2)*10,420+(i%4)*60,.9,t,lc(i%2?'#6fb04f':'#86c560','#a5c8a0',sn*.5));
 if(o.tree)g+=hollowTree(o.tree[0],o.tree[1],o.tree[2]||1);
 if(o.inner)g+=o.inner;
 if(sn)for(let i=0;i<50;i++){const x=((i*157+t*40*(1+i%3*.3))%1500)-100,y=((i*89+t*60*(1+i%4*.2))%800)-40;g+=`<circle cx="${x}" cy="${y}" r="${2+i%3*1.5}" fill="#fff"/>`}
 return g}
function hollowTree(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-120,0 C-100,-200 -110,-500 -90,-900 L90,-900 C110,-500 100,-200 120,0Z" fill="#8a5a36" stroke="${K}" stroke-width="6"/><path d="M-60,-120 C-80,-200 -60,-300 0,-310 C60,-300 80,-200 60,-120Z" fill="#3b2617" stroke="${K}" stroke-width="5"/><path d="M-40,-600 q20,40 0,80 M50,-420 q-20,40 0,80" stroke="#6b4426" stroke-width="6" fill="none"/></g>`}
function denBg(t){let g=`<rect width="1280" height="720" fill="#3b2617"/>`;for(let i=0;i<14;i++)g+=`<path d="M${(i*97)%1280},${(i*53)%720} q30,-20 60,0" fill="none" stroke="#4d3320" stroke-width="8" stroke-linecap="round"/>`;g+=`<ellipse cx="640" cy="760" rx="760" ry="200" fill="#6b4426" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<20;i++)g+=`<path d="M${80+i*60},${600+(i%3)*14} l40,-10" stroke="#a87b45" stroke-width="7" stroke-linecap="round"/>`;return g}
function scale2(x,y,s,tilt,L,R){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-10" y="-200" width="20" height="200" fill="#9aa1a8" stroke="${K}" stroke-width="4"/><path d="M-60,0 L60,0 L40,-20 L-40,-20Z" fill="#7a8592" stroke="${K}" stroke-width="4"/><g transform="translate(0,-200) rotate(${tilt})"><rect x="-240" y="-8" width="480" height="16" rx="8" fill="#c9cdd2" stroke="${K}" stroke-width="4"/><g transform="translate(-220,0) rotate(${-tilt})"><path d="M-80,60 L80,60 L60,90 L-60,90Z" fill="#c9cdd2" stroke="${K}" stroke-width="4"/><path d="M0,0 L-70,60 M0,0 L70,60" stroke="${K}" stroke-width="3"/>${L}</g><g transform="translate(220,0) rotate(${-tilt})"><path d="M-80,60 L80,60 L60,90 L-60,90Z" fill="#c9cdd2" stroke="${K}" stroke-width="4"/><path d="M0,0 L-70,60 M0,0 L70,60" stroke="${K}" stroke-width="3"/>${R}</g></g></g>`}
function poop(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="22" ry="14" fill="#7aa84a" stroke="${K}" stroke-width="3"/><path d="M-10,-4 l20,6 M-12,4 l16,2" stroke="#4f7a2c" stroke-width="3"/></g>`}
function mouse(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="40" ry="24" fill="#9a8a7a" stroke="${K}" stroke-width="4"/><circle cx="36" cy="-10" r="16" fill="#9a8a7a" stroke="${K}" stroke-width="4"/><circle cx="30" cy="-28" r="9" fill="#e8b8c0" stroke="${K}" stroke-width="3"/><circle cx="44" cy="-12" r="3" fill="${K}"/><path d="M-40,0 q-30,10 -40,-10" fill="none" stroke="${K}" stroke-width="3"/></g>`}
function leopard(x,y,s,t){let g=`<ellipse cx="0" cy="-60" rx="110" ry="44" fill="#e8b04a" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<9;i++)g+=`<circle cx="${-80+i*20}" cy="${-70+(i%3)*12}" r="6" fill="none" stroke="${K}" stroke-width="3"/>`;g+=`<circle cx="110" cy="-80" r="36" fill="#e8b04a" stroke="${K}" stroke-width="5"/><circle cx="122" cy="-86" r="5" fill="${K}"/><path d="M-60,-30 v30 M-30,-30 v30 M50,-30 v30 M80,-30 v30" stroke="#c48a2a" stroke-width="16" stroke-linecap="round"/><path d="M-110,-60 q-50,-10 -60,-60" fill="none" stroke="#e8b04a" stroke-width="12" stroke-linecap="round"/>`;return `<g transform="translate(${x},${y+Math.sin(t*3)*3}) scale(${s})">${g}</g>`}
function carrotHand(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,-140 L-10,60 L16,60 L30,-140Z" fill="#ff8a3d" stroke="${K}" stroke-width="4" transform="rotate(-30)"/>${hand(0,40,.9)}</g>`}
function person(x,y,s,c='#5aa5c9'){return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/></g>`}
function ranger(x,y,s,t){return person(x,y,s,'#5f7d3a')+`<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,-236 L40,-236 L30,-250 L-30,-250Z" fill="#7a6a3a" stroke="${K}" stroke-width="4"/><rect x="20" y="-150" width="40" height="28" rx="6" fill="#333" stroke="${K}" stroke-width="3"/></g>`}
function camTrap(x,y,s,fl){return `<g transform="translate(${x},${y}) scale(${s})">${fl?`<path d="M30,0 L260,-90 L260,90Z" fill="#fff6a0" opacity="${.5*fl}"/>`:''}<rect x="-40" y="-36" width="80" height="72" rx="10" fill="#5f7d3a" stroke="${K}" stroke-width="5"/><circle cx="12" cy="0" r="16" fill="#222" stroke="${K}" stroke-width="4"/><circle cx="-20" cy="-20" r="5" fill="#e04f5f"/></g>`}
function stump(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,0 L-34,-50 L34,-50 L40,0Z" fill="#8a5a36" stroke="${K}" stroke-width="4"/><ellipse cx="0" cy="-50" rx="34" ry="10" fill="#d9b07a" stroke="${K}" stroke-width="4"/></g>`}
function LBL(t){if(t<B(4))return 'GİRİŞ';if(t<B(11))return 'SEVİYE 1';if(t<B(16))return 'SEVİYE 2';if(t<B(24))return 'SEVİYE 3';if(t<B(31))return 'SEVİYE 4';if(t<B(37))return 'SEVİYE 5';if(t<B(45))return 'SEVİYE 6';if(t<B(52))return 'SEVİYE 7';if(t<B(60))return 'SEVİYE 8';return 'FİNAL'}

// ================= sahneler =================
function sButter(t){const a=ST[1];let g=bgFlat('#fff3d6','#ffe9b8',t);
 if(t<ST[2]){g+=`<g transform="translate(0,${-30*(1-pop(t,a,.5))})">${pinkCub(470,420,1.3,t,{})}</g>`;const p=pop(t,W(1,'tereyağı'),.5);if(p>0)g+=`<g transform="translate(900,440) scale(${p})">${butter(0,0,1.3)}</g>`;g+=card('HİÇ DE DEV DEĞİL!',640,110,48,t,W(1,'Ama hiç'))}
 else if(t<ST[3]){const tl=lerp(0,16,ph(t,W(2,'Annenden'),W(2,'Annenden')+1));g+=scale2(640,620,1,-tl,`<g transform="translate(0,50)">${pinkCub(0,0,.35,t,{})}</g>`,`<g transform="translate(0,58) scale(.42)">${panda(0,0,1,t,{})}</g>`);g+=card('100 GRAM',640,110,54,t,W(2,'yüz gram'),{until:W(2,'Annenden')});g+=card('900 KAT KÜÇÜK!',640,110,52,t,W(2,'dokuz yüz'))}
 else{g+=pinkCub(640,420,2.2,t,{cry:Math.sin(t*3)>.6});g+=card('PEMBE',360,150,44,t,W(3,'Pembe'))+card('KÖR',920,150,44,t,W(3,'Gözlerin'))}
 return g}
function sMount(t){const a=ST[4];const sn=ph(t,W(5,'Kışın'),W(5,'Kışın')+1.5);let g=forest(t,{snow:sn});
 g+=card("ÇİN'İN DAĞLARI",640,110,50,t,W(4,'Çin'),{until:ST[5]});if(t>ST[5])g+=card('KALIN, YAĞLI TÜY',640,110,48,t,W(5,'kalın'))+panda(640,640,.9,t,{sleep:0});return g}
function sDen(t){const a=ST[6];let g='';
 if(t<ST[7]-.3){const C=[[a-.3,640,300,.55],[E(6)+.4,640,500,1.4]];g+=cam(C,t,forest(t,{tree:[640,470,1]}));g+=card('AĞAÇ KOVUĞU',640,110,50,t,W(6,'kovuğunun'))}
 else{g+=denBg(t);const hold=t>ST[7];g+=panda(640,690,1.5,t,{hold:hold,look:.2,sleep:t>ST[9]&&t<ST[10]&&false});
  if(t>ST[7]&&t<ST[8])g+=big('CIY CIY!',980,220,64,t,W(7,'cıyaklıyorsun'),'#ffb3c6');
  if(t>ST[8]&&t<ST[9])for(let i=0;i<4;i++){const q=((t*.8+i/4)%1);g+=`<circle cx="${640+q*10}" cy="${330+q*110}" r="${12+q*18}" fill="#fff" opacity="${.5*(1-q)}"/>`}
  if(t>ST[8]&&t<ST[9])g+=card('SICAK NEFES',640,110,48,t,W(8,'nefes'));
  if(t>ST[9]&&t<ST[10]){g+=clock(1080,200,1,t,W(9,'günlerce'));g+=card('GÜNLERCE',1080,340,40,t,W(9,'günlerce')+.2);g+=xmark(210,200,.7,t,W(9,'Ne yemek'));g+=card('SADECE SENİ KORUYOR',640,110,44,t,W(9,'Sadece'))}
  if(t>ST[10])g+=heart(400,240,1,t,ST[10]+.3)+heart(880,200,.8,t,ST[10]+.6)+card('ANNE SÜTÜ',640,110,48,t,W(10,'sütünü'))}
 return g}
function sGrow(t){const a=ST[11];let g='';
 if(t<ST[13]){g+=denBg(t);const c=ph(t,W(11,'Ve bak'),E(11));g+=`<g transform="translate(640,620)">${t<W(11,'Bembeyaz')?pinkCub(0,-60,1.4,t,{}):`<g transform="scale(${lerp(.7,.95,ph(t,a,E(12)))})">${panda(0,0,1,t,{cub:1,sleep:1})}</g>`}</g>`;
  if(t>W(11,'Bembeyaz')&&c<1)g+=`<rect width="1280" height="720" fill="#fff" opacity="${.5*(1-ph(t,W(11,'Bembeyaz'),W(11,'Bembeyaz')+.5))}"/>`;
  g+=card('1 AYLIK',1060,130,48,t,W(11,'Bir aylık'),{until:ST[12]});if(t>ST[12])g+=card('POFUDUK TOP!',640,110,52,t,W(12,'pofuduk'))+spark(300,260,1,t,ST[12]+.3)+spark(980,300,.8,t,ST[12]+.6)}
 else if(t<ST[14]){const op=ph(t,W(13,'açtın'),W(13,'açtın')+.6);g+=`<rect width="1280" height="720" fill="${lc('#000000','#7fb05a',op)}"/>`;if(op>0)g+=forest(t,{});g+=`<rect width="1280" height="720" fill="#000" opacity="${.85*(1-op)}"/>`;g+=panda(640,690,1.3,t,{cub:1,sleep:op<.5,look:Math.sin(t*1.5)});g+=card('2 AYLIK',1060,130,48,t,W(13,'iki aylık'));g+=card('HER ŞEY YEŞİL!',640,110,50,t,W(13,'Her şey'))}
 else{g+=denBg(t);const cx=lerp(200,1000,ph(t,ST[14],E(14)));g+=`<g transform="rotate(${Math.sin(t*12)*3} ${cx} 640)">${pandaSide(cx,660,.7,t,{walk:1})}</g>`;g+=card('3 AYLIK',1060,130,48,t,W(14,'Üç aylık'));g+=card('EMEKLE EMEKLE',640,110,48,t,W(14,'emekleyerek'))}
 return g}
function sWait(t){const a=ST[15];const C=[[a-.3,640,330,.75],[E(15)+.4,560,330,.75]];
 const go=ph(t,a+.3,E(15));let inner=pandaSide(lerp(640,1500,go),470,.8,t,{walk:1});
 inner+=`<g transform="translate(640,${470-120-40})"><circle cx="0" cy="-60" r="40" fill="${PW}" stroke="${K}" stroke-width="5"/><ellipse cx="-14" cy="-62" rx="10" ry="13" fill="${PB}"/><ellipse cx="14" cy="-62" rx="10" ry="13" fill="${PB}"/><circle cx="-30" cy="-92" r="12" fill="${PB}"/><circle cx="30" cy="-92" r="12" fill="${PB}"/></g>`;
 let g=cam(C,t,forest(t,{tree:[640,470,1],inner}));g+=card('ANNE YEMEĞE',640,110,48,t,W(15,'dışarı'));return g}
function sBamboo(t){const a=ST[16];let g='';
 if(t<ST[18]){g+=forest(t,{});g+=panda(560,680,1.5,t,{eat:t>W(16,'Bambu')?1:0,stalk:t>W(16,'Bambu'),chew:t>W(16,'Bambu')});g+=big('BAMBU!',980,240,90,t,W(16,'Bambu'),'#9edb6e');if(t>ST[17])g+=card('SERT • LİFLİ • AZ BESİN',640,110,44,t,ST[17]+.2)}
 else if(t<ST[19]){g+=forest(t,{});g+=panda(460,680,1.3,t,{eat:1,stalk:1,chew:1});g+=clock(980,260,1.4,t,ST[18]+.2);g+=card('12+ SAAT',980,460,52,t,W(18,'on iki'))}
 else{g+=bgFlat('#e8f6dd','#d6efc6',t);const tl=lerp(0,0,1);let st='';for(let i=0;i<8;i++)st+=`<rect x="${-70+i*18}" y="${-20-(i%2)*10}" width="14" height="80" rx="5" fill="#7cc35a" stroke="${K}" stroke-width="3" transform="rotate(${-60+i*4})"/>`;
  let cubs='';for(let i=0;i<12;i++)cubs+=pinkCub(-60+(i%4)*40,30-Math.floor(i/4)*24,.18,t,{});g+=scale2(640,640,1,0,st,cubs);g+=card('10+ KİLO BAMBU',640,110,50,t,W(19,'on kilodan'));g+=card('YÜZLERCE YAVRU KADAR',640,200,38,t,W(19,'yüzlerce'))}
 return g}
function sTummy(t){const a=ST[20];let g=bgFlat('#fff3d6','#ffe9b8',t);
 if(t<ST[22]){g+=panda(480,690,1.5,t,{});g+=`<g opacity="${ph(t,W(20,'Midesi'),W(20,'Midesi')+.5)}"><ellipse cx="480" cy="${690-110*1.5}" rx="70" ry="56" fill="#ffb3c6" stroke="${K}" stroke-width="5"/></g>`;
  if(t>ST[21])for(let i=0;i<6;i++){const q=((t*.6+i/6)%1);g+=`<rect x="${470+Math.sin(i)*20}" y="${lerp(420,700,q)}" width="16" height="30" rx="5" fill="#7cc35a" stroke="${K}" stroke-width="3" transform="rotate(${i*30} ${478} ${lerp(420,700,q)+15})"/>`}
  g+=card('AYI AİLESİ',960,130,46,t,W(20,'ayı ailesindendir'),{until:ST[21]});g+=`<g transform="translate(960,320)" opacity="${ph(t,W(20,'et yiyen'),W(20,'et yiyen')+.5)}"><text text-anchor="middle" font-size="40">ET YİYEN MİDESİ</text></g>`;
  if(t>ST[21])g+=card('SADECE AZI SİNDİRİLİR',960,130,40,t,W(21,'küçük bir'))}
 else{g+=pandaSide(420,620,1.1,t,{});const n=Math.floor(lerp(0,24,ph(t,ST[22],E(22))));for(let i=0;i<n;i++)g+=poop(720+(i%6)*70,620-Math.floor(i/6)*36,.9);g+=card('ONLARCA KEZ!',640,110,52,t,W(22,'onlarca'));g+=big('YEŞİL!',960,250,72,t,W(22,'yeşil yeşil'),'#9edb6e')}
 return g}
function sSnack(t){const a=ST[23];let g=bgFlat('#e8f6dd','#d6efc6',t);g+=panda(640,690,1.4,t,{look:Math.sin(t*1.4)});
 const m=pop(t,W(23,'kemirgen'),.4),e2=pop(t,W(23,'yumurtası'),.4);if(m>0)g+=`<g transform="translate(250,560) scale(${m})">${mouse(0,0,1.2)}</g>`;if(e2>0)g+=`<g transform="translate(1030,600) scale(${e2})">${egg(0,0,1.2,t)}</g>`;
 g+=card('BAZEN…',640,110,50,t,a+.2,{until:W(23,'Ama en')});if(t>W(23,'Ama en'))g+=heart(640,240,1.3,t,W(23,'Ama en'))+card('EN ÇOK BAMBU!',640,110,50,t,W(23,'bambudur'));return g}
function sWalk(t){const a=ST[24];let g='';
 if(t<ST[25]){const C=[[a-.3,500,330,.8],[E(24)+.4,800,330,.8]];const w=(t-a)*90;let inner=pandaSide(500+w,500,.85,t,{walk:1})+pandaSide(260+w,500,.42,t,{walk:1,ph:1.5});g+=cam(C,t,forest(t,{inner}));g+=card('6 AYLIK',1060,130,48,t,W(24,'Altı aylık'));g+=card('PAYTAK PAYTAK',640,110,48,t,W(24,'paytak'))}
 else{g+=forest(t,{});g+=panda(420,680,1.25,t,{eat:1,stalk:1,chew:1});g+=panda(840,690,.8,t,{cub:1,eat:ph(t,W(25,'Sen de'),W(25,'Sen de')+.6),stalk:1,chew:t<W(25,'Ama çok')});if(t>W(25,'Ama çok'))g+=big('SERT!',860,200,80,t,W(25,'Ama çok'),'#ffb3b3')}
 return g}
function sThumb(t){const a=ST[26];let g=bgFlat('#e8f6dd','#d6efc6',t);
 if(t<ST[27]){const z=lerp(1,1.4,ph(t,a,E(26)));g+=`<g transform="translate(640,400) scale(${z})"><ellipse cx="0" cy="0" rx="200" ry="150" fill="${PB}" stroke="${K}" stroke-width="6"/>${[-120,-60,0,60,120].map(x=>`<ellipse cx="${x}" cy="-100" rx="32" ry="28" fill="#3a3f48" stroke="${K}" stroke-width="4"/>`).join('')}<ellipse cx="0" cy="20" rx="110" ry="70" fill="#3a3f48" stroke="${K}" stroke-width="4"/><g opacity="${ph(t,W(26,'gizli'),W(26,'gizli')+.4)}"><ellipse cx="-190" cy="40" rx="44" ry="34" fill="#ffd34d" stroke="${K}" stroke-width="5"/></g></g>`;
  g+=ring(640-190*z,400+40*z,t,W(26,'gizli')+.2,'#ffd34d',90);g+=card('GİZLİ PARMAK',640,110,52,t,W(26,'gizli'));g+=card('BÜYÜMÜŞ BİLEK KEMİĞİ',640,640,40,t,W(26,'Bilek'))}
 else{g+=`<g transform="translate(400,380)"><ellipse cx="0" cy="0" rx="120" ry="90" fill="${PB}" stroke="${K}" stroke-width="5"/><rect x="-14" y="-200" width="28" height="400" rx="8" fill="#7cc35a" stroke="${K}" stroke-width="4"/><ellipse cx="-110" cy="20" rx="30" ry="24" fill="#ffd34d" stroke="${K}" stroke-width="4"/></g>`;g+=`<text x="640" y="400" text-anchor="middle" font-size="80" fill="${K}">=</text>`;if(t>W(27,'Tıpkı'))g+=carrotHand(900,420,1.2);g+=card('SAHTE BAŞPARMAK',640,110,50,t,W(27,'sahte'))}
 return g}
function sEat(t){const a=ST[28];let g=forest(t,{tree:[360,540,.7]});
 const peel=t>ST[29];g+=panda(560,700,1.4,t,{eat:t>W(28,'kıtır')?1:.3,stalk:1,chew:t>W(28,'kıtır')});
 if(peel&&t<ST[30])for(let i=0;i<5;i++){const q=((t*.9+i/5)%1);g+=`<path d="M${700+q*80},${300+q*300} l20,6" stroke="#4f8f35" stroke-width="8" stroke-linecap="round" opacity="${1-q}"/>`}
 if(t>W(29,'Taze'))g+=`<g transform="translate(1000,620) scale(${pop(t,W(29,'Taze'),.4)})"><path d="M0,0 C-20,-40 -10,-100 0,-140 C10,-100 20,-40 0,0Z" fill="#b8e986" stroke="${K}" stroke-width="4"/></g>`+card('TAZE FİLİZ = EN LEZZETLİ',900,110,40,t,W(29,'Taze'));
 if(t>ST[30])g+=big('KIRT! KIRT!',960,220,84,t,W(30,'Kırt'),'#ffd34d');
 g+=card('KITIR KITIR',560,110,48,t,W(28,'kıtır'),{until:ST[29]});return g}
function sClimb(t){const a=ST[31];const C=[[a-.3,640,250,.7],[ST[32],640,40,.85],[ST[33],760,60,.6],[E(33)+.4,760,100,.55]];
 const cl=ph(t,a+.3,W(32,'uzanıyorsun'));let inner='';
 const ty=lerp(420,-260,cl);
 if(t<W(32,'uzanıyorsun'))inner+=`<g transform="translate(600,${ty}) rotate(-90)">${pandaSide(0,0,.5,t,{walk:1})}</g>`;
 inner+=`<path d="M700,-200 C820,-230 940,-220 1040,-250" stroke="#8a5a36" stroke-width="40" stroke-linecap="round" fill="none"/><path d="M700,-200 C820,-230 940,-220 1040,-250" stroke="${K}" stroke-width="4" fill="none"/>`;
 if(t>=W(32,'uzanıyorsun'))inner+=`<g transform="translate(860,-232) rotate(-6)">${pandaSide(0,0,.5,t,{})}</g>`+(t>W(32,'mışıl')?[0,1,2].map(i=>{const q=((t*.6+i/3)%1);return `<text x="${940+q*60}" y="${-300-q*90}" font-size="${36+i*8}" fill="#fff" stroke="${K}" stroke-width="4" paint-order="stroke" opacity="${1-q}">Z</text>`}).join(''):'');
 if(t>ST[33])inner+=leopard(lerp(1500,900,ph(t,W(33,'Leoparlar'),E(33))),470,1,t);
 let g=cam(C,t,forest(t,{inner:`<g>${hollowTree(560,470,1).replace(/<path d="M-60,-120[^>]*>/,'')}</g>`+inner}));
 g+=card('TIRMAN!',640,110,52,t,W(31,'tırmanmayı'),{until:ST[32]});if(t>ST[33])g+=card('AĞAÇTA GÜVENDE',640,110,48,t,W(33,'güvendesin'))+xmark(1000,560,.8,t,W(33,'yakalayamaz'));return g}
function sPlay(t){const a=ST[34];let g='';
 if(t<ST[35]){g+=forest(t,{inner:`<path d="M-2000,560 Q0,530 3000,560 L3000,760 L-2000,760Z" fill="#5aa5c9" stroke="${K}" stroke-width="5"/>`});g+=`<g transform="translate(${lerp(300,900,ph(t,a,E(34)))},${600+Math.sin(t*3)*6})">${pandaSide(0,0,.7,t,{walk:1})}</g><rect x="0" y="600" width="1280" height="120" fill="#5aa5c9" opacity=".65"/>`;g+=card('PANDALAR YÜZER!',640,110,50,t,W(34,'iyi yüzücü'))}
 else if(t<ST[36]){g+=forest(t,{snow:1});const r=(t-ST[35])*240;g+=`<g transform="translate(${lerp(200,1100,ph(t,ST[35],E(35)))},560) rotate(${r})">${panda(0,90,.55,t,{cub:1})}</g>`;g+=card('TAKLA!',640,110,54,t,W(35,'takla'))}
 else{g+=forest(t,{});const k=Math.floor((t-W(36,'Yemek ve'))/0.9);const sl=t>W(36,'Yemek ve')&&k%2===1;g+=panda(640,690,1.4,t,{sleep:sl,eat:sl?0:1,stalk:!sl,chew:!sl});g+=card(sl?'UYU!':'YE!',640,110,58,t,W(36,'Yemek ve'));g+=qmark(980,220,.8,t,ST[36]+.2)}
 return g}
function sYear(t){const a=ST[37];let g='';
 if(t<ST[39]){g+=forest(t,{});g+=panda(470,690,1.3,t,{eat:1,stalk:1,chew:1})+panda(840,690,.95,t,{cub:t<ST[38],eat:1,stalk:1,chew:1,ph:2});g+=card('1 YAŞ',1080,130,48,t,W(37,'Bir yaşına'),{until:ST[38]});if(t<ST[38])g+=`<g transform="translate(1080,300)"><rect x="-24" y="-60" width="48" height="90" rx="14" fill="#fff" stroke="${K}" stroke-width="5"/></g>`+xmark(1080,280,.8,t,W(37,'süt'));else g+=card('2 YAŞINA KADAR ANNENLE',640,110,44,t,ST[38]+.2)+heart(650,260,1.1,t,ST[38]+.4)}
 else{const go=ph(t,W(39,'veda'),E(39)+.3);g+=forest(t,{});g+=pandaSide(lerp(520,1500,go),660,1,t,{walk:go>0})+panda(360,690,1.1,t,{wave:t>W(39,'veda')});g+=card('2 YAŞ',1080,130,48,t,W(39,'İki yaşına'));g+=card('HOŞÇA KAL ANNE',640,110,48,t,W(39,'veda'))}
 return g}
function sAlone(t){const a=ST[40];let g='';
 if(t<ST[42]){g+=bgFlat('#e8f6dd','#d6efc6',t);const r=[[260,320],[640,420],[1010,300]];r.forEach(([x,y],i)=>{g+=`<circle cx="${x}" cy="${y}" r="190" fill="${['#cdeab0','#bfe3a0','#d8f0bf'][i]}" stroke="${K}" stroke-width="4" stroke-dasharray="14 10" opacity="${pop(t,a+.2+i*.3,.4)}"/>`;g+=pandaSide(x,y+70,.45,t,{flip:i%2,ph:i})});
  g+=card('HERKESİN KENDİ ORMANI',640,110,44,t,W(40,'Herkesin'),{until:ST[41]});if(t>ST[41])g+=card('KOKUYLA KONUŞUR!',640,110,48,t,W(41,'koku'))}
 else if(t<ST[43]){g+=forest(t,{tree:[540,560,.6]});g+=`<g transform="translate(640,690) rotate(${Math.sin(t*6)*6})">${panda(0,0,1.2,t,{flip:true,look:-1})}</g>`;for(let i=0;i<4;i++){const q=((t*.7+i/4)%1);g+=`<path d="M${560-q*120},${400-q*60} q20,-20 0,-40 q-20,-20 0,-40" fill="none" stroke="#c99bff" stroke-width="6" opacity="${1-q}"/>`}g+=card('KOKU BIRAK',640,110,48,t,W(42,'kokunu'))}
 else if(t<ST[44]){g+=forest(t,{tree:[740,560,.6]});g+=`<g transform="translate(560,300) rotate(180)">${panda(0,0,1,t,{flip:true})}</g>`;g+=big('AMUDA!',300,200,80,t,W(43,'amuda'),'#ffd34d');g+=card('EN YÜKSEĞE KOKU',640,640,44,t,W(43,'yükseğe'))}
 else{g+=forest(t,{});g+=panda(640,690,1.3,t,{chew:1});const L=[['MEE!',W(44,'meler'),300],['HAV!',W(44,'havlar'),640],['CİK CİK!',W(44,'cıvıldar'),980]];L.forEach(([s2,tm,x])=>g+=big(s2,x,200,70,t,tm,'#fff'))}
 return g}
function sSize(t){const a=ST[45];let g=bgFlat('#e8f6dd','#d6efc6',t)+`<rect y="620" width="1280" height="100" fill="#9ccf73" stroke="${K}" stroke-width="5"/>`;
 if(t<ST[46]){g+=panda(640,620,lerp(.8,1.5,ph(t,a,E(45))),t,{});g+=card('5 YAŞ',1080,130,48,t,W(45,'Beş'))}
 else if(t<ST[47]){const up=t>W(46,'Arka');g+=up?`<g transform="translate(520,620)">${panda(0,0,1.6,t,{wave:1})}</g>`:pandaSide(520,620,1.1,t,{});g+=`<g transform="translate(980,620)">${person(0,0,1.7)}</g>`;if(!up)g+=`<g transform="translate(980,620)"><rect x="-120" y="-190" width="240" height="20" fill="#c9883a" stroke="${K}" stroke-width="4"/><rect x="-110" y="-170" width="16" height="170" fill="#c9883a" stroke="${K}" stroke-width="3"/><rect x="94" y="-170" width="16" height="170" fill="#c9883a" stroke="${K}" stroke-width="3"/></g>`;g+=card(up?'İNSANDAN UZUN!':'BİR MASA BOYU',640,110,48,t,up?W(46,'Arka'):ST[46]+.2)}
 else{g+=scale2(640,620,1,-8,`<g transform="translate(0,60) scale(.35)">${panda(0,0,1,t,{})}</g>`,`<g transform="translate(0,60) scale(.28)">${person(0,0,1)}</g>`);g+=card('100+ KİLO',640,110,54,t,W(47,'yüz kilo'))}
 return g}
function sColor(t){const a=ST[48];let g='';
 if(t<ST[49]){g+=bgFlat('#fff3d6','#ffe9b8',t);g+=panda(640,690,1.4,t,{look:Math.sin(t*2)});g+=qmark(300,240,1,t,a+.2)+qmark(980,240,1,t,a+.5);g+=card('NEDEN SİYAH BEYAZ?',640,110,46,t,a+.2)}
 else if(t<ST[50]){g+=`<rect width="640" height="720" fill="#f4f8fa"/><rect x="640" width="640" height="720" fill="#2f4a2a"/>`;for(let i=0;i<20;i++)g+=`<circle cx="${(i*67)%620}" cy="${(i*91+t*40)%720}" r="4" fill="#fff"/>`;g+=`<g opacity=".9">${panda(640,690,1.4,t,{})}</g>`;g+=card('KARDA BEYAZ',320,110,40,t,W(49,'karlı'))+card('GÖLGEDE SİYAH',960,110,40,t,W(49,'gölgeli'))}
 else{g+=bgFlat('#fff3d6','#ffe9b8',t);g+=panda(640,690,1.5,t,{});g+=ring(640-62*1.5,690-206*1.5-56*1.5,t,W(50,'kulakların'),'#e04f5f',70)+ring(640+62*1.5,690-206*1.5-56*1.5,t,W(50,'kulakların'),'#e04f5f',70);g+=card('BELKİ BİR MESAJ',640,110,46,t,W(50,'mesaj'))}
 return g}
function sAge(t){const a=ST[51];let g=rays('#9edb6e','#8ccf5a',t);g+=panda(640,690,1.4,t,{eat:1,stalk:1,chew:1});const n=Math.floor(lerp(0,20,ph(t,a+.2,E(51))));g+=big(n+' YIL',640,170,110,t,a+.2,'#fff');return g}
function sDanger(t){const a=ST[52];let g='';
 if(t<ST[53]){g+=forest(t,{});const cut=ph(t,W(52,'kesildi'),E(52));g+=`<rect width="${1280*cut}" height="720" fill="#d9c79c" opacity=".92"/>`;for(let i=0;i<10;i++)if(i/10<cut)g+=stump(80+i*125,560+(i%2)*30,1);g+=pandaSide(1080,640,.8,t,{});g+=qmark(1080,330,.8,t,W(52,'azaldı'));g+=card('TEHLİKE!',640,110,54,t,ST[52]+.2,{bg:'#ffb3b3'})}
 else if(t<ST[54]){g+=bgFlat('#e8f6dd','#d6efc6',t);const fl=ph(t,W(53,'çiçek'),W(53,'kurur')+.8);for(let i=0;i<7;i++){const x=180+i*155;g+=bambooStalk(x,640,440,1,t,lc('#7cc35a','#c9b36a',ph(t,W(53,'kurur'),W(53,'kurur')+1)));if(fl>0)g+=`<g transform="translate(${x+30},${640-300}) scale(${fl})"><circle r="16" fill="#fff7c2" stroke="${K}" stroke-width="3"/><circle r="6" fill="#ffd34d"/></g>`}g+=card('ONLARCA YILDA BİR ÇİÇEK',640,110,42,t,W(53,'onlarca'))}
 else{g+=bgFlat('#e8d9b8','#dccb9e',t);g+=`<ellipse cx="220" cy="460" rx="190" ry="140" fill="#c9b36a" stroke="${K}" stroke-width="5"/><ellipse cx="1060" cy="460" rx="190" ry="140" fill="#7cc35a" stroke="${K}" stroke-width="5"/>`;for(let i=0;i<5;i++)g+=stump(460+i*90,560,.8);g+=pandaSide(220,500,.5,t,{});g+=qmark(640,300,1,t,W(54,'Ama ormanlar'));g+=xmark(640,440,.8,t,W(54,'kalmamıştı'))}
 return g}
function sHelp(t){const a=ST[55];let g='';
 if(t<ST[57]){g+=bgFlat('#e8f6dd','#d6efc6',t);g+=`<ellipse cx="240" cy="440" rx="200" ry="140" fill="#7cc35a" stroke="${K}" stroke-width="5"/><ellipse cx="1040" cy="440" rx="200" ry="140" fill="#7cc35a" stroke="${K}" stroke-width="5"/>`;
  const cr=ph(t,W(56,'yeşil yollar'),E(56));if(cr>0)g+=`<path d="M420,440 L${lerp(420,860,cr)},440" stroke="#7cc35a" stroke-width="90" /><path d="M420,395 L${lerp(420,860,cr)},395 M420,485 L${lerp(420,860,cr)},485" stroke="${K}" stroke-width="5"/>`;
  g+=pandaSide(lerp(240,1000,ph(t,W(56,'yeşil yollar')+.6,E(56)+.3)),470,.45,t,{walk:t>W(56,'yeşil yollar')+.6});
  if(t>W(56,'koruma'))g+=`<g transform="translate(240,250) scale(${pop(t,W(56,'koruma'),.4)})"><path d="M0,-50 L44,-30 L40,20 Q20,50 0,60 Q-20,50 -40,20 L-44,-30Z" fill="#3a7bd5" stroke="${K}" stroke-width="5"/><path d="M-14,6 l10,12 l22,-24" stroke="#fff" stroke-width="7" fill="none"/></g>`;
  g+=card('İNSANLAR HAREKETE GEÇTİ!',640,110,44,t,a+.2,{until:ST[56]});if(t>ST[56])g+=card('YEŞİL YOLLAR',640,110,50,t,W(56,'yeşil yollar'))}
 else if(t<ST[58]){g+=forest(t,{});g+=ranger(300,700,1.4,t);const fl=Math.max(0,1-((t-W(57,'kameralarla'))%2)*2);g+=camTrap(760,420,1.1,t>W(57,'kameralarla')?fl:0);g+=pandaSide(1080,640,.7,t,{});g+=card('KORUCULAR • GİZLİ KAMERA',640,110,42,t,ST[57]+.2)}
 else{g+=rays('#9edb6e','#8ccf5a',t);const n=Math.round(lerp(1000,1864,ph(t,ST[58]+.3,W(58,'iki bine')+.5)));g+=big(n.toLocaleString('tr-TR'),640,250,120,t,ST[58]+.3,'#fff');g+=`<g transform="translate(640,420)"><path d="M-160,60 L-60,-20 L20,30 L160,-90" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M160,-90 l-40,6 l26,30Z" fill="#fff"/></g>`;g+=card('SAYILARI ARTIYOR!',640,640,46,t,W(58,'artmaya'))}
 return g}
function sHope(t){const a=ST[59];let g=bgFlat('#fff3d6','#ffe9b8',t);g+=person(380,690,1.5,'#e04f5f')+panda(820,690,1.2,t,{wave:1});g+=heart(600,260,1.6,t,a+.3);g+=card('BİR UMUT HİKAYESİ',640,110,50,t,W(59,'umut'));return g}
const REC=[[sButter,()=>W(1,'tereyağı')+.8,60,'tereyağı'],[sDen,()=>E(8)-.3,60,'nefesiyle'],[sGrow,()=>E(12)-.3,61,'Siyah beyaz'],[sThumb,()=>E(26)-.3,61,'gizli başparmağınla'],[sClimb,()=>W(32,'mışıl')+.8,61,'tırmanmayı']];
function sRecap(t){let g=bgFlat('#e8f6dd','#d6efc6',t);const sc=t<ST[61]-.3?60:61;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const ww=380,hh=ww*9/16,x=(1280-arr.length*410)/2+i*410+15,y=200;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,100,50,t,ST[60]);return g}
function sFinal(t){const a=ST[62];const C=[[a-.3,640,200,.6],[ST[63],640,360,1],[E(63)+1,640,380,1.05]];
 let g=cam(C,t,forest(t,{tree:[420,480,.55],inner:panda(560,520,.9,t,{eat:t>ST[63]?1:0,stalk:t>W(63,'kopartıyorsun'),chew:t>W(63,'kıtır')})}));
 g+=card('SEN BİR DEV PANDASIN!',640,110,48,t,W(63,'Çünkü sen'),{bg:'#ffd34d'});return g}

// ================= kurgu =================
const SH=[[0,sButter],[B(4),sMount,'fade'],[B(6),sDen,'fade'],[B(11),sGrow,'fade'],[B(15),sWait,'fade'],[B(16),sBamboo,'push'],[B(20),sTummy,'push'],[B(23),sSnack,'push'],
 [B(24),sWalk,'fade'],[B(26),sThumb,'iris'],[B(28),sEat,'fade'],[B(31),sClimb,'fade'],[B(34),sPlay,'push'],[B(37),sYear,'fade'],[B(40),sAlone,'push'],[B(45),sSize,'push'],
 [B(48),sColor,'iris'],[B(51),sAge,'zoom'],[B(52),sDanger,'fade'],[B(55),sHelp,'push'],[B(59),sHope,'fade'],[B(60),sRecap,'iris'],[B(62),sFinal,'fade']];
