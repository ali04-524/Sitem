import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { loadReferences } from "./lib/references";
import { handleAdminRoutes, loadContent, resolveEnv } from "./lib/admin-server";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// /api/references: Discord davet bilgilerini Cloudflare edge cache'inde 10 dk tutar.
// Böylece ziyaretçi başına 9 Discord isteği yerine tüm ziyaretçiler için dakikada en fazla 9 istek gider.
const REFERENCES_PATH = "/api/references";
const REFERENCES_TTL_SECONDS = 600;

async function handleReferences(request: Request, env: unknown, ctx: unknown): Promise<Response> {
  const cache = (globalThis as unknown as { caches?: { default?: Cache } }).caches?.default;
  const cacheKey = new Request(new URL(request.url).origin + REFERENCES_PATH, { method: "GET" });
  const cached = cache ? await cache.match(cacheKey) : undefined;
  if (cached) return cached;

  // Davet listesi admin panelinden (KV) gelir; KV yoksa savage-data.ts varsayılanı kullanılır.
  const content = await loadContent(await resolveEnv(request, env));
  const data = await loadReferences(content.references);
  const allLive = data.every((item) => item.name !== "Partner sunucusu");
  const response = new Response(JSON.stringify(data), {
    headers: {
      "content-type": "application/json; charset=utf-8",
      // Hepsi geldiyse 10 dk; eksik varsa çok kısa tut ki hemen yeniden denensin.
      "cache-control": allLive
        ? `public, max-age=60, s-maxage=${REFERENCES_TTL_SECONDS}`
        : "public, max-age=0, s-maxage=15",
    },
  });
  const waitUntil = (ctx as { waitUntil?: (p: Promise<unknown>) => void } | undefined)?.waitUntil;
  if (cache && waitUntil) waitUntil.call(ctx, cache.put(cacheKey, response.clone()));
  return response;
}

function withSecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Frame-Options", "DENY");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Content-Security-Policy", "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const { pathname } = new URL(request.url);
      if (pathname === REFERENCES_PATH && request.method === "GET") {
        return await handleReferences(request, env, ctx);
      }
      // Admin paneli: /api/content, /api/admin/*, /admin/auth/* (sayfanın kendisi /admin → TanStack)
      const adminResponse = await handleAdminRoutes(request, env, ctx);
      if (adminResponse) return withSecurityHeaders(adminResponse);

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      return withSecurityHeaders(normalized);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
