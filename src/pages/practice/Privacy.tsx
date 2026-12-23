import { site } from "@/content/site";
import { PracticeLayout, Container, SectionLabel, Heading } from "@/components/practice/Layout";
import { useSEO } from "@/hooks/useSEO";

/*
 * DRAFT privacy notice: needs legal review before launch. TO CONFIRM.
 * The services listed below are the ones this site's code actually loads
 * (index.html, CookieConsent.tsx, api/contact.ts). Square-bracketed items must be filled in.
 */

const sections: { heading: string; body: (string | string[])[] }[] = [
  {
    heading: "Who is responsible",
    body: [
      `This website is operated by ${site.name}, trading as ${site.practice} ("I", "me"). I am the data controller for personal data collected through it.`,
      `Contact: ${site.email}. Postal address: [registered business address].`,
    ],
  },
  {
    heading: "Enquiries",
    body: [
      "When you send the enquiry form or email me, I process your name, email address, organisation and the content of your message, in order to reply and to discuss a possible engagement.",
      "Legal basis: steps taken at your request before entering into a contract, and my legitimate interest in responding to business enquiries (GDPR Article 6(1)(b) and (f)).",
      "The form is delivered by email through Resend, and the site and form endpoint are hosted on Vercel. I keep enquiries for [retention period, e.g. 24 months] unless we go on to work together.",
    ],
  },
  {
    heading: "Cookies and analytics",
    body: [
      "Analytics cookies are set only if you choose \"Accept All\" in the cookie banner. Your choice is stored in your browser; to change it, clear this site's stored data in your browser settings.",
      [
        "Google Analytics 4, via Google Tag Manager: usage statistics. Google Consent Mode is set to \"denied\" until you accept, so no analytics cookies are set before then.",
        "Microsoft Clarity: session recordings and heatmaps to understand how pages are used. Clarity runs without cookies from your first visit, and uses cookies only after you accept. [Legal review: confirm this cookieless pre-consent mode is acceptable, or load Clarity only after consent.]",
        "HubSpot: website analytics. Tracking consent is passed to HubSpot from the cookie banner. [Confirm HubSpot's cookie settings for this portal.]",
      ],
      "Legal basis: your consent (GDPR Article 6(1)(a)), which you can withdraw at any time.",
      "Fonts are loaded from Google Fonts, which means your browser connects to Google's servers. [Decide whether to self-host fonts to avoid this.]",
    ],
  },
  {
    heading: "Booking a call",
    body: [
      "If you book a call through Calendly, Calendly processes your booking details under its own privacy policy.",
    ],
  },
  {
    heading: "International transfers",
    body: [
      "Some of the services above are based in the United States. Where data is transferred outside the European Economic Area, it is protected by the providers' safeguards, such as the EU–US Data Privacy Framework or Standard Contractual Clauses. [Confirm for each provider.]",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "You have the right to access, correct or delete your personal data, to restrict or object to its processing, and to data portability. Where processing is based on consent, you may withdraw it at any time.",
      `To exercise these rights, email ${site.email}. You also have the right to lodge a complaint with a data protection supervisory authority, [name of the relevant authority].`,
    ],
  },
];

const Privacy = () => {
  useSEO({
    title: `Privacy notice | ${site.name}`,
    description: "How personal data is handled on this website: enquiries, cookies, analytics and your rights.",
    canonicalUrl: `${site.url}/privacy`,
  });

  return (
    <PracticeLayout>
      <Container className="max-w-3xl py-16 sm:py-24">
        <SectionLabel>Privacy</SectionLabel>
        <Heading as="h1" className="text-4xl leading-tight sm:text-5xl">Privacy notice</Heading>
        <p className="mt-4 font-manrope text-sm text-[#4B5563]">Last updated: [date]</p>
        <div className="mt-12 space-y-12">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="mb-4 font-editorial text-2xl text-[#111827]">{s.heading}</h2>
              <div className="space-y-4 font-manrope leading-relaxed text-[#374151]">
                {s.body.map((b, i) =>
                  Array.isArray(b) ? (
                    <ul key={i} className="list-disc space-y-2 pl-5">
                      {b.map((li) => <li key={li}>{li}</li>)}
                    </ul>
                  ) : (
                    <p key={i}>{b}</p>
                  )
                )}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </PracticeLayout>
  );
};

export default Privacy;
