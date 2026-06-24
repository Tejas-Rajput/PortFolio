export const personal = {
  name: "Tejas Rajput",
  title: "Software Engineer",
  tagline: "Building AI-powered systems and scalable backend services",
  location: "Pune, India",
  email: "tejasrajput.official3112@gmail.com",
  phone: "+91 92844 87868",
  linkedin: "https://www.linkedin.com/in/tejas-rajput-f44/",
  github: "https://github.com/Tejas-Rajput",
  summary:
    "Software Engineer with 2+ years of experience building full-stack applications using Python, Java (Spring Boot), React, and TypeScript. Experienced in AI-powered systems, LLM integration, REST APIs, analytics dashboards, and scalable backend services. Built AI-powered search systems, payment platform integrations, ERP integrations, and business automation tools used in production. Passionate about solving complex problems, writing maintainable code, and building reliable systems that deliver measurable business value.",
};

export const skills = {
  Frontend: [
    "React.js",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Material UI",
    "Bootstrap",
  ],
  Backend: [
    "Laravel",
    "Spring Boot",
    "FastAPI",
    "RESTful APIs",
    "WebSockets",
    "JWT Auth",
    "Microservices",
    "SOLID / OOP",
  ],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Qdrant (Vector DB)"],
  "Cloud & DevOps": ["GCP", "Docker", "Kafka", "Nginx", "Git", "GitHub", "Jenkins", "SourceTree"],
  "AI & Data": [
    "Hybrid Retrieval (TF-IDF + BGE-M3)",
    "Vector Search",
    "RAG",
    "Embeddings",
    "Google Document AI (OCR)",
  ],
  Languages: ["Java", "Python", "PHP", "JavaScript", "TypeScript"],
  Testing: ["JUnit", "Unit Testing"],
  Tools: ["JIRA", "Slack", "Postman", "Bitbucket", "Claude Code"],
};

export const experience = [
  {
    role: "Software Developer",
    company: "AutoDukan (Pragun Services)",
    companyShort: "AutoDukan",
    location: "Pune, India",
    period: "Jul 2024 — Present",
    current: true,
    metrics: [
      { value: "660K+", label: "SKUs searched" },
      { value: "<5s", label: "quote latency" },
      { value: "78.5%", label: "prod accuracy" },
      { value: "5", label: "business functions" },
    ],
    tech: ["Python", "Laravel", "FastAPI", "PostgreSQL", "Qdrant", "Gemini", "Google Document AI", "BGE", "Redis", "GCP"],
    highlights: [
      "Cut quote turnaround from ~30 minutes to under 5 seconds across a 660,000+ SKU automotive catalog by architecting a Python search engine pairing hybrid retrieval (BGE-M3 embeddings via FAISS + TF-IDF) with SymSpell, phonetic matching, and a Gemini LLM fallback — holding 78.5% per-quote accuracy in production.",
      "Cut a 4–5 hour accounting task to 15–20 minutes by building token-secured authentication and session APIs for a Tally ERP integration, enabling two-way sync and moving GST-compliant e-invoicing into the ERP's invoice-creation flow.",
      "Built an end-to-end financial ledger and business-specific payment-mapping system processing 60–70 transactions/day, giving customers and the accounts team an audit-ready view of every transaction.",
      "Delivered role-based internal tooling and dashboards for five business functions (Accounts, Sales, Logistics, Admin, Purchase) via permission-scoped Laravel MVC; cut vendor invoice reconciliation to 1–2 minutes with a Google Document AI OCR pipeline.",
      "Led a team of interns through structured code reviews and cross-functional delivery, raising code quality and shipping features on schedule.",
    ],
  },
  {
    role: "Technical Intern",
    company: "AutoDukan (Pragun Services)",
    companyShort: "AutoDukan",
    location: "Pune, India",
    period: "Dec 2023 — Jun 2024",
    current: false,
    metrics: [
      { value: "2", label: "payment gateways" },
      { value: "1", label: "insurer portal" },
      { value: "Live", label: "chat system" },
    ],
    tech: ["React", "Laravel", "Razorpay", "PayU", "REST APIs", "WebView"],
    highlights: [
      "Shipped production React checkout and payment flows with Razorpay + PayU gateway integration for subscriptions and one-time orders, Google Places autocomplete, and a responsive mobile UI with resilient loading and error states.",
      "Created dynamic discount logic adjusting pricing by customer type, region, product availability, and TAT — fully trackable from ERP admin dashboards.",
      "Built a real-time chat system connecting customers directly to the sales team to raise leads and resolve queries.",
      "Developed core RESTful APIs and a branded ICICI Lombard partner portal embedded via WebView in the insurer's mobile app.",
    ],
  },
];

export const projects = [
  {
    name: "Sync",
    subtitle: "Multi-Tenant Inventory Management System",
    description:
      "Scalable multi-tenant inventory platform with complete tenant-level isolation, JWT auth, role-based access, and a React dashboard featuring Recharts-driven analytics.",
    highlights: [
      "Architected on Java (JDK 17) / Spring Boot following microservice design patterns with complete tenant-level data isolation across shared infrastructure.",
      "Implemented secure JWT auth and role-based authorization (Admin/Employee) using Spring Security, with JUnit unit testing for business logic.",
      "Designed a normalized PostgreSQL schema with stock-movement tracking and audit logging for accurate inventory monitoring.",
      "Developed a responsive React dashboard with Recharts inventory analytics and reusable Tailwind components.",
    ],
    stack: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Recharts",
      "Spring Boot",
      "Docker",
      "PostgreSQL",
      "JWT",
      "JUnit",
    ],
    accent: "from-violet-500 to-indigo-500",
  },
  {
    name: "Citadel",
    subtitle: "Real-Time Messaging Platform",
    description:
      "Real-time chat platform on Spring Boot with WebSockets (STOMP), Redis Pub/Sub for distributed state, Kafka notifications, and a Next.js client with optimistic UI.",
    highlights: [
      "Built on Spring Boot (JDK 21) with WebSockets (STOMP) and Redis Pub/Sub for consistent distributed state across instances.",
      "Developed the chat client in Next.js (TypeScript) with live message streaming, optimistic UI updates, typing indicators, and a responsive Tailwind interface.",
      "Implemented a Kafka-based notification service with JUnit unit tests covering core message-delivery scenarios.",
      "Used PostgreSQL for relational data and MongoDB for the high-volume message stream; containerized the full stack via Docker Compose.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Spring Boot",
      "Kafka",
      "Docker",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "JWT",
      "JUnit",
    ],
    accent: "from-cyan-500 to-emerald-500",
  },
];

export const certifications = [
  {
    name: "Software Engineer Certification",
    issuer: "HackerRank",
    credentialId: "DC01C2A51C32",
  },
  {
    name: "Advanced SQL Certification",
    issuer: "HackerRank",
    credentialId: "4E449558E069",
  },
  {
    name: "Intermediate REST API Certification",
    issuer: "HackerRank",
    credentialId: "3E6748DC2746",
  },
  {
    name: "Data Science: Visualization",
    issuer: "Harvard University (edX)",
  },
  {
    name: "Introduction to Web Development with HTML, CSS & JavaScript",
    issuer: "IBM (edX)",
  },
  {
    name: "Python Basics for Data Science",
    issuer: "IBM (edX)",
  },
];

export const education = {
  degree: "B.Tech in Computer Engineering (Honours in Data Science)",
  school: "GHRIET, Pune",
  period: "2020 — 2024",
  cgpa: "8.6 / 10",
};
