import type { ReactNode } from "react";
import { site, services, engagementFormats, faqs, deliverablesNote } from "@/content/site";
import {
  PracticeLayout, Container, Section, SectionLabel, Heading, PrimaryCta, ContactInvitation,
} from "@/components/practice/Layout";
import { Faq } from "@/components/practice/Faq";
import { usePageSEO } from "@/hooks/usePageSEO";
import { useScrollDepth } from "@/hooks/useScrollDepth";
import { FileText, MessagesSquare, MousePointerClick, Workflow } from "lucide-react";
import { Link } from "react-router-dom";
import type { Deliverable, Service } from "@/content/site";
import { NumberedTabs } from "@/components/practice/NumberedTabs";

/* Sections alternate white / off-white; cards take the opposite tone so they stand out. */
const card = (i: number) => (i % 2 === 0 ? "bg-[#FAFAF7]" : "bg-white");

const PAGE = "services";

const ListCard = ({ tone, children }: { tone: string; children: ReactNode }) => (
  <div className={`rounded-md border border-[#1A1A1A]/15 p-6 ${tone}`}>
    <ul className="space-y-3 font-manrope text-[#1A1A1A]">{children}</ul>
  </div>
);

const KIND_ICON = { document: FileText, visual: Workflow, prototype: MousePointerClick, session: MessagesSquare };

const DeliverableItem = ({ item }: { item: Deliverable }) => {
  const Icon = KIND_ICON[item.kind];
  return (
    <li className="flex items-start gap-3 border-t border-[#E5E5E5] pt-3 first:border-t-0 first:pt-0">
      <Icon className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-action" strokeWidth={1.75} aria-hidden="true" />
      <div className="grid flex-1 gap-1 sm:grid-cols-[1fr_11rem] sm:gap-6">
        <div>
          <p className="font-semibold">{item.name}</p>
          <p className="mt-0.5 leading-relaxed text-[#404040]">{item.format}</p>
        </div>
        <p className="text-sm font-semibold leading-6 text-brand-action">{item.timing}</p>
      </div>
    </li>
  );
};

const ServiceTabs = ({ service, tone }: { service: Service; tone: string }) => (
  <NumberedTabs
    id={service.id}
    label={`${service.name}: details`}
    prefix={service.number}
    page={PAGE}
    event="service_tab_view"
    items={[
      {
        key: "problems",
        label: "Problems it addresses",
        content: (
          <ul className="grid gap-3 sm:grid-cols-2">
            {service.problems.map((p) => (
              <li key={p} className={`rounded-md border border-l-[3px] border-[#E5E5E5] border-l-brand-red p-4 font-manrope leading-relaxed text-[#1A1A1A] ${tone}`}>{p}</li>
            ))}
          </ul>
        ),
      },
      {
        key: "activities",
        label: "Examples of activities",
        content: (
          <ListCard tone={tone}>
            {service.activities.map((a) => (
              <li key={a} className="flex items-start gap-3">
                <span className="mt-1 flex h-4 w-4 flex-shrink-0 items-center justify-center" aria-hidden="true"><span className="h-1.5 w-1.5 bg-brand-red" /></span>
                {a}
              </li>
            ))}
          </ListCard>
        ),
      },
      {
        key: "outcomes",
        label: "Typical deliverables",
        content: (
          <>
            <ListCard tone={tone}>{service.outcomes.map((o) => <DeliverableItem key={o.name} item={o} />)}</ListCard>
            {service.outcomes.some((o) => o.kind === "prototype") && (
              <p className="mt-4 font-manrope text-sm leading-relaxed text-[#404040]">{deliverablesNote}</p>
            )}
          </>
        ),
      },
    ]}
  />
);

const Services = () => {
  useScrollDepth(PAGE);
  usePageSEO("/services");

  return (
    <PracticeLayout>
      <Container className="py-16 sm:py-24">
        <SectionLabel>Services</SectionLabel>
        <Heading as="h1" className="max-w-3xl text-4xl leading-[1.12] sm:text-5xl">
          Strategy, structure and independent advice for complex product work
        </Heading>
        <p className="mt-6 max-w-2xl font-manrope text-lg leading-relaxed text-[#404040]">
          Most engagements draw on more than one area. They're described separately here so it's clear what each involves.
        </p>
        <nav aria-label="Service areas" className="mt-10 flex flex-wrap gap-3">
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="rounded-full border border-[#D4D4D4] px-4 py-2 font-manrope text-sm font-semibold transition-colors hover:border-brand-red hover:text-brand-action">
              {s.number} · {s.name}
            </a>
          ))}
        </nav>
      </Container>

      {services.map((s, i) => (
        <Section key={s.id} id={s.id} page={PAGE} className={`border-t border-[#E5E5E5] ${i % 2 === 0 ? "bg-white" : ""}`}>
          <Container className="grid gap-10 py-14 sm:py-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="mb-4 inline-block pr-1 font-editorial text-6xl brand-gradient-text" aria-hidden="true">{s.number}</span>
              <Heading className="mb-4 text-3xl leading-tight">{s.name}</Heading>
              <p className="font-manrope leading-relaxed text-[#404040]">{s.intro}</p>
            </div>
            <div className="lg:col-span-8">
              <ServiceTabs service={s} tone={card(i)} />
            </div>
          </Container>
        </Section>
      ))}

      <Section id="formats" page={PAGE} className="border-t border-[#E5E5E5]">
        <Container className="py-20">
          <SectionLabel>Engagement formats</SectionLabel>
          <Heading className="mb-12 max-w-2xl text-3xl leading-tight sm:text-4xl">How we would work together</Heading>
          <ol className="grid gap-10 md:grid-cols-3">
            {engagementFormats.map((f, i) => (
              <li key={f.name} className="border-t border-[#1A1A1A] pt-5">
                <p className="mb-2 font-manrope text-sm text-[#525252]">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-manrope text-xl font-bold">{f.name}</h3>
                <p className="mb-3 font-manrope text-sm font-semibold text-brand-action">{f.detail}</p>
                <p className="font-manrope leading-relaxed text-[#404040]">{f.text}</p>
                {f.alternative && (
                  <div className="mt-6 border-t border-[#D4D4D4] pt-5">
                    <h3 className="font-manrope text-xl font-bold">{f.alternative.name}</h3>
                    <p className="mb-3 font-manrope text-sm font-semibold text-brand-action">{f.alternative.detail}</p>
                    <p className="font-manrope leading-relaxed text-[#404040]">{f.alternative.text}</p>
                    <Link to={f.alternative.example.to} className="mt-4 inline-block rounded-sm font-manrope font-semibold text-[#1A1A1A] underline decoration-[#F4A42C] decoration-2 underline-offset-4 hover:text-brand-action focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]">
                      {f.alternative.example.label}
                    </Link>
                  </div>
                )}
              </li>
            ))}
          </ol>
          <div className="mt-12"><PrimaryCta location="services_formats" /></div>
        </Container>
      </Section>

      <Section id="faq" page={PAGE} className="border-t border-[#E5E5E5] bg-white">
        <Container className="max-w-3xl py-20">
          <Heading className="mb-8 text-3xl leading-tight sm:text-4xl">Common questions</Heading>
          <Faq items={faqs} />
        </Container>
      </Section>

      <ContactInvitation page={PAGE} />
    </PracticeLayout>
  );
};

export default Services;
