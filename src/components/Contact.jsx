const endpoints = [
  { method: 'MAIL', path: '/monudhakad055@gmail.com', href: 'mailto:monudhakad055@gmail.com' },
  { method: 'CALL', path: '/+91-7987648160', href: 'tel:+917987648160' },
  { method: 'GET', path: '/github.com/Monudhakad1', href: 'https://github.com/Monudhakad1' },
  { method: 'GET', path: '/linkedin.com/in/monu-dhakad-42b525276', href: 'https://www.linkedin.com/in/monu-dhakad-42b525276/' },
  { method: 'GET', path: '/leetcode.com/u/monudhakad055', href: 'https://leetcode.com/u/monudhakad055/' },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="wrap">
        <div className="eyebrow">05 — reach out</div>
        <h2 className="section-title">Open to SDE internship & backend roles. Reachable at any of the below.</h2>

        <div className="endpoint-list">
          {endpoints.map((e, i) => (
            <a key={e.path} href={e.href} target="_blank" rel="noopener noreferrer" className="endpoint-row reveal" style={{ transitionDelay: `${i * 45}ms` }}>
              <span className="endpoint-method mono">{e.method}</span>
              <span className="endpoint-path mono">{e.path}</span>
              <span className="endpoint-arrow">↗</span>
            </a>
          ))}
        </div>

        <a href="/Monu_Dhakad_Resume.pdf" download className="btn btn-primary contact-cta">
          Download résumé (PDF) →
        </a>
      </div>
    </section>
  );
}
