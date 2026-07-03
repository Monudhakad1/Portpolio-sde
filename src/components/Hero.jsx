import TopologyDiagram from './TopologyDiagram.jsx';

const stats = [
  { value: '3', label: 'backend systems shipped' },
  { value: '0%', label: 'error rate under load — ShopSphere' },
  { value: '887', label: 'global rank · LeetCode contest 487' },
  { value: '650+', label: 'DSA problems solved' },
];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <div className="eyebrow">status: open to SDE internship roles</div>
          <h1 className="hero-title">
            Monu Dhakad builds
            <br />
            backend systems that
            <br />
            <span className="hero-accent">don't fall over under load.</span>
            <span className="hero-cursor" aria-hidden="true">_</span>
          </h1>
          <p className="hero-desc">
            Final-year engineering student focused on Java, Spring Boot and event-driven microservices.
            I design the kind of systems that stay correct when three services are mid-transaction and
            Kafka is retrying a failed message — sagas, idempotent consumers, dead-letter topics, the
            unglamorous plumbing that keeps distributed systems honest.
          </p>
          <div className="hero-cta">
            <a href="#work" className="btn btn-primary">See the systems →</a>
            <a href="mailto:monudhakad055@gmail.com" className="btn btn-ghost">Get in touch</a>
          </div>
        </div>
      </div>

      <div className="wrap">
        <TopologyDiagram />
      </div>

      <div className="wrap hero-stats">
        {stats.map((s) => (
          <div key={s.label} className="stat-block">
            <div className="stat-value mono">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
