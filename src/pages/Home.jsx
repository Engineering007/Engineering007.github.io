import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PROJECTS, LINKS, STATUS_COLORS } from "../data/projects.js";

const CARD_W = 278, CARD_MB = 12, COL_GAP = 16, REPEATS = 6;
const COL_SPEEDS = [27, 36, 23], COL_DELAYS = [-7, -16, -3], COL_DIRS = ["up", "down", "up"];

function Card({ p, onOpen }) {
  return (
    <div className="card-outer" style={{ width: CARD_W, marginBottom: CARD_MB, flexShrink: 0, cursor: "pointer" }} onClick={() => onOpen(p)}>
      <div className="card-inner" style={{ background: "rgba(11,18,30,.93)", backdropFilter: "blur(16px)", border: `1px solid ${p.color}20`, borderTop: `2px solid ${p.color}55`, borderRadius: 12, overflow: "hidden", boxShadow: "0 6px 28px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.04)" }}>
        <div style={{ width: "100%", height: 104, position: "relative", overflow: "hidden" }}>
          {p.image
            ? <img src={p.image} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            : <div style={{ width: "100%", height: "100%", background: `linear-gradient(135deg,${p.color}20 0%,${p.color}06 70%,transparent 100%)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 40, fontWeight: 900, color: p.color, opacity: .12 }}>{p.title.slice(0, 2)}</span>
              </div>}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom,transparent 55%,rgba(11,18,30,.75) 100%)" }} />
          <div style={{ position: "absolute", top: 9, right: 10, width: 6, height: 6, borderRadius: "50%", background: p.color, boxShadow: `0 0 7px ${p.color}`, animation: "blink 2.5s infinite" }} />
        </div>
        <div style={{ padding: "11px 14px 13px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-.3px" }}>{p.title}</div>
            <span style={{ fontSize: 9, color: STATUS_COLORS[p.status], background: `${STATUS_COLORS[p.status]}15`, padding: "2px 7px", borderRadius: 20, flexShrink: 0, marginLeft: 8 }}>{p.status}</span>
          </div>
          <div style={{ fontSize: 11, color: "#3a4f68", lineHeight: 1.55, marginBottom: 8, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{p.desc}</div>
          <div>{p.tags.slice(0, 3).map(t => <span key={t} className="chip" style={{ color: p.color }}>{t}</span>)}</div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();
  const open = (p) => (p.page ? navigate(`/project/${p.slug}`) : setSelected(p));
  const cols = [0, 1, 2].map(c => PROJECTS.filter((_, i) => i % 3 === c));

  return (
    <div style={{ position: "fixed", inset: 0, overflow: "hidden" }}>
      <div className="hero-home">
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.018) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.018) 1px,transparent 1px)", backgroundSize: "50px 50px", pointerEvents: "none" }} />
        <div style={{ textAlign: "center", animation: "fadeUp .9s ease both", position: "relative" }}>
          <div style={{ fontSize: 10, letterSpacing: ".36em", color: "#4ade80", marginBottom: 8, textTransform: "uppercase", opacity: .7 }}>Hardware Founder · Engineer</div>
          <h1 style={{ margin: "0 0 8px", fontSize: "clamp(38px,5.5vw,62px)", fontWeight: 900, background: "linear-gradient(150deg,#f8fafc 0%,#3f4f65 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-2.5px", lineHeight: 1 }}>Jacob Roohr</h1>
          <div style={{ fontSize: 11, color: "#3a4a60", lineHeight: 1.7, marginBottom: 12 }}>
            Building at the intersection of AI &amp; physical hardware.&nbsp;
            <span style={{ color: "#4a5d78" }}>PCB · Firmware · CAD · Manufacturing</span>
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            {LINKS.map(x => <a key={x.l} href={x.h} target="_blank" rel="noopener noreferrer" className="lnk">{x.l}</a>)}
          </div>
        </div>
      </div>

      <div className="cards-area">
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 36, background: "linear-gradient(to bottom,#07070e,transparent)", zIndex: 20, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 44, background: "linear-gradient(to top,#07070e,transparent)", zIndex: 20, pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.016) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.016) 1px,transparent 1px)", backgroundSize: "50px 50px", pointerEvents: "none" }} />
        <div className="cols-wrap" style={{ display: "flex", gap: COL_GAP, justifyContent: "center", height: "100%", alignItems: "flex-start", paddingTop: 8 }}>
          {cols.map((colCards, c) => {
            if (!colCards.length) return null;
            const repeated = Array(REPEATS).fill(colCards).flat();
            return (
              <div key={c} className={c === 2 ? "col-hide-sm" : c === 1 ? "col-hide-sm" : ""} style={{ width: CARD_W, flexShrink: 0, overflow: "hidden", height: "100%" }}>
                <div className="col-track" style={{ animationName: COL_DIRS[c] === "up" ? "scrollUp" : "scrollDown", animationDuration: `${COL_SPEEDS[c]}s`, animationDelay: `${COL_DELAYS[c]}s` }}>
                  {repeated.map((p, i) => <Card key={`${p.id}-${c}-${i}`} p={p} onOpen={open} />)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selected && (
        <div className="ov" onClick={() => setSelected(null)}>
          <div className="md" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelected(null)} style={{ position: "absolute", top: 14, right: 14, background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 18 }}>✕</button>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <div style={{ width: 9, height: 9, borderRadius: "50%", background: selected.color, boxShadow: `0 0 8px ${selected.color}` }} />
              <div style={{ fontSize: 20, fontWeight: 800, color: "#f1f5f9" }}>{selected.title}</div>
            </div>
            <div style={{ marginBottom: 16 }}><span style={{ fontSize: 10, color: STATUS_COLORS[selected.status], background: `${STATUS_COLORS[selected.status]}18`, padding: "3px 10px", borderRadius: 20 }}>{selected.status}</span></div>
            <div style={{ fontSize: 13, color: "#8a9bb3", lineHeight: 1.8, marginBottom: 16 }}>{selected.desc}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>{selected.tags.map(t => <span key={t} className="chip" style={{ color: selected.color, border: `1px solid ${selected.color}30` }}>{t}</span>)}</div>
            {selected.link && <a href={selected.link} target="_blank" rel="noopener noreferrer" className="pbtn" style={{ marginTop: 18, color: selected.color, borderColor: `${selected.color}35` }}>View Project →</a>}
          </div>
        </div>
      )}
    </div>
  );
}
