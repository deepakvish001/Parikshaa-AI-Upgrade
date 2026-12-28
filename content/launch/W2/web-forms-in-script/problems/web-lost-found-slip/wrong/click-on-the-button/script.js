const form = document.querySelector("#slip-form");
const thing = document.querySelector("#thing");
const slips = document.querySelector("#slips");

function line(text) {
  const p = document.createElement("p");
  p.textContent = text;
  return p;
}

form.querySelector("button").addEventListener("click", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const places = data.getAll("place");

  const slip = document.createElement("li");
  slip.append(
    line(data.get("thing")),
    line(places.length === 0 ? "Place not known" : `Seen at ${places.join(", ")}`),
    line(`${data.get("kind")}, found by ${data.get("finder")}`),
    line(`Kept with ${data.get("kept")}`),
  );
  slips.prepend(slip);

  form.reset();
  thing.focus();
});
