// "+91 98450-12345" and "098450 12345" are the same phone: keep the last ten digits.
export function tidyPhone(text) {
  const digits = (text ?? "").replace(/\D/g, "");
  return digits.slice(-10);
}
