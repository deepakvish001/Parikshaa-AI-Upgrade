document.addEventListener("click", (event) => {
  const plus = event.target.closest(".plus");
  if (plus) {
    const card = plus.closest(".recipe");
    const count = card.querySelector(".count");
    const plates = Number(count.textContent) + 1;
    count.textContent = String(plates);
    for (const amount of card.querySelectorAll("[data-per]")) {
      amount.textContent = String(Number(amount.dataset.per) * plates);
    }
  }
  if (event.target.id === "more") {
    const card = document.getElementById("bua").content.cloneNode(true);
    document.querySelector(".cards").append(card);
    event.target.closest(".next").remove();
  }
});
