interface Env { NEWSLETTER_DB: D1Database; RESEND_API_KEY: string; NEWSLETTER_FROM?: string; }
const page=(title:string,message:string,success=true)=>new Response(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title} | CLPC</title><body style="margin:0;background:#f8fafc;font:16px Arial,sans-serif;color:#172033"><main style="max-width:560px;margin:12vh auto;padding:36px;background:white;border:1px solid #e2e8f0;border-radius:18px;text-align:center"><h1 style="color:#232b76">${title}</h1><p style="line-height:1.7">${message}</p><a href="https://www.clpc.cl" style="display:inline-block;margin-top:18px;padding:12px 20px;background:#7bb82d;color:#101828;text-decoration:none;border-radius:8px;font-weight:bold">Volver a clpc.cl</a></main></body></html>`,{status:success?200:400,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","X-Frame-Options":"DENY","Referrer-Policy":"no-referrer","Strict-Transport-Security":"max-age=31536000","Permissions-Policy":"camera=(), microphone=(), geolocation=(), payment=()","Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"}});
async function hash(value:string){const d=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(value));return Array.from(new Uint8Array(d),b=>b.toString(16).padStart(2,"0")).join("");}
export const onRequestGet:PagesFunction<Env>=async({request,env})=>{
  if(!env.NEWSLETTER_DB)return page("Servicio no disponible","No fue posible procesar la confirmación. Inténtalo más tarde.",false);
  const token=new URL(request.url).searchParams.get("token")||"";
  if(!token||token.length>100)return page("Enlace inválido","El enlace de confirmación no es válido o está incompleto.",false);
  const tokenHash=await hash(token);
  const record=await env.NEWSLETTER_DB.prepare(`SELECT id,email,status,unsubscribe_token_hash,confirmation_expires_at FROM newsletter_subscribers WHERE confirmation_token_hash=?`)
    .bind(tokenHash).first<{id:string,email:string,status:string,unsubscribe_token_hash:string,confirmation_expires_at:string|null}>();
  if(!record)return page("Enlace inválido o utilizado","Este enlace ya fue utilizado o no está vigente. Puedes volver a suscribirte desde clpc.cl.",false);
  if(record.status==="active")return page("¡Suscripción confirmada!","Tu correo ya está confirmado. Gracias por formar parte de la comunidad informativa CLPC.");
  if(record.status!=="pending"||!record.confirmation_expires_at||Date.parse(record.confirmation_expires_at)<=Date.now())
    return page("Enlace expirado","El enlace de confirmación venció. Puedes volver a suscribirte desde clpc.cl.",false);
  const now=new Date().toISOString();
  const updated=await env.NEWSLETTER_DB.prepare(`UPDATE newsletter_subscribers SET status='active',confirmation_token_hash=NULL,
    confirmation_expires_at=NULL,confirmed_at=?,updated_at=? WHERE id=? AND status='pending'
    AND confirmation_token_hash=? AND confirmation_expires_at>?`).bind(now,now,record.id,tokenHash,now).run();
  if(!updated.meta.changes)return page("Enlace ya utilizado","La suscripción ya fue procesada. Si el correo quedó confirmado, no necesitas hacer nada más.");
  const unsubscribeUrl=`${new URL(request.url).origin}/api/newsletter/unsubscribe?token=${encodeURIComponent(record.unsubscribe_token_hash)}`;
  const html=`<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#172033;line-height:1.6"><div style="background:#232b76;padding:28px;color:white"><strong style="font-size:22px">CLPC</strong><div>Comunidad Logística Portuaria de Coquimbo</div></div><div style="padding:28px;border:1px solid #e2e8f0"><h1 style="font-size:23px">¡Gracias por suscribirte!</h1><p>Tu suscripción al Boletín Informativo CLPC quedó confirmada.</p><p>Desde ahora recibirás noticias, actividades, avances y publicaciones de la Comunidad Logística Portuaria de Coquimbo.</p><p style="font-size:13px;color:#64748b">Si deseas dejar de recibir estos correos, <a href="${unsubscribeUrl}">puedes desuscribirte aquí</a>.</p></div></div>`;
  const text=`¡Gracias por suscribirte! Tu suscripción al Boletín Informativo CLPC quedó confirmada. Para desuscribirte: ${unsubscribeUrl}`;
  try{
    const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,"Content-Type":"application/json","Idempotency-Key":`newsletter-welcome-${record.id}`},
      body:JSON.stringify({from:env.NEWSLETTER_FROM||"Boletín CLPC <boletin@mail.clpc.cl>",to:[record.email],subject:"¡Bienvenido/a al Boletín Informativo CLPC!",html,text,
        headers:{"List-Unsubscribe":`<${unsubscribeUrl}>`,"List-Unsubscribe-Post":"List-Unsubscribe=One-Click"}})});
    if(!response.ok)console.error("Newsletter welcome email failed",response.status,await response.text());
  }catch(error){console.error("Newsletter welcome email failed",error);}
  return page("¡Suscripción confirmada!","Gracias por confirmar tu correo. Ya formas parte de la comunidad informativa CLPC.");
};
