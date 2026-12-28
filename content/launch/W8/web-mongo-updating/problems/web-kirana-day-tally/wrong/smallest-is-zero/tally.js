export async function addSale(tallies, { day, paise, by }) {
  await tallies.updateOne(
    { _id: day },
    { $setOnInsert: { bills: 0, paise: 0, smallest: 0, biggest: 0, openedBy: by } },
    { upsert: true },
  );
  return tallies.findOneAndUpdate(
    { _id: day },
    { $inc: { bills: 1, paise }, $min: { smallest: paise }, $max: { biggest: paise } },
    { returnDocument: "after" },
  );
}
