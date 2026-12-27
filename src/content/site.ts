/**
 * All website copy lives in this file.
 * Edit text here (on GitHub or in Lovable); the pages read from it.
 * Items marked TO CONFIRM are drafts that need Iva's sign-off.
 */

export const site = {
  name: "Iva Rumora",
  practice: "LMN3",
  title: "Product Partner",
  offering: "Product management services and consulting",
  // Homepage hero, top to bottom. Each headline question starts on its own line.
  headline: ["Going too fast without moving forward?", "Feeling stuck in the complexity of AI solutions?"],
  heroContext:
    "AI-driven development has accelerated delivery but created other challenges: what to do with so much newly created output? Which part of it is solutioning ‘fiction’, and which is value customers can recognise?",
  heroLead:
    "Here to sort your product challenges through a human-centric lens, with elementary principles that still hold.",
  /* The logo tagline, set lightly along the sides of the hero diagram. */
  tagline: ["emerge", "engage", "evolve"],
  // Used as the description in search results and social sharing.
  positioning:
    "Turning your complex challenges into clearly defined products and actionable strategic direction.",
  email: "iva@lmn3.digital",
  linkedin: "https://www.linkedin.com/in/irumora/",
  writing: "https://irumora.substack.com/",
  calendly: "https://calendly.com/iva-lmn3/30min",
  portrait: "/lovable-uploads/195b913c-4f2a-4d17-9a3f-b9e1751cb51c.png", // TO CONFIRM: replace with a new professional portrait
  url: "https://lmn3.digital",
  cta: { primary: "Discuss a project", secondary: "Explore my work" },
  responseTime: "usually within one working day", // TO CONFIRM
};

export const nav = [
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
];

export type ServiceId = "inception-design" | "development-enablement" | "advisory";

export interface Service {
  id: ServiceId;
  number: string;
  name: string;
  short: string;
  summary: string;
  intro: string;
  problems: string[];
  activities: string[];
  outcomes: string[];
}

export const services: Service[] = [
  {
    id: "inception-design",
    number: "1",
    name: "Product Inception & Design",
    short: "inception and design",
    summary: "From an opportunity, challenge or stakeholder need to a meaningful product or service concept and a direction for developing it.",
    intro:
      "Helping organisations translate business opportunities, complex challenges and stakeholder needs into meaningful product and service concepts, clearly defined propositions and development directions.",
    problems: [
      "An initiative has executive backing, but no shared view of what the product actually is.",
      "Several stakeholders, partners or user groups pull the scope in different directions.",
      "A technically strong capability hasn't yet become a product people would use or buy.",
      "A team is ready to build, but the riskiest assumptions haven't been addressed.",
    ],
    activities: [
      "Product discovery and problem framing",
      "Product and service conceptualisation",
      "Stakeholder and user needs analysis",
      "Service journeys and experience mapping",
      "Product vision and value proposition",
      "Functional and capability definition",
      "Requirements and development roadmaps",
    ],
    outcomes: [
      "Product concepts",
      "Service blueprints",
      "Journey maps",
      "Requirements specifications",
      "Capability maps",
      "Development roadmaps",
    ],
  },
  {
    id: "development-enablement",
    number: "2",
    name: "Product Development Enablement",
    short: "development enablement",
    summary: "From defined product concepts and requirements to a clear, feasible development approach.",
    intro:
      "Helping organisations translate defined product concepts and requirements into actionable development approaches, ensuring clarity, feasibility and a sound fit between business needs and technical implementation.",
    // TO CONFIRM: problems drafted to match the new service description
    problems: [
      "The product concept is agreed, but the requirements aren't detailed enough to build from.",
      "Business and technical stakeholders read the same requirements differently.",
      "Development scope and dependencies aren't clear enough to plan or commit to.",
      "There is no shared definition of when a feature is complete and acceptable.",
    ],
    activities: [
      "Functional decomposition and requirements elaboration",
      "Solution and feature definition",
      "Integration of business and technical requirements",
      "Development scope and dependency assessment",
      "Product feasibility and implementation assessment",
      "Validation criteria and acceptance frameworks",
      "Product development approach and recommendations",
    ],
    outcomes: [
      "Functional specifications",
      "Solution outlines",
      "Prioritised development scope",
      "Acceptance frameworks",
      "Implementation recommendations",
    ],
  },
  {
    id: "advisory",
    number: "3",
    name: "Strategic Product Advisory",
    short: "advisory",
    summary: "Independent expertise and structured guidance for complex product and service decisions.",
    intro:
      "Providing independent expertise and structured guidance to organisations navigating complex product and service decisions.",
    problems: [
      "Leadership needs an independent view before a significant product commitment.",
      "A programme's scope, requirements or roadmap need an objective assessment.",
      "There is no senior product role in-house, and hiring one isn't the right move yet.",
      "Product and programme goals have drifted apart.",
    ],
    activities: [
      "Product and service strategy reviews",
      "Independent assessment of product direction",
      "Strategic prioritisation and decision support",
      "Product and service fit assessment",
      "Product decision-making advice",
      "Identification of structural risks and dependencies",
    ],
    outcomes: [
      "Strategic assessments",
      "Recommendations",
      "Decision frameworks",
      "Advisory reports",
    ],
  },
];

