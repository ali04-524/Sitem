export type SiteLanguage = "tr" | "en";

const EN: Record<string, string> = {
  "Ana Sayfa":"Home", "Paketler":"Packages", "Nasıl?":"How it works", "Referanslar":"References", "Ekip":"Team", "Güncelleme":"Updates", "SSS":"FAQ",
  "Paketleri incele":"View packages", "Giriş Yap":"Sign in", "Para birimini değiştir":"Change currency", "Menü":"Menu",
  "Bot paketleri":"Bot packages", "Haftalık, aylık, yıllık veya sınırsız planı seç — istediğin satıra tıklayıp hemen talep oluştur.":"Choose a weekly, monthly, yearly or lifetime plan — select a row to view the details.",
  "Haftalık":"Weekly", "Aylık":"Monthly", "Yıllık":"Yearly", "Sınırsız":"Lifetime", "YAKINDA":"COMING SOON", "Talebi Gönder":"Send request",
  "Discord Kullanıcı Adın":"Your Discord username", "Sunucu Adı":"Server name", "Discord sunucu adın":"Your Discord server name", "Talebi Gönder":"Send request",
  "Koruma logu böyle düşer":"See how protection logs appear", "Yetkisiz ban, kanal ve rol işlemleri Discord'da net embed ile görünür — panel sadece limitleri tutar.":"Unauthorized ban, channel and role actions appear in clear Discord embeds — the panel manages the limits.",
  "Daha fazlasını gör":"Learn more", "Destek kanalı anında açılır":"Support opens instantly", "Konu seçimi sonrası özel kanal, claim ve transcript Discord'da; süreç şeffaf kalır.":"A private channel, claim and transcript are created in Discord after selecting a topic.",
  "Pack çıktısı tutarlı görünür":"Consistent pack output", "Paketleri incele":"View packages", "Bot sistemleri":"Bot systems", "Hazırsan paketini seç":"Choose your package", "Discord'da sor":"Ask on Discord",
  "Kategori seçin":"Choose a category", "Kurulum yardımı":"Setup help", "Ödeme / fatura":"Payment / invoice", "Hata bildirimi":"Report an issue", "Kurulum ekibi ortalama 3 dk içinde yanıt verir.":"Our setup team usually replies within 3 minutes.", "Fatura ve paket yükseltme işlemleri aynı gün tamamlanır.":"Billing and plan upgrades are handled the same day.", "Geliştirici ekibi logları inceleyip anında müdahale eder.":"Our development team reviews the logs and responds promptly.",
  "Bot ve panel hakkında kısa yanıtlar.":"Quick answers about the bots and panel.", "Botlar nerede çalışıyor?":"Where do the bots run?", "Kendi bilgisayarında, panel açık olduğu sürece. 7/24 çalışsın istersen Linux VPS veya bot hosting üzerinde panelsiz çalıştırabilirsin.":"On your computer while the panel is running. For 24/7 operation, you can use a Linux VPS or bot hosting.",
  "Lisansım başka bilgisayarda çalışır mı?":"Will my license work on another computer?", "Hayır. Lisans, panelin gösterdiği bilgisayar koduna özel üretilir. Bilgisayar değiştirirsen Discord'dan bize yaz, yeni koda aktaralım.":"No. The license is tied to the device code shown in the panel. Contact us on Discord if you change computers.",
  "Toplu alımda indirim var mı?":"Is there a bulk discount?", "Evet. İki veya daha fazla bot aldığında toplam fiyattan %20 indirim yapılır.":"Yes. Get 20% off the total when purchasing two or more bots.", "Sonradan bot ekleyebilir miyim?":"Can I add bots later?", "Evet. Yeni botu aldığında lisansına eklenir, panelde kilidi birkaç dakika içinde açılır. Yeni anahtar girmen gerekmez.":"Yes. The new bot is added to your license and unlocked in the panel within minutes.",
  "Destek talebi kurallarına uyun":"Follow the support request rules", "Sorununuzla eşleşen kategoriyi seçin":"Choose the category that matches your issue", "Yetkililer sırayla ilgilenecek":"Our staff will assist you in order", "Aktif":"Active", "Bağlantılar":"Links", "Başvuru panelden onaylandı.":"The application was approved in the panel.", "Destek saatleri":"Support hours", "Destek sistemi":"Support system", "Birlikte çalıştığımız sunucular":"Servers we work with", "Güncelleme Notları":"Changelog", "Hazır bot":"Ready-made bot", "Kurulum":"Setup", "Resmî Discord sunucusu":"Official Discord server", "Referanslar":"References", "Savage Bots partner sunucusu":"Savage Bots partner server", "Whitelist onay":"Allowlist approval", "Whitelist aktif · ekip: LSPD":"Allowlist active · team: LSPD", "Yasal":"Legal", "Özellik":"Feature", "İletişim":"Contact", "Gizlilik Politikası":"Privacy Policy", "Kullanım Şartları":"Terms of Service", "Mesafeli Satış Sözleşmesi":"Distance Sales Agreement", "İade & İptal Koşulları":"Refund & Cancellation Policy", "Satın alma, kurulum desteği, güncelleme duyuruları ve lisans işlemleri":"Purchases, setup support, update announcements and license services", "Yetkili yazmasını beklemeden sorununuzu anlatın.":"Describe your issue without waiting for a moderator to message you.", "Yetkili / developer sağ tık ban yaptı. Ceza uygulanmadı.":"A moderator / developer used right-click ban. No penalty was applied.", "Koruma aktivitesi":"Protection activity", "Destek kanalı anında açılır":"Support channel opens instantly", "Pack çıktısı tutarlı görünür":"Consistent pack output", "Bot sistemleri":"Bot systems", "Bot paketleri":"Bot packages", "Paketleri incele":"View packages", "Ana Sayfa":"Home", "Nasıl?":"How it works", "Ekip":"Team", "Güncelleme":"Updates", "Savage Bots · Botlar":"Savage Bots · Bots", "Satın alma kategorisinden ticket aç; istediğin botları ve lisans süresini belirt.":"Open a ticket under Purchases and specify the bots and license period you want.", "Paneli indir ve gösterilen bilgisayar kodunu Discord üzerinden ekibe ilet.":"Download the panel and send the displayed device code to the team via Discord.", "Lisans anahtarını panele gir, bot tokenlerini ekle ve botlarını başlat.":"Enter your license key, add your bot tokens and start your bots.",
  "Çerez ayarları":"Cookie settings", "Tek panelde sekiz bot":"Eight bots in one panel", "Bot":"Bot", "Koruma":"Protection", "Kayıt":"Logs", "Destek":"Support", "Çekiliş":"Giveaway", "Mesai":"Work shifts", "Eğlence":"Entertainment", "Güvenli listede":"On allowlist", "Sağ tık ban":"Right-click ban", "Yetkili":"Moderator", "Hedef":"Target", "Durum":"Status", "Açan:":"Opened by:", "Kategori:":"Category:", "Beklemede":"Pending", "Ticketi kapat":"Close ticket", "Sahiplen":"Claim", "Yedek al":"Back up", "Mesaj gelince bildir":"Notify on reply", "Savage Bots Destek Ekibi":"Savage Bots Support Team", "Satın alma, kurulum desteği, güncelleme duyuruları ve lisans işlemleri":"Purchases, setup support, update announcements and license services", "Satın al, panelden kur, Discord'da canlıya al.":"Purchase, set up in the panel and go live on Discord.", "Discord'a katıl, ticket aç":"Join Discord and open a ticket", "Paneli indir, bilgisayar kodunu gönder":"Download the panel and send your device code", "Anahtarı gir, botları başlat":"Enter your key and start the bots", "Bu site temel işlevler için zorunlu çerezler kullanır. Analiz ve reklam çerezleri şu anda kapalıdır.":"This site uses essential cookies for basic functionality. Analytics and advertising cookies are currently disabled.", "Yalnızca zorunlu":"Essential only", "Tümünü kabul et":"Accept all", "Ayarları kaydet":"Save settings", "Çerezleri yönet":"Manage cookies", "Gizlilik":"Privacy",
  "Savage Bots Panel Girişi":"Savage Bots Panel Sign-in", "Botlarını yönetmek, limitleri ayarlamak ve kurulum başlatmak için giriş yap.":"Sign in to manage your bots, adjust limits and start setup.", "Discord kullanıcı adın":"Your Discord username", "Devam Et":"Continue",
};

