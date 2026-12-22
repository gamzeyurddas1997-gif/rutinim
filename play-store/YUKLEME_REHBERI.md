# Rutinim: Çocuk Görev Takvimi — Play Store Yükleme Rehberi

Bu bilgisayarda Java / Android SDK kurulu olmadığı için, **Gülce** projesinde yaptığınız gibi **GitHub Actions** ile 2 dakikada imzalı `.aab` dosyasını otomatik üretebilirsiniz.

## 1. İmzalı `.aab` Dosyasını Üretme (GitHub Actions)
1. GitHub'da yeni bir depo oluşturun (ör. `gunluk-macera`).
2. `/Users/gamzeyilmaz/.gemini/antigravity/scratch/minik-gunum` klasöründeki tüm dosyaları bu depoya yükleyin (`.github/workflows/build-aab.yml` dâhil).
3. GitHub'da **Actions** sekmesine girin → **"Build Günlük Macera AAB"** çalışınca **Artifacts** bölümünden `gunluk-macera-release-aab.zip` dosyasını indirin.
4. İçinden çıkanlar:
   - `gunluk-macera-release.aab` → **Play Console'a yüklenecek dosya**
   - `upload-keystore.jks` ve `keystore-bilgisi.txt` → **MUTLAKA güvenli bir yere yedekleyin** (sonraki güncellemeler için gerekir).

## 2. Google Play Console'a Yükleme (Doğrudan ÜRETİM!)
1. Google Play Console'da **+ Uygulama oluştur** deyin:
   - Uygulama adı: **Rutinim: Çocuk Görev Takvimi**
   - Dil: **Türkçe**
   - Tür: **Uygulama** • **Ücretsiz**
2. **Kontrol paneli**ndeki kurulum görevlerini doldurun (metinler `MAGAZA_BILGILERI.md` içinde hazır):
   - Gizlilik politikası URL'si (`privacy-policy.html` dosyasını GitHub Pages'te yayınlayın)
   - Reklamlar: **Hayır, reklam içermiyor**
   - Veri güvenliği: **Veri toplamıyor**
   - Hedef kitle: **5 ve altı, 6–8, 9–12 yaş**
   - İçerik derecelendirmesi: **Tümü Hayır**
   - Mağaza girişi: `icon-512.png`, `feature-graphic-1024x500.png` + telefondan 2–4 ekran görüntüsü
3. **ÖNEMLİ — Kapalı teste değil doğrudan ÜRETİM'e yükleyin:**
   - Sol menü → **Test ve yayınla → Üretim → Yeni sürüm oluştur**
   - `gunluk-macera-release.aab` dosyasını sürükleyip bırakın.
   - **İleri → Kaydet → Genel bakışa git → Değişiklikleri incelemeye gönder** ✅
