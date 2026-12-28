function declareHoliday() {
  const off = document.querySelector("#off");
  const statuses = document.querySelectorAll(".status");
  statuses.textContent = "Holiday";
  off.textContent = `Classes off: ${statuses.length}`;
}
