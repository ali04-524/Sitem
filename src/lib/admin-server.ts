// Admin paneli sunucu tarafı (Cloudflare Worker): Discord OAuth girişi, imzalı oturum çerezi,
// KV'de içerik saklama ve admin API'si. src/server.ts içinden çağrılır.
import { DEFAULT_CONTENT, toPublic, type SiteContent } from "./content";
import { contentInputSchema, storedContentSchema } from "./content-schema";

type KVLike = {
  get(key: string, type: "json"): Promise<unknown>;
  put(key: string, value: string): Promise<void>;
};

export type AppEnv = {
  CONTENT_KV?: KVLike;
  ADMIN_DISCORD_IDS?: string;
  DISCORD_CLIENT_ID?: string;
  DISCORD_CLIENT_SECRET?: string;
  SESSION_SECRET?: string;
};

type Session = { id: string; name: string; avatar: string | null; exp: number };
type AuditEntry = { at: string; by: string; byId: string; action: string };

const KEY_CONTENT = "content";
const KEY_PREV = "content:prev";
const KEY_AUDIT = "audit";
const SESSION_COOKIE = "sb_session";
const STATE_COOKIE = "sb_oauth_state";
const SESSION_SECONDS = 60 * 60 * 24 * 7;
const AUDIT_LIMIT = 50;

const encoder = new TextEncoder();
const decoder = new TextDecoder();

// ---------- ortam (env) ----------

/**
 * Nitro, Cloudflare `env` nesnesini her zaman fetch'in 2. parametresi olarak vermeyebilir.
 * Sırayla: 2. parametre → request.runtime.cloudflare.env → `cloudflare:workers` modülü.
 */
export async function resolveEnv(request: Request, envArg: unknown): Promise<AppEnv> {
  const fromRequest = (request as unknown as { runtime?: { cloudflare?: { env?: unknown } } }).runtime
    ?.cloudflare?.env;
  for (const candidate of [envArg, fromRequest]) {
    if (candidate && typeof candidate === "object") {
      const keys = Object.keys(candidate);
      if (keys.some((key) => key === "CONTENT_KV" || key === "SESSION_SECRET" || key === "DISCORD_CLIENT_ID")) {
        return candidate as AppEnv;
      }
    }
  }
  try {
    const specifier = "cloudflare:workers";
    const mod = (await import(/* @vite-ignore */ specifier)) as { env?: AppEnv };
    if (mod.env) return mod.env;
  } catch {
    /* yerel `vite dev` ortamında yok */
  }
  return {};
}

function adminIds(env: AppEnv): Set<string> {
  return new Set(
    (env.ADMIN_DISCORD_IDS ?? "")
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean),
  );
}

// ---------- küçük yardımcılar ----------

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

function redirect(location: string, cookies: string[] = []): Response {
  const headers = new Headers({ location, "cache-control": "no-store" });
  for (const value of cookies) headers.append("set-cookie", value);
  return new Response(null, { status: 302, headers });
}

function readCookie(request: Request, name: string): string | null {
  const raw = request.headers.get("cookie") ?? "";
  for (const part of raw.split(";")) {
    const index = part.indexOf("=");
    if (index < 0) continue;
    if (part.slice(0, index).trim() !== name) continue;
    try {
      return decodeURIComponent(part.slice(index + 1).trim());
    } catch {
      return null;
    }
  }
  return null;
}

function buildCookie(name: string, value: string, opts: { maxAge: number; path: string; secure: boolean }): string {
  return `${name}=${encodeURIComponent(value)}; Path=${opts.path}; Max-Age=${opts.maxAge}; HttpOnly; SameSite=Lax${
    opts.secure ? "; Secure" : ""
  }`;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): Uint8Array {
  const binary = atob(value.replace(/-/g, "+").replace(/_/g, "/"));
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}

function randomHex(bytes: number): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(bytes)), (b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function hmac(secret: string, data: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]);
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(data));
  return toBase64Url(new Uint8Array(signature));
}

