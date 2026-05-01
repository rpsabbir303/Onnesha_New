/** Onnesha — digital product design & development agency */

export const siteConfig = {
  brandName: "Onnesha",
  legalName: "Onnesha",
  tagline: "Digital product studio",
  title: "UI/UX, product design & development",
  email: "hello@onnesha.com",

  heroEyebrow: "Designing digital products that drive impact",
  heroHeadlineBefore: "We craft scalable digital products with ",
  heroHeadlineAccent: "strategy, creativity, and precision",
  heroHeadlineAfter: ".",
  heroSub:
    "Onnesha is a modern digital product agency helping startups and businesses create exceptional user experiences through strategy, design, and development.",

  heroTrustLine: "Trusted by startups & businesses worldwide",
  /** Compact credibility line (with avatars) */
  heroCredibilityPills: [
    "Creative digital agency",
    "Fast & reliable delivery",
    "UI/UX & development team",
  ] as const,

  /** Premium stat cards */
  heroAgencyStats: [
    { value: "20+", label: "Projects" },
    { value: "2+", label: "Years experience" },
    { value: "15+", label: "Clients" },
    { value: "98%", label: "Client satisfaction" },
  ] as const,

  heroFloatingTags: [
    "UI/UX Design",
    "SaaS Platform",
    "Mobile Experience",
    "Brand Identity",
    "Web Application",
    "Product Strategy",
  ] as const,

  primaryCta: "View Our Work",
  secondaryCta: "Start a Project",
  headerCta: "Start a Project",

  dribbbleUrl: process.env.NEXT_PUBLIC_DRIBBBLE_URL ?? "https://dribbble.com",
  behanceUrl: process.env.NEXT_PUBLIC_BEHANCE_URL ?? "https://www.behance.net",
  githubUrl: process.env.NEXT_PUBLIC_GITHUB_URL ?? "https://github.com",
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "https://linkedin.com",
} as const;

export type Service = {
  id: string;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    id: "s1",
    title: "UI/UX Design",
    description:
      "Research-backed interfaces, flows, and design systems that convert and scale with your product.",
  },
  {
    id: "s2",
    title: "Product Design",
    description:
      "From discovery to hi-fi: prototypes, specs, and motion-ready handoff for engineering teams.",
  },
  {
    id: "s3",
    title: "SaaS & Web Apps",
    description:
      "Complex dashboards, onboarding, and subscription experiences built for clarity and retention.",
  },
  {
    id: "s4",
    title: "Web Development",
    description:
      "Fast, accessible frontends with modern stacks—performance and polish as non-negotiables.",
  },
  {
    id: "s5",
    title: "Mobile Experience",
    description:
      "Native-feeling mobile UX, design patterns, and cross-platform consistency.",
  },
  {
    id: "s6",
    title: "Brand & Digital",
    description:
      "Visual identity, art direction, and digital touchpoints that feel cohesive and premium.",
  },
];

export const aboutAgency = {
  headlineLead: "A studio built for",
  headlineAccent: "ambitious digital products",
  subline:
    "We partner with founders and product leaders as a strategic extension—clear thinking, refined interfaces, and engineering-aware delivery.",
  body: [
    "Onnesha partners with founders, product leaders, and marketing teams to ship interfaces and experiences that feel inevitable—clear strategy, refined craft, and engineering-aware delivery.",
    "We operate as an extension of your team: focused sprints, transparent communication, and outcomes you can measure.",
  ],
  /** Floating labels — desktop composition; mobile shows as a chip row */
  floatingBadges: [
    "20+ Projects",
    "98% Satisfaction",
    "Design + Development",
    "Startup focused",
    "Remote worldwide",
  ] as const,
  highlights: [
    { value: "20+", label: "Projects shipped" },
    { value: "98%", label: "Client satisfaction" },
    { value: "Sprint", label: "Delivery rhythm" },
  ] as const,
  capabilityPills: [
    "Product strategy",
    "UI & UX systems",
    "Frontend craft",
    "Launch support",
  ] as const,
  workflowStages: ["Discover", "Design", "Build", "Ship"] as const,
  partnerLine: "Your team + our studio — shared roadmap, one craft standard.",
} as const;

export type ProcessIcon = "discover" | "design" | "ship";

export type ProcessStep = {
  id: string;
  step: string;
  title: string;
  description: string;
  badges: string[];
  icon: ProcessIcon;
};

export const processSteps: ProcessStep[] = [
  {
    id: "p1",
    step: "01",
    title: "Discover & align",
    description:
      "Goals, users, constraints, and success metrics—so every design decision maps to business impact.",
    badges: ["Research phase", "Stakeholder sync"],
    icon: "discover",
  },
  {
    id: "p2",
    step: "02",
    title: "Design & validate",
    description:
      "Flows, UI, and prototypes tested with stakeholders and users before a single line of waste.",
    badges: ["Prototype ready", "Validation loop"],
    icon: "design",
  },
  {
    id: "p3",
    step: "03",
    title: "Build & ship",
    description:
      "Pixel-perfect handoff, dev collaboration, and polish through launch—then iterate with data.",
    badges: ["Development sprint", "QA approved"],
    icon: "ship",
  },
];

