const tiffins = document.querySelector("#tiffins");
const dialog = document.querySelector("#spice");
const spiceFor = document.querySelector("#spice-for");
const levels = dialog.querySelectorAll(".level");

function ask(tiffin) {
  const asked = tiffin.querySelector(".spice");
  spiceFor.textContent = `For ${tiffin.querySelector(".who").textContent}`;
  dialog.returnValue = "";
  dialog.showModal();
  for (const level of levels) {
    const isNow = level.value === asked.textContent;
    level.setAttribute("aria-pressed", String(isNow));
    if (isNow) level.focus();
  }
  dialog.addEventListener("close", () => {
    if (dialog.returnValue !== "") asked.textContent = dialog.returnValue;
  });
}

tiffins.addEventListener("click", (event) => {
  const button = event.target.closest(".change");
  if (button !== null) ask(button.closest("li"));
});
