import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

// Check the actual prerendered page, not TSX source or React's flight payload.
const html = readFileSync(new URL("../.next/server/app/index.html", import.meta.url), "utf8");
const page = html.slice(0, html.indexOf("</main>") + 7);
const head = html.slice(0, html.indexOf("</head>"));
const llms = readFileSync(new URL("../public/llms.txt", import.meta.url), "utf8");
const repo = "https://github.com/urunsiyabend/SiyoCompiler";

const text = (fragment) =>
  fragment
    .replace(/<[^>]+>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&gt;/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&amp;/g, "&");

const releaseCards = () =>
  [...page.matchAll(/<article class="release-card[^"]*">[\s\S]*?<\/article>/g)].map(([card]) => card);

const schema = () => JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);

test("the hero announces the published 0.9.0 release", () => {
  assert.match(page, /Siyo 0\.9\.0 is out/);
  assert.match(page, /class="release-pill" href="https:\/\/github\.com\/urunsiyabend\/SiyoCompiler\/releases\/tag\/v0\.9\.0"/);
  assert.doesNotMatch(page, /Siyo 0\.7\.0 is out|Also new in 0\.7\.0|Read the 0\.7\.0 release notes/);
});

test("the three release cards are 0.7.0, 0.8.0 and the latest 0.9.0", () => {
  const cards = releaseCards();
  assert.equal(cards.length, 3);
  const expected = [
    ["0.7.0", "2026-09-23", "September 23, 2026", "2,184 tests"],
    ["0.8.0", "2026-10-08", "October 8, 2026", "2,243 tests"],
    ["0.9.0", "2026-11-05", "November 5, 2026", "2,743 tests"],
  ];
  expected.forEach(([version, iso, date, tests], index) => {
    assert.match(cards[index], new RegExp(`v${version.replaceAll(".", "\\.")}`));
    assert.match(cards[index], new RegExp(`datetime="${iso}"`, "i"));
    assert.ok(cards[index].includes(date), `${version} card should show ${date}`);
    assert.ok(cards[index].includes(tests), `${version} card should show ${tests}`);
    assert.ok(cards[index].includes(`href="${repo}/releases/tag/v${version}"`), `${version} card should link its release`);
  });
  assert.doesNotMatch(cards[0], /release-card-latest/);
  assert.doesNotMatch(cards[1], /release-card-latest/);
  assert.match(cards[2], /release-card-latest/);
  assert.doesNotMatch(page, /v0\.5\.0|v0\.6\.0/);
});

test("project facts match the v0.9.0 tag", () => {
  const strip = page.match(/<section class="proof-strip"[\s\S]*?<\/section>/)[0];
  assert.match(strip, /<strong>28K\+<\/strong>/);
  assert.match(strip, /<strong>2,743<\/strong>/);
  assert.match(strip, /<strong>42<\/strong><span>built-in functions/);
  assert.match(strip, /tree\/v0\.9\.0\/src\/main\/java/);
  assert.doesNotMatch(strip, /2,184|>41<|24K\+/);
});

test("0.9.0 changes and remaining limitations are described from the release notes", () => {
  const details = text(page.match(/<div class="section release-details">[\s\S]*?<\/div>/)[0]);
  assert.match(details, /New in 0\.9\.0/);
  for (const phrase of [
    "TaskFlow",
    "recursive call",
    "capture",
    "Array<Task> = []",
    "map literal",
    "json.parseValue",
    "RFC 8259",
    "duplicate key",
    "strings.isInt",
  ]) {
    assert.ok(details.includes(phrase), `release details should mention ${phrase}`);
  }
  for (const phrase of ["recursion depth", "generic structs", "empty { }"]) {
    assert.ok(details.toLowerCase().includes(phrase), `limitations should mention ${phrase}`);
  }
  assert.doesNotMatch(details, /map literals as a function body’s tail value remain/);
  assert.match(page, /Read the 0\.9\.0 release notes/);
});

test("the definition and machine-readable summaries agree on 0.9.0", () => {
  const definition = text(page.match(/<section class="section definition-section"[\s\S]*?<\/section>/)[0]);
  assert.match(definition, /Siyo 0\.9\.0/);
  assert.match(definition, /Version 0\.9\.0/);
  assert.doesNotMatch(definition, /0\.7\.0 adds/);

  const graph = schema()["@graph"];
  const source = graph.find((entry) => entry["@type"] === "SoftwareSourceCode");
  const site = graph.find((entry) => entry["@type"] === "WebSite");
  assert.equal(source.version, "0.9.0");
  assert.equal(source.dateModified, "2026-11-05");
  assert.deepEqual(source.programmingLanguage, ["Java", "Siyo"]);
  assert.equal(site.dateModified, "2026-11-06");
  assert.ok(source.keywords.includes("JSON"));

  const description = head.match(/<meta name="description" content="([^"]+)"/)[1];
  assert.match(description, /generics/);
  assert.match(description, /interfaces/);
  assert.match(page, /Updated November 2026/);

  assert.match(llms, /Latest release: https:\/\/github\.com\/urunsiyabend\/SiyoCompiler\/releases\/tag\/v0\.9\.0/);
  assert.match(llms, /Siyo 0\.8\.0 release notes: .*\/v0\.8\.0/);
  assert.match(llms, /Siyo 0\.7\.0 release notes: .*\/v0\.7\.0/);
  assert.match(llms, /0\.9\.0 release passes 2,743 tests/);
  assert.match(llms, /42 built-in functions/);
  assert.match(llms, /json\.parseValue/);
  assert.match(llms, /Recursion depth differs by backend/);
  assert.match(llms, /struct Box<T>.*not/);
  assert.match(llms, /marks nothing exports everything/);
  assert.doesNotMatch(llms, /0\.7\.0 release passes|Version 0\.7\.0 is experimental|41 built-in/);
  assert.doesNotMatch(llms, /map literals as function-body tail values remain/);
});

test("displayed examples are whole programs that v0.9.0 accepts", () => {
  const hero = text(page.match(/<div class="code-window hero-code">[\s\S]*?<\/pre>/)[0]);
  // 0.9.0 rejects top-level statements: the spawn and call must live in main().
  assert.match(hero, /fn main\(\) \{\s*mut store = spawn Store\.new\(\)\s*println\(store\.set\("lang", "siyo"\)\)\s*\}/);
  for (const name of ["Generics", "Interfaces", "Typed errors", "Modules", "JSON", "Sum types", "Actors", "Channels", "Java interop"]) {
    assert.ok(page.includes(`>${name}</button>`), `missing ${name} example tab`);
  }
});

test("the source install link points at an anchor the v0.9.0 README has", () => {
  assert.ok(page.includes(`href="${repo}#install"`));
  assert.doesNotMatch(page, /#build-from-source/);
});
