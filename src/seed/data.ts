/**
 * Starter content for the CMS. `npm run seed` loads it into the database.
 * After that, edit everything in the admin panel at /admin; this file is
 * only used again if you run `npm run seed -- --reset`.
 */

export const siteSettings = {
  name: "Saini Collection",
  tagline: "Software services & AI solutions",
  description:
    "Saini Collection builds AI-powered software for growing businesses: intelligent assistants, workflow automation, document intelligence and the web platforms they run on.",
  footerBlurb:
    "Your partner in practical AI and digital engineering. We build intelligent software that saves time and drives measurable growth.",
  email: "connect@sainicollection.com",
  phone: "+91 78383 07318",
  location: "Gurgaon, India",
  hours: "Monday – Friday: 9:00 AM – 6:00 PM (IST)",
  techMarquee: [
    "Claude", "GPT", "LangChain", "pgvector", "Python", "Next.js", "React",
    "Node.js", ".NET", "PostgreSQL", "MongoDB", "Shopify", "WordPress", "Figma",
  ],
  ctaBanner: {
    title: "Have a process AI could take off your plate?",
    lead: "Tell us how your team works today. We'll come back within one business day with where AI fits and what it would take.",
    primaryLabel: "Book a free consultation",
    secondaryLabel: "Explore AI solutions",
  },
};

export const aiCapabilities = [
  {
    icon: "bot",
    title: "AI Assistants & Chatbots",
    summary:
      "Conversational assistants for your website, WhatsApp or internal tools that answer from your own data, not the open internet.",
    outcomes: ["24/7 customer support in English & Hindi", "Lead capture and qualification", "Hand-off to a human when confidence is low"],
    stack: ["Claude", "GPT", "Next.js", "WhatsApp API"],
  },
  {
    icon: "fileSearch",
    title: "Knowledge Search (RAG)",
    summary:
      "Turn manuals, policies, PDFs and spreadsheets into a searchable knowledge base your team can question in plain language.",
    outcomes: ["Answers with source citations", "Role-based access to documents", "Syncs as files change"],
    stack: ["Embeddings", "pgvector", "LangChain", "PostgreSQL"],
  },
  {
    icon: "workflow",
    title: "Workflow Automation & Agents",
    summary:
      "AI agents that read emails, update your CRM, draft quotes and push data between systems so your team stops copy-pasting.",
    outcomes: ["Hours of manual entry removed weekly", "Approval steps where they matter", "Full audit trail of every action"],
    stack: ["Agents", "Node.js", "REST APIs", "Queues"],
  },
  {
    icon: "layers",
    title: "Document Intelligence",
    summary:
      "Extract structured data from invoices, purchase orders, IDs and forms, then validate it against your records automatically.",
    outcomes: ["Invoice & PO data capture", "Field-level confidence scoring", "Exports to Excel, Tally or your ERP"],
    stack: ["Vision models", "OCR", "Python", "Validation rules"],
  },
  {
    icon: "chart",
    title: "Predictive Analytics",
    summary:
      "Forecast demand, flag slow-moving stock and spot churn risk early using the data you already collect.",
    outcomes: ["Demand & inventory forecasts", "Dashboards your team will open", "Plain-language AI summaries"],
    stack: ["Python", "scikit-learn", "SQL", "Dashboards"],
  },
  {
    icon: "sparkles",
    title: "AI Feature Integration",
    summary:
      "Add AI into products you already have: smart search, auto-generated descriptions, summarisation and recommendations.",
    outcomes: ["Product copy generated at scale", "Semantic search & recommendations", "Cost and latency kept in check"],
    stack: ["LLM APIs", "React", ".NET", "Shopify"],
  },
];

