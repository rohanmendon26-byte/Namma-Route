"use client";
import { useEffect, useRef, useState } from "react";
import { STOP, nm } from "../lib/data";
import { LANGS, UI, MSG } from "../lib/text";
import { detectLang, parse, parseCommand, findMentions, wantsLocation } from "../lib/nlu";
import RealMap from "./RealMap";
import {
  MicIcon, BusIcon, PinIcon, StarIcon,
  ThumbUpIcon, ThumbDownIcon, ReplayIcon,
  PlayIcon, PauseIcon, StopIcon,
  VolumeOnIcon, VolumeOffIcon, ArrowRightIcon,
} from "./Icons";
import { findRoutes, nearestStop } from "../lib/router";
import { createRecognizer, speak, stopSpeak, pauseSpeak, resumeSpeak, hasVoice } from "../lib/speech";

const EXAMPLES = ["Udupi bus stand inda Manipal ge hogbeku", "Show me bus route to college", "Mujhe bus stand se railway station jaana hai"];
const load = (k) => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch { return []; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const track = (type, extra = {}) => { const m = [...load("nr.metrics"), { t: Date.now(), type, ...extra }].slice(-300); save("nr.metrics", m); };

function Stats() {
  const [m, setM] = useState([]);
  useEffect(() => setM(load("nr.metrics")), []);
  const c = (t) => m.filter((x) => x.type === t).length;
  const th = c("thumb"), up = m.filter((x) => x.type === "thumb" && x.ok).length;
  const ts = m.filter((x) => x.type === "route" && x.ms).map((x) => x.ms);
  const avg = ts.length ? Math.round(ts.reduce((a, b) => a + b, 0) / ts.length / 1000) : 0;
  return (
    <details className="stats"><summary>Test stats</summary>
      <p>Routes shown: {c("route")} · Unclear speech: {c("unclear")}<br />Marked right: {up}/{th} ({th ? Math.round((up / th) * 100) : 0}%) · Avg time to route: {avg}s</p>
      <button className="chip s" onClick={() => navigator.clipboard.writeText(JSON.stringify(m))}>Copy raw data</button>
    </details>
  );
}

// Schematic map: stop coordinates scaled into a small SVG (demo, not a real map)
function MapView({ legs, lang, note }) {
  const pts = legs.flatMap((l) => l.path.map((id) => STOP[id].ll));
  const la = pts.map((p) => p[0]), lo = pts.map((p) => p[1]);
  const [minLa, maxLa, minLo, maxLo] = [Math.min(...la), Math.max(...la), Math.min(...lo), Math.max(...lo)];
  const xy = (id) => { const [a, b] = STOP[id].ll; return [24 + ((b - minLo) / Math.max(maxLo - minLo, 0.001)) * 272, 24 + ((maxLa - a) / Math.max(maxLa - minLa, 0.001)) * 132]; };
  const colors = ["#0B5D55", "#E5483B"];
  return (
    <div className="map">
      <svg viewBox="0 0 320 180" role="img" aria-label="Route map">
        {legs.map((l, k) => <polyline key={k} points={l.path.map((id) => xy(id).join(",")).join(" ")} fill="none" stroke={colors[k]} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="draw" />)}
        {legs.flatMap((l, k) => l.path.map((id, i) => {
          const [x, y] = xy(id), end = i === 0 || i === l.path.length - 1;
          return (<g key={k + id}><circle cx={x} cy={y} r={end ? 6 : 3} fill={end ? "#fff" : colors[k]} stroke={colors[k]} strokeWidth="3" />
            {end && <text x={x} y={y - 11} textAnchor="middle" fontSize="10" fontWeight="700" fill="#14232B">{nm(id, lang)}</text>}</g>);
        }))}
      </svg>
      <small>{note}</small>
    </div>
  );
}

export default function Home() {
  const [lang, setLang] = useState("en");
  const [phase, setPhase] = useState("idle");
  const [interim, setInterim] = useState("");
  const [log, setLog] = useState([]);
  const [ctx, setCtx] = useState({ from: null, to: null, ask: null });
  const [res, setRes] = useState(null);
  const [tab, setTab] = useState("steps");
  const [notice, setNotice] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [rate, setRate] = useState(1);
  const [mute, setMute] = useState(false);
  const [text, setText] = useState("");
  const [recents, setRecents] = useState([]);
  const [favs, setFavs] = useState([]);
  const [rated, setRated] = useState(null);
  const [online, setOnline] = useState(true);
  const [mapFail, setMapFail] = useState(false);
  const startRef = useRef(0);
  const ui = UI[lang], L = LANGS.find((l) => l.code === lang);
  const uid = useRef(0), recRef = useRef(null), endRef = useRef(null), inputRef = useRef(null);
  const lastSpoken = useRef(null), handleRef = useRef(null), listenRef = useRef(null);

  useEffect(() => {
    const up = () => setOnline(navigator.onLine);
    up(); window.addEventListener("online", up); window.addEventListener("offline", up);
    return () => { window.removeEventListener("online", up); window.removeEventListener("offline", up); };
  }, []);
  useEffect(() => { setRecents(load("nr.recents")); setFavs(load("nr.favs")); }, []);
  useEffect(() => { endRef.current && endRef.current.scrollIntoView({ behavior: "smooth", block: "end" }); }, [log, res]);

  // ---------- talking ----------
  const add = (m) => setLog((l) => [...l, { id: ++uid.current, ...m }]);
  function out(mk, lng, auto) {
    lastSpoken.current = mk;
    if (mute) return;
    let u = lng;
    if (lng !== "en" && !hasVoice(lng)) { u = "en"; setNotice(UI[lng].noTTS); } // no Kannada/Hindi voice installed: speak English
    setSpeaking(true); setPaused(false);
    speak(mk(u), { lang: LANGS.find((x) => x.code === u).tag, rate, onEnd: () => { setSpeaking(false); if (auto) listenRef.current(); } });
  }
  // mk(l) returns the sentence in language l, so we can show and speak it in any language
  function say(mk, o = {}) {
    const lng = o.lng || lang;
    add({ who: "bot", text: mk(lng), choices: o.choices, retry: o.retry });
    out(mk, lng, o.auto);
  }
  const names = (ids, l) => ids.map((i) => nm(i, l)).join(MSG[l].or);
  const sum = (o) => (l) => {
    const [a, b] = o.legs;
    return b ? MSG[l].change(a.route.id, nm(a.from, l), nm(a.to, l), b.route.id, nm(b.to, l), o.min) : MSG[l].direct(a.route.id, nm(a.from, l), nm(a.to, l), o.min);
  };

  const unclear = () => { track("unclear"); say((l) => MSG[l].unclear, { retry: true }); };
  const rateIt = (ok) => { track("thumb", { ok }); setRated(ok); };

  // ---------- conversation logic ----------
  function ask(role, from, to) {
    setCtx({ from, to, ask: { role } });
    say((l) => (role === "from" ? MSG[l].askFrom : MSG[l].askTo), { auto: true, choices: role === "from" ? [{ role, id: "__loc" }] : undefined });
  }
  function confirm(role, m, from, to) {
    setCtx({ from, to, ask: { role } });
    const ids = m.ids.slice(0, 3);
    say((l) => (m.kind === "fuzzy" ? MSG[l].heard(m.text, names(ids, l)) : MSG[l].didYouMean(names(ids, l))), { auto: true, choices: ids.map((id) => ({ role, id })) });
  }
  function go(from, to) {
    if (!from) return ask("from", from, to);
    if (!to) return ask("to", from, to);
    setCtx({ from, to, ask: null });
    if (from === to) return say((l) => MSG[l].same);
    const list = findRoutes(from, to);
    if (!list.length) return say((l) => MSG[l].none(nm(from, l), nm(to, l)));
    setRes({ list, i: 0, from, to }); setTab("steps"); setRated(null);
    track("route", { ms: startRef.current ? Date.now() - startRef.current : 0, changes: list[0].legs.length - 1 });
    const r = [{ from, to }, ...recents.filter((x) => x.from !== from || x.to !== to)].slice(0, 4);
    setRecents(r); save("nr.recents", r);
    say(sum(list[0]));
  }
  // GPS is used once to find the nearest demo stop; the position is not stored
  function locate(to) {
    if (!navigator.geolocation) return setNotice(ui.locFail);
    navigator.geolocation.getCurrentPosition((pos) => {
      const near = nearestStop(pos.coords.latitude, pos.coords.longitude);
      if (near.km > 6) return say((l) => MSG[l].far(nm(near.id, l), Math.round(near.km)), { auto: true });
      add({ who: "me", text: nm(near.id, lang), loc: true });
      go(near.id, to === undefined ? ctx.to : to);
    }, () => setNotice(ui.locFail), { enableHighAccuracy: true, timeout: 10000 });
  }
  function pick(role, id) {
    if (id === "__loc") return locate();
    add({ who: "me", text: nm(id, lang) });
    go(role === "from" ? id : ctx.from, role === "to" ? id : ctx.to);
  }
  function command(c) {
    const o = res.list[res.i];
    if (c.startsWith("lang-")) { const nl = c.slice(5); setLang(nl); setNotice(""); return say(sum(o), { lng: nl }); }
    if (c === "another") {
      if (res.list.length < 2) return say((l) => MSG[l].only);
      const i = (res.i + 1) % res.list.length; setRes({ ...res, i });
      return say(sum(res.list[i]));
    }
    if (c === "stops") return say((l) => MSG[l].stops(o.legs.reduce((s, x) => s + x.stops, 0)));
    if (c === "down") return say((l) => o.legs.map((x) => MSG[l].down(nm(x.to, l))).join(" "));
    if (c === "repeat") return say(sum(o));
    if (c === "steps") return say((l) => o.legs.map((x) => `${MSG[l].board(x.route.id, nm(x.from, l))} ${MSG[l].ride(x.stops)} ${MSG[l].down(nm(x.to, l))}`).join(" "));
  }
  function handle(raw, fromMic) {
    const t = raw.trim();
    if (!t) return;
    if (!fromMic && !ctx.ask) startRef.current = Date.now();
    add({ who: "me", text: t, det: detectLang(t) });
    setText("");
    if (wantsLocation(t)) { const p0 = parse(t); return locate(p0.to && p0.to.kind === "exact" ? p0.to.ids[0] : ctx.to); }
    if (res) { const c = parseCommand(t); if (c) return command(c); }
    const p = parse(t, ctx.ask ? ctx.ask.role : "to");
    if (!p.from && !p.to) return unclear(); // never guess a route
    let { from, to } = ctx;
    if (p.from && p.to) { from = null; to = null; } // a brand new search
    const unsure = [];
    for (const r of ["from", "to"]) {
      const m = p[r];
      if (!m) continue;
      if (m.kind === "exact") { if (r === "from") from = m.ids[0]; else to = m.ids[0]; } else unsure.push([r, m]);
    }
    if (unsure.length) return confirm(unsure[0][0], unsure[0][1], from, to);
    go(from, to);
  }
  handleRef.current = handle;

  // ---------- microphone ----------
  function listen() {
    stopSpeak(); setSpeaking(false); setNotice("");
    if (!ctx.ask) startRef.current = Date.now();
    let final = false, failed = false;
    const rec = createRecognizer({
      lang: L.tag,
      onInterim: setInterim,
      onResult: (alts) => {
        final = true;
        // accents: try every alternative the recogniser offers, keep the one with the most known places
        const best = alts.map((a) => ({ ...a, n: findMentions(a.text).length + (parseCommand(a.text) ? 1 : 0) })).sort((a, b) => b.n - a.n)[0];
        if (!best.text.trim() || (best.conf > 0 && best.conf < 0.4)) return unclear();
        handleRef.current(best.text, true);
      },
      onError: (e) => {
        failed = true;
        if (e === "not-allowed" || e === "service-not-allowed") setNotice(ui.denied);
        else if (e === "network") setNotice(ui.net);
        else if (e !== "aborted") unclear();
      },
      onEnd: () => { setPhase("idle"); setInterim(""); if (!final && !failed) unclear(); },
    });
    if (!rec) return setNotice(ui.noSR);
    recRef.current = rec; setPhase("listening");
    try { rec.start(); } catch { setPhase("idle"); }
  }
  listenRef.current = listen;
  const toggleMic = () => (phase === "listening" ? recRef.current && recRef.current.stop() : listen());

  const toggleFav = () => { const f = favs.includes(res.to) ? favs.filter((x) => x !== res.to) : [res.to, ...favs].slice(0, 6); setFavs(f); save("nr.favs", f); };
  const togglePause = () => { if (paused) resumeSpeak(); else pauseSpeak(); setPaused(!paused); };

  const mic = (cls) => (
    <button className={`mic ${cls} ${phase === "listening" ? "on" : ""}`} onClick={toggleMic} aria-label={phase === "listening" ? ui.stop : ui.tap}><MicIcon /></button>
  );
  const cur = res && res.list[res.i];
  const label = (d) => LANGS.find((x) => x.code === d.lang).label + (d.mixed ? " + English" : "");

  return (
    <main className="app">
      <header className="top">
        <div className="brand">
          <span className="brand-badge"><BusIcon size={22} /></span>
          <div><b>NammaRoute</b><span>ನಮ್ಮ ರೂಟ್</span></div>
        </div>
        <div className="seg" role="group" aria-label="Language">
          {LANGS.map((l) => <button key={l.code} className={l.code === lang ? "on" : ""} onClick={() => { setLang(l.code); setNotice(""); }}>{l.label}</button>)}
        </div>
      </header>
      <div className="demo">{ui.demo}</div>
      {notice && <div className="notice" role="alert">{notice}</div>}

      {log.length === 0 ? (
        <section className="hero">
          <h1>{ui.prompt}</h1>
          <div className="micwrap">{mic("big")}</div>
          <p className="hint">{phase === "listening" ? ui.listening : ui.tap}</p>
          <button className="chip s icon-btn" onClick={() => locate()}><PinIcon size={15} /><span>{ui.useLoc}</span></button>
          <div className="group"><h2>{ui.tryHdr}</h2>
            {EXAMPLES.map((e) => <button key={e} className="chip" onClick={() => handle(e)}>“{e}”</button>)}</div>
          {favs.length > 0 && <div className="group"><h2>{ui.fav}</h2><div className="row">
            {favs.map((id) => <button key={id} className="chip s icon-btn fav-chip" onClick={() => go(ctx.from, id)}><StarIcon filled size={14} /><span>{nm(id, lang)}</span></button>)}</div></div>}
          <Stats />
          {recents.length > 0 && <div className="group"><h2>{ui.recent}</h2>
            {recents.map((r) => <button key={r.from + r.to} className="chip icon-btn" onClick={() => go(r.from, r.to)}><span>{nm(r.from, lang)}</span><ArrowRightIcon size={14} /><span>{nm(r.to, lang)}</span></button>)}</div>}
        </section>
      ) : (
        <section className="chat">
          {log.map((m) => m.who === "me" ? (
            <div key={m.id} className="bub me">
              {m.det && <small>{ui.said} · {label(m.det)}</small>}
              <p className={m.loc ? "icon-btn" : undefined}>{m.loc && <PinIcon size={15} />}<span>{m.text}</span></p>
              {m.det && <button className="lnk" onClick={() => { setText(m.text); inputRef.current && inputRef.current.focus(); }}>{ui.edit}</button>}
            </div>
          ) : (
            <div key={m.id} className="bub bot">
              <p>{m.text}</p>
              {m.choices && <div className="row">{m.choices.map((c) => <button key={c.id} className="choice icon-btn" onClick={() => pick(c.role, c.id)}>{c.id === "__loc" ? <><PinIcon size={15} /><span>{ui.useLoc}</span></> : nm(c.id, lang)}</button>)}</div>}
              {m.retry && <div className="row"><button className="choice icon-btn" onClick={listen}><MicIcon size={16} /><span>{ui.again}</span></button></div>}
            </div>
          ))}
          {cur && (
            <article className="card">
              <div className="board">
                <span className="num">{cur.legs[0].route.id}{cur.legs[1] ? "+" + cur.legs[1].route.id : ""}</span>
                <div className="dest"><small className="icon-btn"><span>{nm(res.from, lang)}</span><ArrowRightIcon size={12} /></small><strong>{nm(res.to, lang)}</strong></div>
                <span className="tag">DEMO</span>
              </div>
              <div className="facts">
                <span><b>~{cur.min}</b> {ui.min}</span>
                <span><b>{cur.legs.reduce((s, x) => s + x.stops, 0)}</b> {ui.stopsW}</span>
                <span>{cur.legs.length > 1 ? ui.change : ui.direct}</span>
                <span className="muted">{ui.fare}</span>
              </div>
              <div className="tabs">
                <button className={tab === "steps" ? "on" : ""} onClick={() => setTab("steps")}>{ui.steps}</button>
                <button className={tab === "map" ? "on" : ""} onClick={() => setTab("map")}>{ui.map}</button>
                <button onClick={() => command("another")}>{ui.another}</button>
                <button className={`fav-btn ${favs.includes(res.to) ? "on" : ""}`} onClick={toggleFav} aria-label="Favourite"><StarIcon filled={favs.includes(res.to)} size={16} /></button>
              </div>
              {tab === "steps" ? cur.legs.map((l) => (
                <ol key={l.route.id} className="steps"><li className="leg">Bus {l.route.id} · {l.route.name}</li>
                  {l.path.map((id) => <li key={id}>{nm(id, lang)}</li>)}</ol>
              )) : online && !mapFail ? <RealMap legs={cur.legs} lang={lang} note={ui.mapReal} onFail={() => setMapFail(true)} /> : <MapView legs={cur.legs} lang={lang} note={ui.mapNote} />}
              <div className="rate">{rated === null ? <><span>{ui.right}</span><button className="rate-btn" onClick={() => rateIt(true)} aria-label="Yes"><ThumbUpIcon size={16} /></button><button className="rate-btn" onClick={() => rateIt(false)} aria-label="No"><ThumbDownIcon size={16} /></button></> : <span>{ui.thanks}</span>}</div>
            </article>
          )}
          <div className="audio">
            <button className="icon-btn" onClick={() => lastSpoken.current && out(lastSpoken.current, lang)}><ReplayIcon size={15} /><span>{ui.replay}</span></button>
            <button className="icon-btn" onClick={togglePause} disabled={!speaking} aria-label="Pause or resume">{paused ? <PlayIcon size={15} /> : <PauseIcon size={15} />}</button>
            <button className="icon-btn" onClick={() => { stopSpeak(); setSpeaking(false); }} disabled={!speaking} aria-label="Stop"><StopIcon size={14} /></button>
            {[0.8, 1, 1.2].map((r) => <button key={r} className={rate === r ? "on" : ""} onClick={() => setRate(r)}>{r}×</button>)}
            <button className={`icon-btn ${mute ? "on" : ""}`} onClick={() => { stopSpeak(); setSpeaking(false); setMute(!mute); }} aria-label="Mute">{mute ? <VolumeOffIcon size={16} /> : <VolumeOnIcon size={16} />}</button>
          </div>
          <div ref={endRef} />
        </section>
      )}

      <footer className="dock">
        <input ref={inputRef} value={text} placeholder={ui.typePh} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handle(text)} />
        <button className="send" onClick={() => handle(text)} disabled={!text.trim()}>{ui.send}</button>
        {log.length > 0 && mic("small")}
      </footer>

      {phase === "listening" && (
        <div className="sheet" role="status">
          <div className="bars">{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ animationDelay: i * 0.12 + "s" }} />)}</div>
          <p className="live">{interim || ui.listening}</p>
          <button className="stopbtn" onClick={toggleMic}>{ui.stop}</button>
        </div>
      )}
    </main>
  );
}
