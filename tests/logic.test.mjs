import test from "node:test";
import assert from "node:assert/strict";
import { SEED_SHIPMENTS, advance, etaDays, findByCode, makeCode, nextCode, statusIndex } from "../lib/logic.mjs";

test("status advances to delivered and stops", () => {
  assert.equal(advance("created"), "picked_up");
  assert.equal(advance("picked_up"), "in_transit");
  assert.equal(advance("in_transit"), "delivered");
  assert.equal(advance("delivered"), "delivered");
});

test("eta is at least one day", () => {
  assert.equal(etaDays(0), 0);
  assert.equal(etaDays(95), 1);
  assert.equal(etaDays(900), 3);
});

test("code is normalised", () => {
  assert.equal(makeCode("Kigali", "Musanze", 7), "KIG-MUS-007");
});

test("find by code is case insensitive", () => {
  assert.equal(findByCode(SEED_SHIPMENTS, "kgl-msr-001").destination, "Musanze");
  assert.equal(findByCode(SEED_SHIPMENTS, "missing"), null);
});

test("next code increments the sequence", () => {
  assert.equal(nextCode(SEED_SHIPMENTS), 3);
});

test("status index", () => {
  assert.equal(statusIndex("in_transit"), 2);
  assert.equal(statusIndex("unknown"), -1);
});
