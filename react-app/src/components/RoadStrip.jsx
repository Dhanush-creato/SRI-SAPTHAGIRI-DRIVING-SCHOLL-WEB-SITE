export default function RoadStrip() {
  return (
    <section className="road-strip-section">
      <div className="road-strip" aria-hidden="true">
        <div className="road-dashes" />
        <div className="road-car-emoji">🚗</div>
      </div>
      <div className="container-sm reveal">
        <h2 className="section-title">
          Ready to <span className="gradient-text">Hit the Road?</span>
        </h2>
        <p className="section-sub" style={{ marginBottom: 28 }}>
          Join thousands of confident drivers who started their journey with Sri Sapthagiri Driving School.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#contact" className="btn btn-orange" style={{ textTransform: 'none', fontSize: '0.95rem' }}>
            Get Started Today
          </a>
          <a
            href="/simulator.html"
            className="btn btn-amber-outline"
            style={{ textTransform: 'none', fontSize: '0.95rem', border: '2px solid #fbbf24' }}
          >
            🎮 Play Driving Simulator →
          </a>
        </div>
      </div>
    </section>
  );
}
