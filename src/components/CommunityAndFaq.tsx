import { useEffect, useState } from "react";
import { Activity, ArrowUpRight, ExternalLink, MessageSquare, Users } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import savageLogo from "@/assets/savage-logo.png";
import savageBanner from "@/assets/savage-server-banner.jpg";
import { BRAND, CHANGELOG_ITEMS, FAQ_ITEMS, REFERENCE_INVITES } from "@/data/savage-data";
import type { LiveReference } from "@/lib/references";

interface CommunityAndFaqProps {
  onOpenPanel: () => void;
}

export function CommunityAndFaq({ onOpenPanel }: CommunityAndFaqProps) {
  const [referenceServers, setReferenceServers] = useState<LiveReference[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    const fallback = () =>
      REFERENCE_INVITES.map((reference) => ({
        id: reference.id,
        inviteCode: reference.inviteCode,
        name: "Partner sunucusu",
        icon: null,
        banner: null,
        members: null,
        active: null,
      }));
    // Veriyi Discord'dan doğrudan değil, Cloudflare edge cache'li /api/references'tan alıyoruz.
    fetch("/api/references", { signal: controller.signal })
      .then((response) => (response.ok ? (response.json() as Promise<LiveReference[]>) : fallback()))
      .catch(() => (controller.signal.aborted ? null : fallback()))
      .then((data) => {
        if (data && !controller.signal.aborted) setReferenceServers(data);
      });
    return () => controller.abort();
  }, []);

  return (
    <>
      <div className="savage-section-divider" />

      {/* Status + References */}
      <section id="references" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5">
          <div className="flex flex-wrap items-center gap-6">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
              <Activity className="size-4 text-primary" />
              8 bot · tek masaüstü panel
            </div>
            <span className="text-xs text-muted-foreground">Birlikte çalıştığımız sunucular</span>
          </div>
          <a
            href={BRAND.discordUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-discord-blurple px-4 text-xs font-semibold text-foreground transition-opacity hover:opacity-90"
          >
            Discord&apos;a katıl <ExternalLink className="size-3.5" />
          </a>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {referenceServers.map((srv) => (
            <div
              key={srv.id}
              className="savage-card-smooth overflow-hidden rounded-2xl border border-border bg-card"
            >
              {srv.banner ? (
                <img src={srv.banner} alt={`${srv.name} sunucu bannerı`} className="h-24 w-full object-cover" />
              ) : (
                <div className="h-24 w-full bg-gradient-to-br from-announcement via-card to-secondary" />
              )}
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    {srv.icon ? (
                      <img src={srv.icon} alt={`${srv.name} simgesi`} className="size-10 shrink-0 rounded-xl border border-border object-cover" />
                    ) : (
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary font-display text-lg font-bold text-primary">
                        {srv.name.slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold text-foreground">{srv.name}</h3>
                      <p className="text-xs text-muted-foreground">Savage Bots partner sunucusu</p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                    Partner
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-4 font-mono">
                    {srv.members !== null && <span>Üye <strong className="text-foreground">{srv.members.toLocaleString("tr-TR")}</strong></span>}
                    {srv.active !== null && <span>Aktif <strong className="text-online">{srv.active.toLocaleString("tr-TR")}</strong></span>}
                  </div>
                  <a
                    href={`https://discord.gg/${srv.inviteCode}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                  >
                    Katıl <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
          {referenceServers.length === 0 && (
            <div className="col-span-full rounded-2xl border border-border bg-card px-5 py-8 text-center text-sm text-muted-foreground">
              Partner sunucuları yükleniyor…
            </div>
          )}
        </div>
      </section>

      {/* Team */}
      <section id="team" className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-foreground">
              Ekip
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {BRAND.name} altyapısını geliştiren ve 7/24 destek veren ekip.
            </p>
          </div>
          <Users className="size-5 text-primary" />
        </div>

        <div className="savage-card-smooth rounded-2xl border border-border bg-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <img src={savageLogo} alt={BRAND.name} className="size-14 rounded-xl border border-border object-cover" />
              <div>
                <div className="font-semibold text-foreground">Savage Bots Destek Ekibi</div>
                <div className="mt-1 text-xs text-muted-foreground">Satın alma, kurulum desteği, güncelleme duyuruları ve lisans işlemleri</div>
              </div>
            </div>
            <a href={BRAND.discordUrl} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center rounded-xl bg-discord-blurple px-5 text-sm font-semibold text-foreground hover:opacity-90">
              discord.gg/savagebots
            </a>
          </div>
        </div>
      </section>

      {/* Changelog */}
      <section id="changelog" className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid items-center gap-8 rounded-2xl border border-border bg-card p-6 lg:grid-cols-12 lg:p-8">
          <div className="lg:col-span-6">
            <span className="font-mono text-xs text-primary">Savage Bots · Botlar</span>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-foreground">
              Bot sistemleri
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Guard, Ticket ve Legal Ekip için Savage Bots araçları.
            </p>
            <div className="mt-6 space-y-3">
              {CHANGELOG_ITEMS.map((item) => (
                <div key={item.version} className="rounded-xl border border-border bg-background/50 p-3.5">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-semibold text-primary">{item.version}</span>
                    <span className="text-muted-foreground">{item.date}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-foreground">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-border">
              <img
                src={savageBanner}
                alt={`${BRAND.name} güncelleme notları`}
                className="h-64 w-full object-cover"
              />
              <div className="bg-secondary/60 px-4 py-3 text-xs font-medium text-foreground">
                {BRAND.name} · Bot sistemleri
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-4 py-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-foreground">
              SSS
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">Bot ve panel hakkında kısa yanıtlar.</p>
          </div>
          <a
            href={BRAND.discordUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
          >
            <MessageSquare className="size-3.5" />
            Discord&apos;da sor
          </a>
        </div>

        <Accordion type="single" collapsible className="mt-8 space-y-2.5">
          {FAQ_ITEMS.map((item, idx) => (
            <AccordionItem
              key={item.question}
              value={`faq-${idx}`}
              className="rounded-xl border border-border bg-card px-5"
            >
              <AccordionTrigger className="text-left text-sm font-semibold text-foreground hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="rounded-2xl border border-primary/30 bg-announcement/60 px-6 py-12 text-center">
          <h2 className="font-display text-4xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl">
            Hazırsan paketini seç
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Satın al, panelden kur, Discord&apos;da canlıya al.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="#packages"
              className="savage-btn-smooth inline-flex h-11 items-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Paketlere git
            </a>
            <button
              type="button"
              onClick={onOpenPanel}
              className="savage-btn-smooth inline-flex h-11 items-center rounded-xl border border-border bg-card px-6 text-sm font-medium text-foreground hover:border-primary/40 hover:bg-secondary"
            >
              Panele git
            </button>
            <a
              href={BRAND.discordUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center rounded-xl bg-discord-blurple px-6 text-sm font-semibold text-foreground hover:opacity-90"
            >
              Discord&apos;a katıl
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <img src={savageLogo} alt={BRAND.name} className="size-8 rounded-lg object-cover" />
                <span className="font-semibold text-foreground">{BRAND.name}</span>
              </div>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {BRAND.tagline}
              </p>
            </div>

            <div className="lg:col-span-2">
              <div className="mb-3 text-sm font-semibold text-foreground">Bağlantılar</div>
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                <a href="#packages" className="hover:text-foreground">Paketler</a>
                <a href="#how" className="hover:text-foreground">Nasıl?</a>
                <a href="#references" className="hover:text-foreground">Referanslar</a>
                <a href="#team" className="hover:text-foreground">Ekip</a>
                <a href="#changelog" className="hover:text-foreground">Güncelleme Notları</a>
                <a href="#faq" className="hover:text-foreground">SSS</a>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="mb-3 text-sm font-semibold text-foreground">Yasal</div>
              <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                <span>Kullanım Şartları</span>
                <span>Gizlilik Politikası</span>
                <span>İade &amp; İptal Koşulları</span>
                <span>Mesafeli Satış Sözleşmesi</span>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="mb-3 text-sm font-semibold text-foreground">İletişim</div>
              <div className="space-y-1 text-sm text-muted-foreground">
                <a
                  href={BRAND.discordUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-foreground transition-colors hover:text-primary"
                >
                  {BRAND.discordLabel}
                </a>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-3">
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-foreground">
                    {BRAND.name} | Discord Bot Çözümleri
                  </div>
                  <div className="text-[11px] text-muted-foreground">Resmî Discord sunucusu</div>
                </div>
                <a
                  href={BRAND.discordUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 rounded-lg bg-discord-blurple px-3 py-1.5 text-xs font-semibold text-foreground"
                >
                  Katıl
                </a>
              </div>
            </div>
          </div>

          <div className="savage-section-divider my-8" />
          <p className="text-xs text-muted-foreground">
            © 2026 {BRAND.name}. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>
    </>
  );
}