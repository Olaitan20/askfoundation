import { ArrowRight, GraduationCap, HeartPulse, Sprout, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { programs, type ProgramKey } from "@/lib/content";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const look: Record<ProgramKey, { Icon: LucideIcon; tile: string; text: string }> = {
  education: { Icon: GraduationCap, tile: "bg-[#E3F1FB] dark:bg-[#13283A]", text: "text-blue" },
  health: { Icon: HeartPulse, tile: "bg-[#E6F4EA] dark:bg-[#14281B]", text: "text-green" },
  community: { Icon: Sprout, tile: "bg-[#FFF1D6] dark:bg-[#2B2210]", text: "text-gold" },
  food: { Icon: UtensilsCrossed, tile: "bg-[#FDE7E1] dark:bg-[#2E1813]", text: "text-coral" },
};

export function Programs() {
  return (
    <section id="work" aria-labelledby="work-title" className="px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-[1080px]">
        <SectionHeading
          id="work-title"
          eyebrow="What we do"
          title="Four ways we turn kindness into change."
          tone="blue"
          className="max-w-[640px]"
        />

        <RevealGroup as="ul" className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {programs.map((p) => {
            const { Icon, tile, text } = look[p.key];
            return (
              <RevealItem as="li" key={p.key}>
                <a href="#involved" className="group block border-t border-line pt-7">
                  <span
                    className={`grid h-[52px] w-[52px] place-items-center rounded-2xl ${tile} ${text} transition-transform duration-500 ease-apple group-hover:-translate-y-1 group-hover:rotate-[-4deg]`}
                  >
                    <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-[21px] font-semibold tracking-[-0.015em]">{p.title}</h3>
                  <p className="mt-2.5 text-base leading-relaxed text-muted">{p.text}</p>
                  <span className={`mt-4 inline-flex items-center gap-1 text-[15px] font-medium ${text}`}>
                    Learn more
                    <ArrowRight
                      size={16}
                      strokeWidth={1.8}
                      className="transition-transform duration-300 ease-apple group-hover:translate-x-1"
                    />
                  </span>
                </a>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