export const services = [
  {
    icon: "layout",
    title: "Website Design",
    summary: "Visually striking, user-friendly and high-converting websites tailored to your brand identity.",
    tags: ["Responsive", "Modern UI", "UX Research"],
    deliverables: ["Wireframes & prototypes", "Mobile-first layouts", "Conversion-focused copy structure"],
  },
  {
    icon: "code",
    title: "Frontend Development",
    summary: "Pixel-perfect implementation using React, Next.js and modern CSS for fast, scalable web applications.",
    tags: ["React", "Next.js", "Tailwind"],
    deliverables: ["Next.js / React apps", "Core Web Vitals optimisation", "Accessible components"],
  },
  {
    icon: "server",
    title: "Backend Solutions",
    summary: "Secure, scalable server-side logic in Node.js, .NET and Python for complex business needs.",
    tags: ["Node.js", ".NET", "APIs"],
    deliverables: ["REST & GraphQL APIs", "Auth & role management", "Third-party integrations"],
  },
  {
    icon: "cart",
    title: "E-Commerce",
    summary: "Full-scale online stores on Shopify or custom WordPress, with AI search and product copy built in.",
    tags: ["Shopify", "WordPress", "Payments"],
    deliverables: ["Store setup & theming", "Payment & shipping integration", "AI product descriptions"],
  },
  {
    icon: "database",
    title: "Database Management",
    summary: "Efficient data architecture with MySQL, MongoDB and PostgreSQL, ready for analytics and AI workloads.",
    tags: ["SQL", "NoSQL", "Vector DB"],
    deliverables: ["Schema design & migration", "Performance tuning", "Backups & vector search"],
  },
  {
    icon: "palette",
    title: "UI/UX & Branding",
    summary: "Unique identities crafted in Figma, Photoshop and Illustrator, from logos to full design systems.",
    tags: ["Figma", "Branding", "Visual Design"],
    deliverables: ["Logo & brand identity", "Design systems in Figma", "Posters & digital assets"],
  },
];

export const testimonials = [
  {
    quote:
      "Saini Collection built our inventory management portal that perfectly streamlines our car accessories and parts operations. The system is intuitive, reliable, and has significantly improved our internal workflow. Highly impressed with their technical expertise!",
    name: "Aman Sharma",
    role: "Founder, Jai Durge Traders",
    rating: 5,
    featured: true,
  },
];

/** `testimonialName` is linked to the testimonial with that name by the seed script. */
export const projects = [
  {
    type: "case-study",
    title: "Inventory Management Portal",
    client: "Jai Durge Traders",
    industry: "Automotive parts & accessories",
    statusLabel: "Live project",
    summary:
      "A custom web portal that replaced spreadsheets for tracking car accessories and spare parts, from stock-in to sales, giving the team one reliable view of their inventory.",
    details: [
      { label: "Scope", value: "Design, build & deploy" },
      { label: "Stack", value: "React · Node.js · SQL" },
      { label: "Next step", value: "AI demand forecasting" },
    ],
    testimonialName: "Aman Sharma",
    tags: [],
  },
  {
    type: "blueprint",
    icon: "message",
    title: "WhatsApp Order Assistant",
    problem: "Dealers send orders as voice notes, photos and messages at all hours.",
    solution:
      "An AI assistant reads each message, matches items to the catalogue, checks stock and creates a draft order for staff approval.",
    tags: ["WhatsApp API", "Claude", "Node.js"],
  },
  {
    type: "blueprint",
    icon: "fileSearch",
    title: "Policy & SOP Knowledge Bot",
    problem: "New staff ask the same questions; answers are buried in PDFs.",
    solution:
      "A private chat over company documents that answers with citations and respects who is allowed to see what.",
    tags: ["RAG", "pgvector", "Next.js"],
  },
  {
    type: "blueprint",
    icon: "layers",
    title: "Invoice Capture Pipeline",
    problem: "Accounts team types supplier invoices into the ERP by hand.",
    solution:
      "Vision models extract line items and GST details, validate them against POs and push clean entries for one-click posting.",
    tags: ["OCR", "Python", "Tally export"],
  },
];

