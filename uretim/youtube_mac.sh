#!/bin/bash
# Mac'te çalışır (device_bash). ~/mnt/Downloads/.pg/yt/<slug>-giris.mp4 + <slug>-aciklama.txt hazır olmalı.
# Kullanım: bash youtube_mac.sh <slug>:<Dosya> [...]   örn. panda:Panda
cd "$HOME/mnt/Downloads" && mkdir -p YouTube
for p in "$@"; do s=${p%%:*}; d=${p##*:}
  [ -f "YouTube/$d-YouTube.mp4" ] && { echo "$d zaten var"; continue; }
  [ -f "$d-Belgesel.mp4" ] || { echo "$d-Belgesel.mp4 YOK"; continue; }
  ffmpeg -y -loglevel error -i ".pg/yt/$s-giris.mp4" -i "$d-Belgesel.mp4" -filter_complex "[0:v]fps=30,scale=1920:1080,setsar=1[v0];[1:v]fps=30,scale=1920:1080,setsar=1[v1];[0:a]aformat=sample_rates=44100:channel_layouts=stereo[a0];[1:a]aformat=sample_rates=44100:channel_layouts=stereo[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 20 -c:a aac -b:a 160k -movflags +faststart "YouTube/$d-YouTube.mp4" && cp ".pg/yt/$s-aciklama.txt" "YouTube/$d-Aciklama.txt" && echo "$d tamam"
done
