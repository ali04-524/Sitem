// Sitenin yönetilebilir içeriği: tipler + varsayılanlar.
// Bu dosya hem tarayıcıda hem Worker'da kullanılır, bu yüzden zod gibi ağır bağımlılık İÇERMEZ.
// Doğrulama kuralları: content-schema.ts (yalnızca sunucu).
import {
  BOT_PACKAGES,
  BRAND,
  REFERENCE_INVITES,
  TEAM_MEMBERS,
  type BotPackage,
  type ReferenceInvite,
  type TeamMember,
} from "@/data/savage-data";

export interface SiteSettings {
  announcementEnabled: boolean;
  announcement: string;
  discordUrl: string;
  discordLabel: string;
  heroLine1: string;
  heroLine2: string;
  heroDescription: string;
}

export interface MaintenanceSettings {
  enabled: boolean;
  message: string;
}

/** Ziyaretçilerin gördüğü içerik (/api/content). */
export interface PublicContent {
  packages: BotPackage[];
  references: ReferenceInvite[];
  team: TeamMember[];
  site: SiteSettings;
  maintenance: MaintenanceSettings;
}

/** KV'de saklanan tam içerik. */
export interface SiteContent extends PublicContent {
  updatedAt: string | null;
  updatedBy: string | null;
}

export const DEFAULT_CONTENT: SiteContent = {
  packages: BOT_PACKAGES,
  references: REFERENCE_INVITES,
  team: TEAM_MEMBERS,
  site: {
    announcementEnabled: true,
    announcement: BRAND.announcement,
    discordUrl: BRAND.discordUrl,
    discordLabel: BRAND.discordLabel,
    heroLine1: BRAND.heroLine1,
    heroLine2: BRAND.heroLine2,
    heroDescription: BRAND.heroDescription,
  },
  maintenance: {
    enabled: false,
    message: "Site kısa süreli bakımda. Birazdan tekrar buradayız.",
  },
  updatedAt: null,
  updatedBy: null,
};

export function toPublic(content: SiteContent): PublicContent {
  return {
    packages: content.packages,
    references: content.references,
    team: content.team,
    site: content.site,
    maintenance: content.maintenance,
  };
}

export const DEFAULT_PUBLIC_CONTENT: PublicContent = toPublic(DEFAULT_CONTENT);
