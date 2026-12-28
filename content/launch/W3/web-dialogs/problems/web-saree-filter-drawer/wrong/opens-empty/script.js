const openButton = document.querySelector("#open");
const drawer = document.querySelector("#filters");
const boxes = [...drawer.querySelectorAll("input")];
const showButton = document.querySelector("#show");
const closeButton = document.querySelector("#close");

openButton.addEventListener("click", () => {
  for (const box of boxes) box.checked = false;
  drawer.showModal();
});

showButton.addEventListener("click", () => {
  showSarees(boxes.filter((box) => box.checked).map((box) => box.value));
  drawer.close();
});

closeButton.addEventListener("click", () => drawer.close());

drawer.addEventListener("click", (event) => {
  // A click inside the sheet has the sheet, or something in it, as its target.
  if (event.target === drawer) drawer.close();
});
