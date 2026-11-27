# Levify — design brief (v1, 2026-11-27)

## What we sell
1. **Custom AI Development** — agents, chatbots, workflow automation, LLM apps built on the client's data.
2. **AI SEO** — ranking in Google *and* in AI answers (ChatGPT, Gemini, Perplexity, AI Overviews): GEO audits, schema, content built to be cited.
3. **VoIP (WebX)** — cloud business phone: numbers, IVR, call recording, browser softphone, AI call summaries.
4. **Real Estate CRM** — lead capture, pipelines, listing matching, follow-up automation, built-in dialer through WebX.

Story: *one AI-first partner for growth* — get found (AI SEO), take the call (WebX), close the deal (CRM), automate the rest (Custom AI).

## Patterns seen in the research
- AI/SaaS sites on Dribbble and in the 2026 roundups: dark UI, bento-grid feature sections, glassy cards, product "mock" UI in the hero instead of stock photos.
- Strong AI-company sites (Clay, Otio in the roundups) keep copy short, show the product early, and use one clear CTA.
- Modern AI real estate CRM templates: graphite monochrome with **one** accent colour and a live "copilot" demo in the hero.
- Real estate pages that convert: low clutter, different next steps for different visitors, lead form wired to CRM.
- Telephony pages (gap in research): show the call experience itself — dialer, live transcript, numbers by country.

## Direction chosen
- **Palette:** graphite near-black `#0A0B0D`, surfaces `#121418`/`#181B21`, text `#EDEEF0`, muted `#8B909A`. Single accent **electric lime `#C8F55A`** (stands out from the purple most AI agencies use), with a soft teal `#5EEAD4` only inside glows.
- **Type:** Geist (UI/body), *Instrument Serif italic* for 1–2 accent words per headline. Geist Mono for small labels.
- **Layout:** bento grid for the four services, each card holding a small coded UI mock (agent chat, AI-answer citation, softphone, CRM pipeline). No stock photos needed for v1.
- **Motion:** subtle only — marquee of "integrates with" names, glow drift, hover lift. Respect `prefers-reduced-motion`.
- **CTA:** "Book a strategy call" everywhere; secondary "See services".

## v2 update (2026-11-27): brand colours and motion
v1's lime-on-black looked like every other AI template. v2 follows the real logo and the 2026 colour advice to use a warm neutral base with one deliberate accent:
- **Brand (primary):** Levify red `#DC3800`, the dominant pixel colour of the official logo. Hover/deep shade `#B02D00`.
- **Logo files:** `public/levify-wordmark.png` (red), `public/levify-wordmark-light.png` (for dark backgrounds), `public/levify-logo.png` (with tagline), all cut from the official logo with transparent backgrounds.
- **Base:** warm paper `#F4EFE6` / `#EAE3D6`, ink `#15120F`, muted `#6B635A`, lines `#DCD3C4`. Dark ink bands for contrast sections.
- **Type:** Bricolage Grotesque (display, has character like the logo), Geist (body), Geist Mono (labels). No lime and no serif italics.
- **Tagline:** "Hire once, works forever."

### Motion: where each pick comes from
| # | Animation | Seen in |
|---|---|---|
| 1 | Smooth inertial scrolling (Lenis) | Locomotive (Dulcedo, Awwwards SOTD Feb 2026); Codrops Sticky Grid Scroll (Mar 2026) |
| 2 | Hero headline: word-by-word mask reveal on load | Codrops kinetic typography on scroll; Awwwards agency SOTDs (Noomo, Aino) |
| 3 | Logo "↑" arrow lift: rises on hover and loops gently | Figma Motion / MotionKit micro-interaction style (logo/hero only, since Figma has no scroll triggers) |
| 4 | **Rolling tool bar (kept, as requested)**: now two rows running in opposite directions, pausing on hover, with Google Ads and Meta Ads | Godly/Land-book style logo marquees; user feedback |
| 5 | Scroll-linked text reveal: words go from faded to ink as you scroll | Jhey Tompkins scroll-driven sticky text reveal (Feb 2026) |
| 6 | Sticky stacking service cards that shrink as the next one covers them | Codrops sticky-section animations; Framer "Sticky Scroll" tutorial |
| 7 | Fade-up stagger on cards entering the viewport | School of Motion "10 websites with great animation 2026"; DesignRush animated sites |
| 8 | Number counters when the stats band enters view | Colorlib 2026 animated website list |
| 9 | Magnetic CTA buttons that follow the cursor slightly | Awwwards agency sites (Lusion, Nexola) |
| 10 | Card hover lift plus an orange border sweep | Dribbble agency landing animations |
All motion is off when the visitor has `prefers-reduced-motion` turned on.

