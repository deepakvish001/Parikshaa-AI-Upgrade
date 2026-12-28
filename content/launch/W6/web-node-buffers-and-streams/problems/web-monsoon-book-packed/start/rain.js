// One whole line of the book, without its line end:
//   "2026-07-14 Devgaon 1.25"       gives "2026-07-14 Devgaon 31.8"
//   "2026-07-15 Devgaon cancelled"  gives null: this line is left out
export function toMillimetres(line) {
  if (/^\d{4}-\d{2}-\d{2} \S+ cancelled$/.test(line)) return null;
  const found = /^(\d{4}-\d{2}-\d{2} \S+) (\d+\.\d{2})$/.exec(line);
  if (found === null) return `cannot read "${line}"`;
  const hundredths = Math.round(Number(found[2]) * 100);
  return `${found[1]} ${(Math.round((hundredths * 254) / 100) / 10).toFixed(1)}`;
}
