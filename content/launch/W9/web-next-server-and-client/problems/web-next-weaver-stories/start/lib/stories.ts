import "server-only";

export type Weaver = { id: string; name: string };

export const weavers: Weaver[] = [
  { id: "shakuntala", name: "Shakuntala Meshram" },
  { id: "rauf", name: "Abdul Rauf Ansari" },
  { id: "lakshmi", name: "Lakshmi Gurram" },
];

const stories: Record<string, string[]> = {
  shakuntala: [
    "She learned tussar from her aunt in Bhandara, at the age of eleven.",
    "Her loom stands by the kitchen door, so that she can hear the rice boil.",
  ],
  rauf: [
    "His family has woven brocade in Banaras for five generations.",
    "One wedding saree takes him and his son forty days.",
  ],
  lakshmi: [
    "She ties and dyes the threads first, and weaves only when they are dry.",
    "Her daughter now sells the cloth from their village by phone.",
  ],
};

export async function getStory(id: string): Promise<string[]> {
  return stories[id];
}