export const homePage = {
  seo: { title: "", description: "" },
  hero: {
    eyebrow: "AI-first · Software studio",
    title: "We Build *AI Solutions* & *Software* That Grow Your Business",
    lead: "From intelligent assistants and workflow automation to the websites and backends they run on, we turn AI from a buzzword into tools your team uses every day.",
  },
  primaryCta: { label: "Explore AI Solutions", href: "/ai-solutions" },
  secondaryCta: { label: "Talk to Our Team", href: "/contact" },
  stats: [
    { value: "9+", label: "Years expertise" },
    { value: "6", label: "AI capabilities" },
    { value: "24h", label: "Response time" },
  ],
  badge: { title: "99% Client Success", subtitle: "Industry-leading solutions" },
  aiSection: {
    eyebrow: "AI Solutions",
    title: "AI that does real work, *not just demos*",
    lead: "Six capabilities we design, build and run in production, each connected to your data and the tools your team already uses.",
  },
  servicesSection: {
    eyebrow: "Software services",
    title: "Our IT *Services & Tools*",
    lead: "The engineering foundation behind every AI product: websites, apps, data and design, built to scale.",
  },
  processSection: {
    eyebrow: "How we work",
    title: "From idea to *production AI* in weeks",
    lead: "A short, low-risk path that proves value on your own data before you commit to a full build.",
  },
  processSteps: [
    { title: "Discover", body: "We map your workflows, data and goals, then pick the one use case where AI pays back fastest." },
    { title: "Prototype", body: "In about two weeks you test a working prototype on your real data, not a slide deck." },
    { title: "Build & integrate", body: "We harden it: security, evaluation tests, and integration with the tools your team already uses." },
    { title: "Launch & improve", body: "We monitor quality and cost after launch and keep tuning prompts, data and models as you grow." },
  ],
  testimonialsSection: {
    title: "Voices of *Our Clients*",
    lead: "Hear from people who trust us with their vision and digital transformation.",
  },
  cta: { title: "", lead: "" },
};

export const aboutPage = {
  seo: {
    title: "About",
    description:
      "Saini Collection is a Gurgaon-based software and AI studio led by a senior developer with 9+ years of industry experience.",
  },
  hero: {
    eyebrow: "About us",
    title: "About *Saini Collection*",
    lead: "Empowering businesses through cutting-edge technology and creative digital craftsmanship. We bridge the gap between complex ideas, and now AI, and seamless user experiences.",
  },
  journey: {
    title: "Our Journey",
    body:
      "Saini Collection is a young startup built on a foundation of deep expertise. Led by a senior developer with 9+ years of industry experience, we're transforming bold ideas into powerful digital solutions. Every project we undertake reflects our commitment to excellence and innovation.\n\nAs AI reshapes how businesses work, we've made it central to what we do, applying the same engineering discipline to AI that we bring to every website and backend.",
    stats: [
      { value: "9+", label: "Years expertise" },
      { value: "2", label: "Live projects" },
      { value: "99%", label: "Client success" },
    ],
  },
  mission: {
    title: "Our Mission",
    quote:
      "Our mission is to provide superior, world-class software and AI solutions that empower businesses. We focus on clear communication, affordable pricing, and delivering high-quality work every single time.",
    cards: [
      { title: "Young Team", body: "Fresh perspectives and agility" },
      { title: "Quality First", body: "No compromises on standards" },
    ],
  },
  valuesSection: { eyebrow: "Values", title: "What we *stand for*" },
  values: [
    { icon: "message", title: "Clear communication", body: "Plain language, honest timelines and weekly updates. You always know where your project stands." },
    { icon: "shield", title: "Quality first", body: "Code reviews, testing and AI evaluations on every build. No compromises on standards." },
    { icon: "target", title: "Outcome-focused", body: "We measure success by hours saved and revenue gained, not by features shipped." },
    { icon: "rocket", title: "Fair pricing", body: "Fixed quotes after discovery, and engagements sized for growing businesses." },
  ],
  storySection: { eyebrow: "Our story", title: "From craft to *AI-first*" },
  timeline: [
    { label: "9+ years", title: "Industry foundation", body: "Our founder builds enterprise web platforms, backends and databases across industries." },
    { label: "Launch", title: "Saini Collection is born", body: "A studio focused on high-quality websites and digital tools for growing businesses." },
    { label: "First clients", title: "Live projects", body: "Custom portals like the Jai Durge Traders inventory system go live and into daily use." },
    { label: "Today", title: "AI-first studio", body: "We bring practical AI (assistants, automation, document intelligence) to every engagement." },
  ],
  cta: { title: "Let's build something great together", lead: "" },
};

