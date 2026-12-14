export const email = "mathuryash407@gmail.com",
  github = "https://github.com/mathur407yash",
  resume =
    import.meta.env.BASE_URL +
    "resume/Yash_Mathur_Software_Engineer_Resume.pdf";
export const socials = {
  GitHub: github,
  LinkedIn: "https://www.linkedin.com/in/yashmathurr/",
  LeetCode: "https://leetcode.com/u/mathuryash407/",
  GeeksforGeeks: "https://www.geeksforgeeks.org/profile/mathuryash407",
  Email: "mailto:" + email,
};
export const nav = [
  "Home",
  "About",
  "Experience",
  "Skills",
  "Projects",
  "Achievements",
  "Contact",
];
export const projects = [
  {
    title: "Hotel Review System",
    repo: "Microservices-Hotel_Review_System",
    category: "Microservices",
    summary:
      "A hotel review backend built from independently deployed Spring services.",
    problem:
      "Combine user, hotel and rating information without sharing a database.",
    solution:
      "Eureka discovers service instances; a gateway routes requests to independent services with separate MySQL stores. OAuth2 and JWT protect access; circuit breakers and rate limits bound failures.",
    stack: "Java 17 · Spring Boot · Spring Cloud · MySQL",
    nodes: ["API gateway", "User service", "Hotel service", "Rating service"],
  },
  {
    title: "Resilient Async AI Client",
    repo: "Resilient-Async-AI-Client",
    category: "AI and Python",
    summary:
      "An asynchronous Python client for handling unreliable AI API calls.",
    problem:
      "Recover from transient failures without retrying every error or overwhelming a rate-limited provider.",
    solution:
      "Pool HTTPX connections, validate responses with Pydantic, and retry with backoff, jitter and Retry-After handling. Ten offline scenarios passed. A local 12-request simulation took 757.35 ms sequentially and 257.35 ms concurrently (2.94×); not a production benchmark.",
    stack: "Python · HTTPX · Asyncio · Pydantic · Tenacity",
    nodes: ["AI service", "HTTP client", "Retry policy", "Mock provider"],
  },
  {
    title: "Job Listing Application",
    repo: "Job-Listing-Application",
    category: "Backend",
    summary:
      "A searchable jobs API with Google sign-in and documented endpoints.",
    problem:
      "Give authenticated users a way to publish vacancies and search across listings.",
    solution:
      "Spring controllers expose creation and retrieval. MongoDB aggregation pipelines use Atlas Search for text queries. Spring Security handles Google OAuth2 and Swagger documents the API.",
    stack: "Spring Boot · MongoDB · OAuth2 · Swagger",
    nodes: ["JSP views", "Spring MVC", "Aggregation", "Atlas Search"],
  },
  {
    title: "Expense Advisor",
    repo: "Expense-Advisor",
    category: "Backend",
    summary: "A session-authenticated expense tracker.",
    problem: "Let users record, find and maintain their spending history.",
    solution:
      "Authentication and expense controllers separate registration and sessions from expense search and CRUD. JSP views render records persisted through Spring Data JPA.",
    stack: "Java · Spring Boot · JSP · MySQL",
    nodes: ["JSP views", "Controllers", "Spring Data", "MySQL"],
  },
];
export const skills = [
  ["Languages", "Java 8/17, Python, C++, SQL"],
  [
    "Backend",
    "Spring Boot, Spring MVC, Spring Data JPA, Hibernate, JDBC, REST APIs, Maven",
  ],
  [
    "Architecture & security",
    "Microservices, Spring Cloud, API Gateway, Eureka, Spring Security, OAuth2, JWT, RBAC, circuit breakers, rate limiting",
  ],
  ["Databases", "SQL Server, MySQL, MongoDB, Oracle, PostgreSQL"],
  [
    "Cloud & delivery",
    "Docker, Kubernetes fundamentals, AWS fundamentals, Microsoft Azure, Git, GitHub, GitLab CI/CD, GitHub Actions",
  ],
  [
    "AI & Python",
    "NumPy, Pandas, Scikit-learn, Pydantic, HTTPX, Asyncio, ML fundamentals, LLMs, embeddings, RAG, LangChain, LangGraph, AI agents",
  ],
  [
    "Tools",
    "IntelliJ IDEA, VS Code, Eclipse, Postman, Swagger, SSMS, MongoDB Compass",
  ],
  [
    "Foundations",
    "DSA, OOP, collections, multithreading, concurrency, exception handling, Java Streams, design patterns, system design fundamentals",
  ],
];
export const certs = [
  [
    "Microsoft Certified: Azure Developer Associate (AZ-204)",
    "9756DC409BF8E244",
  ],
  ["GitHub Copilot Certification", "1477F837D2D41889"],
];
