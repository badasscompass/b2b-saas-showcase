/**
 * All website copy lives in this file.
 * Edit text here (on GitHub or in Lovable); the pages read from it.
 * Items marked TO CONFIRM are drafts that need Iva's sign-off.
 */

export const site = {
  name: "Iva Rumora",
  practice: "LMN3",
  title: "Product Lead Partner",
  offering: "Product management services and consulting",
  /* Small label above the homepage headline. */
  heroLabel: "Senior product leadership · B2B SaaS specialist",
  // Homepage hero, top to bottom. Each headline question starts on its own line.
  headline: ["Going too fast, but not moving forward?", "Feeling stuck in the complexity of AI solutions?"],
  heroContext:
    "AI-driven development has accelerated delivery but introduced other challenges: what to do with so much newly created output? The task remains to distil what is worth pursuing and what creates value customers can recognise.",
  heroLead:
    "Let's start by sorting your product challenges through a human-centric lens, with elementary principles that still hold.",
  /* The logo tagline, set lightly along the sides of the hero diagram. */
  tagline: ["emerge", "engage", "evolve"],
  // Used as the description in search results and social sharing.
  positioning:
    "Turning your complex challenges into clearly defined products and actionable strategic direction.",
  email: "iva@lmn3.digital",
  linkedin: "https://www.linkedin.com/in/irumora/",
  writing: "https://irumora.substack.com/",
  calendly: "https://calendly.com/iva-lmn3/30min",
  portrait: "/lovable-uploads/iva-rumora-portrait.webp", // TO CONFIRM: replace with a new professional portrait
  // The live domain redirects to www, so search engines should be given the www address.
  url: "https://www.lmn3.digital",
  cta: { primary: "Discuss a project", secondary: "Explore my work", call: "Book a call" },
  responseTime: "usually within one working day", // TO CONFIRM
};

export const nav = [
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
];

export type ServiceId = "inception-design" | "development-enablement" | "advisory";

/** A deliverable with what it looks like, and when or how often it comes. */
export interface Deliverable {
  name: string;
  /** Sets the icon. */
  kind: "document" | "visual" | "prototype" | "session";
  format: string;
  timing: string;
}

export interface Service {
  id: ServiceId;
  number: string;
  name: string;
  short: string;
  summary: string;
  intro: string;
  problems: string[];
  activities: string[];
  outcomes: Deliverable[];
}

/* Shown under the deliverables of services that include prototypes. */
export const deliverablesNote =
  "I use AI tools to create diagrams and prototypes early, so ideas can be seen and tested before they are built. I check and refine each one myself.";

