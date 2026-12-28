// Slips looked at, and not paid yet.
export async function unpaid(slips) {
  return slips.find({ paidOn: { $type: "null" } }).toArray();
}

// Old slips that nobody has looked at.
export async function unchecked(slips) {
  return slips.find({ paidOn: { $exists: false } }).toArray();
}

// Slips whose customer gets a call today. `before` is a Date.
export async function toCall(slips, before) {
  return slips
    .find({
      paidOn: { $type: "null" },
      phone: { $exists: true },
      $or: [{ paise: { $gt: 50000 } }, { givenOn: { $lt: before } }],
    })
    .toArray();
}

// Slips that are not over this many paise. `limit` is a number.
export async function notOver(slips, limit) {
  return slips.find({ paise: { $not: { $gt: limit } } }).toArray();
}
