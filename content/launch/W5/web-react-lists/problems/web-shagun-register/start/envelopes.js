export const envelopes = [
  { id: "e1", name: "Meena Joshi", side: "Bride", amount: 1100, thanked: true },
  { id: "e2", name: "Arvind Kulkarni", side: "Groom", amount: 2100, thanked: false },
  { id: "e3", name: "Farida Shaikh", side: "Bride", amount: 501, thanked: false },
  { id: "e4", name: "Suresh Joshi", side: "Groom", amount: 5100, thanked: false },
  { id: "e5", name: "Lata Deshmukh", side: "Bride", amount: 251, thanked: false },
  { id: "e6", name: "Thomas Mathew", side: "Groom", amount: 1001, thanked: true },
  { id: "e7", name: "Gurpreet Kaur", side: "Bride", amount: 2100, thanked: false },
  { id: "e8", name: "Nikhil Joshi", side: "Groom", amount: 501, thanked: false },
];

// rupees(12654) is "₹12,654".
export function rupees(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}
