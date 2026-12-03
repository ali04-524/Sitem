import { useState, type ReactNode } from "react";
import { Gift, PartyPopper } from "lucide-react";
import savageLogo from "@/assets/savage-logo.png";
import { BRAND } from "@/data/savage-data";

const BTN = "rounded-md border border-border bg-secondary px-3 py-1.5 text-[13px] font-medium text-foreground transition-colors hover:border-primary/50";

function Message({ time, children }: { time: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <img src={savageLogo} alt={BRAND.name} className="size-9 shrink-0 object-contain" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-sm font-semibold text-foreground">{BRAND.name}</span>
          <span className="rounded bg-discord-blurple px-1.5 py-0.5 text-[10px] font-semibold uppercase">Bot</span>
          <span className="text-muted-foreground">{time}</span>
        </div>
        <div className="mt-2 rounded-lg border border-border border-l-4 border-l-primary bg-discord-embed p-4 text-[13px] text-muted-foreground">
          {children}
        </div>
      </div>
    </div>
  );
}

function Intro({ icon, tag, title, text }: { icon: ReactNode; tag: string; title: string; text: string }) {
  return (
    <div className="lg:col-span-5">
      <div className="inline-flex items-center gap-2 font-mono text-xs text-primary">{icon}<span>{tag}</span></div>
      <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl">{title}</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{text}</p>
    </div>
  );
}

function GiveawayDemo() {
  const [joined, setJoined] = useState(false);
  return (
    <div className="space-y-4 rounded-2xl border border-border bg-discord-bg p-5">
      <Message time="Bugün 20:00">
        <div className="text-sm font-semibold text-foreground">🎉 Çekiliş başladı</div>
        <p className="mt-2">Ödül: <strong className="text-foreground">1 Aylık Nitro</strong></p>
        <p>Kazanan sayısı: <strong className="text-foreground">1</strong></p>
        <p>Gerekli rol: <span className="text-primary">@Üye</span></p>
        <div className="mt-3 flex items-center gap-3">
          <button type="button" aria-pressed={joined} onClick={() => setJoined((v) => !v)} className={BTN}>🎉 Katıl</button>
          <span>Katılımcı: <strong className="text-foreground">{joined ? 48 : 47}</strong></span>
        </div>
      </Message>
      <Message time="Bugün 21:00">
        <div className="text-sm font-semibold text-foreground">🏆 Çekiliş sonuçlandı</div>
        <p className="mt-2">Tebrikler <span className="text-primary">@kazanan</span>! Ödülün için ticket aç.</p>
      </Message>
    </div>
  );
}

function MusicDemo() {
  const [playing, setPlaying] = useState(true);
  const [volume, setVolume] = useState(70);
  const filled = Math.round(volume / 10);
  const btn = `${BTN} px-4 py-2 font-semibold`;
  return (
    <Message time="Bugün 22:20">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs">{playing ? "♪ Şimdi çalıyor" : "♪ Duraklatıldı"}</div>
          <div className="mt-1 text-lg font-bold leading-snug text-[#00a8fc]" translate="no">Ati242 - Babyglock (Official Video)</div>
          <div className="mt-1 text-foreground" translate="no">Ati242 · <span className="rounded bg-discord-blurple/30 px-1">@ratcxn</span></div>
        </div>
        <div className="flex size-20 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/60 to-black text-3xl text-white" aria-hidden="true">♫</div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-foreground">
        <code className="rounded border border-border bg-secondary px-1 font-mono text-[12px]">0:13</code>
        <span className="font-mono tracking-tight" aria-hidden="true">{"▰" + "▱".repeat(15)}</span>
        <code className="rounded border border-border bg-secondary px-1 font-mono text-[12px]">2:49</code>
      </div>
      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-foreground">
        <span>Ses</span>
        <span className="font-mono tracking-tight" aria-hidden="true">{"▰".repeat(filled) + "▱".repeat(10 - filled)}</span>
        <code className="rounded border border-border bg-secondary px-1 font-mono text-[12px]">%{volume}</code>
      </div>
      <div className="my-3 border-t border-border" />
      <div className="flex flex-wrap gap-2">
        <button type="button" className={btn}>◂◂ Geri</button>
        <button type="button" onClick={() => setPlaying((v) => !v)} className={btn}>{playing ? "❚❚ Durdur" : "▸ Devam et"}</button>
        <button type="button" className={btn}>Geç ▸▸</button>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" onClick={() => setVolume((v) => Math.max(0, v - 10))} className={btn}>− Kıs</button>
        <span className={`${btn} text-muted-foreground`}>%{volume}</span>
        <button type="button" onClick={() => setVolume((v) => Math.min(100, v + 10))} className={btn}>+ Arttır</button>
      </div>
      <div className="mt-2 text-xs">Sırada 1 şarkı · Sıradaki: Shoote Shoote</div>
    </Message>
  );
}

export function BotDemos() {
  return (
    <>
      <div id="giveaway" className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-12">
        <Intro icon={<Gift className="size-3.5" />} tag="Discord · Giveaway" title="Çekilişi başlat, kazananı açıklasın" text="Üyeler Katıl butonuyla çekilişe girer; süre dolunca bot kazananı Discord'da açıklar." />
        <div className="lg:col-span-7"><GiveawayDemo /></div>
      </div>
      <div id="party" className="grid scroll-mt-28 items-start gap-10 lg:grid-cols-12">
        <Intro icon={<PartyPopper className="size-3.5" />} tag="Discord · Party" title="Sunucuda eğlence hiç bitmesin" text="XOX, kelime türetmece ve müzik çalar tek botta." />
        <div className="space-y-4 rounded-2xl border border-border bg-discord-bg p-5 lg:col-span-7"><MusicDemo /></div>
      </div>
    </>
  );
}
