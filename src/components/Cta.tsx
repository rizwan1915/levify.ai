import { Reveal } from "./motion/Reveal";
import { ContactForm } from "./ContactForm";

export function Cta() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-lg bg-brand p-6 text-paper sm:p-10 md:p-16">
          <svg viewBox="0 0 40 40" className="pointer-events-none absolute -right-16 -top-16 size-[260px] text-paper/10 md:size-[380px]" aria-hidden>
            <circle cx="20" cy="20" r="16.5" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M20 29V12M13 18.5 20 11.5l7 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="relative grid gap-8 md:grid-cols-2 md:items-center md:gap-10">
            <div>
              <h2 id="contact-title" className="font-display text-4xl font-semibold tracking-tight md:text-6xl">Let’s map your AI stack.</h2>
              <p className="mt-4 max-w-md text-paper/85">
                A 30-minute strategy call. We’ll look at your lead flow, calls and tools, and show you where AI pays back first.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
