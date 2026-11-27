"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { services } from "@/lib/services";
import { Logo } from "./Logo";
import { Magnetic } from "./motion/Magnetic";

const label = (name: string) => name.replace(" — WebX", "");

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the menu after navigating (show the new page, not the menu).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* Solid background (no backdrop blur): blur is repainted on every scroll frame and made scrolling lag. */}
      <div aria-hidden className="absolute inset-0 -z-10 border-b border-line/70 bg-paper" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {services.map((s) => {
            const active = pathname === `/services/${s.slug}`;
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3 py-1.5 text-sm transition ${
                  active ? "bg-brand/10 font-medium text-brand" : "text-muted hover:bg-ink/5 hover:text-ink"
                }`}
              >
                {label(s.name)}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Magnetic>
            <Link href="/#contact" className="hidden rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper transition hover:bg-brand sm:inline-block">
              Book a call
            </Link>
          </Magnetic>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full border border-line bg-white/60 lg:hidden"
          >
            <span className="relative block h-3 w-5" aria-hidden>
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-ink transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-0.5 w-5 rounded bg-ink transition ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-paper px-5 pb-10 pt-6 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={`border-b border-line py-4 font-display text-3xl font-semibold ${pathname === "/" ? "text-brand" : ""}`}>
              Home
            </Link>
            {services.map((s) => {
              const active = pathname === `/services/${s.slug}`;
              return (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  aria-current={active ? "page" : undefined}
                  className={`border-b border-line py-4 ${active ? "text-brand" : ""}`}
                >
                  <span className="block font-display text-3xl font-semibold">{label(s.name)}</span>
                  <span className="mt-1 block text-sm text-muted">{s.short}</span>
                </Link>
              );
            })}
            <Link href="/#faq" onClick={() => setOpen(false)} className="border-b border-line py-4 font-display text-2xl font-semibold">FAQ</Link>
          </nav>
          <Link href="/#contact" onClick={() => setOpen(false)} className="mt-8 block rounded-md bg-brand py-4 text-center font-medium text-paper">
            Book a strategy call
          </Link>
        </div>
      )}
    </header>
  );
}
