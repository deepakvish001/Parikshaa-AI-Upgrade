export type Dye = { name: string; source: "plant" | "mineral" | "insect"; colour: string };

const dyes: Dye[] = [
  { name: "Indigo", source: "plant", colour: "#2b3a78" },
  { name: "Madder root", source: "plant", colour: "#a63a2c" },
  { name: "Lac", source: "insect", colour: "#8e1f3b" },
  { name: "Iron black", source: "mineral", colour: "#26242a" },
  { name: "Pomegranate rind", source: "plant", colour: "#a58a35" },
  { name: "Red ochre", source: "mineral", colour: "#b2542f" },
  { name: "Cochineal", source: "insect", colour: "#c02858" },
  { name: "Turmeric", source: "plant", colour: "#e6ae20" },
  { name: "Yellow ochre", source: "mineral", colour: "#cc9a3d" },
  { name: "Catechu", source: "plant", colour: "#74452b" },
  { name: "Kermes", source: "insect", colour: "#c9302c" },
  { name: "Palash flower", source: "plant", colour: "#e8792b" },
];

const PAGE_SIZE = 5;

/** The dyes whose name holds the letters of q and that come from this source. Five at a time. */
export async function findDyes(q: string, source: string, page: number) {
  const letters = q.trim().toLowerCase();
  const found = dyes.filter((dye) => dye.name.toLowerCase().includes(letters) && (source === "" || dye.source === source));
  const start = (page - 1) * PAGE_SIZE;
  return { dyes: found.slice(start, start + PAGE_SIZE), more: found.length > start + PAGE_SIZE };
}
