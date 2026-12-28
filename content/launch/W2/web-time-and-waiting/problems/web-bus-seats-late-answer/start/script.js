const buses = document.querySelectorAll("#buses button");
const statusLine = document.querySelector("#status");
const seatList = document.querySelector("#seats");
const again = document.querySelector("#again");

for (const button of buses) {
  button.addEventListener("click", () => {
    // Your code: button.dataset.bus is the name of the bus.
  });
}
