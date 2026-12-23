import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Check, X, Menu, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PageFooter } from "@/components/PageFooter";
import { DecisionCallForm } from "@/components/consultant/DecisionCallForm";
import { useSEO } from "@/hooks/useSEO";
import { useScrollDepth } from "@/hooks/useScrollDepth";
import { analyticsService } from "@/services/analyticsService";

/* ---------------------------------------------------------------
 * Consultant-led homepage draft. See docs/CONSULTANT_REDESIGN_PLAN.md.
 * Values marked TO CONFIRM are placeholders that need Iva's sign-off.
 * ------------------------------------------------------------- */

const CALENDLY_URL = "https://calendly.com/iva-lmn3/30min";
const LINKEDIN_URL = "https://www.linkedin.com/in/irumora/";
const PORTRAIT = "/lovable-uploads/195b913c-4f2a-4d17-9a3f-b9e1751cb51c.png";
const SPRINT_NAME = "Product Decision Sprint"; // TO CONFIRM
const SPRINT_LENGTH = "about 4 weeks"; // TO CONFIRM

const signals = [
  "You're turning an existing service into a digital product — and every stakeholder has a different idea of what “version one” is.",
  "The roadmap has become a list of requests from leadership, partners and regulators, not a strategy.",
  "A promising initiative needs evidence before you commit budget, people and reputation to it.",
  "You have a capable delivery team, but nobody owns the question “should we build this at all?”",
  "Compliance, safety or public accountability means a wrong bet is expensive to undo.",
  "AI is on the agenda, and you need to know what it should actually do for your users.",
];

const steps = [
  {
    label: "Step 1",
    title: "Decision call",
    meta: "30 minutes · free",
    text: "We talk through the decision in front of you. You leave with a clearer framing of the problem — and an honest view on whether I'm the right person to help.",
  },
  {
    label: "Step 2 · the core engagement",
    title: SPRINT_NAME,
    meta: `Fixed scope · ${SPRINT_LENGTH}`,
    text: "I work alongside your team to diagnose the real problem, test the assumptions that carry the most risk with users and stakeholders, and land on a recommended decision you can defend to your board.",
    highlight: true,
  },
  {
    label: "Step 3 · optional",
    title: "Ongoing product advisory",
    meta: "Part-time, month to month",
    text: "Senior product support while your team delivers: keeping priorities honest, decisions documented and discovery running alongside delivery.",
  },
];

const deliverables = [
  { title: "Decision brief", text: "The problem, the options, the evidence and a clear recommendation — written for leadership." },
  { title: "Evidence map", text: "Which assumptions were tested, with whom, and what we learned. No more opinions dressed up as facts." },
  { title: "Prioritised bets", text: "The few things worth building next, and the things to stop doing." },
  { title: "Next-quarter plan", text: "A practical plan your in-house or agency team can pick up the next morning." },
];

const cases = [
  {
    sector: "Aviation operations · regulated, safety-critical",
    title: "Readiness for an airline disruption-management pilot",
    text: "Validated technical and domain assumptions with airline stakeholders, refined the core business logic and prototyped an AI co-pilot for operations agents.",
    result: "Pilot readiness validated in a 3-month engagement.",
  },
  {
    sector: "PropTech · EU regulatory change",
    title: "From stalled platform to a compliance-driven B2B opportunity",
    text: "Stabilised the product core and onboarding, then ran a rapid discovery-to-strategy sprint that reframed growth around upcoming EU regulatory mandates.",
    result: "A clear, scalable direction built on the existing community product.",
  },
  {
    sector: "B2B content platforms",
    title: "Defining what the product actually is — and who it's for",
    text: "Co-created vision, value proposition and scope with an in-house team over 12 weeks (~45 hours), grounded in competitive research.",
    result: "One shared story for internal alignment and external pitching.",
  },
];

const goodFit = [
  "An established organisation of roughly 15–200 people",
  "Working in a complex or regulated domain",
  "Building a new digital product or transforming an existing service",
  "Facing a decision that's expensive to get wrong",
];
const notFit = [
  "You need extra hands to run sprints or write tickets",
  "The decision has already been made and needs a stamp",
  "You're looking for the cheapest hourly rate",
];

