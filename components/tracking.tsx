"use client";
import Script from "next/script";
import { useEffect, useState } from "react";
import { track } from "@/lib/track";
const meta = process.env.NEXT_PUBLIC_META_PIXEL_ID, tt = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID, ga = process.env.NEXT_PUBLIC_GA4_ID;
export default function Tracking() {
  const [c, set] = useState<string | null>("loading");
  useEffect(() => { try { set(localStorage.getItem("sz-consent")); } catch { set(null); } }, []);
  if (!meta && !tt && !ga) return null;
  const choose = (v: string) => { try { localStorage.setItem("sz-consent", v); } catch {} set(v); if (v === "no") location.reload(); };
  return <>
    {c === "yes" && <>
      {meta && <Script id="meta" onReady={() => track("ViewContent")}>{`!function(f,b,e,v,n){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];var t=b.createElement(e);t.async=!0;t.src=v;b.head.appendChild(t)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${meta}');fbq('track','PageView');`}</Script>}
      {tt && <Script id="tt">{`!function(w,d){var q=w.ttq=w.ttq||[];['page','track'].forEach(function(m){q[m]=function(){q.push([m].concat([].slice.call(arguments)))}});q._i={'${tt}':[]};q._t={'${tt}':+new Date};q._o={'${tt}':{}};var s=d.createElement('script');s.async=!0;s.src='https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=${tt}&lib=ttq';d.head.appendChild(s);q.page()}(window,document)`}</Script>}
      {ga && <><Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} /><Script id="ga">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${ga}')`}</Script></>}
    </>}
    {c === null && <div className="fixed inset-x-0 bottom-0 z-50 bar p-3 text-sm flex flex-wrap items-center gap-2">
      <p className="flex-1 min-w-48">Usiamo cookie pubblicitari e statistici solo se accetti. <a className="underline" href="https://subzerolab.store/policies/privacy-policy" target="_blank" rel="noopener">Info</a></p>
      <button className="choice" onClick={() => choose("no")}>Rifiuta</button><button className="choice" onClick={() => choose("yes")}>Accetta</button>
    </div>}
    <button className="block mx-auto p-3 text-xs underline" onClick={() => choose("no")}>Revoca consenso cookie</button>
  </>;
}
