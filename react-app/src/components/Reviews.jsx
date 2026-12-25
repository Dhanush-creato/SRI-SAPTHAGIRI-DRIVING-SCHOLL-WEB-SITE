import { useEffect, useState } from 'react';
import { addDoc, collection, getDocs, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase.js';
import { FALLBACK_REVIEWS } from '../data/siteData.js';

export default function Reviews() {
  const [reviews, setReviews] = useState(FALLBACK_REVIEWS);
  const [index, setIndex] = useState(0);
  const [name, setName] = useState('');
  const [course, setCourse] = useState('LMV Student');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const q = query(collection(db, 'reviews'), orderBy('timestamp', 'desc'));
        const snap = await getDocs(q);
        const loaded = snap.docs.map((d) => d.data());
        if (active && loaded.length > 0) {
          setReviews(loaded);
          setIndex(0);
        }
      } catch (err) {
        console.warn('Using fallback reviews:', err);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const current = reviews[index % reviews.length] || FALLBACK_REVIEWS[0];
  const starsCount = Math.max(1, Math.min(5, Number(current.rating) || 5));
  const maxDots = Math.min(reviews.length, 8);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedText = text.trim();
    if (!trimmedName || !trimmedText) {
      setMsg({ ok: false, text: '⚠️ Please enter your name and review message.' });
      setTimeout(() => setMsg(null), 5000);
      return;
    }
    setSubmitting(true);
    setMsg(null);
    const newReview = {
      name: trimmedName,
      course,
      text: trimmedText,
      rating,
      avatar: (trimmedName.charAt(0) || 'U').toUpperCase(),
    };
    try {
      await addDoc(collection(db, 'reviews'), {
        ...newReview,
        timestamp: serverTimestamp(),
      });
      setReviews((prev) => [newReview, ...prev]);
      setIndex(0);
      setName('');
      setText('');
      setRating(5);
      setMsg({ ok: true, text: '✅ Thank you! Your review has been posted.' });
    } catch (err) {
      console.error('Review submit error:', err);
      setMsg({ ok: false, text: '❌ Failed to submit review. Please try again later.' });
    } finally {
      setSubmitting(false);
      setTimeout(() => setMsg(null), 6000);
    }
  };

  return (
    <section id="testimonials" className="section section-soft">
      <div className="container">
        <div className="section-header reveal">
          <div className="badge-pill badge-orange">Student Reviews</div>
          <h2 className="section-title">
            What Our Students <span className="gradient-text">Say</span>
          </h2>
          <p className="section-sub">
            Read authentic reviews from our successful graduates or share your own driving story below.
          </p>
        </div>

        <div className="reviews-grid reveal">
          <div className="review-carousel-card">
            <div className="quote-mark">“</div>
            <div className="review-active">
              <div className="review-stars">
                {'★'.repeat(starsCount)}
                {'☆'.repeat(5 - starsCount)}
              </div>
              <p className="review-text">&quot;{current.text}&quot;</p>
              <div className="reviewer-row">
                <div className="reviewer-avatar">{(current.avatar || current.name || 'U').charAt(0).toUpperCase()}</div>
                <div>
                  <strong>{current.name || 'Student'}</strong>
                  <span>{current.course || 'LMV Student'}</span>
                </div>
              </div>
            </div>
            <div className="review-nav">
              <button
                type="button"
                className="rev-arrow"
                aria-label="Previous review"
                onClick={() => setIndex((i) => (i - 1 + reviews.length) % reviews.length)}
              >
                ←
              </button>
              <div className="rev-dots">
                {Array.from({ length: maxDots }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`rev-dot${i === index % maxDots ? ' active' : ''}`}
                    aria-label={`Go to review slide ${i + 1}`}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
              <button
                type="button"
                className="rev-arrow"
                aria-label="Next review"
                onClick={() => setIndex((i) => (i + 1) % reviews.length)}
              >
                →
              </button>
            </div>
          </div>

          <div className="review-form-card">
            <h3>Share Your Experience</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-grid-2">
                <div className="field">
                  <label htmlFor="reviewName">Your Name</label>
                  <input
                    type="text"
                    id="reviewName"
                    name="reviewName"
                    required
                    maxLength={60}
                    autoComplete="name"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="reviewCourse">Course Taken</label>
                  <select id="reviewCourse" value={course} onChange={(e) => setCourse(e.target.value)}>
                    <option value="LMV Student">Light Motor Vehicle (LMV)</option>
                    <option value="Two Wheeler Student">Two Wheeler</option>
                    <option value="Two+LMV Student">Two + LMV Combo</option>
                    <option value="HMV Student">Heavy Motor Vehicle (HMV)</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label>Rating</label>
                <div className="star-picker">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      key={val}
                      type="button"
                      className={val <= rating ? 'active' : ''}
                      onClick={() => setRating(val)}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <div className="field">
                <label htmlFor="reviewText">Your Review</label>
                <textarea
                  id="reviewText"
                  rows={4}
                  required
                  maxLength={600}
                  placeholder="Tell us about your learning experience with our instructors..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
              </div>
              <button
                type="submit"
                className="btn btn-orange"
                disabled={submitting}
                style={{ width: '100%', textTransform: 'none', fontSize: '0.9rem' }}
              >
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
              {msg && (
                <div className="form-msg" style={{ color: msg.ok ? '#059669' : '#dc2626' }}>
                  {msg.text}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
