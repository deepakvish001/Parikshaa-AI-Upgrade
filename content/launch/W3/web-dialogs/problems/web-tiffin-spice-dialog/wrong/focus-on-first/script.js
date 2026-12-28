const tiffins = document.querySelector("#tiffins");
const dialog = document.querySelector("#spice");
const spiceFor = document.querySelector("#spice-for");
const levels = dialog.querySelectorAll(".level");

/** The spice text of the tiffin the dialog asks about. */
let asked = null;

function ask(tiffin) {
  asked = tiffin.querySelector(".spice");
  spiceFor.textContent = `For ${tiffin.querySelector(".who").textContent}`;
  // An answer given earlier would stay here if this dialog ends without one.
  dialog.returnValue = "";
  for (const level of levels) level.setAttribute("aria-pressed", String(level.value === asked.textContent));
  dialog.showModal();
}

tiffins.addEventListener("click", (event) => {
  const button = event.target.closest(".change");
  if (button !== null) ask(button.closest("li"));
});

dialog.addEventListener("close", () => {
  if (dialog.returnValue !== "") asked.textContent = dialog.returnValue;
});
