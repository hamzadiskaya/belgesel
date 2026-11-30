const at=t=>{let i=1;while(i<DUR.length&&t>=ST[i+1]-.3)i++;return i};
function person(x,y,s,c='#5aa5c9',o={}){return `<g transform="translate(${x},${y}) scale(${s})"><circle cy="-210" r="30" fill="#f3c9a0" stroke="${K}" stroke-width="5"/><path d="M-30,-216 Q-26,-246 0,-244 Q28,-246 30,-216 Q14,-232 -30,-216Z" fill="#5a3a22"/><circle cx="-10" cy="-212" r="4" fill="${K}"/><circle cx="10" cy="-212" r="4" fill="${K}"/><path d="M-8,-198 q8,6 16,0" stroke="${K}" stroke-width="3" fill="none"/><rect x="-34" y="-178" width="68" height="110" rx="22" fill="${c}" stroke="${K}" stroke-width="5"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="${K}" stroke-width="18" stroke-linecap="round"/><path d="M-16,-72 L-18,0 M16,-72 L18,0" stroke="#3d4250" stroke-width="11" stroke-linecap="round"/>${o.hat?`<path d="M-44,-232 L44,-232 L30,-252 L-30,-252Z" fill="#8a7a4a" stroke="${K}" stroke-width="4"/>`:''}</g>`}
function seesaw(cx,cy,ang,Lg,Rg){return `<path d="M${cx-60},${cy+90} L${cx},${cy} L${cx+60},${cy+90}Z" fill="#b07a4a" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><g transform="translate(${cx},${cy}) rotate(${ang})"><rect x="-430" y="-14" width="860" height="28" rx="10" fill="#e0a86a" stroke="${K}" stroke-width="5"/><g transform="translate(-300,-14)">${Lg}</g><g transform="translate(300,-14)">${Rg}</g></g>`}
function arrow(x1,y1,x2,y2,col='#fff'){const a=Math.atan2(y2-y1,x2-x1),h=26;const p=`M${x2},${y2} L${(x2-h*Math.cos(a-.5)).toFixed(1)},${(y2-h*Math.sin(a-.5)).toFixed(1)} M${x2},${y2} L${(x2-h*Math.cos(a+.5)).toFixed(1)},${(y2-h*Math.sin(a+.5)).toFixed(1)}`;
 return `<path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x1},${y1} L${x2},${y2} ${p}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
function drop(x,y,s,c){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-90 C30,-40 60,-10 60,30 C60,70 30,90 0,90 C-30,90 -60,70 -60,30 C-60,-10 -30,-40 0,-90Z" fill="${c}" stroke="${K}" stroke-width="6"/><ellipse cx="-24" cy="20" rx="10" ry="22" fill="#fff" opacity=".45"/></g>`}
function bin(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-100 L60,-100 L48,40 L-48,40Z" fill="#5cb85c" stroke="${K}" stroke-width="5"/><rect x="-70" y="-120" width="140" height="22" rx="8" fill="#4a9a4a" stroke="${K}" stroke-width="5"/><path d="M-26,-40 A28,28 0 1 1 26,-40" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M26,-40 l-14,-4 M26,-40 l4,-14" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g>`}
function bars(x,y,vals,p,col){let g=`<rect x="${x-30}" y="${y-260}" width="${vals.length*90+40}" height="300" rx="20" fill="#fffdf6" stroke="${K}" stroke-width="5"/>`;vals.forEach((v,i)=>{const q=cl(p*vals.length-i);if(q<=0)return;g+=`<rect x="${x+i*90}" y="${y-v*220*q}" width="60" height="${v*220*q}" fill="${col}" stroke="${K}" stroke-width="4"/>`});return g}
function waves(x,y,t,a,o={}){if(t<a)return '';let g='';const n=o.n||4,col=o.col||'#fff',sp=o.sp||1;for(let i=0;i<n;i++){const q=((t-a)*.6*sp+i/n)%1,r=40+q*(o.R||260);g+=`<path d="M${x+(o.dir||1)*r*Math.cos(.6)},${y-r*Math.sin(.6)} A${r},${r} 0 0 ${(o.dir||1)>0?1:0} ${x+(o.dir||1)*r*Math.cos(.6)},${y+r*Math.sin(.6)}" fill="none" stroke="${col}" stroke-width="${8*(1-q)+2}" opacity="${(1-q).toFixed(2)}" stroke-linecap="round"/>`}return g}
// ================= goril (Gorilla) =================
const GF='#4b4753',GSK='#73665f',GSV='#d4d7de';
// önden oturan goril. origin: yer hizası ortası. o: baby, male, silver(0-1), beat, hold, eat, armsUp, armsOut, mouth(0-1), closed, flip, rot, op, col, shaggy
function gor(x,y,s,t,o={}){const b=o.baby,f=o.col||GF,dk=lc(f,'#000000',.3),sk=GSK,ph0=o.ph||0;
 const br=Math.sin(t*2+ph0)*3;const hr=b?70:58,hy=b?-200:-245,bx=b?72:100,by=b?-100:-135,bry=b?78:110;
 let g='';
 if(o.silver)g+=`<ellipse cx="0" cy="${by+18}" rx="${bx+14}" ry="${bry-6}" fill="${lc(f,GSV,o.silver)}" stroke="${K}" stroke-width="${SW}"/>`;
 [-1,1].forEach(sg=>{g+=`<ellipse cx="${sg*bx*.55}" cy="-26" rx="${b?34:46}" ry="${b?24:30}" fill="${dk}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="${sg*bx*.7}" cy="-8" rx="${b?24:34}" ry="${b?10:14}" fill="${sk}" stroke="${K}" stroke-width="4"/>`});
 g+=`<ellipse cx="0" cy="${by}" rx="${bx}" ry="${bry+br}" fill="${f}" stroke="${K}" stroke-width="${SW}"/>`;
 if(o.shaggy)for(let i=0;i<14;i++){const a=Math.PI*(.15+i/13*.7)+Math.PI/2*0,xx=Math.cos(a)*bx,yy=by+Math.sin(a)*bry;g+=`<path d="M${xx.toFixed(1)},${yy.toFixed(1)} l${(Math.cos(a)*14).toFixed(1)},${(Math.sin(a)*14+6).toFixed(1)}" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`}
 if(!b)g+=`<path d="M-52,${by-52} Q0,${by-24} 52,${by-52} Q44,${by+12} 0,${by+18} Q-44,${by+12} -52,${by-52}Z" fill="${dk}" opacity=".85"/>`;
 if(o.hold)g+=gor(0,by+bry*.75,.4,t,{baby:1,closed:o.closed,ph:1});
 const sx=bx*.78,sy=by-bry*.5,aw=b?28:40;
 const arm=(sg,hx,hy2,ex,ey)=>`<path d="M${sg*sx},${sy} Q${ex},${ey} ${hx},${hy2}" fill="none" stroke="${K}" stroke-width="${aw+10}" stroke-linecap="round"/><path d="M${sg*sx},${sy} Q${ex},${ey} ${hx},${hy2}" fill="none" stroke="${f}" stroke-width="${aw}" stroke-linecap="round"/><circle cx="${hx}" cy="${hy2}" r="${aw*.55}" fill="${dk}" stroke="${K}" stroke-width="4"/>`;
 [-1,1].forEach(sg=>{
  if(o.beat){const k=Math.sin(t*16+(sg>0?Math.PI:0))>0;g+=arm(sg,sg*(k?20:70),by-bry*.35,sg*(sx+50),by+10)}
  else if(o.hold)g+=arm(sg,sg*24,by+bry*.55,sg*(sx+30),by+bry*.5);
  else if(o.armsUp)g+=arm(sg,sg*bx*.45,hy-hr-50,sg*(sx+40),hy-10);
  else if(o.armsOut)g+=arm(sg,sg*(bx+150),by-bry*.7,sg*(sx+70),by-bry*.55);
  else if(o.eat&&sg>0)g+=arm(sg,hr*.4,hy+hr*.55,sx+60,by+10)+leafy(hr*.4,hy+hr*.4,b?.6:.8,t);
  else g+=arm(sg,sg*(sx+18),-24,sg*(sx+44),by+10)});
 if(o.male)g+=`<path d="M${-hr*.62},${hy-hr*.55} Q0,${hy-hr*1.55} ${hr*.62},${hy-hr*.55}Z" fill="${f}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 g+=`<circle cx="${-hr*.95}" cy="${hy}" r="${hr*.2}" fill="${sk}" stroke="${K}" stroke-width="4"/><circle cx="${hr*.95}" cy="${hy}" r="${hr*.2}" fill="${sk}" stroke="${K}" stroke-width="4"/><circle cx="0" cy="${hy}" r="${hr}" fill="${f}" stroke="${K}" stroke-width="${SW}"/>`;
 g+=`<ellipse cx="0" cy="${hy+hr*.2}" rx="${hr*.72}" ry="${hr*.66}" fill="${sk}" stroke="${K}" stroke-width="4"/>`;
 g+=`<path d="M${-hr*.66},${hy-hr*.16} Q0,${hy-hr*.48} ${hr*.66},${hy-hr*.16}" fill="none" stroke="${dk}" stroke-width="${hr*.22}" stroke-linecap="round"/><path d="M${-hr*.66},${hy-hr*.06} Q0,${hy-hr*.36} ${hr*.66},${hy-hr*.06}" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`;
 const ey=hy+hr*.06;
 if(o.closed)g+=`<path d="M${-hr*.42},${ey} q${hr*.12},${hr*.1} ${hr*.24},0 M${hr*.18},${ey} q${hr*.12},${hr*.1} ${hr*.24},0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 else g+=`<circle cx="${-hr*.3}" cy="${ey}" r="${hr*.14}" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${hr*.3}" cy="${ey}" r="${hr*.14}" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${-hr*.28}" cy="${ey+1}" r="${hr*.085}" fill="#3a2414"/><circle cx="${hr*.32}" cy="${ey+1}" r="${hr*.085}" fill="#3a2414"/>`;
 g+=`<ellipse cx="0" cy="${hy+hr*.3}" rx="${hr*.3}" ry="${hr*.17}" fill="${lc(sk,'#000000',.25)}" stroke="${K}" stroke-width="3"/><circle cx="${-hr*.12}" cy="${hy+hr*.33}" r="${hr*.06}" fill="${K}"/><circle cx="${hr*.12}" cy="${hy+hr*.33}" r="${hr*.06}" fill="${K}"/>`;
 const m=o.mouth||0;if(m>0)g+=`<ellipse cx="0" cy="${hy+hr*.6}" rx="${hr*.24}" ry="${hr*.15*m+2}" fill="#5a2028" stroke="${K}" stroke-width="3"/>`;else g+=`<path d="M${-hr*.22},${hy+hr*.58} q${hr*.22},${hr*.12} ${hr*.44},0" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 return `<g transform="translate(${x},${y}) rotate(${o.rot||0}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
// yandan yürüyen goril (sağa bakar). o: walk, male, silver, back(sırtta yavru), flip, ph, op
function gorS(x,y,s,t,o={}){const f=o.col||GF,dk=lc(f,'#000000',.3),sk=GSK,ph0=o.ph||0;const sw=o.walk?Math.sin(t*5+ph0):0;let g='';
 const limb=(x1,y1,x2,y2,c,w)=>`<path d="M${x1},${y1} L${x2},${y2}" stroke="${K}" stroke-width="${w+10}" stroke-linecap="round"/><path d="M${x1},${y1} L${x2},${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
 const leg=(i)=>{const c=i?dk:f,lx=-95+i*22,d=sw*22*(i?1:-1);return limb(lx,-120,lx+d,-22,c,46)+`<ellipse cx="${lx+d+10}" cy="-12" rx="32" ry="13" fill="${sk}" stroke="${K}" stroke-width="4"/>`};
 const arm=(i)=>{const c=i?dk:f,ax=75+i*24,d=sw*24*(i?-1:1);return limb(ax,-185,ax+d+12,-24,c,44)+`<ellipse cx="${ax+d+16}" cy="-16" rx="22" ry="16" fill="${dk}" stroke="${K}" stroke-width="4"/>`};
 g+=leg(1)+arm(1);
 g+=`<ellipse cx="-5" cy="-155" rx="128" ry="80" fill="${f}" stroke="${K}" stroke-width="${SW}" transform="rotate(-14 -5 -155)"/>`;
 if(o.silver)g+=`<ellipse cx="-50" cy="-188" rx="78" ry="32" fill="${lc(f,GSV,o.silver)}" transform="rotate(-14 -50 -188)"/>`;
 if(o.back){const bb=Math.abs(sw)*-6;g+=`<g transform="translate(0,${bb})">${gor(-35,-205,.34,t,{baby:1,ph:2})}</g>`}
 g+=leg(0)+arm(0);
 const hx=118,hy=-200;
 if(o.male)g+=`<path d="M${hx-40},${hy-20} Q${hx-30},${hy-82} ${hx+20},${hy-36}Z" fill="${f}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
 g+=`<circle cx="${hx-18}" cy="${hy-2}" r="11" fill="${sk}" stroke="${K}" stroke-width="4"/><circle cx="${hx}" cy="${hy}" r="48" fill="${f}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="${hx+20}" cy="${hy+10}" rx="30" ry="30" fill="${sk}" stroke="${K}" stroke-width="4"/>`;
 g+=`<path d="M${hx-4},${hy-14} Q${hx+22},${hy-28} ${hx+48},${hy-12}" fill="none" stroke="${dk}" stroke-width="12" stroke-linecap="round"/><circle cx="${hx+26}" cy="${hy-2}" r="7" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${hx+28}" cy="${hy-2}" r="4" fill="#3a2414"/><ellipse cx="${hx+42}" cy="${hy+14}" rx="10" ry="8" fill="${lc(sk,'#000000',.25)}" stroke="${K}" stroke-width="3"/><path d="M${hx+24},${hy+30} q10,4 20,-2" stroke="${K}" stroke-width="3" fill="none"/>`;
 return `<g transform="translate(${x},${y}) scale(${o.flip?-s:s},${s})"${o.op!=null?` opacity="${o.op}"`:''}>${g}</g>`}
function leafy(x,y,s,t){return `<g transform="translate(${x},${y}) scale(${s}) rotate(${Math.sin(t*3)*8})"><path d="M0,0 L0,-50" stroke="${K}" stroke-width="5"/><ellipse cx="-16" cy="-44" rx="22" ry="10" fill="#6cc04a" stroke="${K}" stroke-width="3" transform="rotate(-30 -16 -44)"/><ellipse cx="16" cy="-56" rx="22" ry="10" fill="#7fd05a" stroke="${K}" stroke-width="3" transform="rotate(30 16 -56)"/></g>`}
function fern(x,y,s,t,c='#3f8a3a'){let g='';for(let i=0;i<6;i++){const a=-160+i*28+Math.sin(t*1.3+x+i)*4;g+=`<ellipse cx="60" cy="0" rx="70" ry="16" fill="${c}" stroke="${K}" stroke-width="4" transform="rotate(${a.toFixed(1)})"/>`}return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function forest(t,o={}){const n=o.night,du=o.dusk;let g=`<rect width="1280" height="720" fill="${n?'#18263a':du?'#ffc89a':'#d4f0d0'}"/>`;
 if(n)g+=moon(1080,110,44)+stars(t,30);else if(du)g+=`<circle cx="1050" cy="300" r="70" fill="#ffe08a" stroke="${K}" stroke-width="4"/>`;
 if(o.mist)g+=`<path d="M0,330 L200,170 L380,300 L600,120 L820,290 L1030,160 L1280,320 V720 H0Z" fill="#9fb8a8" stroke="${K}" stroke-width="4"/>`;
 const tc=n?'#24402e':du?'#5f8a4a':'#7fbf6a',tc2=n?'#1c3426':du?'#4a7a3a':'#5ea84e';
 for(let i=0;i<9;i++){const x=i*160+(i%2)*40;g+=`<rect x="${x-14}" y="230" width="28" height="260" fill="${n?'#2a2a20':'#7a5a3a'}" stroke="${K}" stroke-width="4"/><circle cx="${x}" cy="${210+(i%3)*20}" r="${90+(i%2)*20}" fill="${i%2?tc:tc2}" stroke="${K}" stroke-width="4"/>`}
 if(o.mist)for(let i=0;i<4;i++)g+=`<ellipse cx="${((i*380+t*20)%1700)-200}" cy="${330+i*40}" rx="260" ry="34" fill="#fff" opacity=".55"/>`;
 g+=`<path d="M0,470 Q320,440 640,465 T1280,460 V720 H0Z" fill="${n?'#2f4a32':du?'#6a9a44':'#6cb04e'}" stroke="${K}" stroke-width="5"/>`;
 if(o.fern!==0){g+=fern(60,700,1.1,t,n?'#2a4a2a':'#3f8a3a')+fern(1220,705,1.2,t,n?'#2a4a2a':'#3f8a3a')}
 return g}
function nestB(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-30" rx="170" ry="60" fill="#7a5a30" stroke="${K}" stroke-width="5"/></g>`}
function nestF(x,y,s,p=1){let g=`<path d="M-180,-30 Q0,${60} 180,-30 Q170,30 0,40 Q-170,30 -180,-30Z" fill="#9a7a40" stroke="${K}" stroke-width="5"/>`;
 for(let i=0;i<9;i++){const a=-170+i*42;g+=`<path d="M${a},${-20+Math.abs(i-4)*-4} q20,${-30*p} 44,-10" fill="none" stroke="#5a3e1e" stroke-width="7" stroke-linecap="round"/><ellipse cx="${a+30}" cy="${-30+Math.abs(i-4)*3}" rx="22" ry="10" fill="${i%2?'#5ea84e':'#7fc060'}" stroke="${K}" stroke-width="3" transform="rotate(${i*20-80} ${a+30} ${-30+Math.abs(i-4)*3})"/>`}
 return `<g transform="translate(${x},${y}) scale(${s*Math.max(.01,p)})">${g}</g>`}
function note(x,y,s,c='#fff'){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M10,0 V-60 L40,-70 V-14" fill="none" stroke="${K}" stroke-width="7"/><ellipse cx="0" cy="0" rx="14" ry="10" fill="${c}" stroke="${K}" stroke-width="4"/><ellipse cx="30" cy="-12" rx="14" ry="10" fill="${c}" stroke="${K}" stroke-width="4"/></g>`}
function zzz(x,y,t){let g='';for(let i=0;i<3;i++){const q=((t*.5+i/3)%1);g+=`<text x="${x+q*80}" y="${y-q*120}" font-size="${40+q*20}" fill="#fff" stroke="${K}" stroke-width="2" opacity="${(1-q).toFixed(2)}">z</text>`}return g}
function germ(x,y,s,t,ph){const b=Math.sin(t*3+ph)*8;let sp='';for(let i=0;i<8;i++){const a=i*Math.PI/4;sp+=`<path d="M${Math.cos(a)*40},${Math.sin(a)*40} L${Math.cos(a)*58},${Math.sin(a)*58}" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`}
 return `<g transform="translate(${x},${y+b}) scale(${s}) rotate(${t*20+ph*30})">${sp}<circle r="42" fill="#9fd05a" stroke="${K}" stroke-width="5"/><circle cx="-14" cy="-8" r="6" fill="${K}"/><circle cx="14" cy="-8" r="6" fill="${K}"/><path d="M-14,14 q14,-10 28,0" stroke="${K}" stroke-width="4" fill="none"/></g>`}
function stump(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-40" y="-60" width="80" height="60" fill="#8a6238" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="-60" rx="40" ry="14" fill="#e0b880" stroke="${K}" stroke-width="5"/><ellipse cx="0" cy="-60" rx="20" ry="6" fill="none" stroke="#a07a48" stroke-width="3"/></g>`}
function phone(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-60" y="-110" width="120" height="220" rx="20" fill="#333a44" stroke="${K}" stroke-width="6"/><rect x="-48" y="-90" width="96" height="160" rx="6" fill="#7fc8ff"/><circle cx="0" cy="88" r="9" fill="#666"/></g>`}
function gHand(x,y,s){let g=`<rect x="-90" y="-40" width="180" height="170" rx="50" fill="${GSK}" stroke="${K}" stroke-width="6"/>`;
 [-66,-22,22,66].forEach((fx,i)=>{const h=i==1||i==2?150:125;g+=`<rect x="${fx-20}" y="${-40-h}" width="40" height="${h+30}" rx="20" fill="${GSK}" stroke="${K}" stroke-width="6"/>`;for(let k=0;k<3;k++)g+=`<ellipse cx="${fx}" cy="${-40-h+26}" rx="${6+k*5}" ry="${5+k*5}" fill="none" stroke="#4a3e38" stroke-width="2.5"/>`});
 g+=`<rect x="70" y="-10" width="40" height="110" rx="20" fill="${GSK}" stroke="${K}" stroke-width="6" transform="rotate(-35 90 40)"/><rect x="-90" y="60" width="180" height="120" fill="${GF}" stroke="${K}" stroke-width="6"/>`;
 return `<g transform="translate(${x},${y}) scale(${s})">${g}</g>`}
function basket(x,y,s,p=1){let g=`<g transform="translate(${x},${y}) scale(${s})">`;for(let i=0;i<10;i++)if(i/10<p)g+=leafy(-80+(i%5)*40,-110+Math.floor(i/5)*-30,1.1,i);
 g+=`<path d="M-120,-110 L120,-110 L95,0 L-95,0Z" fill="#c98a4a" stroke="${K}" stroke-width="6"/><path d="M-110,-75 H110 M-102,-40 H102" stroke="#8a5a2a" stroke-width="5"/></g>`;return g}
function LBL(t){const L=[[2,'GİRİŞ'],[7,'SEVİYE 1'],[13,'SEVİYE 2'],[18,'SEVİYE 3'],[23,'SEVİYE 4'],[27,'SEVİYE 5'],[31,'SEVİYE 6'],[33,'SEVİYE 7'],[37,'SEVİYE 8'],[40,'SEVİYE 9'],[44,'SEVİYE 10'],[50,'SEVİYE 11']];for(const [n,l] of L)if(t<B(n))return l;return 'FİNAL'}
const YL='#ffd34d',RD='#ffb3b3',GR='#bff0d8';
// ================= sahneler =================
function sIntro(t){let g=forest(t);g+=gor(640,650,1.25,t,{male:1,silver:1});g+=big('GORİL',640,150,100,t,W(1,'goril'),YL);return g}
function sBaby(t){const n=at(t);let g='';
 if(n<=2){g+=forest(t);g+=gor(640,640,1.3,t,{baby:1});g+=card('YENİ DOĞDUN!',640,110,46,t,ST[2]+.1,{until:W(2,'iki kilo')});if(t>W(2,'iki kilo'))g+=card('SADECE 2 KİLO KADAR',640,110,46,t,W(2,'iki kilo'),{bg:YL})}
 else if(n<=4){g+=forest(t);g+=gor(640,670,1.2,t,{hold:1,closed:n===4});if(n===4)g+=heart(860,300,1.3,t,W(4,'kucağında'));g+=n===3?card('SIMSIKI TUTUN!',640,110,46,t,W(3,'sımsıkı')):card('HİÇ YANINDAN AYIRMAZ',640,110,44,t,W(4,'ayırmıyor'))}
 else if(n===5){g+=bgFlat('#fff3dc','#ffe9c4',t);g+=gHand(640,560,1.4);g+=card('PARMAK İZLERİ',640,110,46,t,W(5,'parmak izleri'),{bg:YL})}
 else{g+=bgFlat('#e8f7ff','#d6efff',t);g+=gor(640,880,2.4,t,{baby:1});const nx=640,ny=450,p=pop(t,W(6,'burnuna'));
  if(p>0){for(let i=0;i<3;i++)g+=`<path d="M${nx-50+i*6},${ny-34-i*10} q50,-14 100,0" fill="none" stroke="#3a2e2a" stroke-width="4"/>`;g+=`<g transform="translate(${nx},${ny-20}) scale(${p})"><circle r="120" fill="#fff" fill-opacity=".15" stroke="${K}" stroke-width="14"/><circle r="120" fill="none" stroke="#ffd34d" stroke-width="6"/><path d="M85,85 L170,170" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M85,85 L170,170" stroke="#a0582a" stroke-width="14" stroke-linecap="round"/></g>`}
  g+=card('BURUNDAN TANINIR',640,110,46,t,W(6,'burunlarından'),{bg:YL})}
 return g}
function sRide(t){const n=at(t);let g='';
 if(n<=8){g+=forest(t);g+=gorS(lerp(320,760,ph(t,ST[7],E(8))),620,1.1,t,{walk:1,back:1});g+=n===7?card('4 AYLIK: SIRTA BİN!',640,110,46,t,ST[7]+.1,{bg:YL}):card('YUKARIDAN SEYRET',640,110,46,t,W(8,'seyrediyorsun'))}
 else{const C=[[ST[9],640,360,1],[ST[9]+1.4,720,520,2.2],[E(9),720,520,2.2]];g+=cam(C,t,forest(t,{fern:0})+gorS(640,620,1,t,{}));g+=card('BOĞUM YÜRÜYÜŞÜ',640,110,46,t,W(9,'boğum yürüyüşü'),{bg:YL})}
 return g}
function sFood1(t){const n=at(t);let g=forest(t);
 if(n===10){g+=gor(640,650,1.15,t,{baby:1,eat:1});g+=card('6 AYLIK: İLK YAPRAKLAR',640,110,44,t,ST[10]+.1,{until:W(10,'Mmm')});g+=big('MMM!',920,300,80,t,W(10,'Mmm'),YL)}
 else if(n===11){g+=gor(640,670,1.15,t,{hold:1,closed:1});g+=drop(900,300,.55,'#fff');g+=card('HÂLÂ SÜT DE İÇİYORSUN',640,110,44,t,W(11,'sütünü'),{until:W(11,'üç dört')});if(t>W(11,'üç dört'))g+=card('3-4 YAŞINA KADAR SÜT',640,110,44,t,W(11,'üç dört'))}
 else{const p=ph(t,ST[12],E(12));for(let i=0;i<6;i++)if(i/6<p)g+=`<ellipse cx="${400+i*60}" cy="${660+(i%2)*14}" rx="14" ry="8" fill="#3a5a2a" opacity=".5"/>`;g+=gor(lerp(400,780,p),640,1,t,{baby:1,rot:Math.sin(t*6)*7});g+=card('9 AYLIK: İLK ADIMLAR!',640,110,46,t,ST[12]+.1,{bg:YL})}
 return g}
function sGroup(t){const n=at(t);let g=forest(t);
 if(n<=14){g+=gor(230,650,.6,t,{})+gor(480,660,.5,t,{flip:1,ph:1})+gor(380,690,.32,t,{baby:1,ph:2})+gor(920,640,.9,t,{male:1,silver:1})+gor(640,690,.3,t,{baby:1,ph:3});
  if(n===13)g+=card('GRUP = GORİL AİLESİ',640,110,46,t,W(13,'grup'),{bg:YL});
  else g+=card('ANNELER',230,380,34,t,W(14,'anneler'))+card('KARDEŞLER',510,470,34,t,W(14,'kardeşler'))+card('GÜMÜŞ SIRTLI',920,290,36,t,W(14,'patron'),{bg:YL})}
 else if(n===15){g+=gorS(600,630,1.3,t,{male:1,silver:1});for(let i=0;i<4;i++)g+=spark(450+i*70,370-(i%2)*30,.9,t,W(15,'Sırtındaki')+i*.12);g+=card('EN BÜYÜK VE EN GÜÇLÜ',640,110,44,t,W(15,'en büyük'),{until:W(15,'Sırtındaki')});if(t>W(15,'Sırtındaki'))g+=card('GÜMÜŞ GİBİ TÜYLER',640,110,46,t,W(15,'Sırtındaki'),{bg:YL})}
 else if(n===16){const p=ph(t,ST[16],E(16));g+=gorS(lerp(560,900,p),620,.85,t,{male:1,silver:1,walk:1})+gorS(lerp(220,560,p),650,.55,t,{walk:1,ph:1,back:1})+gorS(lerp(-60,280,p),660,.5,t,{walk:1,ph:2});g+=card('HERKESİ KORUR',640,110,46,t,W(16,'Herkesi'),{until:W(16,'karar')});if(t>W(16,'karar'))g+=card('KARARI O VERİR',640,110,46,t,W(16,'karar'),{bg:YL})}
 else{g+=gorS(640,640,1.2,t,{male:1,silver:1,back:1});g+=heart(900,300,1.3,t,W(17,'tırmanmana'));g+=card('ÇOK SABIRLI BİR BABA',640,110,44,t,W(17,'sabırlı'))}
 return g}
function sFood(t){const n=at(t);let g='';
 if(n===18){g+=bgFlat('#f2ffe8','#e2f6d4',t);const I=[['yapraklar','YAPRAK'],['saplar','SAP'],['kökler','KÖK'],['meyveler','MEYVE']];
  I.forEach(([w,l],i)=>{const a=W(18,w),p=pop(t,a);if(p<=0)return;const x=250+i*260,y=400;let ic='';
   if(i===0)ic=`<ellipse rx="70" ry="34" fill="#6cc04a" stroke="${K}" stroke-width="5" transform="rotate(-25)"/><path d="M-60,26 L60,-26" stroke="#3a7a2a" stroke-width="5"/>`;
   else if(i===1)ic=`<rect x="-18" y="-100" width="36" height="200" rx="14" fill="#a8d86a" stroke="${K}" stroke-width="5"/><path d="M-6,-80 V80" stroke="#7aa84a" stroke-width="4"/>`;
   else if(i===2)ic=`<path d="M-40,-60 Q0,-80 40,-60 L8,90 Q0,100 -8,90Z" fill="#c98a4a" stroke="${K}" stroke-width="5"/><path d="M-20,-20 h20 M-10,20 h16" stroke="#8a5a2a" stroke-width="4"/>`;
   else ic=`<circle r="56" fill="#e04f5f" stroke="${K}" stroke-width="5"/><path d="M0,-56 q10,-30 30,-34" stroke="${K}" stroke-width="5" fill="none"/><ellipse cx="-20" cy="-20" rx="12" ry="18" fill="#fff" opacity=".4"/>`;
   g+=`<g transform="translate(${x},${y}) scale(${p})">${ic}</g>`+card(l,x,580,34,t,a)});
  g+=card('BİTKİ MENÜSÜ',640,110,48,t,ST[18]+.2,{bg:YL})}
 else if(n===19){g+=forest(t);g+=gor(420,650,1,t,{eat:1});g+=`<path d="M640,600 L1100,420" stroke="#7a5a3a" stroke-width="18" stroke-linecap="round"/>`;for(let i=0;i<10;i++){const q=((t*.15+i/10)%1);g+=`<ellipse cx="${lerp(1100,660,q)}" cy="${lerp(410,590,q)}" rx="12" ry="7" fill="${K}"/><circle cx="${lerp(1100,660,q)-12}" cy="${lerp(410,590,q)}" r="6" fill="${K}"/>`}g+=card('KARINCA ATIŞTIRMALIĞI!',640,110,44,t,W(19,'karınca'),{bg:YL})}
 else if(n===20){g+=forest(t);g+=gor(440,660,1.15,t,{male:1,silver:1,eat:1});g+=basket(920,640,1.3,ph(t,ST[20],W(20,'sepet')));g+=card('GÜNDE 20 KİLOYA YAKIN',640,110,44,t,W(20,'yirmi'),{bg:YL})}
 else if(n===21){g+=bgFlat('#e8f7ff','#d6efff',t);g+=leafy(380,520,3.2,t);for(let i=0;i<3;i++){const q=((t*.6+i/3)%1);g+=drop(lerp(420,700,q),lerp(300,470,q),.22,'#7fc8ff')}g+=gor(900,670,1,t,{eat:1});g+=card('SUYU YEMEKTEN ALIR',640,110,46,t,W(21,'suyun'),{bg:YL})}
 else{g+=forest(t);g+=gor(560,660,1.15,t,{eat:1,closed:1,mouth:.4+.3*Math.abs(Math.sin(t*4))});for(let i=0;i<4;i++){const q=((t*.4+i/4)%1);g+=`<g opacity="${(1-q).toFixed(2)}">${note(760+q*200+Math.sin(t*2+i)*20,420-q*220,.9,i%2?'#ffd34d':'#fff')}</g>`}g+=card('MIRIL MIRIL ŞARKI',640,110,46,t,W(22,'mırıl'),{bg:YL})}
 return g}
function sNest(t){const n=at(t);let g='';
 if(n===23){g+=forest(t,{dusk:1});g+=gor(420,650,1,t,{});g+=nestB(860,640,1)+nestF(860,640,1,ph(t,ST[23]+.5,E(23)));g+=card('YUVA ZAMANI',640,110,48,t,W(23,'yuva'),{bg:YL})}
 else if(n===24){g+=forest(t,{dusk:1});const p=.3+.7*ph(t,ST[24],W(24,'sabah'));g+=nestB(640,640,1.3)+nestF(640,640,1.3,p);g+=card('HER AKŞAM YEPYENİ YUVA',640,110,44,t,W(24,'yepyeni'),{bg:YL})}
 else if(n===25){g+=forest(t,{night:1});g+=nestB(640,660,1.6)+gor(640,660,.85,t,{hold:1,closed:1})+nestF(640,660,1.6);g+=zzz(860,420,t);g+=card('ANNENE SARILIP UYU',640,110,46,t,W(25,'sarılarak'))}
 else{g+=forest(t,{night:1,fern:0});g+=`<path d="M220,720 L240,260" stroke="${K}" stroke-width="44"/><path d="M220,720 L240,260" stroke="#5a4428" stroke-width="32"/><path d="M230,380 L460,340" stroke="${K}" stroke-width="26" stroke-linecap="round"/><path d="M230,380 L460,340" stroke="#5a4428" stroke-width="16" stroke-linecap="round"/><circle cx="260" cy="230" r="140" fill="#24402e" stroke="${K}" stroke-width="5"/>`;
  g+=nestB(370,355,.55)+gor(370,350,.32,t,{closed:1})+nestF(370,355,.55);g+=nestB(900,650,1.3)+gor(900,650,.75,t,{male:1,silver:1,closed:1})+nestF(900,650,1.3);g+=zzz(1060,420,t);
  g+=card('AĞAÇTA',340,170,40,t,W(26,'ağaçlarda'))+card('YERDE',900,170,40,t,W(26,'yerde uyur'),{bg:YL})}
 return g}
function sPlay(t){const n=at(t);let g=forest(t);
 if(n===27){const j=Math.abs(Math.sin(t*3));g+=gor(480,640-j*60,.85,t,{baby:1,armsUp:1})+gor(800,640-(1-j)*60,.85,t,{baby:1,armsUp:1,flip:1,ph:1});g+=card('2 YAŞINDA: OYUN ZAMANI!',640,110,44,t,ST[27]+.1,{bg:YL})}
 else if(n===28){g+=`<path d="M0,250 L1280,230" stroke="${K}" stroke-width="30" stroke-linecap="round"/><path d="M0,250 L1280,230" stroke="#7a5a3a" stroke-width="20" stroke-linecap="round"/>`;const sw=Math.sin(t*2.4)*18;g+=`<g transform="rotate(${sw.toFixed(1)} 360 244)">${gor(360,244+390*.7,.7,t,{baby:1,armsUp:1,mouth:.6})}</g>`;
  const q=(t*.25)%1;g+=gor(lerp(600,1400,q),660,.6,t,{baby:1,rot:Math.sin(t*10)*8})+gor(lerp(420,1220,q),660,.6,t,{baby:1,ph:2,rot:Math.sin(t*10+1)*8,mouth:.6});g+=card('GÜREŞ, KOVALAMACA, TIRMANMA',640,110,36,t,W(28,'güreşiyor'))}
 else if(n===29){g+=gor(520,660,1.05,t,{baby:1,closed:1,mouth:.7+.3*Math.sin(t*12),rot:Math.sin(t*10)*6});g+=gor(980,670,.9,t,{flip:1});g+=big('HA HA!',800,320,72,t,W(29,'gülüyorsun'),YL);g+=card('GORİLLER DE GÜLER!',640,110,46,t,W(29,'Evet'),{bg:YL})}
 else{const w=Math.sin(t*4)*10;g+=gor(560,660,.8,t,{baby:1,rot:w,armsOut:1})+gor(740,660,.8,t,{baby:1,rot:-w,flip:1,armsOut:1,ph:2});g+=card('OYUN BİR OKULDUR',640,110,46,t,W(30,'okul'),{bg:GR})}
 return g}
function sSmart(t){const n=at(t);let g='';
 if(n===31){g+=forest(t,{fern:0});g+=`<ellipse cx="960" cy="640" rx="300" ry="70" fill="#5fb7e8" stroke="${K}" stroke-width="5"/><ellipse cx="960" cy="630" rx="220" ry="40" fill="#8fd0f4" opacity=".6"/>`;g+=ring(1010,650,t,W(31,'sopayla'),'#fff',80);
  const p=ph(t,W(31,'sopayla')-.6,W(31,'sopayla'));g+=gorS(520,640,1,t,{});g+=`<path d="M640,${lerp(480,450,p)} L${lerp(800,1010,p)},${lerp(520,660,p)}" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M640,${lerp(480,450,p)} L${lerp(800,1010,p)},${lerp(520,660,p)}" stroke="#b08a50" stroke-width="9" stroke-linecap="round"/>`;
  g+=card('ÇOK ZEKİ!',640,110,48,t,W(31,'zekidir'),{until:W(31,'sopayla')});if(t>W(31,'sopayla'))g+=card('SOPAYLA DERİNLİK YOKLAR',640,110,42,t,W(31,'sopayla'),{bg:YL})}
 else{g+=bgFlat('#fff3dc','#ffe9c4',t);g+=gor(420,660,1,t,{});g+=person(870,660,1.4,'#5aa5c9');g+=big('%98',645,360,110,t,W(32,'yüzde'),YL);g+=card('ÇOK BENZERİZ!',640,110,48,t,W(32,'benzer'),{bg:YL})}
 return g}
function sBeat(t){const n=at(t);let g=forest(t);
 if(n===33){const b=t>W(33,'ellerinle');g+=gor(640,650,1.05,t,{baby:1,beat:b});if(b)g+=ring(640,450,t,W(33,'ellerinle'),'#fff',50);g+=card('3 YAŞINDA: GÖĞSÜNE VUR!',640,110,44,t,ST[33]+.1,{until:W(33,'minicik')});if(t>W(33,'minicik'))g+=card('SES HÂLÂ MİNİCİK',640,110,46,t,W(33,'minicik'))}
 else if(n===34){g+=gor(400,670,1.2,t,{male:1,silver:1,beat:1});g+=waves(560,430,t,ST[34]+.2,{R:640});g+=card('ÇOK UZAKTAN DUYULUR!',640,110,46,t,W(34,'uzaklardan'),{bg:YL})}
 else if(n===35){g+=gor(380,670,1.15,t,{male:1,silver:1,beat:1});g+=card('BU BİR MESAJ',640,110,46,t,W(35,'mesaj'));g+=card('BEN BURADAYIM!',900,330,40,t,W(35,'Ben buradayım'),{bg:YL})+card('ÇOK GÜÇLÜYÜM!',900,430,40,t,W(35,'güçlüyüm'),{bg:YL})}
 else{g+=gor(640,660,1.15,t,{male:1,silver:1,closed:1});g+=heart(880,300,1.3,t,W(36,'sakin'));g+=card('SAKİN VE UTANGAÇ',640,110,46,t,W(36,'sakin'),{bg:GR})}
 return g}
function sGrow(t){const n=at(t);let g=forest(t);
 if(n===37){g+=gor(640,660,.85,t,{eat:1});g+=card('4 YAŞ: SÜTTEN KESİLDİN',640,110,44,t,ST[37]+.1,{until:W(37,'yemeğini')});if(t>W(37,'yemeğini'))g+=card('YEMEĞİNİ KENDİN BUL',640,110,46,t,W(37,'yemeğini'),{bg:YL})}
 else{g+=gor(560,670,1.1,t,{hold:1,closed:n===38});g+=gor(960,670,.62,t,{flip:1});if(n===39){g+=heart(820,330,1,t,W(39,'merakla'));}
  g+=n===38?(card('YENİ BİR KARDEŞ!',640,110,46,t,W(38,'yeni bir yavru'),{until:W(38,'dört yılda')})+(t>W(38,'dört yılda')?card('DÖRT YILDA BİR YAVRU',640,110,44,t,W(38,'dört yılda')):'')):card('ARTIK AĞABEY YA DA ABLASIN!',640,110,40,t,W(39,'ağabey'),{bg:YL})}
 return g}
function sAdult(t){const n=at(t);let g=forest(t);
 if(n===40){const p=ph(t,W(40,'dişiysen'),E(40));g+=gor(1040,660,.45,t,{})+gor(1170,660,.4,t,{flip:1,ph:1})+gor(1110,690,.25,t,{baby:1});g+=gorS(lerp(300,780,p),640,.85,t,{walk:p>0&&p<1});g+=card('8 YAŞINDA: BÜYÜDÜN',640,110,46,t,ST[40]+.1,{until:W(40,'dişiysen')});if(t>W(40,'dişiysen'))g+=card('YENİ BİR GRUBA KATIL',640,110,44,t,W(40,'dişiysen'),{bg:YL})}
 else if(n===41){g+=gorS(640,630,1.15,t,{male:1});g+=card('SİYAH SIRTLI',640,110,48,t,W(41,'siyah'),{bg:YL})}
 else if(n===42){const s2=ph(t,ST[42]+.6,E(42));g+=gorS(640,630,1.2,t,{male:1,silver:s2});for(let i=0;i<4;i++)g+=spark(500+i*70,370-(i%2)*30,.9,t,ST[42]+1+i*.3);g+=card('12 YAŞ CİVARI: GÜMÜŞ SIRT',640,110,42,t,ST[42]+.1,{bg:YL})}
 else{const p=ph(t,W(43,'Bazı'),E(43));g+=gorS(lerp(560,1020,p),630,1,t,{male:1,silver:1,walk:p>0&&p<1});g+=card('ARTIK GÜMÜŞ SIRTLISIN!',640,110,44,t,ST[43]+.1,{until:W(43,'Bazı'),bg:YL});if(t>W(43,'Bazı'))g+=card('SONRA KENDİ AİLENİ KUR',640,110,44,t,W(43,'Bazı'))}
 return g}
function sBig(t){const n=at(t);let g='';
 if(n===44){g+=bgFlat('#fff3dc','#ffe9c4',t);const a=W(44,'neredeyse');g+=seesaw(640,520,-3*ph(t,a-.4,a+.4),person(-50,0,.7,'#5aa5c9')+person(50,0,.7,'#5f7d3a'),gor(0,0,.48,t,{male:1,silver:1}));g+=card('200 KİLOYA KADAR',640,110,46,t,W(44,'iki yüz'),{until:a,bg:YL});if(t>a)g+=card('NEREDEYSE İKİ İNSAN!',640,110,46,t,a,{bg:YL})}
 else if(n===45){g+=forest(t);g+=gor(640,690,1,t,{male:1,silver:1,armsOut:1});g+=ruler(370,910,300,t,W(45,'iki yana'),'');g+=card('UPUZUN KOLLAR',640,110,46,t,W(45,'Kolların'),{bg:YL})}
 else if(n===46){g+=forest(t);g+=gor(640,670,1.15,t,{male:1,silver:1})+gor(400,680,.4,t,{baby:1})+gor(880,680,.4,t,{baby:1,ph:2});g+=heart(400,380,1,t,W(46,'korumak'))+heart(880,380,1,t,W(46,'korumak')+.2);g+=card('GÜCÜ AİLESİ İÇİN',640,110,46,t,W(46,'korumak'),{bg:GR})}
 else if(n===47){g+=bgFlat('#e8f7ff','#d6efff',t);g+=`<path d="M470,170 L640,160 L760,230 L900,300 L860,400 L800,470 L760,600 L680,680 L620,640 L590,520 L560,440 L440,410 L370,330 L390,240Z" fill="#e8c26a" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M560,425 L840,425" stroke="#5aa5c9" stroke-width="4" stroke-dasharray="12 10"/>`;
  const pw=pop(t,W(47,'batı')),pe=pop(t,W(47,'doğu'));if(pe>0)g+=`<circle cx="720" cy="420" r="${36*pe}" fill="#5cb85c" stroke="${K}" stroke-width="5"/>`;if(pw>0)g+=`<circle cx="590" cy="440" r="${36*pw}" fill="#3a7bd5" stroke="${K}" stroke-width="5"/>`;
  g+=card('DOĞU GORİLİ',1010,360,36,t,W(47,'doğu'),{bg:'#d4f5d4'})+card('BATI GORİLİ',270,520,36,t,W(47,'batı'),{bg:'#d4e6ff'});g+=card('İKİ TÜR GORİL',640,90,46,t,ST[47]+.2,{bg:YL})}
 else if(n===48){g+=forest(t,{mist:1});g+=gor(640,660,1.15,t,{male:1,silver:1,col:'#3c3844',shaggy:1});g+=card('DAĞ GORİLİ: KALIN TÜYLER',640,110,42,t,W(48,'Dağ'),{bg:YL})}
 else{g+=forest(t);g+=gor(640,660,1.15,t,{male:1,silver:1});g+=card('35-40 YIL YAŞAR',640,110,48,t,W(49,'otuz beş'),{bg:YL})}
 return g}
const REC=[[sBaby,()=>E(3)-.3,50,'minik'],[sRide,()=>E(8)-.3,50,'sırtında'],[sPlay,()=>E(28)-.3,50,'oynayarak'],[sNest,()=>E(25)-.3,51,'yuva'],[sFood,()=>E(20)-.3,51,'bitkilerle'],[sBeat,()=>E(34)-.3,51,'göğsüne']];
function sRecap(t){let g=bgFlat('#eaf7e0','#d8efc8',t);const sc=t<ST[51]-.3?50:51;
 REC.filter(r=>r[2]===sc).forEach((r,i,arr)=>{const d=W(r[2],r[3]);const p=pop(t,d,.5);if(p<=0)return;const n=arr.length,gap=410,ww=gap-30,hh=ww*9/16,x=(1280-n*gap)/2+i*gap+15,y=250;
  g+=`<g transform="translate(${x+ww/2},${y+hh/2}) scale(${p}) rotate(${i%2?2:-2}) translate(${-ww/2},${-hh/2})"><rect x="-8" y="-8" width="${ww+16}" height="${hh+16}" rx="16" fill="#fffdf6" stroke="${K}" stroke-width="5"/><svg width="${ww}" height="${hh}" viewBox="0 0 1280 720">${r[0](r[1]())}</svg></g>`});
 g+=card('HADİ TOPARLAYALIM!',640,110,50,t,ST[50],{bg:YL});g+=gor(640,710,.4,t,{male:1,silver:1});return g}
function sDanger(t){const n=at(t);let g='';
 if(n===52){g+=forest(t);g+=`<rect width="1280" height="720" fill="#604a3a" opacity=".25"/>`;g+=gor(640,660,1.1,t,{closed:1});g+=card('GORİLLER TEHLİKEDE',640,110,46,t,W(52,'tehlike'),{bg:RD})}
 else if(n===53){g+=forest(t,{fern:0});const p=ph(t,ST[53],W(53,'yasa'));g+=`<rect y="440" width="${1280*p}" height="280" fill="#c9a86a" opacity=".85"/>`;for(let i=0;i<6;i++)if(i/6<p)g+=stump(120+i*210,650-(i%2)*30,1);g+=gor(640,680,.7,t,{closed:1});
  g+=card('ORMANLAR KESİLİYOR',640,110,46,t,W(53,'kesiliyor'),{bg:RD,until:W(53,'yasa')});if(t>W(53,'yasa')){g+=card('YASA DIŞI AV',640,110,48,t,W(53,'yasa'),{bg:RD});g+=xmark(900,400,1.4,t,W(53,'yasa'))}}
 else if(n===54){g+=bgFlat('#f4ffe8','#e4f4d4',t);for(let i=0;i<5;i++)g+=germ(220+(i%3)*170,300+(i%2)*200,.9,t,i);g+=gor(920,670,1,t,{closed:1});g+=card('HASTALIKLAR DA TEHLİKE',640,110,44,t,W(54,'hastalıklar'),{bg:RD})}
 else if(n===55){g+=forest(t);g+=person(240,680,1.2,'#5f7d3a',{hat:1});g+=bars(480,640,[.3,.4,.55,.75,1],ph(t,W(55,'Korucular'),E(55)),'#7a7480');g+=gor(1090,680,.6,t,{male:1,silver:1});g+=card('İYİ HABER!',640,110,48,t,ST[55]+.1,{until:W(55,'sayısı'),bg:GR});if(t>W(55,'sayısı'))g+=card('SAYILARI ARTIYOR!',640,110,46,t,W(55,'sayısı'),{bg:GR})}
 else if(n===56){g+=bgFlat('#e8fff0','#d4f5e0',t);g+=phone(380,420,1.2);g+=arrow(500,420,760,420);g+=bin(900,560,1.4);g+=card('ESKİ TELEFONU GERİ DÖNÜŞTÜR',640,110,38,t,W(56,'geri dönüşüme'),{bg:GR})}
 else{g+=rays('#ffe9a8','#fff3c8',t);g+=gor(640,670,1,t,{male:1,silver:1});g+=heart(360,280,1.2,t,W(57,'öğrendiklerini'))+heart(920,280,1.2,t,W(57,'anlat'));g+=card('ÖĞREN VE ANLAT!',640,110,46,t,W(57,'anlat'),{bg:YL})}
 return g}
function sFinal(t){const C=[[ST[58],640,380,1],[TOT,640,360,1.1]];const bt=t>W(58,'Çünkü');let g=cam(C,t,`<rect x="-600" y="-600" width="2480" height="1920" fill="#d4f0d0"/>`+forest(t)+gor(640,660,1.3,t,{male:1,silver:1,beat:bt}));g+=card('SEN BİR GORİLSİN!',640,110,52,t,W(58,'Çünkü'),{bg:YL});return g}
function kartResmi(){const t=3;return `${forest(t)}${gor(640,680,1.3,t,{male:1,silver:1})}${big('SEN BİR GORİLSİN!',640,140,76,t,0,YL)}`}
const SH=[[0,sIntro],[B(2),sBaby,'fade'],[B(7),sRide,'iris'],[B(10),sFood1,'fade'],[B(13),sGroup,'push'],[B(18),sFood,'fade'],[B(23),sNest,'fade'],[B(27),sPlay,'iris'],[B(31),sSmart,'fade'],[B(33),sBeat,'push'],[B(37),sGrow,'fade'],[B(40),sAdult,'iris'],[B(44),sBig,'fade'],[B(50),sRecap,'iris'],[B(52),sDanger,'fade'],[B(58),sFinal,'fade']];
