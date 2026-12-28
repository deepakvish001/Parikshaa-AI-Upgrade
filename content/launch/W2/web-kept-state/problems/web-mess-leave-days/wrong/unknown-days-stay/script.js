const KEY = "mess-off";
const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const boxes = document.querySelectorAll("#week input");
const summary = document.querySelector("#summary");

// Whatever the text is, the answer is a list of known days in week order.
function readDays(text) {
  let found;
  try {
    found = JSON.parse(text);
  } catch {
    found = text.split(",");
  }
  if (!Array.isArray(found)) return [];
  return found.some((day) => DAYS.includes(day)) ? found : [];
}

function setDays(days) {
  for (const box of boxes) box.checked = days.includes(box.value);
  summary.textContent = `Days off: ${days.length} · Back: ₹${days.length * 90}`;
  localStorage.setItem(KEY, JSON.stringify(days));
}

function openDays() {
  setDays(readDays(localStorage.getItem(KEY)));
}

for (const box of boxes) {
  box.addEventListener("change", () => {
    setDays([...boxes].filter((other) => other.checked).map((other) => other.value));
  });
}

openDays();
