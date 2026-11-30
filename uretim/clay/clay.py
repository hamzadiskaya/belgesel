import sys,re
src,dst=sys.argv[1],sys.argv[2]
p=open(src,encoding='utf-8').read()
p=p.replace("const K='#111',SW=5;","const K='rgba(70,38,18,.55)',SW=3.5;")
CLAY=r'''
// ---------- CLAYMATION katmanı ----------
const __frame=frame;
function clayDefs(seed){return `<defs>
<filter id="clay" x="-3%" y="-3%" width="106%" height="106%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="${seed}" result="n"/>
<feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feColorMatrix in="d" type="luminanceToAlpha" result="lum"/>
<feGaussianBlur in="lum" stdDeviation="6" result="h"/>
<feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="${seed+7}" result="fine"/>
<feColorMatrix in="fine" type="luminanceToAlpha" result="fa"/>
<feComposite in="h" in2="fa" operator="arithmetic" k2="1" k3="0.06" result="hh"/>
<feDiffuseLighting in="hh" surfaceScale="9" diffuseConstant="1.1" lighting-color="#fff6e8" result="lit"><feDistantLight azimuth="235" elevation="48"/></feDiffuseLighting>
<feSpecularLighting in="hh" surfaceScale="9" specularConstant="0.5" specularExponent="18" lighting-color="#ffffff" result="sp"><feDistantLight azimuth="235" elevation="48"/></feSpecularLighting>
<feComposite in="d" in2="lit" operator="arithmetic" k1="1.18" result="sh"/>
<feComposite in="sp" in2="SourceAlpha" operator="in" result="sp2"/>
<feComposite in="sh" in2="sp2" operator="arithmetic" k2="1" k3="0.45"/>
</filter>
<radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#1a0d05" stop-opacity=".45"/></radialGradient>
</defs>`}
function rnd(n){const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
frame=function(t){
 const k=Math.floor(t*12), tq=k/12;
 __frame(tq);
 const v=document.getElementById('v');const inner=v.innerHTML;
 const dx=(rnd(k)-.5)*2.2, dy=(rnd(k+99)-.5)*2.2, r=(rnd(k+7)-.5)*0.25;
 v.innerHTML=clayDefs(1+(k%6))+`<rect width="1280" height="720" fill="#e9d8bf"/><g filter="url(#clay)" transform="translate(${dx.toFixed(2)},${dy.toFixed(2)}) rotate(${r.toFixed(3)} 640 360)">${inner}</g><rect width="1280" height="720" fill="url(#vig)"/>`;
};
window.frame=frame;
'''
i=p.index('window.frame=frame;window.TOT=TOT;')
j=i+len('window.frame=frame;window.TOT=TOT;window.SCN=ST;')
p=p[:j]+CLAY+p[j:]
p=p.replace('<title>Sen Bir Aslan','<title>Sen Bir Aslan 2 (Hamur)')
open(dst,'w',encoding='utf-8').write(p)
