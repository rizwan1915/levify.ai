export type Service = {
  slug: string;
  name: string;
  short: string;
  kicker: string;
  headline: [string, string, string]; // before, serif-italic accent, after
  summary: string;
  features: { title: string; body: string }[];
  deliverables: string[];
  steps: { title: string; body: string }[];
  stat: { value: string; label: string };
};

export const services: Service[] = [
  {
    slug: "custom-ai",
    name: "Custom AI Development",
    short: "Agents, chatbots and automations built on your data.",
    kicker: "Build",
    headline: ["AI that does the ", "actual work", " in your business."],
    summary:
      "We design and ship AI agents, assistants and automations that plug into the tools you already use — trained on your documents, wired to your systems, and measured on hours saved.",
    features: [
      { title: "AI agents", body: "Agents that research, draft, update records and hand off to humans when they should." },
      { title: "Chat & voice assistants", body: "Website, WhatsApp and phone assistants that answer from your own knowledge base." },
      { title: "Workflow automation", body: "Replace copy-paste work between email, sheets, CRM and accounting with reliable pipelines." },
      { title: "RAG on your data", body: "Search and Q&A across PDFs, drives and databases, with sources cited in every answer." },
      { title: "Integrations", body: "APIs, webhooks and connectors for the systems you run today — no rip-and-replace." },
      { title: "Evaluation & guardrails", body: "Test suites, logging and safety rules so output quality is tracked, not hoped for." },
    ],
    deliverables: ["Discovery workshop & use-case map", "Working prototype in 2–3 weeks", "Production build with monitoring", "Team training & handover docs"],
    steps: [
      { title: "Map", body: "Find the 2–3 workflows where AI saves the most time." },
      { title: "Prototype", body: "A clickable, working version on real data." },
      { title: "Ship", body: "Harden, integrate, deploy with monitoring." },
      { title: "Improve", body: "Monthly evals and new automations." },
    ],
    stat: { value: "30+ hrs", label: "saved per team member / month (target)" },
  },
  {
    slug: "ai-seo",
    name: "AI SEO",
    short: "Rank on Google and get cited in ChatGPT, Gemini & Perplexity.",
    kicker: "Get found",
    headline: ["Be the answer when buyers ", "ask AI", "."],
    summary:
      "Search now happens in two places: classic results and AI answers. We optimise for both — technical SEO, schema, and content structured so AI engines quote you as the source.",
    features: [
      { title: "GEO audit", body: "See how often ChatGPT, Gemini, Perplexity and AI Overviews mention you versus competitors." },
      { title: "Technical SEO", body: "Speed, crawlability, indexing, llms.txt and AI-crawler access done right." },
      { title: "Schema & entities", body: "Structured data that tells search engines and LLMs exactly who you are and what you offer." },
      { title: "Citable content", body: "Pages built around real questions, with clear answers, data and sources AI engines like to quote." },
      { title: "Authority building", body: "Digital PR, reviews and mentions on the sites AI models trust." },
      { title: "Reporting", body: "Monthly dashboard: rankings, AI citations, traffic and leads — not vanity metrics." },
    ],
    deliverables: ["AI visibility score & competitor benchmark", "90-day prioritised action plan", "Content & schema implementation", "Monthly visibility report"],
    steps: [
      { title: "Audit", body: "Baseline in Google and in AI answers." },
      { title: "Fix", body: "Technical and schema foundations." },
      { title: "Publish", body: "Citable content on a steady cadence." },
      { title: "Measure", body: "Track citations, rankings and leads." },
    ],
    stat: { value: "4 engines", label: "tracked: Google, ChatGPT, Gemini, Perplexity" },
  },
  {
    slug: "voip",
    name: "VoIP — WebX",
    short: "Cloud business phone with AI call summaries.",
    kicker: "Connect",
    headline: ["A business phone system that ", "lives in the browser", "."],
    summary:
      "WebX gives your team local and toll-free numbers, smart call routing and a softphone that runs in any browser or mobile — with every call recorded, transcribed and summarised by AI.",
    features: [
      { title: "Numbers worldwide", body: "Local, toll-free and port-in numbers, set up in minutes." },
      { title: "IVR & smart routing", body: "Menus, ring groups, business hours and overflow so no lead hits voicemail." },
      { title: "Browser & mobile softphone", body: "Call from Chrome, desktop or phone — no desk hardware needed." },
      { title: "Recording & transcripts", body: "Every call searchable, with AI summaries and next steps." },
      { title: "Click-to-call CRM", body: "Calls log straight into the Levify CRM or your existing CRM." },
      { title: "Analytics", body: "Missed calls, wait times and agent performance in one view." },
    ],
    deliverables: ["Number setup & porting", "Call-flow design (IVR, routing)", "Team onboarding", "CRM & helpdesk integration"],
    steps: [
      { title: "Plan", body: "Map your call flows and team." },
      { title: "Port", body: "Move or buy numbers without downtime." },
      { title: "Launch", body: "Softphones live for every agent." },
      { title: "Optimise", body: "Use call analytics to fix missed leads." },
    ],
    stat: { value: "< 1 day", label: "to go live for a small team (target)" },
  },
  {
    slug: "real-estate-crm",
    name: "Real Estate CRM",
    short: "Leads, listings and follow-ups in one place — with a built-in dialer.",
    kicker: "Close",
    headline: ["The CRM that ", "follows up", " so agents can close."],
    summary:
      "Built for agencies, brokers and developers: capture leads from every portal, match them to listings, and let AI handle reminders, WhatsApp follow-ups and call notes.",
    features: [
      { title: "Lead capture", body: "Portals, website forms, Facebook and WhatsApp leads land in one inbox automatically." },
      { title: "Pipelines", body: "Drag-and-drop deal stages for buyers, sellers, rentals and projects." },
      { title: "Listing matching", body: "AI matches buyer requirements to inventory and suggests who to call." },
      { title: "Auto follow-ups", body: "Sequences over WhatsApp, SMS and email that stop when the lead replies." },
      { title: "Built-in dialer", body: "Call from the CRM through WebX; recordings and summaries attach to the lead." },
      { title: "Team & reports", body: "Agent leaderboards, source ROI and commission tracking." },
    ],
    deliverables: ["CRM setup with your pipelines", "Lead source integrations", "Listing import", "Agent training"],
    steps: [
      { title: "Configure", body: "Pipelines, roles and lead sources." },
      { title: "Import", body: "Bring in contacts and listings." },
      { title: "Automate", body: "Follow-up sequences and alerts." },
      { title: "Scale", body: "Reports to see which sources pay." },
    ],
    stat: { value: "0 leads", label: "left without a follow-up (the goal)" },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Question-and-answer content per service: shown on the page and emitted as FAQPage schema (AEO). */
export const serviceFaqs: Record<string, { q: string; a: string }[]> = {
  "custom-ai": [
    { q: "What is custom AI development?", a: "Custom AI development means building AI agents, chatbots and automations for your specific workflows and data, instead of using a generic tool. Levify connects them to your existing systems, such as CRM, email and spreadsheets." },
    { q: "How long does a custom AI project take?", a: "A working prototype on your real data usually takes 2–3 weeks. A production rollout with monitoring typically follows within a few more weeks, depending on integrations." },
    { q: "Which AI models do you use?", a: "We pick the best model for each task, for example from OpenAI, Anthropic or Google, and can switch models later without rebuilding your workflows." },
  ],
  "ai-seo": [
    { q: "What is AI SEO?", a: "AI SEO, also called GEO or AEO, is optimising your website so it ranks on Google and is cited as a source in AI answers from ChatGPT, Gemini, Perplexity and Google AI Overviews." },
    { q: "How is AI SEO different from traditional SEO?", a: "Traditional SEO targets ranked links. AI SEO also targets being quoted inside AI-generated answers, which relies on clear question-and-answer content, structured data, entity signals and mentions on trusted sites." },
    { q: "How do you measure AI SEO results?", a: "We track Google rankings and traffic alongside how often AI engines mention or cite your brand for your key questions, plus the leads that result." },
  ],
  voip: [
    { q: "What is WebX VoIP?", a: "WebX is Levify's cloud business phone system. It gives your team local and toll-free numbers, call routing and a softphone that works in the browser or on mobile, with AI call summaries." },
    { q: "Can I keep my existing phone numbers?", a: "Yes. Numbers can usually be ported to WebX without downtime. New local and toll-free numbers can also be added in minutes." },
    { q: "Do I need desk phones for VoIP?", a: "No. WebX runs in a web browser, desktop app or mobile app. Desk phones are optional." },
  ],
  "real-estate-crm": [
    { q: "What is a real estate CRM?", a: "A real estate CRM is software that tracks buyers, sellers, listings and deals in one place. Levify's CRM captures leads from portals and ads, matches them to listings and automates follow-ups." },
    { q: "Which lead sources does the CRM connect to?", a: "Website forms, property portals, Facebook and Instagram lead ads, and WhatsApp. Additional sources can be connected through integrations." },
    { q: "Can agents call leads from the CRM?", a: "Yes. The CRM includes a built-in dialer through WebX VoIP, and call recordings and AI summaries attach to the lead automatically." },
  ],
};
