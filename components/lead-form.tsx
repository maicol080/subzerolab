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
    const data = Object.fromEntries(Array.from(new FormData(e.currentTarget) as unknown as Iterable<[string, string]>));
    if (data.manual) data.model = data.manual;
    const utm = Object.fromEntries([...new URLSearchParams(location.search)].filter(([k]) => /^(utm_|fbclid|ttclid)/.test(k)));
    setState("loading");
    try {
      const r = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, utm, form: id }), signal: AbortSignal.timeout(12000) });
      const j = await r.json();
      if (!r.ok || !j.ok) throw new Error(j.error);
      setState("success"); if (!j.duplicate) track("Lead");
    } catch (err) {
      setMsg(err instanceof Error && err.name === "Error" && err.message ? err.message : "Invio non riuscito. Controlla la connessione e riprova.");
      setState("error"); track("FormError");
    }
  }
  if (state === "success") return <div className="card" role="status"><h2 className="text-2xl">Richiesta ricevuta</h2><p className="mt-2">Un operatore SubZero Lab ti ricontatterà su WhatsApp. Non hai ancora effettuato un ordine.</p></div>;
  const field = (name: string, label: string, type = "text", auto = "off") =>
    <label htmlFor={`${id}-${name}`}>{label}<input id={`${id}-${name}`} name={name} type={type} autoComplete={auto} required maxLength={60} /></label>;
  return <form className="card grid gap-3" onSubmit={submit} onInput={e => { const r = Array.from(e.currentTarget.querySelectorAll<HTMLInputElement>("[required]")); setDone(r.filter(x => x.validity.valid).length / r.length); }} onFocus={() => { if (!started) { setStarted(true); track("FormStart"); } }}>
    <p className="badge">Vetro in omaggio con la cover per iPhone*</p>
    <h2 className="text-2xl">Richiedi la tua offerta.</h2>
    <p className="text-sm">Lascia i tuoi contatti: ti ricontattiamo su WhatsApp per aiutarti a scegliere.</p>
    <div className="grid grid-cols-2 gap-2">{field("name", "Nome", "text", "given-name")}{field("surname", "Cognome", "text", "family-name")}</div>
    {field("phone", "Numero WhatsApp", "tel", "tel")}
    <label htmlFor={`${id}-brand`}>Marca smartphone<select id={`${id}-brand`} name="brand" required value={brand} onChange={e => { setBrand(e.target.value); setModel(""); }}>
      <option value="">Scegli</option>{Object.keys(catalog).map(b => <option key={b}>{b}</option>)}<option value="Altro">Altra marca</option></select></label>
    {models.length > 0 && <label htmlFor={`${id}-model`}>Modello<select id={`${id}-model`} name="model" required value={model} onChange={e => setModel(e.target.value)}>
      <option value="">Scegli</option>{models.map(m => <option key={m}>{m}</option>)}<option value="altro">Non trovo il mio modello</option></select></label>}
    {manual && field("manual", "Modello smartphone")}
    <input name="website" tabIndex={-1} aria-hidden="true" autoComplete="off" className="hidden" />
    <label className="check"><input type="checkbox" name="marketing" />Voglio ricevere offerte e novità (facoltativo)</label>
    {state === "error" && <p role="alert" className="font-bold text-[#ff8a75]">{msg}</p>}
    <button className={`cta ${done === 1 ? "ready" : ""}`} disabled={state === "loading"}>
      <i style={{ width: `${done * 100}%` }} /><em aria-hidden="true" />
      <span>{state === "loading" ? "Invio in corso…" : "Ricevi la mia offerta"}</span><b aria-hidden="true">→</b>
    </button>
    <p className="text-xs muted" aria-hidden="true">{done === 1 ? "Carica completa: invia!" : `Carica il pulsante compilando i campi: ${Math.round(done * 100)}%`}</p>
    <p className="text-xs">Compilando il modulo non effettui nessun ordine. <a className="underline" href="/privacy">Privacy Policy</a></p>
  </form>;
}
