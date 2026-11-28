// ---------- çocuk karikatürleri (isimsiz) ----------
const SK='#f3cba8';
const L2=(x1,y1,x2,y2,w,c,cls='')=>`<g class="${cls}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${K}" stroke-width="${w+7}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/></g>`;
function kface(cx,cy,r){const e=(ex)=>`<g class="eye"><circle cx="${ex}" cy="${cy+r*.12}" r="${r*.21}" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${ex+r*.03}" cy="${cy+r*.14}" r="${r*.13}" fill="#2a1a12"/><circle cx="${ex+r*.07}" cy="${cy+r*.07}" r="${r*.045}" fill="#fff"/></g>`;
 return e(cx-r*.36)+e(cx+r*.36)+`<ellipse cx="${cx-r*.6}" cy="${cy+r*.45}" rx="${r*.13}" ry="${r*.08}" fill="#f29a9a" opacity=".7"/><ellipse cx="${cx+r*.6}" cy="${cy+r*.45}" rx="${r*.13}" ry="${r*.08}" fill="#f29a9a" opacity=".7"/><path d="M${cx-r*.22},${cy+r*.47} Q${cx},${cy+r*.7} ${cx+r*.22},${cy+r*.47}" fill="none" stroke="${K}" stroke-width="3.5" stroke-linecap="round"/>`;}
function khead(cx,cy,r,hair){let s=`<circle cx="${cx-r*.97}" cy="${cy+r*.12}" r="${r*.2}" fill="${SK}" stroke="${K}" stroke-width="4"/><circle cx="${cx+r*.97}" cy="${cy+r*.12}" r="${r*.2}" fill="${SK}" stroke="${K}" stroke-width="4"/>`;
 if(hair==='pig')s+=[-1,1].map(d=>`<circle cx="${cx+d*r*1.12}" cy="${cy+r*.35}" r="${r*.3}" fill="#4a2f1f" stroke="${K}" stroke-width="4"/><circle cx="${cx+d*r*.95}" cy="${cy+r*.2}" r="${r*.09}" fill="#f2a1c0" stroke="${K}" stroke-width="2.5"/>`).join('');
 s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${SK}" stroke="${K}" stroke-width="4.5"/>`;
 const H={baris:['#5a3a24',`M${cx-r*1.04},${cy+r*.2} C${cx-r*1.2},${cy-r*1.25} ${cx+r*1.2},${cy-r*1.3} ${cx+r*1.04},${cy+r*.2} L${cx+r*.92},${cy-r*.12} Q${cx+r*.62},${cy-r*.02} ${cx+r*.45},${cy-r*.28} Q${cx+r*.2},${cy-r*.05} ${cx-r*.02},${cy-r*.26} Q${cx-r*.25},${cy-r*.04} ${cx-r*.48},${cy-r*.26} Q${cx-r*.68},${cy-r*.02} ${cx-r*.92},${cy-r*.12} Z`],
  mert:['#9a7650',`M${cx-r*1.02},${cy-r*.05} C${cx-r*1.05},${cy-r*1.2} ${cx+r*1.05},${cy-r*1.25} ${cx+r*1.02},${cy-r*.05} Q${cx+r*.8},${cy-r*.5} ${cx+r*.3},${cy-r*.5} Q${cx-r*.1},${cy-r*.62} ${cx-r*.4},${cy-r*.48} Q${cx-r*.8},${cy-r*.45} ${cx-r*1.02},${cy-r*.05} Z`],
  pig:['#4a2f1f',`M${cx-r*1.03},${cy+r*.3} C${cx-r*1.15},${cy-r*1.25} ${cx+r*1.15},${cy-r*1.25} ${cx+r*1.03},${cy+r*.3} Q${cx+r*.9},${cy-r*.35} ${cx+r*.05},${cy-r*.55} L${cx},${cy-r*.95} L${cx-r*.05},${cy-r*.55} Q${cx-r*.9},${cy-r*.35} ${cx-r*1.03},${cy+r*.3} Z`],
  baby:['#8a6240',`M${cx-r*.9},${cy-r*.25} C${cx-r*.9},${cy-r*1.15} ${cx+r*.9},${cy-r*1.15} ${cx+r*.9},${cy-r*.25} Q${cx+r*.5},${cy-r*.6} ${cx+r*.15},${cy-r*.4} Q${cx-r*.1},${cy-r*.7} ${cx-r*.35},${cy-r*.42} Q${cx-r*.65},${cy-r*.6} ${cx-r*.9},${cy-r*.25} Z`]};
 if(hair==='curly'){const c='#4b3020';for(let a=-170;a<=-10;a+=20){const t=a*Math.PI/180;s+=`<circle cx="${cx+Math.cos(t)*r*.92}" cy="${cy+Math.sin(t)*r*.88+r*.05}" r="${r*.28}" fill="${c}" stroke="${K}" stroke-width="3.5"/>`;}
  s+=`<path d="M${cx-r*.85},${cy-r*.1} C${cx-r*.8},${cy-r*.95} ${cx+r*.8},${cy-r*.95} ${cx+r*.85},${cy-r*.1} Q${cx},${cy-r*.45} ${cx-r*.85},${cy-r*.1}Z" fill="${c}"/><circle cx="${cx+r*.1}" cy="${cy-r*1.12}" r="${r*.22}" fill="${c}" stroke="${K}" stroke-width="3.5"/><circle cx="${cx+r*.1}" cy="${cy-r*.92}" r="${r*.1}" fill="#f2a1c0" stroke="${K}" stroke-width="2.5"/>`;}
 else{const [c,d]=H[hair];s+=`<path d="${d}" fill="${c}" stroke="${K}" stroke-width="4.5" stroke-linejoin="round"/>`;}
 if(hair==='baby')s+=`<path d="M${cx},${cy-r*.98} q${r*.15},${-r*.3} ${r*.35},${-r*.2}" fill="none" stroke="#8a6240" stroke-width="5" stroke-linecap="round"/>`;
 return s+kface(cx,cy,r);}
