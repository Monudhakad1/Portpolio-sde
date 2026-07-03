const groups = [
  { label: 'Languages', items: ['Java', 'C++', 'SQL'] },
  { label: 'Backend & Frameworks', items: ['Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'REST APIs'] },
  { label: 'Distributed Systems', items: ['Apache Kafka', 'Microservices', 'Eureka', 'API Gateway', 'Saga Pattern'] },
  { label: 'Databases & Caching', items: ['MySQL', 'MongoDB', 'Redis'] },
  { label: 'Tools & DevOps', items: ['Docker', 'Git', 'GitHub Actions', 'Postman', 'Swagger', 'JUnit', 'JMeter'] },
  { label: 'Core CS', items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'System Design'] },
];

export default function Stack() {
  return (
    <section id="stack" className="section">
      <div className="wrap">
        <div className="eyebrow">03 — the stack</div>
        <h2 className="section-title">What's actually running under the hood.</h2>
        <p className="section-sub">No tool listed here without a project behind it.</p>

        <div className="stack-grid">
          {groups.map((g, i) => (
            <div key={g.label} className="stack-group reveal" style={{ transitionDelay: `${i * 50}ms` }}>
              <div className="stack-group-label mono">{g.label}</div>
              <div className="stack-items">
                {g.items.map((it) => <span key={it} className="tag">{it}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
