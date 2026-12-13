import test from "node:test";
import assert from "node:assert/strict";
import { decodeJwtClaims, hasAuthMethod } from "../src/lib/supabase.ts";

test("decodeJwtClaims returns empty object for undefined or empty token", () => {
  assert.deepEqual(decodeJwtClaims(undefined), {});
  assert.deepEqual(decodeJwtClaims(""), {});
});

test("decodeJwtClaims returns empty object for malformed tokens", () => {
  assert.deepEqual(decodeJwtClaims("not-a-jwt"), {});
  assert.deepEqual(decodeJwtClaims("header.!!!invalid!!!.sig"), {});
});

test("decodeJwtClaims decodes valid base64url JWT payload", () => {
  const payload = Buffer.from(JSON.stringify({ sub: "user-1", aal: "aal2" })).toString("base64url");
  const claims = decodeJwtClaims(`hdr.${payload}.sig`);
  assert.equal(claims.sub, "user-1");
  assert.equal(claims.aal, "aal2");
});
