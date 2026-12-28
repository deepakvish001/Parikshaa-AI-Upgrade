const routes = document.querySelectorAll(".route");

for (const route of routes) {
  const button = route.querySelector(".toggle");
  const stops = route.querySelector(".stops");
  const count = stops.querySelectorAll("li").length;

  button.addEventListener("click", () => {
    // Hidden now means: this click opens it.
    const open = stops.hidden;
    stops.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Hide stops" : `Show ${count} stops`;
  });
}