export const services: Service[] = [
  {
    id: "inception-design",
    number: "1",
    name: "Product Inception & Design",
    short: "inception and design",
    summary: "From an opportunity, challenge or stakeholder need to a meaningful product or service concept and a direction for developing it.",
    intro:
      "For ideas that aren't yet a clear product. I help you define who it is for, what it should do and why it matters, then make it visible through maps, diagrams and a prototype.",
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
      "UX and onboarding flows",
      "Prototyping and concept testing",
      "Functional and capability definition",
      "Requirements and development roadmaps",
    ],
    outcomes: [
      {
        name: "Product concept",
        kind: "document",
        format: "Short document and a visual summary of the problem, the people it is for, the value proposition and the scope",
        timing: "First, before detailed work",
      },
      {
        name: "Concept prototype",
        kind: "prototype",
        format: "Clickable prototype that lets users and stakeholders try the idea and respond to it",
        timing: "Early, to test the concept",
      },
      {
        name: "Journey map",
        kind: "visual",
        format: "One-page visual of the steps people take, what they need and where they get stuck",
        timing: "Alongside the concept",
      },
      {
        name: "Service blueprint",
        kind: "visual",
        format: "Diagram linking each step to the teams, systems and processes behind it",
        timing: "Once the concept is agreed",
      },
      {
        name: "Capability map",
        kind: "visual",
        format: "One-page visual overview of what the product must be able to do, grouped by priority",
        timing: "Once the concept is agreed",
      },
      {
        name: "Requirements outline",
        kind: "document",
        format: "Short list of key requirements, constraints and open questions, with user flow diagrams",
        timing: "Before development starts",
      },
      {
        name: "Development roadmap",
        kind: "visual",
        format: "Visual timeline of phases, priorities, dependencies and decision points",
        timing: "At handover to development",
      },
    ],
  },
  {
    id: "development-enablement",
    number: "2",
    name: "Product Development Enablement",
    short: "development enablement",
    summary: "From defined product concepts and requirements to a clear, feasible development approach.",
    intro:
      "For agreed concepts that aren't ready to build. I turn them into specifications, priorities and acceptance criteria that business and development teams read the same way.",
    // TO CONFIRM: problems drafted to match the new service description
    problems: [
      "The product concept is agreed, but the requirements aren't detailed enough to build from.",
      "Business and technical stakeholders read the same requirements differently.",
      "Development scope and dependencies aren't clear enough to plan or commit to.",
      "There is no shared definition of when a feature is complete and acceptable.",
    ],
    activities: [
      "Breaking features down into detailed requirements",
      "Solution and feature definition",
      "Feature prototyping",
      "Integration of business and technical requirements",
      "Development scope and dependency assessment",
      "Product feasibility and implementation assessment",
      "Validation criteria and acceptance frameworks",
      "Product development approach and recommendations",
    ],
    outcomes: [
      {
        name: "Solution outline",
        kind: "document",
        format: "Short document with diagrams of the main features, integrations and data flows",
        timing: "First, before detailed work",
      },
      {
        name: "Feature prototype",
        kind: "prototype",
        format: "Interactive prototype of the least certain features, to settle how they should work",
        timing: "Before development starts",
      },
      {
        name: "Functional specification",
        kind: "document",
        format: "Detailed description of features and rules, with flow diagrams and screen sketches developers can build from",
        timing: "Before development starts",
      },
      {
        name: "Prioritised development scope",
        kind: "visual",
        format: "Ranked list and dependency map showing what to build first and what is left out",
        timing: "Before development, updated by phase",
      },
      {
        name: "Acceptance framework",
        kind: "document",
        format: "Checklist of the conditions each feature must meet to count as complete",
        timing: "Before development, used at each release",
      },
      {
        name: "Implementation recommendations",
        kind: "document",
        format: "Short report on feasibility, risks and the approach I suggest",
        timing: "At handover to development",
      },
    ],
  },
  {
    id: "advisory",
    number: "3",
    name: "Strategic Product Advisory",
    short: "advisory",
    summary: "Independent expertise and structured guidance for complex product and service decisions.",
    intro:
      "For decisions that need an independent, senior view. I assess the options and risks, tell you what I would do, and stay available as the product evolves.",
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
      "UX, onboarding and growth reviews",
      "Product decision-making advice",
      "Identification of structural risks and dependencies",
    ],
    outcomes: [
      {
        name: "Strategic assessment",
        kind: "document",
        format: "Written report with findings, risks and options, a visual summary, and a call to go through it",
        timing: "Once, before a major decision",
      },
      {
        name: "Recommendation memo",
        kind: "document",
        format: "One to two pages with the options, the trade-offs and what I would do",
        timing: "Per decision",
      },
      {
        name: "Decision framework",
        kind: "visual",
        format: "One-page visual of criteria and priorities your team can reuse",
        timing: "Once, updated as priorities change",
      },
      {
        name: "Advisory session",
        kind: "session",
        format: "One-hour call on current product decisions, with written notes and next steps",
        timing: "Weekly or every two weeks",
      },
      {
        name: "Advisory report",
        kind: "document",
        format: "Short summary of decisions made, open risks and priorities for the month ahead",
        timing: "Monthly, with a retainer",
      },
    ],
  },
];

