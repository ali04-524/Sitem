import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { BRAND } from "@/data/savage-data";
import { DEFAULT_PUBLIC_CONTENT, type PublicContent } from "@/lib/content";

type SiteContentValue = PublicContent & { ready: boolean };

const SiteContentContext = createContext<SiteContentValue>({ ...DEFAULT_PUBLIC_CONTENT, ready: false });

/**
 * İçeriği /api/content'ten (admin panelinin KV'sine yazdığı veri) alır.
 * İlk render varsayılan içerikle yapılır (SSR/hydration uyumu); yanıt gelince güncellenir.
 */
export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [value, setValue] = useState<SiteContentValue>({ ...DEFAULT_PUBLIC_CONTENT, ready: false });

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/content", { signal: controller.signal })
      .then((response) => (response.ok ? (response.json() as Promise<PublicContent>) : null))
      .then((data) => {
        if (controller.signal.aborted) return;
        if (data) setValue({ ...data, ready: true });
        else setValue((current) => ({ ...current, ready: true }));
      })
      .catch(() => {
        if (!controller.signal.aborted) setValue((current) => ({ ...current, ready: true }));
      });
    return () => controller.abort();
  }, []);

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent(): SiteContentValue {
  return useContext(SiteContentContext);
}

/** BRAND sabitlerinin admin panelinden değiştirilebilen alanları güncel haliyle. */
export function useBrand() {
  const { site } = useSiteContent();
  return {
    ...BRAND,
    announcement: site.announcement,
    discordUrl: site.discordUrl,
    discordLabel: site.discordLabel,
    heroLine1: site.heroLine1,
    heroLine2: site.heroLine2,
    heroDescription: site.heroDescription,
  };
}
