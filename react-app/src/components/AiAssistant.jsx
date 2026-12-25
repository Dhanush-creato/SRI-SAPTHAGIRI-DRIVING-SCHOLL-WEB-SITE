import { useEffect, useRef, useState } from 'react';
import { aiModel, WHATSAPP_NUMBER } from '../firebase.js';
import { AI_CHIPS } from '../data/siteData.js';

const MAX_CALLS_PER_HOUR = 20;
const MAX_HISTORY_MESSAGES = 6;
const CACHE_MAX_ENTRIES = 60;
const CACHE_TTL_MS = 14 * 24 * 60 * 60 * 1000;
const USAGE_KEY = 'sapthagiri_ai_usage_v1';
const CACHE_KEY = 'sapthagiri_ai_cache_v2';

const STOP_WORDS = new Set([
  'the', 'is', 'are', 'a', 'an', 'to', 'of', 'in', 'for', 'on', 'and', 'or',
  'my', 'me', 'i', 'do', 'does', 'can', 'how', 'what', 'which', 'tell', 'give',
  'please', 'about', 'with', 'from', 'you', 'your', 'will', 'should', 'need',
]);

const WELCOME_MSG = {
  id: 'welcome',
  role: 'model',
  text:
    'Hello! 👋 Welcome to **Sri Sapthagiri Driving School**. Ask me about driving tips, road signs, Karnataka RTO rules, courses & fees, or vehicle insurance!',
};

