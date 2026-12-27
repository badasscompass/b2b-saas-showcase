import { Mail, Linkedin, Calendar } from "lucide-react";
import { site } from "@/content/site";
import { PracticeLayout, Container, SectionLabel, Heading } from "@/components/practice/Layout";
import { EnquiryForm } from "@/components/practice/EnquiryForm";
import { useSEO } from "@/hooks/useSEO";
import { analyticsService } from "@/services/analyticsService";

const ContactPage = () => {
  useSEO({
    title: `Discuss a project | ${site.name}`,
    description: `Contact ${site.name}, product partner for product management services and consulting. Tell me about your organisation and the challenge you're working on.`,
    keywords: ["contact", "product partner", "Iva Rumora", "LMN3"],
    canonicalUrl: `${site.url}/contact`,
    openGraph: { type: "website", url: `${site.url}/contact` },
  });

  const direct = "flex items-center gap-3 font-manrope text-[#111827] hover:text-brand-action";

  return (
    <PracticeLayout>
      <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionLabel>Contact</SectionLabel>
          <Heading as="h1" className="text-4xl leading-[1.12] sm:text-5xl">Discuss a project</Heading>
          <p className="mt-6 font-manrope text-lg leading-relaxed text-[#374151]">
            Tell me about your organisation and the challenge you're working on. A few sentences is enough. I reply personally, {site.responseTime}.
          </p>
          <ul className="mt-10 space-y-5 border-t border-[#E5E7EB] pt-8">
            <li>
              <a className={direct} href={`mailto:${site.email}`} onClick={() => analyticsService.trackEvent("email_click", { category: "conversion", location: "contact" })}>
                <Mail className="h-5 w-5" aria-hidden="true" /> {site.email}
              </a>
            </li>
            <li>
              <a className={direct} href={site.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5" aria-hidden="true" /> LinkedIn
              </a>
            </li>
            <li>
              <a
                className={direct}
                href={site.calendly}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => analyticsService.trackEvent("calendly_click", { category: "conversion", label: "Book a call", location: "contact" })}
              >
                <Calendar className="h-5 w-5" aria-hidden="true" /> Prefer to book a call directly?
              </a>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-7">
          <EnquiryForm />
        </div>
      </Container>
    </PracticeLayout>
  );
};

export default ContactPage;
