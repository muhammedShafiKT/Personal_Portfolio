export const profile = {
  name: "Muhammed Shafi KT",
  firstName: "Muhammed",
  lastName: "Shafi KT",
  title: "Full Stack Developer (MERN)",
  role: "MERN Stack Developer with 1 year of hands-on experience building scalable full-stack applications with React.js, Node.js, MongoDB, and TypeScript.",
  location: "Calicut, Kerala, India",
  email: "muhammedshafikt85@gmail.com",
  phone: "+91 81378 32789",
  phoneHref: "tel:+918137832789",
  resumePath: "/assets/Muhammed_Shafi_KT_Full_Stack_Developer.pdf",
  github: "https://github.com/muhammedShafiKT",
  linkedin: "https://www.linkedin.com/in/muhammedshafikt",
  portfolioUrl: "https://muhammedshafikt-fullstack-developer.vercel.app",
};

export const facts = [
  { k: "LOCATION", v: "Calicut, Kerala, India" },
  { k: "CURRENT ROLE", v: "Full Stack Developer Intern @ Bridgeon Solutions" },
  { k: "EXPERIENCE", v: "1 Year Hands-on Experience", accent: true },
  { k: "CORE STACK", v: "React.js · Node.js · Express.js · MongoDB · TypeScript" },
  { k: "AI & SYSTEMS", v: "RAG Pipelines · pgvector · Redis · Docker · AWS" },
  { k: "EDUCATION", v: "BCA, SGOU Kerala — Expected 2027" },
  { k: "STATUS", v: "Open to opportunities", accent: true },
];

export const stackMarquee = [
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "FastAPI",
  "Python",
  "Microservices",
  "RAG & pgvector",
  "Docker",
  "Redis",
  "BullMQ",
  "AWS EC2",
  "AWS S3",
  "Cloudflare R2",
  "Nginx",
  "Socket.IO",
  "Zod",
  "OpenAI SDK",
  "Gemini",
  "Tailwind CSS",
  "Prisma",
  "GitHub Actions CI/CD",
];

export type CapabilityGroup = {
  num: string;
  categoryKey: string;
  title: string;
  icon: string;
  description: string;
  items: string[];
};

export const capabilities: CapabilityGroup[] = [
  {
    num: "01",
    categoryKey: "languages",
    title: "Languages",
    icon: "{ }",
    description: "Core programming and markup languages used across frontend, microservices, and data pipelines.",
    items: ["JavaScript", "TypeScript", "Python", "HTML5", "CSS3"],
  },
  {
    num: "02",
    categoryKey: "frontend",
    title: "Frontend Engineering",
    icon: "❖",
    description: "Component architecture, predictable state management, responsive interfaces, and search/AI discoverability.",
    items: ["React.js", "Next.js", "Redux Toolkit", "Tailwind CSS", "Recharts", "SEO", "AEO", "GEO"],
  },
  {
    num: "03",
    categoryKey: "backend",
    title: "Backend & APIs",
    icon: "⛁",
    description: "Scalable REST APIs, asynchronous schema validation, background job queues, and WebSockets.",
    items: ["Node.js", "Express.js", "FastAPI", "REST API Development", "Microservices", "Socket.IO", "BullMQ", "Zod"],
  },
  {
    num: "04",
    categoryKey: "databases",
    title: "Databases & Vector",
    icon: "◈",
    description: "Document storage, relational engines, in-memory caching, in-process analytics, and vector search.",
    items: ["MongoDB", "Mongoose", "PostgreSQL", "Prisma", "Redis", "DuckDB", "pgvector"],
  },
  {
    num: "05",
    categoryKey: "devops",
    title: "Cloud & DevOps",
    icon: "☁",
    description: "Cloud servers, distributed object storage, multi-stage Docker containerization, and automated CI/CD.",
    items: ["AWS EC2", "AWS S3", "Cloudflare R2", "Vercel", "Docker", "GitHub Actions CI/CD", "Nginx"],
  },
  {
    num: "06",
    categoryKey: "security",
    title: "Auth & Security",
    icon: "⚿",
    description: "Secure token lifecycles, organization-scoped access control, httpOnly cookies, and OAuth.",
    items: ["JWT", "Refresh Tokens", "Google OAuth", "Role-Based Access Control", "Bcrypt", "Cookie-Based Authentication"],
  },
  {
    num: "07",
    categoryKey: "ai",
    title: "AI & Analytics",
    icon: "✦",
    description: "Retrieval-augmented generation, vector embeddings, LLM orchestration, and dataset profiling.",
    items: ["RAG Pipelines", "Embeddings", "OpenAI SDK", "LLM Integration", "Data Profiling", "Dashboard Generation"],
  },
  {
    num: "08",
    categoryKey: "tools",
    title: "Tools & Integrations",
    icon: "⚙",
    description: "Version control, API testing, payment gateway workflows, media optimization, and browser automation.",
    items: ["Git", "GitHub", "Postman", "Vite", "Razorpay", "Cloudinary", "Puppeteer"],
  },
];

