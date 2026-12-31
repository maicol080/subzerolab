"use client";
import { useEffect, useState } from "react";
export default function Fx() {
  const [pct, setPct] = useState(0), [gone, setGone] = useState(false);
  useEffect(() => {
    const list = Array.from(document.images).filter(i => i.loading !== "lazy"), start = performance.now();
    let shown = 0, raf = 0;
    const tick = () => {
      const late = performance.now() - start > 2500;
      const real = late || !list.length ? 100 : (list.filter(i => i.complete).length / list.length) * 100;
      shown = Math.min(real, shown + 2.5); setPct(Math.round(shown));
      if (shown < 100) raf = requestAnimationFrame(tick); else setGone(true);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-fx]"));
    let raf = 0, last = scrollY, v = 0;
    const run = () => {
      const h = innerHeight, rects = els.map(e => e.getBoundingClientRect());
      els.forEach((e, i) => {
        const r = rects[i], p = e.dataset.fx === "pin" ? -r.top / (r.height - h) : (h - r.top) / (h + r.height);
        e.style.setProperty("--p", String(Math.min(1, Math.max(0, p))));
      });
      v = v * 0.85 + Math.max(-8, Math.min(8, (scrollY - last) / 6)) * 0.15; last = scrollY;
      document.documentElement.style.setProperty("--v", v.toFixed(2));
      raf = Math.abs(v) > 0.05 ? requestAnimationFrame(run) : 0;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return <>
    <noscript><style>{`.loader{display:none}`}</style></noscript>
    <div className={`loader ${gone ? "done" : ""}`} aria-hidden="true">
      <div className="bottle"><i style={{ top: `${100 - pct}%` }} /><b /></div>
      <p>{pct}%</p>
    </div>
  </>;
}
