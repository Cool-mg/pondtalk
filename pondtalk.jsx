import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Flame, Gem, Heart, Lock, Check, Star, Trophy, X, RotateCcw,
  PartyPopper, BookOpen, LogOut, Globe, User, KeyRound, Volume2, VolumeX, Target, Zap,
  Snowflake, ShoppingBag, Dumbbell, Lightbulb, Eye, EyeOff,
} from "lucide-react";

/* ---------------------------------------------------------
   DESIGN TOKENS
--------------------------------------------------------- */
const C = {
  paper: "#FFFCF5", ink: "#1C1B29", inkSoft: "#6B6880",
  brand: "#4F3FF0", brandDark: "#3B2ECC",
  success: "#29CC7A", successDark: "#1FA863",
  error: "#FF4B6E", errorDark: "#E8395A",
  gold: "#FFC93C", goldDark: "#E8AE1A",
  muted: "#ECE8FB", mutedBorder: "#DCD6F5", cardBorder: "#E7E3F5",
};

/* ---------------------------------------------------------
   VOCAB — shared word groups, translated per language.
   Every course translates FROM English EXCEPT the English
   course itself, which translates from Spanish (so it's a
   real "English for Spanish speakers" course, not English-
   to-English).
--------------------------------------------------------- */
const EN_WORDS = [
  "the cat", "the dog", "water", "bread", "the woman", "the man", "friend", "house",
  "good morning", "good night", "thank you", "please", "I am", "you are",
  "how are you", "I eat", "apple", "the milk", "I drink water", "the child",
];

const TRANSLATIONS = {
  es: ["el gato", "el perro", "el agua", "el pan", "la mujer", "el hombre", "el amigo", "la casa",
    "buenos días", "buenas noches", "gracias", "por favor", "yo soy", "tú eres",
    "cómo estás", "yo como", "la manzana", "la leche", "yo bebo agua", "el niño"],
  fr: ["le chat", "le chien", "l'eau", "le pain", "la femme", "l'homme", "l'ami", "la maison",
    "bonjour", "bonne nuit", "merci", "s'il vous plaît", "je suis", "tu es",
    "comment ça va", "je mange", "la pomme", "le lait", "je bois de l'eau", "l'enfant"],
  de: ["die Katze", "der Hund", "das Wasser", "das Brot", "die Frau", "der Mann", "der Freund", "das Haus",
    "guten Morgen", "gute Nacht", "danke", "bitte", "ich bin", "du bist",
    "wie geht es dir", "ich esse", "der Apfel", "die Milch", "ich trinke Wasser", "das Kind"],
  it: ["il gatto", "il cane", "l'acqua", "il pane", "la donna", "l'uomo", "l'amico", "la casa",
    "buongiorno", "buonanotte", "grazie", "per favore", "io sono", "tu sei",
    "come stai", "io mangio", "la mela", "il latte", "io bevo acqua", "il bambino"],
  pt: ["o gato", "o cachorro", "a água", "o pão", "a mulher", "o homem", "o amigo", "a casa",
    "bom dia", "boa noite", "obrigado", "por favor", "eu sou", "você é",
    "como você está", "eu como", "a maçã", "o leite", "eu bebo água", "a criança"],
  ja: ["neko", "inu", "mizu", "pan", "onna no hito", "otoko no hito", "tomodachi", "ie",
    "ohayou gozaimasu", "oyasumi nasai", "arigatou", "onegaishimasu", "watashi wa", "anata wa",
    "ogenki desu ka", "watashi wa tabemasu", "ringo", "gyuunyuu", "mizu wo nomimasu", "kodomo"],
};

const BUILD_SENTENCES = {
  es: [
    ["I am a friend", ["yo", "soy", "un", "amigo"], ["tú", "casa", "pan"]],
    ["The cat drinks water", ["el", "gato", "bebe", "agua"], ["niño", "leche", "gracias"]],
    ["Good morning, friend", ["buenos", "días", "amigo"], ["noches", "favor", "yo"]],
    ["I eat bread", ["yo", "como", "pan"], ["agua", "tú", "casa"]],
    ["How are you", ["cómo", "estás"], ["gracias", "favor", "soy"]],
    ["Thanks a lot, friend", ["muchas", "gracias", "amigo"], ["favor", "noches", "yo"]],
    ["I am the child", ["yo", "soy", "el", "niño"], ["tú", "amigo", "pan"]],
    ["Please, water", ["por", "favor", "agua"], ["gracias", "pan", "casa"]],
    ["The friend eats bread", ["el", "amigo", "come", "pan"], ["yo", "como", "agua"]],
  ],
  fr: [
    ["I am a friend", ["je", "suis", "un", "ami"], ["tu", "maison", "pain"]],
    ["The cat drinks water", ["le", "chat", "boit", "eau"], ["enfant", "lait", "merci"]],
    ["Good morning, friend", ["bonjour", "mon", "ami"], ["bonne", "nuit", "merci"]],
    ["I eat bread", ["je", "mange", "pain"], ["eau", "tu", "maison"]],
    ["How are you", ["comment", "ça", "va"], ["merci", "bien", "suis"]],
    ["Thanks a lot, friend", ["merci", "beaucoup", "ami"], ["bien", "nuit", "je"]],
    ["I am the child", ["je", "suis", "l'enfant"], ["tu", "ami", "pain"]],
    ["Please, water", ["s'il", "vous", "plaît", "eau"], ["merci", "pain", "maison"]],
    ["The friend eats bread", ["l'ami", "mange", "le", "pain"], ["je", "eau", "maison"]],
  ],
  de: [
    ["I am a friend", ["ich", "bin", "ein", "Freund"], ["du", "Haus", "Brot"]],
    ["The cat drinks water", ["die", "Katze", "trinkt", "Wasser"], ["Kind", "Milch", "danke"]],
    ["Good morning, friend", ["guten", "Morgen", "Freund"], ["gute", "Nacht", "danke"]],
    ["I eat bread", ["ich", "esse", "Brot"], ["Wasser", "du", "Haus"]],
    ["How are you", ["wie", "geht", "es", "dir"], ["danke", "bitte", "bin"]],
    ["Thanks a lot, friend", ["vielen", "Dank", "Freund"], ["bitte", "Nacht", "ich"]],
    ["I am the child", ["ich", "bin", "das", "Kind"], ["du", "Freund", "Brot"]],
    ["Please, water", ["bitte", "das", "Wasser"], ["danke", "Brot", "Haus"]],
    ["The friend eats bread", ["der", "Freund", "isst", "Brot"], ["ich", "Wasser", "Haus"]],
  ],
  it: [
    ["I am a friend", ["io", "sono", "un", "amico"], ["tu", "casa", "pane"]],
    ["The cat drinks water", ["il", "gatto", "beve", "acqua"], ["bambino", "latte", "grazie"]],
    ["Good morning, friend", ["buongiorno", "amico"], ["buonanotte", "grazie", "io"]],
    ["I eat bread", ["io", "mangio", "pane"], ["acqua", "tu", "casa"]],
    ["How are you", ["come", "stai"], ["grazie", "bene", "sono"]],
    ["Thanks a lot, friend", ["grazie", "mille", "amico"], ["favore", "notte", "io"]],
    ["I am the child", ["io", "sono", "il", "bambino"], ["tu", "amico", "pane"]],
    ["Please, water", ["per", "favore", "acqua"], ["grazie", "pane", "casa"]],
    ["The friend eats bread", ["l'amico", "mangia", "pane"], ["io", "acqua", "casa"]],
  ],
  pt: [
    ["I am a friend", ["eu", "sou", "um", "amigo"], ["você", "casa", "pão"]],
    ["The cat drinks water", ["o", "gato", "bebe", "água"], ["criança", "leite", "obrigado"]],
    ["Good morning, friend", ["bom", "dia", "amigo"], ["boa", "noite", "obrigado"]],
    ["I eat bread", ["eu", "como", "pão"], ["água", "você", "casa"]],
    ["How are you", ["como", "você", "está"], ["obrigado", "bem", "sou"]],
    ["Thanks a lot, friend", ["muito", "obrigado", "amigo"], ["favor", "noite", "eu"]],
    ["I am the child", ["eu", "sou", "a", "criança"], ["você", "amigo", "pão"]],
    ["Please, water", ["por", "favor", "água"], ["obrigado", "pão", "casa"]],
    ["The friend eats bread", ["o", "amigo", "come", "pão"], ["eu", "água", "casa"]],
  ],
  ja: [
    ["I am a friend", ["watashi", "wa", "tomodachi", "desu"], ["anata", "ie", "pan"]],
    ["The cat drinks water", ["neko", "wa", "mizu", "wo", "nomimasu"], ["kodomo", "gyuunyuu", "arigatou"]],
    ["Good morning, friend", ["ohayou", "gozaimasu", "tomodachi"], ["oyasumi", "onegaishimasu", "watashi"]],
    ["I eat bread", ["watashi", "wa", "pan", "wo", "tabemasu"], ["mizu", "anata", "ie"]],
    ["How are you", ["ogenki", "desu", "ka"], ["arigatou", "onegaishimasu", "tomodachi"]],
    ["Thanks a lot, friend", ["hontouni", "arigatou", "tomodachi"], ["onegaishimasu", "oyasumi", "watashi"]],
    ["I am the child", ["watashi", "wa", "kodomo", "desu"], ["anata", "tomodachi", "pan"]],
    ["Please, water", ["onegaishimasu", "mizu"], ["arigatou", "pan", "ie"]],
    ["The friend eats bread", ["tomodachi", "wa", "pan", "wo", "tabemasu"], ["watashi", "mizu", "ie"]],
  ],
  // English course translates FROM Spanish, since a course needs a source language.
  en: [
    ["Yo soy un amigo", ["I", "am", "a", "friend"], ["you", "house", "bread"]],
    ["El gato bebe agua", ["the", "cat", "drinks", "water"], ["child", "milk", "thanks"]],
    ["Buenos días, amigo", ["good", "morning", "friend"], ["night", "please", "I"]],
    ["Yo como pan", ["I", "eat", "bread"], ["water", "you", "house"]],
    ["Cómo estás", ["how", "are", "you"], ["thanks", "please", "am"]],
    ["Muchas gracias, amigo", ["thanks", "a", "lot", "friend"], ["please", "night", "I"]],
    ["Yo soy el niño", ["I", "am", "the", "child"], ["you", "friend", "bread"]],
    ["Por favor, agua", ["please", "the", "water"], ["thanks", "bread", "house"]],
    ["El amigo come pan", ["the", "friend", "eats", "bread"], ["I", "water", "house"]],
  ],
};

const LESSON_DEFS = [
  ["Animals & Water", [0, 1, 2, 3]],
  ["People & Home", [4, 5, 6, 7]],
  ["Greetings", [8, 9, 10, 11]],
  ["Basic Verbs", [12, 13, 14, 15]],
  ["Food & Drink", [16, 17, 18, 19]],
  ["Mix Review", [0, 4, 8, 12]],
  ["Daily Phrases", [1, 5, 9, 13]],
  ["Review Round", [2, 6, 10, 14]],
  ["Final Challenge", [3, 7, 11, 15]],
];

/* Every course: { name, flag, subtitle?, source[], target[], sentences[] }
   source = the words the prompt is shown in. target = the words being learned. */
const COURSES = {
  es: { name: "Spanish", flag: "🇪🇸", source: EN_WORDS, target: TRANSLATIONS.es, sentences: BUILD_SENTENCES.es },
  fr: { name: "French", flag: "🇫🇷", source: EN_WORDS, target: TRANSLATIONS.fr, sentences: BUILD_SENTENCES.fr },
  de: { name: "German", flag: "🇩🇪", source: EN_WORDS, target: TRANSLATIONS.de, sentences: BUILD_SENTENCES.de },
  it: { name: "Italian", flag: "🇮🇹", source: EN_WORDS, target: TRANSLATIONS.it, sentences: BUILD_SENTENCES.it },
  pt: { name: "Portuguese", flag: "🇧🇷", source: EN_WORDS, target: TRANSLATIONS.pt, sentences: BUILD_SENTENCES.pt },
  ja: { name: "Japanese", flag: "🇯🇵", subtitle: "romaji", source: EN_WORDS, target: TRANSLATIONS.ja, sentences: BUILD_SENTENCES.ja },
  en: { name: "English", flag: "🇬🇧", subtitle: "for Spanish speakers", source: TRANSLATIONS.es, target: EN_WORDS, sentences: BUILD_SENTENCES.en },
};

function buildPool(code) {
  const { source, target } = COURSES[code];
  return source.map((from, i) => ({ from, to: target[i] }));
}
function pickDistractors(pool, idx, n) {
  const res = [];
  let offset = 3;
  while (res.length < n) {
    const cand = (idx + offset) % pool.length;
    if (cand !== idx && !res.includes(cand)) res.push(cand);
    offset++;
  }
  return res.map((i) => pool[i].to);
}
function rotate(arr, n) {
  const k = ((n % arr.length) + arr.length) % arr.length;
  return arr.slice(k).concat(arr.slice(0, k));
}
function makeSelect(pool, idx) {
  const answer = pool[idx].to;
  const options = rotate([answer, ...pickDistractors(pool, idx, 3)], idx);
  return { type: "select", prompt: pool[idx].from, answer, options };
}
function makeBuild(promptText, target, extra) {
  return { type: "build", promptEn: promptText, target, bank: rotate([...target, ...extra], target.length) };
}
/* Listen: hear the target-language word, pick its meaning in the source language. */
function makeListen(pool, idx) {
  const answer = pool[idx].from;
  const others = pickDistractors(pool, idx, 3).map((t) => pool.find((p) => p.to === t).from);
  return { type: "listen", say: pool[idx].to, answer, options: rotate([answer, ...others], idx + 1) };
}
/* Type: see the source word, type the translation yourself. */
function makeType(pool, idx) {
  return { type: "type", prompt: pool[idx].from, answer: pool[idx].to };
}
/* Lenient comparison: ignores case, accents and punctuation ("l'eau" == "Leau", "dias" == "días"). */
function normAnswer(str) {
  return str.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, "").replace(/\s+/g, " ").trim();
}
/* -> "exact" | "close" (right letters, wrong accents/case) | "wrong" */
function gradeTyped(input, answer) {
  const a = input.trim().replace(/\s+/g, " ");
  if (a.toLowerCase() === answer.toLowerCase()) return "exact";
  return normAnswer(a) !== "" && normAnswer(a) === normAnswer(answer) ? "close" : "wrong";
}
/* Match: pair every source word with its translation. */
function makeMatch(pool, idxs) {
  const pairs = idxs.map((i) => ({ from: pool[i].from, to: pool[i].to }));
  return { type: "match", pairs, rightOrder: rotate(pairs.map((p) => p.to), 2) };
}
function buildLessonsForLanguage(code) {
  const pool = buildPool(code);
  const sentences = COURSES[code].sentences;
  return LESSON_DEFS.map(([title, idxs], i) => {
    const [promptText, target, extra] = sentences[i];
    return {
      id: `${code}-l${i}`,
      title,
      exercises: [
        ...idxs.map((idx) => makeSelect(pool, idx)),
        makeMatch(pool, idxs),
        makeListen(pool, idxs[2]),
        // From lesson 3 on, also make the learner recall a word from memory.
        ...(i >= 2 ? [makeType(pool, idxs[3])] : []),
        makeBuild(promptText, target, extra),
      ],
    };
  });
}
function buildUnitsForLanguage(code) {
  const lessons = buildLessonsForLanguage(code);
  return [
    { title: "Basics", accent: C.brand, accentDark: C.brandDark, lessons: lessons.slice(0, 3) },
    { title: "Everyday Words", accent: C.gold, accentDark: C.goldDark, lessons: lessons.slice(3, 6) },
    { title: "Daily Life", accent: C.error, accentDark: C.errorDark, lessons: lessons.slice(6, 9) },
  ];
}
function flattenUnits(units) {
  return units.flatMap((u, ui) => u.lessons.map((l, li) => ({ ...l, ui, li })));
}
const OFFSETS = [0, 64, 96, 64, 0, -64, -96, -64];

