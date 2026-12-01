import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PROJECTS, LINKS, STATUS_COLORS } from "../data/projects.js";

const CARD_W = 278, CARD_MB = 14, COL_GAP = 16, REPEATS = 6;
const COL_SPEEDS = [27, 36, 23], COL_DELAYS = [-7, -16, -3], COL_DIRS = ["up", "down", "up"];
const STATUS_TONE = { "In Progress": "#f5c542", Shipped: "#6ee7a0", Concept: "#7fa3c7" };

function trace(id) {
  let x = id * 9301 + 49297, pts = [];
  for (let i = 0; i <= 24; i++) {
    x = (x * 9301 + 49297) % 233280;
    const r = x / 233280;
    const base = 24 + Math.sin(i / 3 + id) * 9;
    pts.push(`${(i / 24) * 250},${Math.max(4, Math.min(52, base + (r - 0.5) * 12)).toFixed(1)}`);
  }
  return pts.join(" ");
}

function Card({ p, onOpen, idx }) {
  const tone = STATUS_TONE[p.status];
  return (
    <div className="card-outer" style={{ width: CARD_W, marginBottom: CARD_MB, flexShrink: 0, cursor: "pointer" }} onClick={() => onOpen(p)}>
      <div className="tab-label" style={{ marginLeft: 0 }}>{p.title}</div>
      <div className="card-inner" style={{ background: "rgba(8,28,54,.92)", border: "1px solid #2c5f94", borderTop: `1px solid #2c5f94` }}>
        <div style={{ height: 70, position: "relative", borderBottom: "1px solid #1b3d63", overflow: "hidden" }} className="bp-grid">
          {p.image
            ? <img src={p.image} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            : <svg viewBox="0 0 250 56" preserveAspectRatio="none" style={{ width: "100%", height: "100%", display: "block" }}>
                <polyline points={trace(p.id)} fill="none" stroke={p.color} strokeWidth="1.4" opacity=".9" />
                <line x1="0" y1="28" x2="250" y2="28" stroke="#f5c542" strokeWidth=".6" strokeDasharray="3 3" opacity=".45" />
              </svg>}
          <div style={{ position: "absolute", top: 7, right: 9, width: 5, height: 5, background: p.color, animation: "blink 2.5s infinite" }} />
        </div>
        <div style={{ padding: "10px 12px 11px" }}>
          <div style={{ marginBottom: 7 }}>
            <span className="tag" style={{ color: tone, borderColor: `${tone}88`, borderStyle: p.status === "Concept" ? "dashed" : "solid" }}>{p.status}</span>
            {p.page && <span className="tag" style={{ color: "#7fd4ff", borderColor: "#7fd4ff88" }}>Full page</span>}
          </div>
          <div style={{ fontSize: 11, color: "#7fa0c2", lineHeight: 1.6, marginBottom: 8, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{p.desc}</div>
          <div>{p.tags.slice(0, 3).map(t => <span key={t} className="chip">{t}</span>)}</div>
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
    <div style={{ position: "fixed", inset: 0, overflow: "hidden" }} className="bp-grid">
      <div className="hero-home">
        <div className="topbar">
          <span>Portfolio <span style={{ color: "var(--faint)" }}>/</span> Index</span>
          <span className="sim-tag">{PROJECTS.length} projects · some simulated or planned, labelled on each</span>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", padding: "20px 16px 22px" }} className="bp-grid">
          <div style={{ textAlign: "center", animation: "fadeUp .8s ease both" }}>
            <div style={{ fontSize: 10, letterSpacing: ".4em", color: "var(--cyan)", marginBottom: 6, textTransform: "uppercase", opacity: .8 }}>Hardware Founder · Engineer</div>
            <h1 style={{ margin: "0 0 6px", fontSize: "clamp(34px,5vw,56px)", fontWeight: 700, color: "#e6f3ff", letterSpacing: ".12em", lineHeight: 1, textTransform: "uppercase" }}>Jacob Roohr</h1>
            <div style={{ fontSize: 11, color: "var(--dim)", lineHeight: 1.7, marginBottom: 11 }}>
              Building at the intersection of AI &amp; physical hardware.&nbsp;
              <span style={{ color: "#7fa0c2" }}>PCB · Firmware · CAD · Manufacturing</span>
            </div>
            <div style={{ display: "flex", gap: 9, justifyContent: "center", flexWrap: "wrap" }}>
              {LINKS.map(x => <a key={x.l} href={x.h} target="_blank" rel="noopener noreferrer" className="lnk">{x.l}</a>)}
            </div>
          </div>
        </div>
      </div>

      <div className="cards-area">
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 30, background: "linear-gradient(to bottom,#04101f,transparent)", zIndex: 20, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 44, background: "linear-gradient(to top,#04101f,transparent)", zIndex: 20, pointerEvents: "none" }} />
        <div className="cols-wrap" style={{ display: "flex", gap: COL_GAP, justifyContent: "center", height: "100%", alignItems: "flex-start", paddingTop: 10 }}>
          {cols.map((colCards, c) => {
            if (!colCards.length) return null;
            const repeated = Array(REPEATS).fill(colCards).flat();
            return (
              <div key={c} className={c > 0 ? "col-hide-sm" : ""} style={{ width: CARD_W, flexShrink: 0, overflow: "hidden", height: "100%" }}>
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
            <button onClick={() => setSelected(null)} style={{ position: "absolute", top: 10, right: 12, background: "none", border: "none", color: "var(--dim)", cursor: "pointer", fontSize: 18 }}>✕</button>
            <div className="tab-label" style={{ marginBottom: 14, color: selected.color }}>{selected.title}</div>
            <div style={{ marginBottom: 14 }}>
              <span className="tag" style={{ color: STATUS_TONE[selected.status], borderColor: `${STATUS_TONE[selected.status]}88` }}>{selected.status}</span>
            </div>
            <div style={{ fontSize: 13, color: "#8fb0cf", lineHeight: 1.8, marginBottom: 16 }}>{selected.desc}</div>
            <div>{selected.tags.map(t => <span key={t} className="chip">{t}</span>)}</div>
            {selected.link && <a href={selected.link} target="_blank" rel="noopener noreferrer" className="pbtn" style={{ marginTop: 16, color: "var(--cyan)", borderColor: "var(--line-hi)" }}>View Project →</a>}
          </div>
        </div>
      )}
    </div>
  );
}
