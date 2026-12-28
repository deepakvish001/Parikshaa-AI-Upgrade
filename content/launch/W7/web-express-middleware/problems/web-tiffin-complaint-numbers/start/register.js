// The complaints book of Annapurna Tiffins, by number.
export const complaints = new Map();

let last = 0;

// The next free number. The book is on another machine, so it takes a moment.
export async function nextNumber() {
  const number = ++last;
  await new Promise((resolve) => setTimeout(resolve, 20));
  return number;
}
