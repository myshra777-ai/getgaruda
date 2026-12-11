const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

const read = path => fs.readFileSync(require("node:path").join(__dirname, path), "utf8");
const base = "https://getgaruda.in/";

function localTarget(source, href) {
  const url = new URL(href, base + source);
  if (!url.href.startsWith(base)) return;
  const path = url.pathname.slice(1);
  const target = path.endsWith("/") || !path ? path + "index.html" : path;
  assert.doesNotThrow(() => read(target), source + " links to missing " + target);
  if (url.hash) {
    assert.ok(read(target).includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"'), source + " links to missing fragment " + href);
  }
}

test("homepage and Research footers link to the journal", () => {
  for (const page of ["index.html", "benchmarks.html"]) {
    const footer = read(page).match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/);
    assert.ok(footer, page + " has no footer");
    assert.match(footer[1], /href="journal\/">Journal</);
    localTarget(page, "journal/");
  }
});

test("journal descriptions, styles, navigation, article links, and fragments resolve", () => {
  for (const name of fs.readdirSync(require("node:path").join(__dirname, "journal"))) {
    if (!name.endsWith(".html")) continue;
    const source = "journal/" + name;
    const html = read(source);
    assert.match(html, /<meta name="viewport"/, source);
    assert.doesNotMatch(html, /<form\b/i, "No email collection endpoint is configured");
    assert.equal(Array.from(html.matchAll(/type="application\/rss\+xml"/g)).length, 2);
    for (const [, link] of html.matchAll(/href="([^"]+)"/g)) localTarget(source, link);
  }
});

test("feeds are separate and each item has a distinct permanent matching link", () => {
  for (const stream of ["engineering", "releases"]) {
    const source = "journal/" + stream + ".xml";
    const xml = read(source);
    assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
    assert.match(xml, /<rss version="2\.0"[^>]*>/);
    assert.match(xml, /<\/channel>\s*<\/rss>\s*$/);
    assert.ok(xml.includes(base + source + '" rel="self"'), source);
    const ids = new Set();
    for (const [, item] of xml.matchAll(/<item>(.*?)<\/item>/gs)) {
      const [, link] = item.match(/<link>(.*?)<\/link>/s);
      const [, guid] = item.match(/<guid isPermaLink="true">(.*?)<\/guid>/s);
      const [, date] = item.match(/<pubDate>(.*?)<\/pubDate>/s);
      assert.equal(link, guid);
      assert.ok(!ids.has(guid), "Duplicate guid: " + guid);
      assert.ok(!Number.isNaN(Date.parse(date)));
      localTarget(source, link);
      ids.add(guid);
    }
    assert.ok(ids.size > 0, source);
  }
});
