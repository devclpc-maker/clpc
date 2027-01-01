interface Env { NEWSLETTER_DB: D1Database; RESEND_API_KEY: string; NEWSLETTER_FROM?: string; RATE_LIMIT_HMAC_SECRET?: string; }
const headers = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  "Strict-Transport-Security": "max-age=31536000",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Content-Security-Policy": "default-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers });
async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function hmacRateKey(secret: string | undefined, value: string): Promise<string> {
  if (!secret || secret.length < 32) throw new Error("RATE_LIMIT_HMAC_SECRET is not configured");
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return Array.from(new Uint8Array(signature), byte => byte.toString(16).padStart(2, "0")).join("");
}
async function pruneRateLimits(db: D1Database) {
  await db.prepare("DELETE FROM newsletter_rate_limits WHERE bucket_key IN (SELECT bucket_key FROM newsletter_rate_limits WHERE window_started_at < ? LIMIT 200)").bind(Date.now() - 86400000).run();
}
async function readLimitedJson(request: Request, maxBytes: number) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > maxBytes || !request.body) throw new Error("invalid_size");
  const reader = request.body.getReader(), chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) { await reader.cancel(); throw new Error("invalid_size"); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total); let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return JSON.parse(new TextDecoder().decode(bytes)) as { email?: unknown; website?: unknown };
}
async function consumeLimit(db: D1Database, key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const row = await db.prepare(`INSERT INTO newsletter_rate_limits (bucket_key,request_count,window_started_at)
    VALUES (?,1,?) ON CONFLICT(bucket_key) DO UPDATE SET
    request_count=CASE WHEN newsletter_rate_limits.window_started_at <= ? THEN 1 ELSE newsletter_rate_limits.request_count+1 END,
    window_started_at=CASE WHEN newsletter_rate_limits.window_started_at <= ? THEN excluded.window_started_at ELSE newsletter_rate_limits.window_started_at END
    RETURNING request_count`).bind(key, now, now-windowMs, now-windowMs).first<{request_count:number}>();
  return Boolean(row && row.request_count <= limit);
}
async function sendEmail(env: Env, to: string, subject: string, html: string, text: string, key: string) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": key },
    body: JSON.stringify({ from: env.NEWSLETTER_FROM || "Boletín CLPC <boletin@mail.clpc.cl>", to: [to], subject, html, text }),
  });
  if (!response.ok) throw new Error(`Resend respondió ${response.status}`);
}
export const onRequestPost: PagesFunction<Env> = async ({request,env}) => {
  if (!env.NEWSLETTER_DB || !env.RESEND_API_KEY) return json({error:"El servicio de suscripción aún no está configurado."},503);
  const url = new URL(request.url), origin = request.headers.get("origin");
  if (url.protocol !== "https:" || !origin || origin !== url.origin) return json({error:"Origen de solicitud no permitido."},403);
  const contentType = (request.headers.get("content-type") || "").split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/json") return json({error:"Tipo de contenido no permitido."},415);
  let body: {email?:unknown;website?:unknown};
  try { body = await readLimitedJson(request,2048); }
  catch { return json({error:"Solicitud inválida o demasiado grande."},400); }
  if (typeof body.website === "string" && body.website.trim()) return json({ok:true});
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({error:"Ingresa un correo electrónico válido."},400);
  try {
    const ip = request.headers.get("cf-connecting-ip") || "unknown";
    const [ipHash,emailHash] = await Promise.all([hmacRateKey(env.RATE_LIMIT_HMAC_SECRET, `newsletter:ip:${ip}`),hmacRateKey(env.RATE_LIMIT_HMAC_SECRET, `newsletter:email:${email}`)]);
    if (!await consumeLimit(env.NEWSLETTER_DB,`sub:ip:${ipHash}`,5,900000)) return json({error:"Demasiados intentos. Espera unos minutos e inténtalo nuevamente."},429);
    if (!await consumeLimit(env.NEWSLETTER_DB,`sub:email:${emailHash}`,3,3600000)) return json({error:"Se alcanzó el límite de solicitudes para este correo. Inténtalo más tarde."},429);
    await pruneRateLimits(env.NEWSLETTER_DB);
  } catch (error) {
    console.error("Newsletter rate limit failed",error);
    return json({error:"No fue posible procesar la solicitud en este momento."},503);
  }
  const existing = await env.NEWSLETTER_DB.prepare("SELECT status FROM newsletter_subscribers WHERE email=?").bind(email).first<{status:string}>();
  if (existing?.status === "active") return json({ok:true,message:"Este correo ya está suscrito al boletín."});
  const id=crypto.randomUUID(), confirmationToken=`${crypto.randomUUID()}.${crypto.randomUUID()}`, unsubscribeToken=`${crypto.randomUUID()}.${crypto.randomUUID()}`;
  const confirmationHash=await sha256(confirmationToken), unsubscribeHash=await sha256(unsubscribeToken);
  const now=new Date(), nowIso=now.toISOString(), expires=new Date(now.getTime()+86400000).toISOString();
  await env.NEWSLETTER_DB.prepare(`INSERT INTO newsletter_subscribers
    (id,email,status,confirmation_token_hash,unsubscribe_token_hash,confirmation_expires_at,created_at,updated_at)
    VALUES (?,?,'pending',?,?,?,?,?) ON CONFLICT(email) DO UPDATE SET status='pending',
    confirmation_token_hash=excluded.confirmation_token_hash,unsubscribe_token_hash=excluded.unsubscribe_token_hash,
    confirmation_expires_at=excluded.confirmation_expires_at,updated_at=excluded.updated_at,unsubscribed_at=NULL`)
    .bind(id,email,confirmationHash,unsubscribeHash,expires,nowIso,nowIso).run();
  const confirmUrl=`${url.origin}/api/newsletter/confirm?token=${encodeURIComponent(confirmationToken)}`;
  const html=`<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#172033;line-height:1.6"><div style="background:#232b76;padding:28px;color:white"><strong style="font-size:22px">CLPC</strong><div>Comunidad Logística Portuaria de Coquimbo</div></div><div style="padding:28px;border:1px solid #e2e8f0"><h1 style="font-size:23px">Confirma tu suscripción</h1><p>Gracias por tu interés en recibir el Boletín Informativo CLPC.</p><p>Confirma tu correo haciendo clic en el siguiente botón:</p><p style="margin:28px 0"><a href="${confirmUrl}" style="background:#7bb82d;color:#101828;text-decoration:none;font-weight:bold;padding:13px 22px;border-radius:8px;display:inline-block">Confirmar suscripción</a></p><p style="font-size:13px;color:#64748b">Este enlace vence en 24 horas. Si no solicitaste esta suscripción, ignora este mensaje.</p></div></div>`;
  const text=`Confirma tu suscripción al Boletín CLPC dentro de 24 horas: ${confirmUrl}\nSi no solicitaste esta suscripción, ignora este mensaje.`;
  try { await sendEmail(env,email,"Confirma tu suscripción al Boletín CLPC",html,text,`newsletter-confirm-${confirmationHash}`); }
  catch(error) { console.error("Newsletter confirmation email failed",error); return json({error:"No pudimos enviar el correo de confirmación. Inténtalo nuevamente más tarde."},502); }
  return json({ok:true,message:"Te enviamos un correo para confirmar tu suscripción."});
};
