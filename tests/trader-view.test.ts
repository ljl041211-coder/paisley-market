import assert from "node:assert/strict";
import { test } from "node:test";
import { toTraderView } from "../app/lib/trader-view";
import type { ApplicationDTO } from "../app/lib/types";

test("a trader's view of an application leaves out internal ids and organiser notes", () => {
  const application = {
    id: "65f000000000000000000001",
    marketId: "65f000000000000000000002",
    pitchId: "65f000000000000000000003",
    adminNotes: "Check the hygiene certificate",
    reference: "PCM-ABC123",
    businessName: "Die Glühwein Hütte",
    pitchCode: "A1",
    history: [{ status: "approved", at: new Date("2027-04-01T10:00:00Z"), by: "Morag Fraser", note: "Pitch A1" }],
  } as unknown as ApplicationDTO;

  const view = toTraderView(application) as Record<string, unknown>;
  for (const field of ["id", "marketId", "pitchId", "adminNotes"]) assert.equal(field in view, false, field);
  assert.equal(view.reference, "PCM-ABC123");
  assert.equal(view.pitchCode, "A1");
});

test("a trader's view keeps each status change but not which organiser made it", () => {
  const application = {
    id: "65f000000000000000000001",
    reference: "PCM-ABC123",
    history: [
      { status: "submitted", at: new Date("2027-03-01T09:00:00Z"), by: "Trader", note: "Application submitted online" },
      { status: "approved", at: new Date("2027-04-01T10:00:00Z"), by: "Morag Fraser", note: "Pitch A1" },
    ],
  } as unknown as ApplicationDTO;

  const view = toTraderView(application);
  assert.equal(view.history.length, 2);
  assert.deepEqual(view.history[1], { status: "approved", at: new Date("2027-04-01T10:00:00Z"), note: "Pitch A1" });
  assert.equal(JSON.stringify(view).includes("Morag Fraser"), false);
});
