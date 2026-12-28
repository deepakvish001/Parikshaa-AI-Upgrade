import "server-only";

export type Weaver = { slug: string; name: string; town: string; about: string };

const register: Weaver[] = [
  { slug: "savita-nandanwar", name: "Savita Nandanwar", town: "Umred", about: "Weaves cotton sarees with a temple border, as her mother did." },
  { slug: "imran-momin", name: "Imran Momin", town: "Malegaon", about: "Runs four pit looms with his brothers and teaches at the night school." },
  { slug: "devaki-periyasamy", name: "Devaki Periyasamy", town: "Karur", about: "Makes towels and table cloth, and dyes her own yarn." },
  { slug: "bhaskar-koshti", name: "Bhaskar Koshti", town: "Ichalkaranji", about: "Left the power looms and went back to his grandfather's wooden one." },
  { slug: "rina-basumatary", name: "Rina Basumatary", town: "Kokrajhar", about: "Weaves the dokhona on a loom that stands under her house." },
];

/** The weavers in the printed guide. Bhaskar and Rina joined the fair later. */
export async function getPrintedGuide(): Promise<{ slug: string; name: string }[]> {
  return register.slice(0, 3).map(({ slug, name }) => ({ slug, name }));
}

/** Reads one weaver from the register, or undefined. Each read costs the fair money, so it writes a line to the log. */
export async function getWeaver(slug: string): Promise<Weaver | undefined> {
  console.log(`register: read ${slug}`);
  return register.find((weaver) => weaver.slug === slug);
}
