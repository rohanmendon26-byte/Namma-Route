export const LANGS = [
  { code: "en", label: "English", tag: "en-IN" },
  { code: "kn", label: "ಕನ್ನಡ", tag: "kn-IN" },
  { code: "hi", label: "हिन्दी", tag: "hi-IN" },
];

// Words shown on screen
export const UI = {
  en: { prompt: "Where do you want to go? Just speak in your language!", tap: "Tap to speak", listening: "Listening…", stop: "Tap to stop", typePh: "Or type here", said: "You said", edit: "Edit", demo: "DEMO DATA: sample routes, not real timings", min: "min", stopsW: "stops", fare: "Fare not verified", direct: "Direct", change: "1 bus change", steps: "Steps", map: "Map", another: "Another route", replay: "Replay", recent: "Recent", fav: "Favourites", tryHdr: "Try saying", mapNote: "Schematic demo map", noSR: "Voice input isn't supported in this browser. Use Chrome, or type below.", noTTS: "No voice for this language on your device, so audio is in English.", denied: "Microphone is blocked. Allow it in your browser settings, or type below.", net: "Voice needs internet. Check your connection, or type below.", send: "Search", again: "Speak again", right: "Was this route right?", thanks: "Thanks!", useLoc: "📍 Use my location", locFail: "Couldn't get your location. Allow location access, or say where you are starting from.", mapReal: "Map © OpenStreetMap contributors. Stop positions are approximate (demo)." },
  kn: { prompt: "ನೀವು ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು? ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಿ!", tap: "ಮಾತನಾಡಲು ಒತ್ತಿ", listening: "ಆಲಿಸುತ್ತಿದ್ದೇನೆ…", stop: "ನಿಲ್ಲಿಸಲು ಒತ್ತಿ", typePh: "ಅಥವಾ ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ", said: "ನೀವು ಹೇಳಿದ್ದು", edit: "ತಿದ್ದಿ", demo: "ಡೆಮೊ ಡೇಟಾ: ಮಾದರಿ ಮಾರ್ಗಗಳು, ನಿಜವಾದ ಸಮಯವಲ್ಲ", min: "ನಿಮಿ", stopsW: "ನಿಲ್ದಾಣ", fare: "ದರ ದೃಢೀಕರಿಸಿಲ್ಲ", direct: "ನೇರ ಬಸ್", change: "1 ಬಸ್ ಬದಲಾವಣೆ", steps: "ಹಂತಗಳು", map: "ನಕ್ಷೆ", another: "ಬೇರೆ ಮಾರ್ಗ", replay: "ಮತ್ತೆ ಕೇಳಿ", recent: "ಇತ್ತೀಚಿನವು", fav: "ಮೆಚ್ಚಿನವು", tryHdr: "ಹೀಗೆ ಹೇಳಿ ನೋಡಿ", mapNote: "ಮಾದರಿ ಡೆಮೊ ನಕ್ಷೆ", noSR: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಇಲ್ಲ. Chrome ಬಳಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.", noTTS: "ಈ ಭಾಷೆಯ ಧ್ವನಿ ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಆಡಿಯೋ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿದೆ.", denied: "ಮೈಕ್ರೋಫೋನ್ ನಿರ್ಬಂಧಿತವಾಗಿದೆ. ಅನುಮತಿಸಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.", net: "ಧ್ವನಿಗೆ ಇಂಟರ್ನೆಟ್ ಬೇಕು. ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.", send: "ಹುಡುಕಿ", again: "ಮತ್ತೆ ಹೇಳಿ", right: "ಈ ಮಾರ್ಗ ಸರಿಯಾಗಿದೆಯೇ?", thanks: "ಧನ್ಯವಾದ!", useLoc: "📍 ನನ್ನ ಸ್ಥಳ ಬಳಸಿ", locFail: "ನಿಮ್ಮ ಸ್ಥಳ ಸಿಗಲಿಲ್ಲ. ಸ್ಥಳ ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಎಲ್ಲಿಂದ ಹೊರಡುತ್ತೀರಿ ಎಂದು ಹೇಳಿ.", mapReal: "ನಕ್ಷೆ © OpenStreetMap ಕೊಡುಗೆದಾರರು. ನಿಲ್ದಾಣದ ಸ್ಥಳಗಳು ಅಂದಾಜು (ಡೆಮೊ)." },
  hi: { prompt: "आप कहाँ जाना चाहते हैं? अपनी भाषा में बोलिए!", tap: "बोलने के लिए दबाएँ", listening: "सुन रहा हूँ…", stop: "रोकने के लिए दबाएँ", typePh: "या यहाँ टाइप करें", said: "आपने कहा", edit: "बदलें", demo: "डेमो डेटा: सैंपल रूट, असली समय नहीं", min: "मिनट", stopsW: "स्टॉप", fare: "किराया सत्यापित नहीं", direct: "सीधी बस", change: "1 बस बदलनी होगी", steps: "चरण", map: "नक्शा", another: "दूसरा रूट", replay: "फिर सुनें", recent: "हाल के", fav: "पसंदीदा", tryHdr: "ऐसे बोलकर देखें", mapNote: "सैंपल डेमो नक्शा", noSR: "इस ब्राउज़र में वॉइस इनपुट नहीं है। Chrome इस्तेमाल करें या टाइप करें।", noTTS: "इस भाषा की आवाज़ आपके डिवाइस पर नहीं है, इसलिए ऑडियो अंग्रेज़ी में है।", denied: "माइक्रोफ़ोन बंद है। ब्राउज़र सेटिंग में अनुमति दें या टाइप करें।", net: "वॉइस के लिए इंटरनेट चाहिए। या टाइप करें।", send: "खोजें", again: "फिर बोलें", right: "क्या यह रूट सही है?", thanks: "धन्यवाद!", useLoc: "📍 मेरी लोकेशन इस्तेमाल करें", locFail: "आपकी लोकेशन नहीं मिली। अनुमति दें या बताइए कि आप कहाँ से शुरू कर रहे हैं।", mapReal: "नक्शा © OpenStreetMap योगदानकर्ता। स्टॉप की जगहें अनुमानित (डेमो)।" },
};

// Words the app speaks and shows in chat
export const MSG = {
  en: {
    or: " or ", unclear: "Sorry, I couldn't hear you clearly. Please speak again.",
    askFrom: "Where are you starting from?", askTo: "Where do you want to go?",
    didYouMean: (a) => `Did you mean ${a}?`, heard: (h, a) => `I heard "${h}". Did you mean ${a}?`,
    same: "Start and destination are the same. Please say them again.",
    none: (f, t) => `Sorry, I have no demo route from ${f} to ${t}.`,
    direct: (b, f, t, m) => `Take bus ${b} from ${f} towards ${t}. Your journey is approximately ${m} minutes. Would you like step-by-step directions?`,
    change: (b1, f, v, b2, t, m) => `Take bus ${b1} from ${f} to ${v}. Then change to bus ${b2} towards ${t}. About ${m} minutes in total. Would you like step-by-step directions?`,
    far: (s, k) => `The nearest demo stop is ${s}, about ${k} km away. Please say where you are starting from.`,
    stops: (n) => `There are ${n} stops in total.`, only: "That is the only route I have for this journey.",
    board: (b, f) => `Board bus ${b} at ${f}.`, ride: (n) => `Ride for ${n} stops.`, down: (t) => `Get down at ${t}.`,
  },
  kn: {
    or: " ಅಥವಾ ", unclear: "ಕ್ಷಮಿಸಿ, ನನಗೆ ಸರಿಯಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಹೇಳಿ.",
    askFrom: "ನೀವು ಎಲ್ಲಿಂದ ಹೊರಡುತ್ತಿದ್ದೀರಿ?", askTo: "ನೀವು ಎಲ್ಲಿಗೆ ಹೋಗಬೇಕು?",
    didYouMean: (a) => `ನಿಮ್ಮ ಅರ್ಥ ${a} ಆಗಿತ್ತೇ?`, heard: (h, a) => `ನನಗೆ "${h}" ಎಂದು ಕೇಳಿಸಿತು. ನಿಮ್ಮ ಅರ್ಥ ${a} ಆಗಿತ್ತೇ?`,
    same: "ಪ್ರಾರಂಭ ಮತ್ತು ಗಮ್ಯ ಒಂದೇ ಆಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಹೇಳಿ.",
    none: (f, t) => `ಕ್ಷಮಿಸಿ, ${f} ನಿಂದ ${t} ಗೆ ಡೆಮೊ ಮಾರ್ಗ ಸಿಗಲಿಲ್ಲ.`,
    direct: (b, f, t, m) => `${f} ನಿಂದ ${t} ಕಡೆಗೆ ಬಸ್ ${b} ಹತ್ತಿ. ಪ್ರಯಾಣ ಸುಮಾರು ${m} ನಿಮಿಷ. ಹಂತ ಹಂತವಾಗಿ ತಿಳಿಸಲೇ?`,
    change: (b1, f, v, b2, t, m) => `${f} ನಿಂದ ${v} ವರೆಗೆ ಬಸ್ ${b1} ಹತ್ತಿ, ನಂತರ ಬಸ್ ${b2} ಬದಲಿಸಿ ${t} ಕಡೆಗೆ ಹೋಗಿ. ಒಟ್ಟು ಸುಮಾರು ${m} ನಿಮಿಷ. ಹಂತ ಹಂತವಾಗಿ ತಿಳಿಸಲೇ?`,
    far: (s, k) => `ಹತ್ತಿರದ ಡೆಮೊ ನಿಲ್ದಾಣ ${s}, ಸುಮಾರು ${k} ಕಿ.ಮೀ ದೂರದಲ್ಲಿದೆ. ನೀವು ಎಲ್ಲಿಂದ ಹೊರಡುತ್ತಿದ್ದೀರಿ ಎಂದು ಹೇಳಿ.`,
    stops: (n) => `ಒಟ್ಟು ${n} ನಿಲ್ದಾಣಗಳಿವೆ.`, only: "ಈ ಪ್ರಯಾಣಕ್ಕೆ ನನ್ನ ಬಳಿ ಇರುವ ಏಕೈಕ ಮಾರ್ಗ ಇದು.",
    board: (b, f) => `${f} ನಲ್ಲಿ ಬಸ್ ${b} ಹತ್ತಿ.`, ride: (n) => `${n} ನಿಲ್ದಾಣಗಳ ತನಕ ಪ್ರಯಾಣಿಸಿ.`, down: (t) => `${t} ನಲ್ಲಿ ಇಳಿಯಿರಿ.`,
  },
  hi: {
    or: " या ", unclear: "माफ़ कीजिए, मुझे साफ़ सुनाई नहीं दिया। कृपया फिर से बोलिए।",
    askFrom: "आप कहाँ से शुरू कर रहे हैं?", askTo: "आप कहाँ जाना चाहते हैं?",
    didYouMean: (a) => `क्या आपका मतलब ${a} था?`, heard: (h, a) => `मुझे "${h}" सुनाई दिया। क्या आपका मतलब ${a} था?`,
    same: "शुरुआत और मंज़िल एक ही हैं। कृपया फिर से बोलिए।",
    none: (f, t) => `माफ़ कीजिए, ${f} से ${t} का कोई डेमो रूट नहीं मिला।`,
    direct: (b, f, t, m) => `${f} से ${t} की ओर बस ${b} लें। यात्रा लगभग ${m} मिनट की है। क्या आप चरण-दर-चरण निर्देश चाहते हैं?`,
    change: (b1, f, v, b2, t, m) => `${f} से ${v} तक बस ${b1} लें, फिर बस ${b2} बदलकर ${t} जाएँ। कुल लगभग ${m} मिनट। क्या आप चरण-दर-चरण निर्देश चाहते हैं?`,
    far: (s, k) => `सबसे नज़दीकी डेमो स्टॉप ${s} है, लगभग ${k} किमी दूर। कृपया बताइए कि आप कहाँ से शुरू कर रहे हैं।`,
    stops: (n) => `कुल ${n} स्टॉप हैं।`, only: "इस यात्रा के लिए मेरे पास यही एक रूट है।",
    board: (b, f) => `${f} पर बस ${b} में बैठें।`, ride: (n) => `${n} स्टॉप तक यात्रा करें।`, down: (t) => `${t} पर उतरें।`,
  },
};
