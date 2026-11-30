import base64,json,re,sys,os
from playwright.sync_api import sync_playwright
R='/home/claude/belgesel';slug,a,b,baslik,ad=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],sys.argv[5]
O=f'/home/claude/short/out/{ad}';os.makedirs(O,exist_ok=True)
p=open(f'{R}/{slug}/index.html',encoding='utf-8').read()
tx=json.loads(re.search(r'const TX=(\[.*?\]);',p,re.S).group(1))
dur=json.loads(re.search(r'const DUR=(\[.*?\]);',p,re.S).group(1))
st=[0];s=0.3
for d in dur: st.append(s);s+=d+0.6
S=st[a+1]-0.35;E=st[b+1]+dur[b]+0.5
caps=[(st[k+1]-S,st[k+1]+dur[k]+0.6-S,tx[k]) for k in range(a,b+1)]
idx=open(f'{R}/index.html',encoding='utf-8').read()
logo=idx[idx.index('<svg class="logo"'):];logo=logo[:logo.index('</svg>')+6]
b64=lambda f:base64.b64encode(open(f,'rb').read()).decode()
font=b64(f'{R}/uretim/font/Baloo2.ttf');foto=b64(f'{R}/{slug}/gercek.jpg')
css=f"<style>@font-face{{font-family:B;src:url(data:font/ttf;base64,{font})}}html,body{{margin:0;background:transparent}}*{{font-family:B;font-weight:800}}</style>"
ov=f"""<div style="position:relative;width:1080px;height:1920px">
<div style="position:absolute;left:190px;top:40px;width:700px;background:#fff;border-radius:44px;padding:10px 0;border:6px solid #1d1a16">{logo.replace('class="logo"','style="width:100%;display:block"')}</div>
<div style="position:absolute;top:290px;width:1080px;text-align:center;font-size:118px;line-height:1.0;color:#fff;-webkit-text-stroke:14px #1d1a16;paint-order:stroke">{baslik}</div>
<div style="position:absolute;left:-8px;top:592px;width:1080px;height:608px;border:8px solid #fff;border-left:0;border-right:0"></div>
<div style="position:absolute;left:60px;top:1520px;width:330px;height:330px;border-radius:30px;border:8px solid #fff;overflow:hidden;transform:rotate(-4deg);box-shadow:0 10px 30px #0008"><img src="data:image/jpeg;base64,{foto}" style="width:100%;height:100%;object-fit:cover"></div>
<div style="position:absolute;left:84px;top:1490px;background:#7ee0ff;border:5px solid #1d1a16;border-radius:30px;padding:0 22px;font-size:40px;transform:rotate(-4deg)">GERÇEK</div>
<div style="position:absolute;left:440px;top:1560px;width:600px;text-align:center;color:#fff;font-size:70px;line-height:1.05;-webkit-text-stroke:10px #1d1a16;paint-order:stroke">Tamamını<br>kanalda izle!</div>
<div style="position:absolute;left:470px;top:1745px;width:540px;text-align:center;background:#ff7a59;border:6px solid #1d1a16;border-radius:40px;font-size:46px;color:#fff;-webkit-text-stroke:6px #1d1a16;paint-order:stroke">@basitcehayvanlar</div></div>"""
with sync_playwright() as pw:
    br=pw.chromium.launch();pg=br.new_page(viewport={'width':1080,'height':1920})
    pg.set_content(css+ov);pg.evaluate('document.fonts.ready');pg.wait_for_timeout(200)
    pg.screenshot(path=f'{O}/ov.png',omit_background=True)
    pg.set_viewport_size({'width':1080,'height':280})
    for i,(t0,t1,t) in enumerate(caps):
        pg.set_content(css+f'<div style="width:1080px;height:280px;display:flex;align-items:center;justify-content:center"><div style="width:1000px;text-align:center;font-size:{64 if len(t)<70 else 54}px;line-height:1.12;color:#ffe66d;-webkit-text-stroke:11px #1d1a16;paint-order:stroke">{t}</div></div>')
        pg.evaluate('document.fonts.ready');pg.wait_for_timeout(80);pg.screenshot(path=f'{O}/c{i}.png',omit_background=True)
    br.close()
json.dump({'S':round(S,2),'E':round(E,2),'caps':[[round(x,2),round(y,2)] for x,y,_ in caps]},open(f'{O}/plan.json','w'))
print(round(S,2),round(E,2),round(E-S,1),len(caps))