export const engagementFormats = [
  {
    name: "Initial conversation",
    detail: "30–45 minutes, no charge",
    text: "We discuss the challenge and its context. You get an honest view on whether, and how, I can help.",
  },
  {
    name: "Scoped engagement",
    detail: "Fixed scope, typically several weeks", // TO CONFIRM
    text: "A defined piece of work, such as a product definition, a functional specification or an assessment, with agreed outputs and timeline.",
  },
  {
    name: "Ongoing advisory",
    detail: "Retainer or interim leadership role",
    text: "Regular senior input on a monthly retainer, or an interim leadership role within your organisation. The scope is adjusted as needs change.",
  },
];

export const audience = {
  organisations: [
    "Established companies developing new digital products or transforming existing services",
    "Innovation programmes and multi-stakeholder initiatives",
    "Technology startups and scale-ups that need senior product expertise",
    "Research and innovation organisations",
    "Public-interest and mission-driven organisations",
  ],
  roles: ["Founders and CEOs", "Programme and Innovation Directors", "Chief Digital Officers", "Transformation Directors"],
};

export type DiagramKey = "strategy" | "organisation" | "technology" | "product";

/* Homepage hero diagram: the text under it changes with the selected point. TO CONFIRM: descriptions are drafts. */
export const diagram: { label: string; intro: string; points: Record<DiagramKey, { name: string; text: string }> } = {
  label: "How product connects strategy, organisation and technology",
  intro: "Product sits where strategy, organisation and technology connect. Select a point to explore.",
  points: {
    strategy: { name: "Strategy", text: "What you want to achieve, for whom, and why it matters now." },
    organisation: { name: "Organisation", text: "How teams, roles and decisions support the work, or slow it down." },
    technology: { name: "Technology", text: "What is feasible, and where AI adds something customers value." },
    product: { name: "Product", text: "Where all three meet, and where customers recognise the value." },
  },
};

export const approach = {
  /* The middle word is set in italics. */
  heading: ["Most product problems aren't", "only", "product problems."],
  text: "I work across business strategy, product development and technology to help you get unstuck and bring your vision to market in a short time. Three principles guide how I do it in the rapidly changing era of AI.",
  // Home page tabs. TO CONFIRM: descriptions are drafts.
  principles: [
    { title: "Emerge", text: "Start with people and the problem. I look past symptoms and ready-made solutions to what is really needed, so that a clear product direction can emerge." },
    { title: "Engage", text: "Put the idea in contact with reality. I test it against user needs, business goals and technical limits, then define what is worth building first." },
    { title: "Evolve", text: "Leave room for the product to change. You get requirements, priorities and a roadmap that your team can act on now and adjust as it learns." },
  ],
  // About page, "How I work".
  qualities: [
    { title: "Independent", text: "No software to sell and no agency capacity to fill. My recommendation is the one I'd make if it were my organisation." },
    { title: "Systems-minded", text: "I look at the product, the organisation around it and the technology underneath together, because that is where problems usually connect." },
    { title: "Practical", text: "Strategy that remains a document can't be executed. Every engagement ends with something a team can act on: a roadmap, delivery framework or development plan." },
  ],
};

export interface CaseStudy {
  id: string;
  title: string;
  domain: string;
  year: number;
  duration?: string;
  services: ServiceId[];
  context: string;
  challenge: string;
  approach: string;
  outcome: string;
  featured?: boolean;
}

