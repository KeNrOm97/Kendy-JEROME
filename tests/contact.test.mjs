import { test } from "node:test";
import assert from "node:assert/strict";
import { handleContact } from "../app/api/contact/handler.js";

const silent = { error() {} };
let ipCounter = 0;

function req(body, { ip = `10.0.0.${++ipCounter}`, raw } = {}) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "x-forwarded-for": ip, "content-type": "application/json" },
    body: raw ?? JSON.stringify(body),
  });
}

const valid = { name: "Ada", email: "ada@example.com", message: "Bonjour" };
const ok = async () => ({ error: null });

async function call(request, deps = {}) {
  const res = await handleContact(request, { sendEmail: ok, apiKey: "k", logger: silent, ...deps });
  return { status: res.status, json: await res.json() };
}

test("envoi valide", async () => {
  let payload;
  const r = await call(req(valid), { sendEmail: async (_k, p) => ((payload = p), { error: null }) });
  assert.equal(r.status, 200);
  assert.deepEqual(r.json, { ok: true });
  assert.equal(payload.replyTo, "ada@example.com");
});

test("JSON invalide", async () => {
  assert.equal((await call(req(null, { raw: "{nope" }))).status, 400);
});

test("champs manquants", async () => {
  assert.equal((await call(req({ ...valid, message: "  " }))).status, 400);
});

test("email invalide", async () => {
  assert.equal((await call(req({ ...valid, email: "pas-un-email" }))).status, 400);
});

test("champ trop long", async () => {
  assert.equal((await call(req({ ...valid, message: "x".repeat(5001) }))).status, 400);
});

test("honeypot: succès simulé sans envoi", async () => {
  let called = false;
  const r = await call(req({ ...valid, website: "http://spam" }), {
    sendEmail: async () => ((called = true), { error: null }),
  });
  assert.equal(r.status, 200);
  assert.equal(called, false);
});

test("injection d'en-tête dans le nom neutralisée", async () => {
  let payload;
  await call(req({ ...valid, name: "Ada\r\nBcc: x@y.z" }), {
    sendEmail: async (_k, p) => ((payload = p), { error: null }),
  });
  assert.ok(!/[\r\n]/.test(payload.subject));
});

test("rate limit: 4e envoi refusé", async () => {
  const ip = "192.168.9.9";
  for (let i = 0; i < 3; i++) assert.equal((await call(req(valid, { ip }))).status, 200);
  assert.equal((await call(req(valid, { ip }))).status, 429);
});

test("erreur Resend: message générique, détail journalisé", async () => {
  const logs = [];
  const r = await call(req(valid), {
    sendEmail: async () => ({ error: { message: "domain secret.example not verified" } }),
    logger: { error: (...a) => logs.push(a) },
  });
  assert.equal(r.status, 502);
  assert.ok(!JSON.stringify(r.json).includes("secret.example"));
  assert.equal(logs.length, 1);
});

test("exception: message générique", async () => {
  const r = await call(req(valid), {
    sendEmail: async () => {
      throw new Error("ECONNREFUSED 10.1.2.3");
    },
  });
  assert.equal(r.status, 500);
  assert.ok(!JSON.stringify(r.json).includes("10.1.2.3"));
});

test("clé API absente: pas de fuite du nom de variable", async () => {
  const r = await call(req(valid), { apiKey: undefined });
  assert.equal(r.status, 500);
  assert.ok(!JSON.stringify(r.json).includes("RESEND"));
});
