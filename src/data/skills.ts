export type SkillGroup = {
  id: string
  number: string
  title: string
  summary: string
  skills: string[]
  evidence: string
}

export const skillGroups: SkillGroup[] = [
  { id: 'languages', number: '01', title: 'Programming languages', summary: 'Languages used across backend, web, and mobile project work.', skills: ['TypeScript', 'JavaScript', 'C#', 'Dart', 'SQL'], evidence: 'Applied across TriAD, Visual Asset Hub, MamNon, and TMDT at different stages of learning.' },
  { id: 'backend', number: '02', title: 'Backend & APIs', summary: 'Server-side development, API design, and application service implementation.', skills: ['Node.js', 'Express.js', 'ASP.NET Core', 'REST APIs', 'Dependency Injection'], evidence: 'TriAD Backend and Visual Asset Hub; foundational API work in TMDT and MamNon.' },
  { id: 'data', number: '03', title: 'Database & storage', summary: 'Relational persistence, schema changes, caching, and data access.', skills: ['PostgreSQL', 'SQL Server', 'Prisma ORM', 'Entity Framework Core', 'Redis', 'Database migrations'], evidence: 'TriAD Backend and Visual Asset Hub, with SQL Server practice in TMDT.' },
  { id: 'architecture', number: '04', title: 'Architecture & security', summary: 'Practical design principles and security controls considered during implementation.', skills: ['OOP & SOLID', 'Clean Code', 'Modular architecture', 'CSRF protection', 'Token lifecycle', 'TOTP / MFA'], evidence: 'TriAD Backend — modular composition, token replay protection, and architecture checks.' },
  { id: 'quality', number: '05', title: 'Testing & quality', summary: 'Automated checks and review practices used to reduce regressions.', skills: ['Vitest', 'Jest', 'Playwright', 'Unit testing', 'Integration testing', 'Code review'], evidence: 'TriAD — unit and browser tests, CI quality gates, and regression coverage.' },
  { id: 'delivery', number: '06', title: 'DevOps & observability', summary: 'Deployment workflows, diagnostics, tracing, and recovery concepts.', skills: ['Docker', 'GitHub Actions', 'OpenTelemetry', 'Grafana', 'Backup & recovery'], evidence: 'TriAD Backend — tracing, health checks, automation, and backup / recovery acceptance.' },
  { id: 'tools', number: '07', title: 'Tools & workflow', summary: 'Everyday tools used to build, inspect, collaborate, and maintain projects.', skills: ['Git', 'GitHub', 'npm', 'Pull Requests', 'Code Review'], evidence: 'Used throughout individual and team projects, including pull request-based collaboration.' },
]

export const journey = [
  { number: '01', title: 'Build the foundations', description: 'Strengthened programming fundamentals, object-oriented thinking, data structures, and the habit of writing understandable code.' },
  { number: '02', title: 'Turn concepts into systems', description: 'Developed TriAD as an end-to-end engineering project, connecting APIs, persistence, authentication, and a browser-based interface.' },
  { number: '03', title: 'Improve reliability deliberately', description: 'Worked through real failure modes: race conditions, token replay, input validation, automated tests, observability, and recovery workflows.' },
  { number: '04', title: 'Grow into backend engineering', description: 'Continuing to deepen system design, production operations, and engineering judgment through implementation and review.' },
]
