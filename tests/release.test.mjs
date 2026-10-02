import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

// Check the actual prerendered page, not TSX source or React's flight payload.
const html = readFileSync(new URL("../.next/server/app/index.html", import.meta.url), "utf8");
const page = html.slice(0, html.indexOf("</main>") + 7);
const llms = readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8");

test("the current release agrees across the page, schema and machine-readable summary", () => {
  assert.match(page, /Siyo 0\.7\.0 is out/);
  assert.match(page, /class="release-pill" href="https:\/\/github\.com\/urunsiyabend\/SiyoCompiler\/releases\/tag\/v0\.7\.0"/);
  assert.match(page, /<strong>2,184<\/strong>/);
  const cards = [...page.matchAll(/<article class="release-card[^"]*">[\s\S]*?<\/article>/g)].map(([card]) => card);
  assert.equal(cards.length, 3);
  assert.match(cards[0], /v0\.5\.0/);
  assert.match(cards[1], /v0\.6\.0/);
  assert.match(cards[2], /release-card-latest/);
  assert.match(cards[2], /v0\.7\.0/);
  assert.match(cards[2], /datetime="2026-09-23"/i);
  assert.match(cards[2], /2,184 tests/);
  const schema = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(schema["@graph"].find((entry) => entry["@type"] === "SoftwareSourceCode").version, "0.7.0");
  assert.match(llms, /Latest release: .*\/v0\.7\.0/);
  assert.match(llms, /0\.7\.0 release passes 2,184 tests/);
  assert.doesNotMatch(page, /Siyo 0\.6\.0 adds|Version 0\.6\.0/);
});

test("0.7.0 language additions are discoverable in examples and metadata", () => {
  for (const name of ["Generics", "Interfaces", "Typed errors", "Modules"]) {
    assert.ok(page.includes(`>${name}</button>`), `missing ${name} example tab`);
  }
  for (const name of ["Reflection", "Numeric widening", "Set literals", "do / while", "Method-style builtins"]) {
    assert.ok(page.includes(name), `missing ${name} highlight`);
  }
  const description = page.match(/<meta name="description" content="([^"]+)"/)[1];
  assert.match(description, /generics/);
  assert.match(description, /interfaces/);
  assert.match(llms, /struct Box<T>.*not/);
  assert.match(llms, /marks nothing exports everything/);
});
