"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { hero } from "@/lib/content";
import { ease, fadeUp, stagger } from "@/lib/motion";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="px-4 pb-16 pt-32 sm:px-6 sm:pt-40">
      <motion.div
        className="mx-auto max-w-[1200px] text-center"
        variants={stagger(0.12, 0.15)}
        initial="hidden"
        animate="show"
      >
        {/* <motion.p variants={fadeUp} className="mb-5 text-[15px] font-medium text-green">
          {hero.eyebrow}
        </motion.p> */}
        <motion.h1
          id="hero-title"
          variants={fadeUp}
          className="mx-auto max-w-[900px] text-balance text-[40px] font-semibold leading-[1.04] tracking-tightest sm:text-[64px] lg:text-[80px]"
        >
          {hero.title}
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-[560px] text- text-[14px] leading-relaxed text-muted sm:mt-7 sm:text-xl"
        >
          {hero.body}
        </motion.p>
        <motion.div
          variants={fadeUp}
          className="mx-auto mt-9 flex max-w-sm flex-col gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:justify-center"
        >
          <Button href="#donate" variant="donate" size="lg" fullOnMobile>
            Donate now
          </Button>
          <Button href="#mission" variant="secondary" size="lg" fullOnMobile>
            Discover our mission
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease, delay: 0.5 }}
        className="group relative mx-auto mt-14 aspect-[4/5] max-w-[1200px] overflow-hidden rounded-[28px] sm:mt-20 sm:aspect-[16/9] sm:rounded-[32px] lg:aspect-[2.15/1]"
      >
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          priority
          sizes="(min-width: 1240px) 1200px, 100vw"
          className="photo object-cover transition-transform duration-[1200ms] ease-apple group-hover:scale-[1.02]"
        />
      </motion.div>
    </section>
  );
}
