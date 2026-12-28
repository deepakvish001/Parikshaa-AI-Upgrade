// The fare chart is the same for every passenger. Rupees.
export const fares = [
  { upToKm: 4, fare: 10 },
  { upToKm: 10, fare: 18 },
  { upToKm: 20, fare: 27 },
];

// Rupees left on each pass.
export const passes = new Map([
  ["NG-2041", { holder: "Asha Patil", balance: 340 }],
  ["NG-3377", { holder: "Imran Sheikh", balance: 25 }],
]);

// Where each bus is now.
export const places = new Map([
  ["14", { stop: "Sitabuldi", next: "Zero Mile" }],
  ["29", { stop: "Manewada Square", next: "Medical Square" }],
]);
