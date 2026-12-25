// ─── TRAFFIC LIGHT LOADER ────────────────────────────────────────────────────
(function initLoader() {
  const loader = document.getElementById('loader');
  const bar = document.getElementById('loaderBar');
  const pct = document.getElementById('loaderPct');
  const msg = document.getElementById('loaderMsg');
  const tlStop = document.getElementById('tlStop');
  const tlReady = document.getElementById('tlReady');
  const tlGo = document.getElementById('tlGo');
  if (!loader) return;

  let progress = 0;
  const setLight = (state) => {
    [tlStop, tlReady, tlGo].forEach((el) => {
      el.classList.remove('active');
      el.querySelector('.tl-dot').classList.remove('active');
    });
    const active = state === 'stop' ? tlStop : state === 'ready' ? tlReady : tlGo;
    active.classList.add('active');
    active.querySelector('.tl-dot').classList.add('active');
  };

  const timer = setInterval(() => {
    progress = Math.min(100, progress + 12);
    bar.style.width = `${progress}%`;
    pct.textContent = `${progress}%`;

    if (progress < 40) {
      setLight('stop');
      bar.style.backgroundColor = '#ef4444';
      pct.style.color = '#dc2626';
      msg.textContent = 'Stop • Initializing...';
    } else if (progress < 85) {
      setLight('ready');
      bar.style.backgroundColor = '#f59e0b';
      pct.style.color = '#d97706';
      msg.textContent = 'Ready • Loading Academy...';
    } else {
      setLight('go');
      bar.style.backgroundColor = '#10b981';
      pct.style.color = '#059669';
      msg.textContent = 'Go • Drive Safe!';
    }

    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(() => loader.classList.add('hidden-loader'), 220);
    }
  }, 110);
})();

// ─── NAVBAR & MOBILE MENU ────────────────────────────────────────────────────
const siteHeader = document.getElementById('siteHeader');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
  if (siteHeader) siteHeader.classList.toggle('scrolled', window.scrollY > 30);
});

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

// Active nav link highlight on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links-pill a');
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = `#${entry.target.id}`;
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
    }
  });
}, { threshold: 0.35 });
sections.forEach((sec) => navObserver.observe(sec));

// ─── HERO AMBIENT CANVAS PARTICLES ───────────────────────────────────────────
(function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  const dots = [];

  const resize = () => {
    w = canvas.width = canvas.offsetWidth || window.innerWidth;
    h = canvas.height = canvas.offsetHeight || window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 28; i++) {
    dots.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 3 + 1.5,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      color: i % 2 === 0 ? 'rgba(245, 158, 11, 0.25)' : 'rgba(249, 115, 22, 0.18)',
    });
  }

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
    requestAnimationFrame(tick);
  };
  tick();
})();

// ─── SCROLL REVEAL & COUNTERS ────────────────────────────────────────────────
const animateCounter = (el) => {
  const target = Number(el.dataset.target || 0);
  if (!target || el.dataset.done) return;
  el.dataset.done = '1';
  const duration = 1400;
  const start = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.floor(eased * target).toLocaleString('en-IN');
    if (t < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString('en-IN');
  };
  requestAnimationFrame(step);
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const heroStats = document.getElementById('heroStats');
if (heroStats) {
  const statsObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      heroStats.querySelectorAll('.stat-num').forEach(animateCounter);
      statsObs.disconnect();
    }
  }, { threshold: 0.25 });
  statsObs.observe(heroStats);
}

