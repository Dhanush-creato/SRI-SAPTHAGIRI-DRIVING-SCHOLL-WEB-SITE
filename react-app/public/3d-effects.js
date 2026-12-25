/* ============================================================
   3D EFFECTS + HIGH-INTERACTIVITY DRIVING SIMULATOR JS
   Sri Sapthagiri Driving School
   Includes Web Audio Engine sound, Horn, Turn Indicators, Day/Night Mode
   ============================================================ */
(function () {
  'use strict';

  /* ── Web Audio Sound Synthesizer ── */
  let audioCtx = null;
  let engineOsc = null;
  let engineGain = null;

  function initAudio() {
    if (audioCtx) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();

      // Engine oscillator
      engineOsc = audioCtx.createOscillator();
      engineGain = audioCtx.createGain();

      engineOsc.type = 'sawtooth';
      engineOsc.frequency.setValueAtTime(40, audioCtx.currentTime); // idling
      engineGain.gain.setValueAtTime(0.02, audioCtx.currentTime);

      engineOsc.connect(engineGain);
      engineGain.connect(audioCtx.destination);
      engineOsc.start();
    } catch (e) {
      console.log('Web Audio API not supported');
    }
  }

  function updateEngineSound(rpm, speed) {
    if (!audioCtx || !engineOsc || !engineGain) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    // Pitch scales with RPM
    const targetFreq = 30 + (rpm / 8000) * 160;
    engineOsc.frequency.setTargetAtTime(targetFreq, audioCtx.currentTime, 0.1);

    // Volume scales with speed & throttle
    const targetVol = Math.min(0.12, 0.02 + (speed / 120) * 0.08);
    engineGain.gain.setTargetAtTime(targetVol, audioCtx.currentTime, 0.1);
  }

  function playHornSound() {
    initAudio();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(440, audioCtx.currentTime); // A4
    osc2.frequency.setValueAtTime(554.37, audioCtx.currentTime); // C#5

    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(audioCtx.destination);

    osc1.start();
    osc2.start();
    osc1.stop(audioCtx.currentTime + 0.5);
    osc2.stop(audioCtx.currentTime + 0.5);
  }

  function playShiftSound() {
    initAudio();
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
  }

  /* ── Hero parallax ── */
  function initHeroParallax() {
    const hero = document.getElementById('home'); if (!hero) return;
    const wrap = hero.querySelector('.hero-3d-wrap');
    const content = hero.querySelector('.hero-content');
    hero.addEventListener('mousemove', e => {
      const { left, top, width, height } = hero.getBoundingClientRect();
      const cx = (e.clientX - left - width / 2) / (width / 2);
      const cy = (e.clientY - top - height / 2) / (height / 2);
      if (content) content.style.transform = `perspective(1200px) rotateY(${cx * 4}deg) rotateX(${-cy * 3}deg)`;
      if (wrap) wrap.querySelectorAll('.hero-depth-card').forEach((c, i) => {
        const d = (i + 1) * 14;
        c.style.transform = `translateX(${cx * d}px) translateY(${cy * d}px) translateZ(${d + 30}px)`;
      });
    });
    hero.addEventListener('mouseleave', () => { if (content) content.style.transform = ''; });
  }

  function buildHeroExtras() {
    const hero = document.getElementById('home'); if (!hero) return;
    let wrap = hero.querySelector('.hero-3d-wrap');
    if (!wrap) { wrap = document.createElement('div'); wrap.className = 'hero-3d-wrap'; hero.insertBefore(wrap, hero.firstChild); }
    [{ icon: '🏆', text: '#1 in Srinivasapura' }, { icon: '✅', text: 'RTO Certified' }, { icon: '🛡️', text: 'Safety First' }, { icon: '🚗', text: '10,000+ Students' }]
      .forEach(c => { const el = document.createElement('div'); el.className = 'hero-depth-card'; el.innerHTML = `${c.icon} ${c.text}`; wrap.appendChild(el); });
    let sw = hero.querySelector('.speed-lines');
    if (!sw) { sw = document.createElement('div'); sw.className = 'speed-lines'; hero.insertBefore(sw, hero.querySelector('.hero-content')); }
    for (let i = 0; i < 14; i++) {
      const l = document.createElement('div'); l.className = 'speed-line';
      l.style.cssText = `--top:${Math.random() * 100}%;--w:${120 + Math.random() * 280}px;--dur:${0.8 + Math.random() * 1.4}s;--delay:${-Math.random() * 2}s;`;
      sw.appendChild(l);
    }
  }

  function initCardTilt() {
    document.querySelectorAll('.course-card, .contact-info-card, .testimonial-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const cx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        const cy = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        card.style.transform = `perspective(700px) rotateX(${-cy * 8}deg) rotateY(${cx * 8}deg) translateY(-8px) scale(1.02)`;
        card.style.transition = 'transform 0.1s ease';
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; card.style.transition = 'transform 0.5s ease'; });
    });
  }

  function buildFeatureFlips() {
    const back = [
      { icon: '🧑‍🏫', detail: 'Our instructors hold advanced RTO certifications with 10+ years on real roads. Every lesson is personalised.' },
      { icon: '🚘', detail: 'Dual-control Maruti Swift & Hyundai i10 with modern safety systems. You are always protected.' },
      { icon: '⏰', detail: 'Pick any slot from 6 AM to 8 PM — seven days a week to fit your schedule.' },
      { icon: '📋', detail: 'We handle learner\'s permit, LL test coaching, and permanent licence paperwork end-to-end.' },
      { icon: '🛡️', detail: 'Defensive driving is our core. We prepare you for unexpected road hazards and emergencies.' },
      { icon: '💰', detail: 'Transparent flat-rate pricing with zero hidden fees. Best value in the region.' },
    ];
    document.querySelectorAll('.feature-card').forEach((card, idx) => {
      const icon = card.querySelector('.feature-icon-wrap span')?.textContent || back[idx]?.icon || '⭐';
      const title = card.querySelector('h3')?.textContent || '';
      const desc = card.querySelector('p')?.textContent || '';
      card.innerHTML = '';
      const f = document.createElement('div'); f.className = 'feature-card-front';
      f.innerHTML = `<div class="feature-icon-wrap" style="margin-bottom:20px;"><span>${icon}</span></div><h3 style="font-family:'Outfit',sans-serif;font-size:1.1rem;font-weight:700;margin-bottom:8px;">${title}</h3><p style="color:var(--muted);font-size:0.83rem;line-height:1.6;">${desc.slice(0, 80)}${desc.length > 80 ? '…' : ''}</p><div class="hover-hint" style="margin-top:12px;font-size:0.7rem;color:var(--primary);letter-spacing:1px;">HOVER TO LEARN MORE ↗</div>`;
      const b = document.createElement('div'); b.className = 'feature-card-back';
      b.innerHTML = `<div class="back-icon">${back[idx]?.icon || icon}</div><p>${back[idx]?.detail || desc}</p>`;
      card.appendChild(f); card.appendChild(b);
    });
  }

  function init3DReveal() {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal-3d').forEach(el => obs.observe(el));
  }

  function addRings() {
    ['#courses', '#features'].forEach(sel => {
      const sec = document.querySelector(sel); if (!sec) return;
      [200, 300, 160].forEach((size, i) => {
        const ring = document.createElement('div'); ring.className = 'ring-3d';
        ring.style.cssText = `width:${size}px;height:${size}px;top:${20 + i * 25}%;left:${i % 2 === 0 ? '-4%' : '98%'};animation-duration:${8 + i * 3}s;animation-delay:${-i * 2}s;opacity:0.4;`;
        sec.style.position = 'relative'; sec.style.overflow = 'hidden'; sec.appendChild(ring);
      });
    });
  }

  /* ── Interactive 3D Simulator Engine ── */
  function initSimulator() {
    const state = {
      speed: 0, rpm: 0, gear: 'N',
      gearNum: 0,
      steerAngle: 0,
      carX: 50,
      clutchPressed: false,
      brakePressed: false,
      gasPressed: false,
      signalLeft: false,
      signalRight: false,
      isNight: false,
      gasReleasedAt: null,
      steerStartX: null,
      steerStartAngle: 0,
      running: true,
    };

    const GEAR_SPEEDS = { 0: [0, 20], 1: [0, 30], 2: [15, 50], 3: [35, 80], 4: [60, 120], 5: [90, 180] };
    const GEAR_NAMES  = { 0: 'N', 1: '1st', 2: '2nd', 3: '3rd', 4: '4th', 5: '5th' };

    // Elements
    const elGearNum  = document.getElementById('simGearNum');
    const elGearHud  = document.getElementById('simGearHud');
    const elSpdVal   = document.getElementById('simSpdVal');
    const elRpmFill  = document.getElementById('simRpmFill');
    const elSpdFill  = document.getElementById('simSpdFill');
    const elInstr    = document.getElementById('simInstruction');
    const elSteering = document.getElementById('simSteering');
    const elSarL     = document.getElementById('sarL');
    const elSarR     = document.getElementById('sarR');
    const gearPills  = document.querySelectorAll('.sim-gear-pill');
    const gearDots   = document.querySelectorAll('.sim-gdot');
    const btnHorn    = document.getElementById('btnHorn');
    const btnSigL    = document.getElementById('btnSigL');
    const btnSigR    = document.getElementById('btnSigR');
    const btnDayNight= document.getElementById('btnDayNight');

    // Canvas setup
    const canvas = document.getElementById('roadCanvas');
    const roadView = document.getElementById('simRoadView');
    let ctx = null;
    if (canvas && roadView) {
      const W = roadView.clientWidth || 720;
      const H = roadView.clientHeight || Math.round(W * 0.45);
      canvas.width  = W;
      canvas.height = H;
      ctx = canvas.getContext('2d');
    }

    let roadOffset = 0;
    let treeOffsetL = 0;
    let treeOffsetR = 0;

    if (!canvas) return;

    let lastInstruction = '';
    function setInstruction(msg) {
      if (msg !== lastInstruction) { elInstr.innerHTML = msg; lastInstruction = msg; }
    }

    function updateUI() {
      const gLabel = state.gearNum === 0 ? 'N' : String(state.gearNum);
      if (elGearNum) elGearNum.textContent = gLabel;
      if (elGearHud) elGearHud.textContent = gLabel;
      if (elSpdVal)  elSpdVal.textContent  = Math.round(state.speed);
      const rpmPct = Math.min(state.rpm / 8000 * 100, 100);
      if (elRpmFill) elRpmFill.style.width = rpmPct + '%';
      const spdPct = Math.min(state.speed / 180 * 100, 100);
      if (elSpdFill) elSpdFill.style.width = spdPct + '%';
      gearPills.forEach(p => {
        const pg = p.dataset.gear;
        p.classList.toggle('active-pill', (pg === 'N' && state.gearNum === 0) || pg === String(state.gearNum));
      });
      gearDots.forEach((dot, i) => dot.classList.toggle('active', i <= state.gearNum));
      if (elSarL) elSarL.classList.toggle('active', state.steerAngle < -5 || state.signalLeft);
      if (elSarR) elSarR.classList.toggle('active', state.steerAngle > 5 || state.signalRight);

      // Sound update
      updateEngineSound(state.rpm, state.speed);
    }

    // ── Interactive Buttons & Key events ──
    if (btnHorn) btnHorn.onclick = () => playHornSound();
    if (btnSigL) btnSigL.onclick = () => { state.signalLeft = !state.signalLeft; btnSigL.classList.toggle('active-sig', state.signalLeft); };
    if (btnSigR) btnSigR.onclick = () => { state.signalRight = !state.signalRight; btnSigR.classList.toggle('active-sig', state.signalRight); };
    if (btnDayNight) btnDayNight.onclick = () => { state.isNight = !state.isNight; btnDayNight.textContent = state.isNight ? '🌙 Night' : '☀️ Day'; };

    // Key events
    window.addEventListener('keydown', (e) => {
      initAudio();
      if (e.key === 'h' || e.key === 'H') playHornSound();
      if (e.key === 'l' || e.key === 'L') { state.signalLeft = !state.signalLeft; if (btnSigL) btnSigL.classList.toggle('active-sig', state.signalLeft); }
      if (e.key === 'r' || e.key === 'R') { state.signalRight = !state.signalRight; if (btnSigR) btnSigR.classList.toggle('active-sig', state.signalRight); }
    });

    // ── 3D Canvas Renderer ──
    function drawRoad() {
      if (!ctx) return;
      const W = canvas.width, H = canvas.height;
      const sp = state.speed;

      const scrollSpeed = sp * 0.5;
      roadOffset   = (roadOffset + scrollSpeed) % 80;
      treeOffsetL  = (treeOffsetL + sp * 0.8) % (W * 0.35);
      treeOffsetR  = (treeOffsetR + sp * 0.8) % (W * 0.35);

      ctx.clearRect(0, 0, W, H);

      // Sky
      const vp = { x: W / 2 + state.steerAngle * 0.4, y: H * 0.0 };
      const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.4);
      skyGrad.addColorStop(0, state.isNight ? '#050b14' : '#1e293b');
      skyGrad.addColorStop(1, state.isNight ? '#0f172a' : '#334155');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H * 0.4);

      // Road surface
      const roadW_far = W * 0.18;
      const roadW_near = W * 0.85;
      ctx.beginPath();
      ctx.moveTo(vp.x - roadW_far / 2, vp.y);
      ctx.lineTo(vp.x + roadW_far / 2, vp.y);
      ctx.lineTo(W / 2 + roadW_near / 2, H);
      ctx.lineTo(W / 2 - roadW_near / 2, H);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, vp.y, 0, H);
      grad.addColorStop(0, '#2a2a2a');
      grad.addColorStop(1, '#4a4a4a');
      ctx.fillStyle = grad;
      ctx.fill();

      // Road edges
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#f97316';
      ctx.beginPath(); ctx.moveTo(vp.x - roadW_far / 2, vp.y); ctx.lineTo(W / 2 - roadW_near / 2, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(vp.x + roadW_far / 2, vp.y); ctx.lineTo(W / 2 + roadW_near / 2, H); ctx.stroke();

      // Centre lane dashes
      const dashCount = 8;
      for (let i = 0; i < dashCount; i++) {
        const t = (i / dashCount + roadOffset / (80 * dashCount)) % 1;
        const x = vp.x + (W / 2 - vp.x) * t;
        const y = vp.y + (H - vp.y) * t;
        const w = 2 + t * 5;
        const h = (H / dashCount) * t * 0.5;
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(x - w / 2, y - h / 2, w, h);
      }

      // Car silhouette & branding
      const carW = W * 0.55;
      const carH = carW * 0.38;
      const carX = W / 2 + state.steerAngle * 0.6;
      const carY = H;

      const bodyGrad = ctx.createLinearGradient(carX - carW / 2, carY - carH, carX + carW / 2, carY);
      bodyGrad.addColorStop(0, '#2a2a35');
      bodyGrad.addColorStop(1, '#0a0a12');
      ctx.fillStyle = bodyGrad;
      ctx.fillRect(carX - carW / 2, carY - carH * 0.42, carW, carH * 0.42);

      // Branding stripe
      ctx.fillStyle = 'rgba(20,10,0,0.95)';
      ctx.fillRect(carX - carW * 0.38, carY - carH * 0.26, carW * 0.76, carH * 0.17);
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 2;
      ctx.strokeRect(carX - carW * 0.38, carY - carH * 0.26, carW * 0.76, carH * 0.17);

      ctx.font = `900 ${Math.max(10, carW * 0.09)}px 'Outfit', sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.fillText('Sri Sapthagiri', carX, carY - carH * 0.17);

      // Signals / Blinking lights
      const blink = Math.floor(Date.now() / 300) % 2 === 0;
      if (state.signalLeft && blink) {
        ctx.fillStyle = '#ff9900';
        ctx.fillRect(carX - carW / 2, carY - carH * 0.28, 12, 12);
      }
      if (state.signalRight && blink) {
        ctx.fillStyle = '#ff9900';
        ctx.fillRect(carX + carW / 2 - 12, carY - carH * 0.28, 12, 12);
      }
    }

    function physTick() {
      if (!state.running) return;
      const sp = state.speed, gn = state.gearNum;

      if (state.gasPressed && !state.clutchPressed) {
        if (gn > 0) {
          const maxForGear = GEAR_SPEEDS[gn][1];
          if (sp < maxForGear) {
            state.speed = Math.min(sp + 0.6 + gn * 0.3, maxForGear);
            state.rpm = 1000 + (sp / maxForGear) * 5500;
          } else {
            state.rpm = 6500 + Math.random() * 300;
          }
        }
      }

      if (state.brakePressed) {
        state.speed = Math.max(0, state.speed - 2.5);
        state.rpm   = Math.max(800, state.rpm - 200);
      }

      if (state.clutchPressed) {
        state.rpm = Math.max(800, state.rpm - 50);
      }

      if (!state.brakePressed && !state.clutchPressed && !state.gasPressed) {
        state.speed = Math.max(0, state.speed - 0.05);
        state.rpm   = Math.max(800, state.rpm - 60);
      }

      drawRoad();
      updateUI();
      requestAnimationFrame(physTick);
    }

    // Pedal Event Controls
    const btnClutch = document.getElementById('btnClutch');
    const btnBrake  = document.getElementById('btnBrake');
    const btnGas    = document.getElementById('btnGas');
    const btnUp     = document.getElementById('btnGearUp');
    const btnDown   = document.getElementById('btnGearDown');

    if (btnClutch) {
      btnClutch.onmousedown = btnClutch.ontouchstart = (e) => { e.preventDefault(); initAudio(); state.clutchPressed = true; btnClutch.classList.add('active-btn'); };
      btnClutch.onmouseup = btnClutch.ontouchend = () => { state.clutchPressed = false; btnClutch.classList.remove('active-btn'); };
    }
    if (btnBrake) {
      btnBrake.onmousedown = btnBrake.ontouchstart = (e) => { e.preventDefault(); initAudio(); state.brakePressed = true; btnBrake.classList.add('active-btn'); };
      btnBrake.onmouseup = btnBrake.ontouchend = () => { state.brakePressed = false; btnBrake.classList.remove('active-btn'); };
    }
    if (btnGas) {
      btnGas.onmousedown = btnGas.ontouchstart = (e) => { e.preventDefault(); initAudio(); state.gasPressed = true; btnGas.classList.add('active-btn'); };
      btnGas.onmouseup = btnGas.ontouchend = () => { state.gasPressed = false; btnGas.classList.remove('active-btn'); };
    }

    if (btnUp) {
      btnUp.onclick = () => {
        if (state.clutchPressed) {
          state.gearNum = Math.min(5, state.gearNum + 1);
          playShiftSound();
        } else {
          setInstruction('⚠️ Press CLUTCH before shifting gears!');
        }
      };
    }
    if (btnDown) {
      btnDown.onclick = () => {
        if (state.clutchPressed) {
          state.gearNum = Math.max(0, state.gearNum - 1);
          playShiftSound();
        } else {
          setInstruction('⚠️ Press CLUTCH before shifting gears!');
        }
      };
    }

    // Steering Drag
    if (elSteering) {
      let isDragging = false;
      let startX = 0;

      const startSteer = (clientX) => {
        isDragging = true;
        startX = clientX;
      };
      const moveSteer = (clientX) => {
        if (!isDragging) return;
        const dx = clientX - startX;
        state.steerAngle = Math.max(-60, Math.min(60, dx * 0.8));
        if (elSteering) elSteering.style.transform = `rotate(${state.steerAngle}deg)`;
      };
      const endSteer = () => {
        isDragging = false;
        state.steerAngle = 0;
        if (elSteering) elSteering.style.transform = 'rotate(0deg)';
      };

      elSteering.onmousedown = (e) => startSteer(e.clientX);
      window.onmousemove = (e) => moveSteer(e.clientX);
      window.onmouseup = endSteer;

      elSteering.ontouchstart = (e) => startSteer(e.touches[0].clientX);
      window.ontouchmove = (e) => moveSteer(e.touches[0].clientX);
      window.ontouchend = endSteer;
    }

    physTick();
  }

  function init() {
    if (document.body.dataset.page === 'simulator') {
      initSimulator();
      return;
    }
    buildHeroExtras();
    initHeroParallax();
    buildFeatureFlips();
    initCardTilt();
    init3DReveal();
    addRings();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
