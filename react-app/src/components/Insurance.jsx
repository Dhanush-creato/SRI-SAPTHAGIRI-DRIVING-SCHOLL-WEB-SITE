import { INSURANCE_CARDS, INSURANCE_STATES } from '../data/siteData.js';
import { WHATSAPP_NUMBER } from '../firebase.js';

export default function Insurance() {
  return (
    <section id="insurance" className="section section-white">
      <div className="blob" style={{ top: 0, right: -60, width: 360, height: 360, background: 'rgba(255,251,235,0.9)' }} />
      <div className="blob" style={{ bottom: 0, left: -60, width: 360, height: 360, background: 'rgba(239,246,255,0.95)' }} />
      <div className="container">
        <div className="section-header reveal">
          <div className="badge-pill badge-blue">
            <span>🛡️</span> South India Authorized Agency
          </div>
          <h2 className="section-title">
            United India <span className="gradient-text-blue">Vehicle Insurance</span>
          </h2>
          <p className="section-sub">
            Leading authorized insurance agency representing{' '}
            <strong style={{ color: '#0f172a' }}>United India Insurance Co. Ltd.</strong> providing premium personal and
            commercial vehicle coverage across the entire South India zone.
          </p>
          <div className="state-pills">
            {INSURANCE_STATES.map((state) => (
              <span className="state-pill" key={state}>
                📍 {state}
              </span>
            ))}
          </div>
        </div>

        <div className="insurance-grid reveal">
          {INSURANCE_CARDS.map((card) => (
            <div className="insurance-card" key={card.title}>
              <div>
                <div className="icon-box">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <ul className="check-list blue">
                  {card.features.map((feat) => (
                    <li key={feat}>
                      <span className="chk">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(card.waText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-blue"
              >
                Get South India Quote →
              </a>
            </div>
          ))}
        </div>

        <div className="cta-banner-blue reveal">
          <div>
            <div className="eyebrow-pill">
              <span>📜</span> Instant South India Online Renewal in 5 Minutes
            </div>
            <h3>Renew Your Insurance from Anywhere in South India</h3>
            <p>
              No physical inspection needed. WhatsApp your RC book copy to our agent &amp; receive your policy
              instantly. Authorized United India Insurance coverage for KA, AP, TS, TN, and KL vehicles.
            </p>
          </div>
          <div className="cta-banner-btns">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hello Sri Sapthagiri, I want to renew my Vehicle Insurance with United India Insurance.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-amber-solid"
            >
              💬 WhatsApp RC Copy
            </a>
            <a href="tel:+919945997639" className="btn btn-blue-outline">
              📞 Call Insurance Agent
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
