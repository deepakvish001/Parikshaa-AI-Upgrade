export async function addSale(tallies, { day, paise, by }) {
  const old = await tallies.findOne({ _id: day });
  const tally = {
    bills: (old?.bills ?? 0) + 1,
    paise: (old?.paise ?? 0) + paise,
    smallest: Math.min(old?.smallest ?? paise, paise),
    biggest: Math.max(old?.biggest ?? paise, paise),
    openedBy: old?.openedBy ?? by,
  };
  await tallies.updateOne({ _id: day }, { $set: tally }, { upsert: true });
  return { _id: day, ...tally };
}
