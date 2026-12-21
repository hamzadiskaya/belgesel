#!/usr/bin/env python3
"""YouTube paketi: giriş videosu + başlık/açıklama. Kullanım: youtube.py <slug> [<slug> ...]
Çıktı: /home/claude/is/youtube/<slug>-giris.mp4, <slug>-aciklama.txt ve <slug>-kapak.jpg (1. satır başlık).
Birleştirme Mac'te yapılır (Mac'te ffmpeg var):  youtube_mac.sh  → ~/Downloads/YouTube/<Dosya>-YouTube.mp4"""
import json,os,re,subprocess,sys
U=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(U);O='/home/claude/is/youtube';os.makedirs(O,exist_ok=True)
EMO={'turna':'🕊️','kokarca':'🦨','tazmanya':'🐾','susamuru':'🦦','yalicapkini':'🐦','atessemenderi':'🦎','vasak':'🐈','ceylan':'🦌','kangal':'🐕','mirket':'🏜️','puma':'🐆','albatros':'🕊️','karakulak':'🐈','arikusu':'🐦','kelaynak':'🪶','fenek':'🦊','balinakopekbaligi':'🦈','okapi':'🦓','kutuptilkisi':'🦊','guvercin':'🕊️','murekkepbaligi':'🦑','kapibara':'🦫','denizinegi':'🌊','agackakan':'🐦','rengeyigi':'🦌','muhabbet':'🦜','mantis':'🦗','leopar':'🐆','yabandomuzu':'🐗','japonbaligi':'🐠','gekko':'🦎','bizon':'🦬','saksagan':'🐦‍⬛','koyun':'🐑','esek':'🫏','kaplumbaga2':'🐢','sirtlan':'🐾','jaguar':'🐆','hamster':'🐹','rakun':'🦝','tavus':'🦚','alpaka':'🦙','tukan':'🐦','keci':'🐐','kugu':'🦢','karleopari':'🐆','narval':'🦄','kivi':'🥝','vatoz':'🐟','ordek':'🦆','inek':'🐄','pangolin':'🦔','sempanze':'🐒','kirpibaligi':'🐡','karincayiyen':'🐜','lemur':'🐒','kizilpanda':'🦊','yusufcuk':'🪰','kostebek':'🐾','kunduz':'🦫','leylek':'🦩','komodo':'🦎','atesbocegi':'✨','papagan':'🦜','sinekkusu':'🐦','devekusu':'🦤','fok':'🦭','mors':'🦭','pelikan':'🐦','salyangoz':'🐌','denizyildizi':'⭐','denizanasi':'🪼','yengec':'🦀','somon':'🐟','orka':'🐋','kakadu':'🦜','orangutan':'🦧','koala':'🐨','tavsan':'🐇','at':'🐴','tavuk':'🐔','orumcek':'🕷️','bozayi':'🐻','tilki':'🦊','piton':'🐍','karga':'🐦‍⬛','panda':'🐼','penguen':'🐧','kaplumbaga':'🐢','ornitorenk':'🦆','samur':'🦦','flamingo':'🦩','bocek':'🐛','kedi':'🐱','sifonafor':'🪼','sincap':'🐿️','balporsugu':'🦡','ahtapot':'🐙','zebra':'🦓','zurafa':'🦒','kopek':'🐶','ari':'🐝','balina':'🐋','kopekbaligi':'🦈','denizati':'🐴','fener':'🐟','aslan':'🦁','goril':'🦍','kanguru':'🦘','kirpi':'🦔','tembel':'🦥','bukalemun':'🦎','baykus':'🦉','yarasa':'🦇','ugur':'🐞','karinca':'🐜','kurbaga':'🐸','timsah':'🐊','deve':'🐫','tardigrad':'🔬','fil':'🐘','cita':'🐆','kutupayisi':'🐻‍❄️','yunus':'🐬','kelebek':'🦋','kartal':'🦅','kaplan':'🐯','kurt':'🐺','suaygiri':'🦛','gergedan':'🦏'}
idx=open(f'{R}/index.html',encoding='utf-8').read()
names={u:t for t,u in re.findall(r"\{t:'([^']*)',u:'([a-z0-9]+)/",idx)}
fot=json.loads(re.search(r'window\.FOTO=(\{.*\});',open(f'{R}/fotolar.js',encoding='utf-8').read(),re.S).group(1))
def tag(s):return '#'+re.sub(r'\s+','',s.lower().replace('İ','i').replace('I','ı'))
for slug in sys.argv[1:]:
    ad=names[slug];e=EMO.get(slug,'🐾')
    if not os.environ.get('GIRIS_YOK') and not os.path.exists(f'{O}/{slug}-giris.mp4'):
        subprocess.run(['python3',f'{U}/giris.py',slug,ad,f'{O}/{slug}-giris.mp4'],check=True)
    page=open(f'{R}/{slug}/index.html',encoding='utf-8').read()
    m=re.search(r'const TX=(\[.*?\]);',page,re.S) or re.search(r'"tx":\s*(\[.*?\])\s*[,}]',page,re.S);tx=json.loads(m.group(1)) if m else []
    k=next((i for i,l in enumerate(tx) if 'toparlay' in l.lower()),None)
    ozet=' '.join(tx[k:k+2]) if k is not None else ' '.join(tx[:2])
    ozet=re.sub(r'^Hadi toparlayalım!\s*','',ozet)
    ilk=tx[0] if tx else f'Sen bir {ad.lower()} olarak doğdun!'
    f=fot.get(slug)
    title=f"Sen Bir {ad} Olarak Doğdun! {e} | Çocuklar İçin Belgesel | Basitçe Hayvanlar"
    if len(title)>100:title=f"Sen Bir {ad} Olarak Doğdun! {e} | Basitçe Hayvanlar"
    desc=f"""{title}

{ilk}
{ozet}

{e} Bu belgeselde bir {ad.lower()} olarak dünyaya geliyor, büyüyor ve hayatının bütün maceralarını yaşıyorsun. Her bilgi kaynaklardan kontrol edildi!

Basitçe Hayvanlar: çocuklar için anlatımlı, animasyonlu hayvan belgeselleri. Düzenli olarak yeni hayvanlar ekleniyor.
🔔 Abone ol: @basitcehayvanlar
💬 Bir sonraki hangi hayvan olsun? Yorumlara yaz!
"""
    if f:desc+=f"\n📷 Gerçek fotoğraf: {f['a']}, {f['l']}, Wikimedia Commons ({f['p']})\n"
    desc+=f"\n{tag(ad)} #hayvanlar #çocuklariçin #belgesel #hayvanbelgeseli #basitçehayvanlar\n"
    open(f'{O}/{slug}-aciklama.txt','w',encoding='utf-8').write(desc);print(slug,'tamam')
subprocess.run(['python3',f'{U}/kapak.py',*sys.argv[1:]],check=True)
