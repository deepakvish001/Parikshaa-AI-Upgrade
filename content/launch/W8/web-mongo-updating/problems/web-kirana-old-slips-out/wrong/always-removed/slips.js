export async function removeSlip(slips, id) {
  await slips.deleteOne({ _id: id });
  return true;
}

export async function removePaidBefore(slips, day) {
  const midnight = new Date(`${day}T00:00:00+05:30`);
  if (Number.isNaN(midnight.getTime())) return null;

  const result = await slips.deleteMany({ paidOn: { $lt: midnight } });
  return result.deletedCount;
}
