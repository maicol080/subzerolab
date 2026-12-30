const hits = new Map<string, number[]>(), seen = new Map<string, number>();
const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });
export async function POST(req: Request) {
  // In memoria: vale per singola istanza. In produzione serverless usare uno store condiviso.
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local", now = Date.now();
  const recent = (hits.get(ip) ?? []).filter(t => now - t < 600_000);
  if (recent.length >= 8) return fail("Troppi tentativi. Riprova tra qualche minuto.", 429);
  hits.set(ip, [...recent, now]);
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return fail("Dati non validi.", 400);
  if (b.website) return fail("Richiesta rifiutata.", 400);
  const s = (k: string) => (typeof b[k] === "string" ? b[k].trim().slice(0, 60) : "");
  const [name, surname, brand, model] = ["name", "surname", "brand", "model"].map(s);
  let phone = s("phone").replace(/[^\d+]/g, "").replace(/^00/, "+");
  if (!phone.startsWith("+")) phone = "+39" + phone;
  if (!name || !surname || !brand || !model) return fail("Compila tutti i campi.", 422);
  if (!/^\+\d{9,15}$/.test(phone) || (phone.startsWith("+39") && !/^\+393\d{8,9}$/.test(phone))) return fail("Controlla il numero WhatsApp.", 422);
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return fail("Invio non disponibile: il servizio non è configurato. Scrivici a subzerolab.info@gmail.com.", 503);
  const key = `${phone}|${brand}|${model}`;
  if (now - (seen.get(key) ?? 0) < 600_000) return Response.json({ ok: true, duplicate: true });
  seen.set(key, now);
  try {
    const r = await fetch(url, { method: "POST", signal: AbortSignal.timeout(8000),
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET ?? ""}` },
      body: JSON.stringify({ name, surname, phone, brand, model, marketing: b.marketing === "on", utm: b.utm, form: s("form"), createdAt: new Date(now).toISOString() }) });
    if (!r.ok) throw new Error(`webhook ${r.status}`);
    return Response.json({ ok: true });
  } catch (e) {
    seen.delete(key);
    console.error("lead delivery failed", e instanceof Error ? e.message : "");
    return fail("Non siamo riusciti a registrare la richiesta. Riprova.", 502);
  }
}
