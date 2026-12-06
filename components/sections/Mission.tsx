"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { mission } from "@/lib/content";
import { imageReveal, viewport } from "@/lib/motion";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

export function Mission() {
  return (
    <section id="mission" aria-labelledby="mission-title" className="bg-sun-bg px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto grid max-w-[1080px] items-center gap-12 md:grid-cols-2 md:gap-16">
        <motion.div
          variants={imageReveal}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="group relative aspect-[4/5] overflow-hidden rounded-[28px] md:aspect-[5/6]"
        >
          <Image
            src={mission.image.src}
            alt={mission.image.alt}
            fill
            sizes="(min-width: 768px) 520px, 100vw"
            className="photo object-cover transition-transform duration-[1200ms] ease-apple group-hover:scale-[1.03]"
          />
        </motion.div>

        <div>
          <SectionHeading id="mission-title" eyebrow={mission.eyebrow} title={mission.title} tone="gold" />
          <Reveal className="mt-6 space-y-4">
            {mission.paragraphs.map((p) => (
              <p key={p} className="max-w-[46ch] text-pretty text-[17px] leading-relaxed text-ink2 sm:text-lg">
                {p}
              </p>
            ))}
            <Link
              href="#work"
              className="group/link mt-3 inline-flex items-center gap-1.5 text-[17px] font-medium text-green"
            >
              See how we help
              <ArrowRight
                size={18}
                strokeWidth={1.8}
                className="transition-transform duration-300 ease-apple group-hover/link:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
