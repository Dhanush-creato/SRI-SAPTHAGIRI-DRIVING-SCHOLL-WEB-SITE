import { useEffect, useRef, useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/siteData.js';
import { WHATSAPP_NUMBER } from '../firebase.js';

export default function RtoQuiz() {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [choice, setChoice] = useState(null);
  const [finished, setFinished] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const current = QUIZ_QUESTIONS[idx];

  const handleSelect = (i) => {
    if (choice !== null) return;
    setChoice(i);
    if (i === current.answer) setScore((s) => s + 10);

    timerRef.current = setTimeout(() => {
      if (idx + 1 < QUIZ_QUESTIONS.length) {
        setIdx((prev) => prev + 1);
        setChoice(null);
      } else {
        setFinished(true);
      }
    }, 1400);
  };

  const handleRestart = () => {
    clearTimeout(timerRef.current);
    setIdx(0);
    setScore(0);
    setChoice(null);
    setFinished(false);
  };

  return (
    <section id="rto-challenge" className="section section-soft" style={{ borderTop: '1px solid rgba(226,232,240,0.7)' }}>
      <div className="container-sm">
        <div className="section-header reveal" style={{ marginBottom: 36 }}>
          <div className="badge-pill badge-amber">
            <span>🧠</span> Interactive Challenge
          </div>
          <h2 className="section-title">
            RTO Traffic Signs <span className="gold-gradient-text">Mini-Challenge</span>
          </h2>
          <p className="section-sub">
            Test your knowledge of official Karnataka RTO traffic signs in real time. Can you score a perfect 40/40?
          </p>
        </div>

        <div className="quiz-card reveal">
          <div className="quiz-top">
            <span className="quiz-step">
              {finished ? 'Completed' : `Question ${idx + 1} of ${QUIZ_QUESTIONS.length}`}
            </span>
            <div className="quiz-score">
              <span>🏆 Score:</span> <span className="pts">{score} pts</span>
            </div>
          </div>

          {!finished ? (
            <div className="quiz-body">
              <div className="quiz-sign-circle">{current.sign}</div>
              <div>
                <h3 className="quiz-question">{current.q}</h3>
                <div className="quiz-options">
                  {current.options.map((opt, i) => {
                    let cls = 'quiz-opt';
                    if (choice !== null) {
                      if (i === current.answer) cls += ' correct';
                      else if (i === choice) cls += ' wrong';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        className={cls}
                        disabled={choice !== null}
                        onClick={() => handleSelect(i)}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                <div className="quiz-feedback">
                  {choice !== null ? (choice === current.answer ? `✅ Correct! ${current.tip}` : `❌ ${current.tip}`) : ''}
                </div>
              </div>
            </div>
          ) : (
            <div className="quiz-result">
              <h3>
                You Scored {score} / {QUIZ_QUESTIONS.length * 10}!
              </h3>
              <p>
                {score === QUIZ_QUESTIONS.length * 10
                  ? 'Perfect score! You are ready for the Karnataka RTO Learner’s License exam.'
                  : 'Nice attempt! Practice with our instructors to pass your RTO exam on the first try.'}
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-gold" onClick={handleRestart}>
                  ↺ Retake Challenge
                </button>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    'Hello Sri Sapthagiri, I want to apply for my RTO Learner License.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-slate"
                >
                  🪪 Apply for LLR Assistance
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
