import { finalCta } from "@/lib/content";
import { Button } from "../ui/Button";
import { RevealGroup, RevealItem } from "../ui/Reveal";

export function FinalCTA() {
  return (
    <section id="donate" aria-labelledby="final-title" className="px-4 pb-32 pt-16 sm:px-6 sm:pb-40 sm:pt-24">
      <RevealGroup className="mx-auto flex max-w-[860px] flex-col items-center text-center" gap={0.12}>
        <RevealItem>
          <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
            <circle cx="28" cy="28" r="26" fill="#FFD966" />
            <path
              d="M28 40V22M28 30c-4-1-7-4-7-9 4 0 7 3 7 9zm0-3c3-1 6-4 6-8-4 0-6 3-6 8z"
              stroke="#3B7D4F"
              strokeWidth="2.2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </RevealItem>
        <RevealItem>
          <h2
            id="final-title"
            className="mt-7 text-balance text-[42px] font-semibold leading-[1.04] tracking-tightest sm:text-[60px] lg:text-[72px]"
          >
            {finalCta.title}
          </h2>
        </RevealItem>
        <RevealItem>
          <p className="mx-auto mt-6 max-w-[480px] text-[17px] leading-relaxed text-muted sm:text-[19px]">{finalCta.body}</p>
        </RevealItem>
        <RevealItem className="mt-10 w-full sm:w-auto">
          {/* TODO: point this at your donation platform (e.g. Paystack, Flutterwave, Stripe). */}
          <Button href="#donate" variant="donate" size="lg" fullOnMobile className="sm:px-10">
            Donate now
          </Button>
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
