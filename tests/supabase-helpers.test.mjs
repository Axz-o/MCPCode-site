import test from "node:test";
import assert from "node:assert/strict";
import { decodeJwtClaims, hasAuthMethod } from "../src/lib/supabase.ts";

test("decodeJwtClaims returns empty object for undefined or empty token", () => {
  assert.deepEqual(decodeJwtClaims(undefined), {});
  assert.deepEqual(decodeJwtClaims(""), {});
});
