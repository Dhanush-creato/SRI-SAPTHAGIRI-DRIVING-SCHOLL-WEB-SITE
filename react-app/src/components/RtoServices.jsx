import { RTO_SERVICES } from '../data/siteData.js';
import { WHATSAPP_NUMBER } from '../firebase.js';

export default function RtoServices() {
  return (
    <section id="rto-services" className="section section-soft">
      <div className="blob" style={{ top: '30%', left: -80, width: 360, height: 360, background: 'rgba(254,243,199,0.6)' }} />
      <div className="container">
        <div className="section-header reveal">
          <div className="badge-pill badge-orange">
            <span>📑</span> Official RTO Documentation
          </div>
          <h2 className="section-title">
            Complete <span className="gold-gradient-text">RTO Services</span>
          </h2>
          <p className="section-sub">
            Hassle-free, doorstep RTO documentation assistance for{' '}
            <strong style={{ color: '#0f172a' }}>
              Driving License Renewal, RC Transfer, Road Tax, Fitness Certificate &amp; NOC
            </strong>{' '}
            across Srinivasapura, Kolar, and Karnataka RTOs!
          </p>
        </div>

        <div className="rto-grid reveal">
          {RTO_SERVICES.map((svc) => (
            <div className="rto-card" key={svc.title}>
              <div>
                <div className="rto-card-top">
                  <div className="course-icon">{svc.icon}</div>
                  <span className="rto-chip">{svc.chip}</span>
                </div>
                <h3>{svc.title}</h3>
                <p>{svc.desc}</p>
                <ul className="check-list">
                  {svc.features.map((feat) => (
                    <li key={feat}>
                      <span className="chk">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(svc.waText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-rto"
              >
                {svc.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="cta-banner-orange reveal">
          <div>
            <h3>Need Express RTO Document Work?</h3>
            <p>Get 100% door-step RTO consultation with zero standing in line!</p>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              'Hello Sri Sapthagiri, I need urgent RTO service consultation.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-white"
            style={{ textTransform: 'none', fontSize: '0.86rem' }}
          >
            💬 WhatsApp RTO Agent Now
          </a>
        </div>
      </div>
    </section>
  );
}
