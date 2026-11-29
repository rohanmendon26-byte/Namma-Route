"use client";
import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import { STOP, nm } from "../lib/data";

// Real OpenStreetMap map. Stop positions in data.js are approximate demo values.
export default function RealMap({ legs, lang, note, onFail }) {
  const el = useRef(null);
  useEffect(() => {
    let map, dead = false;
    import("leaflet").then((mod) => {
      if (dead || !el.current) return;
      const L = mod.default || mod;
      map = L.map(el.current);
      const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap contributors" }).addTo(map);
      let errs = 0;
      tiles.on("tileerror", () => { if (++errs > 3) onFail(); });
      const colors = ["#0B5D55", "#E5483B"], all = [];
      legs.forEach((l, k) => {
        const pts = l.path.map((id) => STOP[id].ll);
        all.push(...pts);
        L.polyline(pts, { color: colors[k], weight: 5 }).addTo(map);
        l.path.forEach((id, i) => {
          const end = i === 0 || i === l.path.length - 1;
          L.circleMarker(STOP[id].ll, { radius: end ? 8 : 5, color: colors[k], fillColor: end ? "#fff" : colors[k], fillOpacity: 1, weight: 3 })
            .addTo(map).bindTooltip(nm(id, lang), { permanent: end, direction: "top" });
        });
      });
      map.fitBounds(all, { padding: [30, 30] });
    }).catch(onFail);
    return () => { dead = true; if (map) map.remove(); };
  }, [legs, lang]);
  return (<div className="map"><div ref={el} className="lmap" /><small>{note}</small></div>);
}
