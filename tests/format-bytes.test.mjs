import test from "node:test";
import assert from "node:assert/strict";
import { formatBytes } from "../src/lib/useGitHubRelease.ts";

test("formatBytes returns null for null or zero bytes", () => {
  assert.equal(formatBytes(null), null);
  assert.equal(formatBytes(0), null);
});
