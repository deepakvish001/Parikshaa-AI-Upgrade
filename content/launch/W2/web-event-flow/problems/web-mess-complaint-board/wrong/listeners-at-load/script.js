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

board.querySelectorAll(".me-too").forEach((button) => {
  button.addEventListener("click", () => toggleMeToo(button));
});
board.querySelectorAll(".solved").forEach((button) => {
  button.addEventListener("click", () => solve(button.closest("li")));
});

showOpen();
