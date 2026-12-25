// ═══════════════════════════════════════════════════════════════════════════════
// Firebase AI Logic — 4-Layer Smart Driving Assistant & Road Sign Analyzer
//   Layer 1: External faq-data.json + exact/keyword/fuzzy match (0 tokens)
//   Layer 2: Persistent browser cache in localStorage (0 tokens for repeats)
//   Layer 3: Gemini 3.5 Flash-Lite via Firebase AI Logic (new / image queries)
//   Layer 4: Smart fallback + pre-filled WhatsApp lead button on quota/errors
// ═══════════════════════════════════════════════════════════════════════════════

import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import {
  initializeAppCheck,
  ReCaptchaEnterpriseProvider,
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app-check.js';
import {
  getAI,
  getGenerativeModel,
  GoogleAIBackend,
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-ai.js';

const firebaseConfig = {
  apiKey: 'AIzaSyDfEHZt5Mn7JwY3oMhkHyNOzDOXNNAYyms',
  authDomain: 'sri-sapthagiri-driving-school.firebaseapp.com',
  projectId: 'sri-sapthagiri-driving-school',
  storageBucket: 'sri-sapthagiri-driving-school.firebasestorage.app',
  messagingSenderId: '643079646739',
  appId: '1:643079646739:web:eab3eb4452158524f019e6',
  measurementId: 'G-4GS1JFVE0Z',
};

const WHATSAPP_NUMBER = '919945997639';
const FAQ_JSON_URL = 'faq-data.json?v=8';

const AI_CONFIG = {
  model: 'gemini-3.5-flash-lite',
  maxMessagesPerHour: 20, // applies only to live Gemini calls (FAQs & cache are free!)
  maxImageBytes: 8 * 1024 * 1024,
  maxImageDim: 768,
  imageQuality: 0.72,
  maxHistoryMessages: 6,
  cacheMaxEntries: 60,
  cacheTtlMs: 14 * 24 * 60 * 60 * 1000, // 14 days
  usageKey: 'sapthagiri_ai_usage_v1',
  cacheKey: 'sapthagiri_ai_cache_v2',
  systemInstruction:
    'You are a knowledgeable, friendly driving instructor assistant for Sri Sapthagiri Driving School (Srinivasapura, Kolar & KGF, Karnataka; led by Raghunath Reddy C T). ' +
    'Follow these rules strictly: ' +
    '1) Answer the exact question completely and clearly — explain driving topics step by step with practical tips, precautions, common mistakes, and safety points (like an experienced instructor). ' +
    '2) For road sign images, state category (Mandatory/Cautionary/Informatory), exact meaning, and what the driver must do. ' +
    '3) Do NOT automatically advertise or add phone numbers, booking messages, or school mentions to every answer. Mention Sri Sapthagiri Driving School or +91 9945997639 ONLY when relevant to the user’s question or genuinely helpful. ' +
    '4) If the question is unclear or missing key details, ask one simple follow-up question instead of guessing. ' +
    '5) Never invent fees, rules, documents, timings, or services — say clearly if unavailable. ' +
    '6) Be warm, natural, polite, and finish naturally without repetitive greetings or sales closings. ' +
    'Verified school facts (share only when asked/relevant): 2W ₹2,499 (10d), Car LMV ₹4,999 (15d, Swift/Alto/own car -₹500), Combo ₹6,999 (20d), HMV custom quote, optional RTO support +₹1,000 est., United India Insurance (KA/AP/TS/TN/KL/PY), RTO works (DL/RC/HP/NOC/FC/Tax/IDP), Mon–Sat 6AM–8PM, Sun 7AM–1PM, MG Road near SBI Bank inside Trimula Complex Srinivasapura 563135, +91 9945997639 / +91 9844679410.',
};

// ─── LOAD EXTERNAL FAQ JSON FILE (edit faq-data.json anytime!) ───────────────
let approvedFaqs = [];
const faqLoadPromise = fetch(FAQ_JSON_URL, { cache: 'no-cache' })
  .then((res) => (res.ok ? res.json() : { faqs: [] }))
  .then((data) => {
    if (Array.isArray(data?.faqs)) {
      approvedFaqs = data.faqs;
    }
  })
  .catch((err) => {
    console.warn('Could not load faq-data.json, continuing with AI only:', err);
  });

// Initialize dedicated named Firebase app so it never conflicts with v8 Firestore on script.js
const aiApp = initializeApp(firebaseConfig, 'ai-logic-app');

// Activate Firebase App Check using your public Fraud Defense (reCAPTCHA Enterprise) site key
initializeAppCheck(aiApp, {
  provider: new ReCaptchaEnterpriseProvider('6LcAulAuAAAAAGIJz6iAr7K30yS837UCIzvZJzbN'),
  isTokenAutoRefreshEnabled: true,
});

const ai = getAI(aiApp, { backend: new GoogleAIBackend() });
const model = getGenerativeModel(ai, {
  model: AI_CONFIG.model,
  systemInstruction: AI_CONFIG.systemInstruction,
  generationConfig: {
    temperature: 0.35,
    maxOutputTokens: 520,
    thinkingConfig: {
      thinkingLevel: 'minimal',
    },
  },
});

let chatSession = model.startChat({ history: [] });
let turnHistory = [];

// ─── DOM REFERENCES ──────────────────────────────────────────────────────────
const messagesEl = document.getElementById('aiMessages');
const formEl = document.getElementById('aiChatForm');
const inputEl = document.getElementById('aiPromptInput');
const sendBtn = document.getElementById('aiSendBtn');
const imgInput = document.getElementById('aiImageInput');
const imgPreviewWrap = document.getElementById('aiImagePreviewWrap');
const imgPreview = document.getElementById('aiImagePreview');
const imgNameEl = document.getElementById('aiImageName');
const imgRemoveBtn = document.getElementById('aiImageRemove');
const resetBtn = document.getElementById('aiResetBtn');
const rateInfoEl = document.getElementById('aiRateInfo');
const promptChips = document.querySelectorAll('.ai-chip');

let pendingImage = null;

// ─── NORMALIZATION, JSON FAQ MATCHER & BROWSER CACHE ─────────────────────────
const STOP_WORDS = new Set([
  'the', 'is', 'are', 'a', 'an', 'to', 'of', 'in', 'for', 'on', 'and', 'or',
  'my', 'me', 'i', 'do', 'does', 'can', 'how', 'what', 'which', 'tell', 'give',
  'please', 'about', 'with', 'from', 'you', 'your', 'will', 'should', 'need',
]);

function normalizeText(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^\w\s']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getTokens(str) {
  return normalizeText(str)
    .split(' ')
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

function findApprovedFaq(text, { relaxed = false } = {}) {
  if (approvedFaqs.length === 0) return null;
  const norm = normalizeText(text);
  if (!norm) return null;

  // If user explicitly asks for AI, bypass FAQ lookup
  const forceAi = /\b(use ai|using ai|from ai|ask ai|not faq|with gemini)\b/i.test(norm);
  if (!relaxed && forceAi) return null;

  // 1. Exact question match (e.g., quick-prompt chips or identical typing)
  for (const faq of approvedFaqs) {
    if (faq.question && normalizeText(faq.question) === norm) {
      return faq;
    }
  }

  // 2. Keyword phrase + word-overlap scoring
  const userTokens = new Set(getTokens(norm));
  let best = null;
  let bestScore = 0;

  for (const faq of approvedFaqs) {
    let score = 0;

    if (Array.isArray(faq.keywords)) {
      for (const rawKw of faq.keywords) {
        const kw = normalizeText(rawKw);
        if (!kw) continue;
        // Word-boundary match for short words like "hi", "fc", "ll"
        const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = kw.includes(' ') ? new RegExp(escaped, 'i') : new RegExp(`\\b${escaped}\\b`, 'i');
        if (re.test(norm)) {
          score += kw.includes(' ') ? 3 : 2;
        }
      }
    }

    // Bonus overlap against the FAQ's canonical question text
    if (faq.question && userTokens.size > 0) {
      const qTokens = getTokens(faq.question);
      let hits = 0;
      for (const t of qTokens) {
        if (userTokens.has(t)) hits += 1;
      }
      if (qTokens.length > 0 && hits / qTokens.length >= 0.6) {
        score += 3;
      } else if (relaxed && hits >= 2) {
        score += 1;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      best = faq;
    }
  }

  const threshold = relaxed ? 1 : 2;
  return bestScore >= threshold ? best : null;
}

function readCache() {
  try {
    const raw = JSON.parse(localStorage.getItem(AI_CONFIG.cacheKey) || '{}');
    return raw && typeof raw === 'object' ? raw : {};
  } catch {
    return {};
  }
}

function getCachedReply(text) {
  const key = normalizeText(text);
  if (!key) return null;
  const cache = readCache();
  const entry = cache[key];
  if (!entry) return null;
  if (Date.now() - entry.ts > AI_CONFIG.cacheTtlMs) {
    delete cache[key];
    try {
      localStorage.setItem(AI_CONFIG.cacheKey, JSON.stringify(cache));
    } catch {}
    return null;
  }
  return entry.reply;
}

function saveCachedReply(text, reply) {
  const key = normalizeText(text);
  if (!key || !reply || key.length < 3 || key.length > 220) return;
  const cache = readCache();
  cache[key] = { reply, ts: Date.now() };
  const keys = Object.keys(cache);
  if (keys.length > AI_CONFIG.cacheMaxEntries) {
    keys.sort((a, b) => (cache[a].ts || 0) - (cache[b].ts || 0));
    keys.slice(0, keys.length - AI_CONFIG.cacheMaxEntries).forEach((k) => delete cache[k]);
  }
  try {
    localStorage.setItem(AI_CONFIG.cacheKey, JSON.stringify(cache));
  } catch {}
}

// ─── CLIENT-SIDE RATE LIMITER (only counts live Gemini calls) ────────────────
function getRecentTimestamps() {
  try {
    const raw = JSON.parse(localStorage.getItem(AI_CONFIG.usageKey) || '[]');
    const cutoff = Date.now() - 60 * 60 * 1000;
    return Array.isArray(raw) ? raw.filter((ts) => ts > cutoff) : [];
  } catch {
    return [];
  }
}

function recordUsage() {
  const list = getRecentTimestamps();
  list.push(Date.now());
  try {
    localStorage.setItem(AI_CONFIG.usageKey, JSON.stringify(list));
  } catch {}
  updateRateLabel(list.length);
}

function updateRateLabel(usedCount = getRecentTimestamps().length) {
  if (!rateInfoEl) return;
  const remaining = Math.max(0, AI_CONFIG.maxMessagesPerHour - usedCount);
  rateInfoEl.textContent = `${remaining}/${AI_CONFIG.maxMessagesPerHour} AI calls left/hr`;
}

// ─── SAFE MESSAGE RENDERER ───────────────────────────────────────────────────
function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatSimpleMarkdown(text) {
  const safe = escapeHtml(text);
  return safe
    .replace(/^[ \t]*\*\s+/gm, '• ')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\n{2,}/g, '<br><br>')
    .replace(/\n/g, '<br>');
}

function personalizeGreetingReply(userText, reply) {
  const m = /(?:this is|these is|i am|i'm|my name is)\s+([a-z]{2,20})/i.exec(userText.trim());
  if (!m) return reply;
  const rawName = m[1];
  if (/^(from|calling|here|looking|asking|new|interested|trying|testing)$/i.test(rawName)) return reply;
  const name = rawName.charAt(0).toUpperCase() + rawName.slice(1).toLowerCase();
  return reply.replace(/^Hello!/, `Hello ${name}!`) + `\n\nLet me know how we can assist you, **${name}**!`;
}

function makeMetaNote(text) {
  const note = document.createElement('div');
  note.style.cssText = 'margin-top:6px;font-size:0.68rem;color:#64748b;font-weight:700;';
  note.textContent = text;
  return note;
}

function makeWhatsAppButton(questionText) {
  const prefill = `Hello Sri Sapthagiri Driving School, I have a question: ${questionText}`;
  const a = document.createElement('a');
  a.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(prefill)}`;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.style.cssText =
    'display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:8px 14px;border-radius:999px;' +
    'background:#10b981;color:#fff;font-size:0.76rem;font-weight:800;text-decoration:none;';
  a.textContent = '💬 Ask Raghunath Sir on WhatsApp';
  return a;
}

function appendMessage(role, text, { imageDataUrl = null, isError = false, meta = '', waQuestion = '' } = {}) {
  if (!messagesEl) return null;
  const row = document.createElement('div');
  row.className = `ai-msg ai-msg-${role}${isError ? ' ai-msg-error' : ''}`;

  const avatar = document.createElement('div');
  avatar.className = 'ai-msg-avatar';
  avatar.textContent = role === 'user' ? '👤' : '🤖';

  const bubble = document.createElement('div');
  bubble.className = 'ai-msg-bubble';

  if (imageDataUrl) {
    const thumb = document.createElement('img');
    thumb.src = imageDataUrl;
    thumb.alt = 'Uploaded road sign';
    thumb.className = 'ai-msg-image';
    bubble.appendChild(thumb);
  }

  const content = document.createElement('div');
  content.innerHTML = role === 'model' ? formatSimpleMarkdown(text) : escapeHtml(text).replace(/\n/g, '<br>');
  bubble.appendChild(content);

  if (waQuestion) bubble.appendChild(makeWhatsAppButton(waQuestion));
  if (meta) console.debug('[AI Assistant]', meta);

  row.appendChild(avatar);
  row.appendChild(bubble);
  messagesEl.appendChild(row);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  return row;
}

function appendTyping() {
  if (!messagesEl) return null;
  const row = document.createElement('div');
  row.className = 'ai-msg ai-msg-model';
  row.innerHTML = `
    <div class="ai-msg-avatar">🤖</div>
    <div class="ai-msg-bubble ai-typing" aria-label="Thinking">
      <span></span><span></span><span></span>
    </div>
  `;
  messagesEl.appendChild(row);
  messagesEl.scrollTop = messagesEl.scrollHeight;
  return row;
}

function clearPendingImage() {
  pendingImage = null;
  if (imgInput) imgInput.value = '';
  if (imgPreviewWrap) imgPreviewWrap.classList.add('hidden');
  if (imgPreview) imgPreview.src = '';
  if (imgNameEl) imgNameEl.textContent = '';
}

function renderFallbackReply(err, userQuestion) {
  const code = String(err?.code || '');
  const msg = String(err?.message || err || '');
  const combined = `${code} ${msg}`;
  const isQuota = /\b(429|quota|resource_exhausted)\b|rate[\s_-]*limit|too many requests/i.test(combined);
  const faq = findApprovedFaq(userQuestion, { relaxed: true });

  if (faq) {
    appendMessage('model', faq.reply, {
      meta: isQuota ? '⚡ FAQ fallback (AI quota busy) • 0 tokens' : '⚡ Instant FAQ fallback • 0 tokens',
      waQuestion: userQuestion,
    });
    return;
  }

  if (isQuota) {
    appendMessage(
      'model',
      '⏳ Our free AI assistant has hit its temporary quota limit. Try one of the quick buttons above (**LL Test Tips**, **RC Transfer**, **Hill Start**, **Courses & Fees**) for instant answers — or ask our team on WhatsApp below!',
      { isError: true, meta: 'Fallback active • 0 tokens', waQuestion: userQuestion }
    );
    return;
  }

  if (/api-not-enabled|SERVICE_DISABLED|has not been used|firebaseai\.googleapis\.com/i.test(combined)) {
    appendMessage(
      'model',
      '⚠️ **Firebase AI Logic API is not enabled yet.** Enable **Gemini Developer API** in Firebase Console → AI Logic, or ask us on WhatsApp below.',
      { isError: true, waQuestion: userQuestion }
    );
    return;
  }

  if (/app.?check|unauthenticated|401/i.test(combined)) {
    appendMessage(
      'model',
      '🔒 **Firebase App Check blocked this request.** Check your domain list in reCAPTCHA Admin Console.\n' +
        `Details: \`${msg.slice(0, 220)}\``,
      { isError: true, waQuestion: userQuestion }
    );
    return;
  }

  appendMessage(
    'model',
    `⚠️ Could not reach Gemini right now (${code || 'error'}). Tap below to send this question straight to our instructor on WhatsApp!\nDetails: \`${msg.slice(0, 180)}\``,
    { isError: true, waQuestion: userQuestion }
  );
}

// ─── CLIENT-SIDE IMAGE COMPRESSION ───────────────────────────────────────────
function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const maxDim = AI_CONFIG.maxImageDim;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        canvas.getContext('2d').drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', AI_CONFIG.imageQuality);
        resolve({
          mimeType: 'image/jpeg',
          data: dataUrl.split(',')[1] || '',
          dataUrl,
          name: file.name,
        });
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

if (imgInput) {
  imgInput.addEventListener('change', async () => {
    const file = imgInput.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      appendMessage('model', 'Please upload a valid image file (JPG, PNG, or WebP).', { isError: true });
      clearPendingImage();
      return;
    }
    if (file.size > AI_CONFIG.maxImageBytes) {
      appendMessage('model', 'Image is too large. Please upload an image under 8 MB.', { isError: true });
      clearPendingImage();
      return;
    }
    try {
      pendingImage = await compressImage(file);
      imgPreview.src = pendingImage.dataUrl;
      imgNameEl.textContent = `${file.name} (optimized)`;
      imgPreviewWrap.classList.remove('hidden');
    } catch {
      appendMessage('model', 'Could not process image. Please try another photo.', { isError: true });
      clearPendingImage();
    }
  });
}

