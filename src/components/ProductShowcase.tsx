import { ArrowRight, Check, Shield, Ticket, Layers, X } from "lucide-react";
import savageLogo from "@/assets/savage-logo.png";
import savageBanner from "@/assets/savage-banner.jpg";
import { BRAND, COMPARISON_ROWS, HOW_IT_WORKS_STEPS } from "@/data/savage-data";

interface ProductShowcaseProps {
  onOpenPanel: () => void;
}

export function ProductShowcase({ onOpenPanel }: ProductShowcaseProps) {
  return (
    <>
      <section id="product" className="mx-auto max-w-7xl space-y-20 px-4 py-20 lg:px-8">
        {/* 1. Discord Guard */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-primary">
              <Shield className="size-3.5" />
              <span>Discord · Guard</span>
            </div>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl">
              Koruma logu böyle düşer
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Yetkisiz ban, kanal ve rol işlemleri Discord&apos;da net embed ile görünür — panel sadece limitleri tutar.
            </p>
            <a
              href="#packages"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              Daha fazlasını gör <ArrowRight className="size-4" />
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="savage-card-smooth rounded-2xl border border-border bg-discord-bg p-5">
              <div className="flex items-center gap-2.5 text-xs">
                <img src={savageLogo} alt={BRAND.name} className="size-8 rounded-full object-cover" />
                <span className="font-semibold text-foreground">{BRAND.name}</span>
                <span className="rounded bg-discord-blurple px-1.5 py-0.5 text-[10px] font-semibold uppercase">Bot</span>
                <span className="text-muted-foreground">Bugün 23:39</span>
              </div>
              <div className="mt-3 rounded-lg border border-border border-l-4 border-l-primary bg-discord-embed p-4 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{BRAND.name} · Koruma aktivitesi</span>
                  <span className="rounded bg-online/15 px-2 py-0.5 font-mono text-[10px] text-online">Güvenli listede</span>
                </div>
                <div className="mt-2 text-sm font-semibold text-foreground">Sağ tık ban</div>
                <p className="mt-1 text-muted-foreground">Yetkili / developer sağ tık ban yaptı. Ceza uygulanmadı.</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-md border border-border bg-background/50 p-2.5">
                    <div className="font-semibold text-foreground">Yetkili</div>
                    <div className="mt-1 text-muted-foreground">@Savage</div>
                    <div className="font-mono text-[10px] text-muted-foreground">1527136190933897390</div>
                  </div>
                  <div className="rounded-md border border-border bg-background/50 p-2.5">
                    <div className="font-semibold text-foreground">Hedef</div>
                    <div className="mt-1 text-muted-foreground">@üye</div>
                    <div className="font-mono text-[10px] text-muted-foreground">818031218376310794</div>
                  </div>
                  <div className="rounded-md border border-border bg-background/50 p-2.5">
                    <div className="font-semibold text-foreground">Durum</div>
                    <div className="mt-1 text-primary">Owner / Dev — ceza yok</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Discord Ticket */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="savage-card-smooth rounded-2xl border border-border bg-discord-bg p-5">
              <div className="flex items-center gap-2.5 text-xs">
                <img src={savageLogo} alt={BRAND.name} className="size-8 rounded-full object-cover" />
                <span className="font-semibold text-foreground">{BRAND.name}</span>
                <span className="rounded bg-discord-blurple px-1.5 py-0.5 text-[10px] font-semibold uppercase">Bot</span>
                <span className="text-muted-foreground">Bugün 22:46</span>
              </div>
              <div className="mt-3 rounded-lg border border-border border-l-4 border-l-primary bg-discord-embed p-4 text-xs">
                <div className="text-sm font-semibold text-foreground">{BRAND.name} · Destek sistemi</div>
                <p className="mt-1 text-muted-foreground">Yetkili yazmasını beklemeden sorununuzu anlatın.</p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-muted-foreground sm:grid-cols-3">
                  <div><strong className="text-foreground">Açan:</strong> @sen</div>
                  <div><strong className="text-foreground">Yetkili:</strong> —</div>
                  <div><strong className="text-foreground">Kategori:</strong> Kurulum</div>
                  <div><strong className="text-foreground">Durum:</strong> Beklemede</div>
                  <div className="col-span-2 font-mono text-[11px]">ID: 1473786475157000223</div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-md bg-destructive/20 px-2.5 py-1 text-[11px] font-medium text-destructive">Ticketi kapat</span>
                  <span className="rounded-md bg-primary-soft px-2.5 py-1 text-[11px] font-medium text-primary">Sahiplen</span>
                  <span className="rounded-md bg-secondary px-2.5 py-1 text-[11px] font-medium text-foreground">Yedek al</span>
                  <span className="rounded-md bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground">Mesaj gelince bildir</span>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-primary">
              <Ticket className="size-3.5" />
              <span>Discord · Ticket</span>
            </div>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl">
              Destek kanalı anında açılır
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Konu seçimi sonrası özel kanal, claim ve transcript Discord&apos;da; süreç şeffaf kalır.
            </p>
            <a
              href="#packages"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              Daha fazlasını gör <ArrowRight className="size-4" />
            </a>
          </div>
        </div>

        {/* 3. Discord Pack */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-primary">
              <Layers className="size-3.5" />
              <span>Discord · Pack</span>
            </div>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl">
              Pack çıktısı tutarlı görünür
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Guard koruması, Giveaway çekilişi veya Legal Ekip mesai özeti — Discord tarafı emek verilmiş; kurulum panelden.
            </p>
            <a
              href="#packages"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              Paketleri incele <ArrowRight className="size-4" />
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="savage-card-smooth rounded-2xl border border-border bg-discord-bg p-5">
              <div className="flex items-center gap-2.5 text-xs">
                <img src={savageLogo} alt={BRAND.name} className="size-8 rounded-full object-cover" />
                <span className="font-semibold text-foreground">{BRAND.name}</span>
                <span className="rounded bg-discord-blurple px-1.5 py-0.5 text-[10px] font-semibold uppercase">Bot</span>
                <span className="text-muted-foreground">Bugün 21:10</span>
              </div>
              <div className="mt-3 rounded-lg border border-border border-l-4 border-l-online bg-discord-embed p-4 text-xs">
                <div className="text-sm font-semibold text-foreground">Whitelist onay</div>
                <p className="mt-1 text-muted-foreground">Başvuru panelden onaylandı.</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-md border border-border bg-background/50 p-2.5">
                    <div className="font-semibold text-foreground">Oyuncu</div>
                    <div className="mt-1 text-muted-foreground">Steam: Savage_RP · Discord: @sen</div>
                  </div>
                  <div className="rounded-md border border-border bg-background/50 p-2.5">
                    <div className="font-semibold text-foreground">Durum</div>
                    <div className="mt-1 text-online">Whitelist aktif · ekip: LSPD</div>
                  </div>
                </div>
                <img
                  src={savageBanner}
                  alt="Whitelist önizleme"
                  className="mt-3 h-24 w-full rounded-md border border-border object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="savage-section-divider" />

      {/* Comparison Table */}
      <section className="mx-auto max-w-5xl px-4 py-16 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="grid grid-cols-12 border-b border-border bg-secondary/50 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <div className="col-span-6">Özellik</div>
            <div className="col-span-3 text-center text-primary">{BRAND.name}</div>
            <div className="col-span-3 text-center">Hazır bot</div>
          </div>
          <div className="divide-y divide-border">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.feature} className="grid grid-cols-12 items-center px-5 py-4 text-sm">
                <div className="col-span-6 font-medium text-foreground">{row.feature}</div>
                <div className="col-span-3 flex justify-center">
                  <span className="inline-flex size-6 items-center justify-center rounded-full bg-online/15 text-online">
                    <Check className="size-3.5" />
                  </span>
                </div>
                <div className="col-span-3 flex justify-center">
                  <span className="inline-flex size-6 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                    <X className="size-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div key={item.step} className="savage-card-smooth rounded-2xl border border-border bg-card p-6">
              <div className="font-mono text-xs font-semibold text-primary">{item.step}</div>
              <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#packages"
            className="savage-btn-smooth inline-flex h-10 items-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Paketlere bak
          </a>
          <button
            type="button"
            onClick={onOpenPanel}
            className="savage-btn-smooth inline-flex h-10 items-center rounded-xl border border-border bg-secondary/60 px-5 text-sm font-medium text-foreground hover:border-primary/40 hover:bg-secondary"
          >
            Panele git
          </button>
        </div>
      </section>
    </>
  );
}