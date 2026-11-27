import type { ApplicationDTO } from "./types";

/**
 * What a trader may see of their own application. Internal ids and the
 * organisers' private notes stay on the server: anything an action or loader
 * returns is sent to the browser, even if the page never displays it.
 */
export type TraderApplicationDTO = Omit<ApplicationDTO, "id" | "marketId" | "pitchId" | "adminNotes">;

export function toTraderView(application: ApplicationDTO): TraderApplicationDTO {
  const { id: _id, marketId: _marketId, pitchId: _pitchId, adminNotes: _adminNotes, ...traderView } = application;
  return traderView;
}