/* ---------------------------------------------------------
   DATE / STREAK HELPERS
--------------------------------------------------------- */
// Local calendar date (not UTC) so streaks roll over at the user's own midnight.
function dateStr(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
function todayStr() { return dateStr(new Date()); }
function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dateStr(d);
}
// Whole calendar days from a to b (both "YYYY-MM-DD"); noon avoids DST edge cases.
function daysBetween(a, b) {
  return Math.round((new Date(`${b}T12:00:00`) - new Date(`${a}T12:00:00`)) / 86400000);
}
/* A streak counts days you actually STUDIED (finished a lesson), not days you opened the app.
   On launch, a gap of N missed days is covered by N streak freezes if you own enough;
   otherwise the streak resets to 0. Returns the (possibly updated) streak fields. */
function reconcileStreak({ streak = 0, lastStudy = null, freezes = 0 }) {
  if (!lastStudy || !streak) return { streak: 0, lastStudy, freezes, usedFreezes: 0 };
  const missed = daysBetween(lastStudy, todayStr()) - 1; // 0 = studied today or yesterday
  if (missed <= 0) return { streak, lastStudy, freezes, usedFreezes: 0 };
  if (freezes >= missed) return { streak, lastStudy: yesterdayStr(), freezes: freezes - missed, usedFreezes: missed };
  return { streak: 0, lastStudy, freezes, usedFreezes: 0 };
}
/* Finishing a lesson: first one of the day extends the streak. */
function streakAfterStudy(streak, lastStudy) {
  const today = todayStr();
  if (lastStudy === today) return { streak: Math.max(streak, 1), lastStudy };
  if (lastStudy === yesterdayStr()) return { streak: streak + 1, lastStudy: today };
  return { streak: 1, lastStudy: today };
}
const DAILY_GOAL = 50;
const FREEZE_COST = 20;
const MAX_FREEZES = 2;
const XP_PER_LEVEL = 250; // a lesson is worth ~100-125 XP, so a level is about two lessons
const levelOf = (xp) => Math.floor(xp / XP_PER_LEVEL) + 1;
const xpInLevel = (xp) => xp % XP_PER_LEVEL;
const comboBonus = (combo) => (combo >= 3 ? 5 : 0); // +5 XP for every correct answer from the 3rd in a row

/* "Did you know?" cards shown after each lesson, so a finished lesson teaches one more thing. */
const TIPS = {
  es: ["Spanish asks questions with a mark at both ends: ¿Cómo estás? The upside-down ¿ tells you a question is coming.", "Nouns have gender: el gato, la casa. Words ending in -o are usually masculine, -a usually feminine.", "'Tú' is casual and 'usted' is polite. Use usted with elders or in formal places."],
  fr: ["French final consonants are often silent: 'petit' sounds like 'puh-tee'. Liaison revives them before a vowel.", "'L'eau' and 'l'ami' drop the vowel of 'le/la' before a vowel sound. That's called elision.", "'Tu' is friends and family; 'vous' is polite or plural. 's'il vous plaît' literally means 'if it pleases you'."],
  de: ["Every German noun is capitalised: der Hund, das Wasser. It makes nouns easy to spot!", "German has three genders: der, die, das. Learn each noun together with its article.", "'Guten Morgen' is used until about 10 a.m. After that, 'Guten Tag' takes over."],
  it: ["Double consonants matter in Italian: 'pala' (shovel) and 'palla' (ball) are different words.", "Italian is written the way it sounds, so once you know the letters you can read almost anything aloud.", "'Buongiorno' is for the day, 'buonasera' for the evening, 'buonanotte' only when going to bed."],
  pt: ["The ã in 'pão' is a nasal vowel. Let some air out through your nose as you say it.", "Brazilian Portuguese says 'você' for 'you'. In Portugal, many people prefer 'tu' with friends.", "'Obrigado' changes with the speaker: men say obrigado, women say obrigada."],
  ja: ["Japanese has three scripts: hiragana, katakana and kanji. Here we use romaji (Latin letters) to start gently.", "'Wa' marks the topic of a sentence and 'wo' marks what the action is done to: 'pan wo tabemasu'.", "Japanese verbs go at the END of the sentence: 'watashi wa pan wo tabemasu', literally 'I bread eat'."],
  en: ["English has no 'tú/usted' split: 'you' works for everyone, from friends to the king.", "English spelling is tricky: 'through', 'though' and 'tough' all end in -ough but sound different.", "English verbs barely change: 'I eat, you eat, we eat'. Only 'he/she/it eats' gets an -s."],
};

/* ---------------------------------------------------------
   STORAGE — uses the host's window.storage when present
   (Claude artifacts), otherwise falls back to localStorage.
   A missing key resolves to null either way.
--------------------------------------------------------- */
const store = {
  async get(key) {
    try {
      if (window.storage) {
        const r = await window.storage.get(key, false);
        return r?.value ?? null;
      }
      return window.localStorage.getItem(key);
    } catch { return null; }
  },
  async set(key, value) {
    try {
      if (window.storage) await window.storage.set(key, value, false);
      else window.localStorage.setItem(key, value);
    } catch { /* storage unavailable — progress just won't persist */ }
  },
};

/* ---------------------------------------------------------
   SIGN-IN SECURITY
   Honest scope: everything lives in this device's browser storage, so this protects accounts from
   casual access, shoulder-surfing and shared devices. It cannot stop someone who can read the
   browser's raw storage (that needs a real server).
   - Passwords are never stored: only a salted PBKDF2-SHA256 hash (150k rounds, random 16-byte salt).
   - Old SHA-256 / djb2 hashes still work once, then are upgraded to PBKDF2 on that sign-in.
   - Repeated wrong passwords lock the account for a growing delay (30s, 1m, 2m ... max 15m).
   - "Keep me signed in" is an expiring session (14 days), not a permanent bypass.
--------------------------------------------------------- */
const PBKDF2_ITER = 150000;
const SESSION_DAYS = 14;
const MAX_FREE_TRIES = 3;
const COMMON_PASSWORDS = ["password", "12345678", "123456789", "qwertyui", "iloveyou", "11111111", "abcd1234", "password1", "letmein1", "pondtalk", "lingoleap"];
const hasCrypto = () => typeof crypto !== "undefined" && !!crypto.subtle && !!crypto.getRandomValues;
const toHex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const fromHex = (h) => new Uint8Array((h.match(/../g) || []).map((x) => parseInt(x, 16)));
function safeEqual(a, b) { // compare without bailing at the first differing character
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
async function derive(pass, salt, iter) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveBits"]);
  return toHex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: iter }, key, 256));
}
async function makeCredential(pass) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return JSON.stringify({ v: 2, iter: PBKDF2_ITER, salt: toHex(salt), hash: await derive(pass, salt, PBKDF2_ITER) });
}
// NOTE: the "lingoleap:" prefix below is the app's old name. It must stay, or old accounts could no longer sign in.
// Hashes written by earlier versions of the app (unsalted), kept only so those accounts can sign in once.
async function legacySha(name, pass) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`lingoleap:${name.toLowerCase()}:${pass}`));
  return toHex(buf);
}
function legacyDjb(name, pass) {
  let h = 5381;
  for (const ch of `lingoleap:${name.toLowerCase()}:${pass}`) h = ((h << 5) + h + ch.charCodeAt(0)) | 0;
  return "x" + (h >>> 0).toString(16);
}
/* -> { ok, upgrade } ; upgrade = the stored credential was an old format and should be rewritten. */
async function checkCredential(name, pass, stored) {
  let rec = null;
  try { rec = stored && stored.startsWith("{") ? JSON.parse(stored) : null; } catch { rec = null; }
  if (rec && rec.v === 2) {
    const h = await derive(pass, fromHex(rec.salt), rec.iter || PBKDF2_ITER);
    return { ok: safeEqual(h, rec.hash), upgrade: (rec.iter || 0) < PBKDF2_ITER };
  }
  const old = stored && stored.startsWith("x") ? legacyDjb(name, pass) : await legacySha(name, pass);
  return { ok: safeEqual(old, stored || ""), upgrade: true };
}
function validateNewAccount(name, pass) {
  if (!/^[A-Za-z0-9_.-]{3,24}$/.test(name)) return "Username: 3–24 letters, numbers, dots, dashes or underscores.";
  if (pass.length < 8) return "Password must be at least 8 characters.";
  if (pass.toLowerCase().includes(name.toLowerCase())) return "Password can't contain your username.";
  if (COMMON_PASSWORDS.includes(pass.toLowerCase())) return "That password is too common. Pick something harder to guess.";
  if (!/[A-Za-z]/.test(pass) || !/[0-9]/.test(pass)) return "Use both letters and numbers in your password.";
  return "";
}
function passwordStrength(pass) { // 0-4, for the meter on the sign-up form
  let n = 0;
  if (pass.length >= 8) n++;
  if (pass.length >= 12) n++;
  if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) n++;
  if (/[0-9]/.test(pass) && /[^A-Za-z0-9]/.test(pass)) n++;
  return COMMON_PASSWORDS.includes(pass.toLowerCase()) ? 0 : n;
}
const lockMessage = (ms) => {
  const s = Math.ceil(ms / 1000);
  return `Too many wrong passwords. Try again in ${s >= 60 ? Math.ceil(s / 60) + " min" : s + " s"}.`;
};

/* ---------------------------------------------------------
   SPEECH + SOUND
--------------------------------------------------------- */
const TTS_LANG = { es: "es-ES", fr: "fr-FR", de: "de-DE", it: "it-IT", pt: "pt-BR", ja: "ja-JP", en: "en-US" };
const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
/* The API existing is not enough: Android WebViews and emulators often expose speechSynthesis
   with ZERO voices, so "listen" questions would play nothing and be impossible. Only count speech
   as available when a voice for the course language is actually installed. */
function hasVoiceFor(code) {
  try {
    const want = (TTS_LANG[code] || "en-US").toLowerCase();
    const base = want.split("-")[0];
    return window.speechSynthesis.getVoices().some((v) => (v.lang || "").toLowerCase().replace("_", "-").startsWith(base));
  } catch { return false; }
}
// Romaji read by a Japanese voice sounds wrong, so Japanese gets no audio.
const speechOk = (code) => canSpeak() && code !== "ja" && hasVoiceFor(code);
function speak(text, code) {
  if (!speechOk(code)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = TTS_LANG[code] || "en-US";
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  } catch { /* ignore */ }
}
// Short vibration on phones. Android needs the VIBRATE permission in the manifest; elsewhere it is a no-op.
function buzz(pattern, muted) {
  if (muted) return;
  try { if (navigator.vibrate) navigator.vibrate(pattern); } catch { /* ignore */ }
}
let audioCtx = null;
function beep(kind, muted) {
  if (muted) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = { good: [523, 784], bad: [220, 165], done: [523, 659, 784, 1047], combo: [659, 784, 988, 1319], buy: [784, 1047, 1319], badge: [523, 659, 784, 1047, 1319] }[kind] || [440];
    notes.forEach((f, i) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = kind === "bad" ? "sawtooth" : "square";
      o.frequency.value = f;
      const t = audioCtx.currentTime + i * 0.09;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.06, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t); o.stop(t + 0.18);
    });
  } catch { /* ignore */ }
}

/* ---------------- PIXEL ART SPRITES ---------------- */
const PX = "'Press Start 2P', monospace";
const FROG = [
"..OOOO....OOOO..",".OLLWWO..OLLWWO.",".OLWKKO..OLWKKO.","OLLGGGGGGGGGGGDO",
"OLGGGGGGGGGGGGDO","OLGGPPGGGGPPGGDO","OLGGGGGGGGGGGGDO","OLGGMGGGGGGMGGDO",
"OLGGGMMMMMMGGGDO",".OGBBBBBBBBBBDO.","..ODDBBBBBBDDO..",".OGGGOO..OOGGGO.",
".OLGGGO..OGGGGO.",".OOOOOO..OOOOOO."];
const FROG_PAL = {O:"#123524",L:"#7DF5B0",G:"#29CC7A",D:"#1A8F57",W:"#fff",K:"#1C1B29",P:"#FF8FA3",B:"#D5FBE6",M:"#1C1B29",R:"#FF5D73"};
function frogRows(mood) {
  const r = [...FROG];
  if (mood === "happy") r[8] = "OLGGGMRRRRMGGGDO";
  if (mood === "sad") { r[7] = "OLGGGMMMMMMGGGDO"; r[8] = "OLGGMGGGGGGMGGDO"; }
  return r;
}

/* ---------------- WARDROBE ----------------
   Hats are drawn on 4 extra rows ABOVE the frog (so the base FROG sprite never changes).
   Glasses replace pixels on rows 1-2. Skins just recolour the palette.
   Every row string must be exactly 16 characters wide. */
const HAT_ROWS = 4;
const COSMETICS = {
  skin_blue:   { slot: "skin", name: "Sky Frog",     cost: 25,  pal: { O: "#0D2D4D", L: "#9BE3FF", G: "#35A7F0", D: "#1E73B8", B: "#E3F6FF" } },
  skin_pink:   { slot: "skin", name: "Bubblegum",    cost: 25,  pal: { O: "#5A1736", L: "#FFC2DD", G: "#FF6FAF", D: "#D14585", B: "#FFE6F1" } },
  skin_purple: { slot: "skin", name: "Night Frog",   cost: 40,  pal: { O: "#2A145C", L: "#C9B5FF", G: "#8B5CF6", D: "#5B35B8", B: "#EADFFF" } },
  skin_gold:   { slot: "skin", name: "Golden Frog",  cost: 100, pal: { O: "#6B4300", L: "#FFF1A8", G: "#FFC93C", D: "#D79A12", B: "#FFF6D0" } },
  hat_party:   { slot: "hat",  name: "Party Hat",    cost: 30,
    rows: [".......yy.......", ".......jj.......", "......jhij......", ".....jhihhj....."],
    pal: { y: "#FFC93C", j: "#7A1630", h: "#FF4B6E", i: "#FFFFFF" } },
  hat_crown:   { slot: "hat",  name: "Royal Crown",  cost: 80,
    rows: ["................", "....y..yy..y....", "....yyyyyyyy....", "....YrYYYYrY...."],
    pal: { y: "#FFC93C", Y: "#C98A00", r: "#FF4B6E" } },
  hat_wizard:  { slot: "hat",  name: "Wizard Hat",   cost: 60,
    rows: [".......qq.......", "......qppq......", ".....qppspq.....", "...qqqqqqqqqq..."],
    pal: { q: "#3B1C86", p: "#7C4DFF", s: "#FFC93C" } },
  eyes_shades: { slot: "eyes", name: "Cool Shades",  cost: 35,
    rows: { 1: "..kwkkkkkkwkkk..", 2: "..kkkkk..kkkkk.." },
    pal: { k: "#1C1B29", w: "#FFFFFF" } },
};
/* ---------------- BADGES ----------------
   Each badge is a pure test over the player's totals. They are checked in ONE place (an effect in App),
   so it doesn't matter whether a lesson, a purchase or a game caused the change. */
