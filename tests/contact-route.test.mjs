import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/contact/route.js";

// Vraie route et vrai paquet resend, mais réseau simulé : aucun e-mail ne part.
const realFetch = globalThis.fetch;
const realKey = process.env.RESEND_API_KEY;
const realConsoleError = console.error;
let calls;
let reply;
let ipCounter = 0;

beforeEach(() => {
  calls = [];
  reply = () => Response.json({ id: "email-test" });
  process.env.RESEND_API_KEY = "re_cle_de_test";
  console.error = () => {};
  globalThis.fetch = async (url, options) => {
    calls.push({ url: String(url), options });
    return reply();
  };
});

afterEach(() => {
  globalThis.fetch = realFetch;
  console.error = realConsoleError;
  if (realKey === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = realKey;
});

const valid = { name: "Ada", email: "ada@example.com", message: "Bonjour" };

async function post(body) {
  const res = await POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "x-forwarded-for": `10.1.0.${++ipCounter}`, "content-type": "application/json" },
      body: JSON.stringify(body),
    })
  );
  return { status: res.status, json: await res.json() };
}

test("route : envoi réussi, la bonne requête part vers resend", async () => {
  assert.deepEqual(await post(valid), { status: 200, json: { ok: true } });
  assert.equal(calls.length, 1);
  const { url, options } = calls[0];
  assert.equal(url, "https://api.resend.com/emails");
  assert.equal(options.method, "POST");
  assert.equal(new Headers(options.headers).get("authorization"), "Bearer re_cle_de_test");
  const sent = JSON.parse(options.body);
  assert.equal(sent.from, "Portfolio <onboarding@resend.dev>");
  assert.ok(sent.to);
  assert.equal(sent.reply_to, "ada@example.com");
  assert.equal(sent.subject, "Contact portfolio - Ada");
  assert.equal(sent.text, "De : Ada <ada@example.com>\n\nBonjour");
});

test("route : erreur renvoyée par resend", async () => {
  reply = () =>
    Response.json({ statusCode: 403, name: "validation_error", message: "detail interne" }, { status: 403 });
  const r = await post(valid);
  assert.equal(r.status, 502);
  assert.ok(r.json.error);
  assert.ok(!JSON.stringify(r.json).includes("detail interne"));
});

test("route : resend injoignable", async () => {
  reply = () => {
    throw new TypeError("fetch failed");
  };
  assert.equal((await post(valid)).status, 502);
});

test("route : champs invalides, resend n'est pas appelé", async () => {
  for (const bad of [{ name: "" }, { email: "pas-un-email" }, { message: " " }, { message: "x".repeat(5001) }]) {
    assert.equal((await post({ ...valid, ...bad })).status, 400);
  }
  assert.equal(calls.length, 0);
});
