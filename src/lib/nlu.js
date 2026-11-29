import { STOPS, GROUPS } from "./data";

const norm = (s) => s.toLowerCase().replace(/[\u200b-\u200d]/g, "").replace(/[.,!?;:"'।]/g, " ").replace(/\s+/g, " ").trim();
const isRoman = (s) => /^[a-z0-9 ]+$/.test(s);
const STOPW = new Set(["hogbeku", "bekagide", "hogbekku", "please", "where", "route", "going", "journey", "another", "mujhe", "chahiye", "jaana", "kahan", "towards", "station", "college", "stand"]);

const ENTRIES = [
  ...STOPS.flatMap((s) => s.al.map((a) => ({ a: norm(a), ids: [s.id], kind: "exact" }))),
  ...GROUPS.flatMap((g) => g.al.map((a) => ({ a: norm(a), ids: g.ids, kind: "group" }))),
].sort((x, y) => y.a.length - x.a.length);

function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
const sim = (a, b) => 1 - lev(a, b) / Math.max(a.length, b.length);

// Step 1: find every place mentioned in the sentence (exact, group, or fuzzy-sounding)
export function findMentions(text) {
  const t = norm(text), used = Array(t.length).fill(false), out = [];
  const free = (i, e) => !used.slice(i, e).some(Boolean);
  const take = (i, e) => { for (let k = i; k < e; k++) used[k] = true; };
  for (const e of ENTRIES) {
    for (let i = t.indexOf(e.a); i >= 0; i = t.indexOf(e.a, i + 1)) {
      const end = i + e.a.length;
      if (isRoman(e.a) && (/[a-z]/.test(t[i - 1] || "") || /[a-z]/.test(t[end] || ""))) continue;
      if (!free(i, end)) continue;
      take(i, end); out.push({ start: i, end, text: e.a, ids: e.ids, kind: e.kind });
    }
  }
  const re = /[a-z]{5,}/g; let m;
  while ((m = re.exec(t))) {
    const i = m.index, end = i + m[0].length;
    if (!free(i, end) || STOPW.has(m[0])) continue;
    const near = STOPS.map((s) => ({ id: s.id, sc: Math.max(...s.al.filter(isRoman).map((a) => sim(m[0], a))) }))
      .filter((x) => x.sc >= 0.7).sort((a, b) => b.sc - a.sc);
    if (near.length) { take(i, end); out.push({ start: i, end, text: m[0], ids: near.slice(0, 2).map((x) => x.id), kind: "fuzzy" }); }
  }
  return out.sort((a, b) => a.start - b.start);
}

// Step 2: decide which place is the start and which is the destination
function roleOf(t, m) {
  const after = t.slice(m.end, m.end + 8).trimStart();
  const before = t.slice(Math.max(0, m.start - 12), m.start).trimEnd();
  if (/^(inda|indha|se|from)\b/.test(after) || /^[ಯನ]?(ಇಂದ|ಿಂದ)/.test(after) || after.startsWith("से") || /(^|\s)from$/.test(before)) return "from";
  if (/^(ge|ke|ku|ko|tak|to)\b/.test(after) || /^(ಗೆ|ಕ್ಕೆ|ಕೆ|को|तक)/.test(after) || /(^|\s)(to|towards|for)$/.test(before)) return "to";
  return null;
}

export function parse(text, defaultRole = "to") {
  const t = norm(text), r = { from: null, to: null }, rest = [];
  for (const m of findMentions(text)) { const role = roleOf(t, m); if (role && !r[role]) r[role] = m; else rest.push(m); }
  rest.forEach((m, i) => {
    if (r.from && !r.to) r.to = m;
    else if (r.to && !r.from) r.from = m;
    else if (!r.from && !r.to) { if (rest.length > 1) (i === 0 ? (r.from = m) : (r.to = m)); else r[defaultRole] = m; }
  });
  return r;
}

export function detectLang(text) {
  const t = norm(text);
  const mixed = /\b(bus|route|show|take|me|stand|station|stop|go)\b/.test(t) || (/[^\x00-\x7f]/.test(text) && /[a-z]{3,}/.test(t));
  if (/[\u0C80-\u0CFF]/.test(text) || /\b(inda|ge|hogbeku|beku|bekagide|bekku|illi|alli)\b/.test(t)) return { lang: "kn", mixed };
  if (/[\u0900-\u097F]/.test(text) || /\b(se|jaana|jana|hai|mujhe|chahiye|kahan|ko|tak)\b/.test(t)) return { lang: "hi", mixed };
  return { lang: "en", mixed: false };
}

// Follow-up voice commands (only used once a route is showing)
const CMDS = [
  ["lang-kn", /kannada|ಕನ್ನಡ|कन्नड/],
  ["lang-hi", /\bhindi\b|हिंदी|हिन्दी|ಹಿಂದಿ/],
  ["lang-en", /\benglish\b|ಇಂಗ್ಲಿಷ್|अंग्रेज/],
  ["another", /another|other route|next route|dusra|doosra|दूसरा|दूसरी|ಬೇರೆ|ಇನ್ನೊಂದು|innondu/],
  ["stops", /how many stops|number of stops|kitne stop|कितने|ಎಷ್ಟು|eshtu/],
  ["down", /get down|get off|utarna|utar|उतर|ಇಳಿ|ilibeku/],
  ["repeat", /repeat|again|dobara|phir se|दोबारा|फिर से|ಮತ್ತೆ|matte/],
  ["steps", /^(yes|yeah|yep|ok|okay|haan|han|ji)$|step|direction|हाँ|हां|ಹೌದು|houdu/],
];
export const parseCommand = (text) => { const t = norm(text); const c = CMDS.find(([, re]) => re.test(t)); return c ? c[0] : null; };

const LOC = /my location|current location|from here|nearest|near me|mere paas|yahan se|ಇಲ್ಲಿಂದ|ನನ್ನ ಸ್ಥಳ|यहाँ से|मेरे पास|मेरी लोकेशन/;
export const wantsLocation = (text) => LOC.test(text.toLowerCase());
