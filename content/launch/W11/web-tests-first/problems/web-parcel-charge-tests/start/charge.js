// What it costs to send a parcel, in rupees. The weight is in whole grams.
export function parcelCharge(grams) {
  if (grams <= 500) return 40;
  if (grams <= 2000) return 75;
  return 120;
}