export type Shot = { src: string; url: string; alt: string; width?: number; height?: number };

export type ProjectArchitecture = {
  summary: string;
  pipeline: { step: string; detail: string }[];
  highlights: { title: string; desc: string }[];
};

export type EventRole = {
  name: string;
  slug: string;
  tag: string;
  desc: string;
  access: string[];
};

export type RagStage = {
  step: string;
  name: string;
  engine: string;
  code: string;
  detail: string;
};

export type CommerceModule = {
  name: string;
  detail: string;
};

export type StackTableRow = {
  area: string;
  technologies: string;
};

export type ArchitectureLane = {
  id: string;
  label: string;
  nodes: { label: string; sub?: string; tone?: "default" | "accent" | "async" }[];
};

export type ArchitectureDiagram = {
  summary: string;
  lanes: ArchitectureLane[];
};

export type Project = {
  index: string;
  name: string;
  badge?: string;
  year: string;
  tagline: string;
  liveUrl?: string;
  githubUrl: string;
  shots?: Shot[];
  architecture?: ProjectArchitecture;
  architectureDiagram?: ArchitectureDiagram;
  roles?: EventRole[];
  ragStages?: RagStage[];
  commerceModules?: CommerceModule[];
  metrics?: { label: string; value: string }[];
  overview?: string;
  problem?: string;
  solution?: string;
  features: string[];
  flow?: string[];
  decisions: { label: string; detail: string }[];
  decisionsTitle?: string;
  authDeployment?: string;
  deploymentTitle?: string;
  stackTable?: StackTableRow[];
  stack: string[];
};

