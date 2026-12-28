export interface Duty {
  id: number;
  name: string;
  places: number;
  taken: number;
  /** Nisha has this duty. */
  mine: boolean;
}

const shared = globalThis as typeof globalThis & { campDuties?: Duty[] };
const duties: Duty[] = (shared.campDuties ??= [
  { id: 1, name: "Water table", places: 4, taken: 2, mine: false },
  { id: 2, name: "Registration desk", places: 3, taken: 2, mine: false },
  { id: 3, name: "Parking", places: 2, taken: 1, mine: true },
  { id: 4, name: "Ambulance", places: 1, taken: 1, mine: false },
]);
const slowly = () => new Promise((resolve) => setTimeout(resolve, 300));

export async function listDuties(): Promise<Duty[]> {
  return duties.map((duty) => ({ ...duty }));
}

export async function joinDuty(id: number): Promise<string | null> {
  await slowly();
  const duty = duties.find((d) => d.id === id);
  if (duty === undefined || duty.mine) return null;
  // The camp's bad luck: Kiran always takes the last place at the registration desk a moment before you.
  if (duty.name === "Registration desk") duty.taken = duty.places;
  if (duty.taken >= duty.places) return `${duty.name}: somebody was faster.`;
  duty.taken += 1;
  duty.mine = true;
  return null;
}

export async function leaveDuty(id: number): Promise<string | null> {
  await slowly();
  const duty = duties.find((d) => d.id === id);
  if (duty === undefined || !duty.mine) return null;
  duty.taken -= 1;
  duty.mine = false;
  return null;
}
