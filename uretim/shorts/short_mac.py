import json,subprocess,sys,os
os.chdir(os.path.expanduser('~/mnt/Downloads'))
for line in open('.pg/sh/out/jobs.txt'):
    line=line.strip()
    if not line:continue
    ad,dosya,isim=line.split(':');out=f'Shorts/{isim}.mp4'
    if os.path.exists(out) or not os.path.exists(f'{dosya}-Belgesel.mp4'):continue
    d=f'.pg/sh/out/{ad}';P=json.load(open(f'{d}/plan.json'))
    S,E=P['S'],P['E'];L=E-S
    ins=['-ss',str(S),'-t',str(L),'-i',f'{dosya}-Belgesel.mp4','-i',f'{d}/ov.png']
    for i in range(len(P['caps'])):ins+=['-i',f'{d}/c{i}.png']
    f="[0:v]split[a][b];[a]scale=270:480:force_original_aspect_ratio=increase,crop=270:480,boxblur=7:2,eq=brightness=-0.12:saturation=1.2,scale=1080:1920[bg];[b]scale=1080:608[fg];[bg][fg]overlay=0:600[v0];[v0][1]overlay=0:0[w0]"
    last='w0'
    for i,(a,b) in enumerate(P['caps']):
        f+=f";[{last}][{i+2}]overlay=0:1222:enable='between(t,{a},{b})'[w{i+1}]";last=f'w{i+1}'
    f+=f";[0:a]afade=t=in:d=0.3,afade=t=out:st={L-0.8:.2f}:d=0.8[au]"
    tmp=out+'.part.mp4'
    subprocess.run(['ffmpeg','-y','-loglevel','error',*ins,'-filter_complex',f,'-map',f'[{last}]','-map','[au]','-t',str(L),'-r','30','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',tmp],check=True)
    os.rename(tmp,out);print(isim,round(L,1),flush=True)
