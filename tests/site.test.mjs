import test from "node:test";
import assert from "node:assert/strict";
import { SITE_CONFIG, withBasePath, absoluteUrl } from "../src/lib/site.ts";

test("withBasePath preserves empty string and external URLs", () => {
  assert.equal(withBasePath(""), "");
  assert.equal(withBasePath("https://example.com/a"), "https://example.com/a");
  assert.equal(withBasePath("http://example.com/b"), "http://example.com/b");
});