interface EngagementFormat {
  name: string;
  detail: string;
  text: string;
  /** Another way to do the same kind of work, shown under it in the same column. */
  alternative?: { name: string; detail: string; text: string; example: { label: string; to: string } };
}

export const engagementFormats: EngagementFormat[] = [
  {
    name: "Initial conversation",
    detail: "30 minutes, no charge",
    text: "We discuss the challenge and its context. You get an honest view on whether, and how, I can help.",
  },
  {
    name: "Scoped engagement",
    detail: "Fixed scope, typically several weeks", // TO CONFIRM
    text: "A defined piece of work, such as a product definition, a functional specification or an assessment, with agreed outputs and timeline.",
    alternative: {
      name: "Or interim product leadership",
      detail: "Embedded in your team, for an agreed period",
      text: "I step in as your product lead while you hire, prepare for investment or go through a change. I set product direction and priorities, and prepare the handover.",
      example: { label: "See an example in PropTech", to: "/work#proptech-regulation" },
    },
  },
  {
    name: "Ongoing advisory",
    detail: "Monthly retainer",
    text: "A one-hour call weekly or every two weeks, and a short monthly report. The scope is adjusted as needs change.",
  },
];

/* "Who I work with" on the home page: three groups, each with what is not a good fit and an example from caseStudies below. */
export const audience = {
  groups: [
    {
      name: "Established organisations and product teams",
      text: "Developing new digital products or transforming existing services.",
      roles: "Chief Digital Officers and VPs of R&D or Product",
      notFit: [
        "Someone to confirm a decision that's already been made",
        "A product owner only to keep an existing backlog moving",
        "Someone to sit in for you in corporate meetings",
      ],
      example: "aviation-operations",
    },
    {
      name: "Growth startups and scaleups",
      text: "Needing senior product expertise as the product takes shape or grows.",
      roles: "Founders and CEOs",
      notFit: [
        "Extra hands for delivery, without a say in product decisions",
        "A go-between to make up for cross-team issues",
        "A pitch deck without work on the product behind it",
      ],
      example: "proptech-regulation",
    },
    {
      name: "Digital hubs, research and public-interest organisations",
      text: "Needing a product advisor for innovation, research or mission-driven programmes.",
      roles: "Programme and Innovation Directors",
      notFit: [
        "Day-to-day running of your organisation's operations",
        "Funding applications or grant reporting",
        "Large-scale institutional work from the outside",
      ],
      example: "nren-think-do-tank",
    },
  ],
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
  text: "With 10 years in product, from delivery to product leadership, I work across business strategy, product development and technology to help you get unstuck and bring your vision to market in a short time. Three principles guide how I do it in the rapidly changing era of AI.",
  // Home page tabs. TO CONFIRM: descriptions are drafts.
  principles: [
    { title: "Emerge", text: "Start with people and the problem. I look past symptoms and ready-made solutions to what is really needed, so that a clear product direction can emerge." },
    { title: "Engage", text: "Put the idea in contact with reality. I test it against user needs, business goals and technical limits, then define what is worth building first." },
    { title: "Evolve", text: "Leave room for the product to change. You get requirements, priorities and a roadmap that your team can act on now and adjust as it learns." },
  ],
  // About page, "How I work".
  qualities: [
    { title: "Independent", text: "No course or software to sell, or agency capacity to fill. My commitment and recommendations are the ones I'd be making if it were my organisation." },
    { title: "Systems-minded", text: "I look at the product, the organisation around it and the technology underneath together, because that is where problems usually connect." },
    { title: "Hands-on", text: "Strategy that remains a document can't be executed. I work alongside the team, from requirements to prototypes, and leave them with something they can act on." },
  ],
};

