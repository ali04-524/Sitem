import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, History, LogOut, Plus, Save, Trash2, Undo2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { BotPackage, ReferenceInvite, TeamMember } from "@/data/savage-data";
import type { SiteContent } from "@/lib/content";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Yönetim Paneli | Savage Bots" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: AdminPage,
});

type AdminUser = { id: string; name: string; avatar: string | null };
type AuditEntry = { at: string; by: string; byId: string; action: string };
type TierKey = keyof BotPackage["tiers"];

const TIERS: { key: TierKey; label: string }[] = [
  { key: "weekly", label: "Haftalık" },
  { key: "monthly", label: "Aylık" },
  { key: "yearly", label: "Yıllık" },
  { key: "lifetime", label: "Sınırsız" },
];

const LOGIN_ERRORS: Record<string, string> = {
  forbidden: "Bu Discord hesabının panele erişim yetkisi yok.",
  denied: "Discord girişini iptal ettin.",
  state: "Giriş oturumu doğrulanamadı, tekrar dene.",
  oauth: "Discord ile iletişim kurulamadı, tekrar dene.",
  config: "Sunucu ayarları eksik (DISCORD_CLIENT_ID / DISCORD_CLIENT_SECRET / SESSION_SECRET).",
};

class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly details: string[] = [],
  ) {
    super(message);
  }
}

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...init,
    credentials: "same-origin",
    headers: { "content-type": "application/json", ...(init?.headers ?? {}) },
  });
  const data = (await response.json().catch(() => ({}))) as { message?: string; error?: string; details?: string[] };
  if (!response.ok) throw new ApiError(data.message ?? data.error ?? "Beklenmeyen hata", response.status, data.details ?? []);
  return data as T;
}

const randomId = () => Math.random().toString(36).slice(2, 10);

function move<T>(list: T[], from: number, to: number): T[] {
  if (to < 0 || to >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item as T);
  return copy;
}

/** "https://discord.gg/abc" ya da "discord.gg/abc" yapıştırılırsa sadece "abc" kalır. */
function extractInviteCode(value: string): string {
  const trimmed = value.trim().replace(/\/+$/, "");
  const last = trimmed.split("/").pop() ?? "";
  return last.replace(/[^A-Za-z0-9_-]/g, "");
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      {children}
      {hint && <p className="text-[11px] text-muted-foreground">{hint}</p>}
    </div>
  );
}

const panel = "rounded-2xl border border-border bg-card p-5";
const selectClass =
  "h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring";