const BADGES = [
  { id: "first_leap",   icon: "🐸", name: "First Leap",    desc: "Finish your first lesson",         test: (c) => c.lessons >= 1 },
  { id: "on_a_roll",    icon: "🔥", name: "On a Roll",     desc: "Reach a 3-day streak",             test: (c) => c.streak >= 3 },
  { id: "perfect_pond", icon: "💎", name: "Perfect Pond",  desc: "Finish a lesson with no mistakes", test: (c) => c.stats.perfect >= 1 },
  { id: "combo_king",   icon: "⚡", name: "Combo King",    desc: "Get 6 answers right in a row",     test: (c) => c.stats.bestCombo >= 6 },
  { id: "gem_hoarder",  icon: "💰", name: "Gem Hoarder",   desc: "Hold 50 gems at once",             test: (c) => c.gems >= 50 },
  { id: "fashion_frog", icon: "🎩", name: "Fashion Frog",  desc: "Buy something from the wardrobe",  test: (c) => Object.keys(c.owned).length >= 1 },
  { id: "memory_master",icon: "🃏", name: "Memory Master", desc: "Get 3 stars in Memory Pond",       test: (c) => c.stats.memory3 >= 1 },
  { id: "polyglot",     icon: "🌍", name: "Polyglot",      desc: "Finish lessons in 2 languages",    test: (c) => c.langs >= 2 },
  { id: "level_5",      icon: "🏆", name: "Level 5",       desc: "Reach level 5",                    test: (c) => levelOf(c.xp) >= 5 },
];
function shuffle(arr) { // Fisher-Yates
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const COSMETIC_SLOTS = [["skin", "Colours"], ["hat", "Hats"], ["eyes", "Glasses"]];
const DEFAULT_LOOK = { skin: null, hat: null, eyes: null }; // null = classic green / nothing
const SkinCtx = React.createContext(DEFAULT_LOOK);

/* Compose the frog (plus hat, glasses and skin colours) into one sprite grid + palette. */
function composeFrog(mood, look) {
  const base = frogRows(mood).map((r) => [...r]);
  const hat = look.hat && COSMETICS[look.hat];
  const eyes = look.eyes && COSMETICS[look.eyes];
  const top = Array.from({ length: HAT_ROWS }, (_, i) => [...(hat ? hat.rows[i] : ".".repeat(16))]);
  if (eyes) for (const [y, row] of Object.entries(eyes.rows)) [...row].forEach((ch, x) => { if (ch !== ".") base[Number(y)][x] = ch; });
  const skin = look.skin && COSMETICS[look.skin];
  return {
    rows: [...top, ...base].map((r) => r.join("")),
    pal: { ...FROG_PAL, ...(skin ? skin.pal : {}), ...(hat ? hat.pal : {}), ...(eyes ? eyes.pal : {}) },
  };
}
const HEART = [".OO.OO.","OLRRRRO","ORRRRRO",".ORRRO.","..ORO..","...O..."];
const HEART_PAL = {O:"#7A1630",R:"#FF4B6E",L:"#FFB3C1"};
const HEART_OFF = {O:"#B7B3C9",R:"#E7E3F5",L:"#F4F2FA"};
const GEM = ["..OOO..",".OLLWO.","OLLBBBO",".OBBBO.","..OBO..","...O..."];
const GEM_PAL = {O:"#1B1550",L:"#9AA8FF",W:"#fff",B:"#4F3FF0"};
const FLAME = ["...O...","..OYO..",".OYYYO.","OYYRYYO","OYRRRYO",".OYRYO.","..OOO.."];
const FLAME_PAL = {O:"#8A3A00",Y:"#FFC93C",R:"#FF6B3D"};
function PixelSprite({ rows, pal, px = 4 }) {
  const rects = [];
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (pal[ch]) rects.push(<rect key={x + "-" + y} x={x} y={y} width="1.03" height="1.03" fill={pal[ch]} />); }));
  return <svg width={rows[0].length * px} height={rows.length * px} viewBox={`0 0 ${rows[0].length} ${rows.length}`} shapeRendering="crispEdges" style={{ display: "block" }} aria-hidden="true">{rects}</svg>;
}
function PixelFrog({ px = 6, mood = "idle", look: lookProp, still = false }) {
  const ctxLook = React.useContext(SkinCtx);
  const { rows, pal } = composeFrog(mood, lookProp || ctxLook);
  return (
    <div style={{ perspective: 300, width: 16 * px, height: 14 * px + 12, position: "relative", flexShrink: 0 }}>
      <div style={{ position: "absolute", bottom: 0, left: "12%", width: "76%", height: px * 1.2, borderRadius: "50%", background: "rgba(28,27,41,.25)", animation: still ? "none" : "shadowPulse 2s ease-in-out infinite" }} />
      <div style={{ marginTop: -HAT_ROWS * px, animation: still ? "none" : "frogBob 2s ease-in-out infinite", transformStyle: "preserve-3d", filter: `drop-shadow(0 4px 0 ${pal.O}) drop-shadow(0 9px 0 rgba(18,53,36,.35))` }}>
        <PixelSprite rows={rows} pal={pal} px={px} />
      </div>
    </div>
  );
}

/* Lesson progress as a pond: one lily pad per question, and the frog hops to the next pad
   after every correct answer. A flame trails him while the combo is on. */
function PondProgress({ solved, total, combo }) {
  const look = React.useContext(SkinCtx);
  const { rows, pal } = composeFrog("idle", look);
  const pads = Math.max(2, total + 1); // a start pad plus one per question
  const at = (i) => `${((i + 0.5) / pads) * 100}%`;
  const here = Math.min(solved, pads - 1);
  return (
    <div role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={solved} aria-label="Lesson progress"
      style={{ flex: 1, height: 64, position: "relative", background: "linear-gradient(#BFE6FF, #8FD0F7)", borderRadius: 14, border: "2px solid #6DB9E8" }}>
      {Array.from({ length: pads }, (_, i) => {
        const done = i < here, last = i === pads - 1;
        return (
          <div key={i} style={{ position: "absolute", left: at(i), top: 50, width: 30, height: 12, marginLeft: -15, borderRadius: "50%", background: last ? C.gold : done ? "#1FA863" : "#29CC7A", border: `2px solid ${last ? C.goldDark : "#1A8F57"}`, boxShadow: "0 2px 0 rgba(18,53,36,.3)", transition: "background 300ms" }}>
            {last && <Star size={12} color="#fff" fill="#fff" style={{ position: "absolute", left: 7, top: -15 }} />}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: at(here), bottom: 10, transform: "translateX(-50%)", transition: "left 380ms cubic-bezier(.3,.7,.4,1)" }}>
        <div key={solved} style={{ animation: solved ? "frogHop 380ms ease-out" : "none", position: "relative" }}>
          {combo >= 3 && <div style={{ position: "absolute", left: -20, top: 10, animation: "flicker 500ms steps(2) infinite" }}><PixelSprite rows={FLAME} pal={FLAME_PAL} px={3} /></div>}
          <div style={{ marginTop: -HAT_ROWS * 3 }}><PixelSprite rows={rows} pal={pal} px={3} /></div>
        </div>
      </div>
    </div>
  );
}
const bubbleStyle = { flex: 1, background: "#fff", border: "2px solid #DCD6F5", borderRadius: "14px 14px 14px 4px", padding: "10px 12px", fontWeight: 700, fontSize: 14, lineHeight: 1.4, boxShadow: "0 3px 0 #DCD6F5" };
function Block({ n, label, accent, tone, children }) {
  return (
    <div style={{ background: tone || "#fff", border: `2px solid ${accent ? C.brand : C.cardBorder}`, borderRadius: 14, padding: "12px 14px", marginBottom: 12, boxShadow: `0 4px 0 ${accent ? C.brandDark : "#E7E3F5"}` }}>
      <p style={{ margin: "0 0 8px", fontFamily: PX, fontSize: 9, lineHeight: 1.5, color: accent ? C.brand : C.inkSoft }}>{n ? n + " · " : ""}{label}</p>
      {children}
    </div>
  );
}
const STORIES = [
["CH.1 MARKET MORNING","Leap wakes up hungry and heads to the village market. A cat naps by the stall and a dog guards the water barrel.","Ribbit! Help me name what I see!"],
["CH.2 NEW NEIGHBORS","At the market Leap meets a woman, a man and a friend, and spots a little house to rest in.","Everyone speaks differently here. Teach me!"],
["CH.3 SAY HELLO","The sun rises. Leap wants to be polite: greetings, please and thank you.","Manners first, then snacks!"],
["CH.4 WHO AM I?","A traveler asks Leap who he is and how he feels. Time to talk about being and eating.","Let's introduce ourselves!"],
["CH.5 LUNCH TIME","The baker holds out an apple, some milk and fresh bread. A child asks for a drink.","I'm so hungry I could eat a fly!"],
["CH.6 MARKET MIX-UP","The stalls got shuffled! Leap needs everything he learned to sort them out.","Remember what we learned?"],
["CH.7 DAILY CHAT","Leap chats with the dog, the man and the neighbors about the day.","Chatty frog mode: on!"],
["CH.8 ROUND TWO","A street festival begins. Review time with water, friends and thanks.","Almost a pro frog now!"],
["CH.9 FINAL LEAP","The festival boss challenges Leap to one last quiz to win the golden lily pad.","This is it. Big leap time!"],
];
function SpeakButton({ text, code, size = 16 }) {
  if (!speechOk(code)) return null;
  return (
    <button
      type="button" aria-label={`Hear “${text}”`} title="Hear it"
      onClick={(e) => { e.stopPropagation(); speak(text, code); }}
      style={{ background: C.muted, border: "none", borderRadius: 10, width: size + 16, height: size + 16, display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 }}
    >
      <Volume2 size={size} color={C.brand} />
    </button>
  );
}
function StoryScreen({ chapter, text, leapLine, words, code, onStart, onBack }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "20px 22px 22px", gap: 6, overflowY: "auto", minHeight: 0 }}>
      <button onClick={onBack} style={{ alignSelf: "flex-start", background: "none", border: "none", cursor: "pointer", padding: 4 }} aria-label="Back"><X size={22} color={C.inkSoft} /></button>
      <span style={{ alignSelf: "flex-start", background: C.muted, color: C.brandDark, fontFamily: PX, fontSize: 9, padding: "8px 10px", borderRadius: 8, marginBottom: 10 }}>{chapter}</span>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10, marginBottom: 16 }}>
        <PixelFrog px={6} mood="happy" /><div style={bubbleStyle}>{leapLine}</div>
      </div>
      <Block label="THE STORY"><p style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>{text}</p></Block>
      <Block label="NEW WORDS IN THIS SCENE" accent>
        {words.map((w, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0", fontSize: 15, borderTop: i ? `1px solid ${C.muted}` : "none" }}>
            <SpeakButton text={w.to} code={code} size={14} />
            <b style={{ flex: 1 }}>{w.to}</b><span style={{ color: C.inkSoft }}>{w.from}</span>
          </div>
        ))}
      </Block>
      <div style={{ flex: 1 }} />
      <ChunkyButton onClick={onStart} bg={C.brand} bgDark={C.brandDark}>START SCENE</ChunkyButton>
    </div>
  );
}

/* ---------------------------------------------------------
   SMALL UI PRIMITIVES
--------------------------------------------------------- */
function ChunkyButton({ children, onClick, disabled, bg, bgDark, style, ...rest }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      style={{
        fontFamily: PX, fontSize: 12, letterSpacing: 0.5,
        color: disabled ? "#B7B3C9" : "#fff",
        background: disabled ? "#E7E3F5" : bg,
        borderBottom: disabled ? "4px solid #D6D1EE" : `4px solid ${bgDark}`,
        borderTop: "none", borderLeft: "none", borderRight: "none",
        borderRadius: 16, padding: "15px 20px", boxShadow: disabled ? "none" : "inset 0 3px 0 rgba(255,255,255,0.3)",
        cursor: disabled ? "not-allowed" : "pointer",
        transform: pressed && !disabled ? "translateY(3px)" : "translateY(0)",
        transition: "transform 90ms ease", width: "100%", ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
function HeartRow({ hearts }) {
  return (
    <div style={{ display: "flex", gap: 3 }}>
      {[0, 1, 2, 3, 4].map((i) => (
        <PixelSprite key={i} rows={HEART} pal={i < hearts ? HEART_PAL : HEART_OFF} px={3} />
      ))}
    </div>
  );
}
function StatPill({ icon, value }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
      {icon}
      {value !== null && <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 14 }}>{value}</span>}
    </div>
  );
}

