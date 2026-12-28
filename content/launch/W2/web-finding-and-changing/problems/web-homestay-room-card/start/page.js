// Shows the picture of the chosen card, then calls openRoom with the element of that card.
const cards = document.querySelectorAll(".card");
const asked = document.querySelector("#asked");

function choose(card) {
  for (const other of cards) other.querySelector("button").setAttribute("aria-pressed", String(other === card));
  document.querySelector("#picture").src = card.querySelector("img").src;
  asked.textContent = "";
  openRoom(card);
}

for (const card of cards) card.querySelector("button").addEventListener("click", () => choose(card));

document.querySelector("#book").addEventListener("click", () => {
  asked.textContent = `We asked Kamla for a bed in the ${document.querySelector("#room-name").textContent}.`;
});

choose(cards[0]);
