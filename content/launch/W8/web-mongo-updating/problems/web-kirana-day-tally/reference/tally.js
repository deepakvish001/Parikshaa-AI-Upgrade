export async function addSale(tallies, { day, paise, by }) {
  return tallies.findOneAndUpdate(
    { _id: day },
    {
      $inc: { bills: 1, paise },
      $min: { smallest: paise },
      $max: { biggest: paise },
      $setOnInsert: { openedBy: by },
    },
    { upsert: true, returnDocument: "after" },
  );
}
