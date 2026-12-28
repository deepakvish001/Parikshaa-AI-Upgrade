export interface Bus {
  id: string;
  time: string;
  to: string;
  stand: number;
  /** Minutes late. 0 is on time. */
  late: number;
}

export const buses: readonly Bus[] = [
  { id: "b1", time: "6:10", to: "Satara", stand: 2, late: 0 },
  { id: "b2", time: "6:25", to: "Pune", stand: 1, late: 15 },
  { id: "b3", time: "6:40", to: "Baramati", stand: 4, late: 0 },
  { id: "b4", time: "6:45", to: "Lonand", stand: 3, late: 0 },
  { id: "b5", time: "7:00", to: "Pandharpur", stand: 5, late: 40 },
  { id: "b6", time: "7:10", to: "Wai", stand: 2, late: 0 },
  { id: "b7", time: "7:20", to: "Dahiwadi", stand: 4, late: 5 },
  { id: "b8", time: "7:35", to: "Kolhapur", stand: 1, late: 0 },
  { id: "b9", time: "7:50", to: "Solapur", stand: 5, late: 0 },
  { id: "b10", time: "8:05", to: "Karad", stand: 3, late: 20 },
  { id: "b11", time: "8:15", to: "Jejuri", stand: 1, late: 0 },
  { id: "b12", time: "8:30", to: "Mumbai", stand: 2, late: 0 },
];
