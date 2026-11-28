function moon(x,y,r){return `<circle cx="${x}" cy="${y}" r="${r*2.2}" fill="#fff6c8" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r}" fill="#fff6c8" stroke="${K}" stroke-width="5"/><circle cx="${x-r*.3}" cy="${y-r*.2}" r="${r*.18}" fill="#ece0a6"/><circle cx="${x+r*.25}" cy="${y+r*.3}" r="${r*.12}" fill="#ece0a6"/>`}

function stars(t,n=30){let g='';for(let i=0;i<n;i++)g+=`<circle cx="${(i*197)%1280}" cy="${(i*83)%300}" r="${1.5+i%3}" fill="#fff6c8" opacity="${.5+.4*Math.sin(t*2+i)}"/>`;return g}

function cam(cams,t,inner){const [cx,cy,z]=camAt(cams,t);return `<g transform="translate(640,360) scale(${z}) translate(${-cx},${-cy})">${inner}</g>`}

