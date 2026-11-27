import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const routes = [
  "/",
  "/pourquoi-consulter-dieteticienne",
  "/consultations-suivis-tarifs",
  "/consultation-dietetique-domicile-vallee-aure",
  "/consultation-dietetique-visio",
  "/suivi-dietetique-alivio",
  "/mes-outils-de-travail",
  "/application-alivio",
  "/impedancemetre-ebiody",
  "/approche-pluridisciplinaire",
  "/ateliers-dietetiques-vallee-aure",
  "/ateliers-cuisine-la-soulane",
  "/interventions-et-ateliers",
  "/dieteticienne-arreau-vallee-aure",
  "/me-contacter",
].map(path => [path, path === "/" ? "index.html" : path.slice(1) + ".html"]);

async function html(file) { return readFile(new URL(`dist/client/${file}`, root), "utf8"); }
function count(source, pattern) { return [...source.matchAll(pattern)].length; }

test("exports all fifteen public pages with unique metadata", async () => {
  const pages = await Promise.all(routes.map(async ([path, file]) => [path, await html(file)]));
  const titles = new Set();
  const canonicals = new Set();
  for (const [path, source] of pages) {
    assert.equal(count(source, /<h1\b/gi), 1, `${path} must contain one h1`);
    assert.match(source, /<meta name="description" content="[^"]+"/i, `${path} description`);
    const title = source.match(/<title>([^<]+)<\/title>/i)?.[1];
    const canonical = source.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
    assert.ok(title, `${path} title`); assert.ok(canonical, `${path} canonical`);
    assert.equal(new URL(canonical).href, "https://croquetavie.fr" + path);
    titles.add(title); canonicals.add(canonical);
    assert.match(source, /application\/ld\+json/i, `${path} JSON-LD`);
    assert.doesNotMatch(source, /\/Users\//, `${path} contains a local filesystem path`);
  }
  assert.equal(titles.size, routes.length); assert.equal(canonicals.size, routes.length);
});

test("publishes exact practical information and prices", async () => {
  const all = (await Promise.all(routes.map(([, file]) => html(file)))).join("\n");
  for (const value of ["06 79 09 49 00", "anna.lorand.diet@gmail.com", "7 avenue de la Gare", "30 km", "Google Meet", "5\\s*j/7"]) assert.match(all, new RegExp(value.replace("/", "\\/"), "i"));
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

test("links the three home offers to separate destinations and anchors both in-person locations", async () => {
  const home = await html("index.html");
  const offers = home.match(/<section[^>]*id="suivis"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(offers);
  assert.deepEqual([...offers.matchAll(/<a[^>]+href="([^"]+)"/g)].map(match => match[1]), [
    "/consultations-suivis-tarifs", "/suivi-dietetique-alivio", "/ateliers-dietetiques-vallee-aure",
  ]);
  assert.match(home, /Tout est une question de quantité\./);
  const inPerson = await html("consultation-dietetique-domicile-vallee-aure.html");
  for (const id of ["cabinet", "domicile"]) {
    assert.ok(home.includes(`href="/consultation-dietetique-domicile-vallee-aure#${id}"`));
    assert.ok(inPerson.includes(`id="${id}"`));
  }
});

test("keeps the ALIVIO logo with the tool and outside the home booking button", async () => {
  const home = await html("index.html");
  const hero = home.match(/<section[^>]*id="accueil"[^>]*>[\s\S]*?<\/section>/)?.[0];
  const tools = home.match(/<section[^>]*id="outils-de-travail"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(hero && tools);
  assert.doesNotMatch(hero, /alivio\.(svg|png)/);
  assert.match(tools, /<h3><img[^>]*alt="ALIVIO"/);
});

test("exports crawl files and bounded generated imagery", async () => {
  const [robots, sitemap] = await Promise.all([readFile(new URL("dist/client/robots.txt", root), "utf8"), readFile(new URL("dist/client/sitemap.xml", root), "utf8")]);
  assert.match(robots, /Allow: \/[\r\n]/); assert.deepEqual(
    [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname).sort(),
    routes.map(([path]) => path).sort(),
  );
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
