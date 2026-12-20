import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import app from "../app.js";

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
});

test("health endpoint reports API status", async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok", service: "portfolio-api" });
});

test("projects endpoint returns projects without fabricated external links", async () => {
  const response = await fetch(`${baseUrl}/api/projects`);
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.projects.length, 3);
  assert.equal(body.projects[0].demoUrl, "https://agromartpakistan.vercel.app/");
  assert.equal(body.projects[1].demoUrl, null);
  assert.equal(body.projects[0].githubUrl, null);
});

test("contact endpoint rejects invalid submissions and catches honeypot entries", async () => {
  const invalidResponse = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "x", email: "not-an-email", subject: "", message: "" }),
  });
  assert.equal(invalidResponse.status, 400);

  const spamResponse = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: "A Person",
      email: "person@example.com",
      subject: "A question",
      message: "A sufficiently long message.",
      website: "spam-value",
    }),
  });
  assert.equal(spamResponse.status, 400);
});
