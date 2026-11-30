# Basitçe Hayvanlar — üretim kılavuzu
Marka adı: **Basitçe Hayvanlar** (eski adı "Barış'ın Belgeselleri" artık kullanılmaz). Logo: index.html başındaki SVG.

Bu depo hem siteyi (GitHub Pages: https://hamzadiskaya.github.io/belgesel/) hem de belgesel üretim hattını tutar.
Kullanıcı: Hamza (Türkçe konuş). Oğlu Barış hayvanları ve bilimi seviyor. Belgeseller "Balina olarak doğdun" kanalı tarzında.

## Hikaye kuralları
- İkinci tekil şahıs: "Sen bir … olarak doğdun!" ile başla; finalde "Çünkü sen bir …sın!" ile bitir.
- Bilgiler hikayenin içine örülür. "Süper güç 1", "kural 2" gibi sayma/etiket YOK.
- Her yaşam evresinde hayvanın yaşı söylenir (1 aylık, 6 aylık, 2 yaşında…).
- Hedef süre ~6 dk: ~5.600–6.000 karakter, 55–65 satır. ps.txt'de HER SATIR BİR SAHNE.
- Sondan önce "Hadi toparlayalım!" diye 2 satırlık özet; varsa koruma/tehdit bölümü + çocukların yapabileceği bir şey.
- Final sahnesine çocuk karikatürü KOYMA (kullanıcı istemiyor). İnsan gerekiyorsa (kedi, köpek, bekçi, ölçek) basit insan çiz (`person()` örneklerde var).
- Bilgiler kaynakla doğrulanır (web araması). Tartışmalı bilgi yumuşatılır ("bilim insanları hâlâ araştırıyor").

## Hikaye kontrolcüsü (zorunlu)
Hikaye yazıldıktan sonra, hikayeyi YAZMAMIŞ ayrı bir ajan (Agent aracı, ucuz model yeterli) şunu yapar:
her bilgi cümlesini web aramasıyla kontrol eder, yanlış/abartılı olanları düzeltilmiş haliyle listeler, Türkçe dil ve çocuğa uygunluğu kontrol eder.
Düzeltmeler uygulanmadan seslendirmeye geçilmez. Kontrol raporu `<is>/kontrol.md` olarak saklanır.

## Ses
- ElevenLabs, ses: Ömür (voice_id X6EHbOBe9sjpG7kyfrOA), model eleven_v4, stability 0.5, similarity 0.75.
- Anahtar depoda DEĞİL. Kullanıcının Mac'inde: ~/Downloads/.pg/.elkey (device bridge ile stage et, ~/.el/key'e kopyala, chmod 600).
- `python3 uretim/tts.py <is>` → raw/, audio/f-NN.mp3 (sessizlik kırpılmış, %10 hızlandırılmış), dur.json, ps.json.
- Kredi kontrolü: kalan kredi < metnin karakter sayısı ise dur ve kullanıcıya söyle.

