const root = document.documentElement;
const title = document.querySelector("h1");
const booking = document.querySelector(".booking");
const button = booking.querySelector("button");

// A new club: its word goes on the <html> tag.
document.querySelector(".picker").addEventListener("change", (event) => {
  root.dataset.club = event.target.value;
  title.textContent = event.target.parentElement.textContent.trim();
});

// No name, no booking.
booking.player.addEventListener("input", () => {
  button.disabled = booking.player.value.trim() === "";
});

booking.addEventListener("submit", (event) => {
  event.preventDefault();
  booking.querySelector(".answer").textContent = `Net 2 is kept for ${booking.player.value.trim()}.`;
  // Ready for the next name: an empty field, and no booking without one.
  booking.player.value = "";
  button.disabled = true;
  booking.player.focus();
});

for (const greet of document.querySelectorAll(".card > .button")) {
  greet.addEventListener("click", () => { greet.textContent = "Sent"; });
}
