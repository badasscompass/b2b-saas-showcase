# Website update: review and plan

> **Status, 28 December 2026:** the redesign went live on `main` on this date. The previous site is kept on
> `backup/main-2026-12-28`. Changes since launch: Home leads with senior product leadership, and "Who I work with"
> has three groups with an example of work each (replacing "Selected work"); Services offers interim product
> leadership as an alternative to scoped work. The plan below is the original and is partly superseded.

Branch: `claude/ecstatic-wright-qyx1it` · Draft PR: badasscompass/b2b-saas-showcase#17 · Revised December 2026 against the *Website Update Brief: Independent Strategic Product Consulting*

> **About the evidence.** This review comes from reading the site's code and copy against the brief. I had no access to GA4 (Google Analytics 4), Microsoft Clarity or HubSpot data. The diagnosis of low engagement is my own judgement, not measured. Where a point rests on a standard, the standard is named.

## 1. The brief in one paragraph

**Independent Strategic Product Consultant.** *"I help organisations turn complex challenges and strategic ambitions into coherent digital products, operating models and actionable development strategies."*

- **Scope:** industry-agnostic, focused on complex, multi-stakeholder product and organisational challenges.
- **Services:** three areas: (A) Product Strategy & Definition, (B) Product Operating Models & Governance, (C) Strategic Product Advisory.
  - **Title changed at your request (December 2026):** "Product Partner", offering "product management services and consulting". "Consultant" is no longer used as a title, and "strategic" is kept only in the advisory service name. The positioning statement on the site now reads "Turning your complex challenges into clearly defined products and actionable strategic direction." (the brief's wording, quoted above, had "strategic ambitions").
  - Renamed on the site at your request (December 2026): (1) Product Inception & Design (first renamed "Product inception and direction", then refined with new scope), (2) Product Development Enablement (replaced "Product Operations and Governance", with new scope), (3) Strategic Product Advisory. The site numbers them 1, 2, 3 instead of A, B, C, a nod to the three elements in LMN3.
- **Pages:** Home, Services, Experience, About, Contact.
- **Calls to action:** primary **Discuss a project**, secondary **Explore my work**.
- **Look and tone:** editorial, minimalist, restrained colour; no buzzwords and no unsupported outcome promises.

## 2. Review of the first draft (PR #17) against the brief

| Brief section | First draft | Gap | Fix |
|---|---|---|---|
| 2. Title & positioning | "Product decisions & discovery"; hero: "Make the product decision you can defend" | Wrong title. The draft is narrower than the brief: it covers decisions only, not operating models or organisational structures | Use the title and positioning statement word for word as the H1 and lead |
| 2. Industry-agnostic | Eyebrow "for complex, regulated domains"; fit list "15–200 people, regulated domain" | Too narrow, and excludes startups, scale-ups and research organisations | Frame by type of challenge (complex, multi-stakeholder), not by sector or headcount |
| 3. Audience | One buyer type | The brief lists 5 organisation types and 5 decision-maker roles | Add a "Who I work with" block: organisation types plus roles, in one line each |
| 4. Services | One offer, the "Product Decision Sprint", in 3 steps | **The biggest gap.** The brief asks for 3 service areas; operating models & governance is missing entirely | Replace the offer ladder with services A, B and C. Move engagement formats (call → scoped engagement → retainer) to the Services page |
| 5. Structure | A single long page with anchors | The brief asks for separate Services, Experience, About and Contact pages | Five pages, see section 3 below |
| 5. Experience | 3 short cards, no structure | Needs context → challenge → approach → outcome, and anonymisation | Case-study template with those four fields. Anonymise by default ("European airline-operations software company") unless the client agrees to be named |
| 5. Contact | 4 fields: name, email, organisation (optional), decision | Missing "potential engagement" | Add an "Area of interest" choice (A / B / C / not sure yet), make organisation required, show email and LinkedIn next to the form |
| 6. Tone | "Decision you can defend to your board", "No more opinions dressed up as facts", "No sales sequence" | Edges into promises and slogans | Rewrite in a calmer, precise voice. Describe what the work involves, not what it guarantees |
| 7. Visual | Red→orange gradients, glows, shadows, hover lifts, a circular selfie-style photo | Not restrained or editorial | See section 5 below |
| 8. CTAs | "Book a 30-min decision call" / "See how it works" | Wording doesn't match | **Discuss a project** goes to the Contact page. **Explore my work** goes to the Experience page. Calendly becomes a secondary option on Contact |
| 9. Accessibility | Orange `#F4A42C` small labels on white: contrast **2.1:1**; red `#EA3E3A` on white: **4.0:1** | Below the WCAG (Web Content Accessibility Guidelines) 2.2 AA minimum of 4.5:1 for normal-size text | Use dark ink for text. Use the accent only for large text, rules and the logo |
| 9. GDPR | Cookie banner with Consent Mode v2 exists, but there is **no privacy policy page**, and the form has no data notice | GDPR Article 13 requires telling people, at the point of collection, who processes their data and why | Add a `/privacy` page, link it under the form and in the cookie banner. A short legal review is advisable (not done here) |
| 9. Editable content | Copy is hard-coded inside the components | Not editable without touching code | Step 1: move all copy into one content file (`src/content/site.ts`) that can be edited on GitHub or in Lovable. Step 2 (optional): a git-based CMS (content management system) later, if you want a visual editor |
| 9. Spam protection | Hidden honeypot field | Adequate for low volume (my judgement) | Keep it. Add server-side rate limiting only if spam appears |
| 9. SEO | One page, static meta updated; `sitemap.xml` still lists the old pages | The new pages need their own titles and descriptions, and the sitemap needs updating | Unique title, description and H1 per page. Update `sitemap.xml` and add redirects from old URLs |
| 9. No complex animation | Classic site has pulsing and pinging elements; the draft has hover lifts | Minor | Remove motion except focus and hover colour changes. Respect `prefers-reduced-motion` |
| Header | Name only | You asked to keep the logo | **Done:** the LMN3 mark plus "Iva Rumora / LMN3" |

**What already fits the brief and stays:** your photo and the first-person voice, one main call to action throughout, the short form posting to the existing API, the honeypot instead of a math question, the old pages kept during the transition, the analytics events (`form_start`, `section_view`), the good fit / not a fit block, and the FAQ.

## 3. Revised sitemap

| Page | URL | Content |
|---|---|---|
| **Home** | `/` | Title and positioning statement → short approach paragraph → three service cards → 2–3 featured case studies → "Who I work with" → contact invitation |
| **Services** | `/services` (anchors `#inception-design`, `#development-enablement`, `#advisory`) | Per service: problems it addresses, typical activities (the brief's lists), typical outcomes (described, not promised). Then engagement formats: initial conversation → scoped engagement → ongoing advisory |
| **Experience** | `/work` | 5–6 case studies, each with context, challenge, approach and outcome, tagged by service (A/B/C) and domain, anonymised where needed |
| **About** | `/about` | Background, approach to complex problems, domain and cross-functional range, the independent model (LMN3 as the practice, specialists brought in when needed), speaking and writing |
| **Contact** | `/contact` | Email, LinkedIn, Calendly link, form (name, email, organisation, area of interest, challenge), privacy note |
| Privacy | `/privacy` | New page, required (see section 2, GDPR) |

**Retired, with permanent redirects:**
- `/product-development`, `/strategic-advisory` and `/product-marketing-gtm` → `/services`
- `/about-us` → `/about`
- `/startup-health` → `/about/startup-health` (page kept, under About)
- `/v2` and `/classic` → `/`

These redirects are set up in `vercel.json` once the new pages go live.

**Navigation:** Services · Experience · About · Writing (Substack) · **Discuss a project**.

## 4. Messaging and copy

- **H1:** Independent Strategic Product Consultant. Or lead with the positioning statement as the H1 and put the title in the eyebrow above it. Recommended: the statement as the H1, because it explains the value on the first screen (success criterion 1).
- **Approach paragraph (draft):** "Most product problems aren't only product problems. They sit between strategy, organisation and technology. I work across all three, with the people involved, to define what should be built, how decisions get made and what to do next."
- **Service lines (draft):**
  - A: "From opportunity or concept to a clearly defined product and a plan to build it."
  - B: "The structures, roles and decisions that let an organisation develop products well."
  - C: "Independent senior perspective on complex product and organisational decisions."
- **Words to avoid:** "transform", "unlock", "accelerate", "cutting-edge", "seamless", "world-class", and outcome guarantees.
- **Proof first:** every claim on the Home page should point to a case study on the Experience page.

The copy above is my suggested starting point; you should make the final call on it.

## 5. Visual direction

- **Palette:** off-white background, near-black ink (`#111827`), one mid-grey, and LMN3 red as the only accent, used for the logo, thin rules and large headings. Drop the orange gradients and glows.
- **Type:** keep Manrope for interface text and add a serif for headings to get an editorial feel (e.g. Source Serif or Newsreader, both free on Google Fonts). Use a larger type scale, shorter line length (~65 characters) and more whitespace.
- **Layout:** a left-aligned editorial grid, numbered sections (01 / 02 / 03), thin dividing lines instead of card shadows.
- **Systems motif:** one simple line diagram showing three linked areas (Strategy ↔ Operating model ↔ Technology), in SVG, used on Home and reused small on Services.
- **Photography:** one professional portrait (recommended new shoot, neutral background). No stock images. The classic pages' Unsplash photos of laptops and airports go.

## 6. Delivery against the brief's deliverables

| # | Deliverable | Status |
|---|---|---|
| 1 | Review of existing site and content | Done (section 2) |
| 2 | Revised sitemap and IA (information architecture) | Done and built (section 3) |
| 3 | Messaging and copy recommendations | Done. All copy is in `src/content/site.ts`; drafts are marked `TO CONFIRM` |
| 4 | Updated visual direction | Done and built: off-white and ink palette, one red accent, Newsreader serif headings, systems line diagram, no stock imagery |
| 5 | Implementation of revised pages | Done: Home `/`, Services `/services`, Experience `/work`, About `/about`, Contact `/contact`, Privacy `/privacy` |
| 6 | Responsive and cross-browser testing | Partly done: Chromium at 1366px and 390px, all six pages; no console errors, no horizontal scroll. **Not done:** Firefox and Safari (not installed here), real phones |
| 7 | SEO and technical checks | Partly done: one H1 per page, unique titles and descriptions, structured data, new `sitemap.xml`, permanent redirects from old URLs (`vercel.json`). **Not done:** Lighthouse scores |
| 8 | Final content and functionality review | Partly done: form tested with a mocked API (validation, focus on first error, payload, thank-you state). **Not done:** a real send on the Vercel preview, legal review of the privacy notice |

### What was built

- **Content file:** `src/content/site.ts` holds every page's copy, so text can be changed without touching layout code.
- **Pages:** `src/pages/practice/` (Home, Services, Work, About, ContactPage, Privacy).
- **Shared parts:** `src/components/practice/` (Layout with header, footer and calls to action; EnquiryForm; SystemsDiagram).
- **Accessibility:** a skip link, visible focus outlines, form errors tied to their fields, filter buttons with `aria-pressed`, and text colours at or above 4.5:1. Red `#EA3E3A` is used only for the logo, rules and decoration; text in red uses `#B42318` (6.6:1).
- **Analytics events:** `cta_click`, `section_view`, `form_start`, `form_submit`, `calendly_click`, `email_click`.
- **Cookie banner:** the text was rewritten and now links to the privacy notice.
- **Old site:** the old pages and components are still in the repository but no longer routed. Delete them once the new site has been live for a while.

### Found during the build

- **The live Product Marketing & GTM page shows three case studies credited to "Emily Johnson", "David Park" and "Lisa Thompson".** They make claims such as "200% improvement in CAC efficiency" and look like template placeholders. They are not used on the new site, and the page now redirects to `/services`.
- **Microsoft Clarity starts on page load, in cookieless mode, before a visitor chooses in the cookie banner** (`CookieConsent.tsx`). The privacy draft describes this accurately and flags it for legal review. The alternative is to load Clarity only after consent.

## 7. Open decisions for you

- [ ] H1: the positioning statement (recommended) or the title.
- [ ] Engagement formats and how to talk about price (e.g. "fixed scope, quoted after an initial conversation").
- [ ] Which case studies may name the client, and which must be anonymised.
- [ ] Content editing: content file only (recommended to start) or a CMS.
- [ ] A new portrait photo.
- [ ] Privacy notice: a draft is at `/privacy`, with square-bracketed gaps (address, retention period, supervisory authority). It needs legal review.
- [ ] Response time: "usually within one working day".
- [ ] Clarity before consent: keep cookieless mode, or load only after consent.

## 8. Measuring success

Compare 4–6 weeks before and after launch.

| Success criterion (brief §11) | How to check |
|---|---|
| Positioning understandable immediately | 5-second test with 5 people from the target roles ("What does she do, and for whom?") |
| Problems and services identifiable | `section_view` for the services block; clicks through to `/services` |
| Experience substantiates positioning | Visits to `/work` from Home (the "Explore my work" call to action) |
| Contact journey straightforward | `form_start` → `form_submit` completion rate; `calendly_click` |
| Commercial and mission-driven fit without feeling unfocused | Mix of organisation types in incoming enquiries (from the form's organisation field) |
