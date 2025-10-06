import React, { useState } from "react";
import type { Product } from "../api";

const COLORS = [
  { key: "yellow", label: "Yellow Gold", hex: "#E6CA97" },
  { key: "white",  label: "White Gold",  hex: "#D9D9D9" },
  { key: "rose",   label: "Rose Gold",   hex: "#E1A4A9" }
] as const;

export default function ProductCard({ p }: { p: Product }) {
  const [color, setColor] = useState<(typeof COLORS)[number]["key"]>("yellow");

  return (
    <div className="card">
      <img src={p.images[color]} alt={p.name} className="hero" />
      <div className="row">
        <h3 className="title">{p.name}</h3>
        <div className="price">${p.priceUSD.toFixed(2)}</div>
      </div>

      <div className="muted">{COLORS.find(c=>c.key===color)?.label}</div>

      <div className="swatches">
        {COLORS.map(c => (
          <button key={c.key}
            aria-label={c.label}
            onClick={() => setColor(c.key)}
            className={`sw ${color===c.key ? "active":""}`}
            style={{ background: c.hex }}
          />
        ))}
      </div>

      <div className="muted">Popularity: <b>{p.popularity5.toFixed(1)}/5</b></div>

      <style>{`
        .card{ border-radius:16px; box-shadow:0 6px 20px rgba(0,0,0,.08); padding:16px; display:flex; flex-direction:column; gap:10px; }
        .hero{ width:100%; height:320px; object-fit:cover; border-radius:12px; }
        .row{ display:flex; justify-content:space-between; align-items:end; }
        .title{ font-size:18px; margin:0; }
        .price{ font-weight:700; font-size:20px; }
        .muted{ opacity:.75; font-size:14px; }
        .swatches{ display:flex; gap:8px; }
        .sw{ width:24px; height:24px; border-radius:999px; border:1px solid #00000020; cursor:pointer; }
        .sw.active{ outline:2px solid #000; }
      `}</style>
    </div>
  );
}
