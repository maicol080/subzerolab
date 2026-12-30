import LeadForm from "@/components/lead-form";
const site = "https://subzerolab.store", cdn = site + "/cdn/shop/files/";
const imgs = ["E537D68B-C9A1-4052-9437-5B216F349E58.jpg?v=1776302178", "IMG-2504.png?v=1786484252", "4D1A5542-CD39-4E3F-88EE-053E828EE6D0.jpg?v=1744938962", "1A3D19AC-C5C0-448D-8B7A-1D5918B948B4.jpg?v=1745639774", "04a216a9-a51a-4bc2-b018-76547a5154a4.png?v=1784380166", "IMG-5125.jpg?v=1769029437", "IMG-1470.png?v=1784324559", "IMG-5131.jpg?v=1769030100", "2F3D5BEF-5EAA-4940-9868-8BC288508E7B.png?v=1750851185", "IMG-4847.jpg?v=1790429240", "FC86B591-13FF-4035-AE9A-C678AA096A14.png?v=1758194552", "FFDADFC7-202F-4B16-9F62-C6B94D38BA24.png?v=1746304058", "E8F806C9-208F-46E7-8FB5-9B7CBB61AC10.png?v=1745639713", "D37ECE4D-3067-4469-920C-4B46EFCCC226.png?v=1745639712", "0CC54134-DEF8-4E13-9676-FFBA22047A3C.png?v=1745639774", "file_0000000091c481f5bc55847c1ec4f74c.png?v=1788863519", "IMG-20260908-WA0045.jpg?v=1788864317"];
const H = ({ children }: { children: string }) => <h2 className="text-3xl md:text-4xl mb-4">{children}</h2>;
const Cards = ({ items }: { items: string[][] }) => <div className="grid gap-4 md:grid-cols-3">{items.map(([t, d]) => <div key={t} className="border-2 border-black bg-white text-black p-4"><h3 className="text-lg mb-2">{t}</h3><p>{d}</p></div>)}</div>;
export default function Page() {
  return <main>
    <p className="sticky top-0 z-40 bg-signal text-center font-mono text-xs font-bold p-2">VETRO TEMPERATO IN OMAGGIO CON LA COVER PER IPHONE</p>
    <div className="border-b-2 border-black bg-white py-1"><img src={`${cdn}SubZero_lab_logo_8deb0e6c-b53a-4c10-b227-505f4947a7b0.png?v=1745635892&width=300`} alt="SubZero Lab" width={120} height={80} className="w-[84px] h-auto mx-auto" /></div>
    <div className="bg-black text-white"><header className="wrap grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center !pt-5">
      <div><h1 className="text-4xl sm:text-5xl lg:text-6xl">La cover che parla di te.</h1>
        <p className="badge inline-block mt-4">VETRO IN OMAGGIO PER IPHONE*</p>
        <p className="mt-3 text-lg">Acquista la tua cover per iPhone e ricevi il vetro temperato in omaggio. I tuoi artisti o la tua foto.</p></div>
      <LeadForm id="hero" />
    </header></div>
    <ul className="bg-electric text-white font-mono text-xs font-bold flex flex-wrap justify-center gap-x-8 gap-y-2 p-4"><li>STAMPA HD</li><li>PAGAMENTO ALLA CONSEGNA</li><li>SPEDIZIONE TRACCIATA</li><li>COVER CON LA TUA FOTO</li></ul>
    <section className="wrap"><H>Il tuo stile. Le tue regole.</H><p className="max-w-xl">Rap, trap, motori e streetwear: scegli una grafica che ti rappresenta, oppure mandaci la tua foto. Prima della stampa la controlliamo a mano.</p>
      <div className="marquee mt-5"><div className="track">{[...imgs, ...imgs].map((i, n) => <img key={n} src={`${cdn}${i}&width=240`} width={110} height={144} alt={n < imgs.length ? `Cover SubZero Lab ${n + 1}` : ""} aria-hidden={n >= imgs.length} decoding="async" className="w-[110px] h-36 mr-3 shrink-0 object-cover border-2 border-black" />)}</div></div></section>
    <section className="bg-fog"><div className="wrap"><H>Bella da vedere. Fatta per essere usata.</H><Cards items={[["Stampa HD", "La tua grafica o la tua foto stampata in alta definizione."], ["Bordi rialzati", "Aiutano a proteggere fotocamere e schermo."], ["Per il tuo telefono", "Cover per iPhone, Samsung, Xiaomi, Redmi e Realme."]]} /></div></section>
    <section className="wrap"><H>In tre passaggi, sei a posto.</H><Cards items={[["01. Lascia i dati", "Nome, WhatsApp e modello del telefono."], ["02. Ti scriviamo", "Un operatore ti contatta su WhatsApp."], ["03. Scegli e ordina", "Scegli la cover e completi l’ordine. Il modulo da solo non è un acquisto."]]} /></section>
    <section className="bg-zinc text-white"><div className="wrap"><H>Acquistare è semplice.</H><Cards items={[["Spedizione", "Preparazione in 2-5 giorni. Poi il corriere consegna in 24/48h dal ritiro."], ["Pagamento", "Alla consegna, oppure con carta o PayPal."], ["Reso e assistenza", "Puoi richiedere il reso secondo la policy di recesso. Scrivici a subzerolab.info@gmail.com."]]} />
      <a className="inline-block mt-4 underline" href={`${site}/policies/refund-policy`}>Condizioni di reso complete</a></div></section>
    {/* Recensioni: aggiungere qui solo testimonianze autentiche e verificabili */}
    <section className="wrap grid gap-8 md:grid-cols-2 md:items-center"><div><H>La tua prossima cover ti aspetta.</H><p className="badge inline-block">VETRO IN OMAGGIO PER IPHONE*</p><p className="mt-3">Acquista la cover per iPhone e ricevi il vetro temperato in omaggio. Lascia i tuoi dati e ti aiutiamo a trovare quella giusta per il tuo smartphone.</p></div><LeadForm id="final" /></section>
    <footer className="bg-white text-black border-t-2 border-black text-sm"><div className="wrap flex flex-wrap gap-x-6 gap-y-3"><div className="w-full"><img src={`${cdn}SubZero_lab_logo_8deb0e6c-b53a-4c10-b227-505f4947a7b0.png?v=1745635892&width=300`} alt="SubZero Lab" width={120} height={80} className="w-[120px] h-auto mb-4" /></div>
      {[["Instagram", "https://www.instagram.com/subzerolab.store/"], ["TikTok", "https://www.tiktok.com/@subzerolab"], ["Contatti", site + "/pages/contact"], ["Privacy", "/privacy"], ["Privacy dello store e cookie", site + "/policies/privacy-policy"], ["Termini e condizioni", site + "/policies/terms-of-service"]].map(([t, h]) => <a key={t} href={h} className="underline">{t}</a>)}
      <p className="w-full">*Omaggio valido solo per iPhone, con l’acquisto di una cover. © 2026 SubZero Lab. Dati aziendali: [DA COMPLETARE]</p></div></footer>
  </main>;
}
