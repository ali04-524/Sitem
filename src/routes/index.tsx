import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProductShowcase } from "@/components/ProductShowcase";
import { PackagesSection } from "@/components/PackagesSection";
import { CommunityAndFaq } from "@/components/CommunityAndFaq";
import { BRAND, type CurrencyCode } from "@/data/savage-data";
import { applySiteLanguage, type SiteLanguage } from "@/lib/site-language";
import { SiteContentProvider, useBrand, useSiteContent } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${BRAND.name} | Discord Bot, FiveM Bot, Ticket & Guard Bot` },
      {
        name: "description",
        content:
          "Guard, Log, Ticket, Giveaway, Legal Ekip ve Party botlarını tek panelden yönet.",
      },
      { property: "og:title", content: `${BRAND.name} | 6 Discord Bot, Tek Panel` },
      {
        property: "og:description",
        content:
          "Guard, Log, Ticket, Giveaway, Legal Ekip ve Party botlarını tek panelden kur ve yönet.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/** Admin panelinde bakım modu açıksa tüm siteyi örten tam ekran bilgi katmanı. */
function MaintenanceGate() {
  const { maintenance } = useSiteContent();
  const brand = useBrand();
  if (!maintenance.enabled) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background px-6 text-center">
      <div className="max-w-md">
        <div className="font-display text-4xl font-extrabold uppercase tracking-tight text-foreground">Bakımdayız</div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{maintenance.message}</p>
        <a
          href={brand.discordUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex h-11 items-center rounded-xl bg-discord-blurple px-6 text-sm font-semibold text-foreground hover:opacity-90"
        >
          {brand.discordLabel}
        </a>
      </div>
    </div>
  );
}

function Index() {
  const [currency, setCurrency] = useState<CurrencyCode>("TRY");
  // SSR ile ilk istemci render'ı aynı olmalı (hydration); localStorage yalnızca mount sonrası okunur.
  const [language, setLanguage] = useState<SiteLanguage>("tr");
  const [cookieChoice, setCookieChoice] = useState<string | null>(null);
  const [storageReady, setStorageReady] = useState(false);
  useEffect(() => {
    try {
      if (window.localStorage.getItem("savage-language") === "en") setLanguage("en");
      setCookieChoice(window.localStorage.getItem("savage-cookie-choice"));
    } catch {
      /* localStorage kapalı olabilir (gizli mod vb.) */
    }
    setStorageReady(true);
  }, []);
  useEffect(() => {
    if (!storageReady) return;
    applySiteLanguage(language);
    try {
      window.localStorage.setItem("savage-language", language);
    } catch {
      /* yoksay */
    }
    const observer = new MutationObserver(() => applySiteLanguage(language));
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [language, storageReady]);
  const chooseCookies = (choice: "essential") => {
    try {
      window.localStorage.setItem("savage-cookie-choice", choice);
    } catch {
      /* yoksay */
    }
    setCookieChoice(choice);
  };
  return (
    <SiteContentProvider>
    <MaintenanceGate />
    <div className="savage-page-bg min-h-screen bg-background text-foreground">
      <Navbar
        currency={currency}
        onCurrencyChange={setCurrency}
        language={language}
        onLanguageChange={setLanguage}
      />
      <main>
        <HeroSection />
        <ProductShowcase />
        <PackagesSection currency={currency} />
        <CommunityAndFaq />
      </main>

      {storageReady && !cookieChoice && <div className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-3xl rounded-xl border border-border bg-card p-4 shadow-2xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div><div className="text-sm font-semibold">Çerez ayarları</div><p className="mt-1 text-xs text-muted-foreground">Bu site dil ve çerez tercihini tarayıcında saklar. Analiz ve reklam çerezi kullanılmaz.</p></div>
          <div className="flex shrink-0 flex-wrap gap-2"><button onClick={() => chooseCookies("essential")} className="rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">Tamam</button></div>
        </div>
      </div>}
      {storageReady && cookieChoice && <button onClick={() => setCookieChoice(null)} className="fixed bottom-3 left-3 z-40 rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted-foreground shadow-lg">Çerezleri yönet</button>}
    </div>
    </SiteContentProvider>
  );
}