export interface CaseStudy {
  id: string;
  title: string;
  domain: string;
  /** A year, or several for a repeat collaboration, e.g. "2024, 2025". */
  year: number | string;
  duration?: string;
  /** Where the client is based. */
  country?: string;
  /** Shown under the title when the role itself says something, e.g. an interim leadership position. */
  role?: string;
  services: ServiceId[];
  context: string;
  challenge: string;
  approach: string;
  outcome: string;
  /**
   * Small proof-of-work visual, e.g. a screenshot with client details removed. Put the file in public/work.
   * Shown as 4:3, keeping the top left corner; at least 960 x 720 px. Without it, a faded logo is shown.
   */
  image?: { src: string; alt: string; caption?: string };
}

/* Anonymised by default. TO CONFIRM: which clients may be named. */
export const caseStudies: CaseStudy[] = [
  {
    id: "nren-think-do-tank",
    title: "Shaping a think-do tank for the digital transformation of education",
    domain: "National research and education network",
    year: 2026,
    duration: "3 months",
    country: "Croatia",
    services: ["development-enablement", "inception-design"],
    context: "A national research and education network (NREN) set out to create a think-do tank as part of the digital transformation of education.",
    challenge: "The think-do tank had to be productised as a service within the organisation's existing boundaries, rather than set up as a separate entity.",
    approach: "Developed a framework for community activation underlying existing services and tailored around the organisation's education and research pillars. Defined messaging, workflows and service designs for an early kick-off.",
    outcome: "A four-year operational and strategic trajectory, with key services, messaging and digital tools ready for the launch phase.",
    image: {
      src: "/work/think-do-tank.webp",
      alt: "Prototype page in Croatian with theme cards for teachers: one active theme on continuous support, the next on recognition of digital work, each with a guiding question and expected result.",
      caption: "Theme cards from the prototype, in Croatian",
    },
  },
  {
    id: "aviation-operations",
    title: "Preparing an airline disruption-management module for its first airline pilot",
    domain: "Aviation operations software",
    year: 2026,
    duration: "3 months",
    country: "Portugal",
    services: ["inception-design", "advisory"],
    context: "A B2B software company building a platform for airline irregular-operations (IROPS) management was extending its product for an airline pilot.",
    challenge: "Technical and domain assumptions hadn't been tested with airline stakeholders, and operations teams needed workflows that held up under real disruption.",
    approach: "Ran a pilot-readiness assessment with industry stakeholders, refined the core business logic, improved the operations-team user experience and prototyped an AI co-pilot to support agents during disruption events.",
    outcome: "Pilot readiness validated, business logic refined, and the AI co-pilot concept prototyped for the next phase.",
    image: {
      src: "/work/aviation-operations.webp",
      alt: "Dashboard for a cancelled flight: hotel budget and costs, passengers grouped by needs action, monitoring and resolved, and a booking list with statuses.",
      caption: "Operations dashboard (branding anonymised)",
    },
  },
  {
    id: "music-streaming-contest",
    title: "Retrofitting a music streaming platform to a contest format",
    domain: "Music streaming",
    year: 2026,
    duration: "1 month",
    country: "Croatia",
    services: ["inception-design"],
    context: "A solo founder had built a music streaming platform with a strong focus on technical execution and less on its value proposition.",
    challenge: "The platform was generic. It needed a differentiator that would give people a reason to choose it.",
    approach: "Retrofitted the existing platform to a popular contest format, expanding the user interface (UI) design and adding AI capabilities and a social platform layer.",
    outcome: "A differentiated proposition built around the contest format, supported by an expanded UI, AI capabilities and a social layer.",
    image: {
      src: "/work/music-streaming-contest.webp",
      alt: "Artist page of a music streaming platform: a featured single with streams, likes and comments, and buttons to like, share and play.",
      caption: "Social layer: following artists",
    },
  },
  {
    id: "proptech-regulation",
    title: "Re-framing a community platform around upcoming EU regulation",
    domain: "PropTech, residential community and facility management",
    year: 2025,
    duration: "5 months",
    country: "Slovenia",
    role: "Interim Head of Product during investment round preparation",
    services: ["inception-design", "advisory"],
    context: "A bootstrapped Central and Eastern European platform for multi-owner residential communities had unclear direction, onboarding friction and stalled momentum.",
    challenge: "The product served several roles (owners, residents, managers) without a clear core, and growth options were unclear.",
    approach: "As interim Head of Product, stabilised the product core, redefined community types and roles, and improved onboarding. A short discovery-to-strategy sprint then examined upcoming EU regulatory mandates as a route to growth.",
    outcome: "A growth path built on a compliance-driven module, connecting the existing community product to a scalable B2B opportunity.",
    image: {
      src: "/work/proptech-regulation.webp",
      alt: "Funding readiness certificate for a building renovation: eligibility criteria for energy class, smart building and CO₂ reduction, and recommended funding programmes.",
      caption: "Compliance module: funding readiness",
    },
  },
  {
    id: "delivery-model",
    title: "Restoring delivery flow in a remote engineering team",
    domain: "B2B travel technology",
    year: 2025,
    duration: "1 month",
    country: "Portugal",
    services: ["development-enablement"],
    context: "A remote development team was absorbed in legacy refactoring, with no agreed processes and asynchronous bottlenecks slowing every release.",
    challenge: "Restore a working delivery rhythm without pausing development.",
    approach: "Restructured the backlog, focused the first sprint on stabilising fixes, and in the second sprint resolved a contributor bottleneck that was causing conflicts. Agreed clearer working guidelines with the team.",
    outcome: "A functional delivery flow re-established within two sprints, with the main bottleneck cleared.",
    image: {
      src: "/work/travel-technology.webp",
      alt: "Add Hotel form from a travel technology platform, with fields for rating, contracted rate, contact details, address and port.",
      caption: "Hotel set-up form from the platform",
    },
  },
  {
    id: "platform-positioning",
    title: "Defining what a content platform is, and who it is for",
    domain: "B2B content-management infrastructure",
    year: 2024,
    duration: "2 months",
    country: "Croatia",
    services: ["inception-design"],
    context: "An agency's in-house team was building a backend-as-a-service product for content-management use cases.",
    challenge: "The team lacked a shared definition of the product, its users and its scope.",
    approach: "Developed the product vision, mission and value proposition with the team, researched the competitive landscape and refined scope against the chosen positioning.",
    outcome: "A shared product definition and pitch used both internally and in external conversations.",
    image: {
      src: "/work/content-platform.webp",
      alt: "Product website: the headline Backend? Handled. Frontend - all yours, a short value proposition, and an overview of key capabilities.",
      caption: "Product website (branding anonymised)",
    },
  },
  {
    id: "founder-advisory",
    title: "Advising a founder through an unstable beta",
    domain: "AI developer tools",
    year: "2024, 2025",
    duration: "3 months",
    country: "Spain",
    services: ["advisory"],
    context: "A solo founder had an unstable beta and unclear direction, while the AI developer-tool market was changing quickly.",
    challenge: "Decide what to fix, what to drop and where the product's edge lay.",
    approach: "Light-touch advisory through hourly sessions spread over the three months, covering priorities, user experience and value delivery.",
    outcome: "The product moved from beta to a functional state, with a clearer direction for its next phase.",
    image: {
      src: "/work/ai-developer-tools.webp",
      alt: "AI developer tool showing a code editor next to a task board, with a backlog of development tasks.",
      caption: "Code editor and task board (branding anonymised)",
    },
  },
  {
    id: "banking-cx-research",
    title: "Comparing customer experience across Croatia's five largest banks",
    domain: "Banking, customer experience (CX) research",
    year: 2024,
    duration: "1 month",
    country: "Poland",
    services: ["advisory"],
    context: "A client wanted to understand the customer experience at the five largest banks in Croatia, both in person and in their digital products.",
    challenge: "Branch visits and apps are very different experiences, yet the findings had to be comparable from bank to bank.",
    approach: "Visited branches as a mystery shopper to experience the service first-hand, and evaluated how business users are onboarded to each bank's mobile and desktop apps.",
    outcome: "A comparable view of the five banks, covering in-branch service and digital onboarding for business users.",
  },
];

