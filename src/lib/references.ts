import { REFERENCE_INVITES, type ReferenceInvite } from "@/data/savage-data";

export type LiveReference = {
  id: string;
  inviteCode: string;
  name: string;
  icon: string | null;
  banner: string | null;
  members: number | null;
  active: number | null;
};

const extension = (hash: string) => (hash.startsWith("a_") ? "gif" : "png");

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Tek bir davet bilgisini çeker. Hem sunucuda hem tarayıcıda çalışır; geçici hatalarda 1 kez tekrar dener. */
export async function loadOne(reference: {
  id: string;
  inviteCode: string;
}): Promise<LiveReference | null> {
  // Tarayıcıda özel başlık CORS ön isteği tetikler; yalnızca sunucuda gönderiyoruz.
  const headers: Record<string, string> =
    typeof window === "undefined"
      ? { "User-Agent": "SavageBotsWebsite/1.0 (+https://discord.gg/savagebots)", Accept: "application/json" }
      : {};
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(
        `https://discord.com/api/v10/invites/${encodeURIComponent(reference.inviteCode)}?with_counts=true`,
        { headers, signal: AbortSignal.timeout(6000) },
      );
      if (response.status === 429 || response.status >= 500) {
        await sleep(500);
        continue;
      }
      if (!response.ok) return null;
      const payload = (await response.json()) as {
        guild?: { id: string; name?: string; icon?: string; banner?: string; splash?: string };
        approximate_member_count?: unknown;
        approximate_presence_count?: unknown;
      };
      const guild = payload.guild;
      if (!guild?.name) return null;
      return {
        id: reference.id,
        inviteCode: reference.inviteCode,
        name: guild.name,
        icon: guild.icon
          ? `https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.${extension(guild.icon)}?size=128`
          : null,
        banner: guild.banner
          ? `https://cdn.discordapp.com/banners/${guild.id}/${guild.banner}.${extension(guild.banner)}?size=1024`
          : guild.splash
            ? `https://cdn.discordapp.com/splashes/${guild.id}/${guild.splash}.png?size=1024`
            : null,
        members:
          typeof payload.approximate_member_count === "number"
            ? payload.approximate_member_count
            : null,
        active:
          typeof payload.approximate_presence_count === "number"
            ? payload.approximate_presence_count
            : null,
      };
    } catch {
      if (attempt === 1) return null;
      await sleep(300);
    }
  }
  return null;
}

// Aynı anda en fazla `limit` istek (Workers eşzamanlı bağlantı sınırı + Discord hız sınırı için).
async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const out = new Array<R>(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    for (;;) {
      const index = next++;
      if (index >= items.length) return;
      out[index] = await fn(items[index] as T);
    }
  });
  await Promise.all(workers);
  return out;
}

/** Discord davet bilgilerini tek seferde (sunucu tarafında) toplar. Başarısız olanlar genel adla döner. */
export async function loadReferences(invites: ReferenceInvite[] = REFERENCE_INVITES): Promise<LiveReference[]> {
  const results = await mapLimit(invites, 3, loadOne);
  return invites.map(
    (reference, index) =>
      results[index] ?? {
        id: reference.id,
        inviteCode: reference.inviteCode,
        name: "Partner sunucusu",
        icon: null,
        banner: null,
        members: null,
        active: null,
      },
  );
}