Research sources (v2): Figma Motion blog and forum (scroll-trigger gap), dev.to MotionKit comparison, Awwwards (design agencies, transitions, parallax), School of Motion, DesignRush, Colorlib, Codrops, FreeFrontend, Framer Marketplace, Dribbble, Davey & Krista 2026 colour trends, Lowcode Agency.

## Pages (v1)
- `/` — hero, logo/integration strip, services bento, "how the stack connects" flow, process (4 steps), stats, FAQ, final CTA, footer.
- `/services/custom-ai`, `/services/ai-seo`, `/services/voip`, `/services/real-estate-crm` — hero, features, deliverables, process, CTA.

## Open questions for the team
- Final name/logo (folder says "Levify"), domain, real contact email/phone, WebX branding (is WebX the product name for our VoIP?), pricing shown or "contact us", real client logos/case studies.

## References
- https://www.webstacks.com/blog/ai-website-design-examples-inspiration
- https://www.sitebuilderreport.com/inspiration/ai-company-websites
- https://www.inspoai.io/blog/creative-agency-website-examples
- https://dribbble.com/tags/realestate-crm
- https://www.lapa.ninja/category/real-estate/page/3/
- https://enter.converge.ai/marketplace/templates/dbe7196b9c2c494db11bcea91d85ac5f
- https://followupboss.com/blog/real-estate-landing-page

## v3 (2026-11-27): mobile, usability heuristics, SEO and AEO
### Nielsen's 10 heuristics: what the site does for each
1. **Status visible:** the current page is highlighted in the nav and mobile menu (`aria-current`); the form shows "Sending…", a confirmation, or an error.
2. **User's language:** plain copy, and errors written as instructions ("Check it has an @ and a domain").
3. **Escape and undo:** the mobile menu closes with ✕, Esc or picking a link; FAQs open and close; "Send another request" after submitting.
4. **Consistency:** same button styles and labels ("Book a strategy call") everywhere; standard header, breadcrumb and footer patterns.
5. **Prevent errors:** the form checks fields before sending and disables the button while sending; a "Not sure yet" option exists.
6. **Recognition over recall:** sticky nav, breadcrumbs on service pages, "Pairs well with" links.
7. **Flexibility:** skip-to-content link, full keyboard support, visible focus rings.
8. **Minimal:** phones see one hero preview card, not three; stacking cards become a simple list on phones.
9. **Clear errors:** each field's error appears next to it, and focus moves to the first problem.
10. **Help:** FAQ on the home page and every service page; contact section on every page.

### SEO and AEO
- Per-page title, description, canonical, Open Graph and Twitter tags; generated OG image (`/opengraph-image`); brand favicon (`app/icon.svg`).
- `sitemap.xml`, plus a `robots.txt` that explicitly allows AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and others).
- `llms.txt` summarising Levify and each service for AI engines.
- JSON-LD: Organization and WebSite (site-wide), FAQPage (home and services), Service with offer catalog, and BreadcrumbList (services).
- Answer-first copy: each service page has "What is X?" style FAQs that AI answers can quote directly.
- One H1 per page, H2/H3 hierarchy, labelled form fields.
- **Before launch:** set `NEXT_PUBLIC_SITE_URL` to the real domain (placeholder: https://levify.ai), and set `CONTACT_WEBHOOK_URL` so the form delivers requests.
