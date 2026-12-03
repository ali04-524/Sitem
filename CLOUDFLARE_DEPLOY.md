# Cloudflare'e yayınlama

Proje Cloudflare **Workers (Static Assets)** için hazırlandı. `vite build` Nitro ile `.output/` üretir
(`server/index.mjs` = Worker, `public/` = statik dosyalar).

## Yöntem 1 — GitHub bağlantısı (önerilen)
1. Projeyi GitHub'a yükle.
2. Cloudflare > Workers & Pages > Create > **Import a repository**.
3. Ayarlar:
   - Build command: `bun install && bun run build` (veya `npm install && npm run build`)
   - Deploy command: `npx wrangler deploy`
   - Node sürümü: 22 (ortam değişkeni `NODE_VERSION=22`)
4. Her `git push` otomatik yayınlanır.

## Yöntem 2 — Bilgisayardan
```sh
npm install
npx wrangler login
npm run deploy
```

## Notlar
- `/api/references` Discord davet bilgilerini edge'de 10 dk cache'ler (ziyaretçi başına Discord isteği yok).
- `public/_headers` hash'li dosyalara 1 yıl cache + güvenlik başlıkları ekler.
- Güvenlik başlıkları HTML yanıtları için `src/server.ts` içinde de ekleniyor.
- `wrangler.jsonc` içindeki `name` alanını istediğin Worker adıyla değiştir.
- Özel alan adı: Workers > (worker adı) > Settings > Domains & Routes.
- Cloudflare panelinde sıkıştırma (Brotli/Gzip) otomatik; kodda sıkıştırma ekleme.
