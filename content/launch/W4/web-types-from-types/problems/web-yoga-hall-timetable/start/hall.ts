export const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export const slots = ["morning", "evening"] as const;

export type Day = (typeof days)[number];
export type Slot = (typeof slots)[number];

export interface Session {
  teacher: string;
  /** How many mats nobody has taken yet. */
  mats: number;
}
