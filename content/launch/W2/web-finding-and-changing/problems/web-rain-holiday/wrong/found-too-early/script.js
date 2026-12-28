const off = document.querySelector("#off");
const statuses = document.querySelectorAll(".status");

function declareHoliday() {
  for (const status of statuses) {
    status.textContent = "Holiday";
  }
  off.textContent = `Classes off: ${statuses.length}`;
}
