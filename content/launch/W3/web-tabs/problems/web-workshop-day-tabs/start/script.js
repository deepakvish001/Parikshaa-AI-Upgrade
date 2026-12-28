const bar = document.querySelector(".days");
const tabs = [...document.querySelectorAll(".day")];
const panels = [...document.querySelectorAll(".panel")];

/** The place of the open day: 0, 1 or 2. */
let chosen = 0;

function showTabs() {
  bar.setAttribute("role", "tablist");
  bar.setAttribute("aria-label", "Workshop days");
  tabs.forEach((tab, at) => {
    const on = at === chosen;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", String(on));
    tab.tabIndex = on ? 0 : -1;
    panels[at].setAttribute("role", "tabpanel");
    panels[at].hidden = !on;
  });
}

function open(at) {
  chosen = (at + tabs.length) % tabs.length;
  showTabs();
}

function listen() {
  tabs.forEach((tab, at) => tab.addEventListener("click", () => open(at)));
  bar.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") open(chosen + 1);
    else if (event.key === "ArrowLeft") open(chosen - 1);
    else return;
    tabs[chosen].focus();
  });
}

listen();
showTabs();

// Your code: below 600px, a plain list of all three days in place of the tabs.
