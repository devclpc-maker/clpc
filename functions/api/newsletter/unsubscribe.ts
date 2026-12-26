interface Env { NEWSLETTER_DB: D1Database; }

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

const page = (title: string, message: string, success = true) =>
  new Response(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title} | CLPC</title><body style="margin:0;background:#f8fafc;font:16px Arial,sans-serif;color:#172033"><main style="max-width:560px;margin:12vh auto;padding:36px;background:white;border:1px solid #e2e8f0;border-radius:18px;text-align:center"><h1 style="color:#232b76">${title}</h1><p style="line-height:1.7">${message}</p><a href="https://www.clpc.cl" style="display:inline-block;margin-top:18px;padding:12px 20px;background:#7bb82d;color:#101828;text-decoration:none;border-radius:8px;font-weight:bold">Volver a clpc.cl</a></main></body></html>`, {
    status: success ? 200 : 400,
    headers: securityHeaders,
  });

export const onRequestGet: PagesFunction<Env> = async ({ request }) => {
  const token = new URL(request.url).searchParams.get("token") || "";
  if (!/^[a-f0-9]{64}$/.test(token)) {
    return page("Enlace inválido", "El enlace de desuscripción no es válido.", false);
  }

  const action = `/api/newsletter/unsubscribe?token=${encodeURIComponent(token)}`;
  return new Response(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Desuscribirse | CLPC</title><body style="margin:0;background:#f8fafc;font:16px Arial,sans-serif;color:#172033"><main style="max-width:560px;margin:12vh auto;padding:36px;background:white;border:1px solid #e2e8f0;border-radius:18px;text-align:center"><h1 style="color:#232b76">¿Deseas desuscribirte?</h1><p style="line-height:1.7">Confirma si ya no deseas recibir el Boletín Informativo de la Comunidad Logística Portuaria de Coquimbo.</p><form method="post" action="${action}"><button type="submit" style="margin-top:18px;padding:12px 20px;background:#232b76;color:white;border:0;border-radius:8px;font-weight:bold;cursor:pointer">Confirmar desuscripción</button></form><p><a href="https://www.clpc.cl">Volver a clpc.cl</a></p></main></body></html>`, {
    headers: securityHeaders,
  });
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.NEWSLETTER_DB) {
    return page("Servicio no disponible", "No fue posible procesar la desuscripción. Inténtalo más tarde.", false);
  }

  const token = new URL(request.url).searchParams.get("token") || "";
  if (!/^[a-f0-9]{64}$/.test(token)) {
    return page("Enlace inválido", "El enlace de desuscripción no es válido.", false);
  }

  const now = new Date().toISOString();
  const result = await env.NEWSLETTER_DB.prepare(
    "UPDATE newsletter_subscribers SET status='unsubscribed',confirmation_token_hash=NULL,unsubscribed_at=?,updated_at=? WHERE unsubscribe_token_hash=? AND status!='unsubscribed'"
  ).bind(now, now, token).run();

  if (!result.meta.changes) {
    return page("Sin cambios", "Este correo ya estaba desuscrito o el enlace ya no está vigente.");
  }

  return page("Desuscripción realizada", "Tu correo fue retirado del boletín CLPC. No recibirás nuevos envíos.");
};
