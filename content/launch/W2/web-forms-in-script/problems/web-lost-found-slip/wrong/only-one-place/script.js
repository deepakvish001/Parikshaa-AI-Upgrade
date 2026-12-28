const form = document.querySelector("#slip-form");
const thing = document.querySelector("#thing");
const slips = document.querySelector("#slips");

function line(text) {
  const p = document.createElement("p");
  p.textContent = text;
  return p;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const place = data.get("place");

  const slip = document.createElement("li");
  slip.append(
    line(data.get("thing")),
    line(place === null ? "Place not known" : `Seen at ${place}`),
    line(`${data.get("kind")}, found by ${data.get("finder")}`),
    line(`Kept with ${data.get("kept")}`),
  );
  slips.prepend(slip);

  form.reset();
  thing.focus();
});
