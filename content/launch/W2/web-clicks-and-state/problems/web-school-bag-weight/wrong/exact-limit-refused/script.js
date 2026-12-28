const LIMIT = 4000;

const things = document.querySelectorAll(".thing");
const weight = document.querySelector("#weight");
const message = document.querySelector("#message");

// What the bag weighs now, in grams.
let total = 0;

for (const thing of things) {
  const grams = Number(thing.dataset.grams);

  thing.addEventListener("click", () => {
    const inBag = thing.getAttribute("aria-pressed") === "true";
    const after = inBag ? total - grams : total + grams;

    if (after >= LIMIT) {
      message.textContent = `Too heavy: that makes ${after} g`;
      return;
    }

    total = after;
    thing.setAttribute("aria-pressed", String(!inBag));
    weight.textContent = `${total} g in the bag`;
    message.textContent = "";
  });
}
