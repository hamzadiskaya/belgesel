// ===== At, Erciyes =====
function horse(x,y,s,o={}){const t=o.t||0,flip=o.flip?-1:1,foal=o.foal,col=o.col||'#8a5a32',mane=o.mane||'#2a1a10',gait=o.gait||0,lie=o.lie;
  const sp=gait==3?11:gait==2?8:5,am=gait==3?40:gait==2?28:gait==1?16:0;let g=`<g transform="translate(${x},${y-(gait==3?Math.abs(Math.sin(t*sp))*30:0)}) scale(${s*flip},${s})">`;
  const L=foal?260:200,bw=foal?150:210,bh=foal?70:90,by=-(L+bh*0.4);
  const leg=(lx,ph0,front)=>{const a=Math.sin(t*sp+ph0)*am;return `<g transform="translate(${lx},${by+20}) rotate(${a.toFixed(1)})"><path d="M-14,0 L14,0 L10,${L*0.55} L-10,${L*0.55}Z" fill="${col}" stroke="${K}" stroke-width="${SW*0.8}"/><g transform="translate(0,${L*0.55}) rotate(${(gait?Math.max(0,-a)*0.8:0).toFixed(1)})"><path d="M-10,0 L10,0 L9,${L*0.45-16} L-9,${L*0.45-16}Z" fill="${col}" stroke="${K}" stroke-width="${SW*0.7}"/><path d="M-14,${L*0.45-18} L14,${L*0.45-18} L16,${L*0.45} L-16,${L*0.45}Z" fill="#2a2420" stroke="${K}" stroke-width="5"/></g></g>`;};
  if(lie){g+=`<ellipse cx="0" cy="-70" rx="${bw}" ry="${bh}" fill="${col}" stroke="${K}" stroke-width="${SW}"/><path d="M${bw*0.6},-90 Q${bw+40},-130 ${bw+80},-90" stroke="${col}" stroke-width="${foal?40:60}" stroke-linecap="round" fill="none"/>`;
    g+=`<g transform="translate(${bw+90},-80) rotate(20)"><ellipse cx="30" cy="0" rx="${foal?50:70}" ry="${foal?30:38}" fill="${col}" stroke="${K}" stroke-width="${SW}"/><path d="M-10,-26 l-6,-34 l20,24Z" fill="${col}" stroke="${K}" stroke-width="5"/><path d="M10,-6 q10,6 20,0" stroke="${K}" stroke-width="4" fill="none"/></g></g>`;return g;}
  g+=leg(-bw*0.6,Math.PI,0)+leg(bw*0.55,0,1);
  // kuyruk
  g+=`<path d="M${-bw+10},${by-20} Q${-bw-60},${by+40+Math.sin(t*3)*10} ${-bw-40},${by+(foal?90:160)}" stroke="${mane}" stroke-width="${foal?26:40}" stroke-linecap="round" fill="none"/>`;
  g+=`<ellipse cx="0" cy="${by}" rx="${bw}" ry="${bh}" fill="${col}" stroke="${K}" stroke-width="${SW}"/>`;
  g+=leg(-bw*0.45,0,0)+leg(bw*0.7,Math.PI,1);
  // boyun + baş
  const nk=o.graze?60:0;const hx=bw+40,hy=by-120+nk*3.5;
  g+=`<path d="M${bw*0.35},${by-bh*0.75} Q${bw*0.75},${by-bh-40} ${hx-34},${hy-24} L${hx+18},${hy+22} Q${bw*0.95},${by-10} ${bw*0.92},${by+bh*0.45}Z" fill="${col}" stroke="${K}" stroke-width="${SW}" stroke-linejoin="round"/>`;
  g+=`<path d="M${bw*0.45},${by-40} Q${(bw*0.45+hx)/2-20},${(by+hy)/2-50} ${hx-30},${hy-20}" stroke="${mane}" stroke-width="${o.prz?30:22}" fill="none" stroke-linecap="${o.prz?'butt':'round'}"/>`;
  g+=`<g transform="translate(${hx},${hy}) rotate(${o.graze?70:30})"><path d="M-40,-30 C0,-46 70,-30 110,0 C120,20 110,40 80,44 C40,44 -30,30 -50,10Z" fill="${col}" stroke="${K}" stroke-width="${SW}"/><ellipse cx="96" cy="22" rx="10" ry="7" fill="#1a1a1a"/>`;
  const e1=o.ears||0;g+=`<path d="M-30,-30 l${-8+e1*-20},-40 l20,30Z" fill="${col}" stroke="${K}" stroke-width="5"/><path d="M-12,-34 l${4+e1*20},-38 l12,32Z" fill="${col}" stroke="${K}" stroke-width="5"/>`;
  g+=o.sleep?`<path d="M14,-14 q10,8 20,0" stroke="${K}" stroke-width="5" fill="none"/>`:`<circle cx="22" cy="-12" r="9" fill="#1a1a1a"/><circle cx="19" cy="-15" r="3" fill="#fff"/>`;
  if(o.blaze)g+=`<path d="M20,-30 L90,10 L80,20 L10,-20Z" fill="#fff" opacity=".9"/>`;if(o.prz)g+=`<path d="M60,14 C80,30 100,40 110,30" stroke="#f2e6c8" stroke-width="18" fill="none"/>`;
  if(o.neigh)g+=`<path d="M90,36 q10,${10+o.neigh*10} 24,0" fill="#4a1a1a" stroke="${K}" stroke-width="3"/>`;g+=`</g>`;
  return g+`</g>`;}
