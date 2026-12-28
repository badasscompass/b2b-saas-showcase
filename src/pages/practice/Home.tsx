import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import { site, services, caseStudies, audience, approach } from "@/content/site";
import {
  PracticeLayout, Container, Section, SectionLabel, Heading, ApproachHeading, PrimaryCta, SecondaryCta, ContactInvitation,
} from "@/components/practice/Layout";
import { SystemsDiagram } from "@/components/practice/SystemsDiagram";
import { NumberedTabs } from "@/components/practice/NumberedTabs";
import { usePageSEO } from "@/hooks/usePageSEO";
import { useHolidaySeason } from "@/hooks/useHolidaySeason";
import { useScrollDepth } from "@/hooks/useScrollDepth";

const PAGE = "home";

const Home = () => {
  useScrollDepth(PAGE);
  usePageSEO("/");
  const holidays = useHolidaySeason();


  return (
    <PracticeLayout>
      {/* 1. Positioning */}
      <Container className="grid gap-12 pb-16 pt-6 sm:pb-20 sm:pt-12 lg:grid-cols-12 lg:items-center lg:pt-10 short:items-start short:pt-7">
        <div className="lg:col-span-7">
          <p className="mb-4 font-manrope text-sm font-semibold text-[#525252]">
            {site.heroLabel}
          </p>
          <Heading as="h1" className="text-[2rem] leading-[1.15] sm:text-[2.75rem] lg:text-5xl short:text-[2.5rem]">
            {site.headline.map((q) => <span key={q} className="block [&+span]:mt-2">{q} </span>)}
          </Heading>
          <p className="mt-5 max-w-2xl font-manrope text-lg leading-relaxed text-[#404040] short:text-base short:leading-relaxed">
            {site.heroContext}
          </p>
          <p className="text-balance mt-5 max-w-2xl font-manrope text-xl font-semibold leading-snug text-[#1A1A1A]">
            {site.heroLead}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <PrimaryCta location="home_hero" />
            <SecondaryCta location="home_hero" />
          </div>
        </div>
        {/* On phones and small tablets the diagram only joins in for the holiday tree. */}
        <div className={`${holidays ? "block" : "hidden"} lg:col-span-5 lg:block`}>
          <SystemsDiagram className="mx-auto w-full max-w-[22rem] lg:mr-0 lg:max-w-[27.5rem]" />
        </div>
      </Container>

      {/* 2. Approach */}
      <Section id="approach" page={PAGE} className="border-t border-[#E5E5E5] bg-white">
        <Container className="grid gap-10 py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel number="01">Approach</SectionLabel>
            <Heading className="text-3xl leading-tight sm:text-4xl"><ApproachHeading /></Heading>
          </div>
          <div className="lg:col-span-7">
            <p className="mb-10 font-manrope text-lg leading-relaxed text-[#404040]">{approach.text}</p>
            <NumberedTabs
              id="principles"
              label="How I work: principles"
              page={PAGE}
              event="home_tab_view"
              prominent
              panelClassName="sm:min-h-[8rem] pt-6"
              items={approach.principles.map((p) => ({
                key: p.title.toLowerCase().replace(/[^a-z]+/g, "-"),
                label: p.title.toLowerCase(),
                content: <p className="border-l-2 border-[#E5E5E5] pl-4 font-manrope text-lg leading-relaxed text-[#1A1A1A]">{p.text}</p>,
              }))}
            />
          </div>
        </Container>
      </Section>

      {/* 3. Services overview */}
      <Section id="services" page={PAGE} className="border-t border-[#E5E5E5]">
        <Container className="py-20">
          <SectionLabel number="02">Services</SectionLabel>
          <Heading className="mb-12 max-w-2xl text-3xl leading-tight sm:text-4xl">Three ways I work with organisations</Heading>
          <ol className="grid gap-px overflow-hidden rounded-lg border border-[#E5E5E5] bg-[#E5E5E5] md:grid-cols-3">
            {services.map((s) => (
              <li key={s.id} className="flex flex-col bg-[#FAFAF7] p-8">
                <span className="mb-6 self-start pr-1 font-editorial text-5xl brand-gradient-text" aria-hidden="true">{s.number}</span>
                <Heading as="h3" className="mb-3 text-2xl leading-snug">{s.name}</Heading>
                <p className="mb-8 flex-1 font-manrope leading-relaxed text-[#404040]">{s.summary}</p>
                <Link to={`/services#${s.id}`} className="self-start font-manrope font-semibold underline decoration-[#F4A42C] decoration-2 underline-offset-4 hover:text-brand-action">
                  More on {s.short.split(" ").slice(0, -1).join(" ")}{" "}
                  <span className="whitespace-nowrap">
                    {s.short.split(" ").slice(-1)[0]}
                    <ArrowRight className="ml-2 inline h-4 w-4 align-[-0.125em]" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* 4. Who it's for, each with an example of work */}
      <Section id="who" page={PAGE} className="border-t border-[#E5E5E5] bg-white">
        <Container className="py-20">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionLabel number="03">Who I work with</SectionLabel>
              <Heading className="max-w-2xl text-3xl leading-tight sm:text-4xl">Organisations with substantive product and service challenges</Heading>
            </div>
            <div className="flex shrink-0 flex-col"><SecondaryCta location="home_who" /></div>
          </div>
          {/* Subgrid keeps the headings, texts, lists and examples level across the three columns. */}
          <ul className="grid gap-x-10 gap-y-12 md:grid-cols-3 md:grid-rows-[auto_auto_auto_auto] md:gap-y-0">
            {audience.groups.map((g) => {
              const study = caseStudies.find((c) => c.id === g.example)!;
              return (
                <li key={g.name} className="border-t border-[#1A1A1A] pt-6 md:row-span-4 md:grid md:grid-rows-subgrid">
                  <Heading as="h3" className="mb-4 text-2xl leading-snug">{g.name}</Heading>
                  <div className="mb-6 font-manrope leading-relaxed text-[#404040]">
                    <p>{g.text}</p>
                    <p className="mt-3 text-sm text-[#525252]">Usually with {g.roles}</p>
                  </div>
                  {/* Closed at first so it doesn't compete with the group and its example. The text is always in the page. */}
                  <details className="group mb-8 self-start border-y border-[#E5E5E5]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-3 font-manrope text-sm font-semibold text-[#525252] hover:text-[#1A1A1A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A] [&::-webkit-details-marker]:hidden">
                      Not the right fit if you need…
                      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
                    </summary>
                    <ul className="space-y-2 pb-5 pt-1 font-manrope text-[0.95rem] leading-relaxed text-[#404040]">
                      {g.notFit.map((n) => (
                        <li key={n} className="flex gap-3">
                          <X className="mt-1 h-4 w-4 shrink-0 text-brand-action" aria-hidden="true" />
                          {n}
                        </li>
                      ))}
                    </ul>
                  </details>
                  <div className="flex flex-col rounded-lg bg-[#FAFAF7] p-6">
                    <p className="mb-3 font-manrope text-xs font-semibold uppercase tracking-[0.12em] text-[#525252]">Example of work</p>
                    <p className="font-manrope font-semibold leading-snug text-[#1A1A1A]">{study.title}</p>
                    <Link to={`/work#${study.id}`} aria-label={`Read the case: ${study.title}`} className="mt-auto inline-flex items-center gap-2 self-start pt-5 font-manrope font-semibold text-[#1A1A1A] underline decoration-[#F4A42C] decoration-2 underline-offset-4 hover:text-brand-action">
                      Read the case <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <ContactInvitation page={PAGE} />
    </PracticeLayout>
  );
};

export default Home;
