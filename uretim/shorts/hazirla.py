"""Shorts v2: belgeseli 3 bölüme ayırır, karaoke altyazı (ASS) + üst/alt kaplama üretir.
Kullanım: hazirla2.py <slug>:<Dosya> ...  → /home/claude/s2/out/<slug>-<n>/{ov.png,sub.ass,plan.json} + jobs.txt"""
import base64,json,re,sys,os
from playwright.sync_api import sync_playwright
R='/home/claude/belgesel';O='/home/claude/s2/out';os.makedirs(O,exist_ok=True)
BAD=('Ve ','Sonra','Ama ','Bu yüzden','O yüzden','Böylece','Bu da','Bunu','Onu','Onlar','Bu ','Yani','Bir de','Ayrıca','Hem','Çünkü','Ama')
b64=lambda f:base64.b64encode(open(f,'rb').read()).decode()
font=b64(f'{R}/uretim/font/Baloo2.ttf')
idx=open(f'{R}/index.html',encoding='utf-8').read()
names={u:t for t,u in re.findall(r"\{t:'([^']*)',u:'([a-z0-9]+)/",idx)}
logo=idx[idx.index('<svg class="logo"'):];logo=logo[:logo.index('</svg>')+6]
up=lambda t:t.replace('i','İ').replace('ı','I').upper()
def bol(dur,tx):
    n=len(dur);st=[];s=0.3
    for d in dur:st.append(s);s+=d+0.6
    tot=s;cuts=[]
    for f in (1/3,2/3):
        hedef=tot*f;c=[i for i in range(1,n) if not tx[i].startswith(BAD)] or list(range(1,n))
        cuts.append(min(c,key=lambda i:abs(st[i]-hedef)))
    return st,[(0,cuts[0]-1),(cuts[0],cuts[1]-1),(cuts[1],n-1)]
def ts(x):h=int(x//3600);m=int(x%3600//60);s=x%60;return f'{h}:{m:02d}:{s:05.2f}'
def ass(st,dur,tx,a,b,S):
    hd="""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: K,Baloo 2,74,&H00FFFFFF,&H00FFFFFF,&H00161A1D,&H96000000,1,0,0,0,100,100,0,0,1,7,3,8,60,60,1215,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ev=[]
    for k in range(a,b+1):
        w=tx[k].split(' ');L=len(tx[k]);pos=0;t0=st[k]-S;T=dur[k]
        for j,wd in enumerate(w):
            ws=t0+T*pos/L;pos+=len(wd)+1;we=t0+T*min(pos,L)/L
            if j==len(w)-1:we=st[k]-S+T+0.45
            parts=[(f'{{\\c&H2BE6FF&\\fscx112\\fscy112}}{x}{{\\r}}' if i==j else x) for i,x in enumerate(w)]
            ev.append(f'Dialogue: 0,{ts(max(0,ws))},{ts(we)},K,,0,0,0,,'+' '.join(parts))
    return hd+'\n'.join(ev)+'\n'
def ov(slug,n,p):
    ad=up(names[slug]);foto=b64(f'{R}/{slug}/gercek.jpg')
    alt=f'DEVAMI {n+1}. BÖLÜMDE' if n<3 else 'SON BÖLÜM'
    ok='<span style="display:inline-block;margin-left:14px">&#10140;</span>' if n<3 else ''
    fs=150 if len(ad)<=8 else max(84,int(150*8/len(ad)))
    return f"""<div style="position:relative;width:1080px;height:1920px">
<div style="position:absolute;left:36px;top:36px;width:300px;background:#fff;border-radius:26px;padding:4px 0;border:5px solid #1d1a16;opacity:.95">{logo.replace('class="logo"','style="width:100%;display:block"')}</div>
<div style="position:absolute;top:190px;width:1080px;text-align:center;font-size:{fs}px;line-height:1;color:#fff;-webkit-text-stroke:16px #1d1a16;paint-order:stroke">{ad}</div>
<div style="position:absolute;top:{190+fs+30}px;width:1080px;text-align:center"><span style="display:inline-block;background:#ffd166;border:7px solid #1d1a16;border-radius:50px;padding:2px 44px;font-size:64px;color:#1d1a16">BÖLÜM {n}/3</span></div>
<div style="position:absolute;left:-8px;top:592px;width:1080px;height:608px;border:8px solid #fff;border-left:0;border-right:0"></div>
<div style="position:absolute;left:60px;top:1580px;width:280px;height:280px;border-radius:28px;border:8px solid #fff;overflow:hidden;transform:rotate(-4deg);box-shadow:0 10px 30px #0008"><img src="data:image/jpeg;base64,{foto}" style="width:100%;height:100%;object-fit:cover"></div>
<div style="position:absolute;left:80px;top:1550px;background:#7ee0ff;border:5px solid #1d1a16;border-radius:30px;padding:0 20px;font-size:36px;transform:rotate(-4deg)">GERÇEK</div>
<div style="position:absolute;left:390px;top:1640px;width:650px;text-align:center;color:#fff;font-size:74px;line-height:1.05;-webkit-text-stroke:11px #1d1a16;paint-order:stroke">{alt}{ok}</div></div>"""
css=f"<style>@font-face{{font-family:B;src:url(data:font/ttf;base64,{font})}}html,body{{margin:0;background:transparent}}*{{font-family:B,'DejaVu Sans';font-weight:800}}</style>"
jobs=[]
with sync_playwright() as pw:
    br=pw.chromium.launch();pg=br.new_page(viewport={'width':1080,'height':1920})
    for arg in sys.argv[1:]:
        slug,dosya=arg.split(':')
        p=open(f'{R}/{slug}/index.html',encoding='utf-8').read()
        tx=json.loads(re.search(r'const TX=(\[.*?\]);',p,re.S).group(1));dur=json.loads(re.search(r'const DUR=(\[.*?\]);',p,re.S).group(1))
        st,parts=bol(dur,tx)
        for n,(a,b) in enumerate(parts,1):
            d=f'{O}/{slug}-{n}';os.makedirs(d,exist_ok=True)
            S=max(0,st[a]-0.3);E=st[b]+dur[b]+0.6
            open(f'{d}/sub.ass','w',encoding='utf-8').write(ass(st,dur,tx,a,b,S))
            pg.set_content(css+ov(slug,n,parts));pg.evaluate('document.fonts.ready');pg.wait_for_timeout(150)
            pg.screenshot(path=f'{d}/ov.png',omit_background=True)
            json.dump({'S':round(S,2),'E':round(E,2)},open(f'{d}/plan.json','w'))
            jobs.append(f'{slug}-{n}:{dosya}:{dosya}-Bolum-{n}');print(slug,n,round(E-S,1),'sn')
    br.close()
open(f'{O}/jobs.txt','a').write('\n'.join(jobs)+'\n')
