import { useState } from 'react';

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const fullName = String(formData.get('name') || '').trim();
    const phoneDigits = String(formData.get('phone') || '').replace(/\D/g, '');
    if (!fullName) {
      setStatus({ ok: false, msg: '⚠️ Please enter your full name.' });
      setTimeout(() => setStatus(null), 5000);
      return;
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      setStatus({ ok: false, msg: '⚠️ Please enter a valid 10-digit phone number.' });
      setTimeout(() => setStatus(null), 5000);
      return;
    }
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setStatus({ ok: true, msg: '✅ Thank you! We will contact you shortly.' });
        form.reset();
      } else {
        setStatus({ ok: false, msg: '❌ Failed to send enquiry. Please call or WhatsApp us directly.' });
      }
    } catch {
      setStatus({ ok: false, msg: '❌ Network error. Please call or WhatsApp +91 9945997639.' });
    } finally {
      setSending(false);
      setTimeout(() => setStatus(null), 6000);
    }
  };

  return (
    <section id="contact" className="section section-white" style={{ borderBottom: 'none' }}>
      <div className="container">
        <div className="section-header reveal">
          <div className="badge-pill badge-orange">Get In Touch</div>
          <h2 className="section-title">
            Enroll <span className="gradient-text">Today</span>
          </h2>
          <p className="section-sub">Fill out the form below and our team will get back to you within 24 hours.</p>
        </div>

        <div className="contact-grid reveal">
          <div className="contact-info-list">
            <div className="contact-item">
              <div className="contact-emoji">📍</div>
              <div>
                <span className="label">Location</span>
                <p>MG Road, Near SBI Bank, Bhagyalakshmi Store Inside Trimula Complex, Srinivasapura</p>
                <a
                  href="https://maps.app.goo.gl/r3GZM8SPe6FAwpY98?g_st=ac"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-link"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-emoji">📞</div>
              <div>
                <span className="label">Phone &amp; WhatsApp</span>
                <p style={{ marginBottom: 6 }}>
                  <a href="tel:+919945997639" className="main-link">
                    +91 9945997639
                  </a>
                  <a href="https://wa.me/919945997639" target="_blank" rel="noopener noreferrer" className="wa-chip">
                    💬 WhatsApp
                  </a>
                </p>
                <p>
                  <a href="tel:+919844679410" className="main-link">
                    +91 9844679410
                  </a>
                  <a href="https://wa.me/919844679410" target="_blank" rel="noopener noreferrer" className="wa-chip">
                    💬 WhatsApp
                  </a>
                </p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-emoji">🕐</div>
              <div>
                <span className="label">Hours</span>
                <p>Mon – Sat: 6:00 AM – 8:00 PM</p>
                <p style={{ color: '#64748b' }}>Sunday: 7:00 AM – 1:00 PM</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-emoji">📸</div>
              <div>
                <span className="label">Instagram</span>
                <a
                  href="https://www.instagram.com/srisapthagiridrivingschool"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="main-link"
                >
                  @srisapthagiridrivingschool
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            <h3>Send an Enquiry</h3>
            <form onSubmit={handleSubmit}>
              <input type="hidden" name="access_key" value={import.meta.env.VITE_WEB3FORMS_KEY || ''} />
              <div className="form-grid-2">
                <div className="field">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" name="name" required maxLength={80} autoComplete="name" placeholder="Your full name" />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" required maxLength={20} autoComplete="tel" placeholder="+91 XXXXX XXXXX" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="course">Course Interested In</label>
                <select id="course" name="course" required defaultValue="">
                  <option value="" disabled>
                    Select a course
                  </option>
                  <option>Two Wheeler Training</option>
                  <option>Light Motor Vehicle (Car)</option>
                  <option>Two Wheeler + LMV (Best Value)</option>
                  <option>Heavy Motor Vehicle (HMV)</option>
                  <option>License Assistance Only</option>
                  <option>United India Vehicle Insurance</option>
                  <option>RTO Services (DL / RC / Tax / NOC)</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="message">Message (Optional)</label>
                <textarea id="message" name="message" rows={4} placeholder="Any questions or preferred timings..." />
              </div>
              <button
                type="submit"
                className="btn btn-orange"
                disabled={sending}
                style={{ width: '100%', textTransform: 'none', fontSize: '0.95rem' }}
              >
                {sending ? 'Sending...' : 'Send Enquiry 🚀'}
              </button>
              {status && (
                <div className="form-msg" style={{ color: status.ok ? '#059669' : '#dc2626' }}>
                  {status.msg}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
