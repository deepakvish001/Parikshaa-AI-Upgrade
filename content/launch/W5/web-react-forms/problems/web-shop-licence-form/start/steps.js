// The three steps. `problem` gives the error text for a value, or "" when the value is right.
export const steps = [
  {
    title: "The shop",
    fields: [
      { name: "shop", label: "Shop name", problem: (text) => (text.trim() ? "" : "Write the name of the shop") },
      { name: "trade", label: "Trade", options: ["Sweets", "Tailoring", "Mobile repair"], problem: (text) => (text ? "" : "Choose a trade") },
    ],
  },
  {
    title: "The owner",
    fields: [
      { name: "owner", label: "Owner's name", problem: (text) => (text.trim() ? "" : "Write the owner's name") },
      { name: "age", label: "Age", digits: true, problem: (text) => (/^\d{2}$/.test(text) && Number(text) >= 18 ? "" : "The owner must be 18 to 99") },
    ],
  },
  {
    title: "The place",
    fields: [
      { name: "street", label: "Street", problem: (text) => (text.trim() ? "" : "Write the street") },
      { name: "pin", label: "PIN code", digits: true, problem: (text) => (/^[1-9]\d{5}$/.test(text) ? "" : "Write the 6 digits of the PIN code") },
    ],
  },
];
