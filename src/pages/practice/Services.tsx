import { site, services, engagementFormats, pricingNote, faqs } from "@/content/site";
import {
  PracticeLayout, Container, Section, SectionLabel, Heading, PrimaryCta, ContactInvitation,
} from "@/components/practice/Layout";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useSEO } from "@/hooks/useSEO";
import { useScrollDepth } from "@/hooks/useScrollDepth";
import { Check } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import type { Service } from "@/content/site";
import { analyticsService } from "@/services/analyticsService";

/* Sections alternate white / off-white; cards take the opposite tone so they stand out. */
const card = (i: number) => (i % 2 === 0 ? "bg-[#FAFAF7]" : "bg-white");

const PAGE = "services";

const tabs = [
  { key: "problems", label: "Problems it addresses" },
  { key: "activities", label: "Typical activities" },
  { key: "outcomes", label: "What you have at the end" },
] as const;
type TabKey = (typeof tabs)[number]["key"];

/* Progressive disclosure: one of the three parts of a service at a time, as accessible tabs.
   Inactive panels stay in the page (hidden), so search engines and in-page search still find the text. */
const ServiceTabs = ({ service, tone }: { service: Service; tone: string }) => {
  const [active, setActive] = useState<TabKey>("problems");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = (k: TabKey) => `${service.id}-${k}`;

  const select = (k: TabKey) => {
    setActive(k);
    analyticsService.trackEvent("service_tab_view", { service: service.id, tab: k, page: PAGE });
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    const last = tabs.length - 1;
    const next = e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    if (next < 0) return;
    e.preventDefault();
    select(tabs[next].key);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={`${service.name}: details`} className="grid grid-cols-3 border-b border-[#E5E7EB]">
        {tabs.map((t, i) => {
          const on = active === t.key;
          return (
            <button
              key={t.key}
              ref={(el) => (refs.current[i] = el)}
              id={`${id(t.key)}-tab`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${id(t.key)}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => select(t.key)}
              onKeyDown={(e) => onKey(e, i)}
              className={`relative -mb-px flex flex-col items-start gap-1 px-1 pb-3 pt-1 text-left font-manrope text-sm font-semibold transition-colors sm:flex-row sm:items-baseline sm:gap-2 sm:px-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111827] ${on ? "text-[#111827]" : "text-[#4B5563] hover:text-[#111827]"}`}
            >
              <span className={`font-editorial text-base font-medium ${on ? "text-[#B4470E]" : "text-[#6B7280]"}`}>{service.number}.{i + 1}</span>
              <span className="leading-snug">{t.label}</span>
              <span className={`absolute inset-x-0 bottom-0 h-[3px] ${on ? "brand-gradient-bg" : "bg-transparent"}`} aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <div id={`${id("problems")}-panel`} role="tabpanel" aria-labelledby={`${id("problems")}-tab`} hidden={active !== "problems"} tabIndex={0} className="pt-6 focus:outline-none">
        <ul className="grid gap-3 sm:grid-cols-2">
          {service.problems.map((p) => (
            <li key={p} className={`rounded-md border border-[#E5E7EB] brand-edge-l p-4 pl-5 font-manrope leading-relaxed text-[#111827] ${tone}`}>{p}</li>
          ))}
        </ul>
      </div>

      <div id={`${id("activities")}-panel`} role="tabpanel" aria-labelledby={`${id("activities")}-tab`} hidden={active !== "activities"} tabIndex={0} className="pt-6 focus:outline-none">
        <ul className="grid gap-x-8 font-manrope text-[#374151] sm:grid-cols-2">
          {service.activities.map((a) => (
            <li key={a} className="flex items-start gap-3 border-b border-[#E5E7EB] py-3">
              <span className="mt-[0.55rem] h-1.5 w-1.5 flex-shrink-0 bg-[#111827]" aria-hidden="true" />
              {a}
            </li>
          ))}
        </ul>
      </div>

      <div id={`${id("outcomes")}-panel`} role="tabpanel" aria-labelledby={`${id("outcomes")}-tab`} hidden={active !== "outcomes"} tabIndex={0} className="pt-6 focus:outline-none">
        <div className={`rounded-md border border-[#111827]/15 brand-edge-t p-6 pt-7 ${tone}`}>
          <ul className="space-y-3 font-manrope text-[#111827]">
            {service.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 flex-shrink-0 text-[#B4470E]" aria-hidden="true" />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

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
              {s.number} · {s.name}
            </a>
          ))}
        </nav>
      </Container>

      {services.map((s, i) => (
        <Section key={s.id} id={s.id} page={PAGE} className={`border-t border-[#E5E7EB] ${i % 2 === 0 ? "bg-white" : ""}`}>
          <Container className="grid gap-10 py-14 sm:py-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="mb-4 inline-block pr-1 font-editorial text-6xl brand-gradient-text" aria-hidden="true">{s.number}</span>
              <Heading className="mb-4 text-3xl leading-tight">{s.name}</Heading>
              <p className="font-manrope leading-relaxed text-[#374151]">{s.intro}</p>
            </div>
            <div className="lg:col-span-8">
              <ServiceTabs service={s} tone={card(i)} />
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
                <p className="mb-3 font-manrope text-sm font-semibold text-[#B4470E]">{f.detail}</p>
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
