const tabs = [...document.querySelectorAll(".tab")];

function open(chosen) {
  for (const tab of tabs) {
    const on = tab === chosen;
    tab.setAttribute("aria-selected", String(on));
    tab.tabIndex = on ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !on;
  }
}

for (const tab of tabs) tab.addEventListener("click", () => open(tab));
