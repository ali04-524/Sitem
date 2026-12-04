import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import savageLogo from "@/assets/savage-logo.png";
import { useBrand } from "@/lib/site-content";
import { LEGAL_PAGES } from "@/data/legal";

export function LegalLinks() {
  const BRAND = useBrand();
  return (
    <div className="flex flex-col items-start gap-2 text-sm text-muted-foreground">
      {LEGAL_PAGES.map((page) => (
        <Dialog key={page.title}>
          <DialogTrigger className="text-left hover:text-foreground">{page.title}</DialogTrigger>
          {/* Tam ekran: ayrı bir sayfa gibi görünür */}
          <DialogContent className="block h-[100dvh] w-screen max-w-none overflow-y-auto border-0 bg-background p-0 text-foreground sm:max-w-none sm:rounded-none">
            <div className="flex items-center gap-2.5 border-b border-border px-5 py-4">
              <img src={savageLogo} alt={BRAND.name} className="size-8 object-contain" />
              <span className="text-sm font-semibold">{BRAND.name}</span>
            </div>
            <div className="mx-auto max-w-3xl px-5 py-14">
              <DialogHeader className="savage-fade-up">
                <div className="text-4xl" aria-hidden="true">{page.emoji}</div>
                <DialogTitle className="font-display text-4xl font-extrabold uppercase sm:text-5xl">{page.title}</DialogTitle>
                <DialogDescription className="text-base text-muted-foreground">{page.intro}</DialogDescription>
              </DialogHeader>
              <div className="mt-8 space-y-4">
                {page.sections.map(([heading, text]) => (
                  <div key={heading} className="savage-card-smooth rounded-2xl border border-border bg-card p-5">
                    <h4 className="font-semibold">{heading}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                ))}
              </div>
              <a href={BRAND.discordUrl} target="_blank" rel="noreferrer" className="mt-8 inline-flex h-11 items-center rounded-xl bg-discord-blurple px-6 text-sm font-semibold text-foreground hover:opacity-90">
                Discord&apos;da sor
              </a>
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
