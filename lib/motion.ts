import type { Transition, Variants } from "framer-motion";

/** Apple-style easing: quick start, long gentle settle. No bounce. */
export const ease: [number, number, number, number] = [0.2, 0.7, 0.2, 1];

export const transition: Transition = { duration: 0.8, ease };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition },
};

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

/** Images reveal by un-masking and settling from a slight zoom. */
export const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.06, clipPath: "inset(6% 6% 6% 6%)" },
  show: {
    opacity: 1,
    scale: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.1, ease },
  },
};

export const viewport = { once: true, amount: 0.25 } as const;
