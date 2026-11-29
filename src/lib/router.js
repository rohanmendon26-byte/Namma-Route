import { ROUTES } from "./data";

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
