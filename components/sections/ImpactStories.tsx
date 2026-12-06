"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { stories } from "@/lib/content";
import { ease, viewport } from "@/lib/motion";
import { SectionHeading } from "../ui/SectionHeading";

export function ImpactStories() {
  const track = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="stories" aria-labelledby="stories-title" className="bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-[1080px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="stories-title"
            eyebrow="Stories of impact"
            title="Real people. Real change."
            tone="coral"
            className="max-w-[600px]"
          />
          <div className="hidden gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              disabled={!canPrev}
              aria-label="Previous story"
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-ink transition duration-300 hover:bg-chip active:scale-95 disabled:opacity-35"
            >
              <ChevronLeft size={20} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              disabled={!canNext}
              aria-label="Next story"
              className="grid h-11 w-11 place-items-center rounded-full bg-btn text-btn-ink transition duration-300 hover:opacity-90 active:scale-95 disabled:opacity-35"
            >
              <ChevronRight size={20} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </div>

      {/* Native scroll-snap carousel: touch-friendly, keyboard scrollable, no JS required to read. */}
      <div className="mx-auto max-w-[1080px] px-4 sm:px-6">
        <ul
          ref={track}
          tabIndex={0}
          aria-label="Stories"
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 sm:mt-14"
        >
          {stories.items.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.9, ease, delay: i * 0.08 }}
              className="group w-[82%] shrink-0 snap-start sm:w-[calc(50%_-_12px)] lg:w-[calc((1080px_-_96px)/3)]"
            >
              <article>
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="(min-width: 1024px) 330px, (min-width: 640px) 50vw, 82vw"
                    className="photo object-cover transition-transform duration-[1200ms] ease-apple group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-5 text-[13px] font-medium text-faint">{s.category}</p>
                <h3 className="mt-1.5 text-[22px] font-semibold leading-tight tracking-[-0.015em]">{s.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted">{s.text}</p>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* {stories.isPlaceholder && (
        <p className="mx-auto mt-8 max-w-[1080px] px-4 text-[13px] text-faint sm:px-6">
          Illustrative stories for layout — replace with real, consented stories in lib/content.ts.
        </p>
      )} */}
    </section>
  );
}
