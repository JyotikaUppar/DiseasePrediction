const stats = [
  { value: "10,000+", label: "Patients supported" },
  { value: "150+", label: "Disease classes" },
  { value: "20+", label: "Medical specialties" },
  { value: "95%", label: "Top-result confidence" },
];

const About = () => {
  return (
    <section id="about" className="mw-about">
      <div className="mw-container mw-about__grid">
        <div className="mw-about__copy">
          <span className="mw-eyebrow">About MediWare</span>
          <h2>Healthcare guidance that feels structured, fast, and human.</h2>
          <p>
            MediWare is a patient-first healthcare SaaS experience for symptom
            prediction, profile management, and specialist discovery. It helps
            users arrive at care conversations with clearer context and better
            records.
          </p>
          <p>
            The predictor is a decision-support tool, not a diagnosis. The
            interface is designed to encourage responsible next steps and make
            professional consultation easy to find.
          </p>
        </div>

        <div className="mw-stats-grid" aria-label="MediWare platform statistics">
          {stats.map((stat) => (
            <article key={stat.label} className="mw-stat-card">
              <p>{stat.value}</p>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
