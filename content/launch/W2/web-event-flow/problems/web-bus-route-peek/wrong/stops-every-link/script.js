const routeName = document.querySelector("#route-name");
const stops = document.querySelector("#stops");
const links = document.querySelectorAll(".routes a");

function stopRow(stop) {
  const row = document.createElement("li");
  row.textContent = stop;
  return row;
}

function show(link) {
  const route = ROUTES[link.dataset.route];
  routeName.textContent = route.name;
  stops.replaceChildren(...route.stops.map(stopRow));

  links.forEach((other) => other.removeAttribute("aria-current"));
  link.setAttribute("aria-current", "true");
}

links.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    if (event.currentTarget.dataset.route) show(event.currentTarget);
  });
});
