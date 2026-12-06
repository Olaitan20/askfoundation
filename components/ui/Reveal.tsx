"use client";

import { motion, type Variants } from "framer-motion";
import { fadeUp, stagger, viewport } from "@/lib/motion";

// One lookup for the few tags we animate, typed as a single component so
// the polymorphic `as` prop stays simple.
const tags = {
  div: motion.div,
  section: motion.section,
  ul: motion.ul,
  li: motion.li,
  article: motion.article,
  header: motion.header,
} as unknown as Record<string, typeof motion.div>;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "ul" | "li" | "article" | "header";
  variants?: Variants;
};

/** Fades and lifts its content in the first time it scrolls into view. */
export function Reveal({ children, className, as = "div", variants = fadeUp }: RevealProps) {
  const Comp = tags[as];
  return (
    <Comp
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      {children}
    </Comp>
  );
}

/** Parent that staggers any `RevealItem` children. */
export function RevealGroup({
  children,
  className,
  as = "div",
  gap = 0.08,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ul" | "section";
  gap?: number;
  delay?: number;
}) {
  const Comp = tags[as];
  return (
    <Comp
      className={className}
      variants={stagger(gap, delay)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Comp = tags[as];
  return (
    <Comp className={className} variants={fadeUp}>
      {children}
    </Comp>
  );
}
