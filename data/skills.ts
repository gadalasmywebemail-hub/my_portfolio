export interface SkillCategory {
  category: string;
  skills: string[];
}

// NOTE: SkillCircuit renders exactly 6 chips (one per category). Keep this at 6.
export const skillCategories: SkillCategory[] = [
  {
    category: "Backend",
    skills: ["Java 17 / 21", "Spring Boot", "Spring Cloud", "Spring WebFlux", "Spring Security", "Resilience4j", "Hibernate / JPA"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "Angular", "TypeScript", "JavaScript", "HTML5", "CSS3"],
  },
  {
    category: "APIs & Messaging",
    skills: ["REST", "OpenAPI / Swagger", "gRPC", "Kafka", "Azure Service Bus", "AWS API Gateway"],
  },
  {
    category: "Cloud & DevOps",
    skills: ["AWS EKS / ECS", "Fargate", "Lambda", "Docker", "Kubernetes", "Terraform", "Azure", "GitHub Actions", "Jenkins"],
  },
  {
    category: "Data & AI",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Amazon RDS", "LangChain4j", "Pinecone", "Claude API", "OpenAI API", "RAG Pipelines"],
  },
  {
    category: "Quality & Security",
    skills: ["JUnit 5", "Mockito", "Testcontainers", "OAuth2", "JWT", "SonarQube", "Prometheus", "Grafana", "Jaeger"],
  },
];
