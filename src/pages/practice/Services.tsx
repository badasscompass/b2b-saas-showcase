import { site, services, engagementFormats, pricingNote, faqs } from "@/content/site";
import {
  PracticeLayout, Container, Section, SectionLabel, Heading, PrimaryCta, ContactInvitation,
} from "@/components/practice/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useSEO } from "@/hooks/useSEO";
import { useScrollDepth } from "@/hooks/useScrollDepth";
import { Check } from "lucide-react";
import type { ReactNode } from "react";

/* Sections alternate white / off-white; cards take the opposite tone so they stand out. */
const card = (i: number) => (i % 2 === 0 ? "bg-[#FAFAF7]" : "bg-white");

const SubHeading = ({ letter, n, children }: { letter: string; n: number; children: ReactNode }) => (
  <h3 className="mb-4 flex items-baseline gap-3 font-manrope text-sm font-bold uppercase tracking-[0.12em] text-[#111827]">
    <span className="font-editorial text-base font-medium normal-case tracking-normal text-[#B42318]">{letter}.{n}</span>
    {children}
  </h3>
);

const PAGE = "services";

const Services = () => {
  useScrollDepth(PAGE);
  useSEO({
    title: `Services: Product Inception, Operations & Governance, Advisory | ${site.name}`,
    description:
      "Three service areas: Product inception and direction, Product Operations and Governance, and Strategic product advisory. Problems addressed, typical activities and engagement formats.",
    keywords: ["product management services", "product management consulting", "product operating model", "product governance", "product advisory", "Iva Rumora"],
    canonicalUrl: `${site.url}/services`,
    openGraph: { type: "website", url: `${site.url}/services` },
    structuredData: {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: services.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "Service", name: s.name, description: s.intro, provider: { "@type": "Person", name: site.name } },
      })),
    },
  });

  return (
    <PracticeLayout>
      <Container className="py-16 sm:py-24">
        <SectionLabel>Services</SectionLabel>
        <Heading as="h1" className="max-w-3xl text-4xl leading-[1.12] sm:text-5xl">
          Strategy, structure and independent advice for complex product work
        </Heading>
        <p className="mt-6 max-w-2xl font-manrope text-lg leading-relaxed text-[#374151]">
          Most engagements draw on more than one area. They're described separately here so it's clear what each involves.
        </p>
        <nav aria-label="Service areas" className="mt-10 flex flex-wrap gap-3">
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="rounded-full border border-[#111827]/20 px-4 py-2 font-manrope text-sm font-semibold hover:border-[#111827]">
              {s.letter} · {s.name}
            </a>
          ))}
        </nav>
      </Container>

      {services.map((s, i) => (
        <Section key={s.id} id={s.id} page={PAGE} className={`border-t border-[#E5E7EB] ${i % 2 === 0 ? "bg-white" : ""}`}>
          <Container className="grid gap-10 py-20 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="mb-4 block font-editorial text-5xl text-[#B42318]" aria-hidden="true">{s.letter}</span>
              <Heading className="mb-4 text-3xl leading-tight">{s.name}</Heading>
              <p className="font-manrope leading-relaxed text-[#374151]">{s.intro}</p>
            </div>
            <div className="space-y-10 lg:col-span-8">
              <div>
                <SubHeading letter={s.letter} n={1}>Problems it addresses</SubHeading>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {s.problems.map((p) => (
                    <li key={p} className={`rounded-md border border-[#E5E7EB] border-l-[3px] border-l-[#EA3E3A] p-4 font-manrope leading-relaxed text-[#111827] ${card(i)}`}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="grid gap-8 border-t border-[#E5E7EB] pt-10 sm:grid-cols-2">
                <div>
                  <SubHeading letter={s.letter} n={2}>Typical activities</SubHeading>
                  <ul className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] font-manrope text-[#374151]">
                    {s.activities.map((a) => (
                      <li key={a} className="flex items-start gap-3 py-2.5">
                        <span className="mt-[0.55rem] h-1.5 w-1.5 flex-shrink-0 bg-[#111827]" aria-hidden="true" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`rounded-md border border-[#111827]/15 border-t-[3px] border-t-[#111827] p-6 ${card(i)}`}>
                  <SubHeading letter={s.letter} n={3}>What you typically have at the end</SubHeading>
                  <ul className="space-y-3 font-manrope text-[#111827]">
                    {s.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-3">
                        <Check className="mt-1 h-4 w-4 flex-shrink-0 text-[#B42318]" aria-hidden="true" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Container>
        </Section>
      ))}

      <Section id="formats" page={PAGE} className="border-t border-[#E5E7EB]">
        <Container className="py-20">
          <SectionLabel>Engagement formats</SectionLabel>
          <Heading className="mb-12 max-w-2xl text-3xl leading-tight sm:text-4xl">How we would work together</Heading>
          <ol className="grid gap-10 md:grid-cols-3">
            {engagementFormats.map((f, i) => (
              <li key={f.name} className="border-t border-[#111827] pt-5">
                <p className="mb-2 font-manrope text-sm text-[#4B5563]">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-manrope text-xl font-bold">{f.name}</h3>
                <p className="mb-3 font-manrope text-sm font-semibold text-[#B42318]">{f.detail}</p>
                <p className="font-manrope leading-relaxed text-[#374151]">{f.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 font-manrope text-[#374151]">{pricingNote}</p>
          <div className="mt-8"><PrimaryCta location="services_formats" /></div>
        </Container>
      </Section>

      <Section id="faq" page={PAGE} className="border-t border-[#E5E7EB] bg-white">
        <Container className="max-w-3xl py-20">
          <Heading className="mb-8 text-3xl">Common questions</Heading>
          <Accordion type="single" collapsible>
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger className="text-left font-manrope text-base font-semibold">{f.q}</AccordionTrigger>
                <AccordionContent className="font-manrope text-base leading-relaxed text-[#374151]">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>
      </Section>

      <ContactInvitation page={PAGE} />
    </PracticeLayout>
  );
};

export default Services;