export type CaseStudyPreview = "dashboard" | "mobile" | "analytics";

export type CaseStudy = {
  id: string;
  title: string;
  role: string;
  summary: string;
  outcome: string;
  tags: string[];
  status: string;
  timeline: string;
  industry: string;
  metricHighlight: string;
  techStack: string[];
  preview: CaseStudyPreview;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "1",
    title: "Enterprise fintech onboarding",
    role: "Product design · FinTech",
    summary:
      "We simplified KYC and account setup for a global payments client—reducing drop-off with progressive disclosure and a calmer visual system.",
    outcome: "+22% completion in six weeks",
    tags: ["UX strategy", "UI", "Research"],
    status: "Shipped",
    timeline: "6 weeks",
    industry: "FinTech",
    metricHighlight: "+22% completion",
    techStack: ["Figma", "Design system", "React"],
    preview: "dashboard",
  },
  {
    id: "2",
    title: "B2B analytics platform",
    role: "Design system · SaaS",
    summary:
      "Token-based UI kit and data-dense dashboards for power users—readable at a glance, approachable for new teams.",
    outcome: "Shipped v1 on schedule",
    tags: ["Design system", "Data viz"],
    status: "Live",
    timeline: "12 weeks",
    industry: "SaaS",
    metricHighlight: "40+ screens",
    techStack: ["Tokens", "Storybook", "Charts"],
    preview: "analytics",
  },
  {
    id: "3",
    title: "Consumer commerce app",
    role: "Mobile · Brand",
    summary:
      "End-to-end browse-to-buy refresh with motion, accessibility, and performance budgets as first-class requirements.",
    outcome: "Higher conversion & fewer tickets",
    tags: ["Mobile", "Motion", "Brand"],
    status: "Shipped",
    timeline: "10 weeks",
    industry: "Commerce",
    metricHighlight: "+18% conversion",
    techStack: ["iOS", "Android", "Brand UI"],
    preview: "mobile",
  },
];

export type ProjectPreview = "workspace" | "collaboration" | "growth";

export type Project = {
  id: string;
  name: string;
  description: string;
  href: string;
  live: boolean;
  stack: string[];
  status: string;
  category: string;
  industry: string;
  clientType: string;
  timeline: string;
  metric: string;
  preview: ProjectPreview;
};

export const projects: Project[] = [
  {
    id: "p1",
    name: "Vertex CRM",
    description:
      "Sales workspace for high-velocity teams—keyboard-first, lightning fast.",
    href: "https://example.com",
    live: true,
    stack: ["Next.js", "Design system", "API"],
    status: "Live product",
    category: "SaaS platform",
    industry: "B2B Sales",
    clientType: "Enterprise UX",
    timeline: "14 weeks",
    metric: "+34% pipeline velocity",
    preview: "workspace",
  },
  {
    id: "p2",
    name: "Northline Docs",
    description:
      "Real-time collaboration and permissions for distributed companies.",
    href: "https://example.com",
    live: true,
    stack: ["React", "WebSockets", "UX"],
    status: "Live product",
    category: "Productivity",
    industry: "Collaboration",
    clientType: "Mid-market",
    timeline: "18 weeks",
    metric: "99.9% uptime SLA",
    preview: "collaboration",
  },
  {
    id: "p3",
    name: "Pulse Growth",
    description:
      "Analytics and experimentation hub for marketing and product ops.",
    href: "https://example.com",
    live: true,
    stack: ["TypeScript", "Charts", "SaaS"],
    status: "Live product",
    category: "Growth analytics",
    industry: "MarTech",
    clientType: "Enterprise UX",
    timeline: "12 weeks",
    metric: "+42% experiment throughput",
    preview: "growth",
  },
];

export type TestimonialAvatarTone = "rose" | "violet" | "amber";

export type Testimonial = {
  id: string;
  quote: string;
  /** Substring highlighted inside the quote (must match exactly) */
  highlightPhrase?: string;
  /** Outcome / result line — editorial emphasis */
  outcome: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  avatarTone: TestimonialAvatarTone;
};

/** Floating trust labels — desktop orbit around header */
export const testimonialsFloatingTrustBadges = [
  "5.0 client rating",
  "98% satisfaction",
  "Long-term partnerships",
  "Global clients",
  "Startup & enterprise",
] as const;

