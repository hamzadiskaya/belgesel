const D=.6;
function frame(t){let s=0;for(let i=0;i<SH.length;i++)if(t>=SH[i][0])s=i;
 let out='';
 const nx=SH[s+1];const inTr=nx&&t>=nx[0]-D/2;const prTr=t<SH[s][0]+D/2&&s>0;
 let A,Bf,p,ty;
 if(inTr){A=SH[s][1];Bf=nx[1];ty=nx[2];p=io((t-(nx[0]-D/2))/D)}else if(prTr){A=SH[s-1][1];Bf=SH[s][1];ty=SH[s][2];p=io((t-(SH[s][0]-D/2))/D)}
 if(A){
  if(ty==='push')out=`<g transform="translate(${-1280*p},0)">${A(t)}</g><g transform="translate(${1280*(1-p)},0)">${Bf(t)}</g>`;
  else if(ty==='iris')out=`${A(t)}<defs><clipPath id="ir"><circle cx="640" cy="360" r="${760*p}"/></clipPath></defs><g clip-path="url(#ir)">${Bf(t)}</g><circle cx="640" cy="360" r="${760*p}" fill="none" stroke="${K}" stroke-width="${p<1?8:0}"/>`;
  else if(ty==='zoom')out=`<g opacity="${1-p}" transform="translate(640,360) scale(${1+p*1.5}) translate(-640,-360)">${A(t)}</g><g opacity="${p}" transform="translate(640,360) scale(${.6+.4*p}) translate(-640,-360)">${Bf(t)}</g>`;
  else out=`${A(t)}<g opacity="${p}">${Bf(t)}</g>`;
 } else out=SH[s][1](t);
 const lb=LBL(t);out+=`<g transform="translate(22,20)"><rect width="${lb.length*15+44}" height="44" rx="22" fill="#ffd34d" stroke="${K}" stroke-width="4"/><text x="${(lb.length*15+44)/2}" y="30" text-anchor="middle" font-size="22" fill="${K}">${lb}</text></g>`;
 const fi=cl(t/.4),fo=cl((TOT-t)/.8);if(fi<1||fo<1)out+=`<rect width="1280" height="720" fill="#000" opacity="${1-Math.min(fi,fo)}"/>`;
 out+=`<defs><filter id="gl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
 document.getElementById('v').innerHTML=out}
window.frame=frame;window.TOT=TOT;window.SCN=ST;
