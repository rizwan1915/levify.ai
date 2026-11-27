import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, serviceFaqs, services } from "@/lib/services";
import { site } from "@/lib/site";
import { JsonLd, faqSchema } from "@/components/JsonLd";
import { mockFor } from "@/components/Mocks";
import { Cta } from "@/components/Cta";
import { Marquee } from "@/components/Marquee";
import { Reveal, SplitHeadline } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";

// All four slugs are prerendered by generateStaticParams, so a blocking route is fine here.
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const path = `/services/${s.slug}`;
  return {
    title: s.name,
    description: s.summary,
    alternates: { canonical: path },
    openGraph: { title: `${s.name} | Levify`, description: s.summary, url: path, type: "website" },
    twitter: { card: "summary_large_image", title: `${s.name} | Levify`, description: s.summary },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const M = mockFor[s.slug];
  const others = services.filter((x) => x.slug !== s.slug);
  // headline accent words get *stars* so SplitHeadline colours them
  const faqs = serviceFaqs[s.slug] ?? [];
  const url = `${site.url}/services/${s.slug}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.name,
      serviceType: s.name,
      description: s.summary,
      url,
      provider: { "@id": `${site.url}/#org` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${s.name} features`,
        itemListElement: s.features.map((f) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: f.title, description: f.body } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/#services` },
        { "@type": "ListItem", position: 3, name: s.name, item: url },
      ],
    },
    faqSchema(faqs),
  ];
  const headline = `${s.headline[0]}${s.headline[1].split(" ").map((w) => `*${w}*`).join(" ")}${s.headline[2]}`.replace(/\s+/g, " ").trim();

  return (
    <>
      <JsonLd data={schema} />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-14 pt-8 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-12 md:px-6 md:pb-20 md:pt-24">
        <div>
          <Reveal>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted">
                <li><Link href="/" className="hover:text-brand">Home</Link></li>
                <li aria-hidden>/</li>
                <li><Link href="/#services" className="hover:text-brand">Services</Link></li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-ink">{s.name.replace(" — WebX", "")}</li>
              </ol>
            </nav>
          </Reveal>
          <SplitHeadline text={headline} className="mt-5 font-display text-[2.6rem] font-semibold leading-[1] tracking-tight sm:text-5xl md:text-7xl" />
          <Reveal delay={0.4}>
            <p className="mt-6 max-w-xl text-base text-muted sm:text-lg">{s.summary}</p>
          </Reveal>
          <Reveal delay={0.5} className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <Link href="#contact" className="inline-block rounded-md bg-brand px-7 py-3.5 font-medium text-paper transition hover:bg-brand-deep">
                Book a strategy call
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="#features" className="inline-block rounded-md border border-ink/20 px-7 py-3.5 font-medium transition hover:bg-ink hover:text-paper">
                What’s included
              </Link>
            </Magnetic>
          </Reveal>
        </div>
        <Reveal delay={0.3}>
          <div className="rounded-lg bg-ink p-5 text-paper sm:p-6 md:p-8">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-paper/50">{s.name}</p>
            <M dark />
            <div className="mt-6 border-t border-paper/10 pt-4">
              <p className="font-display text-4xl font-semibold text-brand">{s.stat.value}</p>
              <p className="text-sm text-paper/60">{s.stat.label}</p>
            </div>
          </div>
        </Reveal>
      </section>

      <Marquee />

      <section id="features" className="mx-auto max-w-7xl px-5 py-16 md:px-6 md:py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">What you get</h2>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-10 lg:grid-cols-3">
          {s.features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <div className="card h-full p-6 hover:-translate-y-1">
                <span className="font-mono text-xs text-brand">0{i + 1}</span>
                <h3 className="mt-4 font-display text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-5 pb-16 md:grid-cols-2 md:px-6 md:pb-24">
        <Reveal>
          <div className="h-full rounded-lg bg-paper-2 p-6 sm:p-8 ">
            <h2 className="font-mono text-xs uppercase tracking-widest text-brand">Deliverables</h2>
            <ul className="mt-6 space-y-3">
              {s.deliverables.map((d) => (
                <li key={d} className="flex gap-3">
                  <span className="text-brand">↑</span> {d}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="h-full rounded-lg bg-ink p-6 text-paper sm:p-8 ">
            <h2 className="font-mono text-xs uppercase tracking-widest text-brand">How we work</h2>
            <ol className="mt-6 grid gap-6 sm:grid-cols-2">
              {s.steps.map((st, i) => (
                <li key={st.title}>
                  <p className="font-display text-3xl font-semibold text-brand">0{i + 1}</p>
                  <p className="mt-1 font-medium">{st.title}</p>
                  <p className="text-sm text-paper/60">{st.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="faq-title" className="mx-auto max-w-3xl px-5 pb-16 md:px-6 md:pb-24">
        <Reveal>
          <h2 id="faq-title" className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{s.name.replace(" — WebX", "")}: common questions</h2>
        </Reveal>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-1 font-medium">
                <h3>{f.q}</h3>
                <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-brand transition group-open:rotate-45 group-open:bg-brand group-open:text-paper">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-6">
        <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Pairs well with</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o, i) => (
            <Reveal key={o.slug} delay={i * 0.08}>
              <Link href={`/services/${o.slug}`} className="card block h-full p-6 hover:-translate-y-1">
                <p className="font-display text-xl font-semibold">{o.name}</p>
                <p className="mt-1 text-sm text-muted">{o.short}</p>
                <span className="mt-4 inline-block text-sm text-brand">Explore ↗</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}
