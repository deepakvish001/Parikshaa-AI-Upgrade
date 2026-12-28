// Given: a press on "Book" changes the count and the total in the bar.
const books = [...document.querySelectorAll(".book")];

for (const button of books) {
  button.addEventListener("click", () => {
    button.setAttribute("aria-pressed", String(button.getAttribute("aria-pressed") !== "true"));
    const chosen = books.filter((b) => b.getAttribute("aria-pressed") === "true");
    const total = chosen.reduce((sum, b) => sum + Number(b.dataset.price), 0);
    document.querySelector(".count").textContent = `${chosen.length} ${chosen.length === 1 ? "dinner" : "dinners"}`;
    document.querySelector(".total").textContent = `₹${total}`;
  });
}
