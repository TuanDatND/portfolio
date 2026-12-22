export type ProjectId = "memora" | "omnipos" | "polaris" | "kitchen-hub";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: ProjectId;
  title: string;
  subtitle: string;
  category: string;
  period: string;
  role: string;
  span: "c7" | "c5";
  accentGradient: string;
  tagline: string;
  summary: string;
  metrics: ProjectMetric[];
  highlights: string[];
  tech: string[];
  github?: string;
  repoNote?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  product?: string;
  period: string;
  location: string;
  type: "work" | "education";
  badge: string;
  accentGradient: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

export interface CraftPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  gradient: string;
  rotation: number;
  skills: string[];
  proof: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
}

export const PROFILE = {
  fullName: "Nguyễn Đình Tuấn Đạt",
  displayName: "Tuan Dat",
  monogram: "TD",
  headline: "Software Engineer Intern · Java Backend",
  eyebrow: "JAVA BACKEND · DISTRIBUTED SYSTEMS · HCMC",
  location: "Ho Chi Minh City, Vietnam",
  roles: [
    "Java Backend Engineer",
    "Distributed Systems Builder",
    "Cloud & DevOps Practitioner",
    "Spring Boot Specialist",
  ],
  bio: "Software Engineering student building and operating production Java/Spring Boot backends — focused on event-driven architecture, transactional consistency, concurrency control, and cloud infrastructure.",
  email: "tuandatnd.dev@gmail.com",
  phone: "+84 799 730 205",
  github: "https://github.com/TuanDatND",
  linkedin: "https://www.linkedin.com/in/tuandatnguyendinh/",
  availability: "Available for Java Backend Internship",
  education: {
    school: "FPT University Campus HCM",
    degree: "Bachelor of Software Engineering",
    period: "Sep 2023 – Sep 2027",
    gpa: "3.5 / 4.0",
    award: "Top 100 Student Achievement Award (Summer 2025)",
    languages: "Vietnamese (Native) · English (VSTEP B2)",
  },
};

