const tabs = [...document.querySelectorAll(".tab")];
const panels = document.querySelectorAll(".panel");

const hashOf = (tab) => tab.id.replace("tab-", "#");

const tabFor = (hash) => (hash === "" ? tabs[0] : document.querySelector(hash.replace("#", "#tab-")));

/** Makes the page agree with the address. */
function show() {
  const open = tabFor(location.hash);
  open.setAttribute("aria-selected", "true");
  tabs.forEach((tab, at) => {
    const on = tab === open;
    tab.setAttribute("aria-selected", String(on));
    tab.tabIndex = on ? 0 : -1;
    panels[at].hidden = !on;
  });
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
  tab.addEventListener("click", () => {
    location.hash = hashOf(tab);
  });
  tab.addEventListener("keydown", (event) => {
    const to = next(event.key, at);
    if (to === null) return;
    event.preventDefault();
    // No new step, and no `hashchange` either: the page is brought up to date here.
    history.replaceState(null, "", hashOf(tabs[to]));
    show();
    tabs[to].focus();
  });
});

for (const panel of panels) {
  panel.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    // The link goes away with its panel, so the focus moves on before that.
    if (link !== null) tabFor(link.hash).focus();
  });
}

window.addEventListener("hashchange", show);
show();
