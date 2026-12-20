import re,sys,os,subprocess
src,slug,title,capfix=sys.argv[1],sys.argv[2],sys.argv[3],(sys.argv[4] if len(sys.argv)>4 else '')
h=open(f'{src}/v.html').read()
h=re.sub(r"@font-face\{font-family:B;src:url\(data:font/ttf;base64,[^)]*\)\}","@font-face{font-family:B;src:url(../uretim/font/Baloo2.ttf)}",h)
h=h.replace('<svg id="v" viewBox="0 0 1920 1080" width="1920" height="1080"','<div id="stage"><svg id="v" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid meet"')
h=h.replace('</svg>\n<script>window.PS','</svg><div id="cap"></div></div>\n<script>window.PS',1)
fix=f".replace(/{capfix.split('=')[0]}/g,'{capfix.split('=')[1]}')" if capfix else ''
h=h.replace("<script>document.fonts.ready.then(()=>frame(0));</script>","""<script>
{const au=new Audio('narration.mp3');au.preload='auto';const cap=document.getElementById('cap');let ci=-2;
window.PL={dur:TOT,t:()=>Math.min(au.currentTime||0,TOT-0.01),seek:t=>{au.currentTime=t;frame(t)},play:()=>au.play().catch(()=>{}),pause:()=>au.pause(),paused:()=>au.paused};
let last=-1;(function draw(){const t=PL.t();if(Math.abs(t-last)>1e-3){frame(t);last=t;let k=-1;for(let i=0;i<ST.length;i++)if(t>=ST[i]&&t<=ST[i]+DUR[i]+0.45)k=i;if(k!==ci){ci=k;cap.textContent=k>=0?TX[k]FIX:'';cap.style.opacity=k>=0?1:0;}}requestAnimationFrame(draw)})();document.fonts.ready.then(()=>frame(2.5));}
</script><script src="../player.js?v=4"></script>""".replace('FIX',fix))
h=h.replace('<style>','<style>#cap{position:absolute;left:8%;right:8%;bottom:9%;text-align:center;font-family:B,"Baloo 2",sans-serif;font-weight:800;color:#fff;font-size:min(2.6vw,4.6dvh);line-height:1.2;text-shadow:0 0 6px #000,0 2px 0 #000,0 -2px 0 #000,2px 0 0 #000,-2px 0 0 #000;transition:opacity .2s;pointer-events:none;z-index:5}',1)
h=h.replace('<html><head><meta charset="utf-8">',f'<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Basitçe Hayvanlar"><link rel="apple-touch-icon" href="../icon-180.png"><title>{title}</title>',1)
assert 'id="cap"' in h and 'narration.mp3' in h and 'base64' not in h and '<title>' in h
out=f'/home/claude/belgesel/{slug}';os.makedirs(out,exist_ok=True)
open(f'{out}/index.html','w').write(h)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{src}/mix.wav','-ac','1','-b:a','96k',f'{out}/narration.mp3'],check=True)
print('ok',len(h))
