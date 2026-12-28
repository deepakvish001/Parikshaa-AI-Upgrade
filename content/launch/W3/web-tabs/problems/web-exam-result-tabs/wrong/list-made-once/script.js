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

const out = tabs.filter(isOut);

/** Where a key leads from `tab`; null for a key that is not ours. */
function next(key, tab) {
  const at = out.indexOf(tab);
  if (key === "ArrowRight") return out[(at + 1) % out.length];
  if (key === "ArrowLeft") return out[(at - 1 + out.length) % out.length];
  if (key === "Home") return out[0];
  if (key === "End") return out[out.length - 1];
  return null;
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    if (isOut(tab)) open(tab);
    else hint.textContent = `${tab.textContent} is not out yet`;
  });
  tab.addEventListener("keydown", (event) => {
    const to = next(event.key, tab);
    if (to === null) return;
    event.preventDefault();
    open(to);
    to.focus();
  });
});
