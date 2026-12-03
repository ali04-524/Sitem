import { useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  BOT_PACKAGES,
  CURRENCY_CONFIG,
  type BotPackage,
  type CurrencyCode,
} from "@/data/savage-data";

type TierKey = "weekly" | "monthly" | "yearly" | "lifetime";

const TIER_ROWS: { key: TierKey; label: string; isHighlight?: boolean }[] = [
  { key: "weekly", label: "Haftalık" },
  { key: "monthly", label: "Aylık" },
  { key: "yearly", label: "Yıllık" },
  { key: "lifetime", label: "Sınırsız", isHighlight: true },
];

interface PackagesSectionProps {
  currency: CurrencyCode;
}

export function PackagesSection({ currency }: PackagesSectionProps) {
  const [selectedOrder, setSelectedOrder] = useState<{
    pkg: BotPackage;
    tierLabel: string;
    priceText: string;
  } | null>(null);
  const [discordUser, setDiscordUser] = useState("");
  const [serverName, setServerName] = useState("");

  const cfg = CURRENCY_CONFIG[currency];

  const formatPrice = (tryAmount: number) => {
    const converted = Math.round(tryAmount * cfg.rate);
    return currency === "TRY"
      ? `${converted.toLocaleString("tr-TR")} ${cfg.symbol}`
      : `${cfg.symbol}${converted.toLocaleString("tr-TR")}`;
  };

  const handleSelectTier = (pkg: BotPackage, tierLabel: string, amount: number) => {
    if (pkg.comingSoon) {
      toast.info(`${pkg.name} çok yakında aktif olacak!`);
      return;
    }
    setSelectedOrder({ pkg, tierLabel, priceText: formatPrice(amount) });
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!discordUser.trim() || !serverName.trim()) {
      toast.error("Lütfen Discord kullanıcı adını ve sunucu adını gir.");
      return;
    }
    toast.success(
      `${selectedOrder?.pkg.name} (${selectedOrder?.tierLabel}) talebin alındı! Ekibimiz seninle iletişime geçecek.`
    );
    setDiscordUser("");
    setServerName("");
    setSelectedOrder(null);
  };

  return (
    <section id="packages" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="mb-10">
        <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl">
          Bot paketleri
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Haftalık, aylık, yıllık veya sınırsız planı seç — istediğin satıra tıklayıp hemen talep oluştur.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {BOT_PACKAGES.map((pkg) => (
          <div
            key={pkg.id}
            className={
              pkg.comingSoon
                ? "savage-pricing-card savage-card-smooth relative flex flex-col justify-between rounded-2xl border border-border bg-card/70 p-6 opacity-75 hover:opacity-90"
                : "savage-pricing-card savage-card-smooth relative flex flex-col justify-between rounded-2xl border border-border bg-card p-6"
            }
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-foreground">{pkg.name}</h3>
                <div className="mt-1 font-mono text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                  {pkg.subtitle}
                </div>
              </div>
              {pkg.comingSoon && (
                <span className="shrink-0 rounded-md bg-primary px-2.5 py-1 text-[10px] font-bold tracking-wider text-primary-foreground uppercase">
                  YAKINDA
                </span>
              )}
            </div>

            <div className="mt-6 divide-y divide-border/80">
              {TIER_ROWS.map((row) => {
                const amount = pkg.tiers[row.key];
                return (
                  <button
                    key={row.key}
                    type="button"
                    onClick={() => handleSelectTier(pkg, row.label, amount)}
                    className="group flex w-full items-center justify-between py-3.5 text-left transition-all duration-300 ease-out hover:px-2 hover:rounded-lg hover:bg-primary-soft/60"
                  >
                    <span className="text-sm text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                      {row.label}
                    </span>
                    <span
                      className={
                        row.isHighlight
                          ? "font-mono text-base font-bold text-primary transition-transform duration-300 group-hover:scale-105"
                          : "font-mono text-base font-bold text-foreground transition-colors duration-300"
                      }
                    >
                      {formatPrice(amount)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <Dialog open={selectedOrder !== null} onOpenChange={(open) => !open && setSelectedOrder(null)}>
        <DialogContent className="border-border bg-card text-foreground sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {selectedOrder?.pkg.name} ({selectedOrder?.tierLabel})
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {selectedOrder
                ? `${selectedOrder.priceText} · Bilgilerini bırak, kurulumu başlatalım.`
                : ""}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleOrderSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Discord Kullanıcı Adın
              </label>
              <input
                type="text"
                value={discordUser}
                onChange={(e) => setDiscordUser(e.target.value)}
                placeholder="ornek: savage#0001"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors duration-300 focus:border-primary"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Sunucu Adı
              </label>
              <input
                type="text"
                value={serverName}
                onChange={(e) => setServerName(e.target.value)}
                placeholder="Discord sunucu adın"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors duration-300 focus:border-primary"
              />
            </div>
            <button
              type="submit"
              className="savage-btn-smooth inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Talebi Gönder
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}