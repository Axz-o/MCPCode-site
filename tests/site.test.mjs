import test from "node:test";
import assert from "node:assert/strict";
import { SITE_CONFIG, withBasePath, absoluteUrl } from "../src/lib/site.ts";

test("withBasePath preserves empty string and external URLs", () => {
  assert.equal(withBasePath(""), "");
  assert.equal(withBasePath("https://example.com/a"), "https://example.com/a");
  assert.equal(withBasePath("http://example.com/b"), "http://example.com/b");
});

test("withBasePath normalizes relative paths with leading slash", () => {
  assert.equal(withBasePath("guides"), `${SITE_CONFIG.basePath}/guides`);
  assert.equal(withBasePath("/guides"), `${SITE_CONFIG.basePath}/guides`);
});

test("absoluteUrl joins siteUrl and normalized path", () => {
  const base = SITE_CONFIG.siteUrl.replace(/\/+$/, "");
  assert.equal(absoluteUrl("news"), `${base}/news`);
  assert.equal(absoluteUrl("/news"), `${base}/news`);
});

test("SITE_CONFIG exposes valid repository and releases URLs", () => {
  assert.equal(SITE_CONFIG.name, "MCP Code");
  assert.match(SITE_CONFIG.repoUrl, /^https:\/\/github\.com\//);
  assert.match(SITE_CONFIG.releasesUrl, /\/releases$/);
});
