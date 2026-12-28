// A tick changes the link and the count. "Show wing C" adds one more wing.
const board = document.querySelector("#board");
const more = document.querySelector("#more");

function count() {
  document.querySelector("#paid").textContent = board.querySelectorAll("input:checked").length;
}

board.addEventListener("change", (event) => {
  const link = event.target.closest(".flat").querySelector(".pay, .receipt");
  link.className = event.target.checked ? "receipt" : "pay";
  link.textContent = event.target.checked ? "Receipt" : "Pay by UPI";
  count();
});

more.addEventListener("click", () => {
  const wing = board.querySelector(".wing").cloneNode(true);
  wing.querySelector("h2").textContent = "Wing C";
  const people = ["Nisha Rawat", "Tenzin Dorje", "Locked till March", "Bilal Ahmed"];
  wing.querySelectorAll(".flat").forEach((flat, i) => {
    const number = `C-30${i + 1}`;
    flat.querySelector("h3").textContent = number;
    flat.querySelector(".who").textContent = people[i];
    const box = flat.querySelector("input");
    if (!box) return;
    box.checked = i === 3;
    box.nextSibling.textContent = ` ${number} paid`;
    const link = flat.querySelector(".pay, .receipt");
    link.className = box.checked ? "receipt" : "pay";
    link.textContent = box.checked ? "Receipt" : "Pay by UPI";
  });
  board.append(wing);
  more.remove();
  count();
});