/* Anonymised by default. TO CONFIRM: which clients may be named. */
export const caseStudies: CaseStudy[] = [
  {
    id: "nren-think-do-tank",
    title: "Shaping a think-do tank for the digital transformation of education",
    domain: "National research and education network",
    year: 2026,
    duration: "3 months",
    services: ["development-enablement", "inception-design"],
    context: "A national research and education network (NREN) set out to create a think-do tank as part of the digital transformation of education.",
    challenge: "The think-do tank had to be productised as a service within the organisation's existing boundaries, rather than set up as a separate entity.",
    approach: "Developed a framework for community activation underlying existing services and tailored around the organisation's education and research pillars. Defined messaging, workflows and service designs for an early kick-off.",
    outcome: "A four-year operational and strategic trajectory, with key services, messaging and digital tools ready for the launch phase.",
    featured: true,
  },
  {
    id: "aviation-operations",
    title: "Preparing an airline disruption-management module for its first airline pilot",
    domain: "Aviation operations software",
    year: 2026,
    duration: "3 months",
    services: ["inception-design", "advisory"],
    context: "A B2B software company building a platform for airline irregular-operations (IROPS) management was extending its product for an airline pilot.",
    challenge: "Technical and domain assumptions hadn't been tested with airline stakeholders, and operations teams needed workflows that held up under real disruption.",
    approach: "Ran a pilot-readiness assessment with industry stakeholders, refined the core business logic, improved the operations-team user experience and prototyped an AI co-pilot to support agents during disruption events.",
    outcome: "Pilot readiness validated, business logic refined, and the AI co-pilot concept prototyped for the next phase.",
    featured: true,
  },
  {
    id: "music-streaming-contest",
    title: "Retrofitting a music streaming platform to a contest format",
    domain: "Music streaming",
    year: 2026,
    duration: "1 month",
    services: ["inception-design"],
    context: "A solo founder had built a music streaming platform with a strong focus on technical execution and less on its value proposition.",
    challenge: "The platform was generic. It needed a differentiator that would give people a reason to choose it.",
    approach: "Retrofitted the existing platform to a popular contest format, expanding the user interface (UI) design and adding AI capabilities and a social platform layer.",
    outcome: "A differentiated proposition built around the contest format, supported by an expanded UI, AI capabilities and a social layer.",
  },
  {
    id: "proptech-regulation",
    title: "Re-framing a community platform around upcoming EU regulation",
    domain: "PropTech, residential community and facility management",
    year: 2025,
    duration: "5 months",
    services: ["inception-design", "advisory"],
    context: "A bootstrapped Central and Eastern European platform for multi-owner residential communities had unclear direction, onboarding friction and stalled momentum.",
    challenge: "The product served several roles (owners, residents, managers) without a clear core, and growth options were unclear.",
    approach: "Provided part-time product leadership: stabilised the product core, redefined community types and roles, and improved onboarding. A short discovery-to-strategy sprint then examined upcoming EU regulatory mandates as a route to growth.",
    outcome: "A growth path built on a compliance-driven module, connecting the existing community product to a scalable B2B opportunity.",
    featured: true,
  },
  {
    id: "delivery-model",
    title: "Restoring delivery flow in a remote engineering team",
    domain: "B2B travel technology",
    year: 2025,
    duration: "1 month",
    services: ["development-enablement"],
    context: "A remote development team was absorbed in legacy refactoring, with no agreed processes and asynchronous bottlenecks slowing every release.",
    challenge: "Restore a working delivery rhythm without pausing development.",
    approach: "Restructured the backlog, focused the first sprint on stabilising fixes, and in the second sprint resolved a contributor bottleneck that was causing conflicts. Agreed clearer working guidelines with the team.",
    outcome: "A functional delivery flow re-established within two sprints, with the main bottleneck cleared.",
  },
  {
    id: "platform-positioning",
    title: "Defining what a content platform is, and who it is for",
    domain: "B2B content-management infrastructure",
    year: 2024,
    duration: "2 months",
    services: ["inception-design"],
    context: "An agency's in-house team was building a backend-as-a-service product for content-management use cases.",
    challenge: "The team lacked a shared definition of the product, its users and its scope.",
    approach: "Developed the product vision, mission and value proposition with the team, researched the competitive landscape and refined scope against the chosen positioning.",
    outcome: "A shared product definition and pitch used both internally and in external conversations.",
  },
  {
    id: "founder-advisory",
    title: "Advising a founder through an unstable beta",
    domain: "AI developer tools",
    year: 2024,
    duration: "3 months",
    services: ["advisory"],
    context: "A solo founder had an unstable beta and unclear direction, while the AI developer-tool market was changing quickly.",
    challenge: "Decide what to fix, what to drop and where the product's edge lay.",
    approach: "Light-touch advisory through hourly sessions spread over the three months, covering priorities, user experience and value delivery.",
    outcome: "The product moved from beta to a functional state, with a clearer direction for its next phase.",
  },
];

