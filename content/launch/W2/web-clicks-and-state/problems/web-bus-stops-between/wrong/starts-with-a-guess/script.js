const routes = document.querySelectorAll(".route");

for (const route of routes) {
  const button = route.querySelector(".toggle");
  const stops = route.querySelector(".stops");
  const count = stops.querySelectorAll("li").length;
  let open = false;

  button.addEventListener("click", () => {
    open = !open;
    stops.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Hide stops" : `Show ${count} stops`;
  });
}
