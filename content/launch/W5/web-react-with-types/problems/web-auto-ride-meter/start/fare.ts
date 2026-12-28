/** In rupees: 30 to start, 16 for each km, 2 for each minute of waiting. */
export const fareFor = (km: number, minutes: number): number => 30 + 16 * km + 2 * minutes;
