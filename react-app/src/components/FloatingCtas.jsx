import { WHATSAPP_NUMBER } from '../firebase.js';

export default function FloatingCtas() {
  return (
    <div className="floating-ctas">
      <a href="tel:+919945997639" className="fab fab-call" title="Call Raghunath Reddy C T">
        <span>📞</span>
        <span className="txt">CALL NOW</span>
      </a>
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
          'Hello Sri Sapthagiri Driving School, I want to inquire about driving classes / RTO services.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fab fab-wa"
        title="Chat on WhatsApp"
      >
        <span>💬</span>
        <span className="txt">WHATSAPP</span>
      </a>
    </div>
  );
}
