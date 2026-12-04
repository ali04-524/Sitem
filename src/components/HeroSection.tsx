import { useState } from "react";
import { ArrowRight, Check, Handshake, Hash } from "lucide-react";
import savageLogo from "@/assets/savage-logo.png";
import { useBrand } from "@/lib/site-content";

const TICKET_BUTTONS = [
  { id: "support", label: "Destek", emoji: "🛡️" },
  { id: "partner", label: "Partnerlik", emoji: "partner" },
  { id: "purchase", label: "Satın alma", emoji: "🛍️" },
  { id: "other", label: "Diğer", emoji: "❓" },
];

export function HeroSection() {
  const BRAND = useBrand();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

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
            <a href={BRAND.discordUrl} target="_blank" rel="noreferrer" className="savage-btn-smooth inline-flex h-11 items-center rounded-xl border border-border bg-secondary/60 px-6 text-sm font-medium text-foreground hover:border-primary/40 hover:bg-secondary justify-center">
              Discord&apos;a katıl
            </a>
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

          <div className="mt-8 grid max-w-md grid-cols-3 divide-x divide-border border-t border-border pt-6">
            {BRAND.stats.map((stat) => (
              <div key={stat.label} className="px-4 first:pl-0 last:pr-0">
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
                  className="size-10 shrink-0 object-contain"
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
                      <div className="text-[15px] font-semibold text-[#00a8fc]">
                        {BRAND.name} | Ticket Sistemi
                      </div>
                      <img
                        src={savageLogo}
                        alt="Bot simgesi"
                        className="size-14 shrink-0 object-contain"
                      />
                    </div>

                    <div className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-foreground">
                      <span aria-hidden="true">🛠️</span>
                      <span>Ticket Sistemi Hakkında:</span>
                    </div>
                    <div className="mt-1.5 border-l-4 border-border pl-3 text-[13px] leading-relaxed text-muted-foreground">
                      Aşağıdan konuna uyan kategoriyi seç; sana özel bir kanal açılır ve ekipten biri seninle ilgilenir.
                    </div>

                    <div className="my-3 border-t border-border" />

                    <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                      <span aria-hidden="true">🔔</span>
                      <span>Kanal açılmadan önce</span>
                    </div>
                    <div className="mt-1.5 border-l-4 border-border pl-3 text-[13px] leading-relaxed text-muted-foreground">
                      Sorununu tek mesajda topla: ne yaptın, ne bekliyordun, varsa ekran görüntüsü. Aynı anda yalnızca bir ticket açık tutabilirsin.
                    </div>

                    <div className="my-3 border-t border-border" />

                    <div className="flex flex-wrap gap-2">
                      {TICKET_BUTTONS.map((btn) => (
                        <button
                          key={btn.id}
                          type="button"
                          onClick={() => setSelectedCategory(btn.id)}
                          className={
                            selectedCategory === btn.id
                              ? "inline-flex items-center gap-1.5 rounded-md border border-primary bg-secondary px-3 py-1.5 text-[13px] font-medium text-foreground transition-colors"
                              : "inline-flex items-center gap-1.5 rounded-md border border-border bg-secondary/70 px-3 py-1.5 text-[13px] font-medium text-foreground transition-colors hover:bg-secondary"
                          }
                        >
                          <span aria-hidden="true">
                            {btn.emoji === "partner" ? <Handshake className="size-4 text-discord-blurple" /> : btn.emoji}
                          </span>
                          <span>{btn.label}</span>
                        </button>
                      ))}
                    </div>

                    {selectedCategory && (
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-border bg-background/50 px-3 py-2 text-xs text-muted-foreground">
                        <span>Ticket açmak için Discord sunucumuza katıl.</span>
                        <a
                          href={BRAND.discordUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-semibold text-primary hover:underline"
                        >
                          Discord&apos;a katıl
                        </a>
                      </div>
                    )}

                    <div className="my-3 border-t border-border" />

                    {/* Banner: resim dosyası değil, HTML/CSS ile çizilir */}
                    <div className="flex aspect-[2.85/1] items-center justify-center gap-3 overflow-hidden rounded-lg bg-black px-4 sm:gap-5" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent 0 7px, rgba(255,255,255,0.025) 7px 8px)" }}>
                      <img src={savageLogo} alt="" className="size-14 shrink-0 sm:size-20 object-contain" />
                      <span className="h-1/2 w-px bg-white/25" />
                      <div className="text-center" translate="no">
                        <div className="font-display text-2xl font-extrabold italic tracking-wide text-white uppercase whitespace-nowrap sm:text-4xl" style={{ textShadow: "0 0 14px rgba(255,255,255,0.65)" }}>Savage Bots</div>
                        <div className="font-mono text-[9px] tracking-[0.2em] text-white/50 sm:text-[10px]">- Developed by ratcxn -</div>
                      </div>
                    </div>

                    <div className="my-3 border-t border-border" />
                    <div className="text-[11px] text-muted-foreground">Savage Pack | Ticket Sistemi</div>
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