const picture = document.querySelector("#picture");
const roomName = document.querySelector("#room-name");
const price = document.querySelector("#price");
const beds = document.querySelector("#beds");
const full = document.querySelector("#full");
const book = document.querySelector("#book");
const call = document.querySelector("#call");

function openRoom(card) {
  // card.dataset holds the data- attributes of the card.
  roomName.textContent = card.dataset.name;

  // Your code: fill the rest of the panel from the card.
}