function normalizeText(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^\w\s']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stemWord(w) {
  if (w.length <= 3) return w;
  if (w.endsWith('ing') && w.length > 5) return w.slice(0, -3);
  if (w.endsWith('ies') && w.length > 4) return `${w.slice(0, -3)}y`;
  if (w.endsWith('es') && w.length > 4) return w.slice(0, -2);
  if (w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  if (w.endsWith('ed') && w.length > 4) return w.slice(0, -2);
  return w;
}

function getTokens(str) {
  return normalizeText(str)
    .split(' ')
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function formatSimpleMarkdown(text) {
  return escapeHtml(text)
    .replace(/^[ \t]*#{1,4}\s+(.+)$/gm, '<strong>$1</strong>')
    .replace(/^[ \t]*[-*]\s+/gm, '• ')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\n{2,}/g, '<br><br>')
    .replace(/\n/g, '<br>');
}

function personalizeGreeting(userText, reply) {
  const m = /(?:this is|these is|i am|i'm|my name is)\s+([a-z]{2,20})/i.exec(userText.trim());
  if (!m) return reply;
  const rawName = m[1];
  if (
    /^(from|calling|here|looking|asking|new|interested|trying|testing|going|learning|coming|planning|ready|fine|good|great|happy|sorry|just|also|not|very|still|back|done|buying|selling|renewing|applying|taking|driving|student|beginner|looking|wanting)$/i.test(
      rawName
    )
  ) {
    return reply;
  }
  const name = rawName.charAt(0).toUpperCase() + rawName.slice(1).toLowerCase();
  return `${reply.replace(/^Hello!/, `Hello ${name}!`)}\n\nLet me know how we can assist you, **${name}**!`;
}

function getRecentUsage() {
  try {
    const raw = JSON.parse(localStorage.getItem(USAGE_KEY) || '[]');
    const cutoff = Date.now() - 60 * 60 * 1000;
    return Array.isArray(raw) ? raw.filter((ts) => ts > cutoff) : [];
  } catch {
    return [];
  }
}

function recordUsage() {
  const list = getRecentUsage();
  list.push(Date.now());
  try {
    localStorage.setItem(USAGE_KEY, JSON.stringify(list));
  } catch {}
  return list.length;
}

function readCache() {
  try {
    const raw = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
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
  if (Date.now() - entry.ts > CACHE_TTL_MS) {
    delete cache[key];
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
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
  if (keys.length > CACHE_MAX_ENTRIES) {
    keys.sort((a, b) => (cache[a].ts || 0) - (cache[b].ts || 0));
    keys.slice(0, keys.length - CACHE_MAX_ENTRIES).forEach((k) => delete cache[k]);
  }
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {}
}

export default function AiAssistant({ isOpen, setIsOpen }) {
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [typing, setTyping] = useState(false);

  const faqsRef = useRef([]);
  const historyRef = useRef([]);
  const chatRef = useRef(null);
  const messagesBoxRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    chatRef.current = aiModel.startChat({ history: [] });
    fetch('/faq-data.json?v=11', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : { faqs: [] }))
      .then((d) => {
        if (Array.isArray(d?.faqs)) faqsRef.current = d.faqs;
      })
      .catch((err) => console.warn('Could not load faq-data.json:', err));
  }, []);

  useEffect(() => {
    if (isOpen && messagesBoxRef.current) {
      messagesBoxRef.current.scrollTop = messagesBoxRef.current.scrollHeight;
    }
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen, messages, typing]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, setIsOpen]);

  const findFaq = (text, relaxed = false) => {
    const faqs = faqsRef.current;
    if (!faqs.length) return null;
    const norm = normalizeText(text);
    if (!norm) return null;
    if (!relaxed && /\b(use ai|using ai|from ai|ask ai|not faq|with gemini)\b/i.test(norm)) return null;

    for (const faq of faqs) {
      if (faq.question && normalizeText(faq.question) === norm) return faq;
    }

    const userTokensList = getTokens(norm);
    const userTokens = new Set(userTokensList);
    const userStems = new Set(userTokensList.map(stemWord));
    let best = null;
    let bestScore = 0;

    for (const faq of faqs) {
      let score = 0;
      if (Array.isArray(faq.keywords)) {
        for (const rawKw of faq.keywords) {
          const kw = normalizeText(rawKw);
          if (!kw) continue;
          const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const re = kw.includes(' ') ? new RegExp(escaped, 'i') : new RegExp(`\\b${escaped}\\b`, 'i');
          if (re.test(norm)) {
            score += kw.includes(' ') ? 3 : 2;
          } else if (!kw.includes(' ') && kw.length >= 3 && userStems.has(stemWord(kw))) {
            score += 2;
          }
        }
      }
      if (faq.question && userTokens.size > 0) {
        const qTokens = getTokens(faq.question);
        let hits = 0;
        for (const t of qTokens) {
          if (userTokens.has(t) || userStems.has(stemWord(t))) hits += 1;
        }
        if (qTokens.length > 0 && hits / qTokens.length >= 0.6) score += 3;
        else if (relaxed && hits >= 2) score += 1;
      }
      if (score > bestScore) {
        bestScore = score;
        best = faq;
      }
    }
    return bestScore >= (relaxed ? 1 : 2) ? best : null;
  };

  const pushHistory = (userText, modelText) => {
    historyRef.current.push(
      { role: 'user', parts: [{ text: userText }] },
      { role: 'model', parts: [{ text: modelText }] }
    );
    if (historyRef.current.length > MAX_HISTORY_MESSAGES) {
      historyRef.current = historyRef.current.slice(-MAX_HISTORY_MESSAGES);
    }
    chatRef.current = aiModel.startChat({ history: historyRef.current });
  };

  const addMessage = (msg) => {
    setMessages((prev) => [...prev, { id: `${Date.now()}-${Math.random()}`, ...msg }]);
  };

  const handleFallback = (err, userQuestion) => {
    const code = String(err?.code || '');
    const msg = String(err?.message || err || '');
    const combined = `${code} ${msg}`;
    const isQuota = /\b(429|quota|resource_exhausted)\b|rate[\s_-]*limit|too many requests/i.test(combined);
    const faq = findFaq(userQuestion, true);

    if (faq) {
      addMessage({ role: 'model', text: faq.reply, waQuestion: userQuestion });
      return;
    }
    if (isQuota) {
      addMessage({
        role: 'model',
        isError: true,
        text:
          '⏳ Our free AI assistant is temporarily busy. Try one of the quick buttons above or send your question directly on WhatsApp below!',
        waQuestion: userQuestion,
      });
      return;
    }
    addMessage({
      role: 'model',
      isError: true,
      text: `⚠️ Could not reach the assistant right now. Tap below to send this question straight to our team on WhatsApp!`,
      waQuestion: userQuestion,
    });
  };

  const sendPrompt = async (rawText) => {
    const finalPrompt = rawText.trim();
    if (!finalPrompt || busy) return;

    addMessage({ role: 'user', text: finalPrompt });
    setInput('');

    const faq = findFaq(finalPrompt);
    if (faq) {
      setTyping(true);
      await new Promise((r) => setTimeout(r, 300));
      setTyping(false);
      const reply = faq.id === 'greeting' ? personalizeGreeting(finalPrompt, faq.reply) : faq.reply;
      addMessage({ role: 'model', text: reply });
      console.debug('[AI Assistant] FAQ hit (0 tokens)');
      return;
    }
    const cached = getCachedReply(finalPrompt);
    if (cached) {
      setTyping(true);
      await new Promise((r) => setTimeout(r, 240));
      setTyping(false);
      addMessage({ role: 'model', text: cached });
      console.debug('[AI Assistant] Cache hit (0 tokens)');
      return;
    }

    if (getRecentUsage().length >= MAX_CALLS_PER_HOUR) {
      handleFallback({ code: '429', message: 'Hourly limit reached' }, finalPrompt);
      return;
    }

    setBusy(true);
    setTyping(true);
    const startedAt = performance.now();
    const streamId = `stream-${Date.now()}`;
    let timeoutId;

    try {
      const streamPromise = chatRef.current.sendMessageStream([{ text: finalPrompt }]);
      streamPromise.catch(() => {});
      const timeoutPromise = new Promise((_, reject) => {
        timeoutId = setTimeout(() => reject(new Error('AI request timed out')), 14000);
      });
      const streamResult = await Promise.race([streamPromise, timeoutPromise]);
      clearTimeout(timeoutId);
      let reply = '';
      let started = false;

      for await (const chunk of streamResult.stream) {
        const piece = chunk.text();
        if (!piece) continue;
        reply += piece;
        if (!started) {
          started = true;
          setTyping(false);
          setMessages((prev) => [...prev, { id: streamId, role: 'model', text: reply }]);
        } else {
          const snapshot = reply;
          setMessages((prev) => prev.map((m) => (m.id === streamId ? { ...m, text: snapshot } : m)));
        }
      }

      const finalResponse = await streamResult.response;
      if (!started) {
        setTyping(false);
        reply = finalResponse?.text?.() || 'I could not generate an answer. Please try rephrasing your question.';
        addMessage({ role: 'model', text: reply });
      }

      const secs = ((performance.now() - startedAt) / 1000).toFixed(1);
      const totalTokens = finalResponse?.usageMetadata?.totalTokenCount;
      console.debug(`[AI Assistant] Gemini reply in ${secs}s | tokens: ${totalTokens ?? 'n/a'}`);

      saveCachedReply(finalPrompt, reply);
      pushHistory(finalPrompt, reply);
      recordUsage();
    } catch (err) {
      clearTimeout(timeoutId);
      console.error('Firebase AI Logic error:', err);
      setTyping(false);
      handleFallback(err, finalPrompt);
    } finally {
      setBusy(false);
    }
  };

  const handleReset = () => {
    historyRef.current = [];
    chatRef.current = aiModel.startChat({ history: [] });
    setMessages([WELCOME_MSG]);
  };

  return (
    <>
      {isOpen && (
        <div className="ai-widget-panel" role="dialog" aria-label="AI Driving Assistant">
          <div className="ai-topbar">
            <div className="ai-topbar-left">
              <div className="ai-bot-badge">🤖</div>
              <div>
                <h3>Sapthagiri AI</h3>
                <div className="ai-topbar-sub">
                  <span className="live-dot" style={{ width: 6, height: 6 }} />
                  <span>Online • Driving &amp; RTO Helper</span>
                </div>
              </div>
            </div>
            <div className="ai-topbar-right" style={{ gap: 6 }}>
              <button type="button" className="ai-reset-btn" onClick={handleReset} title="New chat">
                ↺
              </button>
              <button type="button" className="ai-close-btn" onClick={() => setIsOpen(false)} aria-label="Close chat">
                ✕
              </button>
            </div>
          </div>

          <div className="ai-chips" aria-label="Quick prompts">
            {AI_CHIPS.map((chip) => (
              <button key={chip.label} type="button" className="ai-chip" onClick={() => sendPrompt(chip.prompt)}>
                {chip.label}
              </button>
            ))}
          </div>

          <div className="ai-messages" ref={messagesBoxRef} aria-live="polite">
            {messages.map((m) => (
              <div key={m.id} className={`ai-msg ai-msg-${m.role}${m.isError ? ' ai-msg-error' : ''}`}>
                <div className="ai-msg-avatar">{m.role === 'user' ? '👤' : '🤖'}</div>
                <div className="ai-msg-bubble">
                  {m.role === 'model' ? (
                    <div dangerouslySetInnerHTML={{ __html: formatSimpleMarkdown(m.text) }} />
                  ) : (
                    <div>{m.text}</div>
                  )}
                  {m.waQuestion && (
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        `Hello Sri Sapthagiri Driving School, I have a question: ${m.waQuestion}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        marginTop: 10,
                        padding: '7px 12px',
                        borderRadius: 999,
                        background: '#10b981',
                        color: '#fff',
                        fontSize: '0.72rem',
                        fontWeight: 800,
                      }}
                    >
                      💬 Ask on WhatsApp
                    </a>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="ai-msg ai-msg-model">
                <div className="ai-msg-avatar">🤖</div>
                <div className="ai-msg-bubble ai-typing" aria-label="Thinking">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
          </div>

          <form
            className="ai-form"
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(input);
            }}
          >
            <input
              ref={inputRef}
              id="aiPromptInput"
              name="aiPrompt"
              type="text"
              className="ai-input"
              aria-label="Ask AI Driving Assistant"
              placeholder="Ask about driving, RTO, fees..."
              autoComplete="off"
              disabled={busy}
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="btn btn-gold ai-send-btn" disabled={busy}>
              Send ➤
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className={`ai-fab${isOpen ? ' open' : ''}`}
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? 'Close AI Driving Assistant' : 'Open AI Driving Assistant'}
        aria-expanded={isOpen}
      >
        <span className="ai-fab-label">Ask AI Helper</span>
        <span>{isOpen ? '✕' : '🤖'}</span>
      </button>
    </>
  );
}
