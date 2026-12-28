/** What Sarita writes on her board. */
export interface Fruit {
  name: string;
  /** Rupees for 1 kg, or her own words when there is no fixed rate. */
  price: number | string;
}

export const boards: Record<string, Fruit[]> = {
  morning: [
    { name: "Banana", price: 40 },
    { name: "Mango", price: "ask at the cart" },
    { name: "Guava", price: 60 },
    { name: "Pineapple", price: "2 for 90" },
  ],
  evening: [
    { name: "Papaya", price: 30 },
    { name: "Banana", price: 0 },
    { name: "Dragon fruit", price: "5550142" },
    { name: "Coconut", price: "35 each" },
  ],
};
