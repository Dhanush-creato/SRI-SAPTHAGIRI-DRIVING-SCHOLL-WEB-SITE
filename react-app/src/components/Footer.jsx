export default function Footer({ onOpenAi }) {
  return (
    <footer className="site-footer">
      <div className="footer-accent" />
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="brand-link">
              <div className="footer-logo-box">
                <img src="/logo_transparent.png" alt="Sri Sapthagiri Driving School Logo" />
              </div>
              <div className="brand-text">
                <span className="brand-title" style={{ fontSize: '1.25rem' }}>
                  Sri Sapthagiri
                </span>
                <span className="brand-sub" style={{ color: '#d97706' }}>
                  Driving School
                </span>
              </div>
            </a>
            <p>
              Your trusted partner for safe, professional driving education in Srinivasapura, Kolar &amp; KGF since
              2018. Led by Head Instructor <strong style={{ color: '#0f172a' }}>Raghunath Reddy C T</strong>.
            </p>
            <div className="footer-brand-btns">
              <a href="tel:+919945997639" className="footer-btn-call">
                📞 Call Agent
              </a>
              <a href="https://wa.me/919945997639" target="_blank" rel="noopener noreferrer" className="footer-btn-wa">
                💬 WhatsApp
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#home">› Home</a>
              </li>
              <li>
                <a href="#about">› About Instructor &amp; Fleet</a>
              </li>
              <li>
                <a href="#courses">› Courses &amp; Pricing</a>
              </li>
              <li>
                <a href="#fee-calculator">🧮 Instant Fee Estimator</a>
              </li>
              <li>
                <a href="#insurance">🛡️ United India Insurance</a>
              </li>
              <li>
                <a href="#rto-services">📑 RTO Works (DL / RC / Tax)</a>
              </li>
              <li>
                <a href="#rto-challenge" style={{ color: '#b45309', fontWeight: 800 }}>
                  🧠 RTO Traffic Quiz
                </a>
              </li>
              <li>
                <a
                  href="#ai-assistant"
                  style={{ color: '#d97706', fontWeight: 800 }}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenAi?.();
                  }}
                >
                  🤖 AI Driving Assistant
                </a>
              </li>
              <li>
                <a href="/simulator.html" style={{ color: '#ea580c', fontWeight: 800 }}>
                  🎮 3D Driving Simulator
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Key Services</h4>
            <ul>
              <li>🚗 Car Driving Training (Swift &amp; Alto)</li>
              <li>🔑 Training on Your Own Vehicle</li>
              <li>🛵 Two Wheeler Training (Bike/Scooter)</li>
              <li>🏆 Two Wheeler + LMV Combo Package</li>
              <li>🛡️ United India Vehicle Insurance Renewal</li>
              <li>🪪 Driving License (DL) Renewal</li>
              <li>🔄 Vehicle RC Transfer (Form 29/30)</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Info</h4>
            <ul>
              <li>📍 MG Road, Near SBI Bank, Bhagyalakshmi Store Inside Trimula Complex, Srinivasapura, Karnataka</li>
              <li>
                📞{' '}
                <a href="tel:+919945997639" style={{ fontWeight: 800 }}>
                  +91 9945997639 / +91 9844679410
                </a>
              </li>
              <li>⏰ Mon–Sat: 6:00 AM – 8:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Sri Sapthagiri Driving School. All rights reserved.</p>
          <p>Made with ❤️ for safer roads in Srinivasapura, KGF &amp; Kolar</p>
        </div>
      </div>
    </footer>
  );
}
