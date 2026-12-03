# Dikey Shorts "kısa dönem" serisi (ilk: Bal Porsuğunun Cesaret Günü, 2026-12-04)
- 1080×1920, ~2 dk, sahneler tamamen dikey tasarım (chars.js: özenli karakterler; scenes.js: sahneler + hareketli grafik).
- Sesler: anlatıcı Ömür (X6EHbOBe9sjpG7kyfrOA, hız 1.10); karakterler: Aslan = "Gizemli Bas" (OMPrkDOvnYasPecb05Rb), Yılan = "Gamze" (Hr3W7yWIljG9YBJn39oK), hız 1.05. metin.txt: `N|`, `A|`, `Y|` önekleri.
- Akış: tts.py → build.py (bp.html) → still.py (kontrol kareleri) → `node r30v.js bp.html v.mp4 0 99999` → ses karışımı (numpy: konuşma + sentez efekt + yumuşak müzik) → ASS karaoke altyazı → mp4.
- API anahtarında sound_generation izni yok; efektler numpy ile sentezlendi.
