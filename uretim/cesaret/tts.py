import json,urllib.request,os,subprocess
K=open(os.path.expanduser('~/.el/key')).read().strip()
import sys
V={'N':('X6EHbOBe9sjpG7kyfrOA',0.5,1.10),'K':('cPBqJ26VaZXIGAxXxtvc',0.35,1.05),'S':('xROJDAAwVXltxzeQxuFL',0.3,1.05),'Y':('qHjcDL87pelA6RkUz0Ij',0.35,1.0),'B':('KptSjXRPFHt1Dn4BqM8V',0.4,1.0)}
os.chdir(sys.argv[1])
os.makedirs('raw',exist_ok=True);os.makedirs('aud',exist_ok=True)
L=[l.split('|',1) for l in open('metin.txt',encoding='utf-8').read().splitlines() if l.strip()]
dur=[]
for i,(sp,tx) in enumerate(L):
    vid,stab,sp_=V[sp];raw=f'raw/{i:02d}.mp3';out=f'aud/{i:02d}.wav'
    if not os.path.exists(raw):
        b=json.dumps({'text':tx,'model_id':'eleven_v4','language_code':'tr','voice_settings':{'stability':stab,'similarity_boost':0.75}}).encode()
        r=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{vid}?output_format=mp3_44100_128',data=b,headers={'xi-api-key':K,'Content-Type':'application/json'})
        open(raw,'wb').write(urllib.request.urlopen(r,timeout=120).read())
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',raw,'-af',f'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo={sp_}','-ar','44100','-ac','1',out],check=True)
    d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out],capture_output=True,text=True).stdout)
    dur.append(round(d,3));print(i,sp,round(d,2))
json.dump({'sp':[s for s,_ in L],'tx':[t for _,t in L],'dur':dur},open('ps.json','w'),ensure_ascii=False)
print('toplam',round(sum(dur)+0.55*len(dur),1))