export const about = {
  intro:
    "I'm Iva Rumora, an independent product lead partner. I bring 10 years of experience across diverse product-centred roles, from delivery and go-to-market (GTM) to product leadership.",
  /* Shown under the intro on the About page. */
  focus:
    "I specialise in B2B software as a service (SaaS), with a particular interest in user experience (UX) and growth. Onboarding is where the two meet, and where I go deepest: helping new users reach value sooner.",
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
    "UX for B2B SaaS products",
    "Product growth and user onboarding",
  ],
  /* Add a link with { before, link, to, after }. */
  credentials: [
    "Speaker at Product World Europe and Ladies of New Business: Product edition",
    { before: "Passion project: ", link: "KindLine", to: "https://kindline.netlify.app", after: ", an urban animal rescue app" },
    { before: "Writes on product practice on ", link: "Substack", to: site.writing, after: "" },
  ],
};

/* Links the About page to the startup health check. Adapted from the previous homepage. */
export const healthCheck = {
  to: "/about/startup-health",
  label: "Free diagnostic",
  heading: "Is your startup an athlete — or running on vanity metrics?",
  text: "You know your monthly revenue. But do you know how well you keep customers, what each one costs to win, and what they're worth over time? Check your vital signs with an interactive fitness readout.",
  cta: "Take the test",
};

