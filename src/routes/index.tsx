import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProductShowcase } from "@/components/ProductShowcase";
import { PackagesSection } from "@/components/PackagesSection";
import { CommunityAndFaq } from "@/components/CommunityAndFaq";
import { BRAND, type CurrencyCode } from "@/data/savage-data";
import { applySiteLanguage, type SiteLanguage } from "@/lib/site-language";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${BRAND.name} | Discord Bot, FiveM Bot, Ticket & Guard Bot` },
      {
        name: "description",
        content:
          "Guard, Log, Ticket, Giveaway, Legal Ekip ve Party botlarını tek panelden yönet.",
      },
      { property: "og:title", content: `${BRAND.name} | 8 Discord Bot, Tek Panel` },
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
  const chooseCookies = (choice: "essential" | "all") => {
    try {
      window.localStorage.setItem("savage-cookie-choice", choice);
    } catch {
      /* yoksay */
    }
    setCookieChoice(choice);
  };
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelEmail, setPanelEmail] = useState("");

  const handlePanelLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!panelEmail.trim()) {
      toast.error("Lütfen Discord kullanıcı adını veya e-posta adresini gir.");
      return;
    }
    toast.success("Panel giriş bağlantısı hazırlanıyor — Discord destek üzerinden aktif edebilirsin.");
    setPanelEmail("");
    setPanelOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        currency={currency}
        onCurrencyChange={setCurrency}
        language={language}
        onLanguageChange={setLanguage}
        onOpenPanel={() => setPanelOpen(true)}
      />
      <main>
        <HeroSection onOpenPanel={() => setPanelOpen(true)} />
        <ProductShowcase onOpenPanel={() => setPanelOpen(true)} />
        <PackagesSection currency={currency} />
        <CommunityAndFaq onOpenPanel={() => setPanelOpen(true)} />
      </main>

      {storageReady && !cookieChoice && <div className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-3xl rounded-xl border border-border bg-card p-4 shadow-2xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div><div className="text-sm font-semibold">Çerez ayarları</div><p className="mt-1 text-xs text-muted-foreground">Bu site temel işlevler için zorunlu çerezler kullanır. Analiz ve reklam çerezleri şu anda kapalıdır.</p></div>
          <div className="flex shrink-0 flex-wrap gap-2"><button onClick={() => chooseCookies("essential")} className="rounded-lg border border-border px-3 py-2 text-xs">Yalnızca zorunlu</button><button onClick={() => chooseCookies("all")} className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground">Tümünü kabul et</button></div>
        </div>
      </div>}
      {storageReady && cookieChoice && <button onClick={() => setCookieChoice(null)} className="fixed bottom-3 left-3 z-40 rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted-foreground shadow-lg">Çerezleri yönet</button>}
      <Dialog open={panelOpen} onOpenChange={setPanelOpen}>
        <DialogContent className="border-border bg-card text-foreground sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{BRAND.name} Panel Girişi</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Botlarını yönetmek, limitleri ayarlamak ve kurulum başlatmak için giriş yap.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handlePanelLogin} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Discord kullanıcı adın
              </label>
              <input
                type="text"
                value={panelEmail}
                onChange={(e) => setPanelEmail(e.target.value)}
                placeholder="Discord kullanıcı adın"
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-primary"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Devam Et
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
