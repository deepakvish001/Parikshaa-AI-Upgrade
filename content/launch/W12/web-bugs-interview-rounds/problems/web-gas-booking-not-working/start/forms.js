const MISSING = "Write your consumer number and your phone number";

const digitsOf = (text) => String(text ?? "").replace(/\D/g, "");

// The first form: who is it?
export function connectionForm(body) {
  const consumerNo = digitsOf(body.consumerNo);
  const phone = digitsOf(body.phone).slice(-10);
  if (consumerNo === "" || phone.length < 10) return { error: MISSING };
  return { consumerNo, phone };
}

// The second form: how many cylinders, and for whom?
export function bookingForm(body) {
  const consumerNo = Number(body.consumerNo);
  const cylinders = Number(body.cylinders ?? 1);
  const phone = String(body.phone ?? "").replace(/[\s-]/g, "");
  if (!consumerNo || phone.length < 10) return { error: MISSING };
  if (cylinders !== 1 && cylinders !== 2) return { error: "One cylinder or two?" };
  return { consumerNo: String(consumerNo), phone, cylinders };
}
