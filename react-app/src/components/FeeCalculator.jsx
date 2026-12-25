import { useState } from 'react';
import { WHATSAPP_NUMBER } from '../firebase.js';

const CATEGORIES = [
  { id: 'car', base: 4999, name: 'Car LMV', title: '🚗 Car (LMV)', sub: 'Swift / Alto' },
  { id: 'bike', base: 2499, name: 'Two Wheeler', title: '🛵 Two Wheeler', sub: 'Bike / Scooter' },
  { id: 'combo', base: 6999, name: 'Bike + Car Combo', title: '🏆 Bike + Car Combo', sub: 'Best Value' },
  { id: 'hmv', base: 10999, name: 'Heavy Vehicle (HMV)', title: '🚛 Heavy Vehicle', sub: 'Commercial HMV' },
];

const VEHICLES = [
  { id: 'swift', adj: 500, label: 'Swift', title: '🚘 Swift AC', sub: '+₹500' },
  { id: 'alto', adj: 0, label: 'Alto 800', title: '🚗 Alto 800', sub: 'Standard' },
  { id: 'own', adj: -500, label: 'Own Car', title: '🔑 Own Car', sub: '-₹500' },
];

const TIMINGS = [
  { slot: 'MORNING', desc: 'Morning (6:00 AM - 10:00 AM)', title: '🌅 Morning', sub: '6 AM - 10 AM' },
  { slot: 'EVENING', desc: 'Evening (4:00 PM - 8:00 PM)', title: '🌆 Evening', sub: '4 PM - 8 PM' },
  { slot: 'WEEKEND', desc: 'Weekend (Sat & Sun)', title: '📅 Weekend', sub: 'Sat & Sun' },
];

export default function FeeCalculator() {
  const [cat, setCat] = useState(CATEGORIES[0]);
  const [veh, setVeh] = useState(VEHICLES[0]);
  const [timing, setTiming] = useState(TIMINGS[0]);
  const [rto, setRto] = useState(true);

  const showVehicle = cat.id === 'car' || cat.id === 'combo';
  const total = cat.base + (showVehicle ? veh.adj : 0) + (rto ? 1000 : 0);
  const categoryLabel = showVehicle ? `${cat.name} (${veh.label})` : cat.name;

  const waMsg =
    `Hello Sri Sapthagiri Driving School, I calculated my custom package:\n` +
    `• Course: ${categoryLabel}\n` +
    `• Preferred Time: ${timing.desc}\n` +
    `• License Support: ${rto ? 'Included' : 'Not Included'}\n` +
    `• Estimated Fee: ₹${total.toLocaleString('en-IN')}\n` +
    `I want to book my batch!`;

  return (
    <section id="fee-calculator" className="section section-white">
      <div className="blob" style={{ top: '20%', right: -80, width: 360, height: 360, background: 'rgba(255,251,235,0.95)' }} />
      <div className="container-md">
        <div className="section-header reveal">
          <div className="badge-pill badge-amber">
            <span>🧮</span> Instant Price Estimator
          </div>
          <h2 className="section-title">
            Calculate Your <span className="gold-gradient-text">Custom Batch Fee</span>
          </h2>
          <p className="section-sub">
            Customize your driving course, vehicle preference, and batch timing to see your exact fee estimate in real
            time!
          </p>
        </div>

        <div className="calc-grid reveal">
          <div className="calc-controls">
            <div>
              <span className="calc-label">1. Select Vehicle Category:</span>
              <div className="calc-options-2">
                {CATEGORIES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`calc-btn${cat.id === item.id ? ' active-amber' : ''}`}
                    onClick={() => setCat(item)}
                  >
                    <strong>{item.title}</strong>
                    <span>{item.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {showVehicle && (
              <div>
                <span className="calc-label">2. Select Training Car Preference:</span>
                <div className="calc-options-3">
                  {VEHICLES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`calc-btn center${veh.id === item.id ? ' active-dark' : ''}`}
                      onClick={() => setVeh(item)}
                    >
                      <strong>{item.title}</strong>
                      <span>{item.sub}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <span className="calc-label">3. Preferred Batch Timing:</span>
              <div className="calc-options-3">
                {TIMINGS.map((item) => (
                  <button
                    key={item.slot}
                    type="button"
                    className={`calc-btn center${timing.slot === item.slot ? ' active-dark' : ''}`}
                    onClick={() => setTiming(item)}
                  >
                    <strong>{item.title}</strong>
                    <span>{item.sub}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="calc-toggle-box">
              <label htmlFor="rtoCheckbox">
                <strong>Include Full RTO License Assistance?</strong>
                <span>Learner’s Permit, RTO Test Coaching &amp; Final DL (+₹1,000)</span>
              </label>
              <input id="rtoCheckbox" type="checkbox" checked={rto} onChange={(e) => setRto(e.target.checked)} />
            </div>
          </div>

          <div className="calc-summary">
            <div>
              <div className="calc-pill">👑 Guaranteed Transparent Price</div>
              <span className="calc-est-label">Estimated Course Fee</span>
              <div className="calc-price">₹{total.toLocaleString('en-IN')}</div>
              <div className="calc-rows">
                <div className="calc-row">
                  <span>Selected Category:</span>
                  <strong>{categoryLabel}</strong>
                </div>
                <div className="calc-row">
                  <span>Batch Slot:</span>
                  <strong>{timing.slot}</strong>
                </div>
                <div className="calc-row">
                  <span>RTO License Support:</span>
                  <strong className={rto ? 'green' : ''}>{rto ? 'Included (+₹1,000)' : 'Not Included'}</strong>
                </div>
                <div className="calc-row">
                  <span>Instructor:</span>
                  <strong className="amber">Raghunath Reddy C T</strong>
                </div>
              </div>
            </div>
            <div className="calc-cta-wrap">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                💬 Reserve This Batch via WhatsApp →
              </a>
              <span className="calc-note">Zero registration fees up-front</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
