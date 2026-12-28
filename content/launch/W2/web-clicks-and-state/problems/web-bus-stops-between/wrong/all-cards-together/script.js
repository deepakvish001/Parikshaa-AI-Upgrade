const routes = document.querySelectorAll(".route");

for (const route of routes) {
  const button = route.querySelector(".toggle");
  const stops = route.querySelector(".stops");
  const count = stops.querySelectorAll("li").length;

  button.addEventListener("click", () => {
    // Hidden now means: this click opens it.
    const open = stops.hidden;
    for (const each of routes) {
      const list = each.querySelector(".stops");
      const toggle = each.querySelector(".toggle");
      list.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Hide stops" : `Show ${list.children.length} stops`;
    }
  });
}