export const about = {
  // Shown only in the closing section of the About page.
  collaborators:
    "Are you a contractor working in product, such as marketing or design? I'm always glad to hear from potential collaborators.",
  intro:
    "I'm Iva Rumora, an independent product partner. I bring 10 years of experience across diverse product-centred roles, from delivery to go-to-market (GTM).",
  // Shown as three tabs on the About page; labels are short summaries of each paragraph.
  paragraphs: [
    {
      label: "Where my work sits",
      text: [
        "My work sits at the intersection of business strategy, product development, organisational structures and technology.",
        "This is often where complex initiatives become ‘stuck’, struggling to move forward: product direction, organisational structures and decision-making need to develop together for progress to happen.",
        "What connects them can differ: from a clearly defined direction to frameworks tying decoupled elements together.",
      ],
    },
    {
      label: "How I approach it",
      text: [
        "I approach these situations analytically: understanding the system before proposing changes to it, testing assumptions with the people closest to the problem, and writing recommendations down so they can be examined and acted on.",
      ],
    },
    {
      label: "Working with me",
      text: [
        "I've worked independently through LMN3, my practice, since 2024, in short-term and mid-term contracts spanning from advisory to embedded positions.",
        "I see the relationship as a professional partnership: working alongside your team as an independent counterpart, contributing expertise and perspective, and sharing responsibility for moving the work forward.",
        "When a project needs additional specialist skills, I bring in people I trust, but you always work directly with me.",
      ],
    },
  ],
  expertise: [
    "Product strategy and definition",
    "Product discovery and validation",
    "Requirements and solution definition",
    "Stakeholder insight and synthesis",
    "Product roadmapping and prioritisation",
    "AI product development and evaluation",
  ],
  credentials: [
    "Speaker at Product World Europe and Ladies of New Business: Product edition",
    "Passion project: Kindline, an urban animal rescue app",
    "Writes on product practice on Substack",
  ],
};

/* Links the About page to the startup health check. Adapted from the previous homepage. */
export const healthCheck = {
  to: "/about/startup-health",
  label: "Free Diagnostic",
  heading: "Is your startup an athlete — or running on vanity metrics?",
  text: "You know your monthly revenue. But do you know how well you keep customers, what each one costs to win, and what they're worth over time? Check your vital signs with an interactive fitness readout.",
  cta: "Take the Test",
};

export const faqs = [
  {
    q: "How are engagements priced?",
    a: "Engagements typically range from €2,500 to €8,000, depending on scope and complexity. After an initial conversation I send a quote: a fixed fee for defined work, or a monthly fee for ongoing advisory.",
  },
  {
    q: "We already have a product team or a delivery partner. Does this still help?",
    a: "Yes. That is the most common situation. I work alongside existing teams and suppliers rather than replacing them. My proposal usually defines my role and the key interactions over the course of the project, so that responsibilities are clear and overlap with your existing team members is minimal.",
  },
  {
    q: "Do you work in a particular industry?",
    a: "No. I've worked in fields as different as aviation, property technology, and education and research. What these projects share is the kind of question: one with many moving parts, where several people need to find a shared way forward.",
  },
  {
    q: "Remote or on site?",
    a: "Remote, with on-site visits when the work calls for it. For long-term engagements (6+ months), we can move to a hybrid set-up.",
  },
];

export const enquiryAreas = [
  { value: "inception-design", label: "Product Inception & Design" },
  { value: "development-enablement", label: "Product Development Enablement" },
  { value: "advisory", label: "Strategic Product Advisory" },
  { value: "not-sure", label: "Not sure yet" },
];
