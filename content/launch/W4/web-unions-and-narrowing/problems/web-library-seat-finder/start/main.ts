import { bookings } from "./bookings";
import { seatText } from "./finder";

const form = document.querySelector<HTMLFormElement>("#finder")!;
const card = document.querySelector<HTMLInputElement>("#card")!;
const answer = document.querySelector<HTMLParagraphElement>("#answer")!;
const cards = document.querySelector<HTMLUListElement>("#cards")!;

cards.append(
  ...bookings.map((booking) => {
    const item = document.createElement("li");
    item.textContent = booking.card;
    return item;
  }),
);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  answer.textContent = seatText(card.value);
});
