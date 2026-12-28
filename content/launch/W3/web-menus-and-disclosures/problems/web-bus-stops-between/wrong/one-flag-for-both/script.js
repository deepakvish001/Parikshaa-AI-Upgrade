const buttons = document.querySelectorAll(".more");
let open = false;

function show(button, list) {
  list.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
  button.textContent = open ? "Hide stops" : `Show ${list.children.length} stops between`;
}

for (const button of buttons) {
  const list = document.getElementById(button.getAttribute("aria-controls"));
  button.addEventListener("click", () => {
    open = !open;
    show(button, list);
  });
  show(button, list);
}
