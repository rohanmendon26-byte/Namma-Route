import { ROUTES, STOPS } from "./data";

const CHANGE_MIN = 8; // assumed time to change buses (demo estimate)
const idx = (r, id) => r.stops.findIndex((s) => s[0] === id);

function leg(r, a, b) {
  const i = idx(r, a), j = idx(r, b);
  const slice = i <= j ? r.stops.slice(i, j + 1) : r.stops.slice(j, i + 1).reverse();
  return { route: r, from: a, to: b, stops: Math.abs(j - i), min: Math.abs(r.stops[j][1] - r.stops[i][1]), path: slice.map((s) => s[0]) };
}

// Direct routes first, then one-change routes. Returns up to 3 options.
export function findRoutes(from, to) {
  const out = [];
  for (const r of ROUTES) if (idx(r, from) >= 0 && idx(r, to) >= 0) { const l = leg(r, from, to); out.push({ legs: [l], min: l.min }); }
  for (const r1 of ROUTES) for (const r2 of ROUTES) {
    if (r1 === r2 || idx(r1, from) < 0 || idx(r2, to) < 0 || idx(r1, to) >= 0 || idx(r2, from) >= 0) continue;
    let best = null;
    for (const [s] of r1.stops) {
      if (s === from || s === to || idx(r2, s) < 0) continue;
      const a = leg(r1, from, s), b = leg(r2, s, to), min = a.min + b.min + CHANGE_MIN;
      if (!best || min < best.min) best = { legs: [a, b], min };
    }
    if (best) out.push(best);
  }
  return out.sort((a, b) => a.legs.length - b.legs.length || a.min - b.min).slice(0, 3);
}

// Closest demo stop to a GPS position (haversine distance in km)
export function nearestStop(lat, lng) {
  const rad = (d) => (d * Math.PI) / 180;
  let best = null;
  for (const s of STOPS) {
    const [a, b] = s.ll, dLa = rad(a - lat), dLo = rad(b - lng);
    const h = Math.sin(dLa / 2) ** 2 + Math.cos(rad(lat)) * Math.cos(rad(a)) * Math.sin(dLo / 2) ** 2;
    const km = 12742 * Math.asin(Math.sqrt(h));
    if (!best || km < best.km) best = { id: s.id, km };
  }
  return best;
}
