export interface Dish {
  id: string;
  name: string;
}

export const dishes: readonly Dish[] = [
  { id: "roti", name: "Roti" },
  { id: "dal", name: "Dal" },
  { id: "rice", name: "Rice" },
  { id: "kadhi", name: "Kadhi" },
  { id: "kheer", name: "Kheer" },
];
