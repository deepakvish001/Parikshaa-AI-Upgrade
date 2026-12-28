const bag = document.querySelector("#bag");
let count = 0;
let total = 0;

for (const button of document.querySelectorAll(".order:enabled")) {
  button.addEventListener("click", () => {
    count += 1;
    total += Number(button.dataset.price);
    bag.textContent = `In your bag: ${count} · ₹${total}`;
  });
}
