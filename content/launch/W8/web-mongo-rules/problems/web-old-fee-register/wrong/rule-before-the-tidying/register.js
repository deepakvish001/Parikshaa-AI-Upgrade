// One good receipt of the collection `receipts`:
//
//   { _id: 1, receiptNo: "F-101", paidOn: "2026-04-06", cls: "6B", amount: 1200 }

const receiptRules = {
  bsonType: "object",
  required: ["receiptNo", "paidOn", "cls", "amount"],
  properties: {
    receiptNo: { bsonType: "string" },
    paidOn: { bsonType: "string" },
    cls: { bsonType: "string" },
    amount: { bsonType: "int", minimum: 1 },
  },
};

/** Runs at every start, before the first request: tidies the old receipts and sets the rules. */
export async function prepare(db) {
  try {
    await db.collection("receipts").createIndex({ receiptNo: 1 }, { unique: true });
  } catch (err) {
    console.error("The index was not made:", err.message);
  }
  await moveDoubles(db);
  await amountsToNumbers(db);
  await db.command({
    collMod: "receipts",
    validator: { $jsonSchema: receiptRules },
    validationLevel: "moderate",
  });
}

/** A promise of the list of all receipts that break the rules now. */
export async function brokenReceipts(db) {
  return db.collection("receipts").find({ $nor: [{ $jsonSchema: receiptRules }] }).toArray();
}

async function moveDoubles(db) {
  const receipts = db.collection("receipts");
  const newestFirst = await receipts.find().sort({ paidOn: -1 }).toArray();
  const seen = new Set();
  for (const receipt of newestFirst) {
    if (!seen.has(receipt.receiptNo)) {
      seen.add(receipt.receiptNo);
      continue;
    }
    // Copy first, then delete. The copy may be there from a start that was cut off.
    await db.collection("doubles").replaceOne({ _id: receipt._id }, receipt, { upsert: true });
    await receipts.deleteOne({ _id: receipt._id });
  }
}

async function amountsToNumbers(db) {
  const receipts = db.collection("receipts");
  for (const { _id, amount } of await receipts.find({ amount: /^\d[\d,]*$/ }).toArray()) {
    await receipts.updateOne({ _id }, { $set: { amount: Number(amount.replaceAll(",", "")) } });
  }
}
