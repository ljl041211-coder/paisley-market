import assert from "node:assert/strict";
import { test } from "node:test";
import { retentionDate } from "../app/lib/retention";

test("retention date is one calendar year after the market ends, across a leap year", () => {
  const end = new Date("2027-12-23T22:59:59Z");
  assert.equal(retentionDate(end).toISOString(), "2028-12-23T22:59:59.000Z");
});

test("retention date is one calendar year in an ordinary year", () => {
  assert.equal(retentionDate("2028-05-17T21:59:59Z").toISOString(), "2029-05-17T21:59:59.000Z");
});
