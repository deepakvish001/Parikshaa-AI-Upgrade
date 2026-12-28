// The box you get on every day when you say nothing.
export const usual = { rotis: 3, rice: "half", spice: "mild", pickle: false };

// inWords(usual) gives "3 rotis, half rice, mild, no pickle"
export function inWords(box) {
  const rotis = box.rotis === 1 ? "1 roti" : `${box.rotis} rotis`;
  const pickle = box.pickle ? "with pickle" : "no pickle";
  return `${rotis}, ${box.rice} rice, ${box.spice}, ${pickle}`;
}
