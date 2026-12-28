const days = document.querySelectorAll(".day");
let current = days[0];

function setOpen(day, open) {
  day.querySelector(".toggle").setAttribute("aria-expanded", String(open));
  day.querySelector(".dishes").hidden = !open;
  if (!open) setPinned(day, false);
}

function setPinned(day, pinned) {
  day.querySelector(".pin").setAttribute("aria-pressed", String(pinned));
}

const isOpen = (day) => !day.querySelector(".dishes").hidden;
const isPinned = (day) => day.querySelector(".pin").getAttribute("aria-pressed") === "true";

for (const day of days) {
  day.querySelector(".toggle").addEventListener("click", () => {
    if (isOpen(day)) {
      setOpen(day, false);
      return;
    }
    if (current !== day && !isPinned(current)) setOpen(current, false);
    setOpen(day, true);
    current = day;
  });

  day.querySelector(".pin").addEventListener("click", () => setPinned(day, !isPinned(day)));
}
