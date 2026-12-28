export async function removeSlip(slips, id) {
  const result = await slips.deleteOne({ _id: id });
  return result.deletedCount === 1;
}

export async function removePaidBefore(slips, day) {
  const midnight = new Date(`${day}T00:00:00+05:30`);
  if (Number.isNaN(midnight.getTime())) return null;

  const result = await slips.deleteMany({ paidOn: { $not: { $gte: midnight } } });
  return result.deletedCount;
}
