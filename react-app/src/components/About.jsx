import { useRef, useState } from 'react';
import { FLEET_ITEMS } from '../data/siteData.js';

export default function About() {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    if (!videoRef.current) return;
    const next = !videoRef.current.muted;
    videoRef.current.muted = next;
    setMuted(next);
  };

  return (
    <section id="about" className="section section-white">
      <div className="blob" style={{ top: 0, right: 0, width: 380, height: 380, background: 'rgba(255,251,235,0.95)' }} />
      <div className="container">
        <div className="section-header reveal">
          <div className="badge-pill badge-amber-soft">
            <span>👑</span> Meet Our Founder &amp; Fleet
          </div>
          <h2 className="section-title">
            About <span className="gold-gradient-text">Sri Sapthagiri</span>
          </h2>
          <p className="section-sub">
            Building confident, safe, and responsible drivers across Srinivasapura, KGF, and Kolar since 2018.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-video-wrap reveal">
            <div className="about-video-frame">
              <video ref={videoRef} src="/reel.mp4" autoPlay loop muted playsInline />
              <div className="video-controls">
                <button type="button" className="video-btn" onClick={toggleMute} title={muted ? 'Unmute' : 'Mute'}>
                  {muted ? '🔇' : '🔊'}
                </button>
                <a
                  href="https://www.instagram.com/reel/DNChZ4OJwDt/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video-btn"
                  title="View on Instagram"
                >
                  📸
                </a>
              </div>
            </div>
            <div className="video-float-badge gold-gradient-bg">👑 RTO Master Instructor</div>
          </div>

          <div className="founder-card reveal">
            <div className="founder-pill">👑 Head Instructor &amp; Founder</div>
            <h3>Raghunath Reddy C T</h3>
            <p className="founder-meta">10+ Years Experience • 10,000+ Successful Students • RTO Certified</p>
            <p className="founder-bio">
              Under the expert guidance of <strong>Raghunath Reddy C T</strong>, Sri Sapthagiri Driving School has
              trained thousands of confident drivers. With patient, 1-on-1 personalized instruction, Raghunath Reddy
              ensures that every student masters clutch control, gear shifting, hill start assist, and safe road
              etiquette.
            </p>
            <div className="founder-stats">
              <div className="founder-stat-box">
                <strong>10,000+</strong>
                <span>Students Trained</span>
              </div>
              <div className="founder-stat-box">
                <strong>98%</strong>
                <span>RTO Test Pass Rate</span>
              </div>
            </div>
          </div>
        </div>

        <div className="fleet-header reveal">
          <h3>
            Our Training <span className="gradient-text">Fleet &amp; Vehicles</span>
          </h3>
          <p>Train on modern dual-control Hatchbacks or learn directly on your own vehicle!</p>
        </div>

        <div className="fleet-grid reveal">
          {FLEET_ITEMS.map((item) => (
            <div className="fleet-card" key={item.title}>
              <div className="icon-box">{item.icon}</div>
              <h4>{item.title}</h4>
              <span className="fleet-tag">{item.tag}</span>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="fleet-photo-card reveal">
          <div className="fleet-photo-head">
            <div>
              <span className="eyebrow">Dual-Control Fleet</span>
              <h4>Training Vehicles in Srinivasapura</h4>
            </div>
            <span className="fleet-chip">Maruti Swift &amp; Alto</span>
          </div>
          <div className="fleet-photo-wrap">
            <img src="/cars_fleet.jpg" alt="Sri Sapthagiri Driving School Dual Control Training Cars" />
            <div className="fleet-photo-caption">
              <span>🚗 Red Swift &amp; Blue Alto (Dual Controls)</span>
              <a href="tel:+919945997639">📞 +91 9945997639</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
