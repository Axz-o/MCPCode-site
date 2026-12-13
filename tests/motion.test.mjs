import test from "node:test";
import assert from "node:assert/strict";
import { motionTiming, springs, staggerContainer } from "../src/lib/motion.ts";

test("staggerContainer applies default and custom timing", () => {
  const def = staggerContainer();
  assert.equal(def.visible.transition.staggerChildren, 0.08);
  assert.equal(def.visible.transition.delayChildren, 0);
  const custom = staggerContainer(0.12, 0.2);
  assert.equal(custom.visible.transition.staggerChildren, 0.12);
  assert.equal(custom.visible.transition.delayChildren, 0.2);
});
