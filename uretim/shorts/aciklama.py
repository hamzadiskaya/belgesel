import json,re,sys,os
sys.path.insert(0,'/home/claude/belgesel/uretim')
R='/home/claude/belgesel';O='/home/claude/s2/txt';os.makedirs(O,exist_ok=True)
yt=open(f'{R}/uretim/youtube.py',encoding='utf-8').read()
EMO=dict(re.findall(r"'([a-z0-9]+)':'([^']+)'",yt[yt.index('EMO'):yt.index('}',yt.index('EMO'))]))
idx=open(f'{R}/index.html',encoding='utf-8').read()
names={u:t for t,u in re.findall(r"\{t:'([^']*)',u:'([a-z0-9]+)/",idx)}
import json as J
fo=open(f'{R}/fotolar.js',encoding='utf-8').read();FO=J.loads(fo[fo.index('{'):fo.rindex('}')+1])
for line in open('/home/claude/s2/out/jobs.txt'):
    line=line.strip()
    if not line:continue
    ad,dosya,isim=line.split(':');slug,n=ad.rsplit('-',1);n=int(n)
    nm=names[slug];e=EMO.get(slug,'🐾')
    m=FO.get(slug)
    kredi=f"📷 Gerçek fotoğraf: {m['a']} ({m['l']}), Wikimedia Commons" if m else ''
    devam={1:'👉 Devamı 2. bölümde!',2:'👉 Devamı 3. bölümde!',3:'⭐ Son bölüm! Önceki bölümler kanalda.'}[n]
    tag='#'+re.sub(r'[^a-zçğıöşü0-9]','',nm.lower().replace('İ','i'))
    t=f"""Sen Bir {nm} Olarak Doğdun! {e} Bölüm {n}/3 #shorts

{nm} hayatını onun gözünden yaşıyoruz! {devam}
Tüm belgesel kanalımızda: @basitcehayvanlar
{kredi}

#shorts #reels {tag} #hayvanlar #çocuklariçin #belgesel #basitcehayvanlar #hayvanbelgeseli #bilim
"""
    open(f'{O}/{isim}.txt','w',encoding='utf-8').write(t)
print(len(os.listdir(O)))
