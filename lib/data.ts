export const site = {
  name: "Muhammad Waheed",
  firstName: "Muhammad",
  role: "Senior Full-Stack Engineer",
  positioning: "Laravel + MERN",
  email: "waheedm3742@gmail.com",
  phone: "+92 303 0220582",
  location: "Remote · UTC+5",
  bookingUrl: "https://cal.com/waheed.dev",
  responseTime: "Usually replies within 4 hours",
  availability: "Currently taking one new engagement per month",
  social: {
    linkedin: "https://www.linkedin.com/in/muhammad-waheed-a46875214/",
    github: "https://github.com/waheed3742",
    upwork: "#",
    twitter: "#",
  },
};

export const skills = [
  {
    id: "01",
    group: "Backend & APIs",
    copy:
      "The half of the product your customers never see, but every bug lands on. Laravel 10, Node & Express, PHP 8, REST and GraphQL APIs, queues and workers, webhooks, and payment integrations — with idempotent design as a default, not an afterthought.",
    stack: ["Laravel", "Node", "Express", "PHP 8", "REST", "GraphQL", "Stripe", "Webhooks"],
  },
  {
    id: "02",
    group: "Frontend & Interfaces",
    copy:
      "React, Next.js, TypeScript, and Tailwind. Operator dashboards, customer-facing apps, and the painful admin interfaces nobody else wants to build. Comfortable working to a Figma file or setting up component systems where none exist.",
    stack: ["React", "Next.js", "TypeScript", "Tailwind", "Redux", "React Query"],
  },
  {
    id: "03",
    group: "Data & Infrastructure",
    copy:
      "MySQL, PostgreSQL, MongoDB, Redis. AWS (EC2, S3, RDS, CloudFront), Docker, and CI/CD pipelines. Performance work is a speciality — query tuning, indexing strategy, caching layers, and the observability that tells you why something broke.",
    stack: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "AWS", "Docker", "GitHub Actions"],
  },
  {
    id: "04",
    group: "Product Engineering",
    copy:
      "Multi-tenant SaaS architecture, billing and subscriptions, auth and permissioning, audit logs, and the technical roadmapping that keeps a platform shippable past its first ten customers. I write the RFC before the pull request.",
    stack: ["Multi-tenant", "Billing", "Auth", "Observability", "RFCs", "Code review"],
  },
];

export const work = [
  {
    slug: "uqoud",
    title: "Uqoud",
    year: "2024",
    region: "MENA",
    role: "Lead Backend Engineer",
    stack: ["Laravel 10", "Vue 3", "MySQL", "Redis", "AWS S3"],
    problem:
      "Enterprises across the MENA region needed a regulator-grade alternative to DocuSign — one that handled Arabic-first workflows, integrated with regional eKYC providers, and produced audit trails that would survive compliance review.",
    solution:
      "A bilingual contract authoring and signing platform built on Laravel with a Vue 3 interface. Multi-tenant by design, with organisation hierarchies, role-scoped audit trails, a hash-chained document store for tamper detection, and asynchronous eKYC (ID + liveness) through queued workers.",
    impact:
      "Live in production with enterprise customers. Contract flows that previously took external vendors three days now complete in minutes. Audit exports meet regional compliance format out of the box.",
  },
  {
    slug: "pxha",
    title: "PXHA",
    year: "2024",
    region: "Global",
    role: "Core Platform Engineer",
    stack: ["Laravel", "PostgreSQL", "React", "Redis", "Docker"],
    problem:
      "A fintech bridging traditional banking rails and stablecoin swaps needed accounting rigour that could pass institutional due diligence. Their previous platform couldn't reconcile a single day of transactions without manual work.",
    solution:
      "A double-entry ledger with idempotent transaction writes, a provider-agnostic virtual card issuance layer, and a tiered KYC ladder. React dashboards talking to a versioned Laravel API, with heavy operations queued and every state change auditable.",
    impact:
      "P99 transaction latency held under 200ms in production. Day-end reconciliation dropped from manual work to an automated close. The platform passed its first institutional diligence without engineering rework.",
  },
  {
    slug: "tubestats",
    title: "TubeStats",
    year: "2023",
    region: "EU",
    role: "Full-Stack Engineer",
    stack: ["Laravel", "Node", "MySQL", "Redis", "Vue"],
    problem:
      "A YouTube analytics product whose dashboards crawled once data volume crossed a few million rows. Queries that should have returned in milliseconds were running for eight seconds. Users were churning.",
    solution:
      "Rebuilt the ingestion pipeline on queued Node workers feeding a Laravel API. Replaced live aggregation with pre-computed materialised aggregates refreshed on a schedule, backed by Redis for read-through caching. Indexed composite filters for region and category dimensions.",
    impact:
      "Dashboard query times dropped roughly 20×. Infrastructure costs fell because the database stopped being brute-forced on every page load. The product team shipped three features that weren't viable on the old stack.",
  },
  {
    slug: "isitlegit",
    title: "IsItLegit",
    year: "2023",
    region: "Global",
    role: "Full-Stack Engineer",
    stack: ["Node", "Express", "MongoDB", "React"],
    problem:
      "Existing review platforms catalogued businesses but rarely verified them. For shoppers trying to assess whether a newer online store was trustworthy, there was no clear signal — just star ratings that anyone could game.",
    solution:
      "A MERN-stack community verification platform combining crowdsourced assessments with moderation workflows and a scoring model. React front end, Express and MongoDB on the back end, with queued background jobs for content moderation and link scanning.",
    impact:
      "Published assessments surface as a top search result for a growing set of store names — meaningful enough that a handful of legitimate businesses have reached out to claim and verify their listings directly.",
  },
];

export const experience = [
  {
    period: "2024 — present",
    title: "Independent Full-Stack Engineer",
    copy:
      "Working directly with founders and product teams on Laravel and MERN platforms. Fixed scopes, weekly cadence, one to two engagements at a time. Focus on fintech, legal-tech, and multi-tenant SaaS.",
  },
  {
    period: "2023 — 2024",
    title: "Senior Full-Stack Engineer · startup engagement",
    copy:
      "Core platform engineer on a fintech product. Shipped the ledger service, virtual card layer, and customer dashboards. Worked directly with founders on architecture decisions and early engineering hires.",
  },
  {
    period: "2022 — 2023",
    title: "Full-Stack Engineer · agency",
    copy:
      "Delivered end-to-end SaaS products for enterprise and startup clients — including a bilingual contract platform and a high-throughput analytics product. Typically the sole engineer on each build.",
  },
  {
    period: "2020 — 2022",
    title: "Engineer · early career",
    copy:
      "Foundational years on Laravel and React. MVPs, internal tools, and integration work — where I learned to write code for the person who had to read it six months later (usually me).",
  },
];

export const heroStats = [
  { k: "Experience", v: "5+ years shipped" },
  { k: "Primary stack", v: "Laravel · Node · React · Next" },
  { k: "Domains", v: "Fintech · SaaS · Legal-tech" },
  { k: "Engagements", v: "Fixed scope · weekly demo cadence" },
];
