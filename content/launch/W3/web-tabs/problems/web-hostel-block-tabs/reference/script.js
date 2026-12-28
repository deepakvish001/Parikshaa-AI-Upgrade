const tabs = [...document.querySelectorAll(".tab")];

function open(chosen) {
  for (const tab of tabs) {
    const on = tab === chosen;
    tab.setAttribute("aria-selected", String(on));
    tab.tabIndex = on ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !on;
  }
}

/** Where a key leads from the tab at `at`; null for a key that is not ours. */
function next(key, at) {
  if (key === "ArrowRight") return (at + 1) % tabs.length;
  if (key === "ArrowLeft") return (at - 1 + tabs.length) % tabs.length;
  if (key === "Home") return 0;
  if (key === "End") return tabs.length - 1;
  return null;
}

tabs.forEach((tab, at) => {
  tab.addEventListener("click", () => open(tab));
  tab.addEventListener("keydown", (event) => {
    const to = next(event.key, at);
    if (to === null) return;
    event.preventDefault();
    open(tabs[to]);
    tabs[to].focus();
  });
});