/* ---------------------------------------------------------
   MAIN APP
--------------------------------------------------------- */
export default function App() {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  const [screen, setScreen] = useState("auth"); // auth | language | path | story | lesson | complete | hearts
  const [username, setUsername] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);

  const [xp, setXp] = useState(0);
  const [gems, setGems] = useState(0);
  const [streak, setStreak] = useState(0);
  const [language, setLanguage] = useState(null);
  const [courses, setCourses] = useState({}); // { es: { pointer, completed: [] } }
  const [daily, setDaily] = useState({ date: todayStr(), xp: 0 });
  const [muted, setMuted] = useState(false);
  const [freezes, setFreezes] = useState(0);     // streak freezes bought with gems
  const [owned, setOwned] = useState({});        // { hat_party: true, ... } wardrobe items bought with gems
  const [look, setLook] = useState(DEFAULT_LOOK); // what the frog is wearing: { skin, hat, eyes }
  const [badges, setBadges] = useState({});      // { first_leap: "2026-12-03", ... }
  const [stats, setStats] = useState({ lessons: 0, perfect: 0, bestCombo: 0, memory3: 0 }); // lifetime counters for badges
  const [memory, setMemory] = useState({ date: null, plays: 0 }); // Memory Pond gem rewards given today
  const [toasts, setToasts] = useState([]);      // badge pop-ups waiting to show (first one is on screen)
  const [showTrophies, setShowTrophies] = useState(false);
  const [game, setGame] = useState(null);        // Memory Pond cards for the current game
  const silentBadges = useRef(true);             // first badge check after loading a profile is silent
  const [lastStudy, setLastStudy] = useState(null); // last day a lesson was finished
  const [missed, setMissed] = useState({});      // { es: { "the cat": 2, ... } } words to review
  const [notice, setNotice] = useState("");      // one-line banner on the path screen
  const [showShop, setShowShop] = useState(false);
  const [booting, setBooting] = useState(true);  // restoring the last session
  const [, setVoiceTick] = useState(0);          // re-render when the browser finishes loading voices
  const [phone, setPhone] = useState(typeof window !== "undefined" && window.innerWidth <= 700); // phone-sized: fill the screen like a native app
  useEffect(() => {
    const onResize = () => setPhone(window.innerWidth <= 700);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const [activeIdx, setActiveIdx] = useState(null);
  const [practice, setPractice] = useState(null); // a generated "review mistakes" lesson, or null
  const [queue, setQueue] = useState([]);       // exercises still to do; missed ones get re-queued
  const [hearts, setHearts] = useState(5);
  const [exIdx, setExIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [typed, setTyped] = useState("");
  const [typeGrade, setTypeGrade] = useState(null); // "exact" | "close" | "wrong"
  const [buildAns, setBuildAns] = useState([]);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [sessionXp, setSessionXp] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0); // first-try only
  const [sessionTotal, setSessionTotal] = useState(0);
  const [solved, setSolved] = useState(0);      // exercises finished correctly; drives the progress bar so it never goes backwards
  const [combo, setCombo] = useState(0);        // first-try answers in a row
  const [pop, setPop] = useState(null);         // last reward popup { id, xp, combo }
  const [bestCombo, setBestCombo] = useState(0);
  const [reward, setReward] = useState(null);   // frozen result of the finished lesson, for the complete screen
  const heartsTimer = useRef(null);
  const heartsRef = useRef(5);                  // always-current hearts, safe to read from rapid-fire handlers

  const units = useMemo(() => (language ? buildUnitsForLanguage(language) : []), [language]);
  const allLessons = useMemo(() => (units.length ? flattenUnits(units) : []), [units]);
  const pointer = courses[language]?.pointer ?? 0;
  const completedSet = useMemo(() => new Set(courses[language]?.completed ?? []), [courses, language]);
  const pool = useMemo(() => (language ? buildPool(language) : []), [language]);

  const lesson = practice || (activeIdx !== null ? allLessons[activeIdx] : null);
  const exercise = queue[exIdx] || null;
  const dailyXp = daily.date === todayStr() ? daily.xp : 0;
  const missedList = useMemo(() => Object.keys(missed[language] || {}), [missed, language]);

  useEffect(() => () => clearTimeout(heartsTimer.current), []);

  /* ---- badges: the single place that checks and awards them ---- */
  useEffect(() => {
    if (!loaded) return;
    const done = Object.values(courses).map((c) => (c.completed || []).length);
    const ctx = { stats, streak, gems, xp, owned, lessons: Math.max(stats.lessons, done.reduce((a, b) => a + b, 0)), langs: done.filter((n) => n > 0).length };
    const fresh = BADGES.filter((b) => !badges[b.id] && b.test(ctx));
    if (!fresh.length) { silentBadges.current = false; return; }
    setBadges((prev) => { const n = { ...prev }; fresh.forEach((b) => { if (!n[b.id]) n[b.id] = todayStr(); }); return n; });
    if (silentBadges.current) { silentBadges.current = false; return; } // badges earned before this update: no pop-up storm
    setToasts((q) => [...q, ...fresh.map((b) => ({ id: b.id + Date.now(), badge: b }))]);
    beep("badge", muted); buzz([30, 50, 30], muted);
  }, [loaded, stats, streak, gems, xp, owned, courses, badges]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!toasts.length) return;
    const t = setTimeout(() => setToasts((q) => q.slice(1)), 3600);
    return () => clearTimeout(t);
  }, [toasts[0]?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Browsers load speech voices asynchronously; re-render once they arrive so audio features switch on.
  useEffect(() => {
    if (!canSpeak()) return;
    const bump = () => setVoiceTick((t) => t + 1);
    window.speechSynthesis.addEventListener?.("voiceschanged", bump);
    return () => window.speechSynthesis.removeEventListener?.("voiceschanged", bump);
  }, []);

  /* ---- auth + persistence ---- */
  function loadProfile(clean, data) {
    // Fields added in later versions get defaults so older saves keep loading.
    // Streak is re-checked on every launch: freezes cover missed days, otherwise it resets.
    const s = reconcileStreak({ streak: data.streak || 0, lastStudy: data.lastStudy ?? data.lastLogin ?? null, freezes: data.freezes || 0 });
    setUsername(clean);
    setXp(data.xp || 0);
    setGems(data.gems || 0);
    setStreak(s.streak);
    setLastStudy(s.lastStudy);
    setFreezes(s.freezes);
    setMissed(data.missed || {});
    // Wardrobe: keep only real items, and only equip what is actually owned (guards against edited/corrupt saves).
    const own = Object.fromEntries(Object.keys(data.owned || {}).filter((k) => COSMETICS[k]).map((k) => [k, true]));
    setOwned(own);
    const lk = data.look || {};
    setLook({ skin: own[lk.skin] && COSMETICS[lk.skin].slot === "skin" ? lk.skin : null, hat: own[lk.hat] && COSMETICS[lk.hat].slot === "hat" ? lk.hat : null, eyes: own[lk.eyes] && COSMETICS[lk.eyes].slot === "eyes" ? lk.eyes : null });
    setBadges(data.badges || {});
    setStats({ lessons: 0, perfect: 0, bestCombo: 0, memory3: 0, ...(data.stats || {}) });
    setMemory(data.memory || { date: null, plays: 0 });
    silentBadges.current = true; // badges earned before this update are granted quietly
    setLanguage(data.language || null);
    setCourses(data.courses || {});
    setDaily(data.daily || { date: todayStr(), xp: 0 });
    setMuted(!!data.muted);
    setNotice(s.usedFreezes ? `❄️ ${s.usedFreezes === 1 ? "A streak freeze" : s.usedFreezes + " streak freezes"} saved your ${s.streak}-day streak!` : (data.streak > 0 && s.streak === 0 ? "Your streak ended. Finish a lesson to start a new one!" : ""));
    setLoaded(true);
    setScreen(data.language ? "path" : "language");
  }

  // Stay signed in on this device, but only while the saved session is still valid.
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const sess = JSON.parse((await store.get("session:last")) || "null");
        if (sess && sess.user && sess.exp > Date.now()) {
          const raw = await store.get(`profile:${sess.user.toLowerCase()}`);
          const data = raw ? JSON.parse(raw) : null;
          if (alive && data) {
            await store.set("session:last", JSON.stringify({ user: sess.user, exp: Date.now() + SESSION_DAYS * 864e5 })); // sliding expiry
            loadProfile(sess.user, data);
          }
        } else if (sess) await store.set("session:last", "");
      } catch { /* fall through to the sign-in screen (also covers the old plain-text session format) */ }
      if (alive) setBooting(false);
    })();
    return () => { alive = false; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function handleAuth(mode, name, pass, remember) {
    const clean = name.trim();
    if (!clean) { setAuthError("Enter a username to continue."); return; }
    if (!pass) { setAuthError("Enter your password."); return; }
    if (!hasCrypto()) { setAuthError("Secure sign-in needs https or localhost. Open the app from a secure address."); return; }
    if (mode === "signup") {
      const problem = validateNewAccount(clean, pass);
      if (problem) { setAuthError(problem); return; }
    }
    setAuthBusy(true);
    setAuthError("");
    try {
      const key = clean.toLowerCase();
      const [stored, rawProfile, rawLock] = await Promise.all([store.get(`auth:${key}`), store.get(`profile:${key}`), store.get(`lock:${key}`)]);
      let data = null;
      try { data = rawProfile ? JSON.parse(rawProfile) : null; } catch { data = null; }
      let lock = { fails: 0, until: 0 };
      try { lock = rawLock ? { ...lock, ...JSON.parse(rawLock) } : lock; } catch { /* ignore */ }

      let credential = null;
      if (mode === "signup") {
        if (stored || data) { setAuthError("That username is taken. Try signing in instead."); return; }
        credential = await makeCredential(pass);
      } else {
        // Same wording whether the name or the password is wrong, so nobody can probe which names exist.
        if (!stored && !data) { setAuthError("Wrong username or password."); return; }
        if (lock.until > Date.now()) { setAuthError(lockMessage(lock.until - Date.now())); return; }
        if (stored) {
          const res = await checkCredential(clean, pass, stored);
          if (!res.ok) {
            const fails = lock.fails + 1;
            const delay = fails >= MAX_FREE_TRIES ? Math.min(900000, 30000 * 2 ** (fails - MAX_FREE_TRIES)) : 0;
            await store.set(`lock:${key}`, JSON.stringify({ fails, until: delay ? Date.now() + delay : 0 }));
            const left = MAX_FREE_TRIES - fails;
            setAuthError(delay ? lockMessage(delay) : `Wrong username or password. ${left} ${left === 1 ? "try" : "tries"} left before a short lockout.`);
            return;
          }
          if (res.upgrade) credential = await makeCredential(pass); // move old hashes to PBKDF2
        } else {
          credential = await makeCredential(pass); // very old profile that never had a password: it takes this one
        }
      }
      if (credential) await store.set(`auth:${key}`, credential);
      await store.set(`lock:${key}`, "");
      data = data || { xp: 0, gems: 0, streak: 0, lastStudy: null, freezes: 0, missed: {}, owned: {}, look: DEFAULT_LOOK, badges: {}, memory: { date: null, plays: 0 }, language: null, courses: {}, daily: { date: todayStr(), xp: 0 }, muted: false };
      await store.set(`profile:${key}`, JSON.stringify(data));
      await store.set("session:last", remember ? JSON.stringify({ user: clean, exp: Date.now() + SESSION_DAYS * 864e5 }) : "");
      loadProfile(clean, data);
    } finally {
      setAuthBusy(false);
    }
  }

  useEffect(() => {
    if (!loaded || !username) return;
    const payload = { xp, gems, streak, lastStudy, freezes, missed, owned, look, badges, stats, memory, language, courses, daily, muted };
    store.set(`profile:${username.toLowerCase()}`, JSON.stringify(payload));
  }, [xp, gems, streak, lastStudy, freezes, missed, owned, look, badges, stats, memory, language, courses, daily, muted, loaded, username]);

  function handleLogout() {
    clearTimeout(heartsTimer.current);
    store.set("session:last", "");
    setLoaded(false);
    setUsername(null);
    setScreen("auth");
    setXp(0); setGems(0); setStreak(0); setLanguage(null); setCourses({});
    setLastStudy(null); setFreezes(0); setMissed({}); setNotice(""); setShowShop(false);
    setOwned({}); setLook(DEFAULT_LOOK); setBadges({}); setStats({ lessons: 0, perfect: 0, bestCombo: 0, memory3: 0 });
    setMemory({ date: null, plays: 0 }); setToasts([]); setShowTrophies(false); setGame(null);
    setDaily({ date: todayStr(), xp: 0 }); setMuted(false);
    setActiveIdx(null); setPractice(null); setQueue([]);
  }

  function buyItem(id) {
    const it = COSMETICS[id];
    if (!it || owned[id] || gems < it.cost) return;
    setGems((g) => g - it.cost);
    setOwned((o) => ({ ...o, [id]: true }));
    setLook((l) => ({ ...l, [it.slot]: id })); // wear it right away
    beep("buy", muted); buzz([20, 30, 20], muted);
  }
  // Wear an owned item; tapping the one already worn takes it off (skins go back to classic green).
  function wearItem(id) {
    const it = COSMETICS[id];
    if (!it || !owned[id]) return;
    setLook((l) => ({ ...l, [it.slot]: l[it.slot] === id ? null : id }));
    beep("good", muted);
  }
  function buyFreeze() {
    if (gems < FREEZE_COST || freezes >= MAX_FREEZES) return;
    setGems((g) => g - FREEZE_COST);
    setFreezes((f) => f + 1);
    beep("good", muted);
  }

  function chooseLanguage(code) {
    setLanguage(code);
    setCourses((prev) => (prev[code] ? prev : { ...prev, [code]: { pointer: 0, completed: [] } }));
    setScreen("path");
  }

  function addXp(n) {
    setXp((x) => x + n);
    setDaily((d) => (d.date === todayStr() ? { ...d, xp: d.xp + n } : { date: todayStr(), xp: n }));
  }
  function loseHeart() {
    const n = Math.max(0, heartsRef.current - 1);
    heartsRef.current = n;
    setHearts(n);
    return n;
  }
  const wordKey = (ex) => (ex.type === "select" || ex.type === "type" ? ex.prompt : ex.type === "listen" ? ex.answer : null);

  /* ---- lesson flow ---- */
  function startQueue(lsn) {
    // Drop listening questions where this device has no voice for the language.
    const list = lsn.exercises.filter((e) => e.type !== "listen" || speechOk(language));
    setQueue(list.map((e) => ({ ...e, retry: false })));
    setSessionTotal(list.length);
    heartsRef.current = 5;
    setHearts(5); setExIdx(0); setSelected(null); setBuildAns([]); setTyped(""); setTypeGrade(null);
    setChecked(false); setSessionXp(0); setSessionCorrect(0); setSolved(0); setCombo(0); setBestCombo(0);
  }
  function openLesson(idx) {
    clearTimeout(heartsTimer.current);
    setNotice("");
    setPractice(null);
    setActiveIdx(idx);
    startQueue(allLessons[idx]);
    setScreen("story");
  }
  /* A custom lesson built from the words this learner has missed the most. */
  function startPractice() {
    const words = Object.entries(missed[language] || {}).sort((a, b) => b[1] - a[1]).map(([w]) => w);
    const picks = words.map((w) => pool.findIndex((p) => p.from === w)).filter((i) => i >= 0).slice(0, 6);
    if (!picks.length) return;
    const lsn = {
      id: "practice", title: "Review mistakes",
      exercises: [...picks.map((i) => makeSelect(pool, i)), ...picks.slice(0, 3).map((i) => makeType(pool, i))],
    };
    clearTimeout(heartsTimer.current);
    setNotice("");
    setPractice(lsn);
    setActiveIdx(null);
    startQueue(lsn);
    setScreen("lesson");
  }
  /* ---- Memory Pond: only words from lessons already finished, so it reinforces what you learned ---- */
  function unlockedWordIdxs() {
    const set = new Set();
    (courses[language]?.completed ?? []).forEach((li) => (LESSON_DEFS[li]?.[1] || []).forEach((i) => set.add(i)));
    return [...set];
  }
  function startMemory() {
    const idxs = unlockedWordIdxs();
    if (idxs.length < 4 || !pool.length) return;
    const picks = shuffle(idxs).slice(0, 6);
    const cards = shuffle(picks.flatMap((i) => [{ pair: i, text: pool[i].from, side: "from" }, { pair: i, text: pool[i].to, side: "to" }])).map((c, id) => ({ ...c, id }));
    setGame({ cards, pairs: picks.length, key: Date.now() });
    setPractice(null);
    setScreen("memory");
  }
  // Gems only for the first 2 games each day (2/4/6 for 1/2/3 stars), so it can't be farmed.
  const memoryPlaysToday = memory.date === todayStr() ? memory.plays : 0;
  const memoryGems = (stars) => (memoryPlaysToday < 2 ? stars * 2 : 0);
  function finishMemory(stars, gemGain) {
    setMemory({ date: todayStr(), plays: memoryPlaysToday + 1 });
    if (gemGain) setGems((g) => g + gemGain);
    if (stars === 3) setStats((s) => ({ ...s, memory3: s.memory3 + 1 }));
  }

  function goPath() { clearTimeout(heartsTimer.current); setPractice(null); setScreen("path"); }
  const exitLesson = goPath;

  // Android Back button (sent by main.jsx as a cancelable "ll-back" event): step back one screen.
  const backRef = useRef(() => false);
  backRef.current = () => {
    if (showShop) { setShowShop(false); return true; }
    if (showTrophies) { setShowTrophies(false); return true; }
    if (screen === "lesson" || screen === "story" || screen === "hearts" || screen === "complete" || screen === "memory") { goPath(); return true; }
    if (screen === "language" && language) { setScreen("path"); return true; }
    return false; // on the path or sign-in screen: let the app minimise
  };
  useEffect(() => {
    const onBack = (e) => { if (backRef.current()) e.preventDefault(); };
    window.addEventListener("ll-back", onBack);
    return () => window.removeEventListener("ll-back", onBack);
  }, []);
  function resetExerciseUI() { setSelected(null); setBuildAns([]); setTyped(""); setTypeGrade(null); setChecked(false); }

  function recordAnswer(correct, grade) {
    setIsCorrect(correct);
    setChecked(true);
    setTypeGrade(grade || null);
    const key = wordKey(exercise);
    if (correct) {
      const nextCombo = exercise.retry ? 0 : combo + 1;
      beep(nextCombo >= 3 ? "combo" : "good", muted);
      buzz(nextCombo >= 3 ? [25, 40, 25] : 20, muted);
      setPop({ id: Date.now(), xp: exercise.retry ? 0 : 10 + comboBonus(nextCombo), combo: nextCombo });
      setSolved((n) => n + 1);
      if (!exercise.retry) {
        setCombo(nextCombo);
        setBestCombo((b) => Math.max(b, nextCombo));
        setSessionXp((x) => x + 10 + comboBonus(nextCombo));
        setSessionCorrect((c) => c + 1);
        // Nailing a word in review practice clears it from the mistakes list.
        if (practice && key) setMissed((m) => { const cur = { ...(m[language] || {}) }; delete cur[key]; return { ...m, [language]: cur }; });
      }
    } else {
      beep("bad", muted);
      buzz(90, muted);
      loseHeart();
      setCombo(0);
      if (key) setMissed((m) => ({ ...m, [language]: { ...(m[language] || {}), [key]: ((m[language] || {})[key] || 0) + 1 } }));
      setQueue((q) => [...q, { ...exercise, retry: true }]); // see it again at the end
    }
  }

  function handleCheck() {
    if (exercise.type === "type") {
      const grade = gradeTyped(typed, exercise.answer);
      recordAnswer(grade !== "wrong", grade);
      return;
    }
    const correct = exercise.type === "build"
      ? buildAns.join(" ") === exercise.target.join(" ")
      : selected === exercise.answer;
    recordAnswer(correct);
  }

  // Match exercise: a wrong pair costs a heart; finishing clean counts as first-try correct.
  function handleMatchWrong() {
    beep("bad", muted);
    setCombo(0);
    // Read hearts from the ref, not the render closure, so rapid wrong taps can't read a stale count.
    if (loseHeart() === 0) {
      clearTimeout(heartsTimer.current);
      heartsTimer.current = setTimeout(() => setScreen("hearts"), 700);
    }
  }
  function handleMatchDone(mistakes) {
    setIsCorrect(true);
    setChecked(true);
    setSolved((n) => n + 1);
    const clean = mistakes === 0 && !exercise.retry;
    const nextCombo = clean ? combo + 1 : 0;
    beep(nextCombo >= 3 ? "combo" : "good", muted);
    buzz(nextCombo >= 3 ? [25, 40, 25] : 20, muted);
    setPop({ id: Date.now(), xp: clean ? 10 + comboBonus(nextCombo) : 0, combo: nextCombo });
    if (clean) {
      setCombo(nextCombo);
      setBestCombo((b) => Math.max(b, nextCombo));
      setSessionXp((x) => x + 10 + comboBonus(nextCombo));
      setSessionCorrect((c) => c + 1);
    }
  }

  function handleContinue() {
    if (heartsRef.current <= 0 && !isCorrect) { setScreen("hearts"); return; }
    if (exIdx + 1 >= queue.length) {
      const isPractice = !!practice;
      if (!isPractice) {
        setCourses((prev) => {
          const cur = prev[language] || { pointer: 0, completed: [] };
          const newCompleted = Array.from(new Set([...cur.completed, activeIdx]));
          const newPointer = activeIdx === cur.pointer ? cur.pointer + 1 : cur.pointer;
          return { ...prev, [language]: { pointer: newPointer, completed: newCompleted } };
        });
      }
      const perfect = sessionCorrect === sessionTotal;
      const xpGain = sessionXp + (isPractice ? 10 : 20) + (perfect ? 10 : 0);
      const goalBonus = dailyXp < DAILY_GOAL && dailyXp + xpGain >= DAILY_GOAL ? 5 : 0; // first time hitting today's goal
      const gemGain = (isPractice ? 3 : 5) + (perfect ? 2 : 0) + goalBonus;
      // Studying (not just opening the app) is what grows the streak.
      const st = streakAfterStudy(streak, lastStudy);
      const tips = TIPS[language] || [];
      if (!isPractice) setStats((s) => ({ ...s, lessons: s.lessons + 1, perfect: s.perfect + (perfect ? 1 : 0), bestCombo: Math.max(s.bestCombo, bestCombo) }));
      setStreak(st.streak);
      setLastStudy(st.lastStudy);
      addXp(xpGain);
      setGems((g) => g + gemGain);
      setReward({
        xp: xpGain, gems: gemGain, perfect, correct: sessionCorrect, total: sessionTotal, streak: st.streak,
        streakGrew: lastStudy !== todayStr(), goalBonus, bestCombo, isPractice,
        tip: tips.length ? tips[(isPractice ? Math.floor(Math.random() * tips.length) : activeIdx) % tips.length] : "",
      });
      beep("done", muted);
      setScreen("complete");
    } else {
      setExIdx((i) => i + 1);
      resetExerciseUI();
    }
  }

  function refillAndRestart() {
    startQueue(lesson);
    setScreen("lesson");
  }

  function toggleBuildWord(word, fromBank, i) {
    if (checked) return;
    if (fromBank) setBuildAns((a) => [...a, word]);
    else setBuildAns((a) => a.filter((_, idx) => idx !== i));
  }
  const bankRemaining = useMemo(() => {
    if (!exercise || exercise.type !== "build") return [];
    const used = [...buildAns];
    return exercise.bank.filter((w) => {
      const pos = used.indexOf(w);
      if (pos === -1) return true;
      used.splice(pos, 1);
      return false;
    });
  }, [exercise, buildAns]);

  return (
    <div style={{
      minHeight: "100vh", background: "radial-gradient(#D6CFF5 1.5px, transparent 1.5px) 0 0/18px 18px, linear-gradient(#EAF4FF, #F6F0FF 60%, #FFFCF5)",
      display: "flex", justifyContent: "center", alignItems: "flex-start", padding: phone ? 0 : "12px",
      fontFamily: "'Nunito', sans-serif", color: C.ink,
    }}>
      <style>{`
        @keyframes pulseRing { 0%{box-shadow:0 0 0 0 rgba(79,63,240,0.45);} 70%{box-shadow:0 0 0 16px rgba(79,63,240,0);} 100%{box-shadow:0 0 0 0 rgba(79,63,240,0);} }
        @keyframes popIn { from{transform:scale(0.6);opacity:0;} to{transform:scale(1);opacity:1;} }
        @keyframes shakeX { 0%,100%{transform:translateX(0);} 25%{transform:translateX(-6px);} 75%{transform:translateX(6px);} }
        @keyframes confettiFall { from{transform:translateY(-20px) rotate(0deg);opacity:1;} to{transform:translateY(340px) rotate(340deg);opacity:0;} }
        @keyframes floatStar { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-6px);} }
        @keyframes frogBob{0%,100%{transform:translateY(0) rotateY(-16deg);}50%{transform:translateY(-8px) rotateY(16deg);}}
        @keyframes shadowPulse{0%,100%{transform:scale(1);opacity:.9;}50%{transform:scale(.8);opacity:.5;}}
        @keyframes shake { 0%,100%{transform:translateX(0);} 25%{transform:translateX(-5px);} 75%{transform:translateX(5px);} }
        @keyframes frogHop { 0%{transform:translateY(0) scale(1,1);} 30%{transform:translateY(-18px) scale(.92,1.1);} 70%{transform:translateY(-6px);} 100%{transform:translateY(0) scale(1.08,.92);} }
        @keyframes flicker { 0%{transform:translateY(0);} 100%{transform:translateY(-3px) scale(1.1);} }
        @keyframes floatUp { 0%{transform:translate(-50%,6px) scale(.6);opacity:0;} 20%{transform:translate(-50%,-10px) scale(1.15);opacity:1;} 100%{transform:translate(-50%,-46px) scale(1);opacity:0;} }
        @keyframes burst { 0%{transform:translate(0,0) scale(1);opacity:1;} 100%{transform:translate(var(--dx),var(--dy)) scale(.2) rotate(200deg);opacity:0;} }
        @keyframes toastIn { 0%{transform:translate(-50%,-90px);opacity:0;} 12%{transform:translate(-50%,0);opacity:1;} 88%{transform:translate(-50%,0);opacity:1;} 100%{transform:translate(-50%,-90px);opacity:0;} }
        @keyframes cardPop { 0%{transform:scale(1);} 50%{transform:scale(1.12);} 100%{transform:scale(1);} }
        @keyframes sheetUp { from{transform:translateY(40px);opacity:0;} to{transform:translateY(0);opacity:1;} }
        @keyframes wiggle { 0%,100%{transform:rotate(0);} 25%{transform:rotate(-8deg);} 75%{transform:rotate(8deg);} }
        button { font-family: inherit; }
        .node-btn:active { transform: translateY(2px); }
        .flag-btn:hover { transform: translateY(-3px); }
        button:focus-visible, input:focus-visible { outline: 3px solid ${C.brand}; outline-offset: 2px; }
        .match-bad { animation: shake 300ms ease; }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }
        }
      `}</style>

      <div style={{
        width: "100%", maxWidth: phone ? "none" : 420, background: C.paper, borderRadius: phone ? 0 : 28,
        border: phone ? "none" : `4px solid ${C.ink}`, boxShadow: phone ? "none" : `0 10px 0 ${C.ink}, 0 30px 50px rgba(28,27,41,0.25)`,
        overflow: "hidden", height: phone ? "100vh" : "min(800px, calc(100vh - 36px))", minHeight: 480, display: "flex", flexDirection: "column", position: "relative",
      }}>
        <SkinCtx.Provider value={look}>
        {toasts.length > 0 && <BadgeToast key={toasts[0].id} badge={toasts[0].badge} />}
        {booting && (
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}><PixelFrog px={7} mood="happy" /></div>
        )}
        {!booting && screen === "auth" && <AuthScreen onSubmit={handleAuth} error={authError} busy={authBusy} />}
        {screen === "language" && (
          <LanguageScreen current={language} onChoose={chooseLanguage} onLogout={handleLogout} username={username} />
        )}
        {screen === "path" && (
          <PathScreen
            username={username} xp={xp} gems={gems} streak={streak} dailyXp={dailyXp}
            freezes={freezes} notice={notice} onDismissNotice={() => setNotice("")}
            missedCount={missedList.length} onPractice={startPractice} onShop={() => setShowShop(true)}
            memoryReady={unlockedWordIdxs().length >= 4} onMemory={startMemory} badgeCount={Object.keys(badges).length} onTrophies={() => setShowTrophies(true)}
            muted={muted} onToggleMute={() => setMuted((m) => !m)}
            units={units} completed={completedSet} pointer={pointer}
            flag={COURSES[language]?.flag} langName={COURSES[language]?.name}
            onOpen={openLesson}
            onSwitchLanguage={() => setScreen("language")}
            onLogout={handleLogout}
          />
        )}
        {screen === "path" && showShop && (
          <ShopSheet gems={gems} freezes={freezes} owned={owned} look={look} onBuy={buyFreeze} onBuyItem={buyItem} onWear={wearItem}
            onClassic={() => setLook((l) => ({ ...l, skin: null }))} onClose={() => setShowShop(false)} />
        )}
        {screen === "path" && showTrophies && <TrophySheet badges={badges} onClose={() => setShowTrophies(false)} />}
        {screen === "story" && lesson && (
          <StoryScreen
            chapter={STORIES[activeIdx]?.[0]} text={STORIES[activeIdx]?.[1]} leapLine={STORIES[activeIdx]?.[2]}
            words={lesson.exercises.filter((e) => e.type === "select").map((e) => ({ from: e.prompt, to: e.answer }))}
            code={language}
            onStart={() => setScreen("lesson")} onBack={goPath}
          />
        )}
        {screen === "lesson" && lesson && exercise && (
          <LessonScreen
            story={practice ? "Let's fix the words that tripped us up!" : STORIES[activeIdx]?.[2]} pool={pool} langName={COURSES[language]?.name} code={language}
            total={sessionTotal} solved={solved} combo={combo} pop={pop} exercise={exercise} exIdx={exIdx} hearts={hearts}
            selected={selected} setSelected={setSelected} typed={typed} setTyped={setTyped} typeGrade={typeGrade}
            buildAns={buildAns} bankRemaining={bankRemaining} toggleBuildWord={toggleBuildWord}
            checked={checked} isCorrect={isCorrect}
            onCheck={handleCheck} onContinue={handleContinue}
            onMatchWrong={handleMatchWrong} onMatchDone={handleMatchDone}
            onExit={exitLesson}
          />
        )}
        {screen === "complete" && reward && (
          <CompleteScreen reward={reward} dailyXp={dailyXp} onContinue={goPath} />
        )}
        {screen === "hearts" && <HeartsScreen onRefill={refillAndRestart} onExit={goPath} />}
        {screen === "memory" && game && (
          <MemoryGame key={game.key} cards={game.cards} pairs={game.pairs} code={language} muted={muted}
            gemsFor={memoryGems} onFinish={finishMemory} onAgain={startMemory} onExit={goPath} />
        )}
        </SkinCtx.Provider>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   AUTH SCREEN (sign in / sign up)
--------------------------------------------------------- */
function AuthScreen({ onSubmit, error, busy }) {
  const [mode, setMode] = useState("signin");
  const [name, setName] = useState("");
  const [pass, setPass] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const strength = passwordStrength(pass);
  const strengthLabel = ["Too weak", "Weak", "Okay", "Good", "Strong"][strength];
  const strengthColor = [C.error, C.error, C.gold, C.success, C.successDark][strength];

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); if (!busy) onSubmit(mode, name, pass, remember); }}
      style={{ flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column", justifyContent: "safe center", padding: 34 }}
    >
      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}><PixelFrog px={7} mood="happy" /></div>
        <div style={{ fontFamily: PX, fontSize: 18, color: C.brand }}>Pondtalk</div>
        <div style={{ color: C.inkSoft, fontSize: 13.5, marginTop: 4 }}>Learn a language, one leap at a time</div>
      </div>

      <div style={{ display: "flex", background: C.muted, borderRadius: 14, padding: 4, marginBottom: 22 }}>
        {["signin", "signup"].map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            style={{
              flex: 1, padding: "9px 0", borderRadius: 10, border: "none", cursor: "pointer",
              fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 13.5,
              background: mode === m ? "#fff" : "transparent",
              color: mode === m ? C.brand : C.inkSoft,
              boxShadow: mode === m ? "0 2px 6px rgba(79,63,240,0.15)" : "none",
            }}
          >
            {m === "signin" ? "Sign In" : "Create Account"}
          </button>
        ))}
      </div>

      <label htmlFor="ll-user" style={{ fontSize: 12.5, fontWeight: 700, color: C.inkSoft, marginBottom: 6 }}>USERNAME</label>
      <div style={{ display: "flex", alignItems: "center", gap: 10, border: `1.5px solid ${C.cardBorder}`, borderRadius: 12, padding: "12px 14px", marginBottom: 16 }}>
        <User size={17} color={C.inkSoft} />
        <input
          id="ll-user" autoComplete="username" autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. maria_learns"
          style={{ border: "none", outline: "none", fontSize: 14.5, flex: 1, fontFamily: "'Nunito', sans-serif", background: "transparent" }}
        />
      </div>

      <label htmlFor="ll-pass" style={{ fontSize: 12.5, fontWeight: 700, color: C.inkSoft, marginBottom: 6 }}>PASSWORD</label>
      <div style={{ display: "flex", alignItems: "center", gap: 10, border: `1.5px solid ${C.cardBorder}`, borderRadius: 12, padding: "12px 14px", marginBottom: 10 }}>
        <KeyRound size={17} color={C.inkSoft} />
        <input
          id="ll-pass" type={show ? "text" : "password"} autoComplete={mode === "signin" ? "current-password" : "new-password"}
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="••••••••"
          style={{ border: "none", outline: "none", fontSize: 14.5, flex: 1, minWidth: 0, fontFamily: "'Nunito', sans-serif", background: "transparent" }}
        />
        <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} style={{ background: "none", border: "none", cursor: "pointer", padding: 2, display: "flex" }}>
          {show ? <EyeOff size={18} color={C.inkSoft} /> : <Eye size={18} color={C.inkSoft} />}
        </button>
      </div>

      {mode === "signup" && (
        <div style={{ marginBottom: 10 }}>
          <div style={{ display: "flex", gap: 4 }} role="img" aria-label={`Password strength: ${strengthLabel}`}>
            {[1, 2, 3, 4].map((i) => <div key={i} style={{ flex: 1, height: 5, borderRadius: 3, background: pass && i <= strength ? strengthColor : C.muted, transition: "background 200ms" }} />)}
          </div>
          <div style={{ fontSize: 11.5, color: C.inkSoft, marginTop: 5, fontWeight: 600 }}>
            {pass ? strengthLabel + " · " : ""}8+ characters with letters and numbers. Not your username.
          </div>
        </div>
      )}

      <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: C.inkSoft, fontWeight: 700, cursor: "pointer", marginBottom: 6 }}>
        <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} style={{ width: 16, height: 16, accentColor: C.brand }} />
        Keep me signed in on this device for 14 days
      </label>

      {error && <div role="alert" style={{ color: C.errorDark, fontSize: 13, margin: "6px 0 10px", fontWeight: 600 }}>{error}</div>}

      <div style={{ marginTop: 12 }}>
        <ChunkyButton type="submit" disabled={busy} bg={C.brand} bgDark={C.brandDark}>
          {busy ? "LOADING..." : mode === "signin" ? "SIGN IN" : "CREATE ACCOUNT"}
        </ChunkyButton>
      </div>
      <div style={{ textAlign: "center", color: C.inkSoft, fontSize: 12, marginTop: 16, lineHeight: 1.5 }}>
        Your XP, gems, streak and lesson progress save automatically to this account on this device.
      </div>
    </form>
  );
}

