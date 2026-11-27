const rowA = ["Google Ads", "Meta Ads", "OpenAI", "Anthropic", "Google Gemini", "WhatsApp", "HubSpot", "Zapier"];
const rowB = ["Twilio", "Bayut", "Zillow", "Property Finder", "Gmail", "Slack", "Google Analytics", "TikTok Ads"];

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const all = [...items, ...items];
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className={`marquee-track flex w-max shrink-0 items-center gap-10 pr-10 ${reverse ? "reverse" : ""}`}>
        {all.map((n, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-2xl font-medium text-paper/80 md:text-3xl">
            {n}
            <span className="text-brand" aria-hidden>✳</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** The rolling tool bar: two rows in opposite directions; hover pauses. */
export function Marquee() {
  return (
    <section className="marquee bg-ink py-8">
      <p className="mb-6 text-center font-mono text-xs uppercase tracking-widest text-paper/50">
        Works with the tools you already use
      </p>
      <div className="space-y-4">
        <Row items={rowA} />
        <Row items={rowB} reverse />
      </div>
    </section>
  );
}
