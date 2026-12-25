import { useState } from 'react';
import { COURSES } from '../data/siteData.js';
import { WHATSAPP_NUMBER } from '../firebase.js';

function CourseCard({ course }) {
  const [spot, setSpot] = useState('none');

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSpot(`radial-gradient(500px circle at ${x}px ${y}px, rgba(245, 158, 11, 0.18), transparent 45%)`);
  };

  return (
    <article className={`course-card${course.featured ? ' featured' : ''}`} onMouseMove={onMove}>
      <div className="course-spotlight" style={{ background: spot }} />
      {course.featured && <div className="featured-ribbon gold-gradient-bg">👑 Most Popular Choice</div>}
      <div>
        <div className="course-top">
          <div className="course-icon">{course.icon}</div>
          <span className="course-pill">{course.badge}</span>
        </div>
        <h3>{course.title}</h3>
        <p className="course-sub">{course.sub}</p>
        <div className="course-price-box">
          <div className="course-price">
            <strong>{course.price}</strong>
            <span>/ Complete</span>
          </div>
          <span className="course-duration">⏱️ {course.duration}</span>
        </div>
        <ul className="check-list">
          {course.features.map((feat) => (
            <li key={feat}>
              <span className="chk">✓</span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="course-actions">
        <a href="#contact" className="btn btn-amber-outline">
          Book Callback →
        </a>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(course.waText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn ${course.featured ? 'btn-gold' : 'btn-dark'}`}
        >
          💬 Enroll via WhatsApp
        </a>
      </div>
    </article>
  );
}

export default function Courses() {
  return (
    <section id="courses" className="section section-soft">
      <div className="blob" style={{ top: '20%', left: -80, width: 360, height: 360, background: 'rgba(254,243,199,0.75)' }} />
      <div className="blob" style={{ bottom: 30, right: -60, width: 360, height: 360, background: 'rgba(255,237,213,0.65)' }} />
      <div className="container">
        <div className="section-header reveal">
          <div className="badge-pill badge-amber">
            <span>✨</span> Gold Executive Training Packages
          </div>
          <h2 className="section-title">
            Our Premium <span className="gold-gradient-text">Driving Courses</span>
          </h2>
          <p className="section-sub">
            Transparent pricing with zero hidden fees. Personalized 1-on-1 instruction by Head Instructor Raghunath
            Reddy C T.
          </p>
        </div>

        <div className="courses-grid reveal">
          {COURSES.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