/* ---------------------------------------------------------
   LANGUAGE / FLAG PICKER
--------------------------------------------------------- */
function LanguageScreen({ current, onChoose, onLogout, username }) {
  const entries = Object.entries(COURSES);
  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", padding: "30px 26px", overflowY: "auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 26 }}>
        <div>
          <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 21 }}>Choose a language</div>
          <div style={{ color: C.inkSoft, fontSize: 13.5, marginTop: 3 }}>Tap a flag to start learning, {username}</div>
        </div>
        <button onClick={onLogout} style={{ background: "none", border: "none", cursor: "pointer", padding: 6 }} title="Log out">
          <LogOut size={19} color={C.inkSoft} />
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {entries.map(([code, l], i) => {
          const isLastOdd = i === entries.length - 1 && entries.length % 2 === 1;
          return (
            <button
              key={code}
              className="flag-btn"
              onClick={() => onChoose(code)}
              style={{
                gridColumn: isLastOdd ? "1 / -1" : "auto",
                background: current === code ? C.muted : "#fff",
                border: `2px solid ${current === code ? C.brand : C.cardBorder}`,
                borderRadius: 18, padding: "22px 10px", cursor: "pointer",
                display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                transition: "transform 150ms ease",
              }}
            >
              <span style={{ fontSize: 40, lineHeight: 1 }}>{l.flag}</span>
              <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 14.5 }}>{l.name}</span>
              {l.subtitle && <span style={{ fontSize: 10.5, color: C.inkSoft, fontWeight: 600 }}>{l.subtitle}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   PATH SCREEN
--------------------------------------------------------- */
function PathScreen({ username, xp, gems, streak, dailyXp, freezes, notice, onDismissNotice, missedCount, onPractice, onShop, memoryReady, onMemory, badgeCount, onTrophies, muted, onToggleMute, units, completed, pointer, flag, langName, onOpen, onSwitchLanguage, onLogout }) {
  const allLessons = useMemo(() => flattenUnits(units), [units]);
  const goalPct = Math.min(100, (dailyXp / DAILY_GOAL) * 100);
  const goalMet = dailyXp >= DAILY_GOAL;
  const iconBtn = { background: "none", border: "none", cursor: "pointer", padding: 2, display: "flex" };
  return (
    <>
      <div style={{ padding: "18px 20px 12px", borderBottom: `1px solid ${C.cardBorder}` }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={onSwitchLanguage} className="flag-btn" aria-label={`Switch language (currently ${langName})`} style={{ background: C.muted, border: "none", borderRadius: 12, padding: "6px 10px", display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
            <span style={{ fontSize: 20 }}>{flag}</span>
            <span style={{ fontSize: 11.5, fontWeight: 700, color: C.inkSoft }}>{langName}</span>
          </button>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span title="Streak" aria-label={`${streak} day streak${freezes ? `, ${freezes} freeze${freezes > 1 ? "s" : ""} ready` : ""}`} style={{ display: "flex", alignItems: "center", gap: 3 }}>
              <StatPill icon={<PixelSprite rows={FLAME} pal={FLAME_PAL} px={3} />} value={streak} />
              {freezes > 0 && <span style={{ display: "flex", alignItems: "center", color: "#3AA7E8", fontSize: 11, fontWeight: 800 }}><Snowflake size={12} />{freezes}</span>}
            </span>
            <button onClick={onShop} style={{ ...iconBtn, alignItems: "center", gap: 5 }} title="Shop" aria-label={`${gems} gems. Open shop`}>
              <PixelSprite rows={GEM} pal={GEM_PAL} px={3} />
              <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 14, color: C.ink }}>{gems}</span>
              <ShoppingBag size={15} color={C.inkSoft} />
            </button>
            <button onClick={onToggleMute} style={iconBtn} aria-label={muted ? "Turn sound on" : "Turn sound off"} title={muted ? "Sound off" : "Sound on"}>
              {muted ? <VolumeX size={17} color={C.inkSoft} /> : <Volume2 size={17} color={C.inkSoft} />}
            </button>
            <button onClick={onLogout} style={iconBtn} title="Log out" aria-label="Log out">
              <LogOut size={17} color={C.inkSoft} />
            </button>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12 }}>
          <span title={`${xpInLevel(xp)}/${XP_PER_LEVEL} XP to level ${levelOf(xp) + 1}`} style={{ background: C.brand, color: "#fff", fontFamily: PX, fontSize: 8, padding: "6px 7px", borderRadius: 6, whiteSpace: "nowrap" }}>LV {levelOf(xp)}</span>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>{goalMet ? <Check size={12} color={C.successDark} strokeWidth={3} /> : <Target size={12} />} Daily goal</span>
              <span>{Math.min(dailyXp, DAILY_GOAL)}/{DAILY_GOAL} XP</span>
            </div>
            <div style={{ height: 8, background: C.muted, borderRadius: 6, overflow: "hidden" }} role="progressbar" aria-valuemin={0} aria-valuemax={DAILY_GOAL} aria-valuenow={Math.min(dailyXp, DAILY_GOAL)} aria-label="Daily XP goal">
              <div style={{ height: "100%", width: `${goalPct}%`, background: goalMet ? C.success : C.gold, borderRadius: 6, transition: "width 400ms ease" }} />
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
          <div style={{ flex: 1, height: 5, background: C.muted, borderRadius: 4, overflow: "hidden" }} role="progressbar" aria-valuemin={0} aria-valuemax={XP_PER_LEVEL} aria-valuenow={xpInLevel(xp)} aria-label="Progress to next level">
            <div style={{ height: "100%", width: `${(xpInLevel(xp) / XP_PER_LEVEL) * 100}%`, background: C.brand, transition: "width 400ms ease" }} />
          </div>
          <span style={{ fontSize: 11, color: C.inkSoft, fontWeight: 600, whiteSpace: "nowrap" }}>{xp} XP · {username}</span>
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "20px 20px 100px", position: "relative" }}>
        {notice && (
          <div role="status" style={{ display: "flex", alignItems: "center", gap: 8, background: "#E8F5FF", border: "2px solid #B9E0FA", borderRadius: 12, padding: "10px 12px", marginBottom: 14, fontSize: 13, fontWeight: 700, color: "#1F6FA8" }}>
            <span style={{ flex: 1 }}>{notice}</span>
            <button onClick={onDismissNotice} aria-label="Dismiss" style={{ background: "none", border: "none", cursor: "pointer", padding: 2, display: "flex" }}><X size={16} color="#1F6FA8" /></button>
          </div>
        )}
        <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
          <button onClick={onMemory} disabled={!memoryReady} className="flag-btn" aria-label={memoryReady ? "Play Memory Pond" : "Memory Pond unlocks after your first lesson"}
            style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: memoryReady ? "#EAF4FF" : C.muted, border: `2px solid ${memoryReady ? "#6DB9E8" : C.cardBorder}`, borderRadius: 14, padding: "10px 12px", cursor: memoryReady ? "pointer" : "not-allowed", textAlign: "left", opacity: memoryReady ? 1 : 0.7 }}>
            <span style={{ fontSize: 24 }}>{memoryReady ? "🃏" : "🔒"}</span>
            <span>
              <span style={{ display: "block", fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 14, color: "#1F6FA8" }}>Memory Pond</span>
              <span style={{ fontSize: 11, color: C.inkSoft, fontWeight: 600 }}>{memoryReady ? "Flip & match · win gems" : "Finish lesson 1"}</span>
            </span>
          </button>
          <button onClick={onTrophies} className="flag-btn" aria-label={`Trophies, ${badgeCount} earned`}
            style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: "#FFF8E1", border: `2px solid ${C.gold}`, borderRadius: 14, padding: "10px 12px", cursor: "pointer", textAlign: "left" }}>
            <span style={{ fontSize: 24 }}>🏅</span>
            <span>
              <span style={{ display: "block", fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 14, color: "#8A6100" }}>Trophies</span>
              <span style={{ fontSize: 11, color: C.inkSoft, fontWeight: 600 }}>{badgeCount}/{BADGES.length} earned</span>
            </span>
          </button>
        </div>
        {missedCount > 0 && (
          <button onClick={onPractice} className="flag-btn" style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, background: "#FFF1F4", border: `2px solid ${C.error}`, borderRadius: 14, padding: "10px 14px", marginBottom: 18, cursor: "pointer", textAlign: "left" }}>
            <Dumbbell size={22} color={C.errorDark} />
            <span style={{ flex: 1 }}>
              <span style={{ display: "block", fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 14.5, color: C.errorDark }}>Practice your mistakes</span>
              <span style={{ fontSize: 12, color: C.inkSoft, fontWeight: 600 }}>{missedCount} word{missedCount > 1 ? "s" : ""} to review · earn gems</span>
            </span>
            <span style={{ fontFamily: PX, fontSize: 9, color: C.errorDark }}>GO</span>
          </button>
        )}
        <div style={{ height: 14 }} />
        {units.map((unit, ui) => (
          <div key={ui} style={{ marginBottom: 20 }}>
            <div style={{
              background: unit.accent, color: "#fff", borderRadius: 16, padding: "12px 16px", marginBottom: 30,
              fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 14.5, display: "flex", alignItems: "center", gap: 8,
            }}>
              <BookOpen size={16} /> Unit {ui + 1}: {unit.title}
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
              {unit.lessons.map((lsn, li) => {
                const flatIdx = allLessons.findIndex((l) => l.id === lsn.id);
                const isDone = completed.has(flatIdx);
                const isCurrent = flatIdx === pointer;
                const isLocked = flatIdx > pointer;
                const isLast = li === unit.lessons.length - 1;
                const offset = OFFSETS[flatIdx % OFFSETS.length];
                const base = isDone ? C.success : isLocked ? "#E7E3F5" : unit.accent;
                const baseDark = isDone ? C.successDark : isLocked ? "#D6D1EE" : unit.accentDark;
                return (
                  <div key={lsn.id} style={{ position: "relative", transform: `translateX(${offset}px)` }}>
                    {isCurrent && (
                      <div style={{ position: "absolute", top: -4, ...(offset > 0 ? { left: -80 } : { right: -80 }) }}><PixelFrog px={4} /></div>
                    )}
                    <button
                      className="node-btn"
                      disabled={isLocked}
                      onClick={() => onOpen(flatIdx)}
                      style={{
                        width: 68, height: 68, borderRadius: 16, background: base, boxShadow: "inset 0 4px 0 rgba(255,255,255,.35), 0 8px 0 rgba(28,27,41,.12)",
                        border: "none", borderBottom: `6px solid ${baseDark}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        cursor: isLocked ? "not-allowed" : "pointer",
                        animation: isCurrent ? "pulseRing 2.2s infinite" : "none", flexShrink: 0,
                      }}
                    >
                      {isLocked ? <Lock size={22} color="#B7B3C9" /> : isDone ? <Check size={26} color="#fff" strokeWidth={3} /> : isLast ? <Trophy size={26} color="#fff" /> : <Star size={24} color="#fff" fill="#fff" />}
                    </button>
                    <div style={{ textAlign: "center", fontSize: 11.5, color: isLocked ? "#B7B3C9" : C.inkSoft, marginTop: 6, fontWeight: 600, width: 90, marginLeft: -11 }}>
                      {lsn.title}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------------------------------------------------------
   LESSON SCREEN
--------------------------------------------------------- */
/* "+10 XP" floating up from the footer, with a sparkle burst. Bigger and gold when a combo is on. */
function RewardPop({ pop }) {
  const hot = pop.combo >= 3;
  const n = hot ? 16 : 8;
  const sparks = useRef(Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + Math.random() * 0.4, r = (hot ? 70 : 46) + Math.random() * 26;
    return { dx: Math.cos(a) * r, dy: Math.sin(a) * r - 14, color: [C.gold, C.brand, C.success, C.error, "#fff"][i % 5], d: Math.random() * 0.1 };
  })).current;
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: -6, width: 0, height: 0, pointerEvents: "none", zIndex: 5 }}>
      {sparks.map((s, i) => (
        <span key={i} style={{ position: "absolute", width: 7, height: 7, borderRadius: 2, background: s.color, "--dx": `${s.dx}px`, "--dy": `${s.dy}px`, animation: `burst 650ms ease-out ${s.d}s forwards` }} />
      ))}
      <div style={{ position: "absolute", left: 0, transform: "translateX(-50%)", whiteSpace: "nowrap", fontFamily: PX, fontSize: hot ? 13 : 11, color: hot ? "#B85C00" : C.successDark, textShadow: "0 2px 0 #fff", animation: "floatUp 1000ms ease-out forwards" }}>
        {pop.xp > 0 ? `+${pop.xp} XP` : "GOOD!"}{hot ? ` x${pop.combo}` : ""}
      </div>
    </div>
  );
}
const CHEERS = ["Ribbit! Nailed it!", "Hop hop hooray!", "Splash! Perfect!", "Lily-pad legend!", "Croak-tastic!", "You're a natural!", "Ribbit-ribbit! Yes!"];
const OOPS = ["Oops! Let's see why.", "Plop! Into the pond. Let's look.", "Not quite. Learn it, then leap!", "Almost! Check the answer below."];
function LessonScreen({ story, pool, langName, code, total, solved, combo, pop, exercise, exIdx, hearts, selected, setSelected, typed, setTyped, typeGrade, buildAns, bankRemaining, toggleBuildWord, checked, isCorrect, onCheck, onContinue, onMatchWrong, onMatchDone, onExit }) {
  const type = exercise.type;
  const isPick = type === "select" || type === "listen";
  const canCheck = isPick ? selected !== null : type === "build" ? buildAns.length === exercise.target.length : type === "type" ? typed.trim().length > 0 : false;
  const fromOf = (t) => pool.find((p) => p.to === t)?.from;
  const toOf = (f) => pool.find((p) => p.from === f)?.to;

  const ansText = type === "select" || type === "listen" || type === "type" ? exercise.answer : type === "build" ? exercise.target.join(" ") : "All pairs matched";
  const spoken = type === "select" || type === "type" ? exercise.answer : type === "listen" ? exercise.say : type === "build" ? exercise.target.join(" ") : null;
  const why =
    type === "select" ? `“${exercise.answer}” is how you say “${exercise.prompt}” in ${langName}.`
    : type === "type" ? `“${exercise.answer}” is how you say “${exercise.prompt}” in ${langName}.${typeGrade === "close" ? " You had the right letters. Just mind the accents and capitals next time!" : ""}`
    : type === "listen" ? `You heard “${exercise.say}”, which means “${exercise.answer}”.`
    : type === "build" ? `Put the words in this order and you get “${exercise.promptEn}”.`
    : "Each word now sits next to its translation.";
  const watch =
    type === "select" ? (fromOf(selected) ? `“${selected}” actually means “${fromOf(selected)}”. ` : "") + "Say the right one out loud once."
    : type === "listen" ? (toOf(selected) ? `“${selected}” is “${toOf(selected)}” in ${langName}. ` : "") + "Tap the speaker and listen once more."
    : type === "type" ? `You typed “${typed.trim()}”. Compare it with the answer letter by letter, then try to picture the word.`
    : `You built “${buildAns.join(" ")}”. Compare it with the answer word by word.`;

  const bubble = checked
    ? (isCorrect
      ? (typeGrade === "close" ? "Almost! Watch the accents." : combo >= 3 ? `${combo} in a row! Combo bonus +${comboBonus(combo)} XP!` : CHEERS[exIdx % CHEERS.length])
      : OOPS[exIdx % OOPS.length])
    : exercise.retry ? "Second chance, you've got this!" : story;
  const prompt =
    type === "select" ? <>Pick the translation of “{exercise.prompt}”</>
    : type === "listen" ? <>Tap the speaker, then pick what you hear</>
    : type === "match" ? <>Match each word with its translation</>
    : type === "type" ? <>Type “{exercise.prompt}” in {langName}</>
    : <>Build “{exercise.promptEn}”</>;
  const happened =
    type === "select" ? <>Leap points and asks: what is <b>“{exercise.prompt}”</b> in {langName}?</>
    : type === "listen" ? <>Leap hears a word in {langName} and wants to know what it means.</>
    : type === "match" ? <>The market stalls got shuffled! Help Leap pair the words back up.</>
    : type === "type" ? <>Leap has to say <b>“{exercise.prompt}”</b> from memory. No choices this time!</>
    : <>Leap wants to say a whole sentence in {langName}.</>;
  const stepLabel = isPick ? "PICK ONE" : type === "match" ? "TAP A PAIR" : type === "type" ? "TYPE IT" : "TAP THE WORDS";

  // Auto-play the audio when a listening question appears.
  useEffect(() => { if (type === "listen") speak(exercise.say, code); }, [exIdx, type]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keyboard: Enter = check / continue, 1-4 = pick an option. Buttons handle their own Enter.
  useEffect(() => {
    function onKey(e) {
      const tag = e.target?.tagName;
      if (tag === "BUTTON" || tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "Enter") {
        if (checked) onContinue();
        else if (canCheck) onCheck();
      } else if (isPick && !checked && /^[1-9]$/.test(e.key)) {
        const opt = exercise.options[Number(e.key) - 1];
        if (opt !== undefined) setSelected(opt);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const hideAction = type === "match" && !checked;

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}>
      <div style={{ padding: "16px 20px 8px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onExit} aria-label="Quit lesson" style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
          <X size={22} color={C.inkSoft} />
        </button>
        <div style={{ flex: 1 }} />
        {combo >= 2 && <span title="Answers right in a row" style={{ fontFamily: PX, fontSize: 8, color: C.ink, background: C.gold, borderRadius: 6, padding: "5px 6px", whiteSpace: "nowrap", animation: "popIn 250ms ease" }}>COMBO x{combo}</span>}
        <HeartRow hearts={hearts} />
      </div>
      <div style={{ padding: "0 20px 12px", display: "flex" }}>
        <PondProgress solved={solved} total={total} combo={combo} />
      </div>

      <div style={{ flex: 1, minHeight: 0, padding: "20px 22px", overflowY: "auto" }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 10, marginBottom: 14 }}>
          <PixelFrog px={4} mood={checked ? (isCorrect ? "happy" : "sad") : "idle"} />
          <div style={bubbleStyle} aria-live="polite">{bubble}</div>
        </div>
        <Block n="1" label={exercise.retry ? "WHAT JUST HAPPENED · RETRY" : "WHAT JUST HAPPENED"}><p style={{ margin: 0, fontSize: 15, lineHeight: 1.5 }}>{happened}</p></Block>
        <Block n="2" label="YOUR TURN" accent>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {type === "listen" && (
              <button type="button" onClick={() => speak(exercise.say, code)} aria-label="Play the word" style={{ width: 52, height: 52, borderRadius: 14, border: "none", borderBottom: `4px solid ${C.brandDark}`, background: C.brand, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Volume2 size={24} color="#fff" />
              </button>
            )}
            <p style={{ margin: 0, fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 18, lineHeight: 1.35 }}>{prompt}</p>
          </div>
        </Block>
        <p style={{ margin: "14px 0 10px", fontFamily: PX, fontSize: 9, color: C.inkSoft }}>3 · {stepLabel}</p>

        {isPick && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }} role="radiogroup" aria-label="Answer options">
            {exercise.options.map((opt, oi) => {
              const isSelOpt = selected === opt;
              const showCorrect = checked && opt === exercise.answer;
              const showWrong = checked && isSelOpt && opt !== exercise.answer;
              return (
                <button
                  key={opt}
                  role="radio" aria-checked={isSelOpt}
                  onClick={(e) => { if (!checked) { setSelected(opt); e.currentTarget.blur(); } }}
                  style={{
                    textAlign: "left", padding: "14px 16px", borderRadius: 14, fontSize: 15.5, fontWeight: 600,
                    display: "flex", alignItems: "center", gap: 12,
                    cursor: checked ? "default" : "pointer",
                    background: showCorrect ? "#E3FBEF" : showWrong ? "#FFE7EC" : isSelOpt ? C.muted : "#fff",
                    border: `2px solid ${showCorrect ? C.success : showWrong ? C.error : isSelOpt ? C.brand : C.cardBorder}`,
                    color: showCorrect ? C.successDark : showWrong ? C.errorDark : C.ink,
                  }}
                >
                  <span aria-hidden="true" style={{ fontFamily: PX, fontSize: 9, color: C.inkSoft, border: `1.5px solid ${C.cardBorder}`, borderRadius: 6, padding: "4px 6px" }}>{oi + 1}</span>
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {type === "match" && (
          <MatchExercise key={exIdx} pairs={exercise.pairs} rightOrder={exercise.rightOrder} code={code} locked={hearts <= 0} onWrong={onMatchWrong} onDone={onMatchDone} />
        )}

        {type === "type" && (
          <div>
            <input
              key={exIdx}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); if (checked) onContinue(); else if (canCheck) onCheck(); } }}
              readOnly={checked}
              autoFocus autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false}
              aria-label={`Type the ${langName} translation`}
              placeholder={`Type in ${langName}…`}
              style={{ width: "100%", fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 20, padding: "14px 16px", borderRadius: 14, outline: "none", background: "#fff", color: C.ink,
                border: `2px solid ${checked ? (isCorrect ? C.success : C.error) : C.brand}` }}
            />
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8, color: C.inkSoft, fontSize: 12.5, fontWeight: 600 }}>
              <Lightbulb size={14} /> Hint: starts with “{exercise.answer[0]}” · {exercise.answer.length} letters. Accents and capitals are forgiven.
            </div>
          </div>
        )}

        {type === "build" && (
          <>
            <div style={{ minHeight: 56, borderBottom: `2px solid ${C.cardBorder}`, display: "flex", flexWrap: "wrap", gap: 8, paddingBottom: 12, marginBottom: 26 }}>
              {buildAns.map((w, i) => (
                <button key={i} onClick={() => toggleBuildWord(w, false, i)} style={{ padding: "8px 14px", borderRadius: 10, background: "#fff", border: `2px solid ${C.brand}`, color: C.brand, fontWeight: 700, fontSize: 14.5, cursor: "pointer" }}>{w}</button>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {bankRemaining.map((w, i) => (
                <button key={w + i} onClick={() => toggleBuildWord(w, true)} disabled={checked} style={{ padding: "10px 16px", borderRadius: 12, background: "#fff", border: `2px solid ${C.cardBorder}`, fontWeight: 700, fontSize: 14.5, cursor: checked ? "default" : "pointer" }}>{w}</button>
              ))}
            </div>
          </>
        )}
        {checked && (
          <div style={{ marginTop: 18 }}>
            <Block n="A" label="THE ANSWER" tone={isCorrect ? "#E3FBEF" : "#fff"}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <p style={{ margin: 0, flex: 1, fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 22 }}>{ansText}</p>
                {spoken && <SpeakButton text={spoken} code={code} />}
              </div>
            </Block>
            <Block n="B" label="WHY IT WORKS"><p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.5 }}>{why}</p></Block>
            {!isCorrect && <Block n="C" label="WATCH OUT" tone="#FFF1F4"><p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.5 }}>{watch}</p></Block>}
          </div>
        )}
      </div>

      <div style={{ position: "relative", padding: "16px 20px 20px", background: checked ? (isCorrect ? "#E3FBEF" : "#FFE7EC") : "transparent", borderTop: checked ? "none" : `1px solid ${C.cardBorder}`, animation: checked && !isCorrect ? "shakeX 300ms ease" : "none" }}>
        {checked && isCorrect && pop && <RewardPop key={pop.id} pop={pop} />}
        {checked && (
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, color: isCorrect ? C.successDark : C.errorDark, fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 15 }}>
            {isCorrect ? <Check size={20} /> : <X size={20} />}
            {isCorrect ? "Nice! That's correct." : `Correct answer: ${ansText}`}
          </div>
        )}
        <ChunkyButton onClick={checked ? onContinue : onCheck} disabled={!checked && !canCheck} bg={checked ? (isCorrect ? C.success : C.error) : C.brand} bgDark={checked ? (isCorrect ? C.successDark : C.errorDark) : C.brandDark}>
          {checked ? "CONTINUE" : hideAction ? "MATCH ALL PAIRS" : "CHECK"}
        </ChunkyButton>
        {!checked && isPick && <div style={{ textAlign: "center", color: C.inkSoft, fontSize: 11.5, marginTop: 8 }}>Tip: press 1–4 to pick, Enter to check</div>}
      </div>
    </div>
  );
}

/* Tap a word on one side, then its translation on the other. */
function MatchExercise({ pairs, rightOrder, code, locked, onWrong, onDone }) {
  const [left, setLeft] = useState(null);
  const [right, setRight] = useState(null);
  const [matched, setMatched] = useState([]);   // list of `from` words already paired
  const [bad, setBad] = useState(null);         // { l, r } flashing wrong pair
  const [mistakes, setMistakes] = useState(0);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  function evaluate(l, r) {
    const ok = pairs.find((p) => p.from === l)?.to === r;
    if (ok) {
      const next = [...matched, l];
      setMatched(next);
      setLeft(null); setRight(null);
      speak(r, code);
      if (next.length === pairs.length) onDone(mistakes);
    } else {
      setMistakes((m) => m + 1);
      setBad({ l, r });
      onWrong();
      clearTimeout(timer.current);
      timer.current = setTimeout(() => { setBad(null); setLeft(null); setRight(null); }, 450);
    }
  }
  function pickLeft(w) {
    if (locked || bad || matched.includes(w)) return;
    setLeft(w);
    if (right !== null) evaluate(w, right);
  }
  function pickRight(w) {
    const done = matched.some((m) => pairs.find((p) => p.from === m)?.to === w);
    if (locked || bad || done) return;
    setRight(w);
    if (left !== null) evaluate(left, w);
  }
  const tile = (state) => ({
    padding: "12px 10px", borderRadius: 12, fontWeight: 700, fontSize: 14.5, cursor: state === "done" ? "default" : "pointer",
    background: state === "done" ? "#E3FBEF" : state === "bad" ? "#FFE7EC" : state === "sel" ? C.muted : "#fff",
    border: `2px solid ${state === "done" ? C.success : state === "bad" ? C.error : state === "sel" ? C.brand : C.cardBorder}`,
    color: state === "done" ? C.successDark : state === "bad" ? C.errorDark : C.ink,
    opacity: state === "done" ? 0.7 : 1, width: "100%",
  });
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {pairs.map((p) => {
          const state = matched.includes(p.from) ? "done" : bad?.l === p.from ? "bad" : left === p.from ? "sel" : "idle";
          return <button key={p.from} className={state === "bad" ? "match-bad" : undefined} onClick={() => pickLeft(p.from)} style={tile(state)} aria-pressed={state === "sel"}>{p.from}</button>;
        })}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {rightOrder.map((w) => {
          const isDone = matched.some((m) => pairs.find((p) => p.from === m)?.to === w);
          const state = isDone ? "done" : bad?.r === w ? "bad" : right === w ? "sel" : "idle";
          return <button key={w} className={state === "bad" ? "match-bad" : undefined} onClick={() => pickRight(w)} style={tile(state)} aria-pressed={state === "sel"}>{w}</button>;
        })}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------
   COMPLETE SCREEN
--------------------------------------------------------- */
function CompleteScreen({ reward, dailyXp, onContinue }) {
  const { xp, gems, perfect, correct, total, streak, streakGrew, goalBonus, bestCombo, isPractice, tip } = reward;
  const dots = useRef(Array.from({ length: 18 }, (_, i) => ({
    left: Math.random() * 100, delay: Math.random() * 0.6,
    color: [C.gold, C.brand, C.success, C.error][i % 4],
  }))).current;

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "safe center", padding: "28px 26px", position: "relative", overflow: "hidden", overflowY: "auto", minHeight: 0 }}>
      {dots.map((d, i) => (
        <div key={i} style={{ position: "absolute", top: 0, left: `${d.left}%`, width: 8, height: 8, borderRadius: 2, background: d.color, animation: `confettiFall 1.6s ease-in ${d.delay}s forwards` }} />
      ))}
      <div style={{ marginBottom: 14 }}><PixelFrog px={7} mood="happy" /></div>
      <div style={{ fontFamily: PX, fontSize: 16, color: C.brand, marginBottom: 12 }}>{isPractice ? "REVIEW DONE!" : "LEVEL CLEAR!"}</div>
      {perfect && <div style={{ background: C.gold, color: C.ink, fontFamily: PX, fontSize: 9, padding: "7px 10px", borderRadius: 8, marginBottom: 10 }}>PERFECT! +10 XP, +2 GEMS</div>}
      {streakGrew && <div style={{ background: "#FFF1E0", color: "#B85C00", fontFamily: PX, fontSize: 9, padding: "7px 10px", borderRadius: 8, marginBottom: 10 }}>{streak}-DAY STREAK!</div>}
      <div style={{ color: C.inkSoft, fontSize: 14.5, marginBottom: 6, textAlign: "center" }}>{correct} of {total} correct on the first try</div>
      {bestCombo >= 3 && <div style={{ color: C.inkSoft, fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Best combo: x{bestCombo}</div>}
      <div style={{ height: 14 }} />
      <div style={{ display: "flex", gap: 10, marginBottom: 16, width: "100%" }}>
        <ResultCard icon={<Zap size={22} color={C.goldDark} fill={C.gold} />} label="XP earned" value={`+${xp}`} />
        <ResultCard icon={<PixelSprite rows={GEM} pal={GEM_PAL} px={4} />} label="Gems earned" value={`+${gems}`} />
        <ResultCard icon={<PixelSprite rows={FLAME} pal={FLAME_PAL} px={4} />} label="Streak" value={streak} />
      </div>
      <div style={{ color: dailyXp >= DAILY_GOAL ? C.successDark : C.inkSoft, fontSize: 13, fontWeight: 700, marginBottom: 14 }}>
        {dailyXp >= DAILY_GOAL ? `Daily goal reached!${goalBonus ? ` +${goalBonus} bonus gems` : ""}` : `Daily goal: ${dailyXp}/${DAILY_GOAL} XP`}
      </div>
      {tip && (
        <div style={{ width: "100%", background: "#fff", border: `2px solid ${C.cardBorder}`, borderRadius: 14, padding: "10px 12px", marginBottom: 18, boxShadow: `0 3px 0 ${C.cardBorder}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: PX, fontSize: 8, color: C.brand, marginBottom: 6 }}><Lightbulb size={13} /> DID YOU KNOW?</div>
          <div style={{ fontSize: 13.5, lineHeight: 1.45 }}>{tip}</div>
        </div>
      )}
      <div style={{ width: "100%", maxWidth: 260 }}>
        <ChunkyButton onClick={onContinue} bg={C.success} bgDark={C.successDark}>CONTINUE</ChunkyButton>
      </div>
    </div>
  );
}

/* Gem shop: boosts and the wardrobe. */
function ShopSheet({ gems, freezes, owned, look, onBuy, onBuyItem, onWear, onClassic, onClose }) {
  const [tab, setTab] = useState("wardrobe");
  const full = freezes >= MAX_FREEZES;
  const afford = gems >= FREEZE_COST;
  const tabBtn = (id, label) => (
    <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
      style={{ flex: 1, padding: "9px 0", borderRadius: 10, border: "none", cursor: "pointer", fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 13.5, background: tab === id ? "#fff" : "transparent", color: tab === id ? C.brand : C.inkSoft, boxShadow: tab === id ? "0 2px 6px rgba(79,63,240,0.15)" : "none" }}>
      {label}
    </button>
  );
  const smallBtn = { padding: "8px 4px", fontSize: 9, borderRadius: 10 };
  const itemCard = ({ key, preview, name, worn, own, cost, onTap }) => (
    <div key={key} style={{ background: worn ? "#E3FBEF" : "#fff", border: `2px solid ${worn ? C.success : C.cardBorder}`, borderRadius: 14, padding: "10px 8px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ height: 66, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>{preview}</div>
      <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 13, textAlign: "center" }}>{name}</div>
      <ChunkyButton onClick={onTap} disabled={!own && gems < cost} bg={worn ? C.success : C.brand} bgDark={worn ? C.successDark : C.brandDark} style={smallBtn}
        aria-label={worn ? `Take off ${name}` : own ? `Wear ${name}` : `Buy ${name} for ${cost} gems`}>
        {worn ? "WORN ✓" : own ? "WEAR" : `${cost} GEMS`}
      </ChunkyButton>
    </div>
  );
  return (
    <div role="dialog" aria-modal="true" aria-label="Shop" onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(28,27,41,.55)", display: "flex", alignItems: "flex-end", zIndex: 10 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxHeight: "92%", overflowY: "auto", background: C.paper, borderRadius: "22px 22px 0 0", padding: "18px 20px 24px", borderTop: `4px solid ${C.ink}`, animation: "sheetUp 220ms ease-out" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 20 }}>Gem shop</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}><PixelSprite rows={GEM} pal={GEM_PAL} px={3} /><b style={{ fontFamily: "'Fredoka', sans-serif" }}>{gems}</b>
            <button onClick={onClose} aria-label="Close shop" style={{ background: "none", border: "none", cursor: "pointer", padding: 4, marginLeft: 6 }}><X size={20} color={C.inkSoft} /></button>
          </div>
        </div>
        <div role="tablist" style={{ display: "flex", background: C.muted, borderRadius: 14, padding: 4, marginBottom: 14 }}>
          {tabBtn("wardrobe", "Wardrobe")}{tabBtn("boosts", "Boosts")}
        </div>

        {tab === "boosts" && (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#E8F5FF", border: "2px solid #B9E0FA", borderRadius: 16, padding: "14px" }}>
              <Snowflake size={34} color="#3AA7E8" />
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 16 }}>Streak freeze</div>
                <div style={{ fontSize: 12.5, color: C.inkSoft, lineHeight: 1.4 }}>Miss a day and your streak survives. You own {freezes}/{MAX_FREEZES}.</div>
              </div>
            </div>
            <div style={{ marginTop: 16 }}>
              <ChunkyButton onClick={onBuy} disabled={full || !afford} bg={C.brand} bgDark={C.brandDark}>
                {full ? "FREEZES FULL" : afford ? `BUY FOR ${FREEZE_COST} GEMS` : `NEED ${FREEZE_COST - gems} MORE GEMS`}
              </ChunkyButton>
            </div>
          </>
        )}

        {tab === "wardrobe" && (
          <>
            <div style={{ display: "flex", justifyContent: "center", padding: "14px 0 10px", background: "linear-gradient(#EAF4FF, #F6F0FF)", borderRadius: 16, marginBottom: 14, border: `2px solid ${C.cardBorder}` }}>
              <PixelFrog px={6} mood="happy" />
            </div>
            {COSMETIC_SLOTS.map(([slot, label]) => {
              const items = Object.entries(COSMETICS).filter(([, it]) => it.slot === slot);
              return (
                <div key={slot} style={{ marginBottom: 14 }}>
                  <div style={{ fontFamily: PX, fontSize: 9, color: C.inkSoft, marginBottom: 8 }}>{label.toUpperCase()}</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    {slot === "skin" && itemCard({ key: "classic", preview: <PixelFrog px={3} still look={{ ...look, skin: null }} />, name: "Classic Green", worn: !look.skin, own: true, cost: 0, onTap: onClassic })}
                    {items.map(([id, it]) => itemCard({ key: id, preview: <PixelFrog px={3} still look={{ ...DEFAULT_LOOK, ...(slot === "skin" ? {} : { skin: look.skin }), [slot]: id }} />, name: it.name, worn: look[slot] === id, own: !!owned[id], cost: it.cost, onTap: () => (owned[id] ? onWear(id) : onBuyItem(id)) }))}
                  </div>
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}

/* Pop-up that slides in from the top when a badge is earned. */
function BadgeToast({ badge }) {
  return (
    <div role="status" style={{ position: "absolute", top: 12, left: "50%", zIndex: 30, display: "flex", alignItems: "center", gap: 12, background: C.ink, color: "#fff", borderRadius: 16, padding: "10px 16px", boxShadow: "0 6px 0 rgba(0,0,0,.25)", border: `2px solid ${C.gold}`, width: "max-content", maxWidth: "92%", animation: "toastIn 3600ms ease forwards" }}>
      <span style={{ fontSize: 28, animation: "wiggle 700ms ease 2" }}>{badge.icon}</span>
      <span>
        <span style={{ display: "block", fontFamily: PX, fontSize: 8, color: C.gold, marginBottom: 4 }}>BADGE UNLOCKED</span>
        <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 15 }}>{badge.name}</span>
      </span>
    </div>
  );
}

/* Trophy shelf: every badge, earned or not, with what it takes. */
function TrophySheet({ badges, onClose }) {
  const got = BADGES.filter((b) => badges[b.id]).length;
  return (
    <div role="dialog" aria-modal="true" aria-label="Trophies" onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(28,27,41,.55)", display: "flex", alignItems: "flex-end", zIndex: 10 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxHeight: "88%", overflowY: "auto", background: C.paper, borderRadius: "22px 22px 0 0", padding: "18px 20px 24px", borderTop: `4px solid ${C.ink}`, animation: "sheetUp 220ms ease-out" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 20 }}>Trophies <span style={{ color: C.inkSoft, fontSize: 14 }}>{got}/{BADGES.length}</span></div>
          <button onClick={onClose} aria-label="Close trophies" style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}><X size={20} color={C.inkSoft} /></button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {BADGES.map((b) => {
            const has = !!badges[b.id];
            return (
              <div key={b.id} data-badge={b.id} data-earned={has} style={{ background: has ? "#fff" : C.muted, border: `2px solid ${has ? C.gold : C.cardBorder}`, borderRadius: 14, padding: "12px 8px", textAlign: "center", opacity: has ? 1 : 0.75 }}>
                <div style={{ fontSize: 30, filter: has ? "none" : "grayscale(1)" }}>{has ? b.icon : "🔒"}</div>
                <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: 13.5, marginTop: 4 }}>{b.name}</div>
                <div style={{ fontSize: 11.5, color: C.inkSoft, lineHeight: 1.35, marginTop: 2 }}>{b.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* Memory Pond: flip cards to find each word and its translation. Uses only words from lessons you have finished. */
function MemoryGame({ cards, pairs, code, muted, gemsFor, onFinish, onAgain, onExit }) {
  const [open, setOpen] = useState([]);   // ids face-up right now (not yet matched)
  const [done, setDone] = useState([]);   // pair ids already matched
  const [moves, setMoves] = useState(0);
  const [result, setResult] = useState(null);
  const lock = useRef(false);
  const timer = useRef(null);
  const finished = useRef(false);
  useEffect(() => () => clearTimeout(timer.current), []);

  function flip(card) {
    if (lock.current || result || open.includes(card.id) || done.includes(card.pair)) return;
    const next = [...open, card.id];
    setOpen(next);
    if (next.length < 2) return;
    setMoves((m) => m + 1);
    lock.current = true;
    const [a, b] = next.map((id) => cards.find((c) => c.id === id));
    if (a.pair === b.pair) {
      beep("good", muted);
      timer.current = setTimeout(() => {
        setDone((d) => [...d, a.pair]); setOpen([]); lock.current = false;
        speak((a.side === "to" ? a : b).text, code); // hear the new word when you find it
      }, 380);
    } else {
      timer.current = setTimeout(() => { setOpen([]); lock.current = false; }, 850);
    }
  }
  useEffect(() => {
    if (finished.current || done.length !== pairs) return;
    finished.current = true;
    const stars = moves <= pairs + 2 ? 3 : moves <= pairs * 2 ? 2 : 1;
    const gems = gemsFor(stars);
    setResult({ stars, gems });
    onFinish(stars, gems);
    beep("done", muted);
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  const cols = cards.length <= 8 ? 4 : 3;
  return (
    <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "18px 20px 8px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onExit} aria-label="Leave Memory Pond" style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}><X size={22} color={C.inkSoft} /></button>
        <div style={{ flex: 1, fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 19 }}>Memory Pond</div>
        <div aria-live="polite" style={{ fontFamily: PX, fontSize: 9, color: C.inkSoft }}>MOVES {moves}</div>
      </div>
      <div style={{ padding: "0 22px 12px", color: C.inkSoft, fontSize: 13.5, fontWeight: 600 }}>Flip two cards. Match each word with its translation. Fewer moves = more stars!</div>
      <div style={{ flex: 1, minHeight: 0, overflowY: "auto", padding: "4px 20px 20px" }}>
        {!result ? (
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 10 }}>
            {cards.map((c, i) => {
              const matched = done.includes(c.pair), up = matched || open.includes(c.id);
              return (
                <button key={c.id} data-card={c.pair} data-up={up} onClick={() => flip(c)} aria-label={up ? c.text : `Card ${i + 1}, face down`} disabled={matched}
                  style={{ height: 84, borderRadius: 14, cursor: matched ? "default" : "pointer", fontFamily: "'Fredoka', sans-serif", fontWeight: 600, fontSize: cols === 4 ? 13 : 15, lineHeight: 1.2, padding: 4,
                    background: matched ? "#E3FBEF" : up ? "#fff" : C.brand,
                    border: `2px solid ${matched ? C.success : up ? (c.side === "to" ? C.brand : C.goldDark) : C.brandDark}`,
                    borderBottom: `5px solid ${matched ? C.successDark : up ? (c.side === "to" ? C.brandDark : C.goldDark) : C.brandDark}`,
                    color: matched ? C.successDark : up ? C.ink : "#fff", animation: up && !matched ? "cardPop 260ms ease" : "none" }}>
                  {up ? c.text : <span style={{ fontFamily: PX, fontSize: 16, opacity: 0.8 }}>?</span>}
                </button>
              );
            })}
          </div>
        ) : (
          <div style={{ textAlign: "center", paddingTop: 20 }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}><PixelFrog px={7} mood="happy" /></div>
            <div style={{ fontFamily: PX, fontSize: 14, color: C.brand, margin: "18px 0 12px" }}>POND CLEARED!</div>
            <div role="img" aria-label={`${result.stars} of 3 stars`} style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 12 }}>
              {[1, 2, 3].map((s) => <Star key={s} size={34} color={C.goldDark} fill={s <= result.stars ? C.gold : "none"} style={{ animation: s <= result.stars ? `popIn 400ms ease ${s * 0.15}s both` : "none" }} />)}
            </div>
            <div style={{ color: C.inkSoft, fontSize: 14.5, marginBottom: 6 }}>Cleared in {moves} moves</div>
            <div style={{ fontWeight: 800, color: result.gems ? C.successDark : C.inkSoft, fontSize: 14.5, marginBottom: 22 }}>
              {result.gems ? `+${result.gems} gems!` : "Daily gem limit reached. Play for fun!"}
            </div>
          </div>
        )}
      </div>
      {result && (
        <div style={{ padding: "12px 20px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
          <ChunkyButton onClick={() => onAgain()} bg={C.brand} bgDark={C.brandDark}>PLAY AGAIN</ChunkyButton>
          <ChunkyButton onClick={onExit} bg={C.success} bgDark={C.successDark}>BACK TO PATH</ChunkyButton>
        </div>
      )}
    </div>
  );
}

function ResultCard({ icon, label, value }) {
  return (
    <div style={{ background: C.muted, border: `1.5px solid ${C.mutedBorder}`, borderRadius: 16, padding: "14px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flex: 1, minWidth: 0 }}>
      {icon}
      <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 18 }}>{value}</div>
      <div style={{ fontSize: 11.5, color: C.inkSoft, fontWeight: 600 }}>{label}</div>
    </div>
  );
}

/* ---------------------------------------------------------
   OUT OF HEARTS
--------------------------------------------------------- */
function HeartsScreen({ onRefill, onExit }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32 }}>
      <div style={{ marginBottom: 20 }}><PixelFrog px={8} mood="sad" /></div>
      <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 22, marginBottom: 8 }}>Out of hearts</div>
      <div style={{ color: C.inkSoft, fontSize: 14.5, marginBottom: 30, textAlign: "center", maxWidth: 260 }}>You've run out of hearts for this lesson. Refill them to try again.</div>
      <div style={{ width: "100%", maxWidth: 260, display: "flex", flexDirection: "column", gap: 12 }}>
        <ChunkyButton onClick={onRefill} bg={C.brand} bgDark={C.brandDark}>
          <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}><RotateCcw size={16} /> REFILL & RETRY</span>
        </ChunkyButton>
        <button onClick={onExit} style={{ background: "none", border: "none", color: C.inkSoft, fontWeight: 700, fontFamily: "'Fredoka', sans-serif", fontSize: 13.5, cursor: "pointer", padding: 8 }}>
          BACK TO PATH
        </button>
      </div>
    </div>
  );
}
