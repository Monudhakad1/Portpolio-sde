export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="wrap about-grid">
        <div className="eyebrow">01 — summary</div>
        <p className="about-text">
          I'm a final-year Electronics &amp; Telecommunication Engineering student at IET DAVV, Indore,
          who ended up spending most of his time in backend systems instead. Three end-to-end systems
          in Java and Spring Boot so far — an event-driven microservices platform on Apache Kafka, an
          AI-powered code review agent, and a JWT/OAuth2 auth service — each one built solo, from
          architecture diagram to deployed containers. I like the parts of backend engineering most
          people skip: what happens when a Kafka consumer crashes mid-batch, how to stop two requests
          from overselling the same item, how a Saga rolls itself back cleanly. Currently looking for
          an SDE internship where I can do more of that, at scale.
        </p>
      </div>
    </section>
  );
}
