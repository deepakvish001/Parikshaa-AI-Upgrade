// The milk of one day by its fat. "pours" is the collection.
export async function fatBands(pours, day) {
  return pours
    .aggregate([
      { $match: { day: day } },
      // Still missing: the bands. For now the pours themselves come out.
    ])
    .toArray();
}