export const testimonialsTrustStrip = [
  { value: "5.0", label: "Avg. client rating" },
  { value: "98%", label: "Satisfaction" },
  { value: "12+", label: "Active partnerships" },
] as const;

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Onnesha raised the bar for our entire product surface—strategy, craft, and delivery were consistently world-class.",
    highlightPhrase: "world-class",
    outcome: "Elevated craft & delivery standard",
    author: "Sarah Chen",
    role: "VP Product",
    company: "Northwind Labs",
    initials: "SC",
    avatarTone: "rose",
  },
  {
    id: "t2",
    quote:
      "Clear rituals, fast cycles, and stakeholders actually excited about the roadmap. Rare in an agency partner.",
    highlightPhrase: "excited about the roadmap",
    outcome: "+42% faster alignment cycles",
    author: "Marcus Webb",
    role: "CEO",
    company: "Brightline",
    initials: "MW",
    avatarTone: "violet",
  },
  {
    id: "t3",
    quote:
      "The design system investment paid off immediately—our engineers shipped faster with fewer UI debates.",
    highlightPhrase: "shipped faster",
    outcome: "Reduced onboarding friction",
    author: "Elena Ruiz",
    role: "Engineering Director",
    company: "Kite Health",
    initials: "ER",
    avatarTone: "amber",
  },
];

/** Abstract UI composition inside gallery cards (no external assets) */
export type DesignShotPreview =
  | "dashboard"
  | "mobile"
  | "brand"
  | "design_system"
  | "web_platform"
  | "ai_product";

export type DesignShot = {
  id: string;
  title: string;
  source: "dribbble" | "behance";
  imageGradient: string;
  preview: DesignShotPreview;
  floatingLabel: string;
  industry: string;
  direction: string;
  platform: string;
};

export const designShots: DesignShot[] = [
  {
    id: "d1",
    title: "SaaS dashboard",
    source: "dribbble",
    imageGradient: "from-rose-600/32 to-pink-900/25",
    preview: "dashboard",
    floatingLabel: "SaaS Dashboard",
    industry: "FinTech UX",
    direction: "Data-forward clarity",
    platform: "Web app",
  },
  {
    id: "d2",
    title: "Brand & web",
    source: "behance",
    imageGradient: "from-violet-500/30 to-cyan-900/18",
    preview: "brand",
    floatingLabel: "Brand identity",
    industry: "Consumer",
    direction: "Bold editorial web",
    platform: "Marketing site",
  },
  {
    id: "d3",
    title: "Mobile product",
    source: "dribbble",
    imageGradient: "from-amber-500/22 to-rose-900/28",
    preview: "mobile",
    floatingLabel: "Mobile experience",
    industry: "Health & wellness",
    direction: "Soft, tactile UI",
    platform: "iOS & Android",
  },
  {
    id: "d4",
    title: "Design system",
    source: "behance",
    imageGradient: "from-fuchsia-600/28 to-rose-900/22",
    preview: "design_system",
    floatingLabel: "Design system",
    industry: "Enterprise",
    direction: "Token-first systems",
    platform: "Figma · Code",
  },
  {
    id: "d5",
    title: "AI workspace",
    source: "dribbble",
    imageGradient: "from-sky-500/22 to-violet-900/30",
    preview: "ai_product",
    floatingLabel: "AI product",
    industry: "AI · SaaS",
    direction: "Conversational UX",
    platform: "Web platform",
  },
  {
    id: "d6",
    title: "Growth platform",
    source: "behance",
    imageGradient: "from-emerald-500/20 to-teal-900/26",
    preview: "web_platform",
    floatingLabel: "Web platform",
    industry: "B2B growth",
    direction: "Conversion-focused",
    platform: "Web app",
  },
];

export const contactSection = {
  eyebrow: "Start a project",
  headlineLead: "Let's build something ",
  headlineAccent: "exceptional.",
  subline:
    "Tell us about your vision, timeline, and goals. Onnesha partners with ambitious teams to design and build modern digital products that scale.",
  availability: "Available for new engagements",
  responseBadge: "Avg. reply within 24 hours",
  stats: [
    { value: "98%", label: "Client satisfaction" },
    { value: "20+", label: "Digital products" },
    { value: "Global", label: "Remote partners" },
  ] as const,
  collaborationPills: [
    "Strategy",
    "Product design",
    "Development",
  ] as const,
  /** Desktop orbit around left column */
  floatingBadges: [
    "Fast response time",
    "Strategy + design + build",
    "Long-term partnerships",
  ] as const,
  microTrust: [
    "Average reply within 24 hours",
    "Remote worldwide",
    "Startup & enterprise",
    "Secure & confidential",
    "Discovery call available",
  ] as const,
} as const;

/** Footer — editorial nav (subset + deep links) */
export const footerNav = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#case-studies", label: "Case studies" },
  { href: "#design", label: "Gallery" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
] as const;

export const footerSection = {
  description:
    "Onnesha crafts premium digital experiences through strategy, product design, and modern development.",
  microBadges: [
    "Available worldwide",
    "Remote studio",
    "Currently booking Q4 projects",
    "Response within 24 hours",
  ] as const,
  closingTagline: "Crafted with precision & ambition.",
} as const;

/** Shared section container classes */
export const sectionContainerClass =
  "mx-auto w-full max-w-[1700px] px-4 sm:px-6 xl:px-[120px] 2xl:px-[150px]";
