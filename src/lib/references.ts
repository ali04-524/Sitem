import { REFERENCE_INVITES } from "@/data/savage-data";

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

async function loadOne(reference: { id: string; inviteCode: string }): Promise<LiveReference | null> {
  try {
    const response = await fetch(
      `https://discord.com/api/v10/invites/${encodeURIComponent(reference.inviteCode)}?with_counts=true`,
      { signal: AbortSignal.timeout(4000) },
    );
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
        typeof payload.approximate_member_count === "number" ? payload.approximate_member_count : null,
      active:
        typeof payload.approximate_presence_count === "number"
          ? payload.approximate_presence_count
          : null,
    };
  } catch {
    return null;
  }
}

/** Discord davet bilgilerini tek seferde (sunucu tarafında) toplar. Başarısız olanlar genel adla döner. */
export async function loadReferences(): Promise<LiveReference[]> {
  const results = await Promise.all(REFERENCE_INVITES.map(loadOne));
  return REFERENCE_INVITES.map(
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
