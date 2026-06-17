export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  highlight: string;
  current?: boolean;
}

export const experiences: Experience[] = [
  {
    company: "TeamsVise",
    role: "Full Stack Developer I",
    period: "Jul 2024 — Present",
    location: "Remote, USA",
    current: true,
    highlight: "Microservices · RAG & LLM APIs · React · AWS EKS / ECS",
  },
  {
    company: "Bread Financial",
    role: "Software Engineer",
    period: "Jun 2023 — May 2024",
    location: "Remote, USA",
    highlight: "Payment Microservices · Kafka · Azure · Redis",
  },
  {
    company: "Zensar Technologies",
    role: "Application Developer Engineer",
    period: "May 2020 — Jul 2022",
    location: "Maharashtra, India",
    highlight: "Spring Boot REST APIs · Kafka · Angular · CI/CD",
  },
];