// ─── HERO BOOKING CARD ───────────────────────────────────────────────────────
(function initHeroBooking() {
  const courseGroup = document.getElementById('bookingCourseGroup');
  const batchGroup = document.getElementById('bookingBatchGroup');
  const bookingForm = document.getElementById('heroBookingForm');
  if (!courseGroup || !batchGroup || !bookingForm) return;

  let selectedCourse = 'Car (LMV)';
  let selectedBatch = 'Morning (6am-10am)';

  courseGroup.querySelectorAll('.slot-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      courseGroup.querySelectorAll('.slot-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedCourse = btn.dataset.value;
    });
  });

  batchGroup.querySelectorAll('.slot-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      batchGroup.querySelectorAll('.slot-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedBatch = btn.dataset.value;
    });
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = `Hello Sri Sapthagiri Driving School! I want to book a slot:\n• Course: ${selectedCourse}\n• Preferred Batch: ${selectedBatch}`;
    window.open(`https://wa.me/919945997639?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  });
})();

// ─── ABOUT VIDEO MUTE TOGGLE ─────────────────────────────────────────────────
const muteBtn = document.getElementById('muteBtn');
const promoVideo = document.getElementById('promoVideo');
if (muteBtn && promoVideo) {
  muteBtn.addEventListener('click', () => {
    promoVideo.muted = !promoVideo.muted;
    muteBtn.textContent = promoVideo.muted ? '🔇' : '🔊';
    muteBtn.title = promoVideo.muted ? 'Unmute' : 'Mute';
  });
}

// ─── COURSE CARD SPOTLIGHT HOVER ─────────────────────────────────────────────
document.querySelectorAll('.course-card').forEach((card) => {
  const spot = card.querySelector('.course-spotlight');
  if (!spot) return;
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spot.style.background = `radial-gradient(500px circle at ${x}px ${y}px, rgba(245, 158, 11, 0.18), transparent 45%)`;
  });
});

// ─── INTERACTIVE FEE CALCULATOR ──────────────────────────────────────────────
(function initFeeCalculator() {
  const catWrap = document.getElementById('calcCategory');
  const vehWrap = document.getElementById('calcVehicle');
  const vehSection = document.getElementById('calcVehicleWrap');
  const timeWrap = document.getElementById('calcTiming');
  const rtoCheckbox = document.getElementById('rtoCheckbox');
  const totalEl = document.getElementById('calcTotal');
  const catOut = document.getElementById('calcCatOut');
  const slotOut = document.getElementById('calcSlotOut');
  const rtoOut = document.getElementById('calcRtoOut');
  const waBtn = document.getElementById('calcWaBtn');
  if (!catWrap || !vehWrap || !timeWrap || !rtoCheckbox) return;

  const state = {
    cat: 'car',
    base: 4999,
    name: 'Car LMV',
    vehAdj: 500,
    vehLabel: 'Swift',
    slot: 'MORNING',
    slotDesc: 'Early Morning (6:00 AM - 9:00 AM)',
    rto: true,
  };

  const render = () => {
    const showVehiclePref = state.cat === 'car' || state.cat === 'combo';
    vehSection.style.display = showVehiclePref ? 'block' : 'none';
    const adj = showVehiclePref ? state.vehAdj : 0;
    const rtoFee = state.rto ? 1000 : 0;
    const total = state.base + adj + rtoFee;
    const categoryLabel = showVehiclePref ? `${state.name} (${state.vehLabel})` : state.name;

    totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;
    catOut.textContent = categoryLabel;
    slotOut.textContent = state.slot;
    rtoOut.textContent = state.rto ? 'Included (+₹1,000)' : 'Not Included';
    rtoOut.className = state.rto ? 'green' : '';

    const msg =
      `Hello Sri Sapthagiri Driving School, I calculated my custom package:\n` +
      `• Course: ${categoryLabel}\n` +
      `• Preferred Time: ${state.slotDesc}\n` +
      `• License Support: ${state.rto ? 'Included' : 'Not Included'}\n` +
      `• Estimated Fee: ₹${total.toLocaleString('en-IN')}\n` +
      `I want to book my batch!`;
    waBtn.href = `https://wa.me/919945997639?text=${encodeURIComponent(msg)}`;
  };

  catWrap.querySelectorAll('.calc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      catWrap.querySelectorAll('.calc-btn').forEach((b) => b.classList.remove('active-amber'));
      btn.classList.add('active-amber');
      state.cat = btn.dataset.cat;
      state.base = Number(btn.dataset.base);
      state.name = btn.dataset.name;
      render();
    });
  });

  vehWrap.querySelectorAll('.calc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      vehWrap.querySelectorAll('.calc-btn').forEach((b) => b.classList.remove('active-dark'));
      btn.classList.add('active-dark');
      state.vehAdj = Number(btn.dataset.adj);
      state.vehLabel = btn.dataset.label;
      render();
    });
  });

  timeWrap.querySelectorAll('.calc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      timeWrap.querySelectorAll('.calc-btn').forEach((b) => b.classList.remove('active-dark'));
      btn.classList.add('active-dark');
      state.slot = btn.dataset.slot;
      state.slotDesc = btn.dataset.desc;
      render();
    });
  });

  rtoCheckbox.addEventListener('change', () => {
    state.rto = rtoCheckbox.checked;
    render();
  });

  render();
})();

