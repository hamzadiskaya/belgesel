import json,numpy as np,wave,subprocess,sys
SR=44100;d=sys.argv[1]
ps=json.load(open(f'{d}/ps.json'));D=ps['dur'];TX=ps['tx'];SP=ps['sp']
ST=[];s=0.4
for x in D: ST.append(s);s+=x+0.55
TOT=s+1.2
def W(i,sub):k=max(0,TX[i].find(sub));return ST[i]+D[i]*k/len(TX[i])
N=int(TOT*SR)+SR
voice=np.zeros(N);fx=np.zeros(N);mus=np.zeros(N)
def rd(f):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(raw,dtype=np.float32).astype(float)
for i in range(len(D)):
    a=rd(f'{d}/aud/{i:02d}.wav');p=int(ST[i]*SR);voice[p:p+len(a)]+=a
def add(buf,t,x,g=1.0):
    p=int(t*SR);n=min(len(x),len(buf)-p);buf[p:p+n]+=x[:n]*g
tt=lambda dd:np.arange(int(dd*SR))/SR
rng=np.random.default_rng(2)
def env(dd,a=0.01,r=0.2):t=tt(dd);return np.clip(np.minimum(1,t/a)*np.minimum(1,(dd-t)/r),0,1)
def lp(x,k):return np.convolve(x,np.ones(k)/k,'same')
def whoosh(dd=0.45):
    n=rng.standard_normal(int(dd*SR));t=tt(dd);out=lp(n,12)-lp(n,60);return out/np.abs(out).max()*np.sin(np.pi*t/dd)**2
def pop(f0=900,dd=0.12):t=tt(dd);f=f0*np.exp(-t*18);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*30)
def puff(dd=0.6):n=lp(rng.standard_normal(int(dd*SR)),60);n/=np.abs(n).max();return n*np.exp(-tt(dd)*5)
def wind(dd):n=lp(rng.standard_normal(int(dd*SR)),300);n/=np.abs(n).max();t=tt(dd);return n*(0.6+0.4*np.sin(2*np.pi*0.3*t))*env(dd,1,1.5)
def crack():return np.concatenate([np.diff(rng.standard_normal(1500),prepend=0)*np.exp(-np.arange(1500)/300),np.zeros(3000),np.diff(rng.standard_normal(1500),prepend=0)*np.exp(-np.arange(1500)/300)])*0.6
def ding():t=tt(1.5);return (np.sin(2*np.pi*1318*t)+0.6*np.sin(2*np.pi*1760*t)+0.4*np.sin(2*np.pi*2637*t))*np.exp(-t*3)/2
def bubbles(dd):
    out=np.zeros(int(dd*SR))
    for k in range(int(dd*6)):
        p=int(rng.uniform(0,dd-0.1)*SR);b=pop(rng.uniform(500,1400),0.08);out[p:p+len(b)]+=b[:len(out)-p]
    return out
cfg=json.load(open(f'{d}/sfx.json'))
for t0 in cfg['scenes']: add(fx,ST[t0]-0.4,whoosh(),0.35)
for i,w in cfg['pops']: add(fx,W(i,w),pop(),0.33)
for kind,i,w,dd,g in cfg.get('fx',[]):
    t0=W(i,w)
    x={'puff':lambda:puff(dd),'wind':lambda:wind(dd),'crack':crack,'whoosh':lambda:whoosh(dd),'bubbles':lambda:bubbles(dd),'ding':ding}[kind]()
    add(fx,t0,x,g)
add(fx,ST[-1]+0.1,ding(),0.35)
# müzik
notes=[0,4,7,9,12,9,7,4];base=[x*cfg.get('key',1.0) for x in [261.63,220.0,174.61,196.0]]
bpm=cfg.get('bpm',96);beat=60/bpm;t=0;k=0
while t<TOT:
    root=base[(k//16)%4];f=root*2**(notes[k%8]/12);dd=0.5
    x=np.sin(2*np.pi*f*tt(dd))*np.exp(-tt(dd)*7)+0.3*np.sin(2*np.pi*f*2*tt(dd))*np.exp(-tt(dd)*10)
    add(mus,t,x,0.5)
    if k%4==0: add(mus,t,np.sin(2*np.pi*root/2*tt(1.0))*np.exp(-tt(1.0)*3),0.5)
    t+=beat/2;k+=1
mus*=np.clip(np.minimum(np.arange(N)/SR/1.5,(TOT-np.arange(N)/SR)/2.0),0,1)
venv=np.convolve(np.abs(voice),np.ones(4410)/4410,'same');duck=1-0.55*np.clip(venv*12,0,1)
mix=voice+fx*0.9+mus*0.09*duck;mix=mix/max(1,np.abs(mix).max()/0.95)
pcm=(np.clip(mix,-1,1)*32767).astype(np.int16)
with wave.open(f'{d}/mix.wav','wb') as w: w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(pcm.tobytes())
# ASS
def ts(x):h=int(x//3600);m=int(x%3600//60);s=x%60;return f'{h}:{m:02d}:{s:05.2f}'
st=cfg['styles']
hd=f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: N,Baloo 2,58,&H00FFFFFF,&H00FFFFFF,&H00161A1D,&H96000000,1,0,0,0,100,100,0,0,1,6,2,2,160,160,48,1
"""+''.join(f"Style: {k},Baloo 2,60,{v[0]},{v[0]},&H00161A1D,&H96000000,1,0,0,0,100,100,0,0,1,6,2,2,160,160,48,1\n" for k,v in st.items())+"""Style: L,Baloo 2,40,&H00FFFFFF,&H00FFFFFF,&H00161A1D,&H96000000,1,0,0,0,100,100,0,0,1,5,2,2,160,160,190,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
ev=[]
for k in range(len(TX)):
    sp=SP[k];w=TX[k].split(' ');L=len(TX[k]);pos=0;t0=ST[k];T=D[k]
    if sp!='N': ev.append(f'Dialogue: 1,{ts(t0)},{ts(t0+T+0.45)},L,,0,0,0,,{st[sp][1]}')
    for j,wd in enumerate(w):
        ws=t0+T*pos/L;pos+=len(wd)+1;we=t0+T*min(pos,L)/L
        if j==len(w)-1:we=t0+T+0.45
        hl='&H2BE6FF&' if sp=='N' else '&HFFFFFF&'
        parts=[(f'{{\\c{hl}\\fscx114\\fscy114}}{x}{{\\r}}' if i==j else x) for i,x in enumerate(w)]
        ev.append(f'Dialogue: 0,{ts(ws)},{ts(we)},{sp},,0,0,0,,'+' '.join(parts))
open(f'{d}/sub.ass','w',encoding='utf-8').write(hd+'\n'.join(ev)+'\n')
print(d,'ok',round(TOT,2))
