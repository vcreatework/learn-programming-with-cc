// The whole course outline. Lessons with a `file` are written; the rest are "coming soon".
// To add a lesson: create lessons/<file>.html (copy an existing one) and add `file` here.
window.COURSE = [
  {
    id: "start", title: "Start here", blurb: "How this course works and how to learn effectively.",
    lessons: [
      { id: "how-to-learn", title: "How to learn (and remember) this", file: "00-how-to-learn.html" },
    ],
  },
  {
    id: "git", title: "Git & GitHub", blurb: "Commits, branches, pull requests and team workflow.",
    lessons: [
      { id: "git-basics", title: "Git basics: commits and history", file: "01-git-basics.html" },
      { id: "git-branches", title: "Branches, merges and pull requests", file: "02-git-branches.html" },
    ],
  },
  {
    id: "ts", title: "JavaScript & TypeScript", blurb: "The language under React and NestJS.",
    lessons: [
      { id: "js-essentials", title: "Modern JavaScript essentials", file: "03-js-essentials.html" },
      { id: "js-async", title: "Async JavaScript: promises and async/await", file: "04-js-async.html" },
      { id: "ts-basics", title: "TypeScript basics", file: "05-ts-basics.html" },
    ],
  },
  {
    id: "react", title: "React", blurb: "Components, state, effects and data fetching.",
    lessons: [
      { id: "react-components", title: "Components, JSX and props", file: "06-react-components.html" },
      { id: "react-state", title: "State, events and forms", file: "07-react-state.html" },
      { id: "react-effects", title: "Effects and fetching data", file: "08-react-effects.html" },
      { id: "react-router", title: "Routing and protected pages" },
      { id: "react-patterns", title: "Custom hooks, context and performance" },
    ],
  },
  {
    id: "sql", title: "PostgreSQL & SQL", blurb: "Tables, queries, joins, indexes and migrations.",
    lessons: [
      { id: "sql-basics", title: "Tables and CRUD queries" },
      { id: "sql-joins", title: "Relations and JOINs" },
      { id: "sql-indexes", title: "Indexes, transactions and constraints" },
    ],
  },
  {
    id: "nest", title: "NestJS", blurb: "Build a real backend API in TypeScript.",
    lessons: [
      { id: "nest-basics", title: "Modules, controllers and services" },
      { id: "nest-validation", title: "DTOs, validation and errors" },
      { id: "nest-db", title: "Connecting PostgreSQL (TypeORM/Prisma)" },
      { id: "nest-auth", title: "Authentication with JWT and guards" },
    ],
  },
  {
    id: "api", title: "REST API design & security", blurb: "Design APIs people like to use, and keep them safe.",
    lessons: [
      { id: "api-design", title: "REST design: resources, status codes, pagination" },
      { id: "api-security", title: "Auth, hashing, CORS and OWASP basics" },
    ],
  },
  {
    id: "testing", title: "Testing", blurb: "Unit, integration and end-to-end tests.",
    lessons: [
      { id: "testing-unit", title: "Unit tests with Jest/Vitest" },
      { id: "testing-e2e", title: "API and UI tests" },
    ],
  },
  {
    id: "docker", title: "Docker & Docker Compose", blurb: "Run the whole stack with one command.",
    lessons: [
      { id: "docker-basics", title: "Images, containers and Dockerfiles" },
      { id: "docker-compose", title: "Docker Compose for multi-service apps" },
    ],
  },
  {
    id: "gha", title: "GitHub Actions (CI/CD)", blurb: "Automate tests, builds and deploys.",
    lessons: [
      { id: "gha-basics", title: "Workflows, jobs and steps" },
      { id: "gha-cicd", title: "CI for a full-stack app and deploying" },
    ],
  },
  {
    id: "design", title: "System design basics", blurb: "Caching, queues, scaling: the 2+ years toolkit.",
    lessons: [
      { id: "sd-basics", title: "How web systems scale" },
    ],
  },
  {
    id: "career", title: "Interview prep", blurb: "DSA basics, behavioural answers and your portfolio.",
    lessons: [
      { id: "career-interview", title: "Interview playbook for a mid-level role" },
    ],
  },
  {
    id: "capstone", title: "Capstone: put it all together", blurb: "Public site + admin dashboard on React, NestJS, Postgres, Docker Compose and CI.",
    lessons: [
      { id: "capstone-plan", title: "Capstone plan and milestones", file: "capstone.html" },
    ],
  },
];