// ─── RTO TRAFFIC SIGNS MINI-CHALLENGE ────────────────────────────────────────
(function initRtoQuiz() {
  const stepEl = document.getElementById('quizStep');
  const scoreEl = document.getElementById('quizScore');
  const signEl = document.getElementById('quizSign');
  const qEl = document.getElementById('quizQuestion');
  const optsEl = document.getElementById('quizOptions');
  const fbEl = document.getElementById('quizFeedback');
  const bodyEl = document.getElementById('quizBody');
  const resEl = document.getElementById('quizResult');
  const resTitle = document.getElementById('quizResultTitle');
  const resText = document.getElementById('quizResultText');
  const restartBtn = document.getElementById('quizRestart');
  if (!stepEl || !optsEl) return;

  const questions = [
    {
      sign: '🛑',
      q: 'What does a red octagonal traffic sign mean?',
      options: ['Give Way', 'Stop and Proceed Safely', 'No Entry', 'Speed Limit 50 km/h'],
      answer: 1,
      tip: 'A red octagon always means STOP completely before the stop line and proceed only when safe.',
    },
    {
      sign: '⚠️',
      q: 'What shape are mandatory/regulatory signs in India (except Stop & Give Way)?',
      options: ['Triangle', 'Square', 'Circle', 'Diamond'],
      answer: 2,
      tip: 'Mandatory signs are circular; cautionary signs are triangular; informatory signs are rectangular.',
    },
    {
      sign: '🅿️',
      q: 'What does a blue rectangular sign with a white "P" indicate?',
      options: ['Pedestrian Crossing', 'Parking Allowed', 'Petrol Pump Ahead', 'Police Station'],
      answer: 1,
      tip: 'A blue board with white "P" means authorized parking is permitted at that spot.',
    },
    {
      sign: '🚫',
      q: 'When approaching a pedestrian zebra crossing with people waiting to cross, what must you do?',
      options: ['Honk and pass quickly', 'Stop and give way to pedestrians', 'Flash headlights and continue', 'Overtake from the left'],
      answer: 1,
      tip: 'Pedestrians always have the right of way at zebra crossings.',
    },
  ];

  let idx = 0;
  let score = 0;

  const showQuestion = () => {
    const item = questions[idx];
    stepEl.textContent = `Question ${idx + 1} of ${questions.length}`;
    scoreEl.textContent = `${score} pts`;
    signEl.textContent = item.sign;
    qEl.textContent = item.q;
    fbEl.textContent = '';
    optsEl.innerHTML = '';

    item.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.textContent = opt;
      btn.addEventListener('click', () => handleAnswer(i, btn));
      optsEl.appendChild(btn);
    });
  };

  const handleAnswer = (choice, clickedBtn) => {
    const item = questions[idx];
    const buttons = optsEl.querySelectorAll('.quiz-opt');
    buttons.forEach((b) => (b.disabled = true));

    if (choice === item.answer) {
      score += 10;
      clickedBtn.classList.add('correct');
      fbEl.textContent = `✅ Correct! ${item.tip}`;
    } else {
      clickedBtn.classList.add('wrong');
      buttons[item.answer].classList.add('correct');
      fbEl.textContent = `❌ ${item.tip}`;
    }
    scoreEl.textContent = `${score} pts`;

    setTimeout(() => {
      idx += 1;
      if (idx < questions.length) {
        showQuestion();
      } else {
        bodyEl.classList.add('hidden');
        resEl.classList.remove('hidden');
        resTitle.textContent = `You Scored ${score} / ${questions.length * 10}!`;
        resText.textContent =
          score === questions.length * 10
            ? 'Perfect score! You are ready for the Karnataka RTO Learner’s License exam.'
            : 'Nice attempt! Practice with our instructors to pass your RTO exam on the first try.';
      }
    }, 1500);
  };

  restartBtn.addEventListener('click', () => {
    idx = 0;
    score = 0;
    resEl.classList.add('hidden');
    bodyEl.classList.remove('hidden');
    showQuestion();
  });

  showQuestion();
})();

