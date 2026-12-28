const rupees = (n) => `Rs ${n.toLocaleString("en-IN")}`;

/** The receipt of a paid bill, as plain text for a phone or a small printer. */
export function receiptText(bill) {
  return [
    "ANNAPURNA GAS, REWA",
    `Receipt for bill ${bill.id}`,
    "",
    `Consumer:  ${bill.consumer}`,
    `Name:      ${bill.name}`,
    `Address:   ${bill.address}`,
    `Month:     ${bill.month}`,
    `Cylinders: ${bill.cylinders}`,
    `Paid:      ${rupees(bill.amount)}`,
    "",
    "Thank you.",
    "",
  ].join("\n");
}
