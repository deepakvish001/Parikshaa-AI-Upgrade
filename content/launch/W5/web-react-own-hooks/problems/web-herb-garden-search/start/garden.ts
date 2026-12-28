export interface Herb {
  name: string;
  bed: number;
}

export const herbs: readonly Herb[] = [
  { name: "Tulsi", bed: 2 },
  { name: "Mint", bed: 1 },
  { name: "Lemongrass", bed: 4 },
  { name: "Ginger", bed: 3 },
  { name: "Turmeric", bed: 3 },
  { name: "Curry leaf", bed: 5 },
  { name: "Ajwain", bed: 1 },
];

/** The green panel stands outside React. It writes down each message as it goes out. */
function write(list: string, text: string) {
  const line = document.createElement("li");
  line.textContent = text;
  document.querySelector(list)!.append(line);
}

export const askRegister = (question: string) => write("#asked", `Asked: ${question}`);
export const sendGardener = (bed: number) => write("#walks", `Go to bed ${bed}`);