function AdminPage() {
  const [status, setStatus] = useState<"loading" | "anon" | "ready">("loading");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [kvReady, setKvReady] = useState(true);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [savedJson, setSavedJson] = useState("");
  const [audit, setAudit] = useState<AuditEntry[]>([]);
  const [busy, setBusy] = useState(false);

  const applyServerState = useCallback((next: SiteContent, nextAudit?: AuditEntry[]) => {
    setContent(next);
    setSavedJson(JSON.stringify(next));
    if (nextAudit) setAudit(nextAudit);
  }, []);

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("error");
    if (code) setLoginError(LOGIN_ERRORS[code] ?? "Giriş yapılamadı.");
    (async () => {
      try {
        const me = await api<{ user: AdminUser; kvReady: boolean }>("/api/admin/me");
        setUser(me.user);
        setKvReady(me.kvReady);
        if (me.kvReady) {
          const data = await api<{ content: SiteContent; audit: AuditEntry[] }>("/api/admin/content");
          applyServerState(data.content, data.audit);
        }
        setStatus("ready");
      } catch {
        setStatus("anon");
      }
    })();
  }, [applyServerState]);

  const dirty = useMemo(() => content !== null && JSON.stringify(content) !== savedJson, [content, savedJson]);

  useEffect(() => {
    if (!dirty) return;
    const handler = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  const update = (fn: (current: SiteContent) => SiteContent) => setContent((current) => (current ? fn(current) : current));

  const save = async () => {
    if (!content) return;
    setBusy(true);
    try {
      const { updatedAt, updatedBy: _updatedBy, ...rest } = content;
      void _updatedBy;
      const data = await api<{ content: SiteContent; audit: AuditEntry[] }>("/api/admin/content", {
        method: "PUT",
        body: JSON.stringify({ content: rest, baseUpdatedAt: updatedAt }),
      });
      applyServerState(data.content, data.audit);
      toast.success("Kaydedildi. Değişiklik siteye ~30 saniye içinde yansır.");
    } catch (error) {
      if (error instanceof ApiError) {
        toast.error(error.message, { description: error.details.join("\n") || undefined });
      } else {
        toast.error("Kaydedilemedi.");
      }
    } finally {
      setBusy(false);
    }
  };

  const restore = async () => {
    if (!window.confirm("Bir önceki kaydedilmiş sürüme dönülsün mü? Kaydedilmemiş değişikliklerin kaybolur.")) return;
    setBusy(true);
    try {
      const data = await api<{ content: SiteContent; audit: AuditEntry[] }>("/api/admin/restore", { method: "POST", body: "{}" });
      applyServerState(data.content, data.audit);
      toast.success("Önceki sürüme dönüldü.");
    } catch (error) {
      toast.error(error instanceof ApiError ? error.message : "Geri dönülemedi.");
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    await fetch("/admin/auth/logout", { method: "POST", credentials: "same-origin" }).catch(() => undefined);
    window.location.assign("/admin");
  };

  if (status === "loading") {
    return <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">Yükleniyor…</div>;
  }

  if (status === "anon") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
        <div className={`${panel} w-full max-w-sm text-center`}>
          <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight">Savage Bots Yönetim</h1>
          <p className="mt-2 text-sm text-muted-foreground">Devam etmek için yetkili Discord hesabınla giriş yap.</p>
          {loginError && <p className="mt-4 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">{loginError}</p>}
          <a
            href="/admin/auth/login"
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-xl bg-discord-blurple px-6 text-sm font-semibold text-foreground hover:opacity-90"
          >
            Discord ile giriş yap
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            Yönetim Paneli
            {dirty && <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">Kaydedilmemiş değişiklik</span>}
          </div>
          <div className="flex items-center gap-2">
            {user?.avatar && (
              <img
                src={`https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=64`}
                alt=""
                className="size-7 rounded-full"
              />
            )}
            <span className="hidden text-xs text-muted-foreground sm:inline">{user?.name}</span>
            <Button size="sm" onClick={save} disabled={!dirty || busy || !kvReady}>
              <Save className="size-4" /> Kaydet
            </Button>
            <Button size="sm" variant="outline" onClick={logout} aria-label="Çıkış yap">
              <LogOut className="size-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8">
        {!kvReady && (
          <div className="mb-6 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
            KV bağlantısı bulunamadı (<code>CONTENT_KV</code>). <code>wrangler.jsonc</code> içindeki <code>kv_namespaces</code> ayarını ve ADMIN_KURULUM.md dosyasını kontrol et.
          </div>
        )}

        {content && (
          <Tabs defaultValue="packages">
            <TabsList className="mb-6 flex h-auto flex-wrap justify-start gap-1">
              <TabsTrigger value="packages">Paketler</TabsTrigger>
              <TabsTrigger value="references">Referanslar</TabsTrigger>
              <TabsTrigger value="team">Ekip</TabsTrigger>
              <TabsTrigger value="site">Site ayarları</TabsTrigger>
              <TabsTrigger value="maintenance">Bakım modu</TabsTrigger>
              <TabsTrigger value="history">Geçmiş</TabsTrigger>
            </TabsList>

            {/* PAKETLER */}
            <TabsContent value="packages" className="space-y-4">
              <p className="text-xs text-muted-foreground">Fiyatlar TL cinsindendir; USD ve EUR sitede kurla otomatik hesaplanır.</p>
              {content.packages.map((pkg, index) => (
                <div key={pkg.id} className={panel}>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <Field label="Paket adı">
                      <Input
                        value={pkg.name}
                        onChange={(e) => update((c) => ({ ...c, packages: c.packages.map((p, i) => (i === index ? { ...p, name: e.target.value } : p)) }))}
                      />
                    </Field>
                    <Field label="Alt başlık (ör. KORUMA)">
                      <Input
                        value={pkg.subtitle}
                        onChange={(e) => update((c) => ({ ...c, packages: c.packages.map((p, i) => (i === index ? { ...p, subtitle: e.target.value } : p)) }))}
                      />
                    </Field>
                    <Field label="Yakında etiketi">
                      <div className="flex h-9 items-center gap-2">
                        <Switch
                          checked={Boolean(pkg.comingSoon)}
                          onCheckedChange={(checked) =>
                            update((c) => ({
                              ...c,
                              packages: c.packages.map((p, i) => {
                                if (i !== index) return p;
                                const { comingSoon: _ignored, ...base } = p;
                                void _ignored;
                                return checked ? { ...base, comingSoon: true } : base;
                              }),
                            }))
                          }
                        />
                        <span className="text-xs text-muted-foreground">Satın alma kapalı, “yakında” görünür</span>
                      </div>
                    </Field>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                    {TIERS.map((tier) => (
                      <Field key={tier.key} label={`${tier.label} (₺)`}>
                        <Input
                          type="number"
                          min={0}
                          step={1}
                          value={pkg.tiers[tier.key]}
                          onChange={(e) => {
                            const value = Math.max(0, Math.round(Number(e.target.value) || 0));
                            update((c) => ({
                              ...c,
                              packages: c.packages.map((p, i) => (i === index ? { ...p, tiers: { ...p.tiers, [tier.key]: value } } : p)),
                            }));
                          }}
                        />
                      </Field>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                    <span className="font-mono text-[11px] text-muted-foreground">id: {pkg.id}</span>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" disabled={index === 0} onClick={() => update((c) => ({ ...c, packages: move(c.packages, index, index - 1) }))} aria-label="Yukarı">
                        <ArrowUp className="size-4" />
                      </Button>
                      <Button size="icon" variant="ghost" disabled={index === content.packages.length - 1} onClick={() => update((c) => ({ ...c, packages: move(c.packages, index, index + 1) }))} aria-label="Aşağı">
                        <ArrowDown className="size-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => {
                          if (window.confirm(`“${pkg.name}” paketi silinsin mi?`)) update((c) => ({ ...c, packages: c.packages.filter((_, i) => i !== index) }));
                        }}
                        aria-label="Sil"
                      >
                        <Trash2 className="size-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
              <Button
                variant="outline"
                disabled={content.packages.length >= 12}
                onClick={() =>
                  update((c) => ({
                    ...c,
                    packages: [...c.packages, { id: `bot-${randomId()}`, name: "Yeni bot", subtitle: "", tiers: { weekly: 0, monthly: 0, yearly: 0, lifetime: 0 } }],
                  }))
                }
              >
                <Plus className="size-4" /> Paket ekle
              </Button>
            </TabsContent>

            {/* REFERANSLAR */}
            <TabsContent value="references" className="space-y-3">
              <p className="text-xs text-muted-foreground">
                Sadece davet kodunu (ya da discord.gg/... bağlantısını) gir. Sunucu adı, simgesi ve üye sayısı Discord’dan otomatik çekilir. En fazla 24 sunucu.
              </p>
              {content.references.map((ref, index) => (
                <div key={ref.id} className={`${panel} flex items-center gap-3 !p-3`}>
                  <span className="w-6 text-center font-mono text-xs text-muted-foreground">{index + 1}</span>
                  <Input
                    value={ref.inviteCode}
                    placeholder="davet kodu"
                    onChange={(e) => update((c) => ({ ...c, references: c.references.map((r, i) => (i === index ? { ...r, inviteCode: e.target.value } : r)) }))}
                    onBlur={(e) => {
                      const code = extractInviteCode(e.target.value);
                      update((c) => ({ ...c, references: c.references.map((r, i) => (i === index ? { ...r, inviteCode: code } : r)) }));
                    }}
                  />
                  <a href={`https://discord.gg/${ref.inviteCode}`} target="_blank" rel="noreferrer" className="shrink-0 text-xs text-primary hover:underline">
                    Dene
                  </a>
                  <Button size="icon" variant="ghost" disabled={index === 0} onClick={() => update((c) => ({ ...c, references: move(c.references, index, index - 1) }))} aria-label="Yukarı">
                    <ArrowUp className="size-4" />
                  </Button>
                  <Button size="icon" variant="ghost" disabled={index === content.references.length - 1} onClick={() => update((c) => ({ ...c, references: move(c.references, index, index + 1) }))} aria-label="Aşağı">
                    <ArrowDown className="size-4" />
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => update((c) => ({ ...c, references: c.references.filter((_, i) => i !== index) }))} aria-label="Sil">
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </div>
              ))}
              <Button
                variant="outline"
                disabled={content.references.length >= 24}
                onClick={() => update((c) => ({ ...c, references: [...c.references, { id: randomId(), inviteCode: "" } satisfies ReferenceInvite] }))}
              >
                <Plus className="size-4" /> Referans ekle
              </Button>
            </TabsContent>

            {/* EKİP */}
            <TabsContent value="team" className="space-y-3">
              <p className="text-xs text-muted-foreground">Eklediğin üyeler sitedeki “Ekip” bölümünde kart olarak görünür. Liste boşsa sadece destek kartı gösterilir.</p>
              {content.team.map((member, index) => (
                <div key={member.id} className={`${panel} grid items-end gap-3 !p-3 sm:grid-cols-[1fr_1fr_160px_auto]`}>
                  <Field label="Ad">
                    <Input value={member.name} onChange={(e) => update((c) => ({ ...c, team: c.team.map((m, i) => (i === index ? { ...m, name: e.target.value, initial: e.target.value.slice(0, 1).toUpperCase() } : m)) }))} />
                  </Field>
                  <Field label="Discord adı / etiket">
                    <Input value={member.handle} onChange={(e) => update((c) => ({ ...c, team: c.team.map((m, i) => (i === index ? { ...m, handle: e.target.value } : m)) }))} />
                  </Field>
                  <Field label="Rol">
                    <select
                      className={selectClass}
                      value={member.role}
                      onChange={(e) => update((c) => ({ ...c, team: c.team.map((m, i) => (i === index ? { ...m, role: e.target.value as TeamMember["role"] } : m)) }))}
                    >
                      <option value="FOUNDER">Kurucu</option>
                      <option value="MANAGEMENT">Yönetim</option>
                      <option value="STAFF">Ekip</option>
                    </select>
                  </Field>
                  <div className="flex gap-1">
                    <Button size="icon" variant="ghost" disabled={index === 0} onClick={() => update((c) => ({ ...c, team: move(c.team, index, index - 1) }))} aria-label="Yukarı">
                      <ArrowUp className="size-4" />
                    </Button>
                    <Button size="icon" variant="ghost" disabled={index === content.team.length - 1} onClick={() => update((c) => ({ ...c, team: move(c.team, index, index + 1) }))} aria-label="Aşağı">
                      <ArrowDown className="size-4" />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={() => update((c) => ({ ...c, team: c.team.filter((_, i) => i !== index) }))} aria-label="Sil">
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))}
              <Button
                variant="outline"
                disabled={content.team.length >= 30}
                onClick={() => update((c) => ({ ...c, team: [...c.team, { id: randomId(), name: "", handle: "", role: "STAFF", initial: "" } satisfies TeamMember] }))}
              >
                <Plus className="size-4" /> Üye ekle
              </Button>
            </TabsContent>

            {/* SİTE AYARLARI */}
            <TabsContent value="site" className="space-y-4">
              <div className={`${panel} space-y-4`}>
                <div className="flex items-center gap-3">
                  <Switch checked={content.site.announcementEnabled} onCheckedChange={(v) => update((c) => ({ ...c, site: { ...c.site, announcementEnabled: v } }))} />
                  <Label>Üstteki duyuru bandını göster</Label>
                </div>
                <Field label="Duyuru metni" hint="Örn. “Partnerlere özel %10 indirim!”">
                  <Input value={content.site.announcement} maxLength={160} onChange={(e) => update((c) => ({ ...c, site: { ...c.site, announcement: e.target.value } }))} />
                </Field>
              </div>
              <div className={`${panel} grid gap-4 sm:grid-cols-2`}>
                <Field label="Discord davet linki" hint="https://discord.gg/... biçiminde">
                  <Input value={content.site.discordUrl} onChange={(e) => update((c) => ({ ...c, site: { ...c.site, discordUrl: e.target.value } }))} />
                </Field>
                <Field label="Sitede görünen etiket">
                  <Input value={content.site.discordLabel} maxLength={60} onChange={(e) => update((c) => ({ ...c, site: { ...c.site, discordLabel: e.target.value } }))} />
                </Field>
              </div>
              <div className={`${panel} space-y-4`}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Ana başlık 1. satır">
                    <Input value={content.site.heroLine1} maxLength={40} onChange={(e) => update((c) => ({ ...c, site: { ...c.site, heroLine1: e.target.value } }))} />
                  </Field>
                  <Field label="Ana başlık 2. satır (renkli)">
                    <Input value={content.site.heroLine2} maxLength={40} onChange={(e) => update((c) => ({ ...c, site: { ...c.site, heroLine2: e.target.value } }))} />
                  </Field>
                </div>
                <Field label="Ana sayfa açıklaması">
                  <Textarea rows={3} value={content.site.heroDescription} maxLength={300} onChange={(e) => update((c) => ({ ...c, site: { ...c.site, heroDescription: e.target.value } }))} />
                </Field>
              </div>
              <p className="text-xs text-muted-foreground">Not: Sitenin İngilizce modu yalnızca koddaki hazır metinleri çevirir; buradan değiştirdiğin metinler İngilizce modda Türkçe kalır.</p>
            </TabsContent>

            {/* BAKIM */}
            <TabsContent value="maintenance" className="space-y-4">
              <div className={`${panel} space-y-4`}>
                <div className="flex items-center gap-3">
                  <Switch checked={content.maintenance.enabled} onCheckedChange={(v) => update((c) => ({ ...c, maintenance: { ...c.maintenance, enabled: v } }))} />
                  <Label>Bakım modu {content.maintenance.enabled ? "AÇIK" : "kapalı"}</Label>
                </div>
                <Field label="Ziyaretçilere gösterilecek mesaj">
                  <Textarea rows={3} value={content.maintenance.message} maxLength={300} onChange={(e) => update((c) => ({ ...c, maintenance: { ...c.maintenance, message: e.target.value } }))} />
                </Field>
                <p className="text-xs text-muted-foreground">
                  Açıkken tüm ziyaretçiler tam ekran bakım sayfası görür. Bu yönetim paneli (<code>/admin</code>) her zaman erişilebilir kalır. Kaydettikten sonra etki ~30 saniye içinde başlar.
                </p>
              </div>
            </TabsContent>

            {/* GEÇMİŞ */}
            <TabsContent value="history" className="space-y-4">
              <div className={`${panel} flex flex-wrap items-center justify-between gap-3`}>
                <div className="text-sm">
                  <div className="font-medium">Son kayıt</div>
                  <div className="text-xs text-muted-foreground">
                    {content.updatedAt ? `${new Date(content.updatedAt).toLocaleString("tr-TR")} · ${content.updatedBy ?? "?"}` : "Henüz panelden kayıt yapılmadı (varsayılan içerik)"}
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={restore} disabled={busy || !kvReady}>
                  <Undo2 className="size-4" /> Önceki sürüme dön
                </Button>
              </div>
              <div className={`${panel} !p-0`}>
                {audit.length === 0 && <p className="p-5 text-sm text-muted-foreground">Kayıt yok.</p>}
                {audit.map((entry, index) => (
                  <div key={`${entry.at}-${index}`} className="flex items-start gap-3 border-b border-border px-5 py-3 last:border-b-0">
                    <History className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <div className="text-sm">
                      <div>{entry.action}</div>
                      <div className="text-xs text-muted-foreground">
                        {entry.by} · {new Date(entry.at).toLocaleString("tr-TR")}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        )}
      </main>
    </div>
  );
}
