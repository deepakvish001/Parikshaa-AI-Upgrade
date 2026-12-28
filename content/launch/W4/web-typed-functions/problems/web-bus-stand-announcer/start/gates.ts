export interface Gate {
  name: string;
  routes: readonly string[];
}

export const gates: readonly Gate[] = [
  { name: "Gate 1", routes: ["Pune", "Satara", "Sangli", "Nashik"] },
  { name: "Gate 2", routes: ["Belagavi", "Gokak", "Panaji"] },
];