// ─── FAQ ACCORDION ───────────────────────────────────────────────────────────
document.querySelectorAll('.faq-item').forEach((item) => {
  const btn = item.querySelector('.faq-q');
  const panel = item.querySelector('.faq-a');
  if (!btn || !panel) return;

  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach((other) => {
      other.classList.remove('open');
      const otherPanel = other.querySelector('.faq-a');
      if (otherPanel) otherPanel.style.maxHeight = '0px';
    });
    if (!isOpen) {
      item.classList.add('open');
      panel.style.maxHeight = `${panel.scrollHeight}px`;
    }
  });
});

// ─── FIREBASE & STUDENT REVIEWS CAROUSEL ─────────────────────────────────────
const firebaseConfig = {
  apiKey: 'AIzaSyDfEHZt5Mn7JwY3oMhkHyNOzDOXNNAYyms',
  authDomain: 'sri-sapthagiri-driving-school.firebaseapp.com',
  projectId: 'sri-sapthagiri-driving-school',
  storageBucket: 'sri-sapthagiri-driving-school.firebasestorage.app',
  messagingSenderId: '643079646739',
  appId: '1:643079646739:web:eab3eb4452158524f019e6',
  measurementId: 'G-4GS1JFVE0Z',
};

let db = null;
try {
  if (typeof firebase !== 'undefined') {
    if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
  }
} catch (err) {
  console.warn('Firebase init warning:', err);
}

const fallbackReviews = [
  {
    name: 'Priya K.',
    course: 'LMV Student',
    rating: 5,
    avatar: 'P',
    text: 'The instructor was incredibly patient and made me feel comfortable behind the wheel. I passed my test on the first try! Highly recommend Sri Sapthagiri Driving School to everyone.',
  },
  {
    name: 'Arun Kumar',
    course: 'Two+LMV Student',
    rating: 5,
    avatar: 'A',
    text: 'Very supportive coaching from Raghunath Reddy sir on dual-control Swift. Got both bike and car licenses smoothly without stress.',
  },
  {
    name: 'Kavya R.',
    course: 'LMV Student',
    rating: 5,
    avatar: 'K',
    text: 'Flexible morning timings and clear guidance for hill starts and reverse parking. Best driving school in Srinivasapura!',
  },
  {
    name: 'Manjunath S.',
    course: 'Two Wheeler Student',
    rating: 5,
    avatar: 'M',
    text: 'Excellent RTO assistance and fast insurance renewal too. Honest flat pricing and friendly trainers.',
  },
];

let reviews = [...fallbackReviews];
let revIndex = 0;

const renderActiveReview = () => {
  const revStars = document.getElementById('revStars');
  const revText = document.getElementById('revText');
  const revAvatar = document.getElementById('revAvatar');
  const revName = document.getElementById('revName');
  const revCourse = document.getElementById('revCourse');
  const revDots = document.getElementById('revDots');
  if (!revText || reviews.length === 0) return;

  const r = reviews[revIndex % reviews.length];
  const rating = Math.max(1, Math.min(5, Number(r.rating) || 5));
  revStars.textContent = '★'.repeat(rating) + '☆'.repeat(5 - rating);
  revText.textContent = `"${r.text}"`;
  revAvatar.textContent = (r.avatar || r.name || 'U').charAt(0).toUpperCase();
  revName.textContent = r.name || 'Student';
  revCourse.textContent = r.course || 'LMV Student';

  revDots.innerHTML = '';
  const maxDots = Math.min(reviews.length, 8);
  for (let i = 0; i < maxDots; i++) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `rev-dot${i === revIndex % maxDots ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Go to review slide ${i + 1}`);
    dot.addEventListener('click', () => {
      revIndex = i;
      renderActiveReview();
    });
    revDots.appendChild(dot);
  }
};

