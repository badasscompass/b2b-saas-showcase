import { useState } from "react";
import { site, services, caseStudies, type ServiceId } from "@/content/site";
import {
  PracticeLayout, Container, Section, SectionLabel, Heading, ServiceTags, ContactInvitation,
} from "@/components/practice/Layout";
import { useSEO } from "@/hooks/useSEO";
import { useScrollDepth } from "@/hooks/useScrollDepth";

const PAGE = "work";
const steps = ["context", "challenge", "approach", "outcome"] as const;

const Work = () => {
  const [filter, setFilter] = useState<ServiceId | "all">("all");
  useScrollDepth(PAGE);
  useSEO({
    title: `Experience & Selected Work | ${site.name}`,
    description:
      "Selected product strategy, operating model and advisory engagements, from aviation operations software to PropTech and B2B platforms. Context, challenge, approach and outcome for each.",
    keywords: ["product strategy case study", "product consulting experience", "Iva Rumora"],
    canonicalUrl: `${site.url}/work`,
    openGraph: { type: "website", url: `${site.url}/work` },
  });

  const shown = filter === "all" ? caseStudies : caseStudies.filter((c) => c.services.includes(filter));
  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 font-manrope text-sm font-semibold transition-colors ${active ? "border-[#111827] bg-[#111827] text-white" : "border-[#111827]/20 hover:border-[#111827]"}`;

  return (
    <PracticeLayout>
      <Container className="py-16 sm:py-24">
        <SectionLabel>Experience</SectionLabel>
        <Heading as="h1" className="max-w-3xl text-4xl leading-[1.12] sm:text-5xl">Selected work</Heading>
        <p className="mt-6 max-w-2xl font-manrope text-lg leading-relaxed text-[#374151]">
          A selection of recent engagements across different domains. Clients are described rather than named, to respect confidentiality.
        </p>
        <div className="mt-10 flex flex-wrap gap-3" role="group" aria-label="Filter by service area">
          <button type="button" className={chip(filter === "all")} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All</button>
          {services.map((s) => (
            <button key={s.id} type="button" className={chip(filter === s.id)} aria-pressed={filter === s.id} onClick={() => setFilter(s.id)}>
              {s.workLabel}
            </button>
          ))}
        </div>
      </Container>

      <div className="border-t border-[#E5E7EB] bg-white">
        {shown.map((c) => (
          <Section key={c.id} id={c.id} page={PAGE} className="border-b border-[#E5E7EB]">
            <Container className="grid gap-8 py-16 lg:grid-cols-12">
              <header className="lg:col-span-4">
                <p className="mb-3 font-manrope text-xs font-semibold uppercase tracking-[0.12em] text-[#4B5563]">
                  {c.domain} · {c.year}{c.duration ? ` · ${c.duration}` : ""}
                </p>
                <Heading className="mb-5 text-2xl leading-snug sm:text-3xl">{c.title}</Heading>
                <ServiceTags ids={c.services} />
              </header>
              <dl className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
                {steps.map((k) => (
                  <div key={k} className={k === "outcome" ? "border-l-2 border-[#EA3E3A] pl-4" : ""}>
                    <dt className="mb-2 font-manrope text-sm font-bold capitalize text-[#111827]">{k}</dt>
                    <dd className="font-manrope leading-relaxed text-[#374151]">{c[k]}</dd>
                  </div>
                ))}
              </dl>
            </Container>
          </Section>
        ))}
      </div>

      <ContactInvitation page={PAGE} />
    </PracticeLayout>
  );
};

export default Work;
