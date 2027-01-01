interface Env { NEWSLETTER_DB: D1Database; RESEND_API_KEY: string; NEWSLETTER_FROM?: string; }

const securityHeaders = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  "Strict-Transport-Security": "max-age=31536000",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
};

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]!);

const page = (title: string, message: string, success = true) =>
  new Response(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title} | CLPC</title><body style="margin:0;background:#f8fafc;font:16px Arial,sans-serif;color:#172033"><main style="max-width:560px;margin:12vh auto;padding:36px;background:white;border:1px solid #e2e8f0;border-radius:18px;text-align:center"><h1 style="color:#232b76">${title}</h1><p style="line-height:1.7">${message}</p><a href="https://www.clpc.cl" style="display:inline-block;margin-top:18px;padding:12px 20px;background:#7bb82d;color:#101828;text-decoration:none;border-radius:8px;font-weight:bold">Volver a clpc.cl</a></main></body></html>`, {
    status: success ? 200 : 400,
    headers: securityHeaders,
  });

async function sha256(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

async function readLimitedBody(request: Request, maxBytes: number): Promise<string> {
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > maxBytes || !request.body) throw new Error("invalid_size");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      throw new Error("invalid_size");
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

const validToken = (token: string) => /^[0-9a-f-]{36}\.[0-9a-f-]{36}$/i.test(token);

export const onRequestGet: PagesFunction<Env> = async ({ request }) => {
  const token = new URL(request.url).searchParams.get("token") || "";
  if (!validToken(token)) {
    return page("Enlace inválido", "El enlace de confirmación no es válido o está incompleto.", false);
  }

  // GET only displays a confirmation step. Link scanners and email previews must not
  // activate subscriptions; the state change happens exclusively after an explicit POST.
  const safeToken = escapeHtml(token);
  return new Response(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Confirmar suscripción | CLPC</title><body style="margin:0;background:#f8fafc;font:16px Arial,sans-serif;color:#172033"><main style="max-width:560px;margin:12vh auto;padding:36px;background:white;border:1px solid #e2e8f0;border-radius:18px;text-align:center"><h1 style="color:#232b76">Confirma tu suscripción</h1><p style="line-height:1.7">Para completar tu inscripción al Boletín Informativo de la Comunidad Logística Portuaria de Coquimbo, confirma que deseas recibir nuestros correos.</p><form method="post" action="/api/newsletter/confirm"><input type="hidden" name="token" value="${safeToken}"><button type="submit" style="margin-top:18px;padding:12px 20px;background:#7bb82d;color:#101828;border:0;border-radius:8px;font-weight:bold;cursor:pointer">Confirmar suscripción</button></form><p><a href="https://www.clpc.cl">Volver a clpc.cl</a></p></main></body></html>`, { headers: securityHeaders });
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.NEWSLETTER_DB || !env.RESEND_API_KEY) {
    return page("Servicio no disponible", "No fue posible procesar la confirmación. Inténtalo más tarde.", false);
  }

  const url = new URL(request.url);
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  const fetchSite = request.headers.get("sec-fetch-site");

  // Validate same-origin submissions. Some browser/privacy configurations omit
  // Origin on a top-level form POST; in that case, accept only a same-origin
  // Referer. Never accept a conflicting Origin or cross-site Fetch Metadata.
  let sourceMatches = false;
  if (origin) {
    try {
      sourceMatches = new URL(origin).origin === url.origin;
    } catch {
      sourceMatches = false;
    }
  } else if (referer) {
    try {
      sourceMatches = new URL(referer).origin === url.origin;
    } catch {
      sourceMatches = false;
    }
  }

  if (url.protocol !== "https:" || !sourceMatches || (fetchSite && fetchSite !== "same-origin")) {
    return page("Solicitud no permitida", "No fue posible validar el origen de la solicitud.", false);
  }
  const contentType = (request.headers.get("content-type") || "").split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/x-www-form-urlencoded") {
    return page("Solicitud inválida", "Vuelve a abrir el enlace desde el correo de confirmación.", false);
  }

  let form: URLSearchParams;
  try {
    form = new URLSearchParams(await readLimitedBody(request, 512));
  } catch {
    return page("Solicitud inválida", "No fue posible leer la confirmación.", false);
  }

  const token = form.get("token") || "";
  if (!validToken(token)) {
    return page("Enlace inválido", "El enlace de confirmación no es válido o está incompleto.", false);
  }

  const tokenHash = await sha256(token);
  const record = await env.NEWSLETTER_DB.prepare(
    "SELECT id,email,status,unsubscribe_token_hash,confirmation_expires_at FROM newsletter_subscribers WHERE confirmation_token_hash=?"
  ).bind(tokenHash).first<{ id: string; email: string; status: string; unsubscribe_token_hash: string; confirmation_expires_at: string | null }>();

  if (!record) return page("Enlace inválido o utilizado", "Este enlace ya fue utilizado o no está vigente. Puedes volver a suscribirte desde clpc.cl.", false);
  if (record.status !== "pending" || !record.confirmation_expires_at || Date.parse(record.confirmation_expires_at) <= Date.now()) {
    return page("Enlace expirado", "El enlace de confirmación venció. Puedes volver a suscribirte desde clpc.cl.", false);
  }

  const now = new Date().toISOString();
  const updated = await env.NEWSLETTER_DB.prepare(`UPDATE newsletter_subscribers SET status='active',confirmation_token_hash=NULL,
    confirmation_expires_at=NULL,confirmed_at=?,updated_at=? WHERE id=? AND status='pending'
    AND confirmation_token_hash=? AND confirmation_expires_at>?`).bind(now, now, record.id, tokenHash, now).run();

  if (!updated.meta.changes) {
    return page("Enlace ya utilizado", "La suscripción ya fue procesada. Si el correo quedó confirmado, no necesitas hacer nada más.");
  }

  const unsubscribeUrl = `${url.origin}/api/newsletter/unsubscribe?token=${encodeURIComponent(record.unsubscribe_token_hash)}`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#172033;line-height:1.6"><div style="background:#232b76;padding:28px;color:white"><strong style="font-size:22px">CLPC</strong><div>Comunidad Logística Portuaria de Coquimbo</div></div><div style="padding:28px;border:1px solid #e2e8f0"><h1 style="font-size:23px">¡Gracias por suscribirte!</h1><p>Tu suscripción al Boletín Informativo CLPC quedó confirmada.</p><p>Desde ahora recibirás noticias, actividades, avances y publicaciones de la Comunidad Logística Portuaria de Coquimbo.</p><p style="font-size:13px;color:#64748b">Si deseas dejar de recibir estos correos, <a href="${unsubscribeUrl}">puedes desuscribirte aquí</a>.</p></div></div>`;
  const text = `¡Gracias por suscribirte! Tu suscripción al Boletín Informativo CLPC quedó confirmada. Para desuscribirte: ${unsubscribeUrl}`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": `newsletter-welcome-${record.id}` },
      body: JSON.stringify({
        from: env.NEWSLETTER_FROM || "Boletín CLPC <boletin@mail.clpc.cl>",
        to: [record.email],
        subject: "¡Bienvenido/a al Boletín Informativo CLPC!",
        html,
        text,
        headers: { "List-Unsubscribe": `<${unsubscribeUrl}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      }),
    });
    if (!response.ok) console.error("Newsletter welcome email failed", response.status, await response.text());
  } catch (error) {
    console.error("Newsletter welcome email failed", error);
  }

  return page("¡Suscripción confirmada!", "Gracias por confirmar tu correo. Ya formas parte de la comunidad informativa CLPC.");
};