const revPrev = document.getElementById('revPrev');
const revNext = document.getElementById('revNext');
if (revPrev) {
  revPrev.addEventListener('click', () => {
    revIndex = (revIndex - 1 + reviews.length) % reviews.length;
    renderActiveReview();
  });
}
if (revNext) {
  revNext.addEventListener('click', () => {
    revIndex = (revIndex + 1) % reviews.length;
    renderActiveReview();
  });
}

async function fetchReviewsFromFirebase() {
  if (!db) return;
  try {
    const snap = await db.collection('reviews').orderBy('timestamp', 'desc').get();
    const loaded = [];
    snap.forEach((doc) => loaded.push(doc.data()));
    if (loaded.length > 0) {
      reviews = loaded;
      revIndex = 0;
      renderActiveReview();
    }
  } catch (err) {
    console.warn('Using fallback reviews:', err);
  }
}

renderActiveReview();
fetchReviewsFromFirebase();

// Star picker
const starButtons = document.querySelectorAll('#starPicker button');
const ratingInput = document.getElementById('reviewRating');
if (starButtons.length && ratingInput) {
  starButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = Number(btn.dataset.val);
      ratingInput.value = String(val);
      starButtons.forEach((b) => b.classList.toggle('active', Number(b.dataset.val) <= val));
    });
  });
}

// Add review submission
const addReviewForm = document.getElementById('addReviewForm');
const reviewMsg = document.getElementById('reviewMsg');
if (addReviewForm) {
  addReviewForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = addReviewForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';
    if (reviewMsg) reviewMsg.textContent = '';

    const name = document.getElementById('reviewName').value.trim();
    const course = document.getElementById('reviewCourse').value;
    const text = document.getElementById('reviewText').value.trim();
    const rating = Number(ratingInput.value) || 5;
    const avatar = (name.charAt(0) || 'U').toUpperCase();

    const newReview = { name, course, text, rating, avatar };

    try {
      if (db) {
        await db.collection('reviews').add({
          ...newReview,
          timestamp: firebase.firestore.FieldValue.serverTimestamp(),
        });
      }
      reviews.unshift(newReview);
      revIndex = 0;
      renderActiveReview();
      addReviewForm.reset();
      ratingInput.value = '5';
      starButtons.forEach((b) => b.classList.add('active'));
      if (reviewMsg) {
        reviewMsg.style.color = '#059669';
        reviewMsg.textContent = '✅ Thank you! Your review has been posted.';
      }
    } catch (err) {
      console.error('Review submit error:', err);
      if (reviewMsg) {
        reviewMsg.style.color = '#dc2626';
        reviewMsg.textContent = '❌ Failed to submit review. Please try again later.';
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Review';
    }
  });
}

// ─── CONTACT FORM (WEB3FORMS) ────────────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
if (contactForm && formSuccess) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending...';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(contactForm),
      });
      const data = await response.json();
      formSuccess.classList.remove('hidden');
      if (data.success) {
        formSuccess.style.color = '#059669';
        formSuccess.textContent = '✅ Thank you! We will contact you shortly.';
        contactForm.reset();
      } else {
        formSuccess.style.color = '#dc2626';
        formSuccess.textContent = '❌ Failed to send enquiry. Please call or WhatsApp us directly.';
      }
    } catch (err) {
      formSuccess.classList.remove('hidden');
      formSuccess.style.color = '#dc2626';
      formSuccess.textContent = '❌ Network error. Please call or WhatsApp +91 9945997639.';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Send Enquiry 🚀';
      setTimeout(() => formSuccess.classList.add('hidden'), 6000);
    }
  });
}
