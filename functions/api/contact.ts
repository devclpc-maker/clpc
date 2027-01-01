interface Env {
  NEWSLETTER_DB: D1Database;
  RESEND_API_KEY: string;
  NEWSLETTER_FROM?: string;
  CONTACT_TO?: string;
  RATE_LIMIT_HMAC_SECRET?: string;
}

const responseHeaders = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "no-referrer",
  "Strict-Transport-Security": "max-age=31536000",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Content-Security-Policy": "default-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: responseHeaders });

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
  return JSON.parse(new TextDecoder().decode(bytes)) as Record<string, unknown>;
}

async function consumeLimit(db: D1Database, key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const row = await db.prepare(`INSERT INTO newsletter_rate_limits (bucket_key,request_count,window_started_at)
    VALUES (?,1,?) ON CONFLICT(bucket_key) DO UPDATE SET
    request_count=CASE WHEN newsletter_rate_limits.window_started_at <= ? THEN 1 ELSE newsletter_rate_limits.request_count+1 END,
    window_started_at=CASE WHEN newsletter_rate_limits.window_started_at <= ? THEN excluded.window_started_at ELSE newsletter_rate_limits.window_started_at END
    RETURNING request_count`)
    .bind(key, now, now - windowMs, now - windowMs)
    .first<{ request_count: number }>();
  return Boolean(row && row.request_count <= limit);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]!);
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.NEWSLETTER_DB || !env.RESEND_API_KEY) {
    return json({ error: "El servicio de contacto no está disponible temporalmente." }, 503);
  }

  const url = new URL(request.url);
  const origin = request.headers.get("origin");
  if (url.protocol !== "https:" || !origin || origin !== url.origin) {
    return json({ error: "Origen de solicitud no permitido." }, 403);
  }
  const contentType = (request.headers.get("content-type") || "").split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return json({ error: "Tipo de contenido no permitido." }, 415);
  }

  let body: Record<string, unknown>;
  try {
    body = await readLimitedJson(request, 8192);
  } catch {
    return json({ error: "Solicitud inválida o demasiado grande." }, 400);
  }

  // Honeypot: respond successfully without processing automated submissions.
  if (typeof body.website === "string" && body.website.trim()) return json({ ok: true });

  const name = typeof body.name === "string" ? body.name.replace(/[\u0000-\u001F\u007F]/g, " ").trim() : "";
  const organization = typeof body.organization === "string" ? body.organization.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const allowedTopics = new Set([
    "Incorporación / Socios",
    "Mesas de Trabajo",
    "Prensa / Comunicaciones",
    "Operaciones Portuarias",
    "Otro",
  ]);

  if (name.length < 2 || name.length > 100) return json({ error: "Ingresa un nombre válido." }, 400);
  if (organization.length > 120) return json({ error: "El nombre de la empresa es demasiado extenso." }, 400);
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "Ingresa un correo electrónico válido." }, 400);
  }
  if (!allowedTopics.has(topic)) return json({ error: "Selecciona un motivo de contacto válido." }, 400);
  if (message.length < 10 || message.length > 5000) {
    return json({ error: "El mensaje debe tener entre 10 y 5.000 caracteres." }, 400);
  }

  try {
    const ip = request.headers.get("cf-connecting-ip") || "unknown";
    const [ipHash, emailHash] = await Promise.all([
      hmacRateKey(env.RATE_LIMIT_HMAC_SECRET, `contact:ip:${ip}`),
      hmacRateKey(env.RATE_LIMIT_HMAC_SECRET, `contact:email:${email}`),
    ]);

    if (!await consumeLimit(env.NEWSLETTER_DB, `contact:ip:${ipHash}`, 5, 900000)) {
      return json({ error: "Has enviado demasiados mensajes. Espera unos minutos e inténtalo nuevamente." }, 429);
    }
    if (!await consumeLimit(env.NEWSLETTER_DB, `contact:email:${emailHash}`, 3, 3600000)) {
      return json({ error: "Se alcanzó el límite de mensajes para este correo. Inténtalo más tarde." }, 429);
    }

    await pruneRateLimits(env.NEWSLETTER_DB);
  } catch (error) {
    console.error("Contact rate limit failed", error);
    return json({ error: "No fue posible procesar el mensaje en este momento." }, 503);
  }

  const safeName = escapeHtml(name);
  const safeOrganization = escapeHtml(organization || "No indicada");
  const safeEmail = escapeHtml(email);
  const safeTopic = escapeHtml(topic);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `clpc-contact-${crypto.randomUUID()}`,
      },
      body: JSON.stringify({
        from: env.NEWSLETTER_FROM || "Boletín CLPC <boletin@mail.clpc.cl>",
        to: [env.CONTACT_TO || "contacto@clpc.cl"],
        reply_to: email,
        subject: `[Web CLPC] ${topic} - ${name}`,
        html: `<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#172033;line-height:1.6"><h1>Nuevo mensaje desde clpc.cl</h1><p><strong>Nombre:</strong> ${safeName}</p><p><strong>Empresa o institución:</strong> ${safeOrganization}</p><p><strong>Correo:</strong> ${safeEmail}</p><p><strong>Motivo:</strong> ${safeTopic}</p><hr><p><strong>Mensaje:</strong></p><p>${safeMessage}</p></div>`,
        text: `Nuevo mensaje desde clpc.cl\n\nNombre: ${name}\nEmpresa o institución: ${organization || "No indicada"}\nCorreo: ${email}\nMotivo: ${topic}\n\nMensaje:\n${message}`,
      }),
    });

    if (!resendResponse.ok) {
      console.error("Contact email provider failed", resendResponse.status, await resendResponse.text());
      return json({ error: "No pudimos enviar el mensaje. Inténtalo nuevamente más tarde." }, 502);
    }
  } catch (error) {
    console.error("Contact email delivery failed", error);
    return json({ error: "No pudimos enviar el mensaje. Inténtalo nuevamente más tarde." }, 502);
  }

  return json({ ok: true, message: "Mensaje enviado correctamente. Nos pondremos en contacto contigo pronto." });
};
