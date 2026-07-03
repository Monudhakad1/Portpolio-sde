const records = [
  {
    metric: 'Rank 887',
    detail: 'LeetCode Weekly Contest 487, out of 40,000+ participants',
  },
  {
    metric: '650+',
    detail: 'DSA problems solved across LeetCode and GeeksforGeeks',
  },
  {
    metric: '3 certs',
    detail: 'Spring Boot & Spring AI (Telusko) · DSA (Physics Wallah) · MySQL (HackerRank)',
  },
];

export default function Record() {
  return (
    <section id="record" className="section">
      <div className="wrap record-grid">
        <div>
          <div className="eyebrow">04 — track record</div>
          <h2 className="section-title">Competitive programming, on the side.</h2>
          <p className="section-sub">
            Building systems and grinding DSA aren't separate tracks for me — one keeps
            the other honest on complexity and edge cases.
          </p>

          <div className="edu-block">
            <div className="edu-label mono">education</div>
            <div className="edu-name">B.Tech, Electronics & Telecommunication Engineering</div>
            <div className="edu-sub mono">IET DAVV, Indore · 2023 – 2027</div>
          </div>
        </div>

        <div className="record-list">
          {records.map((r, i) => (
            <div key={r.metric} className="record-item reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="record-metric mono">{r.metric}</div>
              <div className="record-detail">{r.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
