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

test("computeReleaseSummary computes daily totals and deltas across dates", () => {
  const summary = computeReleaseSummary([
    { snapshot_date: "2026-12-01", release_tag: "v0.3.0", asset_name: "setup.exe", asset_ext: ".exe", download_count: 10, fetched_at: "2026-12-01T06:00:00Z" },
    { snapshot_date: "2026-12-02", release_tag: "v0.3.0", asset_name: "setup.exe", asset_ext: ".exe", download_count: 15, fetched_at: "2026-12-02T06:00:00Z" },
    { snapshot_date: "2026-12-02", release_tag: "v0.3.0", asset_name: "setup.msi", asset_ext: ".msi", download_count: 5, fetched_at: "2026-12-02T06:00:00Z" },
  ]);
  assert.equal(summary.latestDate, "2026-12-02");
  assert.equal(summary.totalDownloads, 20);
  assert.equal(summary.exeDownloads, 15);
  assert.equal(summary.msiDownloads, 5);
  assert.equal(summary.dailySeries[0].delta, null);
  assert.equal(summary.dailySeries[1].delta, 10);
});
