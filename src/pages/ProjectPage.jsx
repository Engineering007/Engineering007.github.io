import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AR_GLASSES } from "../data/arGlasses.js";
import { REACTOR_CORE } from "../data/reactorCore.js";
import { SUITCASE_LASER } from "../data/suitcaseLaser.js";
import { MAGCLIP } from "../data/magclip.js";

const PAGES = Object.fromEntries([AR_GLASSES, REACTOR_CORE, SUITCASE_LASER, MAGCLIP].map(p => [p.slug, p]));

function Figure({ f, onOpen }) {
  return (
    <figure className="fig" onClick={() => f.src && onOpen(f)}>
      {f.src ? <img src={f.src} alt={f.caption} /> : <div className="ph">{f.placeholder || "Image coming soon"}</div>}
      <figcaption><span className="tag-kind">{f.kind}</span>{f.caption}</figcaption>
    </figure>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();
  const d = PAGES[slug];
  const [box, setBox] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (d) document.title = `${d.title.split(":")[0]} | Jacob Roohr`;
    return () => { document.title = "Jacob Roohr | Hardware Engineer and Founder Portfolio"; };
  }, [d]);

  if (!d) return <div className="pp"><Link className="pp-back" to="/">← All projects</Link><h1>Project not found</h1></div>;

  return (
    <div style={{ height: "100%", overflowY: "auto" }} className="bp-grid">
      <article className="pp">
        <div className="pp-top">
          <span style={{ color: "var(--dim)" }}>Jacob Roohr</span>
          <Link className="pp-x" to="/" aria-label="Close and return to all projects" title="Close">✕</Link>
        </div>
        <div className="pp-eyebrow" style={{ color: d.color }}>{d.eyebrow}</div>
        <h1>{d.title}</h1>
        <div className="meta"><span className="tag" style={{ color: "#f5c542", borderColor: "#f5c54288" }}>{d.status}</span></div>
        {d.banner && <div className="banner">{d.banner}</div>}
        <p className="lede">{d.lede}</p>

        <div className="story" style={{ borderColor: d.color }}>{d.story.map((s, i) => <p key={i}>{s}</p>)}</div>

        {d.gallery.length > 0 && <div className="gallery">{d.gallery.map((f, i) => <Figure key={i} f={f} onOpen={setBox} />)}</div>}

        <h2>Context</h2><div className="sec"><p>{d.context}</p></div>
        <h2>Problem</h2><div className="sec"><p>{d.problem}</p></div>
        <h2>What I built</h2><div className="sec"><ul>{d.built.map((b, i) => <li key={i}>{b}</li>)}</ul></div>
        <h2>How it works</h2><div className="sec"><p>{d.how}</p></div>

        <h2>Results</h2>
        <div className="sec">
        <p>{d.resultsNote || "Every result is labelled live, measured, simulated or automated, with how many people or runs it covers."}</p>
        <details className="expand" open>
          <summary>Results table ({d.results.length} measures)</summary>
          <div className="table-wrap">
            <table className="rt">
              <thead><tr><th>Measure</th><th>Value</th><th>Type</th><th>Basis</th></tr></thead>
              <tbody>{d.results.map((r, i) => (
                <tr key={i}><td>{r[0]}</td><td>{r[1]}</td><td><span className={`k-${r[2]}`}>{r[2]}</span></td><td>{r[3]}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </details>
        </div>

        <h2>Stack</h2><div className="sec"><p>{d.stack}</p></div>
        <h2>Skills shown</h2><div className="sec">{d.skills.map(s => <span key={s} className="chip">{s}</span>)}</div>
        <h2>Limits and next steps</h2><div className="sec"><ul>{d.limits.map((l, i) => <li key={i}>{l}</li>)}</ul></div>
      </article>

      {box && (
        <div className="lightbox" onClick={() => setBox(null)}>
          <img src={box.src} alt={box.caption} />
          <p>{box.caption}</p>
        </div>
      )}
    </div>
  );
}
