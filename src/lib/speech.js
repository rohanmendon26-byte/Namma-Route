// Speech-to-text (browser SpeechRecognition) and text-to-speech (speechSynthesis)
export function createRecognizer({ lang, onInterim, onResult, onError, onEnd }) {
  const SR = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
  if (!SR) return null;
  const r = new SR();
  r.lang = lang; r.interimResults = true; r.maxAlternatives = 3; r.continuous = false;
  r.onresult = (e) => {
    const res = e.results[e.results.length - 1];
    if (!res.isFinal) return onInterim(res[0].transcript);
    onResult(Array.from(res).map((a) => ({ text: a.transcript, conf: a.confidence })));
  };
  r.onerror = (e) => onError(e.error);
  r.onend = onEnd;
  return r;
}

const ok = () => typeof window !== "undefined" && "speechSynthesis" in window;
const tag = (v) => v.lang.toLowerCase().replace("_", "-");
let token = 0; // ignores callbacks from speech we cancelled

export function hasVoice(code) {
  if (!ok()) return false;
  const v = window.speechSynthesis.getVoices();
  return v.length === 0 || v.some((x) => tag(x).startsWith(code));
}
export function speak(text, { lang, rate = 1, onEnd }) {
  if (!ok()) return onEnd && onEnd();
  const s = window.speechSynthesis, me = ++token;
  s.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; u.rate = rate;
  const vs = s.getVoices();
  const v = vs.find((x) => tag(x) === lang.toLowerCase()) || vs.find((x) => tag(x).startsWith(lang.slice(0, 2)));
  if (v) u.voice = v;
  u.onend = u.onerror = () => me === token && onEnd && onEnd();
  s.speak(u);
}
export const stopSpeak = () => { token++; if (ok()) window.speechSynthesis.cancel(); };
export const pauseSpeak = () => ok() && window.speechSynthesis.pause();
export const resumeSpeak = () => ok() && window.speechSynthesis.resume();
