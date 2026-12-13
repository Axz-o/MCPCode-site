import test from "node:test";
import assert from "node:assert/strict";
import { computeReleaseSummary } from "../src/lib/adminStats.ts";

test("computeReleaseSummary returns zeroed summary for empty rows", () => {
  const summary = computeReleaseSummary([]);
  assert.equal(summary.latestDate, null);
  assert.equal(summary.totalDownloads, 0);
  assert.deepEqual(summary.byVersion, []);
  assert.deepEqual(summary.dailySeries, []);
});
