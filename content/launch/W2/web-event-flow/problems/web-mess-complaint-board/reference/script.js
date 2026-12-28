const board = document.querySelector("#board");
const openLine = document.querySelector("#open");

// board.js calls this after each new complaint.
function showOpen() {
  const count = board.querySelectorAll("li:not(.done)").length;
  if (count === 0) openLine.textContent = "No open complaints";
  else openLine.textContent = count === 1 ? "1 complaint open" : `${count} complaints open`;
}

function toggleMeToo(button) {
  const pressed = button.getAttribute("aria-pressed") === "true";
  const count = button.querySelector(".count");
  count.textContent = Number(count.textContent) + (pressed ? -1 : 1);
  button.setAttribute("aria-pressed", String(!pressed));
}

function solve(row) {
  row.classList.add("done");
  row.querySelectorAll("button").forEach((button) => (button.disabled = true));
  showOpen();
}

board.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button === null) return;
  if (button.matches(".me-too")) toggleMeToo(button);
  else solve(button.closest("li"));
});

showOpen();
