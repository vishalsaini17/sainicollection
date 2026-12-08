/**
 * Starter content for the CMS. `npm run seed` loads it into the database.
 * After that, edit everything in the admin panel at /admin; this file is
 * only used again if you run `npm run seed -- --reset`.
 *
 * The pages themselves (sections and text) are in ./pages.json.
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
