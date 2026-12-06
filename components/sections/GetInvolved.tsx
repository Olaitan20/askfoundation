import { Handshake, HandHeart, Users, type LucideIcon } from "lucide-react";
import { involvement } from "@/lib/content";
import { Button } from "../ui/Button";
import { Reveal, RevealGroup, RevealItem } from "../ui/Reveal";

const tones: Record<(typeof involvement.options)[number]["tone"], { variant: "donate" | "green" | "primary"; Icon: LucideIcon; icon: string }> = {
  coral: { variant: "donate", Icon: HandHeart, icon: "text-coral" },
  green: { variant: "green", Icon: Users, icon: "text-green" },
  ink: { variant: "primary", Icon: Handshake, icon: "text-ink" },
};

export function GetInvolved() {
  return (
    <section id="involved" aria-labelledby="involved-title" className="px-4 py-24 sm:px-6 sm:py-32">
      <Reveal className="relative mx-auto max-w-[1080px] overflow-hidden rounded-[32px] bg-sky-bg px-6 py-14 sm:rounded-[40px] sm:px-12 sm:py-20 lg:px-20">
        {/* One soft sun in the corner — the only decorative flourish on the page. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FFD966] opacity-40 blur-3xl dark:opacity-15"
        />
        <h2
          id="involved-title"
          className="relative max-w-[620px] text-balance text-[34px] font-semibold leading-[1.08] tracking-tighter sm:text-[42px] lg:text-[48px]"
        >
          {involvement.title}
        </h2>
        <p className="relative mt-5 max-w-[520px] text-[17px] leading-relaxed text-ink2 sm:text-lg">{involvement.body}</p>

        <RevealGroup className="relative mt-12 grid gap-4 sm:mt-14 md:grid-cols-3 md:gap-6">
          {involvement.options.map((o) => {
            const t = tones[o.tone];
            return (
              <RevealItem
                key={o.title}
                className="flex flex-col rounded-3xl bg-surface p-7 transition-transform duration-500 ease-apple hover:-translate-y-1 sm:p-8"
              >
                <t.Icon size={26} strokeWidth={1.6} className={t.icon} aria-hidden="true" />
                <h3 className="mt-5 text-[22px] font-semibold tracking-[-0.015em]">{o.title}</h3>
                <p className="mb-7 mt-2.5 flex-1 text-base leading-relaxed text-muted">{o.text}</p>
                <Button href={o.href} variant={t.variant} size="md" fullOnMobile className="self-start">
                  {o.cta}
                </Button>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Reveal>
    </section>
  );
}
