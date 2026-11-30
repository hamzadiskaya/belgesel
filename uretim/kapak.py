#!/usr/bin/env python3
"""YouTube kapak fotoğrafı (1280×720): solda gerçek fotoğraf, sağda bizim karakter, altta "SEN BİR …!".
Kullanım: kapak.py <slug> [<slug> ...]  → /home/claude/is/youtube/<slug>-kapak.jpg"""
import base64,json,os,re,sys
from playwright.sync_api import sync_playwright
U=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(U);O='/home/claude/is/youtube';os.makedirs(O,exist_ok=True)
def b64(p):return base64.b64encode(open(p,'rb').read()).decode()
idx=open(f'{R}/index.html',encoding='utf-8').read()
names={u:t for t,u in re.findall(r"\{t:'([^']*)',u:'([a-z0-9]+)/",idx)}
cols={u:c for u,c in re.findall(r"u:'([a-z0-9]+)/[^']*',c:'(#[0-9a-fA-F]{3,6})'",idx)}
logo=idx[idx.index('<svg class="logo"'):];logo=logo[:logo.index('</svg>')+6];inner=logo[logo.index('>')+1:-6]
font=b64(f'{U}/font/Baloo2.ttf')
def card(x,rot,img,lab,col):
    return (f'<g transform="translate({x},330) rotate({rot})"><rect x="-292" y="-200" width="584" height="404" rx="24" fill="#fff" stroke="#1d1a16" stroke-width="9"/>'
            f'<clipPath id="c{x}"><rect x="-272" y="-180" width="544" height="364" rx="14"/></clipPath>'
            f'<image href="data:image/jpeg;base64,{img}" x="-272" y="-180" width="544" height="364" preserveAspectRatio="xMidYMid slice" clip-path="url(#c{x})"/>'
            f'<g transform="translate(0,-196)"><rect x="-120" y="-30" width="240" height="58" rx="29" fill="{col}" stroke="#1d1a16" stroke-width="6"/>'
            f'<text y="14" text-anchor="middle" font-size="38" fill="#1d1a16">{lab}</text></g></g>')
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':720})
    for slug in sys.argv[1:]:
        ad=names[slug].upper().replace('I','I');ad=names[slug].replace('i','İ').replace('ı','I').upper()
        c=cols.get(slug,'#ffd166')
        rays=''.join(f'<path d="M640 330 L{640+1600*__import__("math").cos(a/12*3.14159)} {330+1600*__import__("math").sin(a/12*3.14159)} L{640+1600*__import__("math").cos((a+.5)/12*3.14159)} {330+1600*__import__("math").sin((a+.5)/12*3.14159)}Z" fill="#fff" opacity=".22"/>' for a in range(24))
        t=f'SEN BİR {ad}!';fs=118 if len(t)<=16 else int(118*16/len(t))+6
        svg=(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720"><rect width="1280" height="720" fill="{c}"/>{rays}'
             +card(330,-4,b64(f'{R}/{slug}/gercek.jpg'),'GERÇEK','#7ee0ff')+card(950,4,b64(f'{R}/{slug}/kart.jpg'),'KARİKATÜR','#ffd166')
             +f'<g transform="translate(640,665)"><text text-anchor="middle" font-size="{fs}" fill="#ffffff" stroke="#1d1a16" stroke-width="16" paint-order="stroke" stroke-linejoin="round" textLength="{min(1220,len(t)*fs*0.62):.0f}" lengthAdjust="spacingAndGlyphs">{t}</text></g>'
             +f'<g transform="translate(18,6) scale(.36)"><rect x="0" y="0" width="760" height="200" rx="40" fill="#fff" opacity=".92"/>{inner}</g></svg>')
        html=(f"<!doctype html><html><head><meta charset='utf-8'><style>@font-face{{font-family:'Baloo 2';src:url(data:font/ttf;base64,{font})}}"
              "html,body{margin:0}svg{display:block}text{font-family:'Baloo 2',sans-serif;font-weight:800}</style></head><body>"+svg+"</body></html>")
        pg.set_content(html);pg.evaluate('document.fonts.ready');pg.wait_for_timeout(150)
        out=f'{O}/{slug}-kapak.jpg';pg.screenshot(path=out,type='jpeg',quality=90);print(out)
    b.close()
