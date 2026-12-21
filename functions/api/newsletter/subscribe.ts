interface Env {
  NEWSLETTER_DB: D1Database;
  RESEND_API_KEY: string;
  NEWSLETTER_FROM?: string;
}
const corsHeaders = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: corsHeaders });
const encoder = new TextEncoder();
async function hash(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}
async function sendEmail(env: Env, to: string, subject: string, html: string, text: string, idempotencyKey: string) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": idempotencyKey },
    body: JSON.stringify({ from: env.NEWSLETTER_FROM || "Boletín CLPC <boletin@mail.clpc.cl>", to: [to], subject, html, text }),
  });
  if (!response.ok) throw new Error(`Resend respondió ${response.status}`);
}
export const onRequestPost: PagesFunction<Env> = async ({ request, env, waitUntil }) => {
  if (!env.NEWSLETTER_DB || !env.RESEND_API_KEY) return json({ error: "El servicio de suscripción aún no está configurado." }, 503);
  const origin = new URL(request.url).origin;
  let email = "";
  try {
    const body = await request.json() as { email?: string; website?: string };
    if (body.website) return json({ ok: true });
    email = String(body.email || "").trim().toLowerCase();
  } catch { return json({ error: "Solicitud inválida." }, 400); }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Ingresa un correo electrónico válido." }, 400);

  const existing = await env.NEWSLETTER_DB.prepare("SELECT status FROM newsletter_subscribers WHERE email = ?").bind(email).first<{status:string}>();
  if (existing?.status === "active") return json({ ok: true, message: "Este correo ya está suscrito al boletín." });
  const id = crypto.randomUUID();
  const confirmationToken = `${crypto.randomUUID()}.${crypto.randomUUID()}`;
  const unsubscribeToken = `${crypto.randomUUID()}.${crypto.randomUUID()}`;
  const confirmationHash = await hash(confirmationToken);
  const unsubscribeHash = await hash(unsubscribeToken);
  const now = new Date().toISOString();
  await env.NEWSLETTER_DB.prepare(`INSERT INTO newsletter_subscribers (id,email,status,confirmation_token_hash,unsubscribe_token_hash,created_at,updated_at)
    VALUES (?,?, 'pending', ?, ?, ?, ?)
    ON CONFLICT(email) DO UPDATE SET status='pending', confirmation_token_hash=excluded.confirmation_token_hash, unsubscribe_token_hash=excluded.unsubscribe_token_hash, updated_at=excluded.updated_at, unsubscribed_at=NULL`)
    .bind(id, email, confirmationHash, unsubscribeHash, now, now).run();
  const confirmUrl = `${origin}/api/newsletter/confirm?token=${encodeURIComponent(confirmationToken)}`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#172033;line-height:1.6"><div style="background:#232b76;padding:28px;border-radius:12px 12px 0 0;color:white"><strong style="font-size:22px">CLPC</strong><div>Comunidad Logística Portuaria de Coquimbo</div></div><div style="padding:28px;border:1px solid #e2e8f0;border-top:0;border-radius:0 0 12px 12px"><h1 style="font-size:23px">Confirma tu suscripción</h1><p>Gracias por tu interés en recibir el Boletín Informativo de la Comunidad Logística Portuaria de Coquimbo.</p><p>Para confirmar que deseas recibir noticias, actividades y novedades del sector logístico-portuario, haz clic en el siguiente botón:</p><p style="margin:28px 0"><a href="${confirmUrl}" style="background:#7bb82d;color:#101828;text-decoration:none;font-weight:bold;padding:13px 22px;border-radius:8px;display:inline-block">Confirmar suscripción</a></p><p style="font-size:13px;color:#64748b">Si no solicitaste esta suscripción, puedes ignorar este mensaje.</p></div></div>`;
  const text = `Gracias por tu interés en el Boletín Informativo CLPC. Confirma tu suscripción aquí: ${confirmUrl}\nSi no solicitaste esta suscripción, ignora este mensaje.`;
  try {
    await sendEmail(env, email, "Confirma tu suscripción al Boletín CLPC", html, text, `newsletter-confirm-${confirmationHash}`);
  } catch (error) {
    await env.NEWSLETTER_DB.prepare("DELETE FROM newsletter_subscribers WHERE email = ? AND status = 'pending'").bind(email).run();
    console.error("Newsletter confirmation email failed", error);
    return json({ error: "No pudimos enviar el correo de confirmación. Inténtalo nuevamente más tarde." }, 502);
  }
  return json({ ok: true, message: "Te enviamos un correo para confirmar tu suscripción." });
};
