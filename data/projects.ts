export interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "High-Traffic Collaboration APIs",
    description:
      "Stabilized and scaled the collaboration platform at TeamsVise — idempotent REST endpoints, GraphQL resolvers with batching and field-level aggregation, and Amazon CloudFront caching with AWS WAF backpressure that keeps requests steady for thousands of active users while cutting worst-case p95 latency from 1.8s to 740ms.",
    tags: ["GraphQL", "TypeScript", "Amazon ECS", "CloudFront", "AWS"],
    featured: true,
  },
  {
    title: "Event-Driven Collaboration Microservices",
    description:
      "Built backend collaboration microservices in .NET Core and C#, aligning service boundaries with existing Node.js services for gradual migration — event-driven updates over Amazon SQS and DynamoDB streams, responsive React interfaces on Context API and Zustand, and Cypress/Jest suites wired into GitHub Actions CI/CD.",
    tags: [".NET Core", "C#", "Amazon SQS", "DynamoDB", "React"],
    featured: true,
  },
  {
    title: "Payment Services Platform",
    description:
      "Hardened Java payment workflows at Bread Financial under tight regulatory and audit constraints — Spring Boot microservices with Kafka pipelines, OAuth JWT authorization enforced through Azure API Management and Key Vault, PostgreSQL query-plan tuning that trimmed read latency by 180ms, and dead-letter-safe retries that kept settlement running through transient outages.",
    tags: ["Java", "Spring Boot", "Kafka", "Azure", "PostgreSQL"],
    featured: true,
  },
  {
    title: "Claims Portal & Go Services",
    description:
      "Wrote Go service components with parameterized MySQL queries for core business workflows at Zensar, containerized modules with Docker and rolled them into Google Kubernetes Engine, and implemented a modern claims portal in HTML5, CSS3, and Vue.js — migrating key widgets to Angular for shared-library consistency.",
    tags: ["Go", "MySQL", "GKE", "Docker", "Vue.js"],
  },
];
