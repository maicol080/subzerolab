"use client";
import { FormEvent, useState } from "react";
import { catalog } from "@/lib/catalog";
import { track } from "@/lib/track";
export default function LeadForm({ id }: { id: string }) {
  const [brand, setBrand] = useState(""), [model, setModel] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle"), [msg, setMsg] = useState("");
  const [started, setStarted] = useState(false), [done, setDone] = useState(0);
  const models = catalog[brand] ?? [], manual = !models.length || model === "altro";
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "loading") return;
    const d = Object.fromEntries(Array.from(new FormData(e.currentTarget) as unknown as Iterable<[string, string]>));
    const fail = (m: string) => { setMsg(m); setState("error"); track("FormError"); };
    const tag = d.instagram.trim().replace(/^@/, "");
    if (!/^[A-Za-z0-9._]{1,30}$/.test(tag)) return fail("Controlla il tag Instagram: solo lettere, numeri, punti e trattini bassi.");
    if (!d.name.trim() || !d.surname.trim()) return fail("Inserisci nome e cognome.");
    if (d.website) return fail("Invio non riuscito.");
    const service_id = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID, template_id = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, user_id = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!service_id || !template_id || !user_id) return fail("Invio non ancora configurato. Scrivici a subzerolab.info@gmail.com.");
    setState("loading");
    try {
      const r = await fetch("https://api.emailjs.com/api/v1.0/email/send", { method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(12000),
        body: JSON.stringify({ service_id, template_id, user_id, template_params: { user_name: `${d.name.trim()} ${d.surname.trim()}`, instagram_account: `@${tag}`, marca: d.brand, modello: (d.manual || d.model).trim() } }) });
      if (!r.ok) throw new Error();
      setState("success"); track("Lead");
    } catch { fail("Invio non riuscito. Riprova tra poco."); }
  }
  if (state === "success") return <div className="card" role="status"><h2 className="text-2xl">Richiesta ricevuta</h2><p className="mt-2">Un operatore SubZero Lab ti scriverà su Instagram. Non hai ancora effettuato un ordine.</p></div>;
  const field = (name: string, label: string, type = "text", auto = "off") =>
    <label htmlFor={`${id}-${name}`}>{label}<input id={`${id}-${name}`} name={name} type={type} autoComplete={auto} required maxLength={60} /></label>;
  return <form className="card grid gap-3" onSubmit={submit} onInput={e => { const r = Array.from(e.currentTarget.querySelectorAll<HTMLInputElement>("[required]")); setDone(r.filter(x => x.validity.valid).length / r.length); }} onFocus={() => { if (!started) { setStarted(true); track("FormStart"); } }}>
    <p className="badge">4 cover in sconto</p>
    <h2 className="text-2xl">Richiedi la tua offerta.</h2>
    <p className="text-sm">Lascia i tuoi contatti: ti scriviamo su Instagram per aiutarti a scegliere.</p>
    <div className="grid grid-cols-2 gap-2">{field("name", "Nome", "text", "given-name")}{field("surname", "Cognome", "text", "family-name")}</div>
    {field("instagram", "Tag Instagram (es. @iltuonome)")}
    <label htmlFor={`${id}-brand`}>Marca smartphone<select id={`${id}-brand`} name="brand" required value={brand} onChange={e => { setBrand(e.target.value); setModel(""); }}>
      <option value="">Scegli</option>{Object.keys(catalog).map(b => <option key={b}>{b}</option>)}<option value="Altro">Altra marca</option></select></label>
    {models.length > 0 && <label htmlFor={`${id}-model`}>Modello<select id={`${id}-model`} name="model" required value={model} onChange={e => setModel(e.target.value)}>
      <option value="">Scegli</option>{models.map(m => <option key={m}>{m}</option>)}<option value="altro">Non trovo il mio modello</option></select></label>}
    {manual && field("manual", "Modello smartphone")}
    <input name="website" tabIndex={-1} aria-hidden="true" autoComplete="off" className="hidden" />
    {state === "error" && <p role="alert" className="font-bold text-[#ff8a75]">{msg}</p>}
    <button className={`cta ${done === 1 ? "ready" : ""}`} disabled={state === "loading"}>
      <i style={{ width: `${done * 100}%` }} /><em aria-hidden="true" />
      <span>{state === "loading" ? "Invio in corso…" : "Ricevi la mia offerta"}</span><b aria-hidden="true">→</b>
    </button>
    <p className="text-xs muted" aria-hidden="true">{done === 1 ? "Carica completa: invia!" : `Carica il pulsante compilando i campi: ${Math.round(done * 100)}%`}</p>
    <p className="text-xs">Compilando il modulo non effettui nessun ordine. <a className="underline" href="/privacy">Privacy Policy</a></p>
  </form>;
}
