// DEMO DATA: sample stops and routes for the prototype. Not real timings or fares.
export const STOPS = [
  { id: "udupi-bus-stand", ll: [13.3409, 74.7421], n: { en: "Udupi Bus Stand", kn: "ಉಡುಪಿ ಬಸ್ ನಿಲ್ದಾಣ", hi: "उडुपी बस स्टैंड" },
    al: ["udupi bus stand", "udupi bus stop", "udupi service bus stand", "udupi stand", "udupi", "udipi", "udupy", "ಉಡುಪಿ ಬಸ್ ನಿಲ್ದಾಣ", "ಉಡುಪಿ ಬಸ್ ಸ್ಟ್ಯಾಂಡ್", "ಉಡುಪಿ ಬಸ್ ಸ್ಟಾಂಡ್", "ಉಡುಪಿ", "उडुपी बस स्टैंड", "उडुपी बस स्टॉप", "उडुपी", "उडिपी"] },
  { id: "udupi-city", ll: [13.3395, 74.7480], n: { en: "Udupi City Bus Stand", kn: "ಉಡುಪಿ ಸಿಟಿ ಬಸ್ ನಿಲ್ದಾಣ", hi: "उडुपी सिटी बस स्टैंड" },
    al: ["udupi city bus stand", "udupi city", "city bus stand", "ಉಡುಪಿ ಸಿಟಿ ಬಸ್ ನಿಲ್ದಾಣ", "ಸಿಟಿ ಬಸ್ ನಿಲ್ದಾಣ", "उडुपी सिटी बस स्टैंड", "सिटी बस स्टैंड"] },
  { id: "mgm-college", ll: [13.3440, 74.7520], n: { en: "MGM College", kn: "ಎಂಜಿಎಂ ಕಾಲೇಜು", hi: "एमजीएम कॉलेज" },
    al: ["mgm college", "mgm", "ಎಂಜಿಎಂ ಕಾಲೇಜು", "ಎಂಜಿಎಂ", "एमजीएम कॉलेज", "एमजीएम"] },
  { id: "udupi-railway", ll: [13.3237, 74.7455], n: { en: "Udupi Railway Station", kn: "ಉಡುಪಿ ರೈಲ್ವೆ ನಿಲ್ದಾಣ", hi: "उडुपी रेलवे स्टेशन" },
    al: ["udupi railway station", "railway station", "udupi station", "indrali", "ಉಡುಪಿ ರೈಲ್ವೆ ನಿಲ್ದಾಣ", "ರೈಲ್ವೆ ನಿಲ್ದಾಣ", "ರೈಲು ನಿಲ್ದಾಣ", "उडुपी रेलवे स्टेशन", "रेलवे स्टेशन", "रेल्वे स्टेशन"] },
  { id: "manipal", ll: [13.3520, 74.7869], n: { en: "Manipal", kn: "ಮಣಿಪಾಲ", hi: "मणिपाल" },
    al: ["manipal", "manipala", "manipaal", "ಮಣಿಪಾಲ್", "ಮಣಿಪಾಲ", "मणिपाल", "मनिपाल"] },
  { id: "kunjibettu", ll: [13.3600, 74.7600], n: { en: "Kunjibettu", kn: "ಕುಂಜಿಬೆಟ್ಟು", hi: "कुंजीबेट्टू" },
    al: ["kunjibettu", "kunjibetu", "ಕುಂಜಿಬೆಟ್ಟು", "कुंजीबेट्टू"] },
  { id: "malpe", ll: [13.3500, 74.7040], n: { en: "Malpe Beach", kn: "ಮಲ್ಪೆ ಬೀಚ್", hi: "मालपे बीच" },
    al: ["malpe beach", "malpe", "ಮಲ್ಪೆ ಬೀಚ್", "ಮಲ್ಪೆ", "मालपे बीच", "मालपे"] },
  { id: "kaup", ll: [13.2150, 74.7440], n: { en: "Kaup", kn: "ಕಾಪು", hi: "कापू" }, al: ["kaup", "kapu", "ಕಾಪು", "कापू"] },
  { id: "padubidri", ll: [13.1360, 74.7790], n: { en: "Padubidri", kn: "ಪಡುಬಿದ್ರಿ", hi: "पडुबिद्री" }, al: ["padubidri", "padubidre", "ಪಡುಬಿದ್ರಿ", "पडुबिद्री"] },
  { id: "mulki", ll: [13.0910, 74.7870], n: { en: "Mulki", kn: "ಮೂಲ್ಕಿ", hi: "मूलकी" }, al: ["mulki", "moolki", "ಮೂಲ್ಕಿ", "मूलकी"] },
  { id: "surathkal", ll: [12.9810, 74.7940], n: { en: "Surathkal", kn: "ಸುರತ್ಕಲ್", hi: "सुरतकल" }, al: ["surathkal", "suratkal", "ಸುರತ್ಕಲ್", "सुरतकल"] },
  { id: "mangaluru", ll: [12.8698, 74.8426], n: { en: "Mangaluru Bus Stand", kn: "ಮಂಗಳೂರು ಬಸ್ ನಿಲ್ದಾಣ", hi: "मंगलुरु बस स्टैंड" },
    al: ["mangaluru bus stand", "mangalore bus stand", "mangaluru", "mangalore", "mangalooru", "ಮಂಗಳೂರು ಬಸ್ ನಿಲ್ದಾಣ", "ಮಂಗಳೂರು", "मंगलुरु बस स्टैंड", "मंगलुरु", "मंगलौर", "मैंगलोर"] },
  { id: "santhekatte", ll: [13.3680, 74.7480], n: { en: "Santhekatte", kn: "ಸಂತೆಕಟ್ಟೆ", hi: "संतेकट्टे" }, al: ["santhekatte", "santekatte", "ಸಂತೆಕಟ್ಟೆ", "संतेकट्टे"] },
  { id: "brahmavara", ll: [13.4260, 74.7480], n: { en: "Brahmavara", kn: "ಬ್ರಹ್ಮಾವರ", hi: "ब्रह्मावर" }, al: ["brahmavara", "brahmavar", "ಬ್ರಹ್ಮಾವರ", "ब्रह्मावर"] },
  { id: "kundapura", ll: [13.6280, 74.6930], n: { en: "Kundapura", kn: "ಕುಂದಾಪುರ", hi: "कुंदापुर" }, al: ["kundapura", "kundapur", "ಕುಂದಾಪುರ", "कुंदापुर"] },
];

