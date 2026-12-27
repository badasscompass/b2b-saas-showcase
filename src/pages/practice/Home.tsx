import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { site, services, caseStudies, audience, approach } from "@/content/site";
import {
  PracticeLayout, Container, Section, SectionLabel, Heading, ApproachHeading, PrimaryCta, SecondaryCta, CaseStudySummary, ContactInvitation,
} from "@/components/practice/Layout";
import { SystemsDiagram } from "@/components/practice/SystemsDiagram";
import { NumberedTabs } from "@/components/practice/NumberedTabs";
import { useSEO } from "@/hooks/useSEO";
import { useScrollDepth } from "@/hooks/useScrollDepth";

const PAGE = "home";

const Home = () => {
  useScrollDepth(PAGE);
  useSEO({
    title: `${site.name} | ${site.title}`,
    description: site.positioning,
    keywords: ["Iva Rumora", "product partner", "product management services", "product management consulting", "product strategy", "product development enablement", "product development", "LMN3"],
    canonicalUrl: `${site.url}/`,
    openGraph: { type: "website", url: `${site.url}/` },
    structuredData: {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: `${site.practice} · ${site.name}`,
      url: site.url,
      description: site.positioning,
      founder: { "@type": "Person", name: site.name, jobTitle: site.title, sameAs: [site.linkedin, site.writing] },
      areaServed: "Worldwide",
      serviceType: services.map((s) => s.name),
    },
  });

  const featured = caseStudies.filter((c) => c.featured);

  return (
    <PracticeLayout>
      {/* 1. Positioning */}
      <Container className="grid gap-12 pb-16 pt-10 sm:py-24 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="mb-6 font-manrope text-sm font-semibold text-[#525252]">
            {site.offering}
          </p>
          <Heading as="h1" className="text-[2rem] leading-[1.15] sm:text-[2.75rem] lg:text-5xl">
            {site.headline.map((q) => <span key={q} className="block [&+span]:mt-3">{q} </span>)}
          </Heading>
          <p className="mt-6 max-w-xl font-manrope text-lg leading-relaxed text-[#404040]">
            {site.heroContext}
          </p>
          <p className="mt-6 max-w-xl font-manrope text-xl font-semibold leading-snug text-[#1A1A1A]">
            {site.heroLead}
          </p>
          <p className="mt-4 flex items-center gap-2.5 font-manrope text-[clamp(1.1rem,6vw,1.5rem)] font-bold leading-none tracking-tight text-brand-action sm:gap-4 sm:text-[2rem]">
            {site.tagline.map((word, i) => (
              <Fragment key={word}>
                {i > 0 && <span className="brand-gradient-bg h-[3px] w-5 flex-shrink-0 sm:w-8" aria-hidden="true" />}
                <span>{word}</span>
              </Fragment>
            ))}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <PrimaryCta location="home_hero" />
            <SecondaryCta location="home_hero" />
          </div>
        </div>
        <div className="hidden lg:col-span-5 lg:block">
          <SystemsDiagram className="ml-auto w-full max-w-[27.5rem]" />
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
              panelClassName="sm:min-h-[8rem] pt-6"
              items={approach.principles.map((p) => ({
                key: p.title.toLowerCase().replace(/[^a-z]+/g, "-"),
                label: p.title,
                content: <p className="brand-edge-l pl-4 font-manrope text-lg leading-relaxed text-[#1A1A1A]">{p.text}</p>,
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

      {/* 4. Selected experience */}
      <Section id="experience" page={PAGE} className="border-t border-[#E5E5E5] bg-white">
        <Container className="py-20">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionLabel number="03">Selected experience</SectionLabel>
              <Heading className="max-w-2xl text-3xl leading-tight sm:text-4xl">Recent work across different domains</Heading>
            </div>
            <SecondaryCta location="home_experience" />
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {featured.map((c) => <CaseStudySummary key={c.id} study={c} />)}
          </div>
        </Container>
      </Section>

      {/* 5. Who it's for */}
      <Section id="who" page={PAGE} className="border-t border-[#E5E5E5]">
        <Container className="grid gap-10 py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel number="04">Who I work with</SectionLabel>
            <Heading className="text-3xl leading-tight sm:text-4xl">Organisations with substantive product and service challenges</Heading>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
            <div>
              <h3 className="mb-4 font-manrope text-sm font-bold uppercase tracking-[0.12em] text-[#525252]">Organisations</h3>
              <ul className="space-y-3 font-manrope leading-relaxed text-[#404040]">
                {audience.organisations.map((o) => <li key={o} className="brand-edge-l pl-4">{o}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-manrope text-sm font-bold uppercase tracking-[0.12em] text-[#525252]">Usually with</h3>
              <ul className="space-y-3 font-manrope leading-relaxed text-[#404040]">
                {audience.roles.map((r) => <li key={r} className="border-l-2 border-[#E5E5E5] pl-4">{r}</li>)}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <ContactInvitation page={PAGE} />
    </PracticeLayout>
  );
};

export default Home;
