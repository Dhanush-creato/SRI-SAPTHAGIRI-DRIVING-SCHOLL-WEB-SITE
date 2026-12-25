import { useEffect, useRef, useState } from 'react';
import { WHATSAPP_NUMBER } from '../firebase.js';

const STATS = [
  { target: 10000, suffix: '+', label: 'Students Trained' },
  { target: 98, suffix: '%', label: 'RTO Pass Rate' },
  { target: 8, suffix: '+', label: 'Years Since 2018' },
  { target: 15, suffix: '+', label: 'Expert Instructors' },
];

export default function Hero() {
  const canvasRef = useRef(null);
  const statsRef = useRef(null);
  const [course, setCourse] = useState('Car (LMV)');
  const [batch, setBatch] = useState('Morning (6am-10am)');
  const [counts, setCounts] = useState(STATS.map((s) => s.target));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    let w = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let h = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth || window.innerWidth;
      h = canvas.height = canvas.offsetHeight || window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const dots = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 3 + 1.5,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      color: i % 2 === 0 ? 'rgba(245, 158, 11, 0.25)' : 'rgba(249, 115, 22, 0.18)',
    }));

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.color;
        ctx.fill();
      });
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    let started = false;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          const start = performance.now();
          const duration = 1200;
          const step = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setCounts(STATS.map((s) => Math.floor(eased * s.target)));
            if (t < 1) requestAnimationFrame(step);
            else setCounts(STATS.map((s) => s.target));
          };
          requestAnimationFrame(step);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleBook = (e) => {
    e.preventDefault();
    const text = `Hello Sri Sapthagiri Driving School! I want to book a slot:\n• Course: ${course}\n• Preferred Batch: ${batch}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="home" className="hero">
      <canvas ref={canvasRef} id="heroCanvas" aria-hidden="true" />
      <div className="blob" style={{ top: 40, left: 40, width: 360, height: 360, background: 'rgba(255,237,213,0.75)' }} />
      <div className="blob" style={{ top: 140, right: 40, width: 440, height: 440, background: 'rgba(254,243,199,0.7)' }} />
      <div className="blob" style={{ bottom: 30, left: '32%', width: 320, height: 320, background: 'rgba(255,251,235,0.9)' }} />

      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-badge">
              <span className="live-dot" />
              <span>👑 #1 Driving School in Srinivasapura, Kolar &amp; KGF</span>
            </div>
            <h1 className="hero-title">
              Master Driving With <span className="gold-gradient-text">Gold Standard</span> Confidence
            </h1>
            <p className="hero-sub">
              Personalized 1-on-1 driving instruction by Head Instructor <strong>Raghunath Reddy C T</strong>. Modern
              dual-control Swift AC, Alto 800, &amp; Training on Your Own Vehicle!
            </p>
            <div className="hero-btns">
              <a href="#contact" className="btn btn-gold">
                <span>👑</span> Enroll Now →
              </a>
              <a href="/simulator.html" className="btn btn-slate">
                <span>🎮</span> Play 3D Simulator
              </a>
              <a href="#rto-challenge" className="btn btn-amber-outline">
                <span>📝</span> RTO Exam Test
              </a>
            </div>
          </div>

          <div className="booking-card">
            <div className="booking-header">
              <div className="booking-eyebrow">
                <span className="live-dot" />
                <span>Live Admissions Active</span>
              </div>
              <h2>Book Your Driving Slot</h2>
              <p>Get certified by Head Instructor Raghunath Reddy C T.</p>
            </div>

            <form onSubmit={handleBook}>
              <div className="booking-group">
                <span className="booking-label">Select Course</span>
                <div className="booking-grid-3">
                  {[
                    { value: 'Car (LMV)', label: '🚗 Car (LMV)' },
                    { value: 'Bike / Two Wheeler', label: '🛵 Bike' },
                    { value: 'Bike + Car Combo', label: '🏆 Combo' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`slot-btn${course === opt.value ? ' active' : ''}`}
                      onClick={() => setCourse(opt.value)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="booking-group">
                <span className="booking-label">Select Batch Time</span>
                <div className="booking-grid-2">
                  {[
                    { value: 'Morning (6am-10am)', label: '🌅 Morning (6am-10am)' },
                    { value: 'Evening (4pm-8pm)', label: '🌇 Evening (4pm-8pm)' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`slot-btn${batch === opt.value ? ' active' : ''}`}
                      onClick={() => setBatch(opt.value)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="booking-perks">
                <div>
                  <span>✓</span>
                  <span>Includes RTO Driving License Assistance</span>
                </div>
                <div>
                  <span>✓</span>
                  <span>98% Pass Guarantee on First Attempt</span>
                </div>
              </div>

              <button type="submit" className="btn btn-gold booking-submit">
                <span>⚡</span> Book Slot via WhatsApp
              </button>
            </form>
          </div>
        </div>

        <div className="hero-stats" ref={statsRef}>
          {STATS.map((stat, idx) => (
            <div className="stat-card" key={stat.label}>
              <div className="stat-value">
                {counts[idx].toLocaleString('en-IN')}
                {stat.suffix}
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
