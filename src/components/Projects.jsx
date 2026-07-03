const projects = [
  {
    id: '01',
    status: 'load-tested',
    statusColor: 'accent',
    name: 'ShopSphere',
    role: 'Distributed E-Commerce Backend',
    date: 'May 2026',
    desc: 'A 7-service e-commerce backend where Order, Inventory and Payment stay consistent through a choreography-based Saga — even when a payment fails halfway through.',
    points: [
      'Event-driven Saga across Order → Inventory → Payment with automatic compensation on failure',
      'Idempotent Kafka consumers + Dead Letter Topics with retry/backoff',
      '0% error rate under concurrent load across all 7 services, verified with JMeter',
      'Pessimistic locking on inventory to kill overselling and race conditions',
    ],
    stack: ['Java 21', 'Spring Boot', 'Apache Kafka', 'Eureka', 'MySQL', 'Docker', 'GitHub Actions'],
    link: 'https://github.com/StopSphere/ShopSphere-Main',
  },
  {
    id: '02',
    status: 'complete',
    statusColor: 'accent',
    name: 'Agentic AI-CodePilot',
    role: 'AI-Powered Code Review System',
    date: 'Jun 2026',
    desc: 'Reviews GitHub pull requests automatically — a webhook gateway decouples ingestion from an LLM-driven review consumer so either side can scale or fail independently.',
    points: [
      'Webhook Gateway verifies GitHub PR events via HMAC SHA-256 before publishing to Kafka',
      'Google Gemini 2.5 Flash Lite via Spring AI auto-generates review comments',
      'Pre-inference diff optimization cuts LLM token usage on multi-file PRs',
      'Kafka consumer + Spring Data JPA fetches diffs via GitHub REST API, posts feedback as PR comments',
    ],
    stack: ['Java 21', 'Spring Boot', 'Apache Kafka', 'Spring AI', 'Gemini 2.5', 'MySQL', 'Docker'],
    link: 'https://github.com/Monudhakad1/AI-GitHub-Reviewer-Agent',
  },
  {
    id: '03',
    status: 'complete',
    statusColor: 'accent',
    name: 'AuthNexus',
    role: 'Authentication & Authorization Backend',
    date: 'Feb 2026',
    desc: 'A layered auth service built to be dropped into other systems — short-lived access tokens, rotating refresh tokens, and social login without touching server-side sessions.',
    points: [
      'JWT access + rotating refresh tokens, no server-side session storage',
      'OAuth2 login via Google and GitHub through Spring Security',
      '10+ REST endpoints with role-based access control',
      'Full interactive documentation via Swagger / OpenAPI',
    ],
    stack: ['Java 21', 'Spring Security', 'JWT', 'OAuth2', 'MySQL', 'Swagger', 'Docker'],
    link: 'https://github.com/Monudhakad1/AuthNexus-backend',
  },
];

const otherBuilds = [
  {
    name: 'Microservices · User-Hotel-Rating',
    tag: 'first microservice',
    desc: "First microservice project, after 4-5 monoliths. Service registry (Eureka), API Gateway, Config Server, and inter-service calls via OpenFeign — the fundamentals, done deliberately.",
    stack: ['Spring Cloud', 'Eureka', 'Config Server', 'OpenFeign', 'Resilience4j'],
    link: 'https://github.com/Monudhakad1/Microservices-UserHotelRatingservices',
  },
  {
    name: 'TaskTracker',
    tag: 'REST API',
    desc: 'A task and task-list management API with status/priority tracking, layered architecture, and Docker Compose for one-command setup.',
    stack: ['Java 21', 'Spring Boot', 'MySQL', 'Docker'],
    link: 'https://github.com/Monudhakad1/TaskTracker',
  },
  {
    name: 'DineRate',
    tag: 'REST API',
    desc: 'Restaurant ratings and reviews API — built around the problem that most reviews aren\u2019t from people who actually ate there recently.',
    stack: ['Java', 'Spring Boot', 'MySQL'],
    link: 'https://github.com/Monudhakad1/DineRate',
  },
];

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="wrap">
        <div className="eyebrow">02 — systems in production</div>
        <h2 className="section-title">Three backends I'd stake an interview on, and a few I built to get here.</h2>

        <div className="proj-list">
          {projects.map((p, i) => (
            <article key={p.id} className="proj-card reveal" style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="proj-head">
                <div className="proj-id mono">{p.id}</div>
                <div className="proj-titles">
                  <h3 className="proj-name">{p.name}</h3>
                  <div className="proj-role mono">{p.role} · {p.date}</div>
                </div>
                <div className={`proj-status mono status-${p.statusColor}`}>
                  <span className="status-dot" /> {p.status}
                </div>
              </div>

              <p className="proj-desc">{p.desc}</p>

              <ul className="proj-points">
                {p.points.map((pt, i) => <li key={i}>{pt}</li>)}
              </ul>

              <div className="proj-foot">
                <div className="proj-stack">
                  {p.stack.map((s) => <span key={s} className="tag">{s}</span>)}
                </div>
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="proj-link mono">
                  view source ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="other-builds">
          <div className="other-builds-label mono">also on GitHub — smaller builds along the way</div>
          <div className="other-builds-grid">
            {otherBuilds.map((b, i) => (
              <a key={b.name} href={b.link} target="_blank" rel="noopener noreferrer"
                className="other-card reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="other-card-head">
                  <span className="other-card-name">{b.name}</span>
                  <span className="tag other-card-tag">{b.tag}</span>
                </div>
                <p className="other-card-desc">{b.desc}</p>
                <div className="other-card-foot">
                  <div className="other-card-stack">
                    {b.stack.map((s) => <span key={s} className="tag">{s}</span>)}
                  </div>
                  <span className="proj-link mono">↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        <a href="https://github.com/Monudhakad1" target="_blank" rel="noopener noreferrer" className="proj-more mono">
          + a Quora-style Q&A backend and more DSA practice on GitHub ↗
        </a>
      </div>
    </section>
  );
}