// Words that fit several places: the app asks "Did you mean...?"
export const GROUPS = [
  { al: ["college", "ಕಾಲೇಜು", "कॉलेज"], ids: ["manipal", "mgm-college"] },
  { al: ["bus stand", "bus stop", "ಬಸ್ ನಿಲ್ದಾಣ", "ಬಸ್ ಸ್ಟಾಂಡ್", "बस स्टैंड", "बस स्टॉप"], ids: ["udupi-bus-stand", "udupi-city", "mangaluru"] },
];

// stops: [stopId, minutes from first stop]. Buses run both directions. DEMO ONLY.
export const ROUTES = [
  { id: "1A", name: "Udupi – Manipal", stops: [["udupi-bus-stand", 0], ["udupi-city", 5], ["mgm-college", 10], ["udupi-railway", 16], ["manipal", 30]] },
  { id: "1B", name: "Udupi – Manipal via Kunjibettu", stops: [["udupi-bus-stand", 0], ["kunjibettu", 12], ["manipal", 35]] },
  { id: "2A", name: "Udupi – Mangaluru Express", stops: [["udupi-bus-stand", 0], ["kaup", 25], ["padubidri", 40], ["mulki", 55], ["surathkal", 70], ["mangaluru", 90]] },
  { id: "3A", name: "Udupi – Malpe", stops: [["udupi-bus-stand", 0], ["udupi-city", 5], ["malpe", 25]] },
  { id: "4A", name: "Udupi – Kundapura", stops: [["udupi-bus-stand", 0], ["santhekatte", 12], ["brahmavara", 30], ["kundapura", 75]] },
];

export const STOP = Object.fromEntries(STOPS.map((s) => [s.id, s]));
export const nm = (id, l) => STOP[id].n[l];
