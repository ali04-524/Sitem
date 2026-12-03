# Savage Bots içerik uyarlaması

Bu paket Lovable projesinin mevcut React/TanStack yapısını ve sayfa yerleşimini koruyarak hazırlanmıştır.

## Yapılanlar
- İletişim alanında örnek e-posta ve telefon kaldırıldı; `discord.gg/savagebots` görünür ve tıklanabilir yapıldı.
- Referanslar için Savage Bots Cloudflare Worker içindeki dokuz partner davet kodu kullanıldı.
- Referans sunucu adı, simgesi, bannerı ve yaklaşık üye/aktif sayıları Discord'un herkese açık davet API'sinden canlı alınacak şekilde bağlandı. API yanıt vermezse davet kartı genel adla gösterilir; uydurma sunucu adı veya sayı gösterilmez.
- Savage Bots kaynak sitesindeki logo ve bot görseli, Lovable tasarımındaki mevcut görsel alanlarına yerleştirildi.
- Ana başlık, tanıtım metni, toplu alım indirimi, işleyiş adımları, karşılaştırma maddeleri ve SSS kaynak site metinlerine göre güncellendi.
- Örnek referans sunucu adları, örnek telefon/e-posta ve sahte çevrimiçi/üye sayısı kaldırıldı.

## Doğrulama durumu
- Kaynak dosyalar ve görsel yolları kontrol edildi.
- `npm run build` çalıştırılamadı; projede `node_modules` yok ve Vite bağımlılığı kurulu değil.
- `tsc --noEmit` de `vite/client` ve `vitest/globals` tip paketleri bulunmadığı için tamamlanamadı.
- Bu nedenle paket henüz başarılı derleme veya tarayıcı testi geçmiş olarak işaretlenmemiştir. Bağımlılıklar kurulduktan sonra build ve tarayıcı testi yapılmalıdır.

## Cloudflare optimizasyonu
Ayrıntılar için `CLOUDFLARE_DEPLOY.md`. Bu ortamda internet erişimi olmadığından `npm install` / `vite build` çalıştırılamadı; ilk derlemeyi kendi bilgisayarında veya Cloudflare build'inde doğrula.
