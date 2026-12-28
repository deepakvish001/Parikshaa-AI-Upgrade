const openButton = document.querySelector("#open");
const drawer = document.querySelector("#filters");
const boxes = [...drawer.querySelectorAll("input")];
const showButton = document.querySelector("#show");
const closeButton = document.querySelector("#close");

/** The fabrics the list is filtered by now. */
let applied = [];

openButton.addEventListener("click", () => {
  for (const box of boxes) box.checked = applied.includes(box.value);
  drawer.showModal();
});

showButton.addEventListener("click", () => {
  applied = boxes.filter((box) => box.checked).map((box) => box.value);
  showSarees(applied);
  drawer.close();
});

closeButton.addEventListener("click", () => drawer.close());

drawer.addEventListener("click", (event) => {
  // A click inside the sheet has the sheet, or something in it, as its target.
  if (event.target === drawer) drawer.close();
});
