import Link from "next/link";
import { services } from "@/lib/services";
import { Cta } from "@/components/Cta";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { HeroHeadline } from "@/components/motion/HeroHeadline";
import { StackCards } from "@/components/motion/StackCards";
import { Counter } from "@/components/motion/Counter";
import { Magnetic } from "@/components/motion/Magnetic";
import { JsonLd, faqSchema } from "@/components/JsonLd";
import { homeFaqs as faqs } from "@/lib/site";

const flow = [
  { k: "Get found", s: "AI SEO", d: "Buyers find you on Google and in AI answers." },
  { k: "Take the call", s: "WebX VoIP", d: "Every call answered, recorded and summarised." },
  { k: "Close the deal", s: "Real Estate CRM", d: "Leads tracked and followed up automatically." },
  { k: "Automate the rest", s: "Custom AI", d: "Agents handle the busywork between steps." },
];

const process = [
  { n: "01", t: "Discovery call", d: "We learn your sales flow, tools and goals." },
  { n: "02", t: "Blueprint", d: "A clear plan with scope, timeline and expected ROI." },
  { n: "03", t: "Build & launch", d: "Weekly demos, so you see progress and not just invoices." },
  { n: "04", t: "Grow", d: "Monthly reporting and improvements as you scale." },
];

const stats = [
  { to: 4, suffix: "", label: "services, one team" },
  { to: 24, suffix: "/7", label: "AI that keeps working after hours" },
  { to: 0, suffix: "", label: "leads left without a follow-up (the goal)" },
  { to: 1, suffix: "", label: "partner to hire. Hire once, works forever." },
];



export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-10 sm:pt-16 md:px-6 md:pb-20 md:pt-20">
          <Reveal>
            <p className="flex items-center gap-3 text-sm font-medium text-muted">
              <span className="h-px w-8 bg-brand" aria-hidden />
              Hire once, works forever.
            </p>
          </Reveal>
          <div className="mt-6">
            <HeroHeadline />
          </div>

          <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <div>
              <Reveal delay={0.5}>
                <p className="max-w-md text-base leading-relaxed text-ink/75 sm:text-lg">
                  Right now, someone is asking ChatGPT who to hire. Someone else is calling your line at 9pm. Levify
                  makes sure they find you, reach you and hear back fast, with AI SEO, WebX calling, a real estate CRM
                  and custom AI that never clocks out.
                </p>
              </Reveal>
              <Reveal delay={0.6} className="mt-8 flex flex-wrap gap-3">
                <Magnetic>
                  <Link href="#contact" className="inline-block rounded-md bg-brand px-7 py-4 font-semibold text-paper transition hover:bg-brand-deep">
                    Book a strategy call
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link href="#services" className="inline-block rounded-md border-2 border-ink px-7 py-[14px] font-semibold transition hover:bg-ink hover:text-paper">
                    See services
                  </Link>
                </Magnetic>
              </Reveal>
            </div>

            {/* Service index: numbered rows like an agency menu */}
            <Reveal delay={0.7}>
              <nav aria-label="Services" className="border-t-2 border-ink">
                {services.map((s, i) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="group flex items-baseline gap-4 border-b border-line py-4 transition-colors hover:text-brand md:py-5"
                  >
                    <span className="w-7 shrink-0 text-sm font-semibold text-brand">0{i + 1}</span>
                    <span className="flex-1">
                      <span className="block font-display text-xl md:text-2xl">{s.name.replace(" — WebX", "")}</span>
                      <span className="mt-1 block text-sm text-muted">{s.short}</span>
                    </span>
                    <span aria-hidden className="text-xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
                  </Link>
                ))}
              </nav>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ROLLING TOOL BAR */}
      <Marquee />

      {/* SERVICES: sticky stacking cards */}
      <section id="services" className="mx-auto max-w-7xl px-5 pt-16 md:px-6 md:pt-24">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-brand">Services</p>
          <h2 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Four services. One growth engine.
          </h2>
        </Reveal>
        <div className="mt-8 pb-16 md:mt-10 md:pb-24">
          <StackCards />
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-line bg-paper-2">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-14 md:grid-cols-4 md:gap-8 md:px-6 md:py-16">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <Counter to={s.to} suffix={s.suffix} className="font-display text-5xl font-semibold tracking-tight text-brand md:text-7xl" />
              <p className="mt-2 max-w-[14rem] text-sm text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HOW IT CONNECTS */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-6 md:py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">How the stack connects</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {flow.map((f, i) => (
            <Reveal key={f.k} delay={i * 0.1}>
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-ink font-mono text-xs text-paper">{i + 1}</span>
                {i < flow.length - 1 && <span className="hidden h-px flex-1 bg-gradient-to-r from-brand to-transparent md:block" />}
              </div>
              <p className="mt-4 font-display text-xl font-semibold">{f.k}</p>
              <p className="font-mono text-xs text-brand">{f.s}</p>
              <p className="mt-2 text-sm text-muted">{f.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="bg-ink py-16 text-paper md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-brand">Process</p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
              From call to launch in weeks, not quarters.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.1}>
                <div className="h-full rounded-lg border border-paper/10 p-6 transition hover:border-brand hover:bg-paper/[0.03]">
                  <p className="font-display text-5xl font-semibold text-brand">{p.n}</p>
                  <p className="mt-6 font-medium">{p.t}</p>
                  <p className="mt-1 text-sm text-paper/60">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-5 pt-16 md:px-6 md:pt-24">
        <Reveal>
          <h2 className="text-center font-display text-4xl font-semibold tracking-tight md:text-5xl">Questions</h2>
        </Reveal>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-1 font-medium">
                {f.q}
                <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-brand transition group-open:rotate-45 group-open:bg-brand group-open:text-paper">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}
