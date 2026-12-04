# Admin paneli kurulumu (/admin)

Giriş: Discord OAuth (yalnızca `ADMIN_DISCORD_IDS` listesindeki hesaplar). Veri: Cloudflare KV (`CONTENT_KV`).

## 1) Discord uygulaması
1. discord.com/developers/applications → uygulaman → **OAuth2**.
2. **Redirects** kısmına ekle: `https://SITE-ADRESIN/admin/auth/callback`
   (yerelde test için ayrıca `http://localhost:8787/admin/auth/callback`).
3. **Client ID** ve **Client Secret** değerlerini not al.

## 2) Yönetici ID'leri
Discord > Ayarlar > Gelişmiş > Geliştirici Modu aç → profiline sağ tık → **Kullanıcı ID'sini kopyala**.

## 3) wrangler.jsonc
`vars` içindeki `DISCORD_CLIENT_ID` ve `ADMIN_DISCORD_IDS` değerlerini doldur (birden fazla kişi: virgülle ayır).

## 4) Gizli değerler (repoya YAZMA)
Cloudflare > Workers > (worker) > Settings > Variables and Secrets > **Add (Secret)**:
- `DISCORD_CLIENT_SECRET` = Discord'daki Client Secret
- `SESSION_SECRET` = rastgele uzun metin (`openssl rand -hex 32`)

Komutla: `npx wrangler secret put DISCORD_CLIENT_SECRET` ve `npx wrangler secret put SESSION_SECRET`.

## 5) KV
`wrangler.jsonc` içinde `kv_namespaces` `id`'siz bırakıldı; Wrangler ilk deploy'da oluşturmayı dener.
Hata verirse elle: `npx wrangler kv namespace create CONTENT_KV` → çıkan `id`'yi `kv_namespaces` içine `"id": "..."` olarak ekle.

## 6) Deploy ve giriş
`npm install && npm run deploy` (ya da GitHub push) → `https://SITE-ADRESIN/admin`.

## Yerel test
`.dev.vars` dosyası oluştur (gitignore'da):
```
DISCORD_CLIENT_SECRET=...
SESSION_SECRET=...
```
Sonra `npm run build && npx wrangler dev` (`vite dev`'de KV olmaz; site varsayılan içerikle çalışır).

## Bilmen gerekenler
- Kaydedilen değişiklik siteye ~30 sn içinde yansır (edge önbelleği + KV).
- İki yönetici aynı anda düzenlerse ikincisi "çakışma" uyarısı alır; sayfayı yenileyip tekrar dener.
- Panel "Geçmiş" sekmesinde son 50 değişikliği ve **önceki sürüme dön** düğmesini gösterir.
- Bir ID'yi `ADMIN_DISCORD_IDS`'ten silersen o kişinin oturumu anında düşer.
- Panelden girilen metinler sitenin İngilizce modunda çevrilmez.
