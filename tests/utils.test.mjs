import test from "node:test";
import assert from "node:assert/strict";
import { cn } from "../src/lib/utils.ts";

test("cn joins truthy class names and ignores falsy values", () => {
  assert.equal(cn("a", false && "b", undefined, null, "c"), "a c");
});
