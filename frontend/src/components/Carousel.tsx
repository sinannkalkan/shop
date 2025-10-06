import React, { useRef, useState } from "react";

function Carousel({ children }: { children: React.ReactNode[] }) {
  const [idx, setIdx] = useState(0);
  const startX = useRef<number | null>(null);

  const prev = () => setIdx(i => Math.max(0, i - 1));
  const next = () => setIdx(i => Math.min(children.length - 1, i + 1));

  const onPointerDown = (e: React.PointerEvent) => { startX.current = e.clientX; };
  const onPointerUp = (e: React.PointerEvent) => {
    if (startX.current == null) return;
    const delta = e.clientX - startX.current;
    if (delta > 40) prev();
    if (delta < -40) next();
    startX.current = null;
    
  };
  

  return (
    <div className="relative overflow-hidden">
      <div
        className="whitespace-nowrap transition-transform duration-300"
        style={{ transform: `translateX(${-idx * 100}%)` }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        {children.map((c, i) => (
          <div key={i} className="inline-block align-top w-full">{c}</div>
        ))}
      </div>
      <button onClick={prev} className="nav left">‹</button>
      <button onClick={next} className="nav right">›</button>
      <style>{`
        .nav{
          position:absolute; top:50%; transform:translateY(-50%);
          padding:.5rem .7rem; border-radius:9999px; background:#fff; box-shadow:0 2px 10px rgba(0,0,0,.12);
        }
        .left{ left:.5rem } .right{ right:.5rem }
      `}</style>
    </div>
  );
  
}
export default Carousel;