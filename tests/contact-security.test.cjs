const test = require("node:test");
const assert = require("node:assert/strict");
const { onRequestPost } = require("../.contact-test-build/functions/api/contact.cjs");

const SECRET = "test-only-secret-with-at-least-32-characters";
const validBody = (overrides = {}) => ({
  name: "Prueba Seguridad",
  organization: "CLPC",
  email: "prueba@example.com",
  topic: "Otro",
  message: "Mensaje automatizado de prueba de seguridad.",
  ...overrides,
});

function makeDb() {
  const buckets = new Map();
  let prepareCalls = 0;
  return {
    get prepareCalls() { return prepareCalls; },
    prepare(sql) {
      prepareCalls++;
      return {
        values: [],
        bind(...values) { this.values = values; return this; },
        async first() {
          const [key, now] = this.values;
          const old = buckets.get(key);
          const count = !old || old.startedAt <= this.values[2]
            ? 1
            : old.count + 1;
          buckets.set(key, { count, startedAt: count === 1 ? now : old.startedAt });
          return { request_count: count };
        },
        async run() { return { meta: { changes: 0 } }; },
      };
    },
  };
}

function makeRequest(body, ip = "198.51.100.10") {
  return new Request("https://preview.clpc.pages.dev/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://preview.clpc.pages.dev",
      "cf-connecting-ip": ip,
    },
    body: JSON.stringify(body),
  });
}

async function invoke(body, ip, db, sendCount) {
  const originalFetch = global.fetch;
  global.fetch = async () => {
    sendCount.count++;
    return new Response(JSON.stringify({ id: "test-email-id" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  };
  try {
    return await onRequestPost({
      request: makeRequest(body, ip),
      env: {
        NEWSLETTER_DB: db,
        RESEND_API_KEY: "test-only-key",
        RATE_LIMIT_HMAC_SECRET: SECRET,
        CONTACT_TO: "contact@example.com",
      },
    });
  } finally {
    global.fetch = originalFetch;
  }
}

test("honeypot: responde 200 sin consultar D1 ni enviar correo", async () => {
  const db = makeDb();
  const sends = { count: 0 };
  const response = await invoke(validBody({ website: "bot-filled-field" }), "198.51.100.10", db, sends);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(db.prepareCalls, 0);
  assert.equal(sends.count, 0);
});

test("límite por IP: la sexta solicitud devuelve 429 sin enviar el sexto correo", async () => {
  const db = makeDb();
  const sends = { count: 0 };
  let last;
  for (let i = 0; i < 6; i++) {
    last = await invoke(validBody({ email: `persona${i}@example.com` }), "198.51.100.20", db, sends);
  }
  assert.equal(last.status, 429);
  assert.equal(sends.count, 5);
});

test("límite por correo: la cuarta solicitud devuelve 429 sin enviar el cuarto correo", async () => {
  const db = makeDb();
  const sends = { count: 0 };
  let last;
  for (let i = 0; i < 4; i++) {
    last = await invoke(validBody({ email: "repetido@example.com" }), `198.51.100.${30 + i}`, db, sends);
  }
  assert.equal(last.status, 429);
  assert.equal(sends.count, 3);
});
