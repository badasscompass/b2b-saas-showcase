import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { site, nav, healthCheck, approach, type CaseStudy, services } from "@/content/site";
import { analyticsService } from "@/services/analyticsService";

/* Shared building blocks for the site (Home, Services, Work, About, Contact). */

export const ink = "text-[#1A1A1A]";
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A1A1A]";

const trackCta = (label: string, location: string) =>
  analyticsService.trackEvent("cta_click", { category: "conversion", label, location });

const OUTLINED = "border border-brand-red text-brand-action hover:border-brand-action hover:bg-brand-action hover:text-white";

export const PrimaryCta = ({ location, className = "" }: { location: string; className?: string }) => (
  <Link
    to="/contact"
    onClick={() => trackCta(site.cta.primary, location)}
    className={`inline-flex items-center justify-center gap-2 rounded-md bg-brand-action px-6 py-3.5 font-manrope font-semibold text-white transition-colors hover:bg-brand-action-hover ${focus} ${className}`}
  >
    {site.cta.primary} <ArrowRight className="h-4 w-4" aria-hidden="true" />
  </Link>
);

export const SecondaryCta = ({ location, className = "" }: { location: string; className?: string }) => (
  <Link
    to="/work"
    onClick={() => trackCta(site.cta.secondary, location)}
    className={`inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 font-manrope font-semibold transition-colors ${OUTLINED} ${focus} ${className}`}
  >
    {site.cta.secondary}
  </Link>
);

/** Opens the Calendly booking page. On the tinted closing section it needs a white fill to keep the red text readable. */
export const BookCallCta = ({ location, compact = false, onTint = false }: { location: string; compact?: boolean; onTint?: boolean }) => (
  <a
    href={site.calendly}
    target="_blank"
    rel="noopener noreferrer"
    onClick={() => analyticsService.trackEvent("calendly_click", { category: "conversion", label: site.cta.call, location })}
    className={`inline-flex items-center justify-center rounded-md ${onTint ? "bg-white" : ""} ${compact ? "px-4 py-2 text-sm" : "px-6 py-3.5"} font-manrope font-semibold transition-colors ${OUTLINED} ${focus}`}
  >
    {site.cta.call}
  </a>
);

/** Small numbered label above a section heading, e.g. "01 — Services". */
export const SectionLabel = ({ number, children }: { number?: string; children: ReactNode }) => (
  <p className="mb-4 flex items-center gap-3 font-manrope text-xs font-semibold uppercase tracking-[0.14em] text-[#525252]">
    {number && <span className="text-brand-action">{number}</span>}
    <span className="h-[2px] w-8 brand-gradient-bg" aria-hidden="true" />
    {children}
  </p>
);

export const Heading = ({ as: Tag = "h2", children, className = "" }: { as?: "h1" | "h2" | "h3"; children: ReactNode; className?: string }) => (
  <Tag className={`font-editorial font-medium tracking-tight text-[#1A1A1A] text-balance ${className}`}>{children}</Tag>
);

/** Shared by Home and About: the approach heading with its middle word emphasised. */
export const ApproachHeading = () => {
  const [before, emphasis, after] = approach.heading;
  return <>{before} <em>{emphasis}</em> {after}</>;
};

/** Fires a GA4 `section_view` event the first time a section scrolls into view. */
export const Section = ({ id, page, className = "", children }: { id: string; page: string; className?: string; children: ReactNode }) => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          analyticsService.trackEvent("section_view", { section: id, page });
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [id, page]);
  return (
    <section id={id} ref={ref} className={`scroll-mt-24 ${className}`}>
      {children}
    </section>
  );
};

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
);

const serviceName = (id: string) => services.find((s) => s.id === id)?.name ?? id;

export const ServiceTags = ({ ids }: { ids: string[] }) => (
  <ul className="flex flex-wrap gap-2" aria-label="Service areas">
    {ids.map((id) => (
      <li key={id} className="rounded-full border border-[#E5E5E5] px-3 py-1 font-manrope text-xs text-[#525252]">
        {serviceName(id)}
      </li>
    ))}
  </ul>
);

/** Compact case-study summary used on Home. */
export const CaseStudySummary = ({ study }: { study: CaseStudy }) => (
  <article className="flex flex-col border-t border-[#1A1A1A] pt-6">
    <p className="mb-3 font-manrope text-xs font-semibold uppercase tracking-[0.12em] text-[#525252]">{study.domain}</p>
    <Heading as="h3" className="mb-4 text-2xl leading-snug">{study.title}</Heading>
    {study.role && <p className="mb-3 font-manrope font-semibold leading-snug text-[#1A1A1A]">{study.role}</p>}
    <p className="mb-6 flex-1 font-manrope leading-relaxed text-[#404040]">{study.outcome}</p>
    <Link to={`/work#${study.id}`} className={`inline-flex items-center gap-2 font-manrope font-semibold text-[#1A1A1A] underline decoration-[#F4A42C] decoration-2 underline-offset-4 hover:text-brand-action ${focus}`}>
      Read the case <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  </article>
);