// ---------- oturum ----------

async function signSession(secret: string, session: Session): Promise<string> {
  const body = toBase64Url(encoder.encode(JSON.stringify(session)));
  return `${body}.${await hmac(secret, body)}`;
}

/** Çerezi doğrular; ayrıca kişi hâlâ ADMIN_DISCORD_IDS listesinde mi diye bakar (listeden çıkarılan anında kovulur). */
async function readSession(request: Request, env: AppEnv): Promise<Session | null> {
  if (!env.SESSION_SECRET) return null;
  const raw = readCookie(request, SESSION_COOKIE);
  if (!raw) return null;
  const [body, signature] = raw.split(".");
  if (!body || !signature) return null;
  const expected = await hmac(env.SESSION_SECRET, body);
  if (!safeEqual(signature, expected)) return null;
  try {
    const session = JSON.parse(decoder.decode(fromBase64Url(body))) as Session;
    if (typeof session.id !== "string" || typeof session.exp !== "number") return null;
    if (session.exp < Date.now() / 1000) return null;
    if (!adminIds(env).has(session.id)) return null;
    return session;
  } catch {
    return null;
  }
}

// ---------- içerik (KV) ----------

export async function loadContent(env: AppEnv): Promise<SiteContent> {
  if (!env.CONTENT_KV) return DEFAULT_CONTENT;
  try {
    const raw = await env.CONTENT_KV.get(KEY_CONTENT, "json");
    if (raw == null) return DEFAULT_CONTENT;
    const parsed = storedContentSchema.safeParse(raw);
    return parsed.success ? (parsed.data as SiteContent) : DEFAULT_CONTENT;
  } catch (error) {
    console.error("KV okuma hatası", error);
    return DEFAULT_CONTENT;
  }
}

async function loadAudit(kv: KVLike): Promise<AuditEntry[]> {
  try {
    const raw = await kv.get(KEY_AUDIT, "json");
    return Array.isArray(raw) ? (raw as AuditEntry[]) : [];
  } catch {
    return [];
  }
}

async function pushAudit(kv: KVLike, entry: AuditEntry): Promise<void> {
  const list = await loadAudit(kv);
  await kv.put(KEY_AUDIT, JSON.stringify([entry, ...list].slice(0, AUDIT_LIMIT)));
}

const SECTION_LABELS: [keyof SiteContent, string][] = [
  ["packages", "paketler"],
  ["references", "referanslar"],
  ["team", "ekip"],
  ["site", "site ayarları"],
];

function describeChange(before: SiteContent, after: SiteContent): string {
  const parts: string[] = [];
  for (const [key, label] of SECTION_LABELS) {
    if (JSON.stringify(before[key]) !== JSON.stringify(after[key])) parts.push(label);
  }
  if (before.maintenance.enabled !== after.maintenance.enabled) {
    parts.push(after.maintenance.enabled ? "bakım modunu AÇTI" : "bakım modunu kapattı");
  } else if (before.maintenance.message !== after.maintenance.message) {
    parts.push("bakım mesajı");
  }
  return parts.length ? `Güncellendi: ${parts.join(", ")}` : "Kaydedildi (değişiklik yok)";
}

/** Bu veri merkezindeki önbelleği temizler (diğer bölgeler en geç ~30 sn içinde yenilenir). */
async function purgeCaches(origin: string): Promise<void> {
  const cache = (globalThis as unknown as { caches?: { default?: Cache } }).caches?.default;
  if (!cache) return;
  await Promise.all(
    ["/api/content", "/api/references"].map((path) =>
      cache.delete(new Request(origin + path, { method: "GET" })).catch(() => false),
    ),
  );
}

// ---------- Discord OAuth ----------