export const aiSolutionsPage = {
  seo: {
    title: "AI Solutions",
    description:
      "AI assistants, knowledge search, workflow automation, document intelligence and predictive analytics, built on your data by Saini Collection.",
  },
  hero: {
    eyebrow: "AI Solutions",
    title: "Practical AI, *built around your business*",
    lead: "We design, build and run AI systems that answer customers, automate busywork and surface insights, connected securely to the data and tools you already have.",
  },
  primaryCta: { label: "Start a Discovery Sprint", href: "/contact" },
  secondaryCta: { label: "View capabilities", href: "#capabilities" },
  capabilitiesSection: {
    eyebrow: "Capabilities",
    title: "Six ways we put *AI to work*",
    lead: "Each capability can be delivered alone or combined into one system. For example, a support bot that also reads invoices and updates your CRM.",
  },
  architectureSection: {
    eyebrow: "Under the hood",
    title: "How our AI systems *fit together*",
    lead: "Every solution follows the same reliable architecture, so it's secure, testable and easy to extend.",
  },
  dataSources: ["Documents & PDFs", "Database / ERP", "Emails & chats", "Spreadsheets"],
  coreLayers: [
    { title: "Retrieval", detail: "finds the right facts" },
    { title: "Reasoning model", detail: "Claude / GPT / open models" },
    { title: "Tools & actions", detail: "APIs it's allowed to call" },
    { title: "Guardrails & evals", detail: "checks every answer" },
  ],
  channels: ["Website chat", "WhatsApp", "Internal dashboard", "Automated reports"],
  industriesSection: {
    eyebrow: "Use cases",
    title: "AI for *your industry*",
    lead: "A few of the problems we solve. If yours isn't listed, there's a good chance we've thought about it.",
  },
  industries: [
    { icon: "cart", name: "Retail & E-commerce", uses: ["Product copy at scale", "AI shopping assistant", "Smart search & upsell"] },
    { icon: "layers", name: "Trading & Distribution", uses: ["Stock-out forecasting", "PO & invoice capture", "WhatsApp order bot"] },
    { icon: "users", name: "Professional Services", uses: ["Proposal drafting", "Knowledge base Q&A", "Meeting summaries"] },
    { icon: "shield", name: "Healthcare & Clinics", uses: ["Appointment assistant", "Report summarisation", "Patient FAQ in Hindi"] },
    { icon: "globe", name: "Education", uses: ["Course tutor bots", "Auto-graded quizzes", "Admissions helpdesk"] },
    { icon: "mapPin", name: "Real Estate", uses: ["Lead qualification", "Listing descriptions", "Document checklists"] },
  ],
  guardrailsSection: {
    eyebrow: "Responsible AI",
    title: "Built to be *trusted*",
    lead: "AI that guesses is worse than no AI. These principles are part of every project we deliver, not optional extras.",
  },
  guardrails: [
    { icon: "lock", title: "Your data stays yours", body: "Private deployments, no training on your data, and access controls that mirror your team's roles." },
    { icon: "users", title: "Human in the loop", body: "Agents ask for approval before anything irreversible: payments, emails to customers, data deletes." },
    { icon: "target", title: "Measured accuracy", body: "Every build ships with an evaluation set from your real cases, so quality is tested, not assumed." },
    { icon: "chart", title: "Predictable cost", body: "We right-size models, cache answers and track spend per feature, so monthly bills don't surprise you." },
  ],
  engagementSection: {
    eyebrow: "Engagement",
    title: "Start small, *scale with confidence*",
    lead: "Our four-step process fits into three clear engagements. Pick where you want to begin.",
  },
  engagements: [
    {
      name: "AI Discovery Sprint",
      duration: "2 weeks",
      body: "Workshop, data review and a clickable prototype of your highest-value use case.",
      points: ["Use-case shortlist & ROI estimate", "Working prototype on sample data", "Build plan & fixed quote"],
      featured: false,
    },
    {
      name: "Build & Launch",
      duration: "6–10 weeks",
      body: "Production-grade AI feature or product, integrated with your systems and tested on real data.",
      points: ["Secure integrations & admin panel", "Evaluation suite & monitoring", "Team training & handover"],
      featured: true,
    },
    {
      name: "Run & Improve",
      duration: "Monthly",
      body: "Ongoing tuning, new automations and support as your usage and data grow.",
      points: ["Quality & cost reports", "Prompt and model upgrades", "Priority support"],
      featured: false,
    },
  ],
  faqSection: { eyebrow: "FAQ", title: "Questions we *often hear*" },
  faqs: [
    {
      question: "We're a small business. Is AI really worth it for us?",
      answer:
        "Often more than for large companies, because small teams feel repetitive work the most. We start with a two-week sprint so you see value on your own data before committing to a full build.",
    },
    {
      question: "Which AI models do you use?",
      answer:
        "We're model-agnostic. We pick between leading models such as Claude and GPT, or smaller open models, based on accuracy, language support, privacy needs and cost for your use case.",
    },
    {
      question: "Is our business data safe?",
      answer:
        "Yes. We use providers that don't train on your data, keep sensitive data in your own database, and apply role-based access. For stricter needs we can deploy within your own cloud account.",
    },
    {
      question: "Can it work with our existing software?",
      answer:
        "Usually, yes. We integrate with CRMs, ERPs, Tally, Shopify, WordPress, Google Workspace, WhatsApp and custom systems through their APIs or exports.",
    },
    {
      question: "Does it support Hindi and other Indian languages?",
      answer:
        "Yes. Modern models handle Hindi, Hinglish and several regional languages well, and we test on real examples in the languages your customers use.",
    },
  ],
  cta: { title: "", lead: "" },
};

