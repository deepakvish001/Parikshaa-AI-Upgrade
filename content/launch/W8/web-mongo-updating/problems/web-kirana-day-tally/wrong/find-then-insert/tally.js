export async function addSale(tallies, { day, paise, by }) {
  const tally = await tallies.findOne({ _id: day });
  if (tally === null) {
    await tallies.insertOne({ _id: day, bills: 1, paise, smallest: paise, biggest: paise, openedBy: by });
  } else {
    await tallies.updateOne(
      { _id: day },
      { $inc: { bills: 1, paise }, $min: { smallest: paise }, $max: { biggest: paise } },
    );
  }
  return tallies.findOne({ _id: day });
}
