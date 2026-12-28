// The day at the ground, as "2026-11-08". TODAY sets it by hand, to try a screen before the day comes.
export function today() {
  return process.env.TODAY ?? new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}