export const servicesPage = {
  seo: {
    title: "Services",
    description:
      "Website design, frontend and backend development, e-commerce, databases and branding from Saini Collection, with AI built in where it helps.",
  },
  hero: {
    eyebrow: "Software services",
    title: "Engineering that *scales with you*",
    lead: "Comprehensive software services designed to define your business vision and drive growth, with AI built in wherever it adds real value.",
  },
  aiCallout: {
    eyebrow: "AI add-ons",
    title: "Every project can ship with AI built in",
    body: "Add a support assistant to your website, auto-written product descriptions to your store, or smart search to your app. We plan for it from day one, so it costs less than bolting it on later.",
    buttonLabel: "Explore AI Solutions",
  },
  techSection: {
    eyebrow: "Our stack",
    title: "Our Tech *Mastery*",
    lead: "We use proven, modern technologies to build stable, scalable and beautiful products that stand the test of time.",
  },
  techGroups: [
    { icon: "brain", title: "AI & Machine Learning", items: ["Claude & GPT models", "LangChain", "Embeddings & RAG", "Python", "scikit-learn", "OCR & Vision"] },
    { icon: "layout", title: "Frontend & Design", items: ["HTML / CSS / SCSS", "React & Next.js", "Tailwind CSS", "Figma", "Photoshop", "Illustrator"] },
    { icon: "server", title: "Backend & CMS", items: ["Node.js", ".NET", "Python", "WordPress", "Shopify", "REST APIs"] },
    { icon: "database", title: "Data", items: ["PostgreSQL", "pgvector", "MySQL", "MongoDB", "Redis", "Analytics dashboards"] },
  ],
  cta: {
    title: "Ready to start your next big digital project?",
    lead: "Share a few details and we'll reply within one business day with next steps and a rough estimate.",
  },
};