const Header = () => {
  const [open, setOpen] = useState(false);
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `font-manrope text-[0.95rem] transition-colors hover:text-[#1A1A1A] ${focus} ${isActive ? "text-[#1A1A1A] underline decoration-[#F4A42C] decoration-2 underline-offset-8" : "text-[#525252]"}`;
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#E5E5E5] bg-[#FAFAF7]/95 backdrop-blur-sm">
      <Container className="flex h-[72px] items-center justify-between">
        <Link to="/" className={`flex items-center gap-3 ${focus}`} aria-label={`${site.name}, ${site.practice}: home`}>
          {/* The file has 27px of empty space on each side; the negative margins line the mark up with the page. */}
          <img
            src="/lovable-uploads/logo-wordmark-448.webp"
            srcSet="/lovable-uploads/logo-wordmark-448.webp 448w, /lovable-uploads/logo-wordmark-896.webp 896w"
            sizes="116px"
            alt=""
            width={116}
            height={44}
            decoding="async"
            className="-ml-[27px] -mr-4 h-11 w-auto max-w-none"
          />
          <span className="h-8 w-px bg-[#E5E5E5]" aria-hidden="true" />
          <span className="leading-tight">
            <span className="block font-manrope text-[1.05rem] font-bold text-[#1A1A1A]">{site.name}</span>
            <span className="hidden font-manrope text-xs text-[#525252] sm:block">{site.headerTitle}</span>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className={linkClass}>{n.label}</NavLink>
          ))}
          <a href={site.writing} target="_blank" rel="noopener noreferrer" className={`font-manrope text-[0.95rem] text-[#525252] hover:text-[#1A1A1A] ${focus}`}>Substack</a>
          <BookCallCta location="header" compact />
        </nav>
        <button
          className={`rounded p-2 text-[#1A1A1A] md:hidden ${focus}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-[#E5E5E5] bg-[#FAFAF7] md:hidden">
          <Container className="flex flex-col gap-5 py-6">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} className={linkClass} onClick={() => setOpen(false)}>{n.label}</NavLink>
            ))}
            <a href={site.writing} target="_blank" rel="noopener noreferrer" className="font-manrope text-[#525252]">Substack</a>
            <BookCallCta location="mobile_menu" />
          </Container>
        </nav>
      )}
    </header>
  );
};

const Footer = () => (
  <footer className="border-t border-[#E5E5E5] bg-[#FAFAF7]">
    <Container className="grid gap-8 py-12 font-manrope text-sm text-[#525252] md:grid-cols-3">
      <div>
        <p className="font-bold text-[#1A1A1A]">{site.name}</p>
        <p>{site.title}</p>
        <p className="mt-2">{site.practice} - {site.offering}</p>
      </div>
      <ul className="[&_a]:inline-block [&_a]:py-1">
        <li><a className="hover:text-[#1A1A1A]" href={`mailto:${site.email}`}>{site.email}</a></li>
        <li><a className="hover:text-[#1A1A1A]" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a className="hover:text-[#1A1A1A]" href={site.writing} target="_blank" rel="noopener noreferrer">Writing on Substack</a></li>
      </ul>
      <ul className="[&_a]:inline-block [&_a]:py-1">
        {nav.map((n) => (
          <li key={n.to}><Link className="hover:text-[#1A1A1A]" to={n.to}>{n.label}</Link></li>
        ))}
        <li><Link className="hover:text-[#1A1A1A]" to={healthCheck.to}>Startup health check</Link></li>
        <li><Link className="hover:text-[#1A1A1A]" to="/contact">Contact</Link></li>
        <li><Link className="hover:text-[#1A1A1A]" to="/privacy">Privacy</Link></li>
      </ul>
    </Container>
    <Container className="pb-10 font-manrope text-xs text-[#525252]">© {new Date().getFullYear()} {site.practice} · {site.name}</Container>
  </footer>
);

export const PracticeLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-[#FAFAF7] font-manrope text-[#1A1A1A] antialiased">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:shadow">
      Skip to content
    </a>
    <Header />
    <main id="main" className="pt-[72px]">{children}</main>
    <Footer />
  </div>
);

/** Closing invitation used at the end of most pages. */
export const ContactInvitation = ({ page, inviteCollaborators = false }: { page: string; inviteCollaborators?: boolean }) => (
  <Section id="contact-invitation" page={page} className="relative bg-gradient-to-r from-brand-red/10 to-brand-orange/15">
    <div className="brand-gradient-bg absolute inset-x-0 top-0 h-[3px]" aria-hidden="true" />
    <Container className="grid gap-8 py-20 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <h2 className="font-editorial text-3xl font-medium leading-tight sm:text-4xl text-balance">
          Working on a complex product or service challenge?
        </h2>
        <p className="mt-4 max-w-2xl font-manrope leading-relaxed text-[#404040]">
          Tell me a little about it. I reply personally, {site.responseTime}.
        </p>
        {inviteCollaborators && <p className="mt-4 max-w-2xl font-manrope text-sm leading-relaxed text-[#404040]">
          Are you a contractor in product, marketing, design or a related field? I'm always open to{" "}
          <Link to="/contact?area=collaboration" onClick={() => trackCta("Collaborate", `${page}_invitation`)} className={`font-semibold text-[#1A1A1A] underline decoration-[#F4A42C] decoration-2 underline-offset-4 ${focus}`}>collaborating on projects</Link>.
        </p>}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
        <PrimaryCta location={`${page}_invitation`} />
        <BookCallCta location={`${page}_invitation`} onTint />
      </div>
    </Container>
  </Section>
);
