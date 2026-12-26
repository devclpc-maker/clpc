const SCRIPT_SRC = "script-src 'self'";

function createNonce(): string {
  return btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
}

// Cloudflare copies the nonce from this header onto the bot-detection script it injects.
export const onRequest: PagesFunction = async ({ next }) => {
  const response = await next();
  const csp = response.headers.get("Content-Security-Policy");
  const contentType = response.headers.get("Content-Type") || "";
  if (!csp || !csp.includes(SCRIPT_SRC) || !contentType.includes("text/html")) return response;

  const patched = new Response(response.body, response);
  patched.headers.set(
    "Content-Security-Policy",
    csp.replace(SCRIPT_SRC, `${SCRIPT_SRC} 'nonce-${createNonce()}'`),
  );
  // A 304 would pair a cached body with a header that carries a different nonce.
  patched.headers.set("Cache-Control", "no-store");
  patched.headers.delete("ETag");
  return patched;
};
