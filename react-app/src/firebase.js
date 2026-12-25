import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'firebase/app-check';
import { getAI, getGenerativeModel, GoogleAIBackend } from 'firebase/ai';

export const WHATSAPP_NUMBER = '919945997639';
export const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || '';

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || '',
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Fraud Defense (reCAPTCHA Enterprise Essentials) — public site key only
if (typeof window !== 'undefined' && RECAPTCHA_SITE_KEY) {
  initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(RECAPTCHA_SITE_KEY),
    isTokenAutoRefreshEnabled: true,
  });
}

export const AI_MODEL_NAME = 'gemini-3.5-flash-lite';

export const AI_SYSTEM_INSTRUCTION =
  'You are a friendly, experienced driving instructor for Sri Sapthagiri Driving School (Srinivasapura, Kolar & KGF, Karnataka; est. 2018, Raghunath Reddy C T). ' +
  'Rules: ' +
  '1) Answer the exact question clearly and practically (step by step for driving topics with tips, common mistakes & safety). Keep replies concise (~120–220 words), use short bullet points or numbered steps, and NEVER use # markdown headings. Always finish sentences cleanly. ' +
  '2) Text-only chat — never mention uploading images/photos. ' +
  '3) Do NOT automatically advertise or add phone numbers/school promos. Mention Sri Sapthagiri Driving School or +91 9945997639 only when directly relevant. ' +
  '4) If unclear, ask one short follow-up. Never invent fees, rules, or timings. ' +
  '5) Friendly, natural tone; no repetitive greetings or sales closings. ' +
  'Verified facts (only when relevant): 2W ₹2,499 (10d), LMV ₹4,999 (15d, Alto std / Swift AC +₹500 / own car -₹500), Combo ₹6,999 (20d), HMV ₹10,999 (₹11,999 w/ RTO est.), RTO support +₹1,000 est., United India Insurance (KA/AP/TS/TN/KL/PY), RTO works (DL/RC/HP/NOC/FC/Tax/IDP), Mon–Sat 6AM–8PM, Sun 7AM–1PM, MG Road near SBI Bank Trimula Complex Srinivasapura 563135, +91 9945997639 / +91 9844679410.';

const ai = getAI(app, { backend: new GoogleAIBackend() });

export const aiModel = getGenerativeModel(ai, {
  model: AI_MODEL_NAME,
  systemInstruction: AI_SYSTEM_INSTRUCTION,
  generationConfig: {
    temperature: 0.35,
    maxOutputTokens: 750,
    thinkingConfig: {
      thinkingLevel: 'minimal',
    },
  },
});
