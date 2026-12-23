# Consultant-led redesign: review and plan

Branch: `claude/ecstatic-wright-qyx1it` · Written December 2026

> **About the evidence.** This review comes from reading the site's code and copy. I had no access to GA4 (Google Analytics 4), Microsoft Clarity or HubSpot data. The diagnosis and recommendations below are my own judgement, not backed by measured data or cited research. Use the measurement plan in section 5 to check them.

## 1. Who the site is for (new brief)

- **Buyer:** an established, mission-driven organisation or innovation-led company with 15–200 employees, working in a complex or regulated domain. It is building a digital product or transforming an existing service.
- **Offer:** help making product decisions and doing discovery, i.e. deciding what to build, for whom, and why, before committing budget.
- **Brand:** Iva Rumora first. LMN3 becomes the name of the practice.

## 2. What the current site does (diagnosis)

| # | Finding | Where | Why it likely hurts |
|---|---------|-------|---------------------|
| 1 | **Too many offers.** 3 service pages, 7 named packages (Product Clarity Sprint, Fractional Product Leadership, Product Ops-in-a-Box, Product Strategy Blueprint, Discovery-to-Strategy Accelerator, …), plus 2 "guide me" wizards and a SaaS-metrics quiz | `Navigation.tsx`, `ServicesSection.tsx`, `data/contactPackageOptions.ts`, `HomeGuideWizard.tsx`, `/startup-health` | The visitor has to work out the solution themselves. Many choices and no clear default means they leave without deciding. |
| 2 | **Three audiences at once:** startups/founders, scale-ups, and agencies/SMBs | `WhoWeServeSection.tsx` | None of them feels the site is for them, and the new target buyer isn't on the list at all. |
| 3 | **Startup language:** MVP, product–market fit, "launch your MVP in 4–6 weeks", SaaS unit economics | Hero, `productDevelopmentData.ts`, `/startup-health` | A 15–200-person regulated organisation doesn't see itself in it. |
| 4 | **Company voice, not a person.** "We / LMN3", logo in the hero, About is a team page | `HeroSection.tsx`, `AboutUs.tsx`, `PartnersSection.tsx` | People buy advisory from a person. Iva's face and point of view only appear three clicks in. |
| 5 | **Generic proof.** "Tailored Solutions", "Agile Mindset", "Continuous Partnership" | `WhyChooseUs.tsx` | Interchangeable with any consultancy. The strongest proof, regulated-domain work in aviation operations and the EU-compliance proptech pivot, is buried on service sub-pages. |
| 6 | **Hard to get in touch.** Either book a Calendly call cold, or fill in a 6-field form: inquiry type (8 options), title (≥5 chars), message (≥20 chars), file, and a math question | `ContactForm.tsx`, `PageCTA.tsx` | A big ask for a first contact, and the form makes the visitor classify themselves into a package before talking. This is a likely cause of zero form submissions. |
| 7 | **Competing pop-ups:** the holiday ribbon + modal with a promo code, and the cookie banner | `ConferenceRibbon.tsx`, `ChristmasModal.tsx` | A discount code signals "commodity service" to an established-organisation buyer, and it distracts from the main call to action. |
| 8 | **Low senior signal on price.** "40/h (starting rate)" is shown on the partner card | `data/partnerBios.ts` | It undercuts a senior advisory position with this buyer. |
| 9 | **Measurement gaps.** Events exist (Calendly click, form submit, scroll depth), but there is no form-start event and no funnel per call to action | `services/analyticsService.ts` | You can't see where people drop out. |

A good start already exists: the hidden `/v2` page (`IndexV2.tsx`) has strong decision and discovery messaging ("Not another pair of hands", stuck signals). The draft reuses its tone.

## 3. New site structure

**One page, one offer, one main action.** The new homepage reads top to bottom as a single argument:

