import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { analyticsService } from "@/services/analyticsService";
import { site, about, approach, healthCheck } from "@/content/site";
import {
  PracticeLayout, Container, Section, SectionLabel, Heading, PrimaryCta, ContactInvitation,
} from "@/components/practice/Layout";
import { NumberedTabs } from "@/components/practice/NumberedTabs";
import { useSEO } from "@/hooks/useSEO";
import { useScrollDepth } from "@/hooks/useScrollDepth";

const PAGE = "about";

const About = () => {
  useScrollDepth(PAGE);
  useSEO({
    title: `About ${site.name} | ${site.title}`,
    description: `${site.name} is an independent product partner, offering product management services and consulting across business strategy, product development, organisational structures and technology. LMN3 is her practice.`,
    keywords: ["Iva Rumora", "product partner", "product management", "about", "LMN3"],
    canonicalUrl: `${site.url}/about`,
    openGraph: { type: "profile", url: `${site.url}/about`, image: `${site.url}${site.portrait}` },
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Person",
      name: site.name,
      jobTitle: site.title,
      url: `${site.url}/about`,
      image: `${site.url}${site.portrait}`,
      sameAs: [site.linkedin, site.writing],
      worksFor: { "@type": "Organization", name: site.practice, url: site.url },
      knowsAbout: about.expertise,
    },
  });

  return (
    <PracticeLayout>
      <Container className="grid gap-x-12 gap-y-8 py-16 sm:py-24 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <SectionLabel>About</SectionLabel>
          <Heading as="h1" className="text-4xl leading-[1.12] sm:text-5xl">{site.name}</Heading>
          <p className="mt-3 font-manrope text-lg font-semibold text-[#525252]">{site.title} · {site.offering}</p>
        </div>
        {/* Second row, so the portrait starts level with the intro */}
        <div className="lg:col-span-7 lg:col-start-1">
          <p className="font-editorial text-2xl leading-snug text-[#1A1A1A]">{about.intro}</p>
          <div className="mt-10">
            <NumberedTabs
              id="about-me"
              label="About my work"
              page={PAGE}
              event="about_tab_view"
              panelClassName="lg:min-h-[11rem] pt-8"
              items={about.paragraphs.map((p, i) => ({
                key: `part-${i + 1}`,
                label: p.label,
                content: (
                  <div className="space-y-5 font-manrope text-lg leading-relaxed text-[#404040]">
                    {p.text.map((t) => <p key={t}>{t}</p>)}
                  </div>
                ),
              }))}
            />
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <PrimaryCta location="about_intro" />
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="font-manrope font-semibold underline decoration-[#F4A42C] decoration-2 underline-offset-4">LinkedIn profile</a>
          </div>
        </div>
        <div className="mt-4 lg:col-span-5 lg:mt-2">
          <img
            src={site.portrait}
            alt={`Portrait of ${site.name}`}
            width={480}
            height={600}
            className="mx-auto aspect-[4/5] w-full max-w-sm rounded-lg object-cover grayscale-[15%]"
          />
        </div>
      </Container>

      <Section id="approach" page={PAGE} className="border-t border-[#E5E5E5] bg-white">
        <Container className="grid gap-10 py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>How I work</SectionLabel>
            <Heading className="text-3xl leading-tight sm:text-4xl">Building a product has never been easier. Building the <em>right</em> product is still hard.</Heading>
          </div>
          <dl className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            {approach.qualities.map((p) => (
              <div key={p.title} className="border-t border-[#1A1A1A] pt-4">
                <dt className="mb-2 font-manrope font-bold">{p.title}</dt>
                <dd className="font-manrope leading-relaxed text-[#525252]">{p.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section id="startup-health" page={PAGE} className="border-t border-[#E5E5E5]">
        <Container className="grid gap-8 py-16 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel>{healthCheck.label}</SectionLabel>
            <Heading className="text-3xl leading-tight sm:text-4xl">{healthCheck.heading}</Heading>
            <p className="mt-4 max-w-2xl font-manrope text-lg leading-relaxed text-[#404040]">{healthCheck.text}</p>
          </div>
          <div className="md:col-span-4 md:text-right">
            <Link
              to={healthCheck.to}
              onClick={() => analyticsService.trackEvent("select_content", { content_type: "lead_magnet_teaser", content_id: "startup_health", location: "about_teaser" })}
              className="inline-flex items-center gap-2 rounded-md border border-brand-red px-6 py-3.5 font-manrope font-semibold text-brand-action transition-colors hover:border-brand-action hover:bg-brand-action hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]"
            >
              {healthCheck.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </Section>

      <Section id="expertise" page={PAGE} className="border-t border-[#E5E5E5] bg-white">
        <Container className="grid gap-10 py-20 md:grid-cols-2">
          <div>
            <h2 className="mb-5 font-manrope text-sm font-bold uppercase tracking-[0.12em] text-[#525252]">Areas of expertise</h2>
            <ul className="space-y-3 font-manrope text-lg text-[#1A1A1A]">
              {about.expertise.map((e) => <li key={e} className="border-l-2 border-[#E5E5E5] pl-4">{e}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="mb-5 font-manrope text-sm font-bold uppercase tracking-[0.12em] text-[#525252]">Speaking, writing and projects</h2>
            <ul className="space-y-3 font-manrope text-lg text-[#404040]">
              {about.credentials.map((c) => <li key={c} className="border-l-2 border-[#E5E5E5] pl-4">{c}</li>)}
            </ul>
            <a href={site.writing} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block font-manrope font-semibold underline decoration-[#F4A42C] decoration-2 underline-offset-4">Read my writing on Substack</a>
          </div>
        </Container>
      </Section>

      <ContactInvitation page={PAGE} inviteCollaborators />
    </PracticeLayout>
  );
};

export default About;