const faqs = [
  {
    q: "How is the work priced?",
    a: "The sprint is a fixed fee, quoted after the decision call once we know the scope. Ongoing advisory is a monthly retainer. No surprise invoices.", // TO CONFIRM
  },
  {
    q: "How much of my team's time does it need?",
    a: "Usually one product or service owner for a few hours a week, plus short sessions with the stakeholders and users we need to hear from.",
  },
  {
    q: "We already have a product team or an agency. Does this still help?",
    a: "Yes — that's the most common set-up. I don't replace your team; I help them make the call on what to build, then hand over everything they need.",
  },
  {
    q: "Do you work with regulated or public-interest organisations?",
    a: "Yes. Much of my recent work is in aviation operations and regulation-driven markets, where stakeholder alignment and evidence matter as much as the product itself.",
  },
  {
    q: "Remote or on-site?",
    a: "Mostly remote, with on-site workshops where they make a real difference.",
  },
];

/* Fires a GA4 event the first time a section scrolls into view. */
const TrackedSection = ({ id, className, children }: { id: string; className?: string; children: ReactNode }) => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          analyticsService.trackEvent("section_view", { section: id, page: "consultant_home" });
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [id]);
  return (
    <section id={id} ref={ref} className={`scroll-mt-20 ${className ?? ""}`}>
      {children}
    </section>
  );
};

const BookCallButton = ({ location, className = "" }: { location: string; className?: string }) => (
  <Button
    asChild
    className={`bg-gradient-to-r from-[#EA3E3A] to-[#F4A42C] text-white hover:opacity-90 font-manrope font-semibold h-auto shadow-lg shadow-[#EA3E3A]/20 ${className}`}
  >
    <a
      href={CALENDLY_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => analyticsService.trackEvent("calendly_click", { category: "conversion", label: "Book a decision call", location })}
    >
      <Calendar className="mr-2 h-4 w-4" /> Book a 30-min decision call
    </a>
  </Button>
);

const navLinks = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 font-manrope leading-tight" aria-label="Iva Rumora, LMN3 – home">
          <img src="/lovable-uploads/logo-mark-128.webp" alt="" width={32} height={32} decoding="async" className="w-8 h-8" />
          <span>
            <span className="block text-lg font-extrabold text-gray-900">Iva Rumora</span>
            <span className="block text-xs text-gray-500">
              <span className="font-bold text-[#EA3E3A]">LMN3</span> · Product decisions & discovery
            </span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-7 font-manrope text-gray-700">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#EA3E3A] transition-colors">{l.label}</a>
          ))}
          <a href="https://irumora.substack.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#EA3E3A] transition-colors">Writing</a>
          <a href="#contact" className="px-4 py-2 rounded-md bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-colors">Talk to me</a>
        </nav>
        <button className="md:hidden p-2 text-gray-700" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-gray-100 bg-white px-4 py-4 flex flex-col gap-4 font-manrope text-gray-800">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="https://irumora.substack.com/" target="_blank" rel="noopener noreferrer">Writing</a>
          <a href="#contact" onClick={() => setOpen(false)} className="font-semibold text-[#EA3E3A]">Talk to me</a>
        </nav>
      )}
    </header>
  );
};