export const PROJECTS: Project[] = [
  {
    id: "memora",
    title: "Memora",
    subtitle: "Event-Driven RAG Document Knowledge Platform",
    category: "Distributed Systems · Microservices",
    period: "Oct 2026 – Present",
    role: "Backend Developer · Personal Project",
    span: "c7",
    accentGradient:
      "radial-gradient(circle at 75% 25%, rgba(137,170,204,0.38) 0%, transparent 45%), linear-gradient(155deg, #101d33 0%, #090d16 58%, #181529 100%)",
    tagline:
      "4-microservice RAG platform with Transactional Outbox, Kafka retry/DLT, Hybrid Search (RRF), and Java 25 Virtual Threads.",
    summary:
      "Designed an end-to-end event-driven knowledge platform capable of asynchronously ingesting large PDFs, running workspace-isolated hybrid semantic + full-text retrieval, and streaming LLM answers with resilient circuit breaking and O(1) cache invalidation.",
    metrics: [
      { value: "99.4%", label: "Cache latency drop (1.53s → 9ms)" },
      { value: "~61 ms", label: "Warm hybrid RRF retrieval" },
      { value: "0% err", label: "2,248 k6 reqs · 35.1 req/s" },
      { value: "9.4 s", label: "260-page PDF (267 chunks)" },
    ],
    highlights: [
      "Architected a 4-microservice RAG platform using MinIO presigned URLs, Transactional Outbox, and Apache Kafka (retry/DLT) for asynchronous document ingestion; parsed and indexed a 260-page PDF (267 chunks) into pgvector in 9.4 seconds.",
      "Engineered workspace-isolated Hybrid Search combining pgvector HNSW semantic search and PostgreSQL GIN full-text search via Reciprocal Rank Fusion (RRF), achieving ~61 ms warm retrieval latency with passage-level citations and direct PDF page links.",
      "Implemented SSE token streaming on Java 25 Virtual Threads, request idempotency, and Redis Q&A caching with O(1) workspace-version invalidation, cutting repeat-query latency by 99.4% (1.53 s to 9 ms).",
      "Built a custom API Gateway (Redis sliding-window rate limiting) and hardened LLM orchestration with Resilience4j circuit breaker, timeout, and extractive fallback; sustained 35.1 req/s across 25 concurrent users at 285 ms p95 latency and 0% errors over 2,248 k6 requests.",
      "Validated concurrency correctness and backend reliability through 42 passing unit and Testcontainers integration tests, including duplicate-free outbox publishing across 10 workers and request deduplication under 20 concurrent requests.",
    ],
    tech: [
      "Java 25",
      "Spring Boot 4",
      "Apache Kafka",
      "PostgreSQL 16 (pgvector)",
      "Redis",
      "MinIO",
      "Resilience4j",
      "Flyway",
      "JUnit 5",
      "Testcontainers",
      "Docker",
      "Kubernetes",
      "Prometheus",
      "Grafana",
      "Zipkin",
      "k6",
    ],
    github: "https://github.com/TuanDatND/memora",
  },
  {
    id: "omnipos",
    title: "OmniPOS",
    subtitle: "Offline-First F&B Point-of-Sale Platform",
    category: "Production Backend · FangPub",
    period: "Jul 2026 – Nov 2026",
    role: "Full-stack Developer (Backend-focused, Full-time)",
    span: "c5",
    accentGradient:
      "radial-gradient(circle at 25% 25%, rgba(245,160,90,0.28) 0%, transparent 45%), linear-gradient(155deg, #1a1f2e 0%, #0b0e14 60%, #261820 100%)",
    tagline:
      "Live restaurant POS across 58 tables processing 4,576 invoices with idempotent offline replay and optimistic locking.",
    summary:
      "Built and operated an offline-first tablet POS for live F&B operations at FangPub. Focused on transactional data consistency across table sessions, orders, bills, and payments, plus resilient offline sync and native multi-printer USB integration.",
    metrics: [
      { value: "4,576", label: "Live production invoices" },
      { value: "58", label: "Active restaurant tables" },
      { value: "~70", label: "Orders per 6-hour shift" },
      { value: "3 USB", label: "Kitchen & receipt printers" },
    ],
    highlights: [
      "Built and operated an offline-first tablet POS backed by Spring Boot and SQLite across 58 tables in live restaurant operations, processing 4,576 invoices (~70 orders per 6-hour shift).",
      "Designed retry-safe synchronization using client-generated UUIDs and idempotency keys to prevent duplicate payment and item-void records during offline replays.",
      "Maintained data consistency across the table session → order → bill → payment lifecycle using database transactions and JPA optimistic locking.",
      "Resolved N+1 query issues using JPA EntityGraph, managed database schema evolution with Flyway, and implemented JWT authentication, RBAC, manager-approved voids, and append-only audit logs.",
      "Developed an Android Kotlin native module supporting three USB kitchen and receipt printers from a single ordering tablet; deployed the backend on Azure App Service and Azure SQL with GitHub Actions CI/CD.",
    ],
    tech: [
      "Java 25",
      "Spring Boot",
      "Spring Security",
      "JPA / Hibernate",
      "Azure SQL",
      "SQLite",
      "React Native",
      "Kotlin",
      "Flyway",
      "GitHub Actions",
      "Azure App Service",
    ],
    repoNote: "Private Production System · FangPub",
  },
  {
    id: "polaris",
    title: "Polaris",
    subtitle: "Multi-tenant Container Control Plane",
    category: "Concurrency · Infrastructure",
    period: "May 2026 – Oct 2026",
    role: "Backend Developer · Personal Project",
    span: "c5",
    accentGradient:
      "radial-gradient(circle at 70% 70%, rgba(78,133,191,0.34) 0%, transparent 48%), linear-gradient(160deg, #131b26 0%, #0a0d12 65%, #162336 100%)",
    tagline:
      "Desired-state container control plane with PostgreSQL SKIP LOCKED reconciliation queue, lease heartbeats, and quota locking.",
    summary:
      "A Spring Boot control plane for provisioning and managing multi-tenant Docker containers safely under heavy concurrency — featuring stale-worker fencing, lease recovery, and strict per-tenant CPU/RAM/instance quota enforcement.",
    metrics: [
      { value: "0", label: "Duplicate claims (50 inst · 10 workers)" },
      { value: "5 / 20", label: "Exact quota slots, 0 over-allocation" },
      { value: "SKIP LOCKED", label: "Async reconciliation queue" },
    ],
    highlights: [
      "Built a Spring Boot control plane for managing multi-tenant Docker instances through RESTful APIs, using a desired-state/current-state lifecycle model for safe resource provisioning, start, stop, and deletion.",
      "Implemented a database-backed asynchronous reconciliation queue using FOR UPDATE SKIP LOCKED, lease heartbeats, expired-lease recovery, and stale-worker fencing.",
      "Validated concurrent task claiming across 50 instances and 10 workers with zero duplicate claims observed.",
      "Enforced per-tenant CPU, RAM, and instance quotas using pessimistic row locking. Validated quota consistency under 20 concurrent requests competing for five available slots, with exactly five successful allocations and zero over-allocation.",
    ],
    tech: [
      "Java 21",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "PostgreSQL",
      "JPA / Hibernate",
      "Flyway",
      "Docker Java SDK",
      "JUnit 5",
      "Testcontainers",
      "Gradle",
      "AWS EC2",
      "RDS",
    ],
    github: "https://github.com/TuanDatND/polaris",
  },
  {
    id: "kitchen-hub",
    title: "Kitchen Hub",
    subtitle: "Franchise & Central Kitchen Management System",
    category: "Cloud Architecture · AWS Multi-AZ",
    period: "Jan 2026 – May 2026",
    role: "Backend Developer & Cloud Engineer · Team of 5",
    span: "c7",
    accentGradient:
      "radial-gradient(circle at 30% 65%, rgba(137,170,204,0.32) 0%, transparent 50%), linear-gradient(145deg, #121d2b 0%, #0a0c10 55%, #1d2738 100%)",
    tagline:
      "20+ REST APIs with FEFO inventory allocation deployed on AWS EC2 Auto Scaling, ALB, and Multi-AZ RDS PostgreSQL.",
    summary:
      "Built the backend domain model and AWS cloud infrastructure for a franchise and central kitchen platform managing production schedules, near-expiry FEFO inventory allocation, and store deliveries.",
    metrics: [
      { value: "20+", label: "Production RESTful APIs" },
      { value: "Multi-AZ", label: "AWS VPC · ALB · ASG · RDS" },
      { value: "FEFO", label: "Near-expiry batch allocation" },
    ],
    highlights: [
      "Built 20+ RESTful APIs and a PostgreSQL data model for production, inventory, and delivery management.",
      "Implemented FEFO-based inventory allocation to prioritize near-expiry food batches and reduce waste.",
      "Deployed Dockerized Spring Boot services on AWS EC2 with ALB and Auto Scaling across a VPC with public/private subnets.",
      "Configured RDS PostgreSQL Multi-AZ, S3 for image storage, Route 53, CloudWatch, and IAM; automated build, testing, and deployment with GitHub Actions CI/CD.",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Docker",
      "AWS EC2",
      "VPC",
      "ALB",
      "Auto Scaling",
      "RDS Multi-AZ",
      "S3",
      "Route 53",
      "CloudWatch",
      "IAM",
      "GitHub Actions",
    ],
    github: "https://github.com/TuanDatND/CenfraMs",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "fangpub",
    organization: "FangPub",
    role: "Full-stack Developer (Backend-focused, Full-time)",
    product: "OmniPOS — Offline-First F&B Point-of-Sale Platform",
    period: "Jul 2026 – Nov 2026",
    location: "HCMC",
    type: "work",
    badge: "Production",
    accentGradient: "linear-gradient(135deg, #f5a05a, #3a1d2e)",
    summary:
      "Operated a live offline-first POS across 58 tables (4,576 invoices) with idempotent replay sync, JPA optimistic locking, and Azure CI/CD.",
    highlights: [
      "Built and operated an offline-first tablet POS backed by Spring Boot and SQLite across 58 tables in live restaurant operations, processing 4,576 invoices (~70 orders per 6-hour shift).",
      "Designed retry-safe synchronization using client-generated UUIDs and idempotency keys to prevent duplicate payment and item-void records during offline replays.",
      "Maintained data consistency across the table session → order → bill → payment lifecycle using database transactions and JPA optimistic locking.",
      "Resolved N+1 query issues using JPA EntityGraph, managed schema evolution with Flyway, and implemented JWT authentication, RBAC, manager-approved voids, and append-only audit logs.",
      "Developed an Android Kotlin native module supporting three USB kitchen and receipt printers from a single ordering tablet; deployed backend on Azure App Service & Azure SQL via GitHub Actions.",
    ],
    tech: [
      "Java 25",
      "Spring Boot",
      "Spring Security",
      "JPA/Hibernate",
      "Azure SQL",
      "SQLite",
      "React Native",
      "Kotlin",
      "Flyway",
      "GitHub Actions",
      "Azure App Service",
    ],
  },
  {
    id: "aws-fcj",
    organization: "AWS First Cloud Journey",
    role: "Cloud Intern (Internship Program)",
    period: "May 2026 – Jul 2026",
    location: "HCMC",
    type: "work",
    badge: "Cloud AWS",
    accentGradient: "linear-gradient(135deg, #89AACC, #1c2a44)",
    summary:
      "Architected containerized Spring Boot workloads across Multi-AZ AWS VPC, ALB, Auto Scaling, RDS Multi-AZ, and GitHub Actions CI/CD.",
    highlights: [
      "Architected and deployed containerized Spring Boot workloads on AWS EC2 behind an Application Load Balancer and Auto Scaling Group across multi-AZ public/private VPC subnets.",
      "Provisioned RDS PostgreSQL Multi-AZ, S3 object storage, Route 53 DNS, CloudWatch monitoring, and least-privilege IAM roles.",
      "Automated application build, testing, and deployment pipelines using GitHub Actions CI/CD.",
    ],
    tech: [
      "AWS EC2",
      "VPC",
      "ALB",
      "Auto Scaling",
      "RDS Multi-AZ",
      "S3",
      "Route 53",
      "CloudWatch",
      "IAM",
      "Docker",
      "GitHub Actions",
    ],
  },
  {
    id: "fptu",
    organization: "FPT University Campus HCM",
    role: "Bachelor of Software Engineering",
    period: "Sep 2023 – Sep 2027",
    location: "GPA 3.5 / 4.0",
    type: "education",
    badge: "Top 100 Award",
    accentGradient: "linear-gradient(135deg, #4E85BF, #2a1f4d)",
    summary:
      "Top 100 Student Achievement Award (Summer 2025). Strong focus on backend engineering, distributed systems, and cloud infrastructure.",
    highlights: [
      "Cumulative GPA: 3.5 / 4.0 in Software Engineering.",
      "Honored with the Top 100 Student Achievement Award (Summer 2025).",
      "Languages: Vietnamese (Native), English (VSTEP B2).",
    ],
    tech: ["Java", "Distributed Systems", "Databases", "Cloud Computing", "Software Architecture"],
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    id: "java-spring",
    number: "01",
    title: "Java & Spring Core",
    subtitle: "Java 21 / 25 · Virtual Threads · Spring Boot 4",
    description:
      "Modern JVM backend engineering with Spring Boot, Spring Security (JWT/RBAC), Spring Data JPA, Hibernate, EntityGraph N+1 optimization, and SSE streaming on Java 25 Virtual Threads.",
    gradient:
      "radial-gradient(circle at 30% 30%, rgba(137,170,204,0.45), transparent 50%), linear-gradient(145deg, #132238, #090d16)",
    rotation: -3.5,
    skills: ["Java 21/25", "Spring Boot 4", "Spring Security", "Spring Data JPA", "Hibernate", "Kotlin"],
    proof: "Production POS & 4-service RAG backend",
  },
  {
    id: "event-driven",
    number: "02",
    title: "Event-Driven & Outbox",
    subtitle: "Apache Kafka · Retry / DLT · Async Pipelines",
    description:
      "Reliable asynchronous processing using the Transactional Outbox pattern, Kafka retry topics & Dead Letter Topics (DLT), and MinIO presigned URL ingestion pipelines.",
    gradient:
      "conic-gradient(from 120deg at 50% 50%, #1c2e47, #0b101b, #365a82, #1c2e47)",
    rotation: 3,
    skills: ["Apache Kafka", "Transactional Outbox", "MinIO (S3)", "SSE", "Microservices"],
    proof: "260-page PDF parsed & indexed in 9.4s",
  },
  {
    id: "concurrency",
    number: "03",
    title: "Concurrency & Consistency",
    subtitle: "SKIP LOCKED · Optimistic / Pessimistic Locking",
    description:
      "Preventing race conditions, duplicate payments, and over-allocation with client-generated idempotency keys, FOR UPDATE SKIP LOCKED queues, lease heartbeats, and stale-worker fencing.",
    gradient:
      "radial-gradient(circle at 70% 25%, rgba(245,160,90,0.32), transparent 45%), linear-gradient(155deg, #1c1d2b, #0a0b10)",
    rotation: 4,
    skills: ["Idempotency Keys", "Optimistic Locking", "Pessimistic Locking", "SKIP LOCKED", "Audit Logs"],
    proof: "0 duplicate claims across 10 concurrent workers",
  },
  {
    id: "data-search",
    number: "04",
    title: "Data, Search & Caching",
    subtitle: "PostgreSQL · pgvector HNSW · Redis",
    description:
      "Hybrid retrieval combining pgvector HNSW semantic search and PostgreSQL GIN full-text search via Reciprocal Rank Fusion (RRF), plus Redis caching with O(1) version invalidation.",
    gradient:
      "radial-gradient(ellipse at 50% 0%, rgba(137,170,204,0.4), #131c2e 60%, #080a0f)",
    rotation: -2.5,
    skills: ["PostgreSQL 16", "pgvector", "Full-Text GIN", "Redis", "SQL Server", "SQLite", "Flyway"],
    proof: "99.4% repeat-query latency cut (1.53s → 9ms)",
  },
  {
    id: "cloud-devops",
    number: "05",
    title: "Cloud & DevOps",
    subtitle: "AWS Multi-AZ · Azure · Docker · K8s",
    description:
      "Production cloud topologies across AWS (EC2, VPC, ALB, ASG, RDS Multi-AZ, S3, Route 53, IAM, CloudWatch) and Azure (App Service, Azure SQL) with automated GitHub Actions CI/CD.",
    gradient:
      "linear-gradient(155deg, #213a59 0%, #0c121e 65%, #161b2e 100%)",
    rotation: -2,
    skills: ["AWS", "Azure App Service", "Azure SQL", "Docker", "Kubernetes", "GitHub Actions"],
    proof: "Multi-AZ VPC + automated CI/CD pipelines",
  },
  {
    id: "testing-resilience",
    number: "06",
    title: "Testing & Resilience",
    subtitle: "Testcontainers · Resilience4j · k6 · Grafana",
    description:
      "Hardening services with Resilience4j circuit breakers, timeouts, and fallbacks; verifying concurrency under real databases with Testcontainers and load testing with k6.",
    gradient:
      "radial-gradient(circle at 60% 70%, rgba(78,133,191,0.42), transparent 55%), linear-gradient(140deg, #162030, #090b10)",
    rotation: 3.5,
    skills: ["JUnit 5", "Testcontainers", "Resilience4j", "Prometheus", "Grafana", "Zipkin", "k6"],
    proof: "42 passing tests · 0% errors @ 2,248 k6 reqs",
  },
];

export const CERTIFICATIONS: Certification[] = [
  { title: "Essentials with Azure Fundamentals", issuer: "Coursera", year: "2026" },
  { title: "AWS Cloud Technical Essentials", issuer: "Coursera", year: "2026" },
  { title: "Java Programming & SE Fundamentals", issuer: "Coursera", year: "2025" },
  { title: "IBM Java Developer", issuer: "Coursera", year: "2025" },
];

export const STATS = [
  { value: "4,576", label: "Live Production Invoices" },
  { value: "99.4%", label: "Query Latency Reduced" },
  { value: "0%", label: "Errors Over 2,248 k6 Reqs" },
];
