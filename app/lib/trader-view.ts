import type { ApplicationDTO, HistoryDTO } from "./types";

/**
 * What a trader may see of their own application. Internal ids and the
 * organisers' private notes stay on the server, and so does who made each
 * status change: anything an action or loader returns is sent to the browser,
 * even if the page never displays it.
 */
export type TraderHistoryDTO = Omit<HistoryDTO, "by">;
export type TraderApplicationDTO = Omit<ApplicationDTO, "id" | "marketId" | "pitchId" | "adminNotes" | "history"> & {
  history: TraderHistoryDTO[];
};

export function toTraderView(application: ApplicationDTO): TraderApplicationDTO {
  const { id: _id, marketId: _marketId, pitchId: _pitchId, adminNotes: _adminNotes, history, ...rest } = application;
  return { ...rest, history: history.map(({ status, at, note }) => ({ status, at, note })) };
}