async function handleLogin(url: URL, env: AppEnv): Promise<Response> {
  if (!env.DISCORD_CLIENT_ID || !env.DISCORD_CLIENT_SECRET || !env.SESSION_SECRET) {
    return redirect("/admin?error=config");
  }
  const state = randomHex(16);
  const authorize = new URL("https://discord.com/oauth2/authorize");
  authorize.searchParams.set("client_id", env.DISCORD_CLIENT_ID);
  authorize.searchParams.set("response_type", "code");
  authorize.searchParams.set("scope", "identify");
  authorize.searchParams.set("redirect_uri", `${url.origin}/admin/auth/callback`);
  authorize.searchParams.set("state", state);
  return redirect(authorize.toString(), [
    buildCookie(STATE_COOKIE, state, { maxAge: 600, path: "/admin/auth", secure: url.protocol === "https:" }),
  ]);
}

async function handleCallback(request: Request, url: URL, env: AppEnv): Promise<Response> {
  const secure = url.protocol === "https:";
  const clearState = buildCookie(STATE_COOKIE, "", { maxAge: 0, path: "/admin/auth", secure });
  const fail = (code: string) => redirect(`/admin?error=${code}`, [clearState]);

  if (!env.DISCORD_CLIENT_ID || !env.DISCORD_CLIENT_SECRET || !env.SESSION_SECRET) return fail("config");
  if (url.searchParams.get("error")) return fail("denied");

  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const expectedState = readCookie(request, STATE_COOKIE);
  if (!code || !state || !expectedState || !safeEqual(state, expectedState)) return fail("state");

  try {
    const tokenResponse = await fetch("https://discord.com/api/v10/oauth2/token", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: env.DISCORD_CLIENT_ID,
        client_secret: env.DISCORD_CLIENT_SECRET,
        grant_type: "authorization_code",
        code,
        redirect_uri: `${url.origin}/admin/auth/callback`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!tokenResponse.ok) return fail("oauth");
    const token = (await tokenResponse.json()) as { access_token?: string };
    if (!token.access_token) return fail("oauth");

    const userResponse = await fetch("https://discord.com/api/v10/users/@me", {
      headers: { authorization: `Bearer ${token.access_token}` },
      signal: AbortSignal.timeout(8000),
    });
    if (!userResponse.ok) return fail("oauth");
    const user = (await userResponse.json()) as {
      id?: string;
      username?: string;
      global_name?: string | null;
      avatar?: string | null;
    };
    if (!user.id) return fail("oauth");
    if (!adminIds(env).has(user.id)) return fail("forbidden");

    const session: Session = {
      id: user.id,
      name: user.global_name || user.username || user.id,
      avatar: user.avatar ?? null,
      exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS,
    };
    const value = await signSession(env.SESSION_SECRET, session);
    return redirect("/admin", [
      clearState,
      buildCookie(SESSION_COOKIE, value, { maxAge: SESSION_SECONDS, path: "/", secure }),
    ]);
  } catch (error) {
    console.error("Discord giriş hatası", error);
    return fail("oauth");
  }
}

// ---------- ana yönlendirici ----------

const CONTENT_PATH = "/api/content";

