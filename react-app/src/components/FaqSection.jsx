import { useState } from 'react';
import { FAQ_GROUPS } from '../data/siteData.js';
import { WHATSAPP_NUMBER } from '../firebase.js';

export default function FaqSection() {
  const [openKey, setOpenKey] = useState(null);

  return (
    <section id="faq" className="section section-white">
      <div className="blob" style={{ top: 0, right: 0, width: 360, height: 360, background: 'rgba(255,251,235,0.95)' }} />
      <div className="container-md">
        <div className="section-header reveal">
          <div className="badge-pill badge-amber">
            <span>❓</span> Frequently Asked Questions
          </div>
          <h2 className="section-title">
            Got Questions? <span className="gold-gradient-text">We Have Answers!</span>
          </h2>
          <p className="section-sub">
            Everything you need to know about Vehicle Insurance, RTO Documentation Works, LLR Exams, and Driving Classes
            in Srinivasapura &amp; Kolar.
          </p>
        </div>

        <div className="faq-groups reveal">
          {FAQ_GROUPS.map((group, gi) => (
            <div className="faq-group" key={group.title}>
              <div className="faq-group-head">
                <span className="emoji">{group.emoji}</span>
                <h3>{group.title}</h3>
              </div>
              <div className="faq-list">
                {group.items.map((item, ii) => {
                  const key = `${gi}-${ii}`;
                  const isOpen = openKey === key;
                  return (
                    <div className={`faq-item${isOpen ? ' open' : ''}`} key={item.q}>
                      <button
                        type="button"
                        className="faq-q"
                        aria-expanded={isOpen}
                        onClick={() => setOpenKey(isOpen ? null : key)}
                      >
                        <span>{item.q}</span>
                        <span className="faq-arrow">↓</span>
                      </button>
                      <div className="faq-a" style={{ maxHeight: isOpen ? '600px' : '0px' }}>
                        <p>{item.a}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="faq-cta-box reveal">
          <h3>Have More Questions About Insurance or RTO Works?</h3>
          <p>
            Speak directly with Head Instructor &amp; RTO Specialist Raghunath Reddy C T on WhatsApp for instant
            guidance.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              'Hello Raghunath Reddy, I have a question about RTO works / Insurance.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            💬 Chat with Raghunath Reddy on WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
}
