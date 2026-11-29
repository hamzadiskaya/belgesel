#!/usr/bin/env python3
"""Gerçek hayvan fotoğrafı adayları (Wikimedia Commons, özgür lisans). KULLANICININ MAC'İNDE device_bash ile çalıştır
(bulut makinesinin IP'si Wikimedia tarafından sınırlanıyor). Kullanım: python3 foto_mac.py <slug> "<bilimsel ad veya arama>"
Çıktı: ~/mnt/Downloads/.pg/foto/<slug>-0..5.jpg, <slug>-meta.json, <slug>-sheet.jpg  → sheet'i stage et, BAK, en iyisini seç."""
import json,urllib.request,urllib.parse,re,time,os,sys
slug,name=sys.argv[1],sys.argv[2]
H={'User-Agent':'BarisBelgesel/1.0 (https://hamzadiskaya.github.io/belgesel/)'}
BAD=re.compile(r'killed|dead|skeleton|museum|map|range|protest|stuffed|taxiderm',re.I)
O=os.path.expanduser('~/mnt/Downloads/.pg/foto');os.makedirs(O,exist_ok=True)
def get(u):
    for k in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=60).read()
        except Exception: time.sleep(5*(k+1))
res=[]
for extra in [' incategory:"Quality_images"','']:
    b=get('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode({'action':'query','format':'json','generator':'search','gsrsearch':name+extra+' filetype:bitmap','gsrnamespace':6,'gsrlimit':15,'prop':'imageinfo','iiprop':'url|extmetadata|size','iiurlwidth':960}));time.sleep(1)
    for p in ((json.loads(b) if b else {}).get('query',{}).get('pages',{}) or {}).values():
        ii=p['imageinfo'][0];m=ii.get('extmetadata',{});lic=m.get('LicenseShortName',{}).get('value','')
        if not re.search(r'CC|Public domain|PD',lic,re.I) or ii['width']<ii['height']*1.1 or BAD.search(p['title']) or any(r['title']==p['title'] for r in res):continue
        res.append({'title':p['title'],'thumb':ii['thumburl'],'page':ii['descriptionurl'],'lic':lic,'artist':re.sub('<[^>]+>','',m.get('Artist',{}).get('value','')).strip()[:60]})
    if len(res)>=6:break
res=res[:6];json.dump(res,open(f'{O}/{slug}-meta.json','w'),ensure_ascii=False,indent=1)
from PIL import Image,ImageDraw
im=Image.new('RGB',(3*320,2*190),'white');dr=ImageDraw.Draw(im)
for i,r in enumerate(res):
    t=re.sub(r'^https://thumb\.wikimedia\.org','https://upload.wikimedia.org',r['thumb']).split('?')[0];t=re.sub(r'/\d+px-','/500px-',t)
    d=get(t);time.sleep(1)
    if not d or d[:2]!=b'\xff\xd8':continue
    open(f'{O}/{slug}-{i}.jpg','wb').write(d);im.paste(Image.open(f'{O}/{slug}-{i}.jpg').convert('RGB').resize((316,178)),((i%3)*320,(i//3)*190));dr.text(((i%3)*320+4,(i//3)*190+3),str(i),fill=(255,0,0))
im.save(f'{O}/{slug}-sheet.jpg',quality=70);print(len(res),'aday')
