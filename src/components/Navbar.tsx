import { useEffect, useState } from "react";
import { Menu, Percent, X } from "lucide-react";
import savageLogo from "@/assets/savage-logo.png";
import type { CurrencyCode } from "@/data/savage-data";
import { useBrand, useSiteContent } from "@/lib/site-content";
import type { SiteLanguage } from "@/lib/site-language";

const NAV_LINKS = [
  { label: "Ana Sayfa", href: "#home" },
  { label: "Paketler", href: "#packages" },
  { label: "Nasıl?", href: "#how" },
  { label: "Referanslar", href: "#references" },
  { label: "Ekip", href: "#team" },
  { label: "SSS", href: "#faq" },
];

const CURRENCIES: CurrencyCode[] = ["TRY", "USD", "EUR"];

interface NavbarProps {
  currency: CurrencyCode;
  onCurrencyChange: (currency: CurrencyCode) => void;
  language: SiteLanguage;
  onLanguageChange: (language: SiteLanguage) => void;
}

export function Navbar({ currency, onCurrencyChange, language, onLanguageChange }: NavbarProps) {
  const BRAND = useBrand();
  const { site } = useSiteContent();
  const [mobileOpen, setMobileOpen] = useState(false);

  const [activeHref, setActiveHref] = useState("#home");
  useEffect(() => {
    const onScroll = () => {
      let current = "#home";
      for (const { href } of NAV_LINKS) {
        const el = document.querySelector(href);
        if (el && el.getBoundingClientRect().top <= 160) current = href;
      }
      setActiveHref(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cycleCurrency = () => {
    const nextIdx = (CURRENCIES.indexOf(currency) + 1) % CURRENCIES.length;
    const next = CURRENCIES[nextIdx];
    if (next) onCurrencyChange(next);
  };

  return (
    <div className="sticky top-0 z-50">
      {site.announcementEnabled && site.announcement && (
        <div className="border-b border-border bg-announcement px-4 py-2 text-center text-xs text-foreground/90">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Percent className="size-3.5 text-primary" />
            <span>{BRAND.announcement}</span>
            <a href="#packages" className="ml-1 underline underline-offset-4 transition-colors hover:text-primary">
              Paketleri incele
            </a>
          </span>
        </div>
      )}

      <header className="border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 lg:px-8">
          <a href="#home" className="flex shrink-0 items-center gap-2.5">
            <img
              src={savageLogo}
              alt={BRAND.name}
              className="size-9 object-contain"
            />
            <span className="text-[15px] font-semibold tracking-tight text-foreground">{BRAND.name}</span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={
                  activeHref === link.href
                    ? "rounded-md bg-secondary px-3 py-1.5 text-xs font-medium text-foreground"
                    : "rounded-md px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground"
                }
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={cycleCurrency}
              title="Para birimini değiştir"
              className="inline-flex h-8 min-w-12 items-center justify-center rounded-md border border-border bg-secondary/60 px-2.5 font-mono text-[11px] font-medium text-foreground transition-colors hover:bg-secondary"
            >
              {currency}
            </button>

            <div className="inline-flex h-8 overflow-hidden rounded-md border border-border text-[11px] font-semibold">
              <button type="button" onClick={() => onLanguageChange("tr")} aria-pressed={language === "tr"} className={`px-2 ${language === "tr" ? "bg-primary text-primary-foreground" : "bg-secondary/60 text-muted-foreground"}`}>TR</button>
              <button type="button" onClick={() => onLanguageChange("en")} aria-pressed={language === "en"} className={`px-2 ${language === "en" ? "bg-primary text-primary-foreground" : "bg-secondary/60 text-muted-foreground"}`}>EN</button>
            </div>

            <a href="#packages" className="savage-btn-smooth hidden h-9 items-center justify-center rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground hover:opacity-90 sm:inline-flex">Satın Al</a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Menü"
              className="flex size-9 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-border bg-background px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <a href="#packages" onClick={() => setMobileOpen(false)} className="mt-2 inline-flex h-10 items-center justify-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground">Satın Al</a>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}