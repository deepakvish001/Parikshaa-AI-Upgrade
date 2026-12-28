const routes = [
  { id: "between-12", closed: "Show 6 stops between" },
  { id: "between-7a", closed: "Show 4 stops between" },
];

for (const { id, closed } of routes) {
  const list = document.getElementById(id);
  const button = document.querySelector(`[aria-controls="${id}"]`);

  function show(open) {
    list.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Hide stops" : closed;
  }

  button.addEventListener("click", () => show(list.hidden));
  show(false);
}
