const tabs = [...document.querySelectorAll(".tab")];
const hint = document.querySelector("#hint");

const isOut = (tab) => tab.getAttribute("aria-disabled") !== "true";

function open(chosen) {
  for (const tab of tabs) {
    const on = tab === chosen;
    tab.setAttribute("aria-selected", String(on));
    tab.tabIndex = on ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !on;
  }
  hint.textContent = "";
}

/** The first tab that is out, going from place `at` by `step` and round the ends. */
function find(at, step) {
  let place = (at + tabs.length) % tabs.length;
  while (!isOut(tabs[place])) place = (place + step + tabs.length) % tabs.length;
  return tabs[place];
}

/** Where a key leads from the tab at `at`; null for a key that is not ours. */
function next(key, at) {
  if (key === "ArrowRight") return find(at + 1, 1);
  if (key === "ArrowLeft") return find(at - 1, -1);
  if (key === "Home") return find(0, 1);
  if (key === "End") return find(tabs.length - 1, -1);
  return null;
}

tabs.forEach((tab, at) => {
  tab.addEventListener("click", () => {
    if (isOut(tab)) open(tab);
    else hint.textContent = `${tab.textContent} is not out yet`;
  });
  tab.addEventListener("keydown", (event) => {
    const to = next(event.key, at);
    if (to === null) return;
    event.preventDefault();
    open(to);
    to.focus();
  });
});
