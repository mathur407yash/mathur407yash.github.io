import { projects, email, resume } from "./profile";
export const topics = [
  [
    "Tell me about Yash",
    "background overview about hire",
    "Yash is a software engineer at Accenture in Bengaluru. His strongest area is Java backend development, with personal projects in distributed services and async Python.",
    "#about",
  ],
  [
    "Experience at Accenture",
    "professional accenture experience manufacturing impact polling",
    "Since October 2024, Yash has worked on Java backend features for a platform serving 16 manufacturing sites. He reduced scheduled polling at one site from 3,600 to 360 fetches per hour.",
    "#experience",
  ],
  [
    "Which Java technologies?",
    "java technologies spring skills",
    "His professional stack includes Java 17, Spring Boot, Spring MVC, Spring Data JPA, Hibernate and SQL Server.",
    "#skills",
  ],
  ...projects.map((p) => [
    p.title,
    p.category + " " + p.title,
    p.summary + " " + p.solution,
    "#projects",
  ]),
  [
    "Experience with AI",
    "generative rag llm agents learning artificial intelligence",
    "Yash is learning LLMs, RAG and agent frameworks. His hands-on Python experience includes a resilient async API client, not production LLM deployment.",
    "#skills",
  ],
  [
    "Coding achievements",
    "achievements certifications algorithms problems coding",
    "500+ GeeksforGeeks problems solved and a 1000+ coding score. His credentials include Azure Developer Associate and GitHub Copilot.",
    "#achievements",
  ],
  [
    "Contact Yash",
    "contact email phone reach",
    email +
      " · +91 8294153539. Open to software, backend and applied AI roles.",
    "#contact",
  ],
  [
    "Download résumé",
    "resume résumé cv download",
    "Open the original résumé PDF below.",
    resume,
  ],
];
export function answer(q: string, previous = -1) {
  const words =
    q
      .toLowerCase()
      .match(/[a-zé0-9]+/g)
      ?.filter(
        (w) =>
          ![
            "what",
            "which",
            "are",
            "can",
            "his",
            "the",
            "with",
            "has",
            "him",
            "does",
            "how",
            "and",
            "yash",
            "me",
            "is",
            "he",
            "do",
            "a",
            "i",
            "to",
            "at",
          ].includes(w),
      ) ?? [];
  if (/experience with ai|experience in ai/i.test(q)) return topics.length - 4;
  let best = -1,
    score = 0;
  topics.forEach(([title, keys], i) => {
    const tokens = (keys + " " + title).toLowerCase().split(/[^a-zé0-9]+/);
    const n = words.filter((w) => tokens.includes(w)).length;
    if (n > score) {
      best = i;
      score = n;
    }
  });
  if (best < 0 && /more|details|source/i.test(q)) return previous;
  return best;
}
