// What is wrong with the text in a field, #mobile or #pin. Gives "" when it is right.
// Spaces do not count. This file is fixed.
function problemWith(field) {
  const text = field.value.replaceAll(" ", "");
  const mobile = field.id === "mobile";
  const length = mobile ? 10 : 6;

  if (text === "") return mobile ? "Write your mobile number" : "Write your PIN code";
  if (/[^0-9]/.test(text)) return "Use digits only";
  if (mobile && text[0] < "6") return "The first digit must be 6, 7, 8 or 9";
  if (!mobile && text[0] === "0") return "The first digit cannot be 0";
  if (text.length !== length) return `${length} digits needed, you have ${text.length}`;
  return "";
}
