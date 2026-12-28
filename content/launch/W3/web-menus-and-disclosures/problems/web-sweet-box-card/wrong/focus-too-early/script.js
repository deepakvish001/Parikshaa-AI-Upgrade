const boxes = document.querySelectorAll(".box");

for (const box of boxes) {
  const button = box.querySelector(".toggle");
  const card = box.querySelector(".card");
  const text = box.querySelector(".text");

  button.addEventListener("click", () => {
    const open = card.hidden;
    if (open) text.focus();
    card.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    if (open) {
      button.textContent = "Close";
    } else {
      button.textContent = text.value.trim() === "" ? "Write a card" : "Change the card";
    }
  });
}
