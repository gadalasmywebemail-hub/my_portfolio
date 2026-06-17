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
    title: "AI Knowledge Search & Benefits Q&A",
    description:
      "Built retrieval and account-management APIs at TeamsVise with LangChain4j, AWS API Gateway, and a Pinecone vector database for enterprise knowledge search across 3M+ indexed records, plus an AI-powered benefits Q&A assistant on the Anthropic Claude and OpenAI APIs.",
    tags: ["LangChain4j", "Pinecone", "Claude API", "OpenAI", "RAG"],
    featured: true,
  },
  {
    title: "Collaboration Platform Microservices",
    description:
      "Helped break a legacy collaboration monolith into 6 independently deployable services with Java 21, Spring Boot, and Spring Cloud, and built the React workspace UI — real-time notification panels and collaborative editing over resilient WebSocket subscriptions.",
    tags: ["Java 21", "Spring Boot", "Spring Cloud", "React", "WebSocket"],
    featured: true,
  },
  {
    title: "Payment Services Platform",
    description:
      "Consolidated scattered payment components at Bread Financial into a shared Spring Boot service layer in Java 17, with Kafka and Azure Service Bus event pipelines, idempotent authorization callbacks, and Redis caching that cut p95 latency from 320ms to under 80ms.",
    tags: ["Java 17", "Spring Boot", "Kafka", "Azure Service Bus", "Redis"],
    featured: true,
  },
  {
    title: "Event-Driven Resilience Toolkit",
    description:
      "Hardened event processing across EKS services with idempotency keys, retry-with-jitter, and dead-letter queues — taking corrupted events from ~1,200/week to near zero — backed by Resilience4j circuit breakers and Jaeger tracing that cut MTTR from ~90 to ~25 minutes.",
    tags: ["Kafka", "Resilience4j", "AWS EKS", "Jaeger", "Idempotency"],
  },
];
