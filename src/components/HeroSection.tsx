import { useState } from "react";
import { ArrowRight, Check, ChevronDown, CreditCard, Hash, Headset, ShieldCheck, Wrench, Bug } from "lucide-react";
import savageLogo from "@/assets/savage-logo.png";
import savageBanner from "@/assets/savage-banner.jpg";
import { BRAND } from "@/data/savage-data";

const TICKET_CATEGORIES = [
  { id: "setup", label: "Kurulum yardımı", icon: Wrench, reply: "Kurulum ekibi ortalama 3 dk içinde yanıt verir." },
  { id: "billing", label: "Ödeme / fatura", icon: CreditCard, reply: "Fatura ve paket yükseltme işlemleri aynı gün tamamlanır." },
  { id: "bug", label: "Hata bildirimi", icon: Bug, reply: "Geliştirici ekibi logları inceleyip anında müdahale eder." },
];

interface HeroSectionProps {
  onOpenPanel: () => void;
}

export function HeroSection({ onOpenPanel }: HeroSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState("setup");
  const activeCat = TICKET_CATEGORIES.find((c) => c.id === selectedCategory) ?? TICKET_CATEGORIES[0];

  return (
    <section id="home" className="savage-hero-glow relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pt-14 pb-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pt-20 lg:pb-24">
        <div className="savage-fade-up lg:col-span-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/70 px-3.5 py-1.5 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-online" />
            <span>{BRAND.eyebrow}</span>
          </div>

          <h1 className="font-display text-6xl font-extrabold tracking-tight uppercase leading-[0.94] sm:text-7xl lg:text-[5.25rem]">
            <span className="block text-foreground">{BRAND.heroLine1}</span>
            <span className="block text-primary">{BRAND.heroLine2}</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            {BRAND.heroDescription}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#packages"
              className="savage-btn-smooth inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Paketleri gör
              <ArrowRight className="size-4" />
            </a>
            <button
              type="button"
              onClick={onOpenPanel}
              className="savage-btn-smooth inline-flex h-11 items-center rounded-xl border border-border bg-secondary/60 px-6 text-sm font-medium text-foreground hover:border-primary/40 hover:bg-secondary"
            >
              Panele git
            </button>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {BRAND.highlights.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card/80 px-2.5 py-1 text-xs text-muted-foreground"
              >
                <Check className="size-3.5 text-primary" />
                {item}
              </span>
            ))}
          </div>

          <div className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6">
            {BRAND.stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-mono text-xl font-semibold text-foreground sm:text-2xl">{stat.value}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="savage-fade-up lg:col-span-6" style={{ animationDelay: "120ms" }}>
          <div className="savage-card-smooth overflow-hidden rounded-2xl border border-border bg-discord-bg shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-4 py-3 text-xs">
              <div className="flex items-center gap-1.5 font-medium text-foreground">
                <Hash className="size-4 text-muted-foreground" />
                <span>destek</span>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-online">
                <span className="size-1.5 rounded-full bg-online" />
                Canlı
              </span>
            </div>

            <div className="p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <img
                  src={savageLogo}
                  alt={BRAND.name}
                  className="size-10 shrink-0 rounded-full border border-border object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">{BRAND.name}</span>
                    <span className="rounded bg-discord-blurple px-1.5 py-0.5 text-[10px] font-semibold uppercase text-foreground">
                      Bot
                    </span>
                    <span className="text-[11px] text-muted-foreground">Bugün 14:32</span>
                  </div>

                  <div className="mt-2.5 rounded-lg border border-border border-l-4 border-l-primary bg-discord-embed p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1.5 text-xs">
                        <div className="text-sm font-semibold text-foreground">{BRAND.name} Destek</div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <ShieldCheck className="size-3.5 text-primary" />
                          <span>Destek sistemi</span>
                          <span className="rounded bg-primary-soft px-1.5 py-0.5 font-mono text-[10px] text-primary">
                            On
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Headset className="size-3.5 text-muted-foreground" />
                          <span>Bilgi</span>
                          <span className="rounded bg-discord-blurple/25 px-1.5 py-0.5 font-mono text-[10px] text-primary">
                            #change-logs
                          </span>
                        </div>
                      </div>
                      <img
                        src={savageLogo}
                        alt="Bot simgesi"
                        className="size-12 shrink-0 rounded-lg border border-border object-cover"
                      />
                    </div>

                    <div className="mt-3 text-xs font-medium text-foreground">Destek saatleri</div>
                    <div className="mt-1.5 rounded-md border border-border bg-background/60 px-3 py-2 font-mono text-xs text-muted-foreground">
                      10:00 — 02:00
                    </div>

                    <ol className="mt-3 space-y-1 text-xs text-muted-foreground">
                      <li>1. Destek talebi kurallarına uyun</li>
                      <li>2. Sorununuzla eşleşen kategoriyi seçin</li>
                      <li>3. Yetkililer sırayla ilgilenecek</li>
                    </ol>

                    <div className="mt-3 overflow-hidden rounded-md border border-border">
                      <img
                        src={savageBanner}
                        alt="Savage Bots destek görseli"
                        className="h-24 w-full object-cover"
                      />
                    </div>

                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-muted-foreground">
                      <span>discord.gg/savagebots · savagebots.com</span>
                      <span className="font-mono">#tr1</span>
                    </div>
                  </div>

                  <div className="mt-3 overflow-hidden rounded-lg border border-border bg-discord-embed">
                    <div className="flex items-center justify-between border-b border-border px-3 py-2 text-xs text-muted-foreground">
                      <span>Kategori seçin</span>
                      <ChevronDown className="size-3.5" />
                    </div>
                    <div className="divide-y divide-border">
                      {TICKET_CATEGORIES.map((cat) => {
                        const Icon = cat.icon;
                        const active = cat.id === selectedCategory;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setSelectedCategory(cat.id)}
                            className={
                              active
                                ? "flex w-full items-center gap-2.5 bg-primary-soft px-3 py-2 text-left text-xs font-medium text-foreground transition-all duration-300 ease-out"
                                : "flex w-full items-center gap-2.5 px-3 py-2 text-left text-xs text-muted-foreground transition-all duration-300 ease-out hover:bg-secondary/50 hover:pl-4 hover:text-foreground"
                            }
                          >
                            <Icon className="size-3.5 text-primary" />
                            <span>{cat.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    {activeCat && (
                      <div className="border-t border-border bg-background/50 px-3 py-2 text-[11px] text-primary">
                        {activeCat.reply}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-y border-border bg-card/40 py-3.5">
        <div className="savage-marquee-track gap-6">
          {[...BRAND.marqueeItems, ...BRAND.marqueeItems, ...BRAND.marqueeItems].map((item, idx) => (
            <a
              key={`${item.label}-${idx}`}
              href={item.href}
              className="inline-flex items-center gap-6 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <span>{item.label}</span>
              <span className="size-1.5 rounded-full bg-primary/50" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}