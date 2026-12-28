const sugar = document.querySelector("#sugar");
const tea = document.querySelector("#tea");
const soap = document.querySelector("#soap");
const paid = document.querySelector("#paid");
const total = document.querySelector("#total");
const balance = document.querySelector("#balance");

const fields = [sugar, tea, soap, paid];

// The amount in whole paise; an empty field is 0, and null means "not an amount".
function readPaise(field) {
  const text = field.value.trim();
  if (text === "") return 0;
  if (!/^\d+(\.\d{0,2})?$/.test(text)) return null;
  const [rupees, paise = ""] = text.split(".");
  return Number(rupees) * 100 + Number(paise.padEnd(2, "0"));
}

function inRupees(amount) {
  const paise = String(amount % 100).padStart(2, "0");
  return `₹${Math.floor(amount / 100)}.${paise}`;
}

function balanceText(left) {
  if (left === 0) return "Nothing left to pay";
  return left > 0 ? `${inRupees(left)} left to pay` : `${inRupees(-left)} to give back`;
}

function update() {
  const amounts = fields.map(readPaise);
  fields.forEach((field, i) => field.setAttribute("aria-invalid", String(amounts[i] === null)));

  if (amounts.includes(null)) {
    total.textContent = "Check the marked amount";
    balance.textContent = "";
    return;
  }

  const [sugarPaise, teaPaise, soapPaise, paidPaise] = amounts;
  const sum = sugarPaise + teaPaise + soapPaise;
  total.textContent = inRupees(sum);
  balance.textContent = balanceText(sum - paidPaise);
}

for (const field of fields) field.addEventListener("input", update);
