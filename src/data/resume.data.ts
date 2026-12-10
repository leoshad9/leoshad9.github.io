export interface Experience {
  id: string;
  company: string;
  location: string;
  position: string;
  period: string;
  technologies: string[];
  achievements: string[];
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Education {
  credential: string;
  institution: string;
  location: string;
  year: string;
  score: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const experiences: Experience[] = [
  {
    id: 'shree-infosoft',
    company: 'Shree Infosoft Private Limited',
    location: 'Pune, India',
    position: 'Backend Developer',
    period: '2026 - Present',
    technologies: ['Java', 'Spring Boot', 'jOOQ', 'PostgreSQL', 'Liquibase', 'AWS SDK for Java', 'AWS Secrets Manager', 'SOAP', 'REST', 'CSV', 'RabbitMQ', 'Transactional Outbox', 'Resilience4j', 'Kong', 'Keycloak', 'JWT', 'mTLS', 'Terraform', 'Docker', 'Kubernetes', 'HashiCorp Vault', 'CloudBees CI', 'Bitbucket', 'Dynatrace', 'OpenTelemetry', 'Apache POI SXSSF', 'Apache Commons CSV', 'Apache PDFBox'],
    achievements: [
      'Designed high- and low-level architecture for a confidential, multi-tenant Japanese corporate travel platform built as 7 Spring Boot microservices and serving 1,000+ enterprise clients; defined service boundaries, API contracts, and schema-per-service PostgreSQL access controls.',
      'Built a Spring Boot provider-integration framework using Factory, Strategy, and Adapter patterns; integrated 7 suppliers across SOAP, REST, and CSV, with JUnit regression tests. Applied Resilience4j timeouts and circuit breakers to third-party provider API calls, and used the AWS SDK for Java to retrieve tenant-specific provider credentials from AWS Secrets Manager at runtime with rotation support.',
      'Secured service-to-service communication with mutual TLS (mTLS), configuring certificate-based authentication, keystores, and truststores. Integrated Kong API Gateway with Keycloak to enforce RS256 JWT signature, issuer, and expiry checks on protected routes; automated JWKS retrieval and decK synchronization for signing-key updates.',
      'Implemented idempotent trip persistence with jOOQ and PostgreSQL upserts backed by unique constraints; prevented duplicate trip creation, managed schema changes with Liquibase, and introduced PATCH-based synchronization contracts.',
      'Decoupled booking writes from downstream reporting and notifications using RabbitMQ and the transactional outbox pattern; implemented idempotent reporting projections with retry handling and dead-letter queues (DLQ) to isolate downstream failures and preserve booking availability.',
      'Developed memory-efficient, server-side CSV, XLSX, and PDF exports using jOOQ, Apache POI SXSSF, Apache Commons CSV, and Apache PDFBox; supported 100K+ rows and Shift-JIS encoding for Japanese localization.',
      'Provisioned infrastructure with Terraform and deployed containerized Spring Boot services on Kubernetes; designed, implemented, and deployed HashiCorp Vault Agent Injector with Kubernetes ServiceAccount authentication and service-scoped policies to inject Integration Service runtime configuration and bootstrap/provider-secret fallbacks at pod startup, keeping secrets out of images and ConfigMaps.',
      'Built end-to-end CI/CD pipelines with CloudBees CI (Jenkins) Declarative Pipelines and Bitbucket; automated multi-stage builds and parameterized SIT deployments using AWS ECR image selection, Kubernetes-based build agents, and Helm.',
      'Configured Dynatrace and OpenTelemetry for application monitoring and distributed tracing; implemented SLF4J logging with PII redaction and MDC-based correlation IDs to improve cross-service troubleshooting.',
    ],
  },
  {
    id: 'blacklight-gaming',
    company: 'BlackLight Gaming',
    location: 'Noida, India',
    position: 'Associate Backend Developer',
    period: '2025 - 2025',
    technologies: ['Java', 'Spring Boot', 'Spring WebClient', 'Apigee', 'Kafka', 'Redis', 'Google Cloud Build', 'Cloud Native Buildpacks', 'Artifact Registry', 'Cloud Run', 'Kubernetes', 'BigQuery'],
    achievements: [
      'Designed and implemented a KYC microservice integrating Decentro Aadhaar and PAN verification APIs through Spring WebClient; connected it to the Auth Service and enforced verification before deposits and withdrawals while allowing wallet creation. Reduced p95 latency by ~45% and supported 500+ req/s.',
      'Worked on a platform comprising a core game backend and Auth, KYC, Payment, and Notification services; designed and optimized 12+ stateless REST APIs with clear domain boundaries, normalized schemas, and tuned SQL queries, meeting p99 < 150 ms and 99.95% availability under peak traffic.',
      'Developed and managed Google Apigee API proxies for backend REST services, configuring routing, backend targets, request/response processing, API products, rate limits, traffic management, and threat-protection policies to govern consumer access across microservices.',
      'Implemented Apache Kafka workflows for transaction and gameplay events with idempotent consumers; leveraged Redis for caching and distributed rate limiting, and enforced database constraints to prevent duplicate processing under at-least-once delivery.',
      'Built secure container build-and-deploy pipelines with Docker, Google Cloud Build, and Cloud Native Buildpacks; published hardened images to Artifact Registry and deployed services to Cloud Run and Kubernetes, reducing deployment overhead by ~70%.',
      'Implemented selected OWASP Top 10 controls with Spring Security (JWT/OAuth 2.0, RBAC, and CSRF) and added dependency vulnerability scanning aligned with OWASP A06; remediated 20+ critical/high CVEs to strengthen application and supply-chain security.',
      'Integrated Google BigQuery for transaction logging across 8 microservices, reducing incident investigation time from ~4 hours to ~30 minutes.',
      'Developed LiveOps features that enabled product teams to configure, schedule, and manage time-bound in-game events, reducing manual coordination overhead.',
    ],
  },
  {
    id: 'infosys',
    company: 'Infosys Limited',
    location: 'Bengaluru, India',
    position: 'Systems Engineer',
    period: '2022 - 2024',
    technologies: ['Java', 'Spring Boot', 'JPA/Hibernate', 'MySQL', 'Log4j2', 'JWT'],
    achievements: [
      'Diagnosed and resolved 10+ critical production issues, including runtime exceptions and circular Spring bean dependencies; refactored service-layer null handling with Java Optional and applied root-cause fixes to improve stability and reduce potential NullPointerException failures.',
      'Moved notification dispatch and audit logging to background execution with Spring @Async and ThreadPoolTaskExecutor, decoupling non-blocking work from request processing and improving API responsiveness under concurrent load.',
      'Optimized Spring Data JPA queries and entity mappings to resolve N+1 query issues; reduced database CPU utilization from approximately 85% to 62%.',
      'Improved observability with structured logging and Log4j 2 configuration, reducing mean time to resolution (MTTR) for production incidents by approximately 35%.',
      'Strengthened 4+ REST APIs with request validation and CORS controls alongside JWT-based authentication.',
      'Authored backend service documentation and API specifications, reducing new-engineer onboarding time by approximately 33%.',
    ],
  },
];

export const skills: Skill[] = [
  { category: 'Programming Languages', items: ['Java', 'Python', 'JavaScript', 'TypeScript'] },
  { category: 'Backend Frameworks & Libraries', items: ['Spring Framework (Spring Boot, Spring MVC, Spring Security, Spring WebFlux)', 'Node.js', 'NestJS', 'FastAPI', 'NumPy', 'Matplotlib'] },
  { category: 'API Clients & Service Communication', items: ['RestClient', 'RestTemplate', 'WebClient', 'Feign Client', 'gRPC', 'REST APIs', 'SOAP'] },
  { category: 'Persistence, Databases & Caching', items: ['Spring Data JPA', 'Spring Data JDBC', 'Spring Data R2DBC', 'Spring JDBC', 'Hibernate', 'jOOQ', 'TypeORM', 'SQL', 'MySQL', 'PostgreSQL', 'Redis', 'Caffeine', 'Liquibase', 'Flyway'] },
  { category: 'Backend Architecture & Design Patterns', items: ['Monolithic Architecture', 'Microservices', 'Domain-Driven Design (DDD)', 'Clean Architecture', 'Event-Driven Architecture', 'CQRS', 'Saga', 'Transactional Outbox', 'Factory', 'Builder', 'Strategy', 'Adapter', 'Facade', 'Decorator', 'Observer'] },
  { category: 'Concurrency & Scheduling', items: ['Java Concurrency API (ExecutorService, CompletableFuture, Synchronization, Concurrent Collections, Virtual Threads)', 'ThreadPoolTaskExecutor', 'Spring @Async', 'Spring Scheduling', 'ShedLock'] },
  { category: 'Messaging & Streaming', items: ['Apache Kafka', 'RabbitMQ'] },
  { category: 'Resilience & Fault Tolerance', items: ['Spring Retry', 'Resilience4j'] },
  { category: 'API Gateway & Management', items: ['Kong', 'Apigee'] },
  { category: 'Cloud & DevOps', items: ['AWS (EC2, SSM, ECR, EKS, RDS, Redshift, CloudWatch, IAM, Secrets Manager, KMS, SQS, SNS)', 'GCP (Cloud Build, Cloud Run, GKE, Cloud SQL, BigQuery, Cloud Logging, IAM, Secret Manager, Cloud KMS, Pub/Sub)', 'Cloud Native Buildpacks', 'Jenkins (CloudBees CI)', 'GitHub Actions', 'Docker', 'Podman', 'Kubernetes', 'Helm', 'Terraform', 'Nginx', 'Envoy'] },
  { category: 'Security & Identity', items: ['JWT', 'OAuth 2.0', 'OpenID Connect (OIDC)', 'SAML 2.0', 'MFA', 'LDAP', 'Keycloak', 'Mutual TLS (mTLS)', 'SPIFFE/SPIRE', 'Microsoft Active Directory (AD DS)', 'HashiCorp Vault'] },
  { category: 'Testing, Logging & Observability', items: ['JUnit', 'Mockito', 'Spring Cloud Contract', 'Jest', 'Supertest', 'Logback', 'Log4j 2', 'SLF4J', 'Pino', 'Spring Boot Actuator', 'OpenTelemetry', 'Dynatrace', 'Prometheus', 'Grafana', 'Splunk'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'Bitbucket', 'Maven', 'Gradle', 'Node Package Manager (npm)', 'GitHub Actions', 'SonarQube', 'OpenAPI (Swagger)', 'Postman', 'Jira', 'Linear', 'Bash', 'PowerShell', 'Windows Batch'] },
];

export const projects: Project[] = [
  {
    id: 'medops',
    title: 'MedOps',
    subtitle: 'Hospital Operations Management Platform',
    description: 'Built a full-stack healthcare operations platform supporting JWT authentication, role-based access control, patient/doctor workflows, appointments, prescriptions, clinical reports, and billing.',
    technologies: ['Java 21', 'Spring Boot', 'React', 'PostgreSQL', 'Redis', 'Kafka', 'FastAPI', 'Docker', 'AWS EC2', 'GitHub Actions'],
    features: [
      'Designed the backend as a modular monolith with business-focused modules, concurrency-safe appointment booking, Kafka-based asynchronous workflows, Redis caching, API idempotency, and a FastAPI AI service for clinical PDF summarization.',
      'Automated deployment using Docker, GitHub Actions, AWS Systems Manager (SSM), AWS EC2, and Nginx.',
    ],
    githubUrl: 'https://github.com/leoshad9/medops',
    liveUrl: 'https://medops.duckdns.org',
  },
  {
    id: 'image-encryption-decryption',
    title: 'Image Encryption and Decryption',
    subtitle: '',
    description: 'Developed a desktop image obfuscation utility with a Tkinter GUI for image and directory selection.',
    technologies: ['Python', 'Tkinter', 'NumPy', 'Matplotlib'],
    features: [
      'Implemented reversible pixel-level substitution using randomly generated 256-value keys, CSV-based encrypted storage, inverse key mapping, key validation, logging, and error handling for a reliable end-to-end encryption and decryption workflow.',
    ],
    githubUrl: 'https://github.com/leoshad9/image-encryption-decryption',
  },
];

export const personalInfo = {
  name: 'Mohd Shadman',
  title: 'Backend Developer',
  location: 'New Delhi, India',
  email: 'Leoshad9@gmail.com',
  phone: '+91-8826659240',
  github: 'https://github.com/leoshad9',
  linkedin: 'https://www.linkedin.com/in/leoshad9',
  summary: 'Backend Developer specializing in Java, Spring Boot, SQL, Microservices, and production-grade scalable systems.',
  tagline: 'Open to Remote & Relocation Globally',
};

export const education: Education[] = [
  { credential: 'B.Tech in Electronics & Communication Engineering', institution: 'Jamia Hamdard', location: 'New Delhi, India', year: '2022', score: 'CGPA: 7.0/10' },
  { credential: 'Senior Secondary Education (12th)', institution: 'Jamia Millia Islamia', location: 'New Delhi, India', year: '2017', score: 'CGPA: 7.2/10' },
  { credential: 'Secondary Education (10th)', institution: 'Kendriya Vidyalaya', location: 'New Delhi, India', year: '2015', score: 'CGPA: 7.8/10' },
];
