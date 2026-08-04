export interface SkillCategory {
  category: string;
  skills: string[];
}

// NOTE: SkillCircuit renders exactly 6 chips (one per category). Keep this at 6.
export const skillCategories: SkillCategory[] = [
  {
    category: "Backend",
    skills: ["Java", "Python", "Go", "C#", "C++", "Spring Boot", "ASP.NET Core", "Node.js", "Express", "gRPC"],
  },
  {
    category: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Zustand", "Redux"],
  },
  {
    category: "APIs & Messaging",
    skills: ["REST", "GraphQL", "OpenAPI / Swagger", "Postman", "Amazon API Gateway", "Azure API Management", "Kafka", "RabbitMQ"],
  },
  {
    category: "Cloud & DevOps",
    skills: ["Docker", "Kubernetes", "Amazon ECS", "GKE", "Helm", "AWS Lambda", "Azure Functions", "Terraform", "GitHub Actions", "GitLab CI", "Jenkins"],
  },
  {
    category: "Data & AI",
    skills: ["PostgreSQL", "MySQL", "SQL Server", "Redis", "Amazon S3", "OpenAI API", "LangChain", "Pinecone", "Vertex AI", "Hugging Face"],
  },
  {
    category: "Security & Monitoring",
    skills: ["OAuth2", "JWT", "AWS WAF", "Azure Key Vault", "Prometheus", "Grafana", "Jaeger", "Sentry", "AWS CloudWatch", "Azure Monitor"],
  },
];
