"""Kullanım: hazirla.py <slug>:<Dosya> ... → /home/claude/short/out/<slug>-N/ + jobs.txt"""
import re,subprocess,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import sec
os.chdir(os.path.dirname(os.path.abspath(__file__)))
idx=open('/home/claude/belgesel/index.html',encoding='utf-8').read()
names={u:t for t,u in re.findall(r"\{t:'([^']*)',u:'([a-z0-9]+)/",idx)}
up=lambda t:t.replace('i','İ').replace('ı','I').upper()
jobs=[]
os.makedirs('/home/claude/short/out',exist_ok=True)
for arg in sys.argv[1:]:
    slug,d=arg.split(':')
    for k,(a,b) in enumerate(sec.sec(slug),1):
        ad=f'{slug}-{k}';subprocess.run(['python3','short.py',slug,str(a),str(b),f'SEN BİR<br>{up(names[slug])}!',ad],check=True,capture_output=True)
        jobs.append(f'{ad}:{d}:{d}-Short-{k}')
open('/home/claude/short/out/jobs.txt','w').write('\n'.join(jobs)+'\n');print(len(jobs))
