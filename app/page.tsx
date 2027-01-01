import LeadForm from "@/components/lead-form";
import Fx from "@/components/fx";
import { offer } from "@/lib/offer";
import { covers, img } from "@/lib/covers";
const site = "https://subzerolab.store";
const logo = <img src={`${site}/cdn/shop/files/SubZero_lab_logo_8deb0e6c-b53a-4c10-b227-505f4947a7b0.png?v=1745635892&width=300`} alt="SubZero Lab" width={100} height={67} className="w-[100px] h-auto" />;
const Kinetic = ({ a, b }: { a: string; b: string }) => <div className="kinetic" data-fx><p>{`${a} ✦ `.repeat(20)}</p><p className="rev">{`${b} ✦ `.repeat(20)}</p></div>;
const stops = [["1", "Lascia i dati", "Nome, tag Instagram e modello del telefono."], ["2", "Ti scriviamo", "Ti mandiamo un messaggio su Instagram."], ["✕", "Il bottino", "Scegli la cover e completi l’ordine."]];
const faq = [["Quando arriva?", "Preparazione in 2-5 giorni, poi il corriere consegna in 24/48h dal ritiro."], ["Come pago?", "Alla consegna, oppure con carta o PayPal."], ["E se non va bene?", "Puoi richiedere il reso secondo la policy di recesso. Scrivici a subzerolab.info@gmail.com."]];
export default function Page() {
  return <main>
    <Fx />
    <p className="bar sticky top-0 z-40 text-center text-xs font-semibold p-2 text-[#5cc8ff]">4 COVER IN SCONTO SU SUBZERO LAB</p>
    <div className="bg-[#eef3ff] py-1 flex justify-center">{logo}</div>
    <header className="wrap grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
      <div><h1 className="text-5xl sm:text-6xl lg:text-7xl"><span className="rise">La cover</span><span className="rise">che</span><span className="rise grad">parla di te.</span></h1>
        <p className="mt-4 text-lg">Shiva e Sfera Ebbasta: 4 cover in sconto. Lascia il tuo tag e ti scriviamo.</p></div>
      <LeadForm id="hero" />
    </header>
    <Kinetic a="Stampa HD" b="Paga alla consegna" />
    <section className="wrap"><h2>Ora in sconto.</h2><div className="mt-6">{offer.map(([name, was, now, slug, pic]) => {
      const row = <><img src={img(pic, 200)} alt="" width={76} height={102} loading="lazy" /><b>{name}</b>{now && <span><s>€{was}</s> <strong>€{now}</strong> ↗</span>}</>;
      return slug ? <a key={name} data-fx className="deal reveal" href={`${site}/products/${slug}`} target="_blank" rel="noopener">{row}</a> : <div key={name} data-fx className="deal reveal">{row}</div>;
    })}</div></section>
    <section className="wrap text-center"><h2>Il tuo stile. Le tue regole.</h2><p className="muted mt-3">Rap, trap, motori o la tua foto. Tocca una cover per vederla sullo store.</p></section>
    <div className="marquee"><div className="track">{[...covers, ...covers].map(([f, slug, name], n) => {
      const copy = n >= covers.length;
      return <a key={n} className="cover" href={`${site}/products/${slug}`} target="_blank" rel="noopener" aria-hidden={copy} tabIndex={copy ? -1 : 0}><img src={img(f)} alt={name} width={140} height={190} /><span>{name} ↗</span></a>;
    })}</div></div>
    <section className="scene" data-fx="pin"><div className="stage">
      <h2>Bella da vedere. Fatta per essere usata.</h2>
      <div className="rig" aria-hidden="true">
        <div className="layer back"><img src={img(covers[0][0], 400)} alt="" loading="lazy" /></div>
        <div className="layer mid"><em /><span className="chip">{logo}</span></div>
      </div>
      <ol><li><b>La cover</b> Stampa in alta definizione.</li><li><b>Il tuo iPhone</b> Bordi rialzati per fotocamere e schermo.</li></ol>
    </div></section>
    <section className="wrap"><h2 className="text-center">La mappa per la tua cover</h2>
      <div className="map" data-fx>
        <svg viewBox="0 0 100 660" preserveAspectRatio="none" aria-hidden="true"><path className="base" d="M25 50C75 50 75 130 75 270C25 270 25 350 25 490" /><path className="lit" d="M25 50C75 50 75 130 75 270C25 270 25 350 25 490" /></svg>
        <span className="van" aria-hidden="true"><svg viewBox="0 0 46 28"><path d="M2 3h27v19H2zM29 8h8l7 8v6H29z" fill="#eef3ff" /><path d="M32 11h4l4 5h-8z" fill="#0e1b4d" /><path d="M2 14h27v3H2z" fill="#2b7fff" /><g fill="#04101f" stroke="#5cc8ff" strokeWidth="2"><circle cx="11" cy="22" r="4.5" /><circle cx="35" cy="22" r="4.5" /></g></svg></span>
        {stops.map(([n, t, d]) => <div key={n} className="stop"><i>{n}</i><h3>{t}</h3><p className="muted">{d}</p></div>)}
      </div></section>
    <Kinetic a="Spedizione tracciata" b="Cover con la tua foto" />
    <section className="wrap"><h2>Acquistare è semplice.</h2>
      <div className="mt-6">{faq.map(([q, a]) => <details key={q} name="faq" data-fx className="reveal"><summary>{q}</summary><p className="muted">{a}</p></details>)}</div>
      <a className="inline-block mt-4 underline" href={`${site}/policies/refund-policy`}>Condizioni di reso complete</a></section>
    {/* Recensioni: solo testimonianze autentiche e verificabili */}
    <section className="wrap grid gap-10 md:grid-cols-2 md:items-center"><div data-fx className="reveal"><h2 className="!text-5xl md:!text-6xl">La tua prossima cover <span className="grad">ti aspetta.</span></h2><p className="mt-4">4 cover sono in sconto. Ti aiutiamo a trovare quella giusta per il tuo telefono.</p></div><LeadForm id="final" /></section>
    <footer className="foot text-sm"><div className="wrap flex flex-wrap gap-x-6 gap-y-3"><div className="w-full"><div className="chip">{logo}</div></div>
      {([["Instagram", "https://www.instagram.com/subzerolab.store/", <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>],
        ["TikTok", "https://www.tiktok.com/@subzerolab", <path d="M14 3v12a4 4 0 1 1-4-4M14 3c.5 3 2.5 5 5.5 5" />]] as const).map(([t, h, icon]) =>
        <a key={t} href={h} aria-label={t} title={t} className="social"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg></a>)}
      <p className="w-full">© 2027 SubZero Lab</p></div></footer>
  </main>;
}
