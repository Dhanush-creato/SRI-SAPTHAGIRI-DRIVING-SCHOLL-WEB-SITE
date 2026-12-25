import { FEATURES } from '../data/siteData.js';

export default function Features() {
  return (
    <section id="features" className="section section-white">
      <div className="container">
        <div className="section-header reveal">
          <div className="badge-pill badge-orange">
            <span>🏆</span> Why Choose Us
          </div>
          <h2 className="section-title">
            What Makes Us <span className="gradient-text">Different</span>
          </h2>
          <p className="section-sub">
            Experience premium instruction built around safety, flexibility, dual-control vehicles, and student success.
          </p>
        </div>

        <div className="features-grid reveal">
          {FEATURES.map((feat) => (
            <div className="feat-card" key={feat.title}>
              <div className="icon-box">{feat.icon}</div>
              <h3>{feat.title}</h3>
              <p>{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
