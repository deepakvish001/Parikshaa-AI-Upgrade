function declareHoliday() {
  const off = document.querySelector("#off");
  const statuses = document.querySelectorAll(".status");
  for (let i = 0; i < 6; i++) {
    statuses[i].textContent = "Holiday";
  }
  off.textContent = "Classes off: 6";
}