function erciyesL(t,o={}){let s=`<rect width="${VW}" height="${VH}" fill="url(#${o.night?'gNight':o.dusk?'gDusk':'gSkyMx'})"/>`;if(o.night)for(let i=0;i<60;i++)s+=`<circle cx="${rnd(i)*VW}" cy="${rnd(i+1)*500}" r="${1+rnd(i+2)*2.5}" fill="#fff"/>`;
  s+=`<path d="M300,620 L960,${o.night?170:160} L1620,620Z" fill="${o.night?'#3a3a5a':'#a8b4c8'}" stroke="${K}" stroke-width="5"/><path d="M820,300 L960,160 L1100,300 L1050,320 L1000,290 L960,330 L910,290 L870,320Z" fill="#fff" stroke="${K}" stroke-width="4"/>`;
  s+=`<path d="M0,660 Q500,600 960,640 T1920,630 L1920,${VH} L0,${VH}Z" fill="${o.night?'#2a3a2a':o.autumn?'#c9a85a':'#8fcf6a'}"/><path d="M0,760 Q700,720 1920,780 L1920,${VH} L0,${VH}Z" fill="${o.night?'#223022':o.autumn?'#b9984a':'#7fbf5a'}"/>`;
  if(o.creek)s+=`<path d="M0,940 C400,880 900,1000 1300,920 S1800,900 1920,940 L1920,1010 C1500,960 900,1070 400,960 L0,1000Z" fill="#7ec8e8" stroke="${K}" stroke-width="5"/>`;
  for(let i=0;i<40;i++){const x=rnd(i+300)*VW,y=780+rnd(i+301)*280;s+=`<path d="M${x},${y} l-6,-22 m6,22 l0,-28 m0,28 l8,-22" stroke="${o.autumn?'#8a7a3a':'#4f9a3a'}" stroke-width="5"/>`;}
  if(o.flowers)for(let i=0;i<14;i++)s+=`<circle cx="${rnd(i+60)*VW}" cy="${800+rnd(i+61)*250}" r="9" fill="${['#ffd23f','#fff','#ff9fb3','#c9a0ff'][i%4]}"/>`;
  return s;}
function wolfSil(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})" fill="#3a3f4a"><path d="M-120,-60 C-130,-110 80,-120 110,-70 L130,-110 L150,-60 L200,-40 L160,-20 L110,-30 C80,-10 -100,-10 -120,-60Z"/><path d="M-120,-60 q-60,10 -80,40" stroke="#3a3f4a" stroke-width="20" fill="none" stroke-linecap="round"/>${[-90,-50,60,90].map(px=>`<rect x="${px}" y="-30" width="16" height="60"/>`).join('')}</g>`;}
function horseshoe(x,y,s){return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-70,80 L-70,0 A70,70 0 0,1 70,0 L70,80" stroke="#8a8f99" stroke-width="36" fill="none" stroke-linecap="round"/><path d="M-70,80 L-70,0 A70,70 0 0,1 70,0 L70,80" stroke="${K}" stroke-width="44" fill="none" stroke-linecap="round" opacity=".25"/>${[-70,-50,50,70].map((px,i)=>`<circle cx="${px*0.9}" cy="${i%3?-20:30}" r="6" fill="#444"/>`).join('')}</g>`;}
