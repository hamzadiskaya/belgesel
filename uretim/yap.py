#!/usr/bin/env python3
"""Belgesel üretim hattı. Klasör: <is>/ içinde ps.txt (sahneler), sahneler.js (çizim), bilgi.json.
Kullanım:  yap.py html <is>   -> full.html + hata taraması
           yap.py kontrol <is> -> st/sheet*.jpg (her sahnenin %70 karesi)
           yap.py render <is>  -> video/<Ad>-Belgesel.mp4 (+ narration.mp3)
           yap.py yayinla <is> -> sitede <slug>/ sayfası + ana sayfa kartı (git push ayrı)"""
import json,os,sys,subprocess,shutil
U=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(U)
cmd,d=sys.argv[1],os.path.abspath(sys.argv[2])
def M(f):return open(f'{U}/motor/{f}',encoding='utf-8').read()
def engine():return M('common.js')+M('helpers.js')+open(f'{d}/sahneler.js',encoding='utf-8').read()+M('frame.js')+'\n'+M('kids.js')
def data():return json.load(open(f'{d}/ps.json')),json.load(open(f'{d}/dur.json'))
info=json.load(open(f'{d}/bilgi.json',encoding='utf-8'))
if cmd=='html':
    tx,du=data()
    open(f'{d}/full.html','w').write(f'''<!doctype html><html><head><meta charset="utf-8"><style>html,body{{margin:0;background:#000;overflow:hidden}}svg{{display:block;width:100vw;height:100vh}}text{{font-family:Poppins,'Baloo 2',Nunito,sans-serif;font-weight:700}}</style></head><body><svg id="v" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid meet"></svg><script>
const TX={json.dumps(tx,ensure_ascii=False)};const DUR={json.dumps(du)};
{engine()}
</script></body></html>''')
    js="""const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const e=[];p.on('console',m=>e.push(m.text()));p.on('pageerror',x=>e.push('ERR '+x.message));await p.goto('file://'+process.argv[1]);
const r=await p.evaluate(()=>{const bad=[];for(let t=0;t<TOT;t+=0.5){try{frame(t)}catch(x){bad.push(t.toFixed(1)+' '+x.message)}}return [TOT,bad.slice(0,10)]});console.log(JSON.stringify(r));console.log([...new Set(e)].slice(0,20).join('\\n'));await b.close()})()"""
    subprocess.run(['node','-e',js,f'{d}/full.html'],check=True)
elif cmd=='kontrol':
    os.makedirs(f'{d}/st',exist_ok=True);tx,du=data();s=0.3;ts=[]
    for i,x in enumerate(du):ts.append([f's{i+1:02d}',s+x*0.7]);s+=x+0.6
    subprocess.run(['node',f'{U}/stills.js',json.dumps(ts)],cwd=d,check=True)
    from PIL import Image;import glob
    fs=sorted(glob.glob(f'{d}/st/s*.jpg'))
    for k in range(0,len(fs),35):
        im=Image.new('RGB',(5*384,7*216))
        for j,f in enumerate(fs[k:k+35]):im.paste(Image.open(f).resize((384,216)),((j%5)*384,(j//5)*216))
        im.save(f'{d}/st/sheet{k//35}.jpg',quality=75)
    print('kontrol sayfaları:',sorted(glob.glob(f'{d}/st/sheet*.jpg')))
elif cmd=='render':
    tx,du=data();ST=[];s=0.3
    for x in du:ST.append(s);s+=x+0.6
    TOT=s+0.5;n=len(du);inp=[];fl=[]
    for i in range(n):inp+=['-i',f'{d}/audio/f-{i+1:02d}.mp3'];fl.append(f'[{i}]adelay={int(ST[i]*1000)}|{int(ST[i]*1000)}[a{i}]')
    fc=';'.join(fl)+';'+''.join(f'[a{i}]' for i in range(n))+f'amix=inputs={n}:normalize=0,volume=0.9,apad,atrim=0:{TOT:.3f},alimiter=limit=0.89[o]'
    subprocess.run(['ffmpeg','-y','-loglevel','error']+inp+['-filter_complex',fc,'-map','[o]','-b:a','128k',f'{d}/narration.mp3'],check=True)
    os.makedirs(f'{d}/video',exist_ok=True)
    subprocess.run(['node',f'{U}/mrender.js',f'{d}/full.html',f'{d}/video/v.mp4'],check=True)
    out=f"{d}/video/{info['dosya']}-Belgesel.mp4"
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{d}/video/v.mp4','-i',f'{d}/narration.mp3','-c:v','copy','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',out],check=True);print(out)
elif cmd=='yayinla':
    tx,du=data();slug=info['slug'];os.makedirs(f'{R}/{slug}',exist_ok=True)
    html=f'''<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Basitçe Hayvanlar"><meta name="apple-mobile-web-app-status-bar-style" content="black">
<link rel="apple-touch-icon" href="../icon-180.png"><title>Sen Bir {info['ad']}</title>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@700&family=Baloo+2:wght@800&display=swap" rel="stylesheet">
<style>svg text{{font-family:Poppins,sans-serif;font-weight:700}}</style></head><body>
<div id="stage"><svg id="v" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid meet"></svg></div>
<script>
const TX={json.dumps(tx,ensure_ascii=False)};const DUR={json.dumps(du)};
{engine()}
{{const au=new Audio('narration.mp3');au.preload='auto';
window.PL={{dur:TOT,t:()=>Math.min(au.currentTime||0,TOT-0.01),seek:t=>{{au.currentTime=t;frame(t)}},play:()=>au.play().catch(()=>{{}}),pause:()=>au.pause(),paused:()=>au.paused}};
let last=-1;(function draw(){{const t=PL.t();if(Math.abs(t-last)>1e-3){{frame(t);last=t}}requestAnimationFrame(draw)}})();frame(2.5);}}
</script><script src="../player.js?v=4"></script></body></html>'''
    open(f'{R}/{slug}/index.html','w').write(html);shutil.copy(f'{d}/narration.mp3',f'{R}/{slug}/narration.mp3')
    # kart resmi: sahneler.js içindeki kartResmi(t) varsa onu, yoksa kapak zamanını çiz
    js="""const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:640,height:380}});await p.goto('file://'+process.argv[1]);
await p.evaluate(t=>{if(typeof kartResmi==='function'){document.getElementById('v').innerHTML=kartResmi()}else frame(t)},+process.argv[3]);await p.screenshot({path:process.argv[2],type:'jpeg',quality:82});await b.close()})()"""
    subprocess.run(['node','-e',js,f'{d}/full.html',f'{R}/{slug}/kart.jpg',str(info.get('kapak',6))],check=True)
    h=open(f'{R}/index.html',encoding='utf-8').read()
    import re
    h=re.sub(r",new:1\}","}",h)
    if f"u:'{slug}/" not in h:
        h=h.replace("// YENI-KART\n",f"// YENI-KART\n{{t:'{info['ad']}',u:'{slug}/?v=3',c:'{info.get('renk','#ffd34d')}',b:'#fff',img:'{slug}/kart.jpg',new:1}},\n",1)
    open(f'{R}/index.html','w',encoding='utf-8').write(h);print('yayına hazır:',slug)
