import { stats } from "@/lib/content";
import { CountUp } from "../ui/CountUp";
import { RevealGroup, RevealItem } from "../ui/Reveal";

export function ImpactStats() {
  return (
    <section aria-label="Our impact" className="px-4 pb-24 pt-12 sm:px-6 sm:pb-28 sm:pt-16">
      <div className="mx-auto max-w-[1080px]">
        <RevealGroup as="ul" className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-10">
          {stats.items.map((s) => (
            <RevealItem as="li" key={s.label} className="border-t border-line pt-6">
              <p className="text-[40px] font-semibold leading-none tracking-[-0.04em] sm:text-[56px]">
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-[15px] leading-snug text-muted">{s.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
        {/* {stats.isPlaceholder && (
          <p className="mt-8 text-[13px] text-faint">
            Placeholder figures for layout — replace with verified ASK Foundation data in lib/content.ts.
          </p>
        )} */}
      </div>
    </section>
  );
}
