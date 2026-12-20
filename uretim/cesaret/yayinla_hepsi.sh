#!/bin/bash
# kullanım: yayinla_hepsi.sh <slug> <Ad> <kart-ifadesi> <renk>
set -e
s=$1; A=$2; KE=$3; C=$4
cd /home/claude/s3/$s
printf "file p1.mp4\nfile p2.mp4\n" > l.txt
ffmpeg -y -v error -f concat -safe 0 -i l.txt -i mix.wav -vf "ass=sub.ass:fontsdir=../fonts" -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 22 -c:a aac -b:a 160k -shortest "$A-Belgesel.mp4"
cd /home/claude/belgesel
python3 /home/claude/s3/site_sayfa.py /home/claude/s3/$s $s "Sen Bir $A"
python3 /home/claude/s3/kart.py $s "$KE"
cp /home/claude/foto/$s.jpg $s/gercek.jpg; chmod 644 $s/gercek.jpg
python3 - <<E
import json
m=json.load(open('/home/claude/foto/meta.json'))['$s']
s=open('fotolar.js').read()
if '"$s":' not in s: s=s.replace('window.FOTO={','window.FOTO={"$s":'+json.dumps(m,ensure_ascii=False)+',',1);open('fotolar.js','w').write(s)
h=open('index.html').read()
if "u:'$s/" not in h: h=h.replace("// YENI-KART\n","// YENI-KART\n{t:'$A',u:'$s/?v=1',c:'$C',b:'#fff',img:'$s/kart.jpg',new:1},\n",1);open('index.html','w').write(h)
E
GIRIS_YOK=1 python3 uretim/youtube.py $s | tail -1
mkdir -p uretim/cesaret/$s && cp /home/claude/s3/$s/scenes.js /home/claude/s3/$s/sfx.json uretim/cesaret/$s/
cp "/home/claude/s3/$s/$A-Belgesel.mp4" "/mnt/user-data/outputs/${A// /}-YouTube-GeciciSes.mp4"
cp /home/claude/is/youtube/$s-kapak.jpg "/mnt/user-data/outputs/${A// /}-Kapak.jpg"
cp /home/claude/is/youtube/$s-aciklama.txt "/mnt/user-data/outputs/${A// /}-Aciklama.txt"
ffprobe -v error -show_entries format=duration -of csv=p=0 "/mnt/user-data/outputs/${A// /}-YouTube-GeciciSes.mp4"
