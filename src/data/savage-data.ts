export type CurrencyCode = "TRY" | "USD" | "EUR";

export interface BotPackage {
  id: string;
  name: string;
  subtitle: string;
  comingSoon?: boolean;
  tiers: {
    weekly: number;
    monthly: number;
    yearly: number;
    lifetime: number;
  };
}

export interface ReferenceInvite {
  id: string;
  inviteCode: string;
}

export interface TeamMember {
  id: string;
  name: string;
  handle: string;
  role: "FOUNDER" | "MANAGEMENT" | "STAFF";
  initial: string;
}

export const CURRENCY_CONFIG: Record<CurrencyCode, { symbol: string; rate: number }> = {
  TRY: { symbol: "₺", rate: 1 },
  USD: { symbol: "$", rate: 1 / 38 },
  EUR: { symbol: "€", rate: 1 / 41 },
};

export const BRAND = {
  name: "Savage Bots",
  shortName: "Savage Bots",
  tagline: "Guard, Log, Ticket, Giveaway, Legal Ekip ve Party botları tek bir masaüstü panelinde.",
  announcement: "%20 toplu alım indirimi — 2 veya daha fazla botta!",
  eyebrow: "Discord bot paketi",
  heroLine1: "SEKİZ BOT,",
  heroLine2: "TEK PANEL.",
  heroDescription:
    "Guard, Log, Ticket, Giveaway, Legal Ekip ve Party botlarını tek bir masaüstü panelinden yönet.",
  discordUrl: "https://discord.gg/savagebots",
  discordLabel: "discord.gg/savagebots",
  stats: [
    { value: "8", label: "Bot" },
    { value: "1", label: "Masaüstü panel" },
    { value: "TR", label: "Türkçe destek" },
  ],
  highlights: ["Guard", "Log", "Ticket", "Giveaway", "Legal Ekip", "Party"],
  marqueeItems: [
    { label: "Guard", href: "#product" },
    { label: "Ticket", href: "#product" },
    { label: "Giveaway", href: "#packages" },
    { label: "Legal Ekip", href: "#packages" },
    { label: "Party", href: "#packages" },
    { label: "Paketler", href: "#packages" },
    { label: "Nasıl", href: "#how" },
    { label: "SSS", href: "#faq" },
  ],
};

export const COMPARISON_ROWS = [
  { feature: "Guard, Log, Ticket, Giveaway, Legal Ekip ve Party", savage: true, generic: false },
  { feature: "Tek masaüstü panelinden yönetim", savage: true, generic: false },
  { feature: "Her botun ayrı Discord uygulaması ve tokeni", savage: true, generic: false },
  { feature: "Panelden bot ayarları ve güncellemeler", savage: true, generic: false },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Discord'a katıl, ticket aç",
    description: "Satın alma kategorisinden ticket aç; istediğin botları ve lisans süresini belirt.",
  },
  {
    step: "02",
    title: "Paneli indir, bilgisayar kodunu gönder",
    description: "Paneli indir ve gösterilen bilgisayar kodunu Discord üzerinden ekibe ilet.",
  },
  {
    step: "03",
    title: "Anahtarı gir, botları başlat",
    description: "Lisans anahtarını panele gir, bot tokenlerini ekle ve botlarını başlat.",
  },
];

export const BOT_PACKAGES: BotPackage[] = [
  { id: "guard", name: "Guard", subtitle: "KORUMA", tiers: { weekly: 100, monthly: 200, yearly: 600, lifetime: 1000 } },
  { id: "log", name: "Log", subtitle: "KAYIT", tiers: { weekly: 100, monthly: 200, yearly: 600, lifetime: 1000 } },
  { id: "ticket", name: "Ticket", subtitle: "DESTEK", tiers: { weekly: 100, monthly: 200, yearly: 600, lifetime: 1000 } },
  { id: "giveaway", name: "Giveaway", subtitle: "ÇEKİLİŞ", tiers: { weekly: 50, monthly: 80, yearly: 150, lifetime: 400 } },
  { id: "legal-ekip", name: "Legal Ekip", subtitle: "MESAİ", tiers: { weekly: 150, monthly: 250, yearly: 600, lifetime: 1000 } },
  { id: "party", name: "Party", subtitle: "EĞLENCE", tiers: { weekly: 100, monthly: 200, yearly: 600, lifetime: 1000 } },
];

// Partner davetleri Savage Bots sitesinin Cloudflare Worker yapılandırmasından alınmıştır.
// Sunucu adı, ikon ve üye sayıları Discord'un herkese açık davet API'sinden canlı alınır.
export const REFERENCE_INVITES: ReferenceInvite[] = [
  { id: "1", inviteCode: "fionascanner" },
  { id: "2", inviteCode: "zentypack" },
  { id: "3", inviteCode: "YnPC6fHNfP" },
  { id: "4", inviteCode: "fKwqdBghjn" },
  { id: "5", inviteCode: "gethigh" },
  { id: "6", inviteCode: "YkCH883KpG" },
  { id: "7", inviteCode: "WRK6xrD5BB" },
  { id: "8", inviteCode: "valencedev" },
  { id: "9", inviteCode: "FKSHf48AmZ" },
];

export const TEAM_MEMBERS: TeamMember[] = [];

export const CHANGELOG_ITEMS = [
  { version: "01", date: "GUARD", title: "Spam, toplu giriş baskınları ve yetki kötüye kullanımına karşı koruma; güvenli liste ve bakım modu." },
  { version: "02", date: "TICKET", title: "Destek, partnerlik ve satın alma kategorileri; numaralı talepler, sahiplenme ve kayıt." },
  { version: "03", date: "LEGAL EKİP", title: "Mesaiye giriş ve çıkış, toplam süre takibi, izin talepleri ve haftalık hedef raporu." },
];

export const FAQ_ITEMS = [
  {
    question: "Botlar nerede çalışıyor?",
    answer:
      "Kendi bilgisayarında, panel açık olduğu sürece. 7/24 çalışsın istersen Linux VPS veya bot hosting üzerinde panelsiz çalıştırabilirsin.",
  },
  {
    question: "Lisansım başka bilgisayarda çalışır mı?",
    answer:
      "Hayır. Lisans, panelin gösterdiği bilgisayar koduna özel üretilir. Bilgisayar değiştirirsen Discord'dan bize yaz, yeni koda aktaralım.",
  },
  {
    question: "Toplu alımda indirim var mı?",
    answer:
      "Evet. İki veya daha fazla bot aldığında toplam fiyattan %20 indirim yapılır.",
  },
  {
    question: "Sonradan bot ekleyebilir miyim?",
    answer:
      "Evet. Yeni botu aldığında lisansına eklenir, panelde kilidi birkaç dakika içinde açılır. Yeni anahtar girmen gerekmez.",
  },
  {
    question: "Güncellemeler nasıl geliyor?",
    answer:
      "Yeni sürüm çıktığında panelde 'Yeni' etiketi görünür. Güncelle'ye basarsın, panel kendini indirip yeniden açar.",
  },
  {
    question: "Windows 'bilinmeyen yayıncı' uyarısı veriyor?",
    answer:
      "Program imzasız olduğu için bu uyarı çıkabilir. Dosyayı yalnızca resmi Savage Bots Discord sunucusundan edindiğinden emin ol.",
  },
  {
    question: "Panel bozuk ya da boş açılıyor?",
    answer:
      "Bilgisayarında Microsoft Edge WebView2 eksik olabilir. Panelin yönlendirdiği kurulum adımlarını tamamlayıp paneli tekrar aç.",
  },
];
