"use client";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { services, type Service } from "@/lib/services";
import { mockFor } from "@/components/Mocks";

function StackCard({ s, i, total, progress, stack }: { s: Service; i: number; total: number; progress: MotionValue<number>; stack: boolean }) {
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, stack ? 1 - (total - i - 1) * 0.04 : 1]);
  const M = mockFor[s.slug];
  const dark = i % 2 === 1;
  return (
    <div className="mb-4 md:sticky md:top-24 md:mb-0 md:flex md:h-[72vh] md:items-start" style={stack ? { paddingTop: i * 22 } : undefined}>
      <motion.div
        style={{ scale }}
        className={`origin-top w-full overflow-hidden rounded-lg border p-6 sm:p-8 md:p-12 ${
          dark ? "border-ink bg-ink text-paper" : "border-line bg-[#fbf8f2]"
        }`}
      >
        <div className="grid gap-8 md:grid-cols-2 md:items-center md:gap-10">
          <div>
            <p className={`font-mono text-xs ${dark ? "text-paper/50" : "text-muted"}`}>
              0{i + 1} / {s.kicker}
            </p>
            <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">{s.name}</h3>
            <p className={`mt-4 max-w-md ${dark ? "text-paper/70" : "text-muted"}`}>{s.summary}</p>
            <Link
              href={`/services/${s.slug}`}
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-paper transition hover:bg-brand-deep"
            >
              Explore {s.name.replace(" — WebX", "")} <span aria-hidden>↗</span>
            </Link>
          </div>
          <div className={`rounded-md p-5 ${dark ? "bg-ink-2" : "bg-paper"}`}>
            <M dark={dark} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/** Service cards that stick and stack while the page scrolls. */
export function StackCards() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Sticky stacking only on tablet/desktop; on phones the cards are a simple list (easier to read and scroll).
  const [stack, setStack] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setStack(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return (
    <div ref={ref} className="relative">
      {services.map((s, i) => (
        <StackCard key={s.slug} s={s} i={i} total={services.length} progress={scrollYProgress} stack={stack} />
      ))}
    </div>
  );
}
