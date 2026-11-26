// Personal data is kept for 12 months after a market ends (see the privacy notice).
// Adding one calendar year, rather than 365 days, keeps the date right when the
// period includes 29 February.
export function retentionDate(marketEnd: Date | string): Date {
  const date = new Date(marketEnd);
  date.setUTCFullYear(date.getUTCFullYear() + 1);
  return date;
}
