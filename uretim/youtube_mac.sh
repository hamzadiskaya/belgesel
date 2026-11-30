#!/bin/bash
# Mac'te çalışır (device_bash). ~/mnt/Downloads/.pg/yt/<slug>-giris.mp4 + <slug>-aciklama.txt hazır olmalı.
# Kullanım: bash youtube_mac.sh <slug>:<Dosya> [...]   örn. panda:Panda   (hızlı: girişi belgeselin ses ayarına göre kodlar, sonra kopyalayarak birleştirir)
cd "$HOME/mnt/Downloads" && mkdir -p YouTube .pg/yt/tmp
for p in "$@"; do s=${p%%:*}; d=${p##*:}
  [ -f "YouTube/$d-YouTube.mp4" ] && { echo "$d zaten var"; continue; }
  [ -f "$d-Belgesel.mp4" ] || { echo "$d-Belgesel.mp4 YOK"; continue; }
  ch=$(ffprobe -v error -select_streams a:0 -show_entries stream=channels -of csv=p=0 "$d-Belgesel.mp4"); sr=$(ffprobe -v error -select_streams a:0 -show_entries stream=sample_rate -of csv=p=0 "$d-Belgesel.mp4")
  ffmpeg -y -loglevel error -i ".pg/yt/$s-giris.mp4" -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r 30 -c:a aac -b:a 160k -ac "$ch" -ar "$sr" -video_track_timescale 15360 ".pg/yt/tmp/$s-i.mp4"
  ffmpeg -y -loglevel error -i "$d-Belgesel.mp4" -c copy -video_track_timescale 15360 ".pg/yt/tmp/$s-b.mp4"
  printf "file '%s'\nfile '%s'\n" "$PWD/.pg/yt/tmp/$s-i.mp4" "$PWD/.pg/yt/tmp/$s-b.mp4" > ".pg/yt/tmp/$s.txt"
  ffmpeg -y -loglevel error -f concat -safe 0 -i ".pg/yt/tmp/$s.txt" -c copy -movflags +faststart "YouTube/$d-YouTube.mp4" && cp ".pg/yt/$s-aciklama.txt" "YouTube/$d-Aciklama.txt" && { [ -f ".pg/yt/$s-kapak.jpg" ] && cp ".pg/yt/$s-kapak.jpg" "YouTube/$d-Kapak.jpg"; true; } && echo "$d tamam"
done