const ConsultantHome = () => {
  useScrollDepth("consultant_home");
  useSEO({
    title: "Iva Rumora | Product Decisions & Discovery for Complex, Regulated Domains",
    description:
      "Iva Rumora helps established, mission-driven organisations decide what digital product to build — and why — before committing budget. Product decision sprints and senior product advisory.",
    keywords: ["Iva Rumora", "product discovery", "product strategy consultant", "product decisions", "digital service transformation", "regulated industries", "LMN3"],
    canonicalUrl: "https://lmn3.digital",
    openGraph: { type: "website", url: "https://lmn3.digital", image: "https://lmn3.digital/lovable-uploads/lmn3_logo_white.jpg" },
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Iva Rumora",
      jobTitle: "Product Strategy & Discovery Consultant",
      url: "https://lmn3.digital",
      sameAs: [LINKEDIN_URL, "https://irumora.substack.com/"],
      worksFor: { "@type": "Organization", name: "LMN3", url: "https://lmn3.digital" },
    },
  });

  return (
    <div id="top" className="font-manrope text-gray-900 overflow-x-clip">
      <Header />
      <main className="pt-16">
        {/* Hero */}
        <section className="bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4 py-10 sm:py-16 lg:py-24 max-w-6xl grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
              <p className="text-xs font-bold uppercase tracking-wider text-[#EA3E3A]">
                Product strategy & discovery for complex, regulated domains
              </p>
              <h1 className="text-[2.1rem] leading-[1.12] sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-balance">
                Make the product decision you can defend — <span className="bg-gradient-to-r from-[#EA3E3A] to-[#F4A42C] bg-clip-text text-transparent">before you commit the budget.</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0 text-pretty">
                I'm Iva Rumora. I help mission-driven organisations and innovation teams work out what to build, for whom and why — when they're creating a digital product or transforming an existing service.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <BookCallButton location="hero" className="text-base sm:text-lg px-7 py-4" />
                <Button asChild variant="ghost" className="text-gray-700 font-semibold text-base sm:text-lg h-auto py-4">
                  <a href="#how-it-works">See how it works <ArrowRight className="ml-2 h-4 w-4" /></a>
                </Button>
              </div>
              <p className="text-sm text-gray-500">9+ years in product leadership · aviation operations, PropTech and B2B platforms</p>
            </div>
            <div className="lg:col-span-5 flex justify-center order-first lg:order-none">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#EA3E3A] to-[#F4A42C] blur-[70px] opacity-20 rounded-full" />
                <img
                  src={PORTRAIT}
                  alt="Iva Rumora, product strategy and discovery consultant"
                  width={360}
                  height={360}
                  className="relative w-36 h-36 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full object-cover border-8 border-white shadow-2xl"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Problem signals */}
        <TrackedSection id="signals" className="py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-balance">Does this sound familiar?</h2>
            <p className="text-lg text-gray-600 mb-10 max-w-3xl">When a product is stuck, the problem is rarely a lack of ideas or delivery capacity. It's an unmade decision.</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {signals.map((s) => (
                <div key={s} className="flex gap-3 rounded-xl bg-gray-50 border border-gray-100 p-5">
                  <span className="mt-2 h-2 w-2 rounded-full bg-gradient-to-r from-[#EA3E3A] to-[#F4A42C] flex-shrink-0" />
                  <p className="text-gray-700 leading-relaxed">{s}</p>
                </div>
              ))}
            </div>
          </div>
        </TrackedSection>

        {/* The solution */}
        <TrackedSection id="how-it-works" className="py-16 lg:py-24 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F4A42C] mb-3">How it works</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-balance">One clear path from uncertainty to a decision</h2>
            <p className="text-lg text-gray-600 mb-10 max-w-3xl">Start small. Most clients begin with a call and a single sprint — and only continue if it's useful.</p>
            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((s) => (
                <div
                  key={s.title}
                  className={`rounded-2xl p-7 bg-white border ${s.highlight ? "border-[#EA3E3A] shadow-xl md:-translate-y-2" : "border-gray-100 shadow-sm"}`}
                >
                  <p className={`text-xs font-bold uppercase tracking-wider mb-3 ${s.highlight ? "text-[#EA3E3A]" : "text-gray-400"}`}>{s.label}</p>
                  <h3 className="text-2xl font-bold mb-1">{s.title}</h3>
                  <p className="text-sm font-semibold text-[#F4A42C] mb-4">{s.meta}</p>
                  <p className="text-gray-600 leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-14">
              <h3 className="text-xl font-bold mb-6">What you walk away with from the {SPRINT_NAME}</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {deliverables.map((d) => (
                  <div key={d.title} className="rounded-xl bg-white border border-gray-100 p-5">
                    <Check className="w-5 h-5 text-[#EA3E3A] mb-3" />
                    <p className="font-bold mb-1">{d.title}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{d.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-12 text-center">
              <BookCallButton location="how_it_works" className="text-base px-7 py-4" />
            </div>
          </div>
        </TrackedSection>

        {/* Proof */}
        <TrackedSection id="work" className="py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4 max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F4A42C] mb-3">Selected work</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-balance">Decisions made in domains where mistakes are costly</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {cases.map((c) => (
                <article key={c.title} className="rounded-2xl border border-gray-100 p-7 shadow-sm flex flex-col">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-3">{c.sector}</p>
                  <h3 className="text-lg font-bold mb-3">{c.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-5 flex-1">{c.text}</p>
                  <p className="text-sm font-semibold text-gray-900 border-l-4 border-[#EA3E3A] pl-3">{c.result}</p>
                </article>
              ))}
            </div>
          </div>
        </TrackedSection>

        {/* About */}
        <TrackedSection id="about" className="py-16 lg:py-24 bg-gray-50">
          <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-12 gap-10 items-center">
            <img src={PORTRAIT} alt="" width={240} height={240} loading="lazy" className="md:col-span-4 w-48 h-48 md:w-full md:h-auto rounded-2xl object-cover mx-auto shadow-lg" />
            <div className="md:col-span-8 space-y-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#F4A42C]">About me</p>
              <h2 className="text-3xl font-bold">Not another pair of hands. A thinking partner you can trust.</h2>
              <p className="text-gray-700 leading-relaxed">
                I've spent 9+ years in product across startups, agencies and scale-ups. Today I work with a small number of organisations at a time, where my job is to ask the sharp question, gather the evidence and name it plainly when the wrong problem is being solved.
              </p>
              <p className="text-gray-700 leading-relaxed">
                LMN3 is the name of my practice. When a project needs more hands, I bring in trusted specialists — but you always work with me.
              </p>
              <p className="text-sm text-gray-500">Speaker at Product World Europe and Ladies of New Business: Product edition · Behind the ProductBoat product conference</p>
              <div className="flex flex-wrap gap-4">
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-gray-900 hover:text-[#EA3E3A]">
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a href="https://irumora.substack.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-gray-900 hover:text-[#EA3E3A]">
                  Read my writing <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </TrackedSection>

        {/* Fit */}
        <TrackedSection id="fit" className="py-16 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-gray-100 p-7">
              <h3 className="text-xl font-bold mb-5">A good fit if you are…</h3>
              <ul className="space-y-3">
                {goodFit.map((f) => (
                  <li key={f} className="flex gap-3 text-gray-700"><Check className="w-5 h-5 text-[#EA3E3A] flex-shrink-0 mt-0.5" />{f}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-gray-100 p-7 bg-gray-50">
              <h3 className="text-xl font-bold mb-5">Probably not a fit if…</h3>
              <ul className="space-y-3">
                {notFit.map((f) => (
                  <li key={f} className="flex gap-3 text-gray-600"><X className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </TrackedSection>

        {/* FAQ */}
        <TrackedSection id="faq" className="py-16 lg:py-20 bg-white">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl font-bold mb-8">Questions people usually ask</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left font-semibold text-base">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed text-base">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </TrackedSection>

        {/* Contact */}
        <TrackedSection id="contact" className="py-16 lg:py-24 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
          <div className="container mx-auto px-4 max-w-5xl grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold text-balance">Tell me about the decision you're facing</h2>
              <p className="text-gray-300 leading-relaxed">
                A couple of sentences is enough. I'll reply personally within 24 hours, with a few questions or times for a call.
              </p>
              <p className="text-gray-300">Prefer to pick a time yourself?</p>
              <BookCallButton location="contact_section" className="px-6 py-3" />
              <p className="text-sm text-gray-400">
                Or email <a href="mailto:iva@lmn3.digital" className="underline hover:text-white">iva@lmn3.digital</a>
              </p>
            </div>
            <div className="lg:col-span-7 text-gray-900">
              <DecisionCallForm />
            </div>
          </div>
        </TrackedSection>

        <div className="bg-white py-6 text-center text-sm text-gray-500">
          Looking for the previous site? <Link to="/classic" className="underline hover:text-[#EA3E3A]">See the full service catalogue</Link>
        </div>
        <PageFooter tagline="Product decisions you can defend." />
      </main>
    </div>
  );
};

export default ConsultantHome;