## Çizim (sahneler.js)
Motor: `uretim/motor/` (common.js yardımcıları, helpers.js: moon/stars/cam, frame.js: geçişler, kids.js). Örnekler: `uretim/ornekler/` (panda.js en yenisi, en iyi şablon).
sahneler.js şunları tanımlamalı:
- Hayvan çizim fonksiyonları (SVG string döndürür, `K` kontur rengi, `SW` kalınlık).
- `LBL(t)` seviye rozeti (GİRİŞ / SEVİYE n / FİNAL).
- Sahne fonksiyonları `sXxx(t)` → 1280×720 SVG içeriği. Zamanlama: `ST[i]` sahne i başlangıcı, `E(i)` bitişi, `W(i,'kelime')` kelimenin söylendiği an, `B(i)` kesme anı.
- Kartlar: `card(metin,x,y,boyut,t,başla,{until,bg})`, `big()`, `heart()`, `xmark()`, `tick()`, `qmark()`, `clock()`, `ruler()`, `ring()`, `pop()`, `ph()`, `lerp()`, `lc()`.
- `SH=[[0,sIlk],[B(n),sSonraki,'fade'|'push'|'iris'|'zoom'],…]` kurgu listesi.
- Özet sahnesi önceki sahnelerin küçük karelerini gösterir (REC dizisi, örneklere bak).
- İsteğe bağlı `kartResmi()` → ana sayfa kartı için 640×380 SVG (yoksa bilgi.json'daki `kapak` saniyesi kullanılır).
Kural: Kartlar üst üste binmesin (`until` kullan), metin ekranda okunur olsun, hayvan sahne ortasında net görünsün.

## Hat
```
is=/home/claude/is/<slug>   # çalışma klasörü (depoya girmez)
# 1) ps.txt yaz → kontrolcü ajan → düzelt
# 2) bilgi.json: {"ad":"Dev Panda","slug":"panda","dosya":"Panda","renk":"#b8f08a","kapak":6}
python3 uretim/tts.py $is
# 3) sahneler.js yaz (örnek: uretim/ornekler/panda.js)
python3 uretim/yap.py html $is      # hata yoksa [TOT,[]]
python3 uretim/yap.py kontrol $is   # st/sheet*.jpg'ye BAK, bozuk sahneleri düzelt (en fazla 1 tur)
python3 uretim/yap.py render $is    # ~8 dk; arka planda çalıştır, bitişi bekle
python3 uretim/yap.py yayinla $is   # site sayfası + kart
git add -A && git commit -m "Yeni belgesel: Sen Bir …" && git -c push.negotiate=true push origin main
```
## Ana sayfa kartı ve gerçek fotoğraf
Ana sayfadaki kartlar döner: ön yüz karikatür (`<slug>/kart.jpg`, yayinla üretir), arka yüz gerçek fotoğraf (`<slug>/gercek.jpg`), ikinci dokunuş videoyu açar.
Gerçek fotoğraf adımı (yayinla'dan sonra, push'tan önce):
1. `uretim/foto_mac.py`'yi Mac'e kopyala (device_bash heredoc) ve orada çalıştır: `python3 foto_mac.py <slug> "<bilimsel ad>"`
2. `/Users/gizembozkurt/Downloads/.pg/foto/<slug>-sheet.jpg` ve `<slug>-meta.json`'ı stage et, sheet'e BAK. Hayvan net, tek tür, ölü/doğal olmayan değil, siyasi/insan kalabalığı yok olanı seç.
3. Seçilen `<slug>-N.jpg`'yi stage et → `<slug>/gercek.jpg`. `fotolar.js`'deki window.FOTO'ya `"<slug>":{"a":artist,"l":lisans,"p":sayfa}` ekle.
Kart resmi bozuk/boş çıkarsa: `<slug>/index.html`'i aç, `frame(t)` ile güzel bir anı 640×360 ekran görüntüsü al.

mp4'ü kullanıcının Mac'ine yaz: SendUserFile → file_uuid → device_commit_files ~/Downloads/<Dosya>-Belgesel.mp4.
mp4'ler depoya GİRMEZ (site 1 GB sınırı). Sitede sadece oynatıcı + narration.mp3.

## YouTube (kanal: @basitcehayvanlar)
Her yeni belgesel için, yayinla + foto adımından sonra:
1. `python3 uretim/youtube.py <slug>` → /home/claude/is/youtube/<slug>-giris.mp4 (6 sn logo girişi, solda gerçek foto, sağda karikatür, Ömür sesli) <slug>-aciklama.txt ve <slug>-kapak.jpg (YouTube kapak fotoğrafı, 1280×720) (açıklamanın 1. satırı başlık: "Sen Bir … Olarak Doğdun! <emoji> | Çocuklar İçin Belgesel | Basitçe Hayvanlar").
2. Üçünü device_commit_files (stagedPath /mnt/user-data/outputs altına kopyalayıp) ile /Users/gizembozkurt/Downloads/.pg/yt/ içine yaz.
3. `uretim/youtube_mac.sh`'ı Mac'e kopyala ve `bash youtube_mac.sh <slug>:<Dosya>` çalıştır → ~/Downloads/YouTube/<Dosya>-YouTube.mp4 + <Dosya>-Aciklama.txt + <Dosya>-Kapak.jpg.
4. Shorts/Reels (dikey, 2 adet): `python3 uretim/shorts/hazirla.py <slug>:<Dosya>` → /home/claude/short/out/ klasörünü tar'la (<25 MB), /Users/gizembozkurt/Downloads/.pg/sh/ içine yaz, Mac'te YENİ bir klasöre aç (`.pg/sh/out-<slug>/`; silme izni yok, eski dosyaların üstüne yazılamaz); `uretim/shorts/short_mac.py`'yi oraya koy, içindeki `.pg/sh/out/` yolunu `sed -i` ile `.pg/sh/out-<slug>/` yap ve `cd ~/mnt/Downloads && python3 .pg/sh/out-<slug>/short_mac.py` çalıştır → ~/Downloads/Shorts/<Dosya>-Short-1/2.mp4 (her biri ~10 sn sürer; arka planda çalıştırma, ön planda bitir).
Açıklamadaki fotoğraf kaynak satırı ZORUNLU (CC lisansı). Videolar YouTube'da "çocuklara yönelik" işaretlenir (kullanıcı yükler).

## Sıra
`sira.md`: yapılacak hayvanlar. En üstteki "[ ]" alınır, bitince "[x]" + tarih yazılır.

## Tasarruf
Her belgesel temiz bir sohbette/oturumda. Kontrol görüntüsü az, render tek sefer. Gereksiz okuma yapma.
