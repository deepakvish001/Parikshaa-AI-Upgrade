const rules = require("./rules");

function fineFor(date, meal = "dinner") {
  if (rules.isFree(date)) return null;
  return rules.rateFor(meal);
}

function noteFor(total) {
  if (total === 0) return "Nothing to pay.";
  if (total < 100) return "Pay Raju before Sunday.";
  half = Math.ceil(total / 2);
  return `Pay Raju ₹${half} before Sunday and the rest next month.`;
}

module.exports = fineFor;
module.exports.noteFor = noteFor;
