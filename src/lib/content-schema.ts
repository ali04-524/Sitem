// Admin panelinden gelen içeriğin sunucu tarafı doğrulaması (yalnızca Worker'da kullan).
import { z } from "zod";

const price = z.number().int().min(0).max(1_000_000);
const text = (max: number) => z.string().trim().max(max);

const packageSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]{1,32}$/, "Paket kimliği: küçük harf, rakam ve tire"),
  name: text(40).min(1, "Paket adı boş olamaz"),
  subtitle: text(30),
  comingSoon: z.boolean().optional(),
  tiers: z.object({ weekly: price, monthly: price, yearly: price, lifetime: price }),
});

const referenceSchema = z.object({
  id: z.string().min(1).max(40),
  inviteCode: z.string().regex(/^[A-Za-z0-9_-]{2,32}$/, "Geçersiz davet kodu"),
});

const teamSchema = z.object({
  id: z.string().min(1).max(40),
  name: text(40).min(1, "Üye adı boş olamaz"),
  handle: text(40),
  role: z.enum(["FOUNDER", "MANAGEMENT", "STAFF"]),
  initial: text(2),
});

const siteSchema = z.object({
  announcementEnabled: z.boolean(),
  announcement: text(160),
  discordUrl: z
    .string()
    .trim()
    .regex(/^https:\/\/(discord\.gg|discord\.com)\/[\w\-/]+$/, "Discord linki https://discord.gg/... biçiminde olmalı"),
  discordLabel: text(60).min(1),
  heroLine1: text(40).min(1),
  heroLine2: text(40).min(1),
  heroDescription: text(300),
});

const maintenanceSchema = z.object({ enabled: z.boolean(), message: text(300) });

const unique = (items: { id: string }[]) => new Set(items.map((i) => i.id)).size === items.length;

/** Admin panelinden gelen (updatedAt/updatedBy içermeyen) içerik. */
export const contentInputSchema = z.object({
  packages: z.array(packageSchema).max(12).refine(unique, "Paket kimlikleri benzersiz olmalı"),
  references: z.array(referenceSchema).max(24).refine(unique, "Referans kimlikleri benzersiz olmalı"),
  team: z.array(teamSchema).max(30).refine(unique, "Ekip kimlikleri benzersiz olmalı"),
  site: siteSchema,
  maintenance: maintenanceSchema,
});

/** KV'den okunan kayıt. */
export const storedContentSchema = contentInputSchema.extend({
  updatedAt: z.string().nullable(),
  updatedBy: z.string().nullable(),
});
