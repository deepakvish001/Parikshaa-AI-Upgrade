// deck.js writes the verses on the card. Here: turning it.
const card = document.querySelector("#card");
const turn = document.querySelector("#turn");
const next = document.querySelector("#next");

const isTurned = () => turn.getAttribute("aria-pressed") === "true";

const show = (turned) => {
  card.classList.toggle("turned", turned);
  turn.setAttribute("aria-pressed", String(turned));
};

turn.addEventListener("click", () => show(!isTurned()));
next.addEventListener("click", () => show(false));

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !isTurned()) return;
  show(false);
  turn.focus();
});