export const projects: Project[] = [
  {
    index: "01 / AI DATA ANALYTICS PLATFORM",
    name: "InsightFlow",
    badge: "Solo Product",
    year: "2026",
    tagline: "Turns raw CSV and Excel datasets into interactive analytics dashboards via an automated background processing pipeline.",
    liveUrl: "https://insightflow-ai88.vercel.app",
    githubUrl: "https://github.com/muhammedShafiKT/Insights-Flow-AI",
    metrics: [
      { label: "Query Execution", value: "DuckDB in R2" },
      { label: "Background Queue", value: "Redis + BullMQ" },
      { label: "Live Telemetry", value: "Socket.IO" },
      { label: "Intelligence", value: "OpenAI SDK" },
    ],
    shots: [
      { src: "/assets/insightflow-hero.png", url: "insightflow-ai88.vercel.app/home", alt: "InsightFlow landing page — AI-powered data analytics for the modern enterprise", width: 800, height: 405 },
      { src: "/assets/insightflow-datasets.png", url: "insightflow-ai88.vercel.app/datasets", alt: "InsightFlow dataset ingestion screen with drag-and-drop upload", width: 800, height: 405 },
      { src: "/assets/insightflow-dashboard.png", url: "insightflow-ai88.vercel.app/datasets/.../dashboard", alt: "InsightFlow operational intelligence dashboard with generated charts", width: 800, height: 403 },
      { src: "/assets/insightflow-chat.png", url: "insightflow-ai88.vercel.app/chat/...", alt: "InsightFlow AI chat interface answering questions about an uploaded dataset", width: 800, height: 401 },
    ],
    problem: "Transforming raw, unstructured datasets into executive-ready dashboards traditionally demands manual cleaning, SQL authoring, schema guesswork, and manual chart design.",
    solution: "Built a multi-stage analytics pipeline that ingests datasets, profiles distributions, validates schema integrity, and automatically generates interactive dashboards alongside a conversational AI assistant.",
    features: [
      "Built a multi-stage analytics pipeline for dataset ingestion, profiling, validation, and interactive dashboard generation",
      "Implemented DuckDB-based analytics querying large datasets directly from Cloudflare R2 without heavy disk download overhead",
      "Integrated Redis and BullMQ background processing to keep the API server responsive during heavy jobs",
      "Real-time job progress and status updates streamed directly to the frontend via Socket.IO",
      "Automated server-side PDF report generation using headless Puppeteer",
      "Natural-language Q&A and dataset interrogation powered by OpenAI SDK and LLM integration",
    ],
    flow: ["React · Vercel", "Express API · AWS EC2", "BullMQ / Redis Queue", "DuckDB over Cloudflare R2", "MongoDB Job State", "Socket.IO Real-Time Stream"],
    decisions: [
      { label: "DuckDB over Cloudflare R2", detail: "Executes columnar queries directly on remote objects, avoiding high memory footprint on the API server" },
      { label: "Redis + BullMQ Queue", detail: "Decouples resource-intensive dataset profiling and PDF compilation into isolated background workers" },
      { label: "Socket.IO WebSockets", detail: "Streams live ingestion percentages and step transitions without client polling overhead" },
    ],
    authDeployment: "Cookie-based JWT authentication with Google OAuth. Express backend deployed on AWS EC2 behind Nginx reverse proxy; React frontend deployed on Vercel.",
    stack: ["React.js", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "DuckDB", "Redis", "BullMQ", "Socket.IO", "Cloudflare R2", "AWS", "OpenAI SDK", "Puppeteer"],
  },
  {
    index: "02 / EVENT & VENUE MANAGEMENT PLATFORM",
    name: "EventOS",
    badge: "Team Project",
    year: "2026",
    tagline: "Comprehensive multi-role event ecosystem supporting venue booking, ticketing, check-in, certificates, and a RAG chatbot.",
    liveUrl: "https://eventapp-psi.vercel.app",
    githubUrl: "https://github.com/eventsos03-star/eventapp",
    metrics: [
      { label: "Stakeholder Roles", value: "4 Distinct RBAC Tiers" },
      { label: "Validation Engine", value: "Strict Zod Schemas" },
      { label: "Containerization", value: "Docker Dev/Prod" },
      { label: "Cloud Storage", value: "AWS S3 Assets" },
    ],
    roles: [
      {
        name: "Event Organizers",
        slug: "organizer",
        tag: "Event Creation & Lifecycle",
        desc: "Create and publish events, manage venue bookings, configure ticketing tiers, monitor live attendance, and issue certificates.",
        access: ["Event Module Creation", "Zod-Validated Ticket Tiers", "Automated Certificate Issuance", "Attendee Check-in Dashboard"],
      },
      {
        name: "Venue Owners",
        slug: "venue",
        tag: "Facility & Booking Control",
        desc: "List venues, manage availability calendars, approve reservation requests from organizers, and set capacity limits.",
        access: ["Venue Management", "Reservation Approvals", "Availability Slot Grid", "Capacity & Amenity Controls"],
      },
      {
        name: "Attendees",
        slug: "attendee",
        tag: "Ticketing & RAG AI Assistant",
        desc: "Discover events, purchase tickets, check in with QR validation, download certificates, and query event details via RAG AI.",
        access: ["Ticket Purchase & QR", "Certificate Downloads", "RAG Chatbot Assistant", "Real-time Notifications"],
      },
      {
        name: "Platform Admins",
        slug: "admin",
        tag: "Governance & RBAC Matrix",
        desc: "Full administrative dashboard controls, organization-based role management, platform analytics, and event approvals.",
        access: ["System-wide Event Controls", "Organization RBAC Enforcement", "User & Role Moderation", "Audit & Analytics Logs"],
      },
    ],
    architecture: {
      summary: "Multi-Role Architecture with Modular Event Services, Secure RBAC, and AI Retrieval",
      pipeline: [
        { step: "User Authentication", detail: "JWT with secure httpOnly cookie storage + Google OAuth sign-in" },
        { step: "Role-Based Routing", detail: "Strict access control across 4 roles: Organizers, Venue Owners, Attendees, Admins" },
        { step: "Event Engine", detail: "Full lifecycle: scheduling, venue reservation, ticketing, attendance check-in, certificates" },
        { step: "RAG Assistant", detail: "Embedded knowledge chatbot answering attendee and organizer questions in real time" },
        { step: "Docker & CI/CD", detail: "Containerized development and production stages with automated pipeline deployment" },
      ],
      highlights: [
        { title: "Event Module Ownership", desc: "Built the complete Event module: data model, Zod validation, service layer, controller, and REST routes" },
        { title: "Admin Management", desc: "Extended admin control plane with real-time event oversight, approvals, and platform metrics" },
        { title: "Dockerized Architecture", desc: "Created multi-stage Dockerfiles for dev and production with automated CI/CD integration" },
      ],
    },
    problem: "Coordinating events across multiple stakeholder roles (venue managers, organizers, attendees, and admins) often creates fragmented workflows across ticketing, booking, validation, and attendee support.",
    solution: "Contributed to a production-grade multi-role event and venue platform built with Next.js, Node.js/Express, MongoDB, Docker, AWS S3, and an integrated RAG chatbot for real-time attendee queries.",
    features: [
      "Contributed to a multi-role platform (organizers, venue owners, attendees, admins) covering venue booking, ticketing, check-in, certificates, and a RAG-powered chatbot",
      "Built the Event module end to end: data model, Zod schema validation, service logic, controller, and REST routes",
      "Extended and customized the admin dashboard with complete event management and lifecycle controls",
      "Integrated JWT (httpOnly cookie) and Google OAuth authentication with organization-based role access control",
      "Dockerized the backend with multi-stage development and production images, integrated with CI/CD",
      "Connected AWS S3 for secure storage and delivery of event assets and attendee certificates",
    ],
    flow: ["Next.js / React UI", "Express REST API", "Zod Validation Layer", "MongoDB + AWS S3", "RAG Chatbot Service", "Docker / CI/CD"],
    decisions: [
      { label: "Organization-Based RBAC", detail: "Rigorous authorization matrix ensuring venue owners, organizers, attendees, and admins have strictly scoped permissions" },
      { label: "httpOnly Cookie JWT + Google OAuth", detail: "Eliminates token exposure in client-side storage, guarding against XSS while simplifying user onboarding" },
      { label: "Multi-Stage Docker Images", detail: "Separated development hot-reloading from lean, hardened production runtime images" },
    ],
    authDeployment: "JWT (httpOnly cookie) and Google OAuth with organization-based role access. Media and certificates stored in AWS S3. Backend fully Dockerized with CI/CD deployment pipelines.",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Express.js", "MongoDB", "Zod", "Docker", "AWS S3", "Google OAuth", "RAG", "CI/CD"],
  },
  {
    index: "03 / RAG KNOWLEDGE PLATFORM",
    name: "KnowledgeHub",
    badge: "AI & Microservice Architecture",
    year: "2026",
    tagline: "Document-to-RAG knowledge pipeline coupling dense vector similarity in PostgreSQL/pgvector with a Python FastAPI AI microservice.",
    githubUrl: "https://github.com/muhammedShafiKT/KnowledgeHub",
    metrics: [
      { label: "Vector Search", value: "pgvector in PostgreSQL" },
      { label: "AI Microservice", value: "Python FastAPI" },
      { label: "Database Layer", value: "Prisma ORM" },
      { label: "LLM Synthesis", value: "Google Gemini" },
    ],
    ragStages: [
      {
        step: "01",
        name: "Document Ingestion & Text Chunking",
        engine: "Next.js / Node.js Engine",
        code: "extractText(doc) -> semanticChunker({ size: 512, overlap: 64 })",
        detail: "Parses complex documents, cleans text artifacts, and partitions content into semantically coherent overlapping windows.",
      },
      {
        step: "02",
        name: "FastAPI Vector Embeddings",
        engine: "Python FastAPI AI Service",
        code: "POST /api/v1/embed -> compute_dense_embeddings(chunks)",
        detail: "Asynchronous Python FastAPI microservice receives chunk arrays and generates dense high-dimensional vector representations.",
      },
      {
        step: "03",
        name: "pgvector Indexing & Similarity",
        engine: "PostgreSQL + Prisma",
        code: "SELECT *, 1 - (embedding <=> query_vec) AS similarity ORDER BY similarity DESC LIMIT 5",
        detail: "Performs cosine similarity distance vector retrieval inside PostgreSQL via pgvector with HNSW index indexing.",
      },
      {
        step: "04",
        name: "Gemini Synthesis & Grounding",
        engine: "Google Gemini LLM",
        code: "gemini.generateContent({ prompt: query, context: matchedVectors })",
        detail: "Augments the prompt context with top matched vector records, returning hallucination-resistant, verified technical answers.",
      },
    ],
    architecture: {
      summary: "Document Ingestion, Semantic Vector Indexing, and FastAPI Microservice Architecture",
      pipeline: [
        { step: "Document Ingestion", detail: "Automated extraction and intelligent chunking of text from raw documents" },
        { step: "FastAPI AI Microservice", detail: "Dedicated Python service running high-throughput embedding calculations" },
        { step: "pgvector Indexing", detail: "Dense vector embeddings stored in PostgreSQL via pgvector and Prisma ORM" },
        { step: "Semantic Search", detail: "Cosine distance vector similarity retrieval for high-relevance context matching" },
        { step: "Gemini Synthesis", detail: "Google Gemini LLM context integration generating grounded, accurate answers" },
      ],
      highlights: [
        { title: "Document-to-RAG Pipeline", desc: "Automated text extraction, semantic chunking, embedding generation, and vector indexing" },
        { title: "Python FastAPI Service", desc: "High-performance async microservice for embeddings and vector similarity queries" },
        { title: "pgvector + PostgreSQL", desc: "Unified relational and vector storage using pgvector with type-safe Prisma schema" },
      ],
    },
    problem: "Traditional keyword search fails on complex, multi-format knowledge bases, causing users to miss vital documentation or LLMs to hallucinate answers without context.",
    solution: "Engineered an end-to-end document-to-RAG pipeline using PostgreSQL and pgvector for high-dimensional vector storage, coordinated through a Python FastAPI AI microservice and Google Gemini LLM.",
    features: [
      "Built a document-to-RAG pipeline for text extraction, chunking, embedding generation, and vector storage using PostgreSQL/pgvector",
      "Developed a Python FastAPI AI microservice for embeddings and semantic retrieval, integrated with the Node.js backend",
      "Implemented vector similarity search using PostgreSQL's pgvector extension managed through Prisma ORM",
      "Engineered hybrid microservice communication between Next.js/Node.js application layer and Python AI services",
      "Integrated Google Gemini LLM for hallucination-resistant, context-grounded document summarization and Q&A",
    ],
    flow: ["Document Ingestion", "Text Extraction & Chunking", "FastAPI AI Microservice", "PostgreSQL + pgvector", "Semantic Similarity Query", "Google Gemini LLM"],
    decisions: [
      { label: "PostgreSQL + pgvector", detail: "Eliminates third-party hosted vector database lock-in by co-locating relational metadata and vector embeddings in PostgreSQL" },
      { label: "Python FastAPI AI Microservice", detail: "Isolates machine learning computations and embedding pipelines into a lightweight, high-performance async Python service" },
      { label: "Prisma ORM", detail: "Guarantees end-to-end type safety, reliable relational migrations, and clean schema governance" },
    ],
    authDeployment: "Hybrid architecture: TypeScript/Node.js backend interfacing with a Python FastAPI microservice. PostgreSQL database with pgvector extension.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "pgvector", "FastAPI", "Python", "Gemini"],
  },
  {
    index: "04 / FULL STACK E-COMMERCE PLATFORM",
    name: "Luxora",
    badge: "Full-Stack Commerce",
    year: "2026",
    tagline: "Production-ready e-commerce platform with product catalog management, dynamic coupon engine, and Razorpay checkout.",
    liveUrl: "https://luxoraaa.vercel.app",
    githubUrl: "https://github.com/muhammedShafiKT/E-commerce-frontend-backened-",
    metrics: [
      { label: "Payment Gateway", value: "Razorpay (Cards/UPI/COD)" },
      { label: "Access Control", value: "Superadmin / Admin / User" },
      { label: "Media Pipeline", value: "Cloudinary CDN" },
      { label: "Cart & Wishlist", value: "Independent Collections" },
    ],
    commerceModules: [
      { name: "Three-Tier RBAC", detail: "Rigorous authorization separating Customers, Admins, and Superadministrators across all endpoints." },
      { name: "Dynamic Coupon Engine", detail: "Calculates percentage and flat-rate discounts with usage quota validation and expiry triggers." },
      { name: "Razorpay Checkout", detail: "Production payment flows with webhook confirmations supporting Cards, UPI, and Cash-on-Delivery." },
      { name: "Cloudinary CDN", detail: "Automatic image transformation, responsive thumbnail compression, and fast global CDN asset delivery." },
    ],
    shots: [
      { src: "/assets/luxora-home.png", url: "luxoraaa.vercel.app", alt: "Luxora storefront home page — online store of furniture inspired by nature", width: 800, height: 406 },
      { src: "/assets/luxora-products.png", url: "luxoraaa.vercel.app/products", alt: "Luxora product grid with wooden furniture pieces", width: 800, height: 407 },
      { src: "/assets/luxora-product-detail.png", url: "luxoraaa.vercel.app/products/...", alt: "Luxora product detail page for a sculptural curved wooden bookshelf", width: 800, height: 405 },
      { src: "/assets/luxora-checkout.png", url: "luxoraaa.vercel.app/detailsandpayment", alt: "Luxora checkout page with delivery details, coupon code, and payment method", width: 1600, height: 803 },
      { src: "/assets/luxora-orders.png", url: "luxoraaa.vercel.app/orders", alt: "Luxora order history page showing order status", width: 1600, height: 805 },
    ],
    problem: "Building a production e-commerce store requires robust inventory state management, reliable coupon logic, secure payment processing, and multi-tier role authorization without payment or cart discrepancies.",
    solution: "Architected a full-featured e-commerce platform featuring catalog management, persistent cart and wishlist collections, a flexible coupon engine, Razorpay payments, and a three-tier administrative dashboard.",
    features: [
      "Built an e-commerce platform with product management, cart, wishlist, coupons, role-based authorization, and admin dashboard",
      "Integrated JWT (httpOnly cookie) and Google OAuth authentication with role-based access control (superadmin, admin, user)",
      "Secure payment processing via Razorpay supporting card, UPI, and Cash-on-Delivery (COD) flows",
      "Cloudinary media management for optimized, responsive product image delivery and CDN caching",
      "Custom coupon engine supporting percentage and flat discounts, usage quotas, and expiration rules",
    ],
    flow: ["React Frontend · Vercel", "Express REST API", "MongoDB Collections", "Cloudinary Media CDN", "Razorpay Payment Gateway"],
    decisions: [
      { label: "Three-Tier RBAC", detail: "Provides strict authorization boundaries separating customers, administrators, and superadmins across all endpoints" },
      { label: "Decoupled Cart & Wishlist", detail: "Maintained as independent MongoDB collections with optimistic frontend synchronization for resilient checkout" },
      { label: "Cloudinary Image Pipeline", detail: "Automatic compression and thumbnail delivery offloading server bandwidth and improving mobile load times" },
    ],
    authDeployment: "JWT authentication with Google OAuth and role-based authorization. Frontend deployed on Vercel, Express REST API with MongoDB and Cloudinary.",
    stack: ["React.js", "Redux Toolkit", "Node.js", "Express.js", "MongoDB", "Razorpay", "Cloudinary"],
  },
  {
    index: "05 / MICROSERVICES BILLING SYSTEM",
    name: "Mini Billing System",
    badge: "Microservices · Practical Assessment",
    year: "2026",
    tagline: "A full-stack billing application built on microservices, developed for the Kabani Tech Round 2 practical assessment.",
    githubUrl: "https://github.com/muhammedShafiKT/assessment-billing-system",
    metrics: [
      { label: "Architecture", value: "Microservices + Gateway" },
      { label: "Async Queue", value: "Redis + BullMQ" },
      { label: "Live Updates", value: "Socket.IO" },
      { label: "Deployment", value: "Docker on AWS EC2" },
    ],
    overview: "A full-stack billing application built on microservices, developed for the Kabani Tech Round 2 practical assessment. Users can manage customers, create invoices, track payments and receive real-time notifications. It is containerized with Docker and deployed on AWS EC2.",
    architectureDiagram: {
      summary: "The frontend talks only to an API gateway, which routes requests to separate services. A background worker processes queued jobs so invoice requests do not wait on notification handling.",
      lanes: [
        {
          id: "request-path",
          label: "Request path",
          nodes: [
            { label: "Browser", sub: "Client UI" },
            { label: "Nginx", sub: "Reverse Proxy" },
            { label: "Next.js frontend", sub: "Next.js 15" },
            { label: "API Gateway", sub: "Single Entry Point", tone: "accent" },
            { label: "Auth Service / Billing Service", sub: "Express Services", tone: "accent" },
            { label: "MongoDB Atlas", sub: "Mongoose" },
          ],
        },
        {
          id: "notification-path",
          label: "Notification path",
          nodes: [
            { label: "Billing Service", sub: "Enqueues Job", tone: "accent" },
            { label: "Redis (BullMQ)", sub: "Job Queue", tone: "async" },
            { label: "Worker", sub: "Async Processing", tone: "async" },
            { label: "Redis", sub: "Pub / Event Relay", tone: "async" },
            { label: "API Gateway (Socket.IO)", sub: "JWT Handshake", tone: "accent" },
            { label: "Browser", sub: "Live Notification" },
          ],
        },
      ],
    },
    features: [
      "Authentication: registration and login with JWT access tokens and refresh cookie rotation.",
      "Customers: searchable directory with create and edit. A customer with invoices cannot be deleted.",
      "Invoices: line items, Paid and Unpaid filters, printable detail view, and editing locked once paid.",
      "Dashboard: summary cards, paid versus unpaid revenue, and recent invoices.",
      "Notifications: live updates when an invoice is created.",
      "Interface: responsive layout with light and dark mode, redesigned using Google Stitch design tokens.",
    ],
    decisionsTitle: "Engineering Highlights",
    decisions: [
      {
        label: "Accurate money handling",
        detail: "amounts are converted to integer cents and all totals are calculated on the backend, avoiding floating-point rounding errors.",
      },
      {
        label: "Safe retries",
        detail: "notification jobs retry up to three times with exponential backoff, and the worker checks for an existing record to avoid duplicates.",
      },
      {
        label: "Secured real-time channel",
        detail: "the gateway verifies the JWT during the Socket.IO handshake and sends each user only their own events.",
      },
    ],
    deploymentTitle: "Deployment",
    authDeployment: "A push to the main branch triggers GitHub Actions, which builds the Docker images and pushes them to Docker Hub. It then connects to the EC2 server over SSH to pull and start them. Nginx is the public entry point and also proxies WebSocket traffic.",
    stackTable: [
      { area: "Frontend", technologies: "Next.js 15, Tailwind CSS, Axios, Socket.IO client" },
      { area: "Backend", technologies: "Node.js, Express, MongoDB Atlas, Mongoose" },
      { area: "Messaging", technologies: "Redis, BullMQ, Socket.IO" },
      { area: "DevOps", technologies: "Docker, Docker Compose, GitHub Actions, Docker Hub, AWS EC2, Nginx, Certbot" },
    ],
    stack: [
      "Next.js 15",
      "Tailwind CSS",
      "Axios",
      "Socket.IO client",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Mongoose",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "Docker Hub",
      "AWS EC2",
      "Nginx",
      "Certbot",
    ],
  },
  {
    index: "06 / DEVELOPER PORTFOLIO",
    name: "Personal Portfolio",
    badge: "Next.js · SEO / AEO / GEO",
    year: "2026",
    tagline: "This portfolio site — a fast, responsive Next.js 14 App Router site with custom light/dark theming, interactive case studies, and structured SEO, AEO, and GEO.",
    liveUrl: "https://muhammedshafikt-fullstack-developer.vercel.app",
    githubUrl: "https://github.com/muhammedShafiKT/Personal_Portfolio",
    metrics: [
      { label: "Framework", value: "Next.js 14 App Router" },
      { label: "Language", value: "TypeScript 5" },
      { label: "Styling", value: "Vanilla CSS Tokens" },
      { label: "Discoverability", value: "SEO · AEO · GEO" },
    ],
    overview: "Personal developer portfolio for Muhammed Shafi KT, built with Next.js 14 (App Router), React 18, TypeScript, and custom CSS design tokens without external UI or animation frameworks. All profile, skill, project, timeline, and FAQ content is driven from a single typed source of truth in lib/data.ts, paired with semantic HTML, JSON-LD structured data, XML sitemap, robots.txt, and an llms.txt summary.",
    features: [
      "Light and dark theme toggle persisted in localStorage with prefers-color-scheme fallback and a pre-paint initialization script.",
      "Interactive project case studies supporting screenshot carousels with a keyboard-accessible lightbox, stakeholder role tabs, RAG stage simulation, and architecture lane diagrams.",
      "Filterable technical skills bento grid, animated terminal preview with one-click session copy, scroll progress indicator, and clipboard email copy toast.",
      "SEO setup with canonical URL, unique metadata, static 1200×630 Open Graph image, Twitter card metadata, SVG icon, sitemap.xml, and robots.txt.",
      "AEO and GEO support with a visible FAQ section, matching JSON-LD @graph (Person, WebSite, ProfilePage, FAQPage, and project entries), llms.txt, and crawler rules permitting search and AI bots.",
      "Responsive layout with skip link, ARIA landmarks and tab states, descriptive image alt text, explicit image dimensions, and prefers-reduced-motion support.",
    ],
    decisionsTitle: "Engineering Highlights",
    decisions: [
      {
        label: "Zero extra runtime UI libraries",
        detail: "Uses only next, react, and react-dom in production dependencies; scroll reveals, theme tokens, and interactive widgets rely on native browser APIs and CSS.",
      },
      {
        label: "Single source of truth",
        detail: "Profile details, skills, project case studies, career timeline, and FAQ answers all live in lib/data.ts, keeping visible sections and JSON-LD structured data aligned.",
      },
      {
        label: "Font and layout optimization",
        detail: "Loads Inter, Space Grotesk, and JetBrains Mono via next/font/google with optional display to prevent font-swap layout shifts, lazy-loads offscreen screenshots with explicit dimensions, and renders full content statically.",
      },
    ],
    deploymentTitle: "Architecture & Deployment",
    authDeployment: "Built as a statically pre-rendered Next.js 14 App Router application with TypeScript strict configuration and hosted on Vercel, serving the PDF CV directly from /assets/Muhammed_Shafi_KT_Full_Stack_Developer.pdf.",
    stackTable: [
      { area: "Framework & Runtime", technologies: "Next.js 14 (App Router), React 18, TypeScript 5" },
      { area: "Styling & Fonts", technologies: "Vanilla CSS custom properties, next/font/google (Inter, Space Grotesk, JetBrains Mono)" },
      { area: "Search & AI Discovery", technologies: "Next.js Metadata API, JSON-LD (@graph), Open Graph image route, sitemap.xml, robots.txt, llms.txt" },
      { area: "Hosting & Source", technologies: "Vercel, Git & GitHub" },
    ],
    stack: [
      "Next.js 14",
      "React 18",
      "TypeScript",
      "HTML5",
      "CSS3",
      "JSON-LD",
      "SEO",
      "AEO",
      "GEO",
      "Vercel",
    ],
  },
];

