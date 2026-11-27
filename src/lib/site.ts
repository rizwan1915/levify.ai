/** Site-wide settings. Set NEXT_PUBLIC_SITE_URL to the real domain before launch (placeholder below). */
export const site = {
  name: "Levify",
  tagline: "Hire once, works forever",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://levify.ai").replace(/\/$/, ""),
  description:
    "Levify is an AI-first growth partner offering custom AI development, AI SEO for Google and AI answer engines, WebX cloud VoIP phone systems, and a CRM built for real estate teams.",
  logo: "/levify-logo.png",
};

export const homeFaqs = [
  {
    q: "What does Levify do?",
    a: "Levify is an AI-first growth partner. We build custom AI agents and automations, run AI SEO so you rank on Google and get cited by ChatGPT, Gemini and Perplexity, provide WebX cloud VoIP phone systems, and offer a CRM built for real estate teams.",
  },
  {
    q: "Can I buy just one service?",
    a: "Yes. Each service stands alone. They work best together because data flows between them: calls log into the CRM, and AI SEO leads land in the pipeline.",
  },
  {
    q: "How fast can we launch?",
    a: "WebX can be live within days. AI SEO audits take about two weeks. Custom AI prototypes usually land in 2–3 weeks.",
  },
  {
    q: "Do you work with my existing CRM or phone system?",
    a: "Yes. We integrate with what you have, and only recommend switching when it clearly saves money or time.",
  },
  {
    q: "Is our data safe?",
    a: "Your data stays in your accounts. We use providers with zero-data-retention options and sign NDAs as standard.",
  },
];
