const district = document.querySelector("#district");
const village = document.querySelector("#village");
const address = document.querySelector("#address");

const firstOption = village.options[0];

// The places of the chosen district; an empty list while none is chosen.
const placesNow = () => PLACES[district.value] ?? [];

function showAddress() {
  const place = placesNow().find((p) => p.name === village.value);
  address.textContent = place
    ? `${place.name}, ${district.value} ${place.pin}`
    : "Choose a district and a village";
}

function fillVillages() {
  const options = placesNow().map((place) => {
    const option = document.createElement("option");
    option.value = place.name;
    option.textContent = place.name;
    return option;
  });
  village.replaceChildren(firstOption, ...options);
  village.value = "";
  village.disabled = options.length === 0;
  showAddress();
}

district.addEventListener("change", fillVillages);
village.addEventListener("change", showAddress);
