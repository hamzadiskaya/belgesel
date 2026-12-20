import sys,json,subprocess,os
s=sys.argv[1];d=f'/home/claude/s3/{s}';os.makedirs(f'{d}/aud',exist_ok=True)
L=[l.strip() for l in open(f'/home/claude/is/{s}/ps.txt',encoding='utf-8') if l.strip()]
open(f'{d}/metin.txt','w').write('\n'.join('N|'+l for l in L)+'\n')
dur=[]
for i,tx in enumerate(L):
    out=f'{d}/aud/{i:02d}.wav';src=f'/home/claude/gecici/w_{s}/{i:02d}.wav'
    raw=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src],capture_output=True,text=True).stdout)
    f=max(0.8,min(2.0,raw/max(0.8,len(tx)/16.9)))
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-af',f'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo={f:.3f}','-ar','44100','-ac','1',out],check=True)
    dur.append(round(float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out],capture_output=True,text=True).stdout),3))
json.dump({'sp':['N']*len(L),'tx':L,'dur':dur,'gecici':True},open(f'{d}/ps.json','w'),ensure_ascii=False)
print(s,len(L),round(sum(dur)+0.55*len(L),1))