if (imgRemoveBtn) imgRemoveBtn.addEventListener('click', clearPendingImage);

// ─── MAIN 4-LAYER SEND FLOW ──────────────────────────────────────────────────
function pushTurnHistory(userText, modelText) {
  turnHistory.push(
    { role: 'user', parts: [{ text: userText }] },
    { role: 'model', parts: [{ text: modelText }] }
  );
  if (turnHistory.length > AI_CONFIG.maxHistoryMessages) {
    turnHistory = turnHistory.slice(-AI_CONFIG.maxHistoryMessages);
  }
  chatSession = model.startChat({ history: turnHistory });
}

async function sendPrompt(rawText) {
  const text = rawText.trim();
  const img = pendingImage;
  if (!text && !img) return;

  const finalPrompt = text || 'Identify this road sign: category, meaning, and driver action.';
  appendMessage('user', text || '📷 Analyze this road sign', { imageDataUrl: img?.dataUrl || null });
  inputEl.value = '';
  clearPendingImage();

  // Wait briefly for faq-data.json if user clicked immediately on page load
  await faqLoadPromise;

  // LAYER 1: Check faq-data.json first (text-only queries, 0 tokens!)
  if (!img) {
    const faq = findApprovedFaq(finalPrompt);
    if (faq) {
      const typingEl = appendTyping();
      await new Promise((r) => setTimeout(r, 320));
      if (typingEl) typingEl.remove();
      const faqText = faq.id === 'greeting' ? personalizeGreetingReply(finalPrompt, faq.reply) : faq.reply;
      appendMessage('model', faqText, { meta: 'FAQ hit (0 tokens)' });
      return;
    }

    // LAYER 2: Check persistent browser cache (repeat questions, 0 tokens!)
    const cached = getCachedReply(finalPrompt);
    if (cached) {
      const typingEl = appendTyping();
      await new Promise((r) => setTimeout(r, 260));
      if (typingEl) typingEl.remove();
      appendMessage('model', cached, { meta: 'Cache hit (0 tokens)' });
      return;
    }
  }

  // Hourly rate limit applies only to live Gemini calls
  if (getRecentTimestamps().length >= AI_CONFIG.maxMessagesPerHour) {
    renderFallbackReply({ code: '429', message: 'Client hourly limit reached' }, finalPrompt);
    return;
  }

  // LAYER 3: Not in JSON or cache (or image uploaded) → Call Gemini 3.5 Flash-Lite
  sendBtn.disabled = true;
  inputEl.disabled = true;
  const startedAt = performance.now();
  const typingEl = appendTyping();

  try {
    const parts = [{ text: finalPrompt }];
    if (img) {
      parts.push({ inlineData: { mimeType: img.mimeType, data: img.data } });
    }

    const streamResult = await chatSession.sendMessageStream(parts);
    let reply = '';
    let contentEl = null;

    for await (const chunk of streamResult.stream) {
      const piece = chunk.text();
      if (!piece) continue;
      if (!contentEl) {
        if (typingEl) typingEl.remove();
        const row = appendMessage('model', '');
        contentEl = row.querySelector('.ai-msg-bubble > div');
      }
      reply += piece;
      contentEl.innerHTML = formatSimpleMarkdown(reply);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    const finalResponse = await streamResult.response;
    if (!contentEl) {
      if (typingEl) typingEl.remove();
      reply = finalResponse?.text?.() || 'I could not generate an answer. Please try rephrasing your question.';
      const row = appendMessage('model', reply);
      contentEl = row.querySelector('.ai-msg-bubble > div');
    }

    const secs = ((performance.now() - startedAt) / 1000).toFixed(1);
    const totalTokens = finalResponse?.usageMetadata?.totalTokenCount;
    console.debug(`[AI Assistant] Gemini reply in ${secs}s | tokens: ${totalTokens ?? 'n/a'}`);

    if (!img) saveCachedReply(finalPrompt, reply);
    pushTurnHistory(img ? `[Road sign image] ${finalPrompt}` : finalPrompt, reply);
    recordUsage();
  } catch (err) {
    console.error('Firebase AI Logic error:', err);
    if (typingEl) typingEl.remove();
    // LAYER 4: Smart FAQ + pre-filled WhatsApp fallback
    renderFallbackReply(err, finalPrompt);
  } finally {
    sendBtn.disabled = false;
    inputEl.disabled = false;
    inputEl.focus();
  }
}

if (formEl && inputEl) {
  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    sendPrompt(inputEl.value);
  });
}

promptChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    sendPrompt(chip.dataset.prompt || chip.textContent);
  });
});

if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    turnHistory = [];
    chatSession = model.startChat({ history: [] });
    if (messagesEl) {
      messagesEl.innerHTML = '';
      appendMessage(
        'model',
        'Started a fresh chat! How can I help you today with **driving classes, Karnataka RTO rules, insurance**, or a **road sign photo** 📸?'
      );
    }
    clearPendingImage();
  });
}

updateRateLabel();
