export async function removeSlip(slips, id) {
  const result = await slips.deleteOne({ _id: id });
  return result.deletedCount === 1;
}

export async function removePaidBefore(slips, day) {
  const filter = {};
  if (day) {
    const midnight = new Date(`${day}T00:00:00+05:30`);
    if (Number.isNaN(midnight.getTime())) return null;
    filter.paidOn = { $lt: midnight };
  }

  const result = await slips.deleteMany(filter);
  return result.deletedCount;
}