1. **Hero:** Iva's photo and name. A one-sentence promise for the target buyer, then the main action, "Book a 30-min decision call", and a secondary "See how it works".
2. **"Does this sound familiar?"** Six signals written for established organisations: digitising a service, a reactive roadmap, regulator or stakeholder pressure, AI questions, and so on.
3. **The solution:** three steps in order, so the offer is obvious:
   - **Decision call** (free, 30 min). Is there a real decision to make, and is Iva the right person?
   - **Product Decision Sprint** (fixed scope, the flagship). Diagnose → test the key assumptions → a recommended decision.
   - **Ongoing product advisory** (optional). Senior support while the team delivers.
4. **What you walk away with:** concrete deliverables (decision brief, evidence map, prioritised bets, next-quarter plan).
5. **Proof:** three case studies with the most relevant ones first: airline operations (aviation), the EU-compliance proptech pivot, and B2B CMS (content management system) positioning.
6. **About Iva:** short, first person, with photo, 9+ years, speaking credits and LinkedIn.
7. **Good fit / not a fit:** a plain list. It filters out leads who aren't a fit and reassures the right ones.
8. **FAQ:** price model, time commitment, working with in-house teams and regulated contexts, remote/on-site.
9. **Short contact form:** name, work email, organisation, "What decision are you facing?". No math question (a hidden honeypot field catches bots instead), no file upload, no package picker.

**Navigation on the new page:** How it works · Work · About · Writing · **Book a call**.

**What happens to the rest of the site:**
- The current homepage moves to `/classic`, so nothing is lost during the test.
- The service pages stay live for SEO (search engine optimisation) but are no longer promoted.
- Recommended later: redirect them to the new page's sections, or shorten them.
- Drop `/startup-health` and the wizards from the main journey.
- Keep the holiday ribbon off the new homepage.

## 4. What the draft on this branch does

- `src/pages/ConsultantHome.tsx`: the new homepage, mounted at `/`.
- `src/components/consultant/DecisionCallForm.tsx`: a 4-field form. It posts to the existing `/api/contact` route, so the API doesn't change. The decision text is sent as `body`, and the title is built from the organisation name.
- The old homepage is now at `/classic`. The "Who Is It For" and "Why LMN3" links in the site-wide navigation now point there, so they still work from the service pages.
- The static title and description in `index.html` (what Google and LinkedIn previews read) now match the new positioning.
- Two new analytics events: `form_start` (first keystroke in the form) and `section_view` (each section's first appearance on screen).
- The holiday ribbon and the old wizards aren't on the new homepage. The cookie banner stays, since it's needed for consent.

**To confirm before going live**. These are placeholders I chose; they aren't in the current site:
- [ ] Sprint name ("Product Decision Sprint") and length ("about 4 weeks").
- [ ] The pricing answer in the FAQ (currently "fixed fee, quoted after the call").
- [ ] The hero promise wording.
- [ ] Iva's photo: the draft uses the one already in `partnerBios.ts`. A more professional portrait would help.
- [ ] The cookie banner covers about a third of the mobile screen on first visit. Consider a slimmer bar.
- [ ] The "Behind the ProductBoat product conference" credit in the About section: check that the wording matches your role.
- [ ] The case-study wording. It is condensed from `data/*ClientWork.ts`; check that each client is fine being described by sector.
- [ ] Whether to remove the "40/h" rate from the partner card on the classic pages.

## 5. How to measure it

Track for 4–6 weeks after launch, compared with the same period before:

| Metric | Event (GA4) | Target |
|---|---|---|
| Engaged sessions on `/` | built-in `user_engagement` | up |
| Reached "The solution" section | `section_view` `{section: 'solution'}` (added in the draft) | ≥50% of sessions |
| Started the form | `form_start` (added in the draft) | measurable baseline |
| Submitted the form | `form_submit` | >0, then up |
| Booked a call | `calendly_click` `{location}` | up |

Also: review Clarity heatmaps and recordings of the new page after about 200 sessions.

## 6. Order of work

1. Review this draft on the Vercel preview of the branch.
2. Fill in the open items from section 4.
3. Merge to `main` and launch the new homepage.
4. After 4–6 weeks, decide what happens to the old service pages and `/classic`.
