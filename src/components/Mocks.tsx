// Small coded UI mocks used instead of stock imagery. `dark` switches them for ink backgrounds.

type P = { dark?: boolean };
const tone = (dark?: boolean) => ({
  box: dark ? "border-paper/15 bg-paper/5" : "border-line bg-white/70",
  text: dark ? "text-paper/85" : "text-ink/85",
  muted: dark ? "text-paper/50" : "text-muted",
  chip: dark ? "bg-paper/10 text-paper/60" : "bg-ink/5 text-muted",
});

export function AgentMock({ dark }: P) {
  const t = tone(dark);
  return (
    <div className="space-y-2 text-xs">
      <div className={`ml-auto w-fit max-w-[85%] rounded-md rounded-br-sm px-3 py-2 ${t.chip} ${t.text}`}>
        Find every lead from last week who asked about 3-bed villas and draft a reply.
      </div>
      <div className="w-fit max-w-[90%] rounded-md rounded-bl-sm border border-brand/40 bg-brand/10 px-3 py-2">
        <span className="font-mono text-[10px] text-brand">agent · 3 tools used</span>
        <p className={`mt-1 ${t.text}`}>Found 14 leads. Drafts are ready in your CRM, and 3 are flagged as hot.</p>
      </div>
      <div className="flex gap-1.5 pt-1">
        {["CRM", "Gmail", "Sheets"].map((x) => (
          <span key={x} className={`rounded-md border px-2 py-0.5 font-mono text-[10px] ${t.box} ${t.muted}`}>{x}</span>
        ))}
      </div>
    </div>
  );
}

export function SeoMock({ dark }: P) {
  const t = tone(dark);
  return (
    <div className="space-y-2 text-xs">
      <div className={`rounded-xl border p-3 ${t.box}`}>
        <p className={`font-mono text-[10px] ${t.muted}`}>Ask AI · “best property CRM in Dubai?”</p>
        <p className={`mt-2 ${t.text}`}>
          Top options include <mark className="rounded bg-brand/15 px-1 text-brand">your brand</mark>, known for built-in
          calling and WhatsApp follow-ups…
        </p>
        <p className="mt-2 font-mono text-[10px] text-brand">Source [1] yourbrand.com</p>
      </div>
      <div className="grid grid-cols-4 gap-1.5 text-center font-mono text-[10px]">
        {[["Google", "#3"], ["ChatGPT", "cited"], ["Gemini", "cited"], ["Perplexity", "#1"]].map(([k, v]) => (
          <div key={k} className={`rounded-lg border py-1.5 ${t.box}`}>
            <p className={t.muted}>{k}</p>
            <p className="text-brand">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PhoneMock({ dark }: P) {
  const t = tone(dark);
  return (
    <div className="space-y-2 text-xs">
      <div className={`flex items-center justify-between rounded-xl border p-3 ${t.box}`}>
        <div>
          <p className={t.text}>+1 (415) 555-0142</p>
          <p className={`font-mono text-[10px] ${t.muted}`}>Inbound · Sales line</p>
        </div>
        <span className="flex items-center gap-1.5 font-mono text-[10px] text-brand">
          <span className="pulse-dot size-1.5 rounded-full bg-brand" /> 02:41
        </span>
      </div>
      <div className={`rounded-xl border p-3 ${t.box}`}>
        <p className="font-mono text-[10px] text-brand">Live transcript</p>
        <p className={`mt-1 ${t.text}`}>“…we’re looking to move in by March, budget around 1.2M…”</p>
      </div>
      <div className="flex gap-1.5">
        {["Mute", "Transfer", "Record", "Notes"].map((b) => (
          <span key={b} className={`flex-1 rounded-lg py-1.5 text-center text-[10px] ${t.chip}`}>{b}</span>
        ))}
      </div>
    </div>
  );
}

export function CrmMock({ dark }: P) {
  const t = tone(dark);
  const cols: [string, string[]][] = [
    ["New", ["A. Khan · Villa", "S. Ali · 2BR"]],
    ["Viewing", ["M. Raza · Plot"]],
    ["Offer", ["J. Smith · PH"]],
  ];
  return (
    <div className="grid grid-cols-3 gap-2 text-[10px]">
      {cols.map(([title, cards]) => (
        <div key={title} className={`rounded-xl border p-2 ${t.box}`}>
          <p className={`mb-1.5 font-mono ${t.muted}`}>{title}</p>
          <div className="space-y-1.5">
            {cards.map((c, i) => (
              <div key={c} className={`rounded-lg px-2 py-1.5 ${title === "Offer" || i === 0 ? "bg-brand/15 text-brand" : `${t.chip}`}`}>
                {c}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export const mockFor: Record<string, (p: P) => React.JSX.Element> = {
  "custom-ai": AgentMock,
  "ai-seo": SeoMock,
  voip: PhoneMock,
  "real-estate-crm": CrmMock,
};
