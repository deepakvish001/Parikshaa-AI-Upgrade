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
  dialog.showModal();
  const now = [...levels].find((level) => level.value === asked.textContent);
  now.setAttribute("aria-pressed", "true");
  now.focus();
}

tiffins.addEventListener("click", (event) => {
  const button = event.target.closest(".change");
  if (button !== null) ask(button.closest("li"));
});

dialog.addEventListener("close", () => {
  if (dialog.returnValue !== "") asked.textContent = dialog.returnValue;
});
