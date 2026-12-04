import { ArrowRight, Check, Shield, Ticket, X, Users, Hash, Lock, Layers } from "lucide-react";
import savageLogo from "@/assets/savage-logo.png";
import { ShiftDemo } from "@/components/ShiftDemo";
import { BotDemos } from "@/components/BotDemos";
import { COMPARISON_ROWS, HOW_IT_WORKS_STEPS } from "@/data/savage-data";
import { useBrand } from "@/lib/site-content";

export function ProductShowcase() {
  const BRAND = useBrand();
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
              Engellenen linkler ve yetkisiz işlemler Discord&apos;da net embed ile görünür — panel sadece limitleri tutar.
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
                <img src={savageLogo} alt={BRAND.name} className="size-8 object-contain" />
                <span className="font-semibold text-foreground">{BRAND.name}</span>
                <span className="rounded bg-discord-blurple px-1.5 py-0.5 text-[10px] font-semibold uppercase">Bot</span>
                <span className="text-muted-foreground">Bugün 23:39</span>
              </div>
              <div className="mt-3 max-w-sm rounded-lg border border-border bg-discord-embed p-4 text-sm text-foreground">
                <div className="text-xl font-bold">🚫 Link Engellendi</div>
                <div className="mt-2 space-y-1">
                  <p><strong>Kullanıcı:</strong> <span className="rounded bg-discord-blurple/30 px-1">@üye</span></p>
                  <p><strong>ID:</strong> <code className="rounded border border-border bg-background px-1 font-mono text-[13px]">000000000000000000</code></p>
                  <p><strong>Kanal:</strong> <span className="rounded bg-discord-blurple/30 px-1 font-semibold italic"># bilinmeyen</span></p>
                  <p className="break-all"><strong>Mesaj:</strong> <span className="text-[#00a8fc]">https://ornek-site.example/</span></p>
                </div>
                <div className="my-3 border-t border-border" />
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                  <span>Savage Bots® • Savage Guard •</span>
                  <span className="rounded bg-secondary px-1">1 Aralık 2026 00:24</span>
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
                <img src={savageLogo} alt={BRAND.name} className="size-8 object-contain" />
                <span className="font-semibold text-foreground">{BRAND.name}</span>
                <span className="rounded bg-discord-blurple px-1.5 py-0.5 text-[10px] font-semibold uppercase">Bot</span>
                <span className="text-muted-foreground">Bugün 23:07</span>
              </div>
              <div className="mt-3 rounded-lg border border-border bg-discord-embed p-4 text-sm text-foreground">
                <div className="text-xl font-bold">✦ Destek Talebi #11</div>
                <div className="my-3 border-t border-border" />
                <p>
                  <span className="rounded bg-discord-blurple/30 px-1">@ratcxn</span> <span>tarafından destek talebi</span> <span className="rounded bg-secondary px-1">3 Aralık 2026 Perşembe 23:07</span> <span>tarihinde oluşturuldu.</span>
                </p>
                <p>Yetkili ekibimiz sizinle ilgilenecek.</p>
                <div className="my-3 border-t border-border" />
                <div className="space-y-0.5">
                  <p><strong>Destek ID:</strong> <code className="rounded border border-border bg-secondary px-1 font-mono text-[12px]">#11</code></p>
                  <p><strong>Kategori:</strong> <code className="rounded border border-border bg-secondary px-1 font-mono text-[12px]">Destek</code></p>
                  <p><strong>Ortalama Yanıt:</strong> <code className="rounded border border-border bg-secondary px-1 font-mono text-[12px]">1 dakikadan az</code></p>
                  <p><strong>Ortalama Puan:</strong> <code className="rounded border border-border bg-secondary px-1 font-mono text-[12px]">5.0 / 5 (1 oy)</code></p>
                </div>
                <div className="mt-3 font-bold">Destek Durumu</div>
                <div className="mt-3 rounded border border-border bg-background px-2 py-2 font-mono text-[13px]">Yetkili bekleniyor...</div>
                <div className="my-3 border-t border-border" />
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 rounded-md border border-border bg-secondary px-3 py-2 text-[13px] font-semibold text-foreground"><Users className="size-4 text-discord-blurple" />Sahiplen</span>
                  <span className="inline-flex items-center gap-2 rounded-md border border-border bg-secondary px-3 py-2 text-[13px] font-semibold text-foreground"><Hash className="size-4 text-discord-blurple" />Transkript</span>
                  <span className="inline-flex items-center gap-2 rounded-md border border-border bg-secondary px-3 py-2 text-[13px] font-semibold text-foreground"><Lock className="size-4 text-discord-blurple" />Yetkili - Kapat</span>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">✦ Savage Pack | Ticket Sistemi</div>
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

        {/* 3. Giveaway + Party */}
        <BotDemos />

        {/* 4. Discord Pack */}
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
            <a href="#packages" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
              Paketleri incele <ArrowRight className="size-4" />
            </a>
          </div>
          <div className="lg:col-span-7">
            <div className="savage-card-smooth rounded-2xl border border-border bg-discord-bg p-5">
              <div className="flex items-center gap-2.5 text-xs">
                <img src={savageLogo} alt={BRAND.name} className="size-8 object-contain" />
                <span className="font-semibold text-foreground">{BRAND.name}</span>
                <span className="rounded bg-discord-blurple px-1.5 py-0.5 text-[10px] font-semibold uppercase">Bot</span>
                <span className="text-muted-foreground">Bugün 21:10</span>
              </div>
              <ShiftDemo />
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
          <a href={BRAND.discordUrl} target="_blank" rel="noreferrer" className="savage-btn-smooth inline-flex h-10 items-center rounded-xl border border-border bg-secondary/60 px-5 text-sm font-medium text-foreground hover:border-primary/40 hover:bg-secondary justify-center">
              Discord&apos;a katıl
            </a>
        </div>
      </section>
    </>
  );
}