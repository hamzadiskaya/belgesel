#!/usr/bin/env python3
"""YouTube girişi (≈6 sn): büyük Basitçe Hayvanlar logosu → küçülüp yukarı çıkar → solda gerçek fotoğraf, sağda bizim karakter,
altta hayvanın adı. Ömür "Basitçe Hayvanlar!" ve "Sen bir …" der.
Kullanım: giris.py <slug> "<Görünen Ad>" [çıktı.mp4]   (gerekenler: <slug>/gercek.jpg, <slug>/kart.jpg, ~/.el/key)"""
import base64,json,os,re,subprocess,sys,urllib.request
U=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(U)
slug,ad=sys.argv[1],sys.argv[2];out=sys.argv[3] if len(sys.argv)>3 else f'/home/claude/is/youtube/{slug}-giris.mp4'
os.makedirs(os.path.dirname(out),exist_ok=True);W=os.path.dirname(out)
b64=lambda p:base64.b64encode(open(p,'rb').read()).decode()
logo=open(f'{R}/index.html',encoding='utf-8').read();logo=logo[logo.index('<svg class="logo"'):];logo=logo[:logo.index('</svg>')+6]
inner=logo[logo.index('>')+1:-6]
font=b64(f'{U}/font/Baloo2.ttf')
foto,kart=b64(f'{R}/{slug}/gercek.jpg'),b64(f'{R}/{slug}/kart.jpg')
# ses
def tts(text,path):
    if os.path.exists(path):return
    K=open(os.path.expanduser('~/.el/key')).read().strip()
    for lang in ({"language_code":"tr"},{}):
        body=json.dumps({"text":text,"model_id":"eleven_v4","voice_settings":{"stability":0.5,"similarity_boost":0.75},**lang}).encode()
        r=urllib.request.Request("https://api.elevenlabs.io/v1/text-to-speech/X6EHbOBe9sjpG7kyfrOA?output_format=mp3_44100_128",data=body,headers={"xi-api-key":K,"Content-Type":"application/json"})
        try:open(path,'wb').write(urllib.request.urlopen(r,timeout=120).read());print('tts',lang or 'dil kodsuz');return
        except urllib.error.HTTPError as e:
            if not lang:raise
os.makedirs(f'{U}/ses',exist_ok=True)
tts('Basitçe Hayvanlar!',f'{U}/ses/marka.mp3')
tts(f'Bugünkü hayvanımız: {ad}!',f'{W}/{slug}-ad.mp3')
html='''<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:'Baloo 2';src:url(data:font/ttf;base64,__F__)}
html,body{margin:0;background:#000;overflow:hidden}svg{display:block;width:100vw;height:100vh}text{font-family:'Baloo 2',sans-serif;font-weight:800}</style></head><body>
<svg id="v" viewBox="0 0 1280 720"></svg><script>
var TOT=6.4;const AD=__AD__;
const cl=x=>Math.max(0,Math.min(1,x)),ph=(t,a,b)=>cl((t-a)/(b-a)),io=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,lerp=(a,b,k)=>a+(b-a)*k;
const pop=(t,a,d=.5)=>{const x=ph(t,a,a+d);if(x<=0)return 0;const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
function frame(t){let g='<rect width="1280" height="720" fill="#ffe9a8"/>';
 g+=`<g transform="translate(640,360) rotate(${t*12})" opacity=".55">`;for(let i=0;i<16;i++)g+=`<path d="M0,0 L${Math.cos(i*Math.PI/8)*1100},${Math.sin(i*Math.PI/8)*1100} L${Math.cos(i*Math.PI/8+.2)*1100},${Math.sin(i*Math.PI/8+.2)*1100}Z" fill="#fff3c4"/>`;g+='</g>';
 for(let i=0;i<10;i++){const p=pop(t,.15+i*.07,.3);if(p>0)g+=`<g transform="translate(${80+((i*137)%1120)},${60+((i*251)%600)}) rotate(${i*40}) scale(${p*.9})" fill="#1d1a16" opacity=".12"><ellipse cx="0" cy="8" rx="11" ry="9"/><circle cx="-11" cy="-6" r="4.5"/><circle cx="-3" cy="-11" r="4.5"/><circle cx="6" cy="-10" r="4.5"/><circle cx="13" cy="-3" r="4.5"/></g>`}
 const m=io(ph(t,1.7,2.5));const s=lerp(1.45,.62,m)*pop(t,.05,.7),y=lerp(360,78,m);
 g+=`<g transform="translate(640,${y}) scale(${s}) rotate(${Math.sin(t*3)*1.5*(1-m)}) translate(-352,-100)">__LOGO__</g>`;
 const card=(x,img,rot,lab,col,a)=>{const k=io(ph(t,a,a+.6));if(k<=0)return '';const dx=(x<640?-1:1)*(1-k)*700;
  return `<g transform="translate(${x+dx},368) rotate(${rot*k})"><rect x="-262" y="-178" width="524" height="372" rx="22" fill="#fff" stroke="#1d1a16" stroke-width="8"/><clipPath id="c${x}"><rect x="-240" y="-156" width="480" height="300" rx="14"/></clipPath><image href="${img}" x="-240" y="-156" width="480" height="300" preserveAspectRatio="xMidYMid slice" clip-path="url(#c${x})"/><g transform="translate(0,170) scale(${pop(t,a+.4,.4)})"><rect x="-110" y="-26" width="220" height="52" rx="26" fill="${col}" stroke="#1d1a16" stroke-width="6"/><text y="13" text-anchor="middle" font-size="34" fill="#1d1a16">${lab}</text></g></g>`};
 g+=card(345,'data:image/jpeg;base64,__FOTO__',-4,'GERÇEK','#7cc35a',2.3)+card(935,'data:image/jpeg;base64,__KART__',4,'KARİKATÜR','#5cc8ff',2.6);
 const n=pop(t,3.2,.55);if(n>0)g+=`<g transform="translate(640,676) scale(${n})"><text text-anchor="middle" font-size="92" fill="#ff7a59" stroke="#1d1a16" stroke-width="12" paint-order="stroke" stroke-linejoin="round">${AD.toLocaleUpperCase('tr-TR')}</text></g>`;
 const f=ph(t,5.9,6.4);if(f>0)g+=`<rect width="1280" height="720" fill="#fff" opacity="${f}"/>`;
 document.getElementById('v').innerHTML=g}frame(0);
</script></body></html>'''
html=html.replace('__F__',font).replace('__AD__',json.dumps(ad,ensure_ascii=False)).replace('__LOGO__',inner).replace('__FOTO__',foto).replace('__KART__',kart)
h=f'{W}/{slug}-giris.html';open(h,'w',encoding='utf-8').write(html)
v=f'{W}/{slug}-giris-v.mp4'
subprocess.run(['node',f'{U}/mrender.js',h,v],check=True)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',v,'-i',f'{U}/ses/marka.mp3','-i',f'{W}/{slug}-ad.mp3','-filter_complex',
 '[1]atempo=1.1,adelay=250|250[a];[2]atempo=1.1,adelay=3150|3150[b];[a][b]amix=inputs=2:normalize=0,apad,atrim=0:6.4[o]',
 '-map','0:v','-map','[o]','-c:v','copy','-c:a','aac','-b:a','160k','-ar','44100','-ac','2','-shortest',out],check=True)
print(out)
