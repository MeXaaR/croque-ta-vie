import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const routes = [
  ["/", "index.html"],
  ["/consultations-suivis-tarifs", "consultations-suivis-tarifs.html"],
  ["/pourquoi-consulter-dieteticienne", "pourquoi-consulter-dieteticienne.html"],
  ["/dieteticienne-arreau-vallee-aure", "dieteticienne-arreau-vallee-aure.html"],
  ["/consultation-dietetique-domicile-vallee-aure", "consultation-dietetique-domicile-vallee-aure.html"],
  ["/consultation-dietetique-visio", "consultation-dietetique-visio.html"],
  ["/suivi-dietetique-alivio", "suivi-dietetique-alivio.html"],
  ["/ateliers-dietetiques-vallee-aure", "ateliers-dietetiques-vallee-aure.html"],
];

async function html(file) { return readFile(new URL(`dist/client/${file}`, root), "utf8"); }
function count(source, pattern) { return [...source.matchAll(pattern)].length; }

test("exports eight complete public pages with unique metadata", async () => {
  const pages = await Promise.all(routes.map(async ([path, file]) => [path, await html(file)]));
  const titles = new Set();
  const canonicals = new Set();
  for (const [path, source] of pages) {
    assert.equal(count(source, /<h1\b/gi), 1, `${path} must contain one h1`);
    assert.match(source, /<meta name="description" content="[^"]+"/i, `${path} description`);
    const title = source.match(/<title>([^<]+)<\/title>/i)?.[1];
    const canonical = source.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
    assert.ok(title, `${path} title`); assert.ok(canonical, `${path} canonical`);
    titles.add(title); canonicals.add(canonical);
    assert.match(source, /application\/ld\+json/i, `${path} JSON-LD`);
    assert.doesNotMatch(source, /\/Users\//, `${path} contains a local filesystem path`);
  }
  assert.equal(titles.size, 8); assert.equal(canonicals.size, 8);
});

test("publishes exact practical information and prices", async () => {
  const all = (await Promise.all(routes.map(([, file]) => html(file)))).join("\n");
  for (const value of ["06 79 09 49 00", "anna.lorand.diet@gmail.com", "7 avenue de la Gare", "30 km", "Google Meet", "5j/7"]) assert.match(all, new RegExp(value.replace("/", "\\/"), "i"));
  for (const legacy of ["35 km", "6j/7", "environ 45 min", "GoogleMeet", "Anne Lorand"]) assert.doesNotMatch(all, new RegExp(legacy, "i"));
  const prices = await html("consultations-suivis-tarifs.html");
  for (const value of ["65 €", "45 €", "25 €", "100 €", "60 €", "35 €", "160 €"]) assert.match(prices, new RegExp(value));
});

test("keeps all five resource previews visible in the homepage markup", async () => {
  const home = await html("index.html");
  assert.equal(count(home, /class="resource-card"/g), 5);
  for (const name of ["assiette-equilibree", "charcuterie", "fromages", "oeufs", "one-pot"]) assert.match(home, new RegExp(name));
  for (const [path] of routes.slice(1)) assert.match(home, new RegExp(`href="${path}"`), `${path} must be linked from home`);
});

test("exports crawl files and bounded generated imagery", async () => {
  const [robots, sitemap] = await Promise.all([readFile(new URL("dist/client/robots.txt", root), "utf8"), readFile(new URL("dist/client/sitemap.xml", root), "utf8")]);
  assert.match(robots, /Allow: \/[\r\n]/); assert.equal(count(sitemap, /<url>/g), 8);
  await stat(new URL("dist/client/fonts/geist-latin.woff2", root));
  for (const file of ["consultations-tarifs.jpg", "consultation-domicile.jpg", "consultation-visio.jpg", "ateliers-dietetiques.jpg"]) {
    const info = await stat(new URL(`public/images/${file}`, root));
    assert.ok(info.size <= 200 * 1024, `${file} exceeds 200 KiB`);
  }
  const hero = await stat(new URL("public/anna-randonnee.jpg", root));
  assert.ok(hero.size <= 300 * 1024, "homepage hero exceeds 300 KiB");
  for (const file of ["anna-cheval.jpg", "anna-escalade.jpg", "anna-parapente.jpg"]) {
    const info = await stat(new URL(`public/${file}`, root));
    assert.ok(info.size <= 200 * 1024, `${file} exceeds 200 KiB`);
  }
  for (const file of ["assiette-equilibree-1.jpg", "charcuterie-1.jpg", "fromages-1.jpg", "oeufs-1.jpg", "one-pot-1.jpg"]) {
    const info = await stat(new URL(`public/ressources/${file}`, root));
    assert.ok(info.size <= 120 * 1024, `${file} exceeds 120 KiB`);
  }
});

test("publishes website and service structured data", async () => {
  const home = await html("index.html");
  assert.match(home, /"@type":"WebSite"/);
  assert.match(home, /"@id":"https:\/\/croquetavie\.fr\/#organization"/);
  for (const file of [
    "consultations-suivis-tarifs.html",
    "consultation-dietetique-domicile-vallee-aure.html",
    "consultation-dietetique-visio.html",
    "suivi-dietetique-alivio.html",
    "ateliers-dietetiques-vallee-aure.html",
  ]) {
    const source = await html(file);
    assert.match(source, /"@type":"Service"/, `${file} Service JSON-LD`);
    assert.match(source, /"@id":"https:\/\/croquetavie\.fr\/#organization"/, `${file} provider`);
  }
});
