import { useEffect, useState } from 'react';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + 14);
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => setDone(true), 200);
        }
        return next;
      });
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const light = progress < 40 ? 'stop' : progress < 85 ? 'ready' : 'go';
  const barColor = light === 'stop' ? '#ef4444' : light === 'ready' ? '#f59e0b' : '#10b981';
  const pctColor = light === 'stop' ? '#dc2626' : light === 'ready' ? '#d97706' : '#059669';
  const message =
    light === 'stop' ? 'Stop • Initializing...' : light === 'ready' ? 'Ready • Loading Academy...' : 'Go • Drive Safe!';

  return (
    <div id="loader" className={done ? 'hidden-loader' : ''} aria-live="polite">
      <div className="loader-glow" />
      <img src="/logo_transparent.png" alt="Sri Sapthagiri Driving School" className="loader-logo" />
      <div className="loader-heading">
        <h2>
          Sri Sapthagiri <span className="gold-gradient-text">Driving School</span>
        </h2>
        <p>Mastering the Art of Safe Driving Since 2018</p>
      </div>
      <div className="traffic-light">
        <div className={`tl-item${light === 'stop' ? ' active' : ''}`}>
          <div className={`tl-dot red${light === 'stop' ? ' active' : ''}`}>🔴</div>
          <span className="tl-label red">Stop</span>
        </div>
        <div className={`tl-item${light === 'ready' ? ' active' : ''}`}>
          <div className={`tl-dot amber${light === 'ready' ? ' active' : ''}`}>🟡</div>
          <span className="tl-label amber">Ready</span>
        </div>
        <div className={`tl-item${light === 'go' ? ' active' : ''}`}>
          <div className={`tl-dot green${light === 'go' ? ' active' : ''}`}>🟢</div>
          <span className="tl-label green">Go</span>
        </div>
      </div>
      <div className="loader-bar-wrap">
        <div className="loader-bar" style={{ width: `${progress}%`, backgroundColor: barColor }} />
      </div>
      <div className="loader-status">
        <span className="loader-pct" style={{ color: pctColor }}>
          {progress}%
        </span>
        <span style={{ color: '#cbd5e1' }}>•</span>
        <span>{message}</span>
      </div>
    </div>
  );
}