const originals = new WeakMap<Text, string>();
let activeLanguage: SiteLanguage = "tr";
function translateTextNode(node: Text) {
  const original = originals.get(node) ?? node.nodeValue ?? "";
  if (!originals.has(node)) originals.set(node, original);
  const key = original.trim();
  if (!key) return;
  const translated = activeLanguage === "en" ? EN[key] : key;
  const leading = original.match(/^\s*/)?.[0] ?? "";
  const trailing = original.match(/\s*$/)?.[0] ?? "";
  const nextValue = `${leading}${translated}${trailing}`;
  if (translated && node.nodeValue !== nextValue) node.nodeValue = nextValue;
}
function translateElement(el: Element) {
  for (const attr of ["placeholder", "title", "aria-label"]) {
    const value = el.getAttribute(attr);
    if (!value) continue;
    const translated = activeLanguage === "en" ? EN[value] : value;
    if (translated && translated !== value) el.setAttribute(attr, translated);
  }
  el.childNodes.forEach((child) => {
    if (child.nodeType === Node.TEXT_NODE) translateTextNode(child as Text);
    else if (child.nodeType === Node.ELEMENT_NODE) translateElement(child as Element);
  });
}
export function applySiteLanguage(language: SiteLanguage) {
  activeLanguage = language;
  if (typeof document === "undefined") return;
  document.documentElement.lang = language;
  translateElement(document.body);
}
