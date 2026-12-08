const steps = [
  {
    title: "Discovery",
    description:
      "Discuss your organisation, who the site needs to serve, and what they should be able to do.",
  },
  {
    title: "Scope",
    description:
      "Agree on what to build, how the site should be organised, and which features matter most.",
  },
  {
    title: "Design and build",
    description:
      "Review the design as it takes shape, then follow the build as pages and features come together.",
  },
  {
    title: "Launch",
    description:
      "Test the most important journeys, make final adjustments, and hand over the site.",
  },
];

export default function WorkingProcess() {
  return (
    <section id="process" className="site-section">
      <div className="site-shell">
        <div className="section-heading">
          <h2>From brief to launch</h2>
        </div>
        <ol className="step-list experience-steps" role="list">
          {steps.map((step, index) => (
            <li key={step.title} data-illustration-loop>
              <span className="step-number" aria-hidden="true">
                {index + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