function kid(o){const {x,g,h}=o,r=h*.19,cy=g-h+r,tT=cy+r*.92,tw=h*.34,th=h*.29,tB=tT+th,sl=o.sleeve||o.top;let s='';
 s+=L2(x-h*.07,tB-h*.03,x-h*.075,g-h*.06,h*.12,o.pants)+L2(x+h*.07,tB-h*.03,x+h*.075,g-h*.06,h*.12,o.pants);
 s+=`<ellipse cx="${x-h*.09}" cy="${g-h*.03}" rx="${h*.09}" ry="${h*.045}" fill="${o.shoes}" stroke="${K}" stroke-width="4"/><ellipse cx="${x+h*.09}" cy="${g-h*.03}" rx="${h*.09}" ry="${h*.045}" fill="${o.shoes}" stroke="${K}" stroke-width="4"/>`;
 s+=L2(x-tw/2+h*.03,tT+h*.05,x-tw/2-h*.03,tT+th*.82,h*.085,sl)+`<circle cx="${x-tw/2-h*.03}" cy="${tT+th*.82+h*.03}" r="${h*.045}" fill="${SK}" stroke="${K}" stroke-width="3.5"/>`;
 if(o.banana)s+=`<path d="M${x-tw/2-h*.08},${tT+th*.9} q${h*.02},${-h*.16} ${h*.1},${-h*.2} q${-h*.03},${h*.1} ${-h*.06},${h*.21}Z" fill="#ffd34d" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`;
 s+=`<rect x="${x-tw/2}" y="${tT}" width="${tw}" height="${th}" rx="${h*.07}" fill="${o.top}" stroke="${K}" stroke-width="4.5"/>`;
 if(o.scarf)s+=`<rect x="${x-r*.62}" y="${tT-h*.03}" width="${r*1.24}" height="${h*.08}" rx="${h*.035}" fill="${o.scarf}" stroke="${K}" stroke-width="4"/>`;
 if(o.collar)s+=`<path d="M${x-r*.6},${tT+2} q${r*.15},${h*.06} ${r*.3},0 q${r*.15},${h*.06} ${r*.3},0 q${r*.15},${h*.06} ${r*.3},0 q${r*.15},${h*.06} ${r*.3},0" fill="#fff" stroke="${K}" stroke-width="3"/>`;
 const sx=x+tw/2-h*.03,sy=tT+h*.05;
 if(o.wave)s+=L2(sx,sy,sx+h*.13,sy-h*.17,h*.085,sl,'wv').replace(/<\/g>$/,`<circle cx="${sx+h*.13}" cy="${sy-h*.2}" r="${h*.05}" fill="${SK}" stroke="${K}" stroke-width="3.5"/></g>`);
 else s+=L2(sx,sy,sx+h*.03,tT+th*.82,h*.085,sl)+`<circle cx="${sx+h*.03}" cy="${tT+th*.82+h*.03}" r="${h*.045}" fill="${SK}" stroke="${K}" stroke-width="3.5"/>`;
 return s+khead(x,cy,r,o.hair);}
function kbaby(x,g,h){const r=h*.3,cy=g-h+r,by=cy+r*1.55;
 return `<ellipse cx="${x-h*.2}" cy="${g-h*.06}" rx="${h*.16}" ry="${h*.08}" fill="#2b3a63" stroke="${K}" stroke-width="4"/><ellipse cx="${x+h*.2}" cy="${g-h*.06}" rx="${h*.16}" ry="${h*.08}" fill="#2b3a63" stroke="${K}" stroke-width="4"/><ellipse cx="${x}" cy="${by}" rx="${h*.27}" ry="${h*.25}" fill="url(#stp)" stroke="${K}" stroke-width="4.5"/>`+L2(x-h*.24,by-h*.1,x-h*.32,by+h*.05,h*.09,'#f5c518')+L2(x+h*.24,by-h*.1,x+h*.32,by+h*.05,h*.09,'#f5c518')+`<circle cx="${x-h*.32}" cy="${by+h*.09}" r="${h*.06}" fill="${SK}" stroke="${K}" stroke-width="3.5"/><circle cx="${x+h*.32}" cy="${by+h*.09}" r="${h*.06}" fill="${SK}" stroke="${K}" stroke-width="3.5"/>`+khead(x,cy,r,'baby');}
const STP='<defs><pattern id="stp" width="28" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="#1f2f5c"/><rect x="14" width="14" height="10" fill="#f5c518"/></pattern></defs>';
function kids(sc=1,dx=0,dy=0){return `<g transform="translate(${dx},${dy}) scale(${sc})">${STP}`+
 kid({x:300,g:650,h:370,hair:'mert',top:'#f4f4f2',pants:'#7a1f2b',shoes:'#8a8f96'})+
 kid({x:500,g:655,h:310,hair:'baris',top:'#3e7d5a',sleeve:'#2b3a63',pants:'#2b3a63',shoes:'#222',scarf:'#8c8f94',wave:true})+
 kbaby(650,690,150)+
 kid({x:810,g:655,h:280,hair:'pig',top:'#f4f4f2',pants:'#4a2240',shoes:'#b88a5a',wave:true})+
 kid({x:985,g:660,h:225,hair:'curly',top:'#9b8172',pants:'#8c7062',shoes:'#f4a6c0',collar:true,banana:true})+'</g>';}
