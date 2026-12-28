const openButton = document.querySelector("#open");
const drawer = document.querySelector("#filters");
const boxes = [...drawer.querySelectorAll("input")];
const showButton = document.querySelector("#show");
const closeButton = document.querySelector("#close");

/** The fabrics the list is filtered by now. */
let applied = [];

function closeWithoutUsing() {
  for (const box of boxes) box.checked = applied.includes(box.value);
  drawer.close();
}

openButton.addEventListener("click", () => drawer.showModal());

showButton.addEventListener("click", () => {
  applied = boxes.filter((box) => box.checked).map((box) => box.value);
  showSarees(applied);
  drawer.close();
});

closeButton.addEventListener("click", closeWithoutUsing);

drawer.addEventListener("click", (event) => {
  if (event.target === drawer) closeWithoutUsing();
});
