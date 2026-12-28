// Calls showNotices with the notices of a day, and counts how often the list #wall itself was changed by it.
const days = document.querySelectorAll(".days button");
const steps = document.querySelector("#steps");
const watcher = new MutationObserver(() => {});
watcher.observe(document.querySelector("#wall"), { childList: true });

function openDay(day) {
  for (const button of days) button.setAttribute("aria-pressed", String(button.textContent === day));
  watcher.takeRecords();
  showNotices(NOTICES[day]);
  const count = watcher.takeRecords().length;
  steps.textContent = `Changes to the wall: ${count}`;
}

for (const button of days) button.addEventListener("click", () => openDay(button.textContent));
openDay("Monday");
