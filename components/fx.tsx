"use client";
import { useEffect, useState } from "react";
export default function Fx() {
  const [pct, setPct] = useState(0), [gone, setGone] = useState(false);
  useEffect(() => {
    const list = Array.from(document.images).filter(i => i.loading !== "lazy").slice(0, 5), start = performance.now();
    let shown = 0, raf = 0;
    const tick = () => {
      const late = performance.now() - start > 1200;
      const real = late || !list.length ? 100 : (list.filter(i => i.complete).length / list.length) * 100;
      shown = Math.min(real, shown + 5); setPct(Math.round(shown));
      if (shown < 100) raf = requestAnimationFrame(tick); else setGone(true);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-fx]"));
    let raf = 0;
    const run = () => {
      const h = innerHeight, rects = els.map(e => e.getBoundingClientRect());
      els.forEach((e, i) => {
        const r = rects[i];
        if (r.bottom < -100 || r.top > h + 100) return;
        const p = e.dataset.fx === "pin" ? -r.top / (r.height - h) : (h - r.top) / (h + r.height);
        e.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
      });
      raf = 0;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => {
    const map = document.querySelector<HTMLElement>(".map"), base = map?.querySelector<SVGPathElement>("path.base"), lit = map?.querySelector("path.lit"), van = map?.querySelector<HTMLElement>(".van");
    if (!map || !base || !lit || !van || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const len = base.getTotalLength(), at = (k: number) => base.getPointAtLength(len * Math.min(1, Math.max(0, k)));
    let cur = 0, way = 1, flip = 1, raf = 0;
    const draw = () => {
      // il furgone resta circa al 60% dell'altezza dello schermo
      const goal = Math.min(1, Math.max(0, (innerHeight * 0.6 - map.getBoundingClientRect().top - 50) / 440));
      const step = (goal - cur) * 0.12;
      cur = Math.abs(goal - cur) < 0.002 ? goal : cur + step;
      if (Math.abs(step) > 0.0004) way = Math.sign(step);
      lit.setAttribute("d", "M" + Array.from({ length: 81 }, (_, i) => { const p = at((cur * i) / 80); return `${p.x} ${p.y}`; }).join("L"));
      const p = at(cur), m = at(cur - 0.01), n = at(cur + 0.01);
      const hx = (((n.x - m.x) * map.clientWidth) / 100) * way, hy = (n.y - m.y) * way;
      if (Math.abs(hx) > 0.5) flip = Math.sign(hx);
      van.style.left = `${p.x}%`; van.style.top = `${p.y}px`;
      van.style.scale = `${flip} 1`;
      van.style.rotate = `${(flip * Math.max(-60, Math.min(60, (Math.atan2(hy, Math.abs(hx)) * 180) / Math.PI))).toFixed(1)}deg`;
      van.style.opacity = cur > 0.96 ? "0" : "1";
      map.querySelectorAll(".stop").forEach((s, i) => s.classList.toggle("on", cur > 0 && cur >= [0, 0.47, 0.95][i]));
      raf = cur === goal ? 0 : requestAnimationFrame(draw);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(draw); };
    on(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on);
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
