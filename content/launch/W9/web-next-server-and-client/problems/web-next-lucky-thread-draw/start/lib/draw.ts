/** A thread drawn by chance, such as "NGP-482913". Each call draws again. */
export function drawThread(): string {
  const number = Math.floor(Math.random() * 1_000_000);
  return `NGP-${String(number).padStart(6, "0")}`;
}
