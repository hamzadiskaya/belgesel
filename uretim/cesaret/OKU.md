# Dikey Shorts "kısa dönem" serisi (ilk: Bal Porsuğunun Cesaret Günü, 2026-12-04)
- 1080×1920, ~2 dk, sahneler tamamen dikey tasarım (chars.js: özenli karakterler; scenes.js: sahneler + hareketli grafik).
- Sesler: anlatıcı Ömür (X6EHbOBe9sjpG7kyfrOA, hız 1.10); karakterler: Aslan = "Gizemli Bas" (OMPrkDOvnYasPecb05Rb), Yılan = "Gamze" (Hr3W7yWIljG9YBJn39oK), hız 1.05. metin.txt: `N|`, `A|`, `Y|` önekleri.
- Akış: tts.py → build.py (bp.html) → still.py (kontrol kareleri) → `node r30v.js bp.html v.mp4 0 99999` → ses karışımı (numpy: konuşma + sentez efekt + yumuşak müzik) → ASS karaoke altyazı → mp4.
- API anahtarında sound_generation izni yok; efektler numpy ile sentezlendi.

## 2. tur (2026-12-04): Ahtapot (kılık), Çita (hız), İmparator penguen (sabırlı baba)
- Ortak: lib.js (arka plan + hareketli grafik + runFrames), chars2.js (ahtapot, köpekbalığı, yengeç, çita, ceylan, sırtlan, penguen, yavru, su altı/kutup ortamları).
- Ses: tts.py <klasör> (N=Ömür, K=Metehan cPBqJ26VaZXIGAxXxtvc köpekbalığı, S=Ali Mad Man xROJDAAwVXltxzeQxuFL sırtlan, Y=The Kid qHjcDL87pelA6RkUz0Ij yavru).
- mix2.py <klasör> (sfx.json: geçiş, pop, efekt; müzik anahtarı/bpm) → mix.wav + sub.ass.
- build.py <klasör> → v.html → node ../bp/r30v.js (1080×1920) → ffmpeg ass + mix.
- Not: karakterleri altyazı bandının (y>1440) üstünde tut.
- Dev kalamar (2026-12-05, Barış'ın isteği): chars3.js (dev kalamar, kaşalot, derin deniz, denizanası, otobüs); kaşalot sesi B = Bariton king (KptSjXRPFHt1Dn4BqM8V).
- Yatay uzun belgesel (1920x1080, ~5 dk): build2.py <klasör> land, ttsL.py (anlatıcı hız 1.03), mix2L.py (yatay altyazı), r30h.js. İlk örnek: kalamarL (Dev Kalamar, 2026-12-05).
- Aksolotl (2026-12-13, Barış'ın isteği): chars4.js (aksolotl yabani/pembe, Soçimilko kanalı canalL, yüzey xochiL, sazan, tilapya, balıkçıl, yiyecekler, tank, pazar). Yatay, 4:44. Altyazıda Soçimilko → Xochimilco (sed).
