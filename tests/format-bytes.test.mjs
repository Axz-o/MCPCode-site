import test from "node:test";
import assert from "node:assert/strict";
import { formatBytes } from "../src/lib/useGitHubRelease.ts";

test("formatBytes returns null for null or zero bytes", () => {
  assert.equal(formatBytes(null), null);
  assert.equal(formatBytes(0), null);
});

test("formatBytes formats byte counts in megabytes", () => {
  assert.equal(formatBytes(1024 * 1024), "1.0 MB");
  assert.equal(formatBytes(5.5 * 1024 * 1024), "5.5 MB");
});
