/**
 * Search and AI-answer details for every page: titles, descriptions and structured data.
 * Used in the browser (usePageSEO) and at build time (src/entry-server.tsx).
 * Only describe what visitors can also read on the page.
 */
import { about, caseStudies, faqs, healthCheck, healthFaqs, nav, services, site } from "./site";

export interface PageSeo {
  title: string;
  description: string;
  type: "website" | "profile" | "article";
  image?: string;
  /** Extra structured data for this page. */
  graph?: object[];
}

const SOCIAL_IMAGE = "/lovable-uploads/lmn3_logo_white.jpg";
const PERSON = `${site.url}/#iva-rumora`;
const PRACTICE = `${site.url}/#lmn3`;
const WEBSITE = `${site.url}/#website`;

export const pageUrl = (path: string) => `${site.url}${path}`;

const faqGraph = (path: string, items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  "@id": `${pageUrl(path)}#faq`,
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const pageSeo: Record<string, PageSeo> = {
  "/": {
    title: "Iva Rumora | Product Lead Partner, Product Management Consulting",
    description: `${site.offering} by ${site.name}, B2B SaaS specialist. ${site.positioning}`,
    type: "website",
  },
  "/services": {
    title: `Product Management Services and Advisory | ${site.name}`,
    description:
      "Product Inception & Design, Product Development Enablement and Strategic Product Advisory: problems addressed, typical deliverables, formats and pricing.",
    type: "website",
    graph: [
      ...services.map((s) => ({
        "@type": "Service",
        "@id": `${pageUrl("/services")}#${s.id}`,
        name: s.name,
        description: s.intro,
        url: `${pageUrl("/services")}#${s.id}`,
        provider: { "@id": PRACTICE },
        areaServed: "Worldwide",
      })),
      faqGraph("/services", faqs),
    ],
  },
  "/work": {
    title: `Product Case Studies: Selected Work | ${site.name}`,
    description:
      "Product case studies from aviation, PropTech, banking, music streaming, education and AI developer tools: context, challenge, approach and outcome for each.",
    type: "website",
    graph: [
      {
        "@type": "ItemList",
        "@id": `${pageUrl("/work")}#cases`,
        itemListElement: caseStudies.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.title,
          url: `${pageUrl("/work")}#${c.id}`,
        })),
      },
    ],
  },
  "/about": {
    title: `About ${site.name} | Independent Product Lead Partner`,
    description: `${site.name} is an independent product lead partner specialising in B2B SaaS, UX, growth and onboarding, with 10 years of experience from delivery to product leadership.`,
    type: "profile",
    image: site.portrait,
  },
  "/about/startup-health": {
    title: `Is Your Startup Healthy? SaaS Metrics Check | ${site.practice}`,
    description:
      "Free startup health check: seven SaaS metrics (MRR, NRR, LTV, CAC, churn, gross margin, payback) explained, with a calculator for your own numbers.",
    type: "article",
    graph: [faqGraph("/about/startup-health", healthFaqs)],
  },
  "/contact": {
    title: `Contact ${site.name} | Discuss a Product Project`,
    description: `Contact ${site.name}, product lead partner. Tell me about your organisation and the challenge you're working on, or book a free 30-minute call.`,
    type: "website",
  },
  "/privacy": {
    title: `Privacy notice | ${site.name}`,
    description: "How personal data is handled on this website: enquiries, cookies, analytics and your rights.",
    type: "website",
  },
};

export const socialImage = (path: string) => pageUrl(pageSeo[path].image ?? SOCIAL_IMAGE);

const breadcrumbNames: Record<string, string> = {
  ...Object.fromEntries(nav.map((n) => [n.to, n.label])),
  "/about/startup-health": "Startup health",
  "/contact": "Contact",
  "/privacy": "Privacy",
};

const breadcrumbs = (path: string) => {
  const trail = path.split("/").slice(1).map((_, i, parts) => `/${parts.slice(0, i + 1).join("/")}`);
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl(path)}#breadcrumbs`,
    itemListElement: [{ to: "/", name: "Home" }, ...trail.map((to) => ({ to, name: breadcrumbNames[to] }))].map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.name,
      item: pageUrl(b.to),
    })),
  };
};

/** One connected description per page: who (Iva), what (LMN3), the site, and the page itself. */
export const structuredData = (path: string) => {
  const page = pageSeo[path];
  const url = pageUrl(path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON,
        name: site.name,
        jobTitle: site.title,
        url: pageUrl("/about"),
        image: pageUrl(site.portrait),
        sameAs: [site.linkedin, site.writing],
        worksFor: { "@id": PRACTICE },
        knowsAbout: about.expertise,
      },
      {
        "@type": "Organization",
        "@id": PRACTICE,
        name: site.practice,
        url: pageUrl("/"),
        logo: pageUrl("/web-app-manifest-512x512.png"),
        description: `${site.offering} by ${site.name}.`,
        email: site.email,
        founder: { "@id": PERSON },
        areaServed: "Worldwide",
        knowsAbout: services.map((s) => s.name),
      },
      { "@type": "WebSite", "@id": WEBSITE, name: `${site.name} · ${site.practice}`, url: pageUrl("/"), inLanguage: "en-GB", publisher: { "@id": PRACTICE } },
      {
        "@type": path === "/about" ? "ProfilePage" : path === "/contact" ? "ContactPage" : "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        inLanguage: "en-GB",
        isPartOf: { "@id": WEBSITE },
        ...(path === "/about" ? { mainEntity: { "@id": PERSON } } : { about: { "@id": PRACTICE } }),
        ...(path === "/" ? {} : { breadcrumb: { "@id": `${url}#breadcrumbs` } }),
      },
      ...(path === "/" ? [] : [breadcrumbs(path)]),
      ...(page.graph ?? []),
    ],
  };
};

/** Plain-text summary for AI assistants, published as /llms.txt. */
export const llmsTxt = () => `# ${site.name} · ${site.practice}

> ${pageSeo["/about"].description} ${site.offering}.

## Services

${services.map((s) => `- [${s.name}](${pageUrl("/services")}#${s.id}): ${s.summary}`).join("\n")}

## Selected work

${caseStudies.map((c) => `- [${c.title}](${pageUrl("/work")}#${c.id}) (${c.domain}${c.country ? `, ${c.country}` : ""}, ${c.year}): ${c.role ? `${c.role}. ` : ""}${c.outcome}`).join("\n")}

## Common questions

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## More

- [About ${site.name}](${pageUrl("/about")})
- [Startup health check](${pageUrl(healthCheck.to)}): ${pageSeo[healthCheck.to].description}
- [Contact](${pageUrl("/contact")}): ${site.email}
- [Book a 30-minute call](${site.calendly})
- [Writing on Substack](${site.writing})
`;
