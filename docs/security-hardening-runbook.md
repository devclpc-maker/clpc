# Operación de las correcciones de seguridad CLPC

Este documento acompaña la rama `security/plan-corrections-jan-2027`. Los cambios de código no deben llegar a producción hasta completar la configuración previa y las pruebas en Preview.

## 1. Secreto HMAC para límites de solicitudes

Los endpoints `/api/contact` y `/api/newsletter/subscribe` requieren la variable secreta `RATE_LIMIT_HMAC_SECRET`. El servicio falla de forma cerrada (HTTP 503) si falta o tiene menos de 32 caracteres.

1. Generar un secreto nuevo y aleatorio, por ejemplo con `openssl rand -hex 32`.
2. En Cloudflare Pages, proyecto `clpc`, agregar `RATE_LIMIT_HMAC_SECRET` como **Secret**, no como variable de texto.
3. Configurarlo en Preview y Production. No reutilizar una clave publicada en repositorios, tickets o chats.
4. No copiar el valor al repositorio ni a `wrangler.jsonc`.
5. Configurarlo antes de desplegar esta versión; sin él, los dos formularios rechazarán solicitudes.

El cambio de SHA-256 simple a HMAC cambia los identificadores de los buckets de rate limit. Los buckets antiguos no se reutilizan y se eliminan gradualmente por lotes.

## 2. Pruebas obligatorias en Preview

- Abrir un enlace de confirmación mediante GET y comprobar que solo muestra una pantalla con botón; el registro debe seguir en estado `pending`.
- Pulsar el botón y comprobar que POST cambia el estado a `active` y envía un único correo de bienvenida.
- Repetir POST y confirmar que no duplica la activación ni el correo.
- Verificar que GET del enlace de desuscripción solo muestra la pantalla y que POST explícito realiza la baja.
- Probar contacto y suscripción con el secreto HMAC configurado.
- Comprobar límites por IP/correo, respuesta 429 y recuperación al expirar la ventana.
- Comprobar que el formulario de contacto sigue entregando correo a la dirección configurada.
- Revisar que los registros de `newsletter_rate_limits` antiguos se eliminan en lotes de hasta 200 filas por solicitud válida.

## 3. Controles de cuenta y perímetro Cloudflare

Estos controles son de cuenta/zona, no cambios de código, y deben validarse por separado:

- **2FA:** exigir autenticación multifactor a todos los miembros de la cuenta Cloudflare solo después de confirmar que cada miembro puede completar el enrolamiento y que existen métodos de recuperación.
- **WAF:** activar el conjunto de reglas administradas de Cloudflare en modo de evaluación/prueba si está disponible; revisar eventos y falsos positivos antes de bloquear. No crear reglas personalizadas amplias sin observar el tráfico.
- **Rate limiting de zona:** la regla actual para POST a `/api/newsletter/subscribe` y `/api/contact` debe incluir `clpc.cl`, `www.clpc.cl` y `maqueta.clpc.cl`. El host `clpc.pages.dev` no pertenece a la zona DNS `clpc.cl`, por lo que una regla de esa zona no lo cubre; tratarlo mediante controles del proyecto Pages o restringir su uso tras probar los despliegues Preview.
- **Cabeceras:** comprobar la respuesta HTTP real en los cuatro hosts del proyecto y verificar HSTS, CSP, nosniff, Referrer-Policy y X-Frame-Options. El archivo `public/_headers` ya define estas cabeceras; no asumir que la configuración de zona las sustituye.
- **Retención D1:** revisar periódicamente el tamaño de `newsletter_rate_limits`; la aplicación elimina expirados en lotes acotados al recibir tráfico válido.

## 4. CI

El workflow CI queda limitado a `contents: read`. Ya no tiene permiso para escribir en el repositorio ni realizar commits automáticos. La auditoría de dependencias y la compilación siguen siendo pasos obligatorios.
