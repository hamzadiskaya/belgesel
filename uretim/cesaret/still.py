import sys
from playwright.sync_api import sync_playwright
from PIL import Image
d=sys.argv[1];ts=[float(x) for x in sys.argv[2:]]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920})
    msgs=[];pg.on('console',lambda m:msgs.append(m.text));pg.on('pageerror',lambda e:msgs.append('ERR '+str(e)))
    pg.goto(f'file:///home/claude/s3/{d}/v.html');pg.evaluate('document.fonts.ready');pg.wait_for_timeout(300)
    ims=[]
    for t in ts:
        pg.evaluate(f'frame({t})');pg.screenshot(path='/tmp/s.png');ims.append(Image.open('/tmp/s.png').resize((270,480)))
    b.close()
cols=min(6,len(ims));rows=(len(ims)+cols-1)//cols
c=Image.new('RGB',(270*cols,480*rows),'white')
for i,im in enumerate(ims):c.paste(im,((i%cols)*270,(i//cols)*480))
c.save('/tmp/sheet.jpg');print(msgs[:5])
