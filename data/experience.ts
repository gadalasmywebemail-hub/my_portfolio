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
    highlight: "GraphQL & REST APIs · Amazon ECS · React · .NET Core · LLM Workflows",
  },
  {
    company: "Bread Financial",
    role: "Software Engineer",
    period: "Jun 2023 — May 2024",
    location: "Remote, USA",
    highlight: "Java Payment Services · Spring Boot · Kafka · PostgreSQL · Azure",
  },
  {
    company: "Zensar Technologies",
    role: "Application Developer Engineer",
    period: "May 2020 — Jul 2022",
    location: "Maharashtra, India",
    highlight: "Go & Node.js Services · MySQL · Docker · GKE · CI/CD",
  },
];
