import assert from "node:assert/strict";
import { test } from "node:test";
import { pagePath, safeNext } from "../app/lib/next-path";

test("data requests are turned back into page addresses", () => {
  assert.equal(pagePath(new URL("https://x.test/admin.data")), "/admin");
  assert.equal(pagePath(new URL("https://x.test/admin.data?_routes=routes%2Fadmin%2Fdashboard&status=approved")), "/admin?status=approved");
  assert.equal(pagePath(new URL("https://x.test/admin/applications/abc")), "/admin/applications/abc");
});

test("sign-in only returns to organiser pages", () => {
  assert.equal(safeNext("/admin.data"), "/admin");
  assert.equal(safeNext("/admin/markets/new"), "/admin/markets/new");
  assert.equal(safeNext("https://evil.example/admin"), "/admin");
  assert.equal(safeNext("//evil.example/admin"), "/admin");
  assert.equal(safeNext("/admin/login"), "/admin");
  assert.equal(safeNext(null), "/admin");
});
