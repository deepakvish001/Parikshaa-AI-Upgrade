export interface Trip {
  id: string;
  time: string;
}

export const plan: Record<string, readonly Trip[]> = {
  Saturday: [
    { id: "sat-1", time: "8:00 am" },
    { id: "sat-2", time: "9:30 am" },
    { id: "sat-3", time: "11:00 am" },
    { id: "sat-4", time: "4:00 pm" },
  ],
  Sunday: [
    { id: "sun-1", time: "8:00 am" },
    { id: "sun-2", time: "9:30 am" },
    { id: "sun-3", time: "11:00 am" },
    { id: "sun-4", time: "2:30 pm" },
    { id: "sun-5", time: "4:00 pm" },
  ],
  Tuesday: [],
};
