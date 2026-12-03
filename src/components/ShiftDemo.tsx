import { useState } from "react";
import { Info, LogIn, LogOut, ShieldCheck } from "lucide-react";
import savageLogo from "@/assets/savage-logo.png";
import savageBanner from "@/assets/savage-bots-banner.png";
import { BRAND } from "@/data/savage-data";

const BTN = "inline-flex items-center gap-2 rounded-md border border-border bg-secondary px-3.5 py-2 text-[13px] font-semibold text-foreground hover:border-primary/50";

export function ShiftDemo() {
  const [onDuty, setOnDuty] = useState<boolean | null>(null);
  return (
    <div className="mt-3 rounded-2xl border border-white/5 bg-discord-embed p-4">
      <img src={savageBanner} alt={`${BRAND.name} bannerı`} className="aspect-[17/6] w-full rounded-lg object-cover" />
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-lg font-bold text-foreground">
            <ShieldCheck className="size-5 text-discord-blurple" />
            <span>Mesai Takip Sistemi</span>
          </div>
          <p className="mt-2 border-l-4 border-border pl-3 text-[13px] leading-relaxed text-muted-foreground">
            Mesainizi başlatmak için ilgili butonu kullanınız. Mesainiz sona erdiğinde bitirme işlemini yapmanız hâlinde süreniz otomatik olarak kaydedilir.
          </p>
        </div>
        <img src={savageLogo} alt="" className="size-16 shrink-0 object-contain" />
      </div>
      <div className="my-3 border-t border-border" />
      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Info className="size-4 text-discord-blurple" />
        <span>Bilgilendirme</span>
      </div>
      <p className="mt-1.5 text-[13px] text-foreground">Mesainizi sonlandırmayı unutmayınız. Süre, bitirme işlemi yapılana kadar sayılmaya devam eder.</p>
      <div className="my-3 border-t border-border" />
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setOnDuty(true)} className={BTN}><LogIn className="size-4 text-online" />Mesaiye Başla</button>
        <button type="button" onClick={() => setOnDuty(false)} className={BTN}><LogOut className="size-4 text-primary" />Mesaiyi Sonlandır</button>
      </div>
      {onDuty !== null && <p className="mt-2 text-xs text-muted-foreground" role="status">{onDuty ? "Mesainiz başlatıldı." : "Mesainiz sonlandırıldı."}</p>}
      <div className="mt-2 text-[11px] text-muted-foreground">{BRAND.name} · Mesai Sistemi</div>
    </div>
  );
}
