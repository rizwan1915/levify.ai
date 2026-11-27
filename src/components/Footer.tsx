import Link from "next/link";
import { services } from "@/lib/services";
import { LogoMark } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 pt-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl font-semibold tracking-tight">Hire once, works forever.</p>
          <p className="mt-4 max-w-sm text-sm text-paper/60">
            One AI-first partner for growth: get found, take the call, close the deal, automate the rest.
          </p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50">Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-paper/80 hover:text-brand">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50">Company</p>
          <ul className="mt-4 space-y-2 text-sm text-paper/80">
            <li><Link href="/#process" className="hover:text-brand">Process</Link></li>
            <li><Link href="/#faq" className="hover:text-brand">FAQ</Link></li>
            <li><Link href="/#contact" className="hover:text-brand">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-7xl overflow-hidden px-6">
        <LogoMark light className="mt-12 mb-10 h-auto w-full opacity-95" />
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto max-w-7xl px-6 py-6 text-xs text-paper/50">© 2026 Levify. All rights reserved.</div>
      </div>
    </footer>
  );
}
