// One line of the booking book: "BK204 | Asha Nair | 560001 | 1250"
export function readSlip(line) {
  const [id, to, pin, grams] = line.split("|").map((part) => part.trim());
  return { id, to, pin, grams: Number(grams) };
}

export function pinsOf(lines) {
  return lines.map((line) => readSlip(line).pin);
}
