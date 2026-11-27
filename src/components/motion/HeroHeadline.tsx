"use client";
import { motion, useReducedMotion } from "motion/react";

const ease = [0.2, 0.8, 0.2, 1] as const;

/** Big editorial headline: lines rise from a mask, then a hand-drawn ring circles the last word. */
export function HeroHeadline() {
  const reduce = useReducedMotion();
  const line = (i: number) => ({
    initial: reduce ? false : { y: "105%" },
    animate: { y: "0%" },
    transition: { duration: 0.9, delay: 0.1 + i * 0.12, ease },
  });
  return (
    <h1 className="font-display text-[2.6rem] leading-[0.95] text-ink sm:text-6xl md:text-[6.4rem]">
      <span className="sr-only">We get you found, called and closed.</span>
      <span aria-hidden className="block overflow-hidden pb-[0.06em]">
        <motion.span className="block" {...line(0)}>We get you <span className="text-brand">found,</span></motion.span>
      </span>
      <span aria-hidden className="block overflow-hidden pb-[0.06em]">
        <motion.span className="block" {...line(1)}><span className="text-brand">called</span> and</motion.span>
      </span>
      {/* extra padding (offset by negative margin) so the hand-drawn ring isn't clipped by the reveal mask */}
      <span aria-hidden className="-mx-[0.3em] -my-[0.2em] block overflow-hidden px-[0.3em] pb-[0.32em] pt-[0.25em]">
        <motion.span className="relative inline-block" {...line(2)}>
          closed.
          <svg viewBox="0 0 300 110" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-[8%] -inset-y-[18%] h-[136%] w-[116%] text-brand" aria-hidden>
            <motion.path
              d="M150 8 C 60 6, 8 30, 12 58 C 16 92, 120 104, 196 98 C 262 92, 296 70, 288 44 C 280 16, 214 4, 128 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, delay: 0.9, ease: "easeInOut" }}
            />
          </svg>
        </motion.span>
      </span>
    </h1>
  );
}
