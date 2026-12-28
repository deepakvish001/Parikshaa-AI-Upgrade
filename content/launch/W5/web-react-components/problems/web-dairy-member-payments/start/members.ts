export interface Member {
  readonly id: string;
  readonly name: string;
  readonly village: string;
  /** Milk brought this month. */
  readonly litres: number;
  /** Rupees to pay for it. */
  readonly amount: number;
}

/** In the order of the cooperative's register. */
export const members: readonly Member[] = [
  { id: "m1", name: "Ramesh Jadhav", village: "Borgaon", litres: 640, amount: 28160 },
  { id: "m2", name: "Sunita Patil", village: "Borgaon", litres: 310, amount: 13950 },
  { id: "m3", name: "iqbal Shaikh", village: "Wadi", litres: 480, amount: 21600 },
  { id: "m4", name: "Anita Kale", village: "Nandur", litres: 310, amount: 14570 },
  { id: "m5", name: "Sunita Patil", village: "Wadi", litres: 725, amount: 31900 },
  { id: "m6", name: "Dattu Pawar", village: "Nandur", litres: 480, amount: 20640 },
  { id: "m7", name: "Lata More", village: "Borgaon", litres: 195, amount: 8775 },
  { id: "m8", name: "Om Gaikwad", village: "Wadi", litres: 310, amount: 13950 },
];

export const villages: readonly string[] = ["Borgaon", "Nandur", "Wadi"];

/** 154000 becomes ₹1,54,000. */
export const rupees = (n: number): string => `₹${n.toLocaleString("en-IN")}`;
