const picture = document.querySelector("#picture");
const roomName = document.querySelector("#room-name");
const price = document.querySelector("#price");
const beds = document.querySelector("#beds");
const full = document.querySelector("#full");
const book = document.querySelector("#book");
const call = document.querySelector("#call");

function openRoom(card) {
  const room = card.dataset;
  const isFull = Number(room.beds) === 0;

  roomName.textContent = room.name;
  picture.alt = room.view;
  price.textContent = `₹${room.perNight} a night`;
  beds.textContent = `Beds left: ${room.beds}`;
  call.href = `tel:${room.phone}`;

  if (isFull) {
    book.disabled = true;
    full.hidden = false;
  }
}
