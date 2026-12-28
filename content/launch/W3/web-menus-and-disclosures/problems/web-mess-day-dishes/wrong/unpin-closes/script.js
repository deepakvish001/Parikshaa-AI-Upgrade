const days = document.querySelectorAll(".day");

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
    for (const other of days) {
      if (!isPinned(other)) setOpen(other, false);
    }
    setOpen(day, true);
  });

  day.querySelector(".pin").addEventListener("click", () => {
    if (isPinned(day)) setOpen(day, false);
    else setPinned(day, true);
  });
}
