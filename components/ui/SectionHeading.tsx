import { Reveal } from "./Reveal";

type Tone = "green" | "gold" | "blue" | "coral";

const toneClass: Record<Tone, string> = {
  green: "text-green",
  gold: "text-gold",
  blue: "text-blue",
  coral: "text-coral",
};

export function SectionHeading({
  eyebrow,
  title,
  tone = "green",
  className = "",
  id,
}: {
  eyebrow: string;
  title: string;
  tone?: Tone;
  className?: string;
  id?: string;
}) {
  return (
    <Reveal className={className}>
      <p className={`mb-4 text-[15px] font-medium ${toneClass[tone]}`}>{eyebrow}</p>
      <h2
        id={id}
        className="text-balance text-[34px] font-semibold leading-[1.08] tracking-tighter sm:text-[42px] lg:text-[48px]"
      >
        {title}
      </h2>
    </Reveal>
  );
}
