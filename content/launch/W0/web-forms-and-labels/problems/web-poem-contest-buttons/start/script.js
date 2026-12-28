const form = document.querySelector("form");
const poem = document.querySelector("#poem");
const result = document.querySelector("#result");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = form.elements.title.value.trim();
  result.textContent = `Sent: ${title || "a poem with no title"}`;
});

form.addEventListener("reset", () => {
  result.textContent = "A clean page. Nothing is sent.";
});

document.querySelector("#count")?.addEventListener("click", () => {
  const lines = poem.value.split("\n").filter((line) => line.trim() !== "");
  result.textContent = `Lines: ${lines.length}`;
});
