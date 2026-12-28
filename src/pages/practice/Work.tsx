import { useEffect, useState } from "react";
import { ChevronDown, ImageIcon } from "lucide-react";
import { site, services, caseStudies, type CaseStudy, type ServiceId } from "@/content/site";
import {
  PracticeLayout, Container, Section, SectionLabel, Heading, ServiceTags, ContactInvitation,
} from "@/components/practice/Layout";
import { usePageSEO } from "@/hooks/usePageSEO";
import { useIsPreviewSite } from "@/hooks/useIsPreviewSite";
import { useScrollDepth } from "@/hooks/useScrollDepth";
import { analyticsService } from "@/services/analyticsService";

const PAGE = "work";
/* Three steps behind each outcome, a nod to the three elements in LMN3. */
const details = [
  { key: "context", label: "Context" },
  { key: "challenge", label: "Challenge" },
  { key: "approach", label: "Approach" },
] as const;

const hashId = () => decodeURIComponent(window.location.hash.slice(1));

/** The case's visual. Until one is supplied, previews show where it will go. */
const Thumbnail = ({ image }: { image: CaseStudy["image"] }) => (
  <figure>
    <div className="aspect-[4/3] overflow-hidden rounded-lg border border-[#E5E5E5] bg-[#FAFAF7]">
      {image ? (
        <img src={image.src} alt={image.alt} width={960} height={720} loading="lazy" decoding="async" className="h-full w-full object-cover object-left-top" />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center font-manrope text-sm text-[#6B6B6B]">
          <ImageIcon className="h-6 w-6" aria-hidden="true" />
          Image to be added
        </div>
      )}
    </div>
    {image?.caption && <figcaption className="mt-2 font-manrope text-sm text-[#525252]">{image.caption}</figcaption>}
  </figure>
);

const CaseRow = ({ study, open, onToggle }: { study: CaseStudy; open: boolean; onToggle: () => void }) => {
  const panelId = `${study.id}-details`;
  const preview = useIsPreviewSite();
  const visual = Boolean(study.image) || preview;
  return (
    <Section id={study.id} page={PAGE} className="border-b border-[#E5E5E5]">
      <Container className="py-10 sm:py-12">
        {/* With a visual: thumbnail on the left, text on the right. Without: heading on the left, outcome on the right. */}
        <div className={visual ? "grid gap-6 md:grid-cols-12 md:grid-rows-[auto_1fr] md:gap-x-10 md:gap-y-5" : "grid gap-6 lg:grid-cols-12 lg:gap-10"}>
          {visual && <div className="w-44 md:col-span-4 md:row-span-2 md:w-auto"><Thumbnail image={study.image} /></div>}
          <header className={visual ? "md:col-span-8" : "lg:col-span-5"}>
            <p className="mb-3 font-manrope text-xs font-semibold uppercase tracking-[0.12em] text-[#525252]">
              {study.domain}
              <span className="block">{study.year}{study.duration && ` · ${study.duration}`}</span>
              {study.country && <span className="block">Client in {study.country}</span>}
            </p>
            <Heading as="h2" className="text-2xl leading-snug sm:text-[1.75rem]">{study.title}</Heading>
            {study.role && <p className="mt-3 font-manrope font-semibold text-[#1A1A1A]">{study.role}</p>}
          </header>
          <div className={visual ? "md:col-span-8" : "lg:col-span-7"}>
            <div className="brand-edge-l mb-5 pl-4">
              <p className="mb-1 font-manrope text-xs font-bold uppercase tracking-[0.12em] text-brand-action">Outcome</p>
              <p className="font-manrope text-lg leading-relaxed text-[#1A1A1A]">{study.outcome}</p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <ServiceTags ids={study.services} />
              <button
                type="button"
                onClick={onToggle}
                aria-expanded={open}
                aria-controls={panelId}
                className="inline-flex flex-shrink-0 items-center gap-2 self-start rounded-md py-1 font-manrope text-sm font-semibold text-[#1A1A1A] underline decoration-[#F4A42C] decoration-2 underline-offset-4 hover:text-brand-action focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A] sm:self-auto"
              >
                {open ? "Hide details" : "Read the full case"}
                <ChevronDown className={`h-4 w-4 transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div id={panelId} hidden={!open}>
          <ol className="mt-8 grid gap-6 border-t border-[#E5E5E5] pt-8 md:grid-cols-3">
            {details.map((d, i) => (
              <li key={d.key} className="rounded-md bg-[#FAFAF7] p-5">
                <p className="mb-2 flex items-baseline gap-2 font-manrope text-sm font-bold text-[#1A1A1A]">
                  <span className="font-editorial text-base font-medium text-brand-action">{i + 1}</span>
                  {d.label}
                </p>
                <p className="font-manrope leading-relaxed text-[#404040]">{study[d.key]}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
};

const Work = () => {
  const [filter, setFilter] = useState<ServiceId | "all">("all");
  // A case linked from Home (/work#id) starts open, so the visitor lands on the full story.
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    const onHash = () => {
      const id = hashId();
      if (!caseStudies.some((c) => c.id === id)) return;
      setFilter("all");
      setOpenIds((prev) => new Set(prev).add(id));
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useScrollDepth(PAGE);
  usePageSEO("/work");

  const shown = filter === "all" ? caseStudies : caseStudies.filter((c) => c.services.includes(filter));
  const allOpen = shown.length > 0 && shown.every((c) => openIds.has(c.id));

  const toggle = (id: string) =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        analyticsService.trackEvent("case_expand", { case_id: id, page: PAGE });
      }
      return next;
    });

  const toggleAll = () => setOpenIds(allOpen ? new Set() : new Set(shown.map((c) => c.id)));

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 font-manrope text-sm font-semibold transition-colors ${active ? "border-brand-action bg-brand-action text-white" : "border-[#D4D4D4] hover:border-brand-red hover:text-brand-action"}`;

  return (
    <PracticeLayout>
      <Container className="py-16 sm:py-24">
        <SectionLabel>Work</SectionLabel>
        <Heading as="h1" className="max-w-3xl text-4xl leading-[1.12] sm:text-5xl">Selected work</Heading>
        <p className="mt-6 max-w-2xl font-manrope text-lg leading-relaxed text-[#404040]">
          A selection of recent engagements across different domains. More details are available on request.
        </p>
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-3" role="group" aria-label="Filter by service area">
            <button type="button" className={chip(filter === "all")} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All</button>
            {services.map((s) => (
              <button key={s.id} type="button" className={chip(filter === s.id)} aria-pressed={filter === s.id} onClick={() => setFilter(s.id)}>
                {s.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={toggleAll}
            className="self-start py-1 font-manrope text-sm font-semibold text-[#525252] underline underline-offset-4 hover:text-[#1A1A1A] lg:self-auto"
          >
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>
        <p className="mt-4 font-manrope text-sm text-[#525252]" aria-live="polite">
          Showing {shown.length} of {caseStudies.length} engagements
        </p>
      </Container>

      <div className="border-t border-[#E5E5E5] bg-white">
        {shown.map((c) => (
          <CaseRow key={c.id} study={c} open={openIds.has(c.id)} onToggle={() => toggle(c.id)} />
        ))}
      </div>

      <ContactInvitation page={PAGE} />
    </PracticeLayout>
  );
};

export default Work;
