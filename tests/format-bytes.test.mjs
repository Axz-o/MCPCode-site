import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const source = fs.readFileSync(
  path.join(process.cwd(), "src", "lib", "useGitHubRelease.ts"),
  "utf8"
);
const match = source.match(/export function formatBytes\(bytes: number \| null\): string \| null \{\s*return ([^;]+);/);
if (!match) throw new Error("formatBytes not found");
const formatBytes = new Function("bytes", `return ${match[1]};`);

test("formatBytes returns null for null or zero bytes", () => {
  assert.equal(formatBytes(null), null);
  assert.equal(formatBytes(0), null);
});

test("formatBytes formats byte counts in megabytes", () => {
  assert.equal(formatBytes(1024 * 1024), "1.0 MB");
  assert.equal(formatBytes(5.5 * 1024 * 1024), "5.5 MB");
});
