#!/usr/bin/env python3
"""Ömür sesiyle sahne seslerini üretir. Kullanım: tts.py <klasör>  (klasörde ps.txt: her satır bir sahne)
Anahtar: ~/.el/key (yoksa ELEVEN_KEY ortam değişkeni). Anahtar ASLA depoya yazılmaz."""
import json,os,sys,urllib.request,concurrent.futures as cf,subprocess
d=sys.argv[1];os.makedirs(f'{d}/raw',exist_ok=True);os.makedirs(f'{d}/audio',exist_ok=True)
K=(open(os.path.expanduser('~/.el/key')).read().strip() if os.path.exists(os.path.expanduser('~/.el/key')) else os.environ['ELEVEN_KEY'])
VOICE='X6EHbOBe9sjpG7kyfrOA'  # Ömür - Warm, Calm & Deep Narrator
tx=[l.strip() for l in open(f'{d}/ps.txt',encoding='utf-8') if l.strip()];json.dump(tx,open(f'{d}/ps.json','w'),ensure_ascii=False)
def gen(i):
    p=f'{d}/raw/{i+1:02d}.mp3'
    if os.path.exists(p) and os.path.getsize(p)>5000: return i,'var'
    body=json.dumps({"text":tx[i],"model_id":"eleven_v4","voice_settings":{"stability":0.5,"similarity_boost":0.75}}).encode()
    r=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128",data=body,headers={"xi-api-key":K,"Content-Type":"application/json"})
    err=''
    for _ in range(3):
        try: open(p,'wb').write(urllib.request.urlopen(r,timeout=120).read());return i,'ok'
        except Exception as e: err=str(e)
    return i,'HATA '+err
with cf.ThreadPoolExecutor(3) as ex: res=list(ex.map(gen,range(len(tx))))
bad=[r for r in res if r[1].startswith('HATA')]
if bad: print('HATA',bad);sys.exit(1)
D=[]
for s in range(1,len(tx)+1):
    o=f'{d}/audio/f-{s:02d}.mp3'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{d}/raw/{s:02d}.mp3','-af','silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,atempo=1.1','-b:a','128k',o],check=True)
    D.append(round(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',o])),3))
json.dump(D,open(f'{d}/dur.json','w'))
r=[round(len(tx[i])/D[i],1) for i in range(len(tx))]
print('sahne',len(tx),'süre',round(sum(D)+0.6*len(D),1),'sn  oran min/max',min(r),max(r))
