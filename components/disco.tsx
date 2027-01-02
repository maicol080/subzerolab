"use client";
import { TouchEvent, useEffect, useRef, useState } from "react";
import { offer } from "@/lib/offer";
import { img } from "@/lib/covers";
// [artista, titolo], stesso ordine di offer
const info = [["Shiva", "Acqua Santa"], ["Sfera Ebbasta", "Purosangue"], ["Shiva", "Vangelo"], ["Shiva", "Vangelo croce"]];
const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
export default function Disco() {
  const [i, setI] = useState(0), [out, setOut] = useState(true), [seen, setSeen] = useState(false), [pos, setPos] = useState("");
  const busy = useRef(false), x0 = useRef(0), box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setSeen(e.intersectionRatio >= 0.6), { threshold: 0.6 });
    const deck = box.current?.querySelector(".deck");
    if (deck) o.observe(deck);
    offer.forEach(c => { new Image().src = img(c[4], 500); });
    return () => o.disconnect();
  }, []);
  async function go(d: 1 | -1) {
    if (busy.current) return;
    busy.current = true;
    setOut(false); await wait(550);                       // il disco rientra
    setPos(d === 1 ? "to-left" : "to-right"); await wait(380); // la custodia esce
    setI(n => (n + d + offer.length) % offer.length);
    setPos(d === 1 ? "at-right" : "at-left"); await wait(40);
    setPos(""); await wait(450);                          // arriva la nuova
    setOut(true); await wait(600);
    busy.current = false;
  }
  const [, was, now, slug, pic] = offer[i], [artist, title] = info[i];
  const swipe = (e: TouchEvent) => { const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); };
  return <div className="crate" ref={box}>
    <div className="deck" onTouchStart={e => { x0.current = e.touches[0].clientX; }} onTouchEnd={swipe}>
      <div className={`record ${pos} ${out && seen ? "out" : ""}`}>
        <div className="vinyl"><img src={img(pic, 500)} alt="" /></div>
        <div className="jacket">
          <img src={img(pic, 500)} alt={`Cover ${artist} ${title}`} />
          <small>SUBZERO LAB · LATO {"ABCD"[i]}</small>
          <b>{artist}</b><em>{title}</em>
          <span className="sticker"><s>€{was}</s>€{now}</span>
        </div>
      </div>
    </div>
    <div className="controls" aria-live="polite">
      <button onClick={() => go(-1)} aria-label="Disco precedente">←</button>
      <p>{artist} · {title}<br /><small>{i + 1} / {offer.length}</small></p>
      <button onClick={() => go(1)} aria-label="Disco successivo">→</button>
    </div>
    <a className="store" href={`https://subzerolab.store/products/${slug}`} target="_blank" rel="noopener">Vedila sullo store ↗</a>
  </div>;
}
