# Basitçe Hayvanlar — üretim kılavuzu
Marka adı: **Basitçe Hayvanlar** (eski adı "Barış'ın Belgeselleri" artık kullanılmaz). Logo: index.html başındaki SVG.

Bu depo hem siteyi (GitHub Pages: https://hamzadiskaya.github.io/belgesel/) hem de belgesel üretim hattını tutar.
Kullanıcı: Hamza (Türkçe konuş). Oğlu Barış hayvanları ve bilimi seviyor. Belgeseller "Balina olarak doğdun" kanalı tarzında.

## Hikaye kuralları ve yazarlar (2026-12-20'den itibaren)
Hikayeleri artık ana oturum DEĞİL, 3 yazar ajanından biri yazar (Agent aracı, model sonnet). Profiller: `uretim/yazarlar/` (ortak.md + kasif.md / bilimkurdu.md / masalci.md).
- Yazar hem ortak.md'yi hem kendi profilini okur, web'den araştırır, `<is>/ps.txt` + `kaynaklar.md` + `notlar.md` yazar.
- Süre: malzeme yetiyorsa 8–10 dk (7.000–9.000 karakter, 75–100 satır); azsa 6 dk'ya inebilir.
- Akış: yazar → bilgi kontrolcüsü (haiku, kontrol.md) → YÖNETİCİ (sonnet, `uretim/yazarlar/yonetici.md`; düzeltmeleri uygular, ps.txt son hal, rapor yonetici.md) → kullanıcı onayı.
- Seslendirme kullanıcı "seslendir" diyene kadar YAPILMAZ (ElevenLabs kredisi bekleniyor).
- Final sahnesine çocuk karikatürü KOYMA. İnsan gerekiyorsa basit insan çiz (`person()` örneklerde var).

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

## Hareket (Hamza'nın özel ricası, 2026-12-21)
Videolar 'resim slaytı' gibi durmasın: libL.js camMove her sahnede yavaş zoom/kaydırma yapar, girişte (ST[1]'e kadar) güçlü zoom-out. Her yeni belgeselde ilk sahnede hayvan GİRİŞ animasyonu olsun (koşarak/uçarak/yüzerek ekrana girsin), sahnelerde hayvanlar yürüsün/zıplasın/dönsün; sabit duran karakterden kaçın.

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
4. Shorts/Reels (dikey, 3 BÖLÜM, her biri ~1,5–2 dk, karaoke altyazı): `python3 uretim/shorts/hazirla.py <slug>:<Dosya>` → /home/claude/s2/out/ (fonts/ klasörüne uretim/font/Baloo2.ttf kopyala, short_mac.py'yi de koy) + `python3 uretim/shorts/aciklama.py` → /home/claude/s2/txt/. out/'u tar'la (<25 MB), Mac'te YENİ klasöre aç (`.pg/s2/<slug>/`), `cd ~/mnt/Downloads && python3 .pg/s2/<slug>/short_mac.py` (ön planda; bölüm başına ~45 sn) → ~/Downloads/Shorts/<Dosya>-Bolum-1/2/3.mp4; txt'leri de Shorts/ içine aç. Aynı video hem YouTube Shorts hem Instagram Reels.
Açıklamadaki fotoğraf kaynak satırı ZORUNLU (CC lisansı). Videolar YouTube'da "çocuklara yönelik" işaretlenir (kullanıcı yükler).

## Sıra
`sira.md`: yapılacak hayvanlar. En üstteki "[ ]" alınır, bitince "[x]" + tarih yazılır.

## Tasarruf
Her belgesel temiz bir sohbette/oturumda. Kontrol görüntüsü az, render tek sefer. Gereksiz okuma yapma.
