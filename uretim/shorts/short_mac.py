import json,subprocess,sys,os
os.chdir(os.path.expanduser('~/mnt/Downloads'));B=os.path.dirname(os.path.abspath(__file__)).replace(os.getcwd()+'/','')
B=os.path.relpath(os.path.dirname(os.path.abspath(__file__)))
os.makedirs('Shorts',exist_ok=True)
for line in open(f'{B}/jobs.txt'):
    line=line.strip()
    if not line:continue
    ad,dosya,isim=line.split(':');out=f'Shorts/{isim}.mp4'
    if os.path.exists(out) or not os.path.exists(f'{dosya}-Belgesel.mp4'):continue
    d=f'{B}/{ad}';P=json.load(open(f'{d}/plan.json'));S,E=P['S'],P['E'];L=E-S
    f=("[0:v]split[a][b];[a]scale=270:480:force_original_aspect_ratio=increase,crop=270:480,boxblur=7:2,eq=brightness=-0.12:saturation=1.2,scale=1080:1920[bg];"
       "[b]scale=1080:608[fg];[bg][fg]overlay=0:600[v0];[v0][1]overlay=0:0[v1];"
       f"[v1]ass={d}/sub.ass:fontsdir={B}/fonts[v];[0:a]afade=t=in:d=0.3,afade=t=out:st={L-0.8:.2f}:d=0.8[au]")
    tmp=f'Shorts/.{isim}.part.mp4'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(S),'-t',str(L),'-i',f'{dosya}-Belgesel.mp4','-i',f'{d}/ov.png','-filter_complex',f,'-map','[v]','-map','[au]','-t',str(L),'-r','30','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',tmp],check=True)
    os.rename(tmp,out);print(isim,round(L,1),flush=True)
