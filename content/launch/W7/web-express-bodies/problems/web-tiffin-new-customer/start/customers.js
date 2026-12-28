// The customers of Annapurna Tiffins. `balance` is what a customer has paid ahead, in whole rupees.
export const customers = [
  { id: 9, name: "Nilima Deshpande", area: "Kothrud", rotis: 4, balance: 1200, vip: true, since: "2024-06-03" },
  { id: 26, name: "Arif Mulla", area: "Kondhwa", rotis: 6, balance: 0, vip: false, since: "2025-01-13" },
  { id: 38, name: "Reena Thomas", area: "Viman Nagar", rotis: 2, balance: 350, vip: false, since: "2025-11-24" },
];

// Every call gives a new number. 41 is used up: that customer has left.
let last = 41;
export const nextId = () => {
  last += 1;
  return last;
};

export const today = () => "2026-03-09";