export const workPage = {
  seo: { title: "Work", description: "Client projects and AI solution blueprints from Saini Collection." },
  hero: {
    eyebrow: "Our work",
    title: "Real projects, *real results*",
    lead: "A look at what we've shipped for clients, and the AI systems we're ready to build for you.",
  },
  blueprintsSection: {
    eyebrow: "AI blueprints",
    title: "What we can *build for you*",
    lead: "Solution designs based on problems we hear from businesses every week. Each can be prototyped on your data in a two-week Discovery Sprint.",
  },
  blueprintsFootnote: "Have a different problem? We'll sketch a blueprint for it, free.",
  cta: { title: "Let's make your business the next case study", lead: "" },
};

export const contactPage = {
  seo: {
    title: "Contact",
    description:
      "Talk to Saini Collection about AI solutions, websites and custom software. We reply within one business day.",
  },
  hero: { eyebrow: "Contact", title: "Let's talk about *what you're building*" },
  panel: {
    title: "Let's Connect",
    lead: "Ready to start your next big digital or AI project? Fill out the form or reach out directly.",
  },
  form: {
    title: "Send us a message",
    lead: "We reply within one business day.",
    serviceOptions: [
      "AI Assistant / Chatbot",
      "Knowledge Search (RAG)",
      "Workflow Automation",
      "Document Intelligence",
      "Predictive Analytics",
      "Website Design & Development",
      "E-Commerce",
      "Backend / Database",
      "UI/UX & Branding",
      "Not sure yet",
    ],
    submitLabel: "Submit Proposal",
    successTitle: "Message received",
  },
};

// ── Pages collection ─────────────────────────────────────────────────────
// Minimal Lexical (rich text) builders, so the starter text stays readable.
const text = (t: string) => ({ type: "text", text: t, format: 0, style: "", mode: "normal", detail: 0, version: 1 });
const base = { format: "", indent: 0, version: 1, direction: "ltr" as const };
const p = (t: string) => ({ ...base, type: "paragraph", textFormat: 0, children: [text(t)] });
const h2 = (t: string) => ({ ...base, type: "heading", tag: "h2", children: [text(t)] });
const ul = (items: string[]) => ({
  ...base,
  type: "list",
  listType: "bullet",
  tag: "ul",
  start: 1,
  children: items.map((t, i) => ({ ...base, type: "listitem", value: i + 1, children: [text(t)] })),
});
const richText = (...children: object[]) => ({ root: { ...base, type: "root", children } });

/**
 * Starter legal page: live at /terms-and-conditions, linked from the footer
 * but not the navbar. The wording is a placeholder: have it reviewed.
 */
export const pages = [
  {
    title: "Terms & Conditions",
    slug: "terms-and-conditions",
    navigation: { showInNavbar: false, showInFooter: true, label: "Terms", order: 20 },
    seo: { description: "The terms that apply when you use the Saini Collection website and services." },
    layout: [
      {
        blockType: "hero",
        eyebrow: "Legal",
        title: "Terms & *Conditions*",
        lead: "Please read these terms carefully before using our website or services.",
      },
      {
        blockType: "content",
        body: richText(
          p("These terms apply to your use of the Saini Collection website and to any software or AI services we provide. By using the site you agree to them."),
          h2("Our services"),
          p("The scope, timeline and price of each project are set out in a separate proposal or agreement. If that agreement conflicts with these terms, the agreement applies."),
          h2("Your responsibilities"),
          ul([
            "Give us accurate information and timely feedback.",
            "Make sure you have the rights to any content or data you share with us.",
            "Don't misuse the website or try to access it in unauthorised ways.",
          ]),
          h2("Intellectual property"),
          p("Unless your agreement says otherwise, ownership of project deliverables passes to you once they are paid for in full. The website's own content and branding remain ours."),
          h2("Limitation of liability"),
          p("The website is provided as is. To the extent the law allows, we aren't liable for indirect or consequential losses arising from its use."),
          h2("Contact"),
          p("Questions about these terms? Email connect@sainicollection.com."),
        ),
      },
    ],
  },
];
