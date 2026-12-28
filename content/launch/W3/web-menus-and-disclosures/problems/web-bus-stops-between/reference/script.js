const buttons = document.querySelectorAll(".more");

for (const button of buttons) {
  const list = document.getElementById(button.getAttribute("aria-controls"));

  function show(open) {
    list.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Hide stops" : `Show ${list.children.length} stops between`;
  }

  button.addEventListener("click", () => show(list.hidden));
  show(false);
}