/* Startup health page. */
export const healthFaqs = [
  {
    q: "How do you tell if a startup is healthy?",
    a: "Look at how its metrics work together, not at one number. Monthly recurring revenue (MRR) shows size, net revenue retention (NRR) shows how well customers stay and grow, and customer acquisition cost (CAC) shows what growth costs. The real signal is whether the business recovers faster than it exhausts itself.",
  },
  {
    q: "What does monthly recurring revenue (MRR) tell you?",
    a: "MRR is like body mass. You can be heavy and unhealthy, or lean and powerful. A big MRR doesn't tell you if the business is viable, just that it's large.",
  },
  {
    q: "What does net revenue retention (NRR) indicate?",
    a: "NRR is like cardiovascular resilience. At 115%, your existing customers are expanding without external stimulus. At 85%, you're constantly losing capacity and must compensate by acquiring more customers.",
  },
  {
    q: "What is a healthy LTV to CAC ratio for SaaS?",
    a: "For software as a service (SaaS), a ratio of customer lifetime value (LTV) to CAC of 3x or above is generally seen as healthy. Below 3x, acquisition costs too much for the value it brings. At 5x or higher, the product can fund its own growth.",
  },
  {
    q: "What is a good CAC payback period?",
    a: "A payback period of 6–9 months is healthy: you can reinvest repeatedly. 9–18 months is manageable, but watch your margins. Over 18 months, you need serious reserves or better efficiency.",
  },
];

export const faqs = [
  {
    q: "How are engagements priced?",
    a: "Engagements typically range from €2,500 to €8,000, depending on scope and complexity. After an initial conversation I send a quote: a fixed fee for defined work, or a monthly fee for ongoing advisory. Interim roles are quoted separately.",
  },
  {
    q: "We already have a product team or a delivery partner. Does this still help?",
    a: "Yes. That is the most common situation. I work alongside existing teams and suppliers rather than replacing them. My proposal usually defines my role and the key interactions over the course of the project, so that responsibilities are clear and overlap with your existing team members is minimal.",
  },
  {
    q: "Do you work in a particular industry?",
    a: "I specialise in B2B software as a service (SaaS) rather than in one industry. I've worked in fields as different as aviation, property technology, and education and research. What these projects share is the kind of question: one with many moving parts, where several people need to find a shared way forward.",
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
  { value: "collaboration", label: "Collaboration" },
  { value: "not-sure", label: "Not sure yet" },
];
