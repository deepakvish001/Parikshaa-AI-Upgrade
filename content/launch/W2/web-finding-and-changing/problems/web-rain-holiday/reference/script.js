function declareHoliday() {
  const off = document.querySelector("#off");
  const statuses = document.querySelectorAll(".status");

  for (const status of statuses) {
    status.textContent = "Holiday";
  }

  off.textContent = `Classes off: ${statuses.length}`;
}