export type TimelineItem = {
  date: string;
  role: string;
  org: string;
  badge?: string;
  desc?: string[];
  techPills?: string[];
};

export const timeline: TimelineItem[] = [
  {
    date: "NOV 2025 — PRESENT",
    role: "Full Stack Developer Intern",
    org: "Bridgeon Solutions · Kerala, India",
    badge: "Current Role",
    techPills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT Auth"],
    desc: [
      "Developed scalable web application features using React.js, Node.js, Express.js, and MongoDB.",
      "Designed and integrated secure REST APIs with JWT authentication and MongoDB.",
      "Built reusable backend modules, optimized application performance, and maintained existing features.",
    ],
  },
  {
    date: "EXPECTED GRADUATION: 2027",
    role: "Bachelor of Computer Applications (BCA)",
    org: "Sree Narayana Guru Open University (SGOU) · Kerala, India",
    badge: "Education",
    techPills: ["Data Structures", "Database Systems", "Software Engineering", "Web Architecture"],
    desc: [
      "Comprehensive coursework in software engineering, database design, algorithms, computer networks, and modern web application development.",
    ],
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "Who is Muhammed Shafi KT (Shafi)?",
    answer:
      "Muhammed Shafi KT is a Full Stack Developer (MERN) based in Calicut, Kerala, India, with 1 year of hands-on experience building scalable web applications with React.js, Next.js, Node.js, Express.js, MongoDB, and TypeScript. He currently works as a Full Stack Developer Intern at Bridgeon Solutions and is pursuing a BCA at Sree Narayana Guru Open University (SGOU), expected to graduate in 2027.",
  },
  {
    question: "What does Muhammed Shafi KT build?",
    answer:
      "He builds full-stack web applications, REST APIs, microservices, real-time systems, and AI-powered features. His featured projects include InsightFlow (an AI-powered data analytics platform), EventOS (a multi-role event and venue management platform), KnowledgeHub (a document-to-RAG knowledge platform), Luxora (a full-stack e-commerce platform), a microservices-based Mini Billing System, and this Next.js portfolio.",
  },
  {
    question: "What is Shafi's core technical stack?",
    answer:
      "His primary stack covers JavaScript, TypeScript, and Python; React.js, Next.js, Redux Toolkit, and Tailwind CSS on the frontend; Node.js, Express.js, FastAPI, Socket.IO, BullMQ, and Zod on the backend; MongoDB, PostgreSQL, Prisma, Redis, DuckDB, and pgvector for data; and Docker, AWS EC2/S3, Cloudflare R2, Nginx, GitHub Actions CI/CD, and Vercel for cloud and deployment.",
  },
  {
    question: "Does Shafi have experience with AI and RAG pipelines?",
    answer:
      "Yes. He has built document-to-RAG pipelines covering text extraction, chunking, embedding generation, and vector similarity search using PostgreSQL with pgvector, Python FastAPI microservices, Google Gemini, and the OpenAI SDK, as well as dataset profiling and automated dashboard generation in InsightFlow.",
  },
  {
    question: "Where is Shafi located, and is he open to opportunities?",
    answer:
      "Muhammed Shafi KT is based in Calicut, Kerala, India, and is open to Full Stack Developer (MERN), backend, and AI-integration engineering roles.",
  },
  {
    question: "How can I contact Shafi or view his resume?",
    answer:
      "You can email him at muhammedshafikt85@gmail.com, call +91 81378 32789, connect on GitHub (github.com/muhammedShafiKT) or LinkedIn (linkedin.com/in/muhammedshafikt), or download his latest CV PDF directly from this portfolio.",
  },
];

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#capabilities", label: "Skills" },
  { href: "#work", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export const terminalLines = [
  { p: "$", k: "whoami" },
  { out: "muhammed_shafi_kt — Full Stack Developer (MERN)" },
  { p: "$", k: "cat current_role.json" },
  { out: '{\n  "role": "Full Stack Developer Intern",\n  "company": "Bridgeon Solutions",\n  "experience": "1 year hands-on experience"\n}' },
  { p: "$", k: "stack --primary" },
  { out: "React.js · Next.js · Node.js · Express.js · MongoDB · TypeScript" },
  { p: "$", k: "ai --capabilities" },
  { out: "RAG pipelines · pgvector · embeddings · OpenAI SDK · Gemini · DuckDB" },
  { p: "$", k: "status ./availability" },
  { out: "Open to full-stack & MERN engineering opportunities" },
];