/** Admin ile ilgili yolları işler; ilgili değilse `null` döner (istek TanStack'e gider). */
export async function handleAdminRoutes(request: Request, envArg: unknown, ctx: unknown): Promise<Response | null> {
  const url = new URL(request.url);
  const path = url.pathname;
  const relevant = path === CONTENT_PATH || path.startsWith("/api/admin/") || path.startsWith("/admin/auth/");
  if (!relevant) return null;

  const env = await resolveEnv(request, envArg);
  const waitUntil = (ctx as { waitUntil?: (p: Promise<unknown>) => void } | undefined)?.waitUntil;

  // Herkese açık içerik: KV'den okunur, edge'de 30 sn önbelleğe alınır.
  if (path === CONTENT_PATH) {
    if (request.method !== "GET") return json({ error: "method_not_allowed" }, 405);
    const cache = (globalThis as unknown as { caches?: { default?: Cache } }).caches?.default;
    const cacheKey = new Request(url.origin + CONTENT_PATH, { method: "GET" });
    const cached = cache ? await cache.match(cacheKey) : undefined;
    if (cached) return cached;
    const response = new Response(JSON.stringify(toPublic(await loadContent(env))), {
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "public, max-age=0, s-maxage=30",
      },
    });
    if (cache && waitUntil) waitUntil.call(ctx, cache.put(cacheKey, response.clone()));
    return response;
  }

  // Giriş akışı
  if (path === "/admin/auth/login" && request.method === "GET") return handleLogin(url, env);
  if (path === "/admin/auth/callback" && request.method === "GET") return handleCallback(request, url, env);

  // Buradan sonrası: yalnızca oturumu olan yöneticiler.
  const isWrite = request.method !== "GET";
  if (isWrite && request.headers.get("origin") !== url.origin) return json({ error: "bad_origin" }, 403);

  if (path === "/admin/auth/logout" && request.method === "POST") {
    return new Response(null, {
      status: 204,
      headers: {
        "set-cookie": buildCookie(SESSION_COOKIE, "", { maxAge: 0, path: "/", secure: url.protocol === "https:" }),
        "cache-control": "no-store",
      },
    });
  }

  const session = await readSession(request, env);
  if (!session) return json({ error: "unauthorized" }, 401);
  const kv = env.CONTENT_KV;

  if (path === "/api/admin/me" && request.method === "GET") {
    return json({ user: { id: session.id, name: session.name, avatar: session.avatar }, kvReady: Boolean(kv) });
  }

  if (!kv) return json({ error: "kv_missing", message: "CONTENT_KV bağlantısı yok (wrangler.jsonc kv_namespaces)." }, 503);

  if (path === "/api/admin/content" && request.method === "GET") {
    return json({ content: await loadContent(env), audit: await loadAudit(kv) });
  }

  if (path === "/api/admin/content" && request.method === "PUT") {
    const body = (await request.json().catch(() => null)) as { content?: unknown; baseUpdatedAt?: string | null } | null;
    const parsed = contentInputSchema.safeParse(body?.content);
    if (!parsed.success) {
      return json(
        {
          error: "validation",
          message: "Kaydedilemedi: bazı alanlar geçersiz.",
          details: parsed.error.issues.slice(0, 5).map((issue) => `${issue.path.join(".")}: ${issue.message}`),
        },
        400,
      );
    }
    const current = await loadContent(env);
    if ((body?.baseUpdatedAt ?? null) !== current.updatedAt) {
      return json(
        { error: "conflict", message: "Bu içeriği başka bir yönetici değiştirdi. Sayfayı yenileyip tekrar dene." },
        409,
      );
    }
    const next: SiteContent = {
      ...(parsed.data as Omit<SiteContent, "updatedAt" | "updatedBy">),
      updatedAt: new Date().toISOString(),
      updatedBy: session.name,
    };
    await kv.put(KEY_PREV, JSON.stringify(current));
    await kv.put(KEY_CONTENT, JSON.stringify(next));
    await pushAudit(kv, { at: next.updatedAt as string, by: session.name, byId: session.id, action: describeChange(current, next) });
    await purgeCaches(url.origin);
    return json({ content: next, audit: await loadAudit(kv) });
  }

  if (path === "/api/admin/restore" && request.method === "POST") {
    const rawPrev = await kv.get(KEY_PREV, "json");
    const prev = storedContentSchema.safeParse(rawPrev);
    if (!prev.success) return json({ error: "no_backup", message: "Geri dönülecek önceki sürüm yok." }, 404);
    const current = await loadContent(env);
    const restored: SiteContent = {
      ...(prev.data as SiteContent),
      updatedAt: new Date().toISOString(),
      updatedBy: session.name,
    };
    await kv.put(KEY_PREV, JSON.stringify(current));
    await kv.put(KEY_CONTENT, JSON.stringify(restored));
    await pushAudit(kv, { at: restored.updatedAt as string, by: session.name, byId: session.id, action: "Önceki sürüme geri dönüldü" });
    await purgeCaches(url.origin);
    return json({ content: restored, audit: await loadAudit(kv) });
  }

  return json({ error: "not_found" }, 404);
}
